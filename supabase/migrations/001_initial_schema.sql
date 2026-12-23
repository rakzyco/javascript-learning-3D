-- ============================================================================
-- COOZAI Learning Platform — Phase 5.0.2 (Security-Hardened)
-- Migration 001: Initial Database Schema, Constraints, Indexes & Timestamps
-- ============================================================================
-- Tables created in `public` (10 core requested + 3 supporting catalog/audit):
--   1.  profiles              (1:1 with auth.users; preferences + localStorage migration metadata)
--   2.  user_roles            (Strictly separated role table: student | admin | owner)
--   3.  courses               (4 existing tracks: core, dom, css, threejs + future courses)
--   4.  lessons               (59 canonical curriculum stages mapped to courses)
--   5.  challenges            (56 practice challenges c1..c56 mapped to courses)
--   6.  course_enrollments    (Student enrollments per course)
--   7.  learning_progress     (Per-user, per-lesson completion & status; duplicate-safe UPSERT)
--   8.  practice_submissions  (Per-user, per-challenge submissions; duplicate-safe UPSERT)
--   9.  bookmarks             (Per-user bookmarked lessons; maps js3d_bookmarked_lessons)
--   10. notes                 (Per-user lesson notes; maps js3d_lesson_notes)
--   11. announcements         (Public, student, and admin announcements)
--   12. platform_settings     (Public branding/config + Owner-only security settings)
--   13. security_audit_logs   (Append-only security log for role & sensitive setting changes)
--
-- Internal non-API schema:
--   `private` — Holds hardened helper and trigger functions (never exposed in PostgREST).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Dedicated internal schema NOT listed in supabase/config.toml [api].schemas
CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC;
REVOKE ALL ON SCHEMA private FROM anon;
GRANT USAGE ON SCHEMA private TO authenticated, service_role;

-- ----------------------------------------------------------------------------
-- Generic updated_at trigger function (SECURITY INVOKER, pinned empty search_path)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.set_updated_at() FROM PUBLIC;

-- ============================================================================
-- 1. PROFILES
-- ============================================================================
-- Stores non-privileged profile fields and user preferences (maps js3d_* keys).
-- Roles are intentionally NOT stored here so users can safely edit their own
-- display name and preferences without ever touching authorization state.
CREATE TABLE IF NOT EXISTS public.profiles (
  id                        UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name              TEXT NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 120),
  username                  TEXT UNIQUE CHECK (
                              username IS NULL
                              OR (char_length(username) BETWEEN 3 AND 40 AND username ~ '^[a-zA-Z0-9_.-]+$')
                            ),
  avatar_url                TEXT CHECK (avatar_url IS NULL OR char_length(avatar_url) <= 500),
  account_status            TEXT NOT NULL DEFAULT 'active'
                            CHECK (account_status IN ('active', 'suspended', 'disabled')),
  -- Preserved localStorage preference keys (Phase 5.0.9 safe migration)
  preferred_theme           TEXT NOT NULL DEFAULT 'dark'
                            CHECK (preferred_theme IN ('dark', 'light')),                       -- js3d_theme
  preferred_lang            TEXT NOT NULL DEFAULT 'en'
                            CHECK (preferred_lang IN ('en', 'km')),                             -- js3d_lang
  active_lesson_id          TEXT,                                                               -- js3d_active_lesson (FK added after lessons)
  study_days                DATE[] NOT NULL DEFAULT ARRAY[]::DATE[],                            -- js3d_study_days
  sidebar_collapsed         BOOLEAN NOT NULL DEFAULT FALSE,                                     -- js3d_sidebar_collapsed
  workbench_layout          TEXT NOT NULL DEFAULT 'split'
                            CHECK (workbench_layout IN ('split', 'code', 'preview', 'stacked')), -- js3d_workbench_layout
  reduced_motion            BOOLEAN NOT NULL DEFAULT FALSE,                                     -- js3d_reduced_motion
  local_storage_migrated_at TIMESTAMPTZ,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_account_status ON public.profiles (account_status);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON public.profiles (created_at DESC);

DROP TRIGGER IF EXISTS trg_profiles_set_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 2. USER_ROLES
-- ============================================================================
-- Single authoritative source of truth for RBAC roles: student | admin | owner.
-- Enforces at most ONE 'owner' account (COOZAI) via partial unique index.
CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id     UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role        TEXT NOT NULL DEFAULT 'student'
              CHECK (role IN ('student', 'admin', 'owner')),
  assigned_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles (role);
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_roles_single_owner
  ON public.user_roles (role)
  WHERE role = 'owner';

DROP TRIGGER IF EXISTS trg_user_roles_set_updated_at ON public.user_roles;
CREATE TRIGGER trg_user_roles_set_updated_at
  BEFORE UPDATE ON public.user_roles
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 3. COURSES
-- ============================================================================
-- Represents the 4 preserved tracks (core, dom, css, threejs) and future courses.
CREATE TABLE IF NOT EXISTS public.courses (
  id             TEXT PRIMARY KEY CHECK (id ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  slug           TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  course_type    TEXT NOT NULL DEFAULT 'track'
                 CHECK (course_type IN ('track', 'language', 'integration', 'project')),
  title_en       TEXT NOT NULL CHECK (char_length(title_en) BETWEEN 1 AND 160),
  title_km       TEXT NOT NULL DEFAULT '' CHECK (char_length(title_km) <= 200),
  badge_en       TEXT NOT NULL DEFAULT '' CHECK (char_length(badge_en) <= 32),
  badge_km       TEXT NOT NULL DEFAULT '' CHECK (char_length(badge_km) <= 32),
  description_en TEXT NOT NULL DEFAULT '' CHECK (char_length(description_en) <= 1000),
  description_km TEXT NOT NULL DEFAULT '' CHECK (char_length(description_km) <= 1200),
  stage_count    INTEGER NOT NULL DEFAULT 0 CHECK (stage_count >= 0),
  sort_order     INTEGER NOT NULL DEFAULT 0,
  is_public      BOOLEAN NOT NULL DEFAULT TRUE,
  is_published   BOOLEAN NOT NULL DEFAULT TRUE,
  created_by     UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by     UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_courses_public_published ON public.courses (is_public, is_published, sort_order);

DROP TRIGGER IF EXISTS trg_courses_set_updated_at ON public.courses;
CREATE TRIGGER trg_courses_set_updated_at
  BEFORE UPDATE ON public.courses
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 4. LESSONS (Lightweight catalog preserving all 59 canonical stage IDs)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.lessons (
  id               TEXT PRIMARY KEY CHECK (id ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  course_id        TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  stage_number     TEXT NOT NULL DEFAULT '01',
  title_en         TEXT NOT NULL CHECK (char_length(title_en) BETWEEN 1 AND 200),
  title_km         TEXT NOT NULL DEFAULT '' CHECK (char_length(title_km) <= 240),
  has_3d           BOOLEAN NOT NULL DEFAULT FALSE,
  visualizer_type  TEXT NOT NULL DEFAULT 'none',
  content_source   TEXT NOT NULL DEFAULT 'static'
                   CHECK (content_source IN ('static', 'hybrid', 'database')),
  content_override JSONB,
  sort_order       INTEGER NOT NULL DEFAULT 0,
  is_published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lessons_course_order ON public.lessons (course_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_lessons_published ON public.lessons (is_published);

DROP TRIGGER IF EXISTS trg_lessons_set_updated_at ON public.lessons;
CREATE TRIGGER trg_lessons_set_updated_at
  BEFORE UPDATE ON public.lessons
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- Link profiles.active_lesson_id to public.lessons(id) safely (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_catalog.pg_constraint
    WHERE conname = 'fk_profiles_active_lesson'
      AND conrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT fk_profiles_active_lesson
      FOREIGN KEY (active_lesson_id) REFERENCES public.lessons(id) ON DELETE SET NULL;
  END IF;
END;
$$;

-- ============================================================================
-- 5. CHALLENGES (Lightweight catalog preserving all 56 challenge IDs c1..c56)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.challenges (
  id           TEXT PRIMARY KEY CHECK (id ~ '^c[0-9]{1,5}$' OR id ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  course_id    TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  difficulty   TEXT NOT NULL DEFAULT 'beginner'
               CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  title_en     TEXT NOT NULL CHECK (char_length(title_en) BETWEEN 1 AND 200),
  title_km     TEXT NOT NULL DEFAULT '' CHECK (char_length(title_km) <= 240),
  sort_order   INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_challenges_course_order ON public.challenges (course_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_challenges_difficulty ON public.challenges (difficulty);

DROP TRIGGER IF EXISTS trg_challenges_set_updated_at ON public.challenges;
CREATE TRIGGER trg_challenges_set_updated_at
  BEFORE UPDATE ON public.challenges
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 6. COURSE_ENROLLMENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.course_enrollments (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id           TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  status              TEXT NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active', 'completed', 'paused')),
  progress_percent    SMALLINT NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  enrolled_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at        TIMESTAMPTZ,
  migrated_from_local BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_course_enrollments_user_course UNIQUE (user_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_course_enrollments_user ON public.course_enrollments (user_id, status);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_course ON public.course_enrollments (course_id);

DROP TRIGGER IF EXISTS trg_course_enrollments_set_updated_at ON public.course_enrollments;
CREATE TRIGGER trg_course_enrollments_set_updated_at
  BEFORE UPDATE ON public.course_enrollments
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 7. LEARNING_PROGRESS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.learning_progress (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id           TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  lesson_id           TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status              TEXT NOT NULL DEFAULT 'in_progress'
                      CHECK (status IN ('not_started', 'in_progress', 'completed')),
  completed_at        TIMESTAMPTZ,
  last_accessed_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  migrated_from_local BOOLEAN NOT NULL DEFAULT FALSE,
  local_migrated_at   TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_learning_progress_user_lesson UNIQUE (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_learning_progress_user_course ON public.learning_progress (user_id, course_id, status);
CREATE INDEX IF NOT EXISTS idx_learning_progress_lesson ON public.learning_progress (lesson_id);

DROP TRIGGER IF EXISTS trg_learning_progress_set_updated_at ON public.learning_progress;
CREATE TRIGGER trg_learning_progress_set_updated_at
  BEFORE UPDATE ON public.learning_progress
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 8. PRACTICE_SUBMISSIONS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.practice_submissions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  challenge_id        TEXT NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
  course_id           TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  submitted_code      TEXT NOT NULL DEFAULT '' CHECK (char_length(submitted_code) <= 50000),
  passed              BOOLEAN NOT NULL DEFAULT FALSE,
  attempts_count      INTEGER NOT NULL DEFAULT 1 CHECK (attempts_count >= 1),
  first_passed_at     TIMESTAMPTZ,
  last_submitted_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  migrated_from_local BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_practice_submissions_user_challenge UNIQUE (user_id, challenge_id)
);

CREATE INDEX IF NOT EXISTS idx_practice_submissions_user_passed ON public.practice_submissions (user_id, passed);
CREATE INDEX IF NOT EXISTS idx_practice_submissions_challenge ON public.practice_submissions (challenge_id);
CREATE INDEX IF NOT EXISTS idx_practice_submissions_course ON public.practice_submissions (course_id);

DROP TRIGGER IF EXISTS trg_practice_submissions_set_updated_at ON public.practice_submissions;
CREATE TRIGGER trg_practice_submissions_set_updated_at
  BEFORE UPDATE ON public.practice_submissions
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 9. BOOKMARKS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.bookmarks (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id           TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  lesson_id           TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  migrated_from_local BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_bookmarks_user_lesson UNIQUE (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookmarks_lesson ON public.bookmarks (lesson_id);

-- ============================================================================
-- 10. NOTES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.notes (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id           TEXT NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  lesson_id           TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  content             TEXT NOT NULL DEFAULT '' CHECK (char_length(content) <= 20000),
  client_updated_at   TIMESTAMPTZ,
  migrated_from_local BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_notes_user_lesson UNIQUE (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_notes_user_updated ON public.notes (user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_notes_lesson ON public.notes (lesson_id);

DROP TRIGGER IF EXISTS trg_notes_set_updated_at ON public.notes;
CREATE TRIGGER trg_notes_set_updated_at
  BEFORE UPDATE ON public.notes
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 11. ANNOUNCEMENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.announcements (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id    TEXT REFERENCES public.courses(id) ON DELETE CASCADE,
  title_en     TEXT NOT NULL CHECK (char_length(title_en) BETWEEN 1 AND 200),
  title_km     TEXT NOT NULL DEFAULT '' CHECK (char_length(title_km) <= 240),
  body_en      TEXT NOT NULL CHECK (char_length(body_en) BETWEEN 1 AND 5000),
  body_km      TEXT NOT NULL DEFAULT '' CHECK (char_length(body_km) <= 6000),
  audience     TEXT NOT NULL DEFAULT 'public'
               CHECK (audience IN ('public', 'students', 'admins')),
  priority     TEXT NOT NULL DEFAULT 'normal'
               CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  expires_at   TIMESTAMPTZ,
  created_by   UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by   UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_announcements_dates CHECK (
    expires_at IS NULL OR published_at IS NULL OR expires_at > published_at
  )
);

CREATE INDEX IF NOT EXISTS idx_announcements_public_feed
  ON public.announcements (is_published, audience, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_announcements_course ON public.announcements (course_id);

DROP TRIGGER IF EXISTS trg_announcements_set_updated_at ON public.announcements;
CREATE TRIGGER trg_announcements_set_updated_at
  BEFORE UPDATE ON public.announcements
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 12. PLATFORM_SETTINGS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.platform_settings (
  key         TEXT PRIMARY KEY CHECK (key ~ '^[a-z0-9][a-z0-9_.-]{1,80}$'),
  value       JSONB NOT NULL,
  description TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 500),
  is_public   BOOLEAN NOT NULL DEFAULT FALSE,
  owner_only  BOOLEAN NOT NULL DEFAULT TRUE,
  updated_by  UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_platform_settings_visibility
  ON public.platform_settings (is_public, owner_only);

DROP TRIGGER IF EXISTS trg_platform_settings_set_updated_at ON public.platform_settings;
CREATE TRIGGER trg_platform_settings_set_updated_at
  BEFORE UPDATE ON public.platform_settings
  FOR EACH ROW
  EXECUTE FUNCTION private.set_updated_at();

-- ============================================================================
-- 13. SECURITY_AUDIT_LOGS (Immutable append-only Owner-readable audit trail)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.security_audit_logs (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id       UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  target_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action         TEXT NOT NULL CHECK (char_length(action) BETWEEN 1 AND 120),
  details        JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_security_audit_logs_created_at
  ON public.security_audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_audit_logs_target
  ON public.security_audit_logs (target_user_id, created_at DESC);

-- ============================================================================
-- Enable Row Level Security (RLS) on EVERY exposed public table
-- ============================================================================
ALTER TABLE public.profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_progress    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_settings    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_audit_logs  ENABLE ROW LEVEL SECURITY;
