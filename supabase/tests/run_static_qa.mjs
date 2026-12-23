/**
 * COOZAI Learning Platform — Phase 5.0.2 (Security Re-Audit Hardened)
 * Automated Static SQL, Schema, RLS, Active-Account, Seed & Preservation QA Runner
 *
 * Runs locally with Node.js (no PostgreSQL server required).
 * Live PostgreSQL / RLS execution tests live in: supabase/tests/001_security_rls_tests.sql
 */


import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Get the correct Windows/Linux file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Go back to the project root
const ROOT = path.resolve(__dirname, '..', '..');

const MIG_001 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/001_initial_schema.sql'), 'utf8');
const MIG_002 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/002_rls_policies.sql'), 'utf8');
const MIG_003 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/003_seed_curriculum.sql'), 'utf8');
const TEST_SQL = fs.readFileSync(path.join(ROOT, 'supabase/tests/001_security_rls_tests.sql'), 'utf8');
const CONFIG_TOML = fs.readFileSync(path.join(ROOT, 'supabase/config.toml'), 'utf8');


let passed = 0;
let failed = 0;
const failures = [];

function assert(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } else {
    failed += 1;
    failures.push({ name, detail });
    console.error(`  [FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

console.log('=== COOZAI Phase 5.0.2 Security Re-Audit Static QA Suite ===\n');

// 1. Required 10 tables + 3 supporting tables
const REQUIRED_TABLES = [
  'profiles',
  'user_roles',
  'courses',
  'lessons',
  'challenges',
  'course_enrollments',
  'learning_progress',
  'practice_submissions',
  'bookmarks',
  'notes',
  'announcements',
  'platform_settings',
  'security_audit_logs'
];

console.log('1. Schema, FKs & Table Presence (13 tables)');
for (const tbl of REQUIRED_TABLES) {
  assert(
    `Table public.${tbl} defined`,
    new RegExp(`CREATE TABLE IF NOT EXISTS public\\.${tbl}\\b`).test(MIG_001)
  );
  assert(
    `RLS enabled on public.${tbl}`,
    new RegExp(`ALTER TABLE public\\.${tbl}\\s+ENABLE ROW LEVEL SECURITY;`).test(MIG_001)
  );
}
assert(
  'profiles.active_lesson_id has FK to public.lessons(id)',
  /fk_profiles_active_lesson[\s\S]*FOREIGN KEY \(active_lesson_id\) REFERENCES public\.lessons\(id\)/.test(MIG_001)
);

// 2. Role security, single-owner protection & active-account enforcement
console.log('\n2. Role Security, Single-Owner & Active-Account Protection');
assert(
  "user_roles enforces CHECK (role IN ('student', 'admin', 'owner'))",
  /role IN \('student', 'admin', 'owner'\)/.test(MIG_001)
);
assert(
  "Partial unique index enforces single 'owner' account",
  /CREATE UNIQUE INDEX IF NOT EXISTS idx_user_roles_single_owner[\s\S]*WHERE role = 'owner'/.test(MIG_001)
);
assert(
  "Public signup trigger hardcodes 'student' role",
  /VALUES \(NEW\.id, 'student', NULL\)/.test(MIG_002)
);
assert(
  'Role mutation trigger blocks non-owner & client owner changes',
  /guard_user_roles_mutations\(\)/.test(MIG_002) &&
    /owner role cannot be assigned or modified via client API/.test(MIG_002)
);
assert(
  'Private schema is NOT exposed in supabase/config.toml [api].schemas',
  /schemas\s*=\s*\["public"\]/.test(CONFIG_TOML) && !/"private"/.test(CONFIG_TOML)
);
assert(
  'anon has NO USAGE on schema private',
  /REVOKE ALL ON SCHEMA private FROM anon;/.test(MIG_001) &&
    !/GRANT USAGE ON SCHEMA private TO[^;]*\banon\b/.test(MIG_001)
);
assert(
  'private.is_active_user() enforces account_status = active',
  /CREATE OR REPLACE FUNCTION private\.is_active_user\(\)[\s\S]*p\.account_status = 'active'/.test(MIG_002)
);
assert(
  'private.is_owner() and is_admin_or_owner() require active account_status',
  /CREATE OR REPLACE FUNCTION private\.is_owner\(\)[\s\S]*p\.account_status = 'active'/.test(MIG_002) &&
    /CREATE OR REPLACE FUNCTION private\.is_admin_or_owner\(\)[\s\S]*p\.account_status = 'active'/.test(MIG_002)
);
assert(
  'Owner cannot suspend/disable own account via client API',
  /owner cannot suspend or disable their own account via client API/.test(MIG_002)
);

// 3. Hardened SECURITY DEFINER & search_path = '' audit
console.log('\n3. Hardened Function & SECURITY DEFINER Audit');
const allFunctions = [
  ...[...MIG_001.matchAll(/CREATE OR REPLACE FUNCTION\s+([a-zA-Z0-9_.]+)\(([^)]*)\)[\s\S]*?AS \$\$([\s\S]*?)\$\$;/g)].map((m) => ({ file: '001', m })),
  ...[...MIG_002.matchAll(/CREATE OR REPLACE FUNCTION\s+([a-zA-Z0-9_.]+)\(([^)]*)\)[\s\S]*?AS \$\$([\s\S]*?)\$\$;/g)].map((m) => ({ file: '002', m }))
];
assert('Exactly 8 internal functions found across 001 & 002', allFunctions.length === 8, `Found ${allFunctions.length}`);
for (const { file, m } of allFunctions) {
  const full = m[0];
  const fnName = m[1];
  const params = m[2].trim();
  const body = m[3];
  const isSecDef = /\bSECURITY DEFINER\b/.test(full);
  const src = file === '001' ? MIG_001 : MIG_002;
  assert(`${fnName} lives in private schema`, fnName.startsWith('private.'));
  assert(`${fnName} pins SET search_path = ''`, /SET search_path = ''/.test(full));
  assert(`${fnName} takes zero caller-supplied parameters`, params === '');
  assert(`${fnName} contains no dynamic EXECUTE SQL`, !/\bEXECUTE\s+['"]/i.test(body));
  assert(`${fnName} revokes PUBLIC execute`, new RegExp(`REVOKE ALL ON FUNCTION ${fnName.replace('.', '\\.')}\\(\\) FROM PUBLIC;`).test(src));
  if (isSecDef) {
    assert(
      `${fnName} (SECURITY DEFINER) does NOT rely on current_user for caller check`,
      !/\bcurrent_user\b/.test(body)
    );
  }
}
const guardProfileFn = allFunctions.find(({ m }) => m[1] === 'private.guard_profile_immutable_fields');
assert(
  'guard_profile_immutable_fields runs as SECURITY INVOKER (not SECURITY DEFINER)',
  Boolean(guardProfileFn) && !/\bSECURITY DEFINER\b/.test(guardProfileFn.m[0])
);

// 4. Explicit grants & RLS policies
console.log('\n4. Explicit Grants & Per-Operation RLS Policies');
assert('REVOKE ALL on public tables precedes explicit grants', /REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;/.test(MIG_002));
assert('anon has NO write grants', !/GRANT\s+(INSERT|UPDATE|DELETE|ALL)[\s\S]*TO anon;/.test(MIG_002));
assert('anon has NO SELECT on profiles or user_roles', !/GRANT SELECT ON public\.(profiles|user_roles)\s+TO anon;/.test(MIG_002));
assert('authenticated has NO DELETE grant on public.user_roles', /GRANT SELECT, INSERT, UPDATE\s+ON public\.user_roles\s+TO authenticated;/.test(MIG_002));
assert('security_audit_logs has SELECT-only grant for authenticated', /GRANT SELECT\s+ON public\.security_audit_logs\s+TO authenticated;/.test(MIG_002));
assert(
  'challenges_select_public enforces parent course public/published status',
  /CREATE POLICY challenges_select_public[\s\S]*?FROM public\.courses c[\s\S]*?c\.is_public = TRUE[\s\S]*?c\.is_published = TRUE/.test(MIG_002)
);
assert(
  'announcements_select_public enforces parent course public/published status',
  /CREATE POLICY announcements_select_public[\s\S]*?course_id IS NULL[\s\S]*?FROM public\.courses c/.test(MIG_002)
);
const activePolicyUses = (MIG_002.match(/private\.is_active_user\(\)/g) || []).length;
assert('Student private-data policies enforce private.is_active_user() (>= 20 checks)', activePolicyUses >= 20, `Found ${activePolicyUses}`);
const policyCount = (MIG_002.match(/CREATE POLICY /g) || []).length;
assert('Comprehensive per-operation RLS policies defined (>= 55)', policyCount >= 55, `Found ${policyCount}`);

// 5. SQL syntax hygiene & seed counts
console.log('\n5. SQL Hygiene & Seed Integrity');
for (const [label, sql] of [
  ['001_initial_schema.sql', MIG_001],
  ['002_rls_policies.sql', MIG_002],
  ['003_seed_curriculum.sql', MIG_003],
  ['001_security_rls_tests.sql', TEST_SQL]
]) {
  const dollarCount = (sql.match(/\$\$/g) || []).length;
  assert(`${label} has balanced $$ blocks (${dollarCount})`, dollarCount % 2 === 0);
  assert(`${label} contains zero Thai characters`, !/[\u0E00-\u0E7F]/.test(sql));
  assert(`${label} contains no hardcoded secrets or service_role keys`, !/eyJhbGciOiJIUzI1Ni|service_role_key\s*=/i.test(sql));
}

const courseIds = ['core', 'dom', 'css', 'threejs'];
for (const cid of courseIds) {
  assert(`Seed includes course '${cid}'`, MIG_003.includes(`('${cid}', '${cid}', 'track'`));
}
const seededLessonMatches = MIG_003.match(/\('(stage|dom-stage|css-stage|three-stage)-\d{2}',/g) || [];
assert('Seed includes all 59 canonical lessons', seededLessonMatches.length === 59, `Found ${seededLessonMatches.length}`);
const seededChallengeMatches = MIG_003.match(/\('c\d{1,2}', '(core|dom|css|threejs)',/g) || [];
assert('Seed includes all 56 challenges (c1..c56)', seededChallengeMatches.length === 56, `Found ${seededChallengeMatches.length}`);

// 6. Security test suite coverage check
console.log('\n6. Security Test Suite Coverage (001_security_rls_tests.sql)');
assert('Wrapped in BEGIN; ... ROLLBACK; transaction', /^\s*BEGIN;/m.test(TEST_SQL) && /ROLLBACK;\s*$/m.test(TEST_SQL));
for (const tag of ['PASS T01', 'PASS T02', 'PASS T03', 'PASS T04', 'PASS T05', 'PASS T06', 'PASS T07', 'PASS T08', 'PASS T09']) {
  assert(`Test suite covers ${tag}`, TEST_SQL.includes(tag));
}
assert('Tests anon denied private.is_owner()', /PERFORM private\.is_owner\(\);/.test(TEST_SQL));
assert('Tests admin denied modifying owner profile & role', /T06g FAILED/.test(TEST_SQL) && /T06h FAILED/.test(TEST_SQL));
assert('Tests owner denied modifying own role via client API', /T07e FAILED/.test(TEST_SQL));
assert('Tests platform_settings.update audit logging', /T07f FAILED/.test(TEST_SQL));
assert('Tests suspended student & disabled admin RLS blocking', /T09c FAILED/.test(TEST_SQL) && /T09e FAILED/.test(TEST_SQL) && /T09f FAILED/.test(TEST_SQL));

// 7. Existing frontend preservation check
console.log('\n7. Existing Frontend Preservation Check');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const tracksJs = fs.readFileSync(path.join(ROOT, 'js/data/tracks-registry.js'), 'utf8');
const threePreviewJs = fs.readFileSync(path.join(ROOT, 'js/three-preview.js'), 'utf8');
assert('index.html intact and has no leaked Supabase keys', indexHtml.length > 50000 && !/service_role/i.test(indexHtml));
assert('4 learning tracks preserved in tracks-registry.js', ['core', 'dom', 'css', 'threejs'].every((id) => tracksJs.includes(`id: '${id}'`)));
assert('Single shared WebGLRenderer preserved in three-preview.js', (threePreviewJs.match(/new\s+\w+\.WebGLRenderer/g) || []).length === 1);

console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) {
  console.error('\nFailed assertions:', failures);
  process.exit(1);
}
