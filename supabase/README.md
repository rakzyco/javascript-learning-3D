# COOZAI Learning Platform — Supabase Backend Setup (Phase 5.0.2)

This directory contains the security-hardened PostgreSQL migrations, Row Level Security (RLS) policies, seed data, and automated security tests for **COOZAI Learning Platform**.

> **Important Security Notice**
> - Never place `SUPABASE_SERVICE_ROLE_KEY` or database passwords in frontend JavaScript (`js/`), `index.html`, or Git commits.
> - Frontend code (Phase 5.0.3+) will ONLY use `SUPABASE_URL` and the public `SUPABASE_ANON_KEY` (publishable key).
> - Every internal function in `private` pins `SET search_path = ''`, schema-qualifies all objects, revokes `PUBLIC`/`anon` privileges, and is NOT exposed via PostgREST (`supabase/config.toml` exposes only `["public"]`).

---

## Phase 5.0.1 → Phase 5.0.2 Schema Alignment

| Phase 5.0.1 Concept / `localStorage` Key | Phase 5.0.2 Table & Column |
|---|---|
| `js3d_theme`, `js3d_lang`, `js3d_active_lesson`, `js3d_study_days`, `js3d_sidebar_collapsed`, `js3d_workbench_layout`, `js3d_reduced_motion` | `public.profiles` (preferences & `active_lesson_id` FK → `public.lessons(id)`) |
| Role-Based Access Control (`student`, `admin`, `owner`) | `public.user_roles` (strictly separated from `profiles`; single-owner partial unique index) |
| 4 Existing Tracks (`core`, `dom`, `css`, `threejs`) | `public.courses` (4 seeded) |
| 59 Canonical Stages (`stage-01`..`three-stage-15`) | `public.lessons` (59 seeded; static JS content preserved) |
| 56 Practice Challenges (`c1`..`c56`) | `public.challenges` (56 seeded) |
| Course Enrollments | `public.course_enrollments` (`UNIQUE (user_id, course_id)`) |
| `js3d_completed_lessons` | `public.learning_progress` (`UNIQUE (user_id, lesson_id)`) |
| `js3d_completed_practices` | `public.practice_submissions` (`UNIQUE (user_id, challenge_id)`) |
| `js3d_bookmarked_lessons` | `public.bookmarks` (`UNIQUE (user_id, lesson_id)`) |
| `js3d_lesson_notes` | `public.notes` (`UNIQUE (user_id, lesson_id)`) |
| Platform / Course Notices | `public.announcements` |
| Branding (`#252525` / `#ff0000`) & Owner Governance | `public.platform_settings` |
| Privilege & Settings Audit Trail | `public.security_audit_logs` (append-only, Owner read-only) |

---

## Deploying & Verifying Migrations

### Option A — Supabase CLI (Recommended for Automated `supabase test db`)
```bash
supabase login
supabase link --project-ref <YOUR_PROJECT_REF>
supabase db push
supabase test db
```

### Option B — Supabase Dashboard SQL Editor
1. Create a new project at [Supabase Dashboard](https://supabase.com/dashboard) named `coozai-learning-platform`.
2. In **SQL Editor → New query**, execute the 3 migrations in exact order:
   1. `supabase/migrations/001_initial_schema.sql`
   2. `supabase/migrations/002_rls_policies.sql`
   3. `supabase/migrations/003_seed_curriculum.sql`
3. Verify seed counts:
   ```sql
   SELECT
     (SELECT COUNT(*) FROM public.courses)    AS courses_count,
     (SELECT COUNT(*) FROM public.lessons)    AS lessons_count,
     (SELECT COUNT(*) FROM public.challenges) AS challenges_count;
   -- Expected: 4, 59, 56
   ```
4. Execute `supabase/tests/001_security_rls_tests.sql` in **SQL Editor** and confirm `PASS T01` through `PASS T08` in the output messages (runs inside `BEGIN; ... ROLLBACK;`).

### Bootstrap Single Owner Account (`COOZAI`) — One-Time Only
1. Create your personal account in **Authentication → Users** and copy its **User UUID**.
2. Run in **SQL Editor** (runs as trusted `postgres` role):
   ```sql
   UPDATE public.profiles
   SET display_name = 'COOZAI'
   WHERE id = 'REPLACE-WITH-YOUR-OWNER-UUID';

   UPDATE public.user_roles
   SET role = 'owner', assigned_by = NULL, assigned_at = NOW()
   WHERE user_id = 'REPLACE-WITH-YOUR-OWNER-UUID';
   ```

### Local Static QA Verification
```bash
node supabase/tests/run_static_qa.mjs
```
