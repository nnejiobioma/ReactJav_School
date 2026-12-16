-- ==============================================================================
-- ReactJav School - Security lockdown
--
-- Run this in Supabase Dashboard > SQL Editor AFTER deploying the app version
-- that routes all writes through /api/admin/persist, and AFTER setting
-- SUPABASE_SERVICE_ROLE_KEY on the server.
--
-- Why: users sign in with Firebase/Keycloak, so to Supabase every browser is
-- the anonymous "anon" role, and the anon key is public. Any policy that lets
-- anon write (or read private data) lets the whole internet do it.
--
-- After this script:
--   - Browsers (anon key) can only READ public site content
--     (site_data keys siteContent, courses, tracks).
--   - Profiles, enrollments, lesson progress and tutoring inquiries are
--     reachable only through the app's server, which verifies the user and
--     uses the service-role key (service role bypasses RLS).
--   - Role-changing database functions can no longer be called from browsers.
--
-- Safe to run more than once.
-- ==============================================================================

-- 1. PROFILES: no direct browser access at all
alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
drop policy if exists "Allow profile inserts from app" on public.profiles;
drop policy if exists "Allow profile updates from app" on public.profiles;

-- 2. SITE DATA: public read of published content only (not tutoring inquiries); no browser writes
alter table public.site_data enable row level security;

drop policy if exists "Anyone can read site data." on public.site_data;
drop policy if exists "Allow site data upsert" on public.site_data;
drop policy if exists "Anyone can read public site content." on public.site_data;
create policy "Anyone can read public site content."
  on public.site_data for select
  using (key in ('siteContent', 'courses', 'tracks'));

-- 3. ENROLLMENTS: no direct browser access
alter table public.enrollments enable row level security;

drop policy if exists "Anyone can read enrollments." on public.enrollments;
drop policy if exists "Allow enrollments upsert" on public.enrollments;

-- 4. LESSON PROGRESS: no direct browser access
alter table public.lesson_progress enable row level security;

drop policy if exists "Anyone can read their own lesson progress." on public.lesson_progress;
drop policy if exists "Allow lesson progress upsert" on public.lesson_progress;

-- 5. FUNCTIONS: security-definer functions bypass RLS, so browsers must not call
--    the ones that change roles or read other users' data.
do $$
declare
  fn text;
begin
  foreach fn in array array[
    'public.admin_set_user_role(text, text)',
    'public.admin_set_user_role(uuid, text)',
    'public.get_course_progress(uuid, uuid)'
  ]
  loop
    if to_regprocedure(fn) is not null then
      execute format('revoke execute on function %s from public, anon, authenticated', fn);
    end if;
  end loop;
end $$;

-- ==============================================================================
-- Check: these should return no rows that grant access to anon with "true".
--   select tablename, policyname, cmd, qual, with_check
--   from pg_policies where schemaname = 'public'
--   order by tablename;
-- ==============================================================================
