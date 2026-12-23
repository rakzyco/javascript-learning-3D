-- ============================================================================
-- COOZAI Learning Platform — Phase 5.0.2 (Security Re-Audit Hardened)
-- Migration 002: Secure Role Assignment, Active-Account Enforcement,
--                Explicit Grants & Row Level Security
-- ============================================================================
-- Security Hardening Applied:
--   1. Every function pins `SET search_path = ''` and schema-qualifies EVERY
--      referenced table, column, and built-in (`pg_catalog.*`, `auth.*`, `public.*`, `private.*`).
--   2. Minimal `SECURITY DEFINER` surface in non-exposed `private` schema:
--      `private.is_active_user()`, `private.is_owner()`, `private.is_admin_or_owner()`,
--      `private.handle_new_user()`, `private.guard_user_roles_mutations()`,
--      `private.audit_platform_settings_change()`.
--      `private.guard_profile_immutable_fields()` runs as `SECURITY INVOKER`.
--   3. Trigger caller identification NEVER relies on `current_user` inside
--      `SECURITY DEFINER`: uses `COALESCE(NULLIF(pg_catalog.current_setting('role', true), 'none'), session_user)`.
--   4. Account suspension & disabled-account restrictions are enforced at the
--      PostgreSQL RLS layer:
--        - `private.is_active_user()` requires `profiles.account_status = 'active'`.
--        - `private.is_owner()` and `private.is_admin_or_owner()` ALSO require
--          `profiles.account_status = 'active'`, so suspending/disabling an Admin
--          immediately revokes all Admin privileges even with a cached JWT.
--        - Suspended/disabled users can still read their own `profiles`/`user_roles`
--          so the UI can display account status, but ALL writes and student-only
--          announcements are denied at the database layer.
--        - Owner cannot accidentally suspend/disable their own account via client API.
--   5. Explicit `REVOKE ALL` + least-privilege `GRANT` per table (no `DELETE`
--      on `public.user_roles` for `authenticated`; `anon` has zero `private` access).
--   6. Explicit per-operation RLS policies on all 13 tables, including parent-course
--      visibility checks on `lessons`, `challenges`, and `announcements`.
-- ============================================================================

DROP FUNCTION IF EXISTS private.current_user_role();

-- ============================================================================
-- SECTION A: Hardened Internal Authorization Helpers (private schema only)
-- ============================================================================

CREATE OR REPLACE FUNCTION private.is_active_user()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles AS p
    WHERE p.id = auth.uid()
      AND p.account_status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_owner()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles AS ur
    INNER JOIN public.profiles AS p ON p.id = ur.user_id
    WHERE ur.user_id = auth.uid()
      AND ur.role = 'owner'
      AND p.account_status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_admin_or_owner()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles AS ur
    INNER JOIN public.profiles AS p ON p.id = ur.user_id
    WHERE ur.user_id = auth.uid()
      AND ur.role IN ('admin', 'owner')
      AND p.account_status = 'active'
  );
$$;

REVOKE ALL ON FUNCTION private.is_active_user() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_active_user() FROM anon;
REVOKE ALL ON FUNCTION private.is_owner() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_owner() FROM anon;
REVOKE ALL ON FUNCTION private.is_admin_or_owner() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_admin_or_owner() FROM anon;

GRANT EXECUTE ON FUNCTION private.is_active_user() TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_owner() TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_admin_or_owner() TO authenticated;

-- ============================================================================
-- SECTION B: Database-Enforced Security Triggers
-- ============================================================================

-- 1. Public Registration Trigger: ALWAYS creates an active 'student' account.
--    Explicitly ignores any `role` key in `raw_user_meta_data` or `raw_app_meta_data`.
CREATE OR REPLACE FUNCTION private.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_display_name TEXT;
BEGIN
  v_display_name := pg_catalog.left(
    COALESCE(
      NULLIF(pg_catalog.btrim(NEW.raw_user_meta_data ->> 'display_name'), ''),
      NULLIF(pg_catalog.btrim(NEW.raw_user_meta_data ->> 'full_name'), ''),
      pg_catalog.split_part(COALESCE(NEW.email, ''), '@', 1),
      'Student'
    ),
    120
  );

  INSERT INTO public.profiles (id, display_name, account_status)
  VALUES (NEW.id, v_display_name, 'active')
  ON CONFLICT (id) DO NOTHING;

  -- HARDCODED 'student' — client metadata can NEVER override this.
  INSERT INTO public.user_roles (user_id, role, assigned_by)
  VALUES (NEW.id, 'student', NULL)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.security_audit_logs (actor_id, target_user_id, action, details)
  VALUES (
    NEW.id,
    NEW.id,
    'user.registered',
    pg_catalog.jsonb_build_object('assigned_role', 'student')
  );

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.handle_new_user() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.handle_new_user() FROM anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION private.handle_new_user();

-- 2. Role Mutation Guard Trigger: Defense-in-depth on `public.user_roles`.
--    Uses `current_setting('role', true)` instead of `current_user`.
CREATE OR REPLACE FUNCTION private.guard_user_roles_mutations()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_caller_role        TEXT;
  v_is_trusted_db_role BOOLEAN;
BEGIN
  v_caller_role := COALESCE(
    NULLIF(pg_catalog.current_setting('role', true), 'none'),
    session_user
  );
  v_is_trusted_db_role := (v_caller_role IN ('postgres', 'supabase_admin', 'service_role'));

  IF v_is_trusted_db_role THEN
    RETURN COALESCE(NEW, OLD);
  END IF;

  IF NOT private.is_owner() THEN
    RAISE EXCEPTION 'Permission denied: only the verified active platform owner can manage user roles.'
      USING ERRCODE = '42501';
  END IF;

  IF TG_OP = 'DELETE' THEN
    RAISE EXCEPTION 'Permission denied: user_roles rows cannot be deleted via client API.'
      USING ERRCODE = '42501';
  END IF;

  IF NEW.role = 'owner' OR (TG_OP = 'UPDATE' AND OLD.role = 'owner') THEN
    RAISE EXCEPTION 'Permission denied: owner role cannot be assigned or modified via client API.'
      USING ERRCODE = '42501';
  END IF;

  IF NEW.user_id = auth.uid() THEN
    RAISE EXCEPTION 'Permission denied: owner cannot modify their own role via client API.'
      USING ERRCODE = '42501';
  END IF;

  NEW.assigned_by := auth.uid();
  NEW.assigned_at := pg_catalog.now();

  INSERT INTO public.security_audit_logs (actor_id, target_user_id, action, details)
  VALUES (
    auth.uid(),
    NEW.user_id,
    CASE WHEN TG_OP = 'INSERT' THEN 'role.assigned' ELSE 'role.updated' END,
    pg_catalog.jsonb_build_object(
      'old_role', CASE WHEN TG_OP = 'UPDATE' THEN OLD.role ELSE NULL END,
      'new_role', NEW.role
    )
  );

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.guard_user_roles_mutations() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.guard_user_roles_mutations() FROM anon, authenticated;

DROP TRIGGER IF EXISTS trg_guard_user_roles_mutations ON public.user_roles;
CREATE TRIGGER trg_guard_user_roles_mutations
  BEFORE INSERT OR UPDATE OR DELETE ON public.user_roles
  FOR EACH ROW
  EXECUTE FUNCTION private.guard_user_roles_mutations();

-- 3. Profile Immutable Fields Guard (SECURITY INVOKER).
--    - Only active Owner (or trusted DB role) can change `account_status`.
--    - Owner cannot lock themselves out by suspending/disabling their own account via client API.
CREATE OR REPLACE FUNCTION private.guard_profile_immutable_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_caller_role TEXT;
BEGIN
  v_caller_role := COALESCE(
    NULLIF(pg_catalog.current_setting('role', true), 'none'),
    session_user
  );

  IF v_caller_role IN ('postgres', 'supabase_admin', 'service_role') THEN
    RETURN NEW;
  END IF;

  IF NEW.account_status IS DISTINCT FROM OLD.account_status THEN
    IF NOT private.is_owner() THEN
      RAISE EXCEPTION 'Permission denied: only the platform owner can change account_status.'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.id = auth.uid() AND NEW.account_status <> 'active' THEN
      RAISE EXCEPTION 'Permission denied: owner cannot suspend or disable their own account via client API.'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.guard_profile_immutable_fields() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.guard_profile_immutable_fields() FROM anon;

DROP TRIGGER IF EXISTS trg_guard_profile_immutable_fields ON public.profiles;
CREATE TRIGGER trg_guard_profile_immutable_fields
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION private.guard_profile_immutable_fields();

-- 4. Platform Settings Audit Trigger: Logs owner-level configuration updates.
CREATE OR REPLACE FUNCTION private.audit_platform_settings_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_caller_role TEXT;
BEGIN
  v_caller_role := COALESCE(
    NULLIF(pg_catalog.current_setting('role', true), 'none'),
    session_user
  );

  IF v_caller_role NOT IN ('postgres', 'supabase_admin', 'service_role') THEN
    INSERT INTO public.security_audit_logs (actor_id, target_user_id, action, details)
    VALUES (
      auth.uid(),
      NULL,
      'platform_settings.' || pg_catalog.lower(TG_OP),
      pg_catalog.jsonb_build_object('key', COALESCE(NEW.key, OLD.key))
    );
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;

REVOKE ALL ON FUNCTION private.audit_platform_settings_change() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.audit_platform_settings_change() FROM anon, authenticated;

DROP TRIGGER IF EXISTS trg_audit_platform_settings_change ON public.platform_settings;
CREATE TRIGGER trg_audit_platform_settings_change
  AFTER INSERT OR UPDATE OR DELETE ON public.platform_settings
  FOR EACH ROW
  EXECUTE FUNCTION private.audit_platform_settings_change();

-- ============================================================================
-- SECTION C: Explicit Table Grants (Least Privilege)
-- ============================================================================
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;

-- Public visitors (anon): STRICTLY read-only on public catalog/announcements/settings
GRANT SELECT ON public.courses           TO anon;
GRANT SELECT ON public.lessons           TO anon;
GRANT SELECT ON public.challenges        TO anon;
GRANT SELECT ON public.announcements     TO anon;
GRANT SELECT ON public.platform_settings TO anon;

-- Authenticated users: explicit per-table grants (narrowed by RLS below)
GRANT SELECT, UPDATE                         ON public.profiles             TO authenticated;
GRANT SELECT, INSERT, UPDATE                 ON public.user_roles           TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.courses              TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.lessons              TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.challenges           TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.course_enrollments   TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.learning_progress    TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.practice_submissions TO authenticated;
GRANT SELECT, INSERT, DELETE                 ON public.bookmarks            TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.notes                TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.announcements        TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE         ON public.platform_settings    TO authenticated;
GRANT SELECT                                 ON public.security_audit_logs  TO authenticated;

-- ============================================================================
-- SECTION D: Explicit Row Level Security (RLS) Policies per Operation
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. public.profiles
-- ----------------------------------------------------------------------------
-- Own SELECT remains readable even if suspended/disabled so UI can show status.
-- Own UPDATE requires `private.is_active_user()` to block suspended/disabled writes.
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
CREATE POLICY profiles_select_own
  ON public.profiles FOR SELECT TO authenticated
  USING (id = auth.uid());

DROP POLICY IF EXISTS profiles_select_staff ON public.profiles;
CREATE POLICY profiles_select_staff
  ON public.profiles FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own
  ON public.profiles FOR UPDATE TO authenticated
  USING (id = auth.uid() AND private.is_active_user())
  WITH CHECK (id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS profiles_update_owner ON public.profiles;
CREATE POLICY profiles_update_owner
  ON public.profiles FOR UPDATE TO authenticated
  USING (private.is_owner())
  WITH CHECK (private.is_owner());

-- ----------------------------------------------------------------------------
-- 2. public.user_roles
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS user_roles_select_own ON public.user_roles;
CREATE POLICY user_roles_select_own
  ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS user_roles_select_owner ON public.user_roles;
CREATE POLICY user_roles_select_owner
  ON public.user_roles FOR SELECT TO authenticated
  USING (private.is_owner());

DROP POLICY IF EXISTS user_roles_insert_owner_only ON public.user_roles;
CREATE POLICY user_roles_insert_owner_only
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (
    private.is_owner()
    AND role IN ('student', 'admin')
    AND user_id <> auth.uid()
  );

DROP POLICY IF EXISTS user_roles_update_owner_only ON public.user_roles;
CREATE POLICY user_roles_update_owner_only
  ON public.user_roles FOR UPDATE TO authenticated
  USING (
    private.is_owner()
    AND role <> 'owner'
    AND user_id <> auth.uid()
  )
  WITH CHECK (
    private.is_owner()
    AND role IN ('student', 'admin')
    AND user_id <> auth.uid()
  );

DROP POLICY IF EXISTS user_roles_delete_owner_only ON public.user_roles;

-- ----------------------------------------------------------------------------
-- 3. public.courses
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS courses_select_public ON public.courses;
CREATE POLICY courses_select_public
  ON public.courses FOR SELECT TO anon, authenticated
  USING (is_public = TRUE AND is_published = TRUE);

DROP POLICY IF EXISTS courses_select_staff ON public.courses;
CREATE POLICY courses_select_staff
  ON public.courses FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS courses_insert_staff ON public.courses;
CREATE POLICY courses_insert_staff
  ON public.courses FOR INSERT TO authenticated
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS courses_update_staff ON public.courses;
CREATE POLICY courses_update_staff
  ON public.courses FOR UPDATE TO authenticated
  USING (private.is_admin_or_owner())
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS courses_delete_owner_only ON public.courses;
CREATE POLICY courses_delete_owner_only
  ON public.courses FOR DELETE TO authenticated
  USING (private.is_owner());

-- ----------------------------------------------------------------------------
-- 4. public.lessons
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS lessons_select_public ON public.lessons;
CREATE POLICY lessons_select_public
  ON public.lessons FOR SELECT TO anon, authenticated
  USING (
    is_published = TRUE
    AND EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = lessons.course_id
        AND c.is_public = TRUE
        AND c.is_published = TRUE
    )
  );

DROP POLICY IF EXISTS lessons_select_staff ON public.lessons;
CREATE POLICY lessons_select_staff
  ON public.lessons FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS lessons_insert_staff ON public.lessons;
CREATE POLICY lessons_insert_staff
  ON public.lessons FOR INSERT TO authenticated
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS lessons_update_staff ON public.lessons;
CREATE POLICY lessons_update_staff
  ON public.lessons FOR UPDATE TO authenticated
  USING (private.is_admin_or_owner())
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS lessons_delete_owner_only ON public.lessons;
CREATE POLICY lessons_delete_owner_only
  ON public.lessons FOR DELETE TO authenticated
  USING (private.is_owner());

-- ----------------------------------------------------------------------------
-- 5. public.challenges
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS challenges_select_public ON public.challenges;
CREATE POLICY challenges_select_public
  ON public.challenges FOR SELECT TO anon, authenticated
  USING (
    is_published = TRUE
    AND EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = challenges.course_id
        AND c.is_public = TRUE
        AND c.is_published = TRUE
    )
  );

DROP POLICY IF EXISTS challenges_select_staff ON public.challenges;
CREATE POLICY challenges_select_staff
  ON public.challenges FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS challenges_insert_staff ON public.challenges;
CREATE POLICY challenges_insert_staff
  ON public.challenges FOR INSERT TO authenticated
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS challenges_update_staff ON public.challenges;
CREATE POLICY challenges_update_staff
  ON public.challenges FOR UPDATE TO authenticated
  USING (private.is_admin_or_owner())
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS challenges_delete_owner_only ON public.challenges;
CREATE POLICY challenges_delete_owner_only
  ON public.challenges FOR DELETE TO authenticated
  USING (private.is_owner());

-- ----------------------------------------------------------------------------
-- 6. public.course_enrollments (Active own CRUD; Active staff read-only analytics)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS enrollments_select_own ON public.course_enrollments;
CREATE POLICY enrollments_select_own
  ON public.course_enrollments FOR SELECT TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS enrollments_select_staff ON public.course_enrollments;
CREATE POLICY enrollments_select_staff
  ON public.course_enrollments FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS enrollments_insert_own ON public.course_enrollments;
CREATE POLICY enrollments_insert_own
  ON public.course_enrollments FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS enrollments_update_own ON public.course_enrollments;
CREATE POLICY enrollments_update_own
  ON public.course_enrollments FOR UPDATE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user())
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS enrollments_delete_own ON public.course_enrollments;
CREATE POLICY enrollments_delete_own
  ON public.course_enrollments FOR DELETE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

-- ----------------------------------------------------------------------------
-- 7. public.learning_progress (Active own CRUD; Active staff read-only analytics)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS learning_progress_select_own ON public.learning_progress;
CREATE POLICY learning_progress_select_own
  ON public.learning_progress FOR SELECT TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS learning_progress_select_staff ON public.learning_progress;
CREATE POLICY learning_progress_select_staff
  ON public.learning_progress FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS learning_progress_insert_own ON public.learning_progress;
CREATE POLICY learning_progress_insert_own
  ON public.learning_progress FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS learning_progress_update_own ON public.learning_progress;
CREATE POLICY learning_progress_update_own
  ON public.learning_progress FOR UPDATE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user())
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS learning_progress_delete_own ON public.learning_progress;
CREATE POLICY learning_progress_delete_own
  ON public.learning_progress FOR DELETE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

-- ----------------------------------------------------------------------------
-- 8. public.practice_submissions (Active own CRUD; Active staff read-only analytics)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS practice_submissions_select_own ON public.practice_submissions;
CREATE POLICY practice_submissions_select_own
  ON public.practice_submissions FOR SELECT TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS practice_submissions_select_staff ON public.practice_submissions;
CREATE POLICY practice_submissions_select_staff
  ON public.practice_submissions FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS practice_submissions_insert_own ON public.practice_submissions;
CREATE POLICY practice_submissions_insert_own
  ON public.practice_submissions FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS practice_submissions_update_own ON public.practice_submissions;
CREATE POLICY practice_submissions_update_own
  ON public.practice_submissions FOR UPDATE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user())
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS practice_submissions_delete_own ON public.practice_submissions;
CREATE POLICY practice_submissions_delete_own
  ON public.practice_submissions FOR DELETE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

-- ----------------------------------------------------------------------------
-- 9. public.bookmarks (Strictly private to active owning user)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS bookmarks_select_own ON public.bookmarks;
CREATE POLICY bookmarks_select_own
  ON public.bookmarks FOR SELECT TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS bookmarks_insert_own ON public.bookmarks;
CREATE POLICY bookmarks_insert_own
  ON public.bookmarks FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS bookmarks_delete_own ON public.bookmarks;
CREATE POLICY bookmarks_delete_own
  ON public.bookmarks FOR DELETE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

-- ----------------------------------------------------------------------------
-- 10. public.notes (Strictly private to active owning user)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS notes_select_own ON public.notes;
CREATE POLICY notes_select_own
  ON public.notes FOR SELECT TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS notes_insert_own ON public.notes;
CREATE POLICY notes_insert_own
  ON public.notes FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS notes_update_own ON public.notes;
CREATE POLICY notes_update_own
  ON public.notes FOR UPDATE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user())
  WITH CHECK (user_id = auth.uid() AND private.is_active_user());

DROP POLICY IF EXISTS notes_delete_own ON public.notes;
CREATE POLICY notes_delete_own
  ON public.notes FOR DELETE TO authenticated
  USING (user_id = auth.uid() AND private.is_active_user());

-- ----------------------------------------------------------------------------
-- 11. public.announcements
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS announcements_select_public ON public.announcements;
CREATE POLICY announcements_select_public
  ON public.announcements FOR SELECT TO anon
  USING (
    is_published = TRUE
    AND audience = 'public'
    AND (published_at IS NULL OR published_at <= NOW())
    AND (expires_at IS NULL OR expires_at > NOW())
    AND (
      course_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.courses c
        WHERE c.id = announcements.course_id
          AND c.is_public = TRUE
          AND c.is_published = TRUE
      )
    )
  );

DROP POLICY IF EXISTS announcements_select_authenticated ON public.announcements;
CREATE POLICY announcements_select_authenticated
  ON public.announcements FOR SELECT TO authenticated
  USING (
    is_published = TRUE
    AND (
      audience = 'public'
      OR (audience = 'students' AND private.is_active_user())
    )
    AND (published_at IS NULL OR published_at <= NOW())
    AND (expires_at IS NULL OR expires_at > NOW())
    AND (
      course_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.courses c
        WHERE c.id = announcements.course_id
          AND c.is_public = TRUE
          AND c.is_published = TRUE
      )
    )
  );

DROP POLICY IF EXISTS announcements_select_staff ON public.announcements;
CREATE POLICY announcements_select_staff
  ON public.announcements FOR SELECT TO authenticated
  USING (private.is_admin_or_owner());

DROP POLICY IF EXISTS announcements_insert_staff ON public.announcements;
CREATE POLICY announcements_insert_staff
  ON public.announcements FOR INSERT TO authenticated
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS announcements_update_staff ON public.announcements;
CREATE POLICY announcements_update_staff
  ON public.announcements FOR UPDATE TO authenticated
  USING (private.is_admin_or_owner())
  WITH CHECK (private.is_admin_or_owner());

DROP POLICY IF EXISTS announcements_delete_staff ON public.announcements;
CREATE POLICY announcements_delete_staff
  ON public.announcements FOR DELETE TO authenticated
  USING (private.is_admin_or_owner());

-- ----------------------------------------------------------------------------
-- 12. public.platform_settings
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS platform_settings_select_public ON public.platform_settings;
CREATE POLICY platform_settings_select_public
  ON public.platform_settings FOR SELECT TO anon, authenticated
  USING (is_public = TRUE);

DROP POLICY IF EXISTS platform_settings_select_admin ON public.platform_settings;
CREATE POLICY platform_settings_select_admin
  ON public.platform_settings FOR SELECT TO authenticated
  USING (private.is_admin_or_owner() AND owner_only = FALSE);

DROP POLICY IF EXISTS platform_settings_select_owner ON public.platform_settings;
CREATE POLICY platform_settings_select_owner
  ON public.platform_settings FOR SELECT TO authenticated
  USING (private.is_owner());

DROP POLICY IF EXISTS platform_settings_insert_owner_only ON public.platform_settings;
CREATE POLICY platform_settings_insert_owner_only
  ON public.platform_settings FOR INSERT TO authenticated
  WITH CHECK (private.is_owner());

DROP POLICY IF EXISTS platform_settings_update_owner_only ON public.platform_settings;
CREATE POLICY platform_settings_update_owner_only
  ON public.platform_settings FOR UPDATE TO authenticated
  USING (private.is_owner())
  WITH CHECK (private.is_owner());

DROP POLICY IF EXISTS platform_settings_delete_owner_only ON public.platform_settings;
CREATE POLICY platform_settings_delete_owner_only
  ON public.platform_settings FOR DELETE TO authenticated
  USING (private.is_owner());

-- ----------------------------------------------------------------------------
-- 13. public.security_audit_logs (Active Owner read-only; no client write policies)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS security_audit_logs_select_owner_only ON public.security_audit_logs;
CREATE POLICY security_audit_logs_select_owner_only
  ON public.security_audit_logs FOR SELECT TO authenticated
  USING (private.is_owner());
