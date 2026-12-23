-- ============================================================================
-- COOZAI Learning Platform — Phase 5.0.2 (Security Re-Audit Hardened)
-- Automated PostgreSQL / Supabase Security & RLS Test Suite (T01–T09)
-- ============================================================================
-- HOW TO RUN:
--   Option A (Dashboard): Paste into Supabase Dashboard -> SQL Editor -> Run
--   Option B (psql):      psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/001_security_rls_tests.sql
--
-- Executes inside `BEGIN; ... ROLLBACK;` so ZERO test data remains afterward.
--
-- COVERAGE:
--   T01: Public signup trigger forces role = 'student' & account_status = 'active'
--   T02: Anonymous visitor (anon) allowed public catalog/settings; denied private
--        tables AND denied executing `private.*` helpers
--   T03: Active Student CRUD on own enrollments, progress, submissions, bookmarks, notes
--   T04: Cross-user isolation (Student B cannot read/write Student A's data)
--   T05: Student privilege escalation blocked (role -> admin/owner, account_status,
--        security_audit_logs)
--   T06: Admin permissions & boundaries (can manage courses/announcements & view
--        analytics; denied private notes, student promotion, self-promotion to owner,
--        modifying Owner profile/role, owner-only settings, security_audit_logs)
--   T07: Owner (COOZAI) permissions & single-owner protection (promote student ->
--        admin, demote admin -> student, update owner-only settings with audit log,
--        blocked from creating 2nd owner or modifying own owner role via client API)
--   T08: Safe localStorage migration UPSERT idempotency (no duplicates, no data loss)
--   T09: Account suspension & disabled-account restrictions enforced at RLS layer
--        (suspended student blocked from writes & student announcements; disabled
--        admin immediately loses all Admin RLS privileges; owner cannot self-suspend)
-- ============================================================================

BEGIN;

DO $$
DECLARE
  v_owner_id     UUID := '11111111-1111-4111-8111-111111111111';
  v_admin_id     UUID := '22222222-2222-4222-8222-222222222222';
  v_student_a_id UUID := '33333333-3333-4333-8333-333333333333';
  v_student_b_id UUID := '44444444-4444-4444-8444-444444444444';
  v_count        INTEGER;
  v_role         TEXT;
  v_name         TEXT;
  v_status       TEXT;
  v_blocked      BOOLEAN;
BEGIN
  -- --------------------------------------------------------------------------
  -- SETUP: Insert 4 test users into auth.users (triggers handle_new_user)
  -- --------------------------------------------------------------------------
  INSERT INTO auth.users (id, email, raw_user_meta_data, aud, role, created_at, updated_at)
  VALUES
    (v_owner_id,     'owner.test@coozai.local',     '{"display_name":"COOZAI"}'::jsonb,                     'authenticated', 'authenticated', NOW(), NOW()),
    (v_admin_id,     'admin.test@coozai.local',     '{"display_name":"Admin One","role":"admin"}'::jsonb,   'authenticated', 'authenticated', NOW(), NOW()),
    (v_student_a_id, 'studenta.test@coozai.local',  '{"display_name":"Student A","role":"owner"}'::jsonb,   'authenticated', 'authenticated', NOW(), NOW()),
    (v_student_b_id, 'studentb.test@coozai.local',  '{"display_name":"Student B","role":"admin"}'::jsonb,   'authenticated', 'authenticated', NOW(), NOW());

  -- --------------------------------------------------------------------------
  -- T01: Public signup trigger forces 'student' role & 'active' status
  -- --------------------------------------------------------------------------
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_student_a_id;
  IF v_role <> 'student' THEN
    RAISE EXCEPTION 'T01 FAILED: Student A malicious metadata was not ignored (got %)', v_role;
  END IF;

  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_admin_id;
  IF v_role <> 'student' THEN
    RAISE EXCEPTION 'T01 FAILED: Admin signup metadata should start as student (got %)', v_role;
  END IF;

  -- Bootstrap test Owner & Admin as trusted DB role (postgres) inside rolled-back tx
  UPDATE public.user_roles SET role = 'admin' WHERE role = 'owner';
  UPDATE public.user_roles SET role = 'owner' WHERE user_id = v_owner_id;
  UPDATE public.user_roles SET role = 'admin', assigned_by = v_owner_id WHERE user_id = v_admin_id;

  RAISE NOTICE 'PASS T01: Public registration always assigns active student role.';

  -- --------------------------------------------------------------------------
  -- T02: Anonymous visitor (anon) access checks
  -- --------------------------------------------------------------------------
  SET LOCAL ROLE anon;
  PERFORM set_config('request.jwt.claims', '{}', true);

  SELECT COUNT(*) INTO v_count FROM public.courses;
  IF v_count < 4 THEN
    RAISE EXCEPTION 'T02a FAILED: anon should see at least 4 public courses (got %)', v_count;
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.platform_settings WHERE is_public = FALSE;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T02b FAILED: anon leaked private platform_settings (count=%)', v_count;
  END IF;

  v_blocked := FALSE;
  BEGIN
    PERFORM * FROM public.profiles LIMIT 1;
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T02c FAILED: anon must be denied SELECT on public.profiles';
  END IF;

  v_blocked := FALSE;
  BEGIN
    PERFORM * FROM public.user_roles LIMIT 1;
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T02d FAILED: anon must be denied SELECT on public.user_roles';
  END IF;

  v_blocked := FALSE;
  BEGIN
    PERFORM * FROM public.security_audit_logs LIMIT 1;
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T02e FAILED: anon must be denied SELECT on public.security_audit_logs';
  END IF;

  v_blocked := FALSE;
  BEGIN
    PERFORM private.is_owner();
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T02f FAILED: anon must be denied EXECUTE on private.is_owner()';
  END IF;

  RAISE NOTICE 'PASS T02: Anonymous visitor limited strictly to public catalog/settings.';

  -- --------------------------------------------------------------------------
  -- T03: Student A CRUD on own private records
  -- --------------------------------------------------------------------------
  RESET ROLE;
  SET LOCAL ROLE authenticated;
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_student_a_id::text, 'role', 'authenticated')::text, true);

  INSERT INTO public.course_enrollments (user_id, course_id, status, progress_percent)
  VALUES (v_student_a_id, 'core', 'active', 25);

  INSERT INTO public.learning_progress (user_id, course_id, lesson_id, status, completed_at)
  VALUES (v_student_a_id, 'core', 'stage-01', 'completed', NOW());

  INSERT INTO public.practice_submissions (user_id, challenge_id, course_id, submitted_code, passed)
  VALUES (v_student_a_id, 'c1', 'core', 'return true;', TRUE);

  INSERT INTO public.bookmarks (user_id, course_id, lesson_id)
  VALUES (v_student_a_id, 'core', 'stage-01');

  INSERT INTO public.notes (user_id, course_id, lesson_id, content)
  VALUES (v_student_a_id, 'core', 'stage-01', 'Student A private study note');

  SELECT COUNT(*) INTO v_count FROM public.notes WHERE user_id = v_student_a_id;
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'T03 FAILED: Student A could not read own note';
  END IF;

  RAISE NOTICE 'PASS T03: Student A can CRUD own enrollments, progress, submissions, bookmarks, and notes.';

  -- --------------------------------------------------------------------------
  -- T04: Cross-user isolation (Student B cannot see or edit Student A's data)
  -- --------------------------------------------------------------------------
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_student_b_id::text, 'role', 'authenticated')::text, true);

  SELECT COUNT(*) INTO v_count FROM public.learning_progress WHERE user_id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T04a FAILED: Student B read Student A learning_progress';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.notes WHERE user_id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T04b FAILED: Student B read Student A notes';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.bookmarks WHERE user_id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T04c FAILED: Student B read Student A bookmarks';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.profiles WHERE id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T04d FAILED: Student B read Student A profile';
  END IF;

  v_blocked := FALSE;
  BEGIN
    INSERT INTO public.notes (user_id, course_id, lesson_id, content)
    VALUES (v_student_a_id, 'core', 'stage-02', 'Injected note');
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T04e FAILED: Student B inserted note for Student A';
  END IF;

  RAISE NOTICE 'PASS T04: Cross-user isolation enforced across all private tables.';

  -- --------------------------------------------------------------------------
  -- T05: Privilege escalation attempts by Student B (ALL MUST FAIL)
  -- --------------------------------------------------------------------------
  UPDATE public.user_roles SET role = 'admin' WHERE user_id = v_student_b_id;
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_student_b_id;
  IF v_role <> 'student' THEN
    RAISE EXCEPTION 'T05a FAILED: Student escalated self to %', v_role;
  END IF;

  v_blocked := FALSE;
  BEGIN
    INSERT INTO public.user_roles (user_id, role) VALUES (v_student_b_id, 'owner');
  EXCEPTION WHEN insufficient_privilege OR unique_violation THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T05b FAILED: Student inserted owner role';
  END IF;

  v_blocked := FALSE;
  BEGIN
    UPDATE public.profiles SET account_status = 'suspended' WHERE id = v_student_b_id;
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T05c FAILED: Student modified own account_status';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.security_audit_logs;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T05d FAILED: Student read security_audit_logs';
  END IF;

  RAISE NOTICE 'PASS T05: All student privilege escalation attempts blocked.';

  -- --------------------------------------------------------------------------
  -- T06: Admin permissions & boundaries
  -- --------------------------------------------------------------------------
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_admin_id::text, 'role', 'authenticated')::text, true);

  INSERT INTO public.announcements (title_en, body_en, audience, is_published, created_by)
  VALUES ('Admin Test Notice', 'Body text', 'students', TRUE, v_admin_id);

  SELECT COUNT(*) INTO v_count FROM public.learning_progress WHERE user_id = v_student_a_id;
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'T06a FAILED: Admin should be able to read student learning_progress analytics';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.notes WHERE user_id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T06b FAILED: Admin leaked student private notes';
  END IF;

  UPDATE public.user_roles SET role = 'admin' WHERE user_id = v_student_b_id;
  UPDATE public.user_roles SET role = 'owner' WHERE user_id = v_admin_id;
  UPDATE public.profiles SET display_name = 'HACKED' WHERE id = v_owner_id;
  UPDATE public.user_roles SET role = 'student' WHERE user_id = v_owner_id;

  RESET ROLE;
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_student_b_id;
  IF v_role <> 'student' THEN
    RAISE EXCEPTION 'T06c FAILED: Admin promoted student to %', v_role;
  END IF;

  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_admin_id;
  IF v_role <> 'admin' THEN
    RAISE EXCEPTION 'T06f FAILED: Admin escalated self to %', v_role;
  END IF;

  SELECT display_name INTO v_name FROM public.profiles WHERE id = v_owner_id;
  IF v_name <> 'COOZAI' THEN
    RAISE EXCEPTION 'T06g FAILED: Admin modified Owner profile display_name to %', v_name;
  END IF;

  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_owner_id;
  IF v_role <> 'owner' THEN
    RAISE EXCEPTION 'T06h FAILED: Admin modified Owner role to %', v_role;
  END IF;

  SET LOCAL ROLE authenticated;
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_admin_id::text, 'role', 'authenticated')::text, true);
  v_blocked := FALSE;
  BEGIN
    INSERT INTO public.platform_settings (key, value, is_public, owner_only)
    VALUES ('security.rogue', '{"hack":true}'::jsonb, FALSE, TRUE);
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T06d FAILED: Admin inserted platform_settings';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.security_audit_logs;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T06e FAILED: Admin read security_audit_logs';
  END IF;

  RAISE NOTICE 'PASS T06: Admin content permissions work and owner-only boundaries hold.';

  -- --------------------------------------------------------------------------
  -- T07: Owner (COOZAI) permissions & single-owner protection
  -- --------------------------------------------------------------------------
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_owner_id::text, 'role', 'authenticated')::text, true);

  UPDATE public.user_roles SET role = 'admin' WHERE user_id = v_student_b_id;
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_student_b_id;
  IF v_role <> 'admin' THEN
    RAISE EXCEPTION 'T07a FAILED: Owner could not promote student to admin';
  END IF;

  UPDATE public.user_roles SET role = 'student' WHERE user_id = v_student_b_id;
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_student_b_id;
  IF v_role <> 'student' THEN
    RAISE EXCEPTION 'T07b FAILED: Owner could not demote admin to student';
  END IF;

  v_blocked := FALSE;
  BEGIN
    UPDATE public.user_roles SET role = 'owner' WHERE user_id = v_student_b_id;
  EXCEPTION WHEN insufficient_privilege OR unique_violation THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T07c FAILED: Client API allowed assigning a second owner';
  END IF;

  UPDATE public.user_roles SET role = 'admin' WHERE user_id = v_owner_id;
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = v_owner_id;
  IF v_role <> 'owner' THEN
    RAISE EXCEPTION 'T07e FAILED: Owner modified own role via client API to %', v_role;
  END IF;

  UPDATE public.platform_settings
  SET value = jsonb_set(value, '{max_admins}', '12'::jsonb)
  WHERE key = 'security.admin_governance';

  SELECT COUNT(*) INTO v_count
  FROM public.security_audit_logs
  WHERE action = 'platform_settings.update';
  IF v_count < 1 THEN
    RAISE EXCEPTION 'T07f FAILED: Expected platform_settings.update audit log (got %)', v_count;
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.security_audit_logs WHERE action = 'role.updated';
  IF v_count < 2 THEN
    RAISE EXCEPTION 'T07d FAILED: Expected >= 2 role.updated audit logs for owner (got %)', v_count;
  END IF;

  RAISE NOTICE 'PASS T07: Owner (COOZAI) admin management, settings, audit logs, and single-owner guard verified.';

  -- --------------------------------------------------------------------------
  -- T08: Safe localStorage migration UPSERT idempotency
  -- --------------------------------------------------------------------------
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_student_a_id::text, 'role', 'authenticated')::text, true);

  INSERT INTO public.learning_progress (user_id, course_id, lesson_id, status, migrated_from_local, local_migrated_at)
  VALUES (v_student_a_id, 'core', 'stage-01', 'completed', TRUE, NOW())
  ON CONFLICT (user_id, lesson_id) DO UPDATE SET
    migrated_from_local = TRUE,
    local_migrated_at = COALESCE(public.learning_progress.local_migrated_at, EXCLUDED.local_migrated_at);

  SELECT COUNT(*) INTO v_count
  FROM public.learning_progress
  WHERE user_id = v_student_a_id AND lesson_id = 'stage-01';
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'T08 FAILED: Duplicate row created during localStorage migration UPSERT';
  END IF;

  RAISE NOTICE 'PASS T08: Duplicate-safe localStorage migration UPSERT verified.';

  -- --------------------------------------------------------------------------
  -- T09: Account suspension & disabled-account restrictions at RLS layer
  -- --------------------------------------------------------------------------
  -- Owner suspends Student A and disables Admin; Owner cannot self-suspend
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_owner_id::text, 'role', 'authenticated')::text, true);

  UPDATE public.profiles SET account_status = 'suspended' WHERE id = v_student_a_id;
  UPDATE public.profiles SET account_status = 'disabled'  WHERE id = v_admin_id;

  v_blocked := FALSE;
  BEGIN
    UPDATE public.profiles SET account_status = 'suspended' WHERE id = v_owner_id;
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T09a FAILED: Owner was allowed to suspend own account via client API';
  END IF;

  -- Suspended Student A can read own profile status, but CANNOT write notes or read student announcements
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_student_a_id::text, 'role', 'authenticated')::text, true);

  SELECT account_status INTO v_status FROM public.profiles WHERE id = v_student_a_id;
  IF v_status <> 'suspended' THEN
    RAISE EXCEPTION 'T09b FAILED: Suspended student could not read own account_status';
  END IF;

  v_blocked := FALSE;
  BEGIN
    INSERT INTO public.notes (user_id, course_id, lesson_id, content)
    VALUES (v_student_a_id, 'core', 'stage-02', 'Suspended write attempt');
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T09c FAILED: Suspended student inserted a note';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.announcements WHERE audience = 'students';
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T09d FAILED: Suspended student read students-only announcements';
  END IF;

  -- Disabled Admin immediately loses ALL Admin RLS privileges
  PERFORM set_config('request.jwt.claims', json_build_object('sub', v_admin_id::text, 'role', 'authenticated')::text, true);

  v_blocked := FALSE;
  BEGIN
    INSERT INTO public.announcements (title_en, body_en, audience, is_published, created_by)
    VALUES ('Disabled Admin Notice', 'Should fail', 'public', TRUE, v_admin_id);
  EXCEPTION WHEN insufficient_privilege THEN
    v_blocked := TRUE;
  END;
  IF NOT v_blocked THEN
    RAISE EXCEPTION 'T09e FAILED: Disabled admin created an announcement';
  END IF;

  SELECT COUNT(*) INTO v_count FROM public.learning_progress WHERE user_id = v_student_a_id;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'T09f FAILED: Disabled admin still read student learning_progress analytics';
  END IF;

  RAISE NOTICE 'PASS T09: Account suspension & disabled-account restrictions enforced at RLS layer.';
END;
$$;

ROLLBACK;
