-- ReactJav: reset every learner's course records (December 2026).
--
-- Every course now needs a course pass, so all learners start again.
-- Run this ONCE in the Supabase SQL editor (Dashboard > SQL Editor > New query).
--
-- It removes:
--   * all lesson progress, quiz results and final-test passes (so all certificates),
--   * all course and pass payments (programme and subscription requests),
--   * the pass status saved on student profiles.
-- It keeps:
--   * accounts, roles and profile details,
--   * 1-on-1 tutoring enrolments and their payments,
--   * courses, tracks, blog posts and site content.
--
-- This cannot be undone. Take a backup first if you might want the old records.

begin;

-- 1. Lesson progress, quiz results and final-test passes (certificates come from these)
delete from public.lesson_progress;

-- 2. Old course enrolments, if that table exists
do $$
begin
  if to_regclass('public.enrollments') is not null then
    execute 'delete from public.enrollments';
  end if;
end $$;

-- 3. Payment requests: keep only tutoring ones
update public.site_data
set data = coalesce(
      (select jsonb_agg(r) from jsonb_array_elements(data) r where r->>'kind' = 'tutoring'),
      '[]'::jsonb
    ),
    updated_at = timezone('utc'::text, now())
where key = 'accessRequests' and jsonb_typeof(data) = 'array';

update public.site_data
set data = '[]'::jsonb,
    updated_at = timezone('utc'::text, now())
where key = 'accessRequests' and jsonb_typeof(data) <> 'array';

-- 4. Pass status on student profiles (tutoring students keep theirs)
update public.profiles
set subscription_status = 'none',
    subscription_plan = null,
    payment_reference = null,
    payment_date = null,
    admin_granted = false
where coalesce(role, 'student') = 'student'
  and coalesce(tutoring_enrolled, false) = false;

commit;

-- Check: all three should be 0
select
  (select count(*) from public.lesson_progress) as progress_rows,
  (select count(*) from public.site_data, jsonb_array_elements(data) r
     where key = 'accessRequests' and r->>'kind' <> 'tutoring') as course_payments,
  (select count(*) from public.profiles
     where subscription_status <> 'none' and coalesce(role, 'student') = 'student'
       and coalesce(tutoring_enrolled, false) = false) as students_with_pass_status;
