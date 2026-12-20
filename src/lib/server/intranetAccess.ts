import 'server-only';
import path from 'path';
import type { SupabaseClient } from '@supabase/supabase-js';
import { DATA_DIR, readJsonFile } from '@/lib/server/publicData';
import { hasRoleAtLeast, type Caller } from '@/lib/server/requestAuth';
import { isPassPlanId } from '@/lib/passes';

const ACCESS_REQUESTS_FILE = path.join(DATA_DIR, 'persistedAccessRequests.json');

async function readAccessRequests(supabase: SupabaseClient | null): Promise<any[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('site_data').select('data').eq('key', 'accessRequests').maybeSingle();
      if (!error && Array.isArray(data?.data)) return data.data;
    } catch {
      // fall back to the bundled file
    }
  }
  return readJsonFile<any[]>(ACCESS_REQUESTS_FILE, []);
}

/**
 * The same rule as the lesson page: staff, a course pass that has not ended, or
 * an approved payment for this course that has not ended.
 */
export async function hasCourseAccess(caller: Caller | null, courseId: string, supabase: SupabaseClient | null): Promise<boolean> {
  if (!caller) return false;
  if (hasRoleAtLeast(caller, 'instructor')) return true;
  const email = (caller.email || '').toLowerCase();
  if (!email) return false;
  const now = new Date().toISOString();
  const requests = await readAccessRequests(supabase);
  return requests.some((r) => {
    if ((r?.user_email || '').toLowerCase() !== email || r.status !== 'active') return false;
    if (r.expires_at && r.expires_at <= now) return false;
    if (r.kind === 'subscription') return isPassPlanId(r.plan_id) && !!r.expires_at;
    return r.course_id === courseId;
  });
}

/**
 * The same rule as the intranet pages: staff, tutoring students, and students
 * with an approved request (a course pass or course payment) that has not ended.
 */
export async function hasIntranetAccess(caller: Caller, supabase: SupabaseClient | null): Promise<boolean> {
  if (hasRoleAtLeast(caller, 'instructor')) return true;
  if (caller.profileRow?.tutoring_enrolled === true) return true;
  const email = (caller.email || '').toLowerCase();
  if (!email) return false;
  const now = new Date().toISOString();
  const requests = await readAccessRequests(supabase);
  return requests.some(
    (r) =>
      (r?.user_email || '').toLowerCase() === email &&
      r.status === 'active' &&
      (!r.expires_at || r.expires_at > now)
  );
}
