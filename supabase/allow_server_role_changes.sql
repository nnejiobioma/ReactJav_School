-- ==============================================================================
-- ReactJav School - Let the app's server change roles
--
-- Run this once in Supabase Dashboard > SQL Editor.
--
-- Why: an older setup added the trigger "tr_profile_role_security", which only
-- lets a signed-in Supabase super admin change a role. Users now sign in with
-- Firebase, and the app's server (Team & roles page, /api/admin/roles) checks
-- who is an admin and then saves with the service-role key. The trigger sees
-- no Supabase user there and refuses every role change.
--
-- After this script, role changes are allowed:
--   - from the app's server (service-role key), which checks the rules itself:
--     admins may make instructors, only super admins may give admin roles,
--     nobody changes their own role, the last super admin stays;
--   - and, as before, from a signed-in Supabase super admin.
-- Everyone else, including anyone holding the public anon key, is still
-- refused, and new profiles still start as students.
--
-- Safe to run more than once, and safe if the trigger does not exist.
-- ==============================================================================

create or replace function public.handle_profile_role_security()
returns trigger as $$
declare
  v_request_role text := coalesce(
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  );
  v_is_super_admin boolean := false;
begin
  -- The app's server, using the service-role key, has already checked the caller
  if v_request_role = 'service_role' then
    return NEW;
  end if;

  if auth.uid() is not null then
    select exists (
      select 1 from public.profiles where id = auth.uid() and role = 'super_admin'
    ) into v_is_super_admin;
  end if;

  if TG_OP = 'INSERT' then
    if not v_is_super_admin then
      NEW.role := 'student';
    end if;
  elsif TG_OP = 'UPDATE' and NEW.role is distinct from OLD.role then
    if not v_is_super_admin then
      raise exception 'Access Denied: Only Super Administrators hold rights to alter user roles.';
    end if;
  end if;
  return NEW;
end;
$$ language plpgsql security definer set search_path = public;
