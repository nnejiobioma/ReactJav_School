-- ==============================================================================
-- ReactJav School - Protect paid course content
--
-- Lesson text, videos and quizzes are now sent by the website's server, which
-- checks that the student has a current course pass. This stops browsers from
-- reading the whole course list straight from the database with the public key,
-- which would skip that check.
--
-- Run once in Supabase Dashboard > SQL Editor > New query > paste > Run.
-- It changes only who may READ the site_data table; no data is changed.
-- The website keeps working: its server reads courses with the service key.
-- ==============================================================================

drop policy if exists "Anyone can read public site content." on public.site_data;
create policy "Anyone can read public site content."
  on public.site_data for select
  using (key in ('siteContent', 'tracks'));

-- Check: every row below should list only siteContent and tracks.
-- If another row mentions 'courses' (or has no key list at all), tell your developer.
select policyname, cmd, roles, qual
from pg_policies
where schemaname = 'public' and tablename = 'site_data';
