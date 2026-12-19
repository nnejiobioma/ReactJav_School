import { NextRequest, NextResponse } from 'next/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { UserRole } from '@/types';
import { ROLE_PRIVILEGES } from '@/types';
import {
  findProfileRowsByEmail,
  getCaller,
  getSupabaseServiceClient,
  hasRoleAtLeast,
  type Caller,
} from '@/lib/server/requestAuth';

/**
 * Team & roles: who is staff, and changing a person's role.
 *
 * GET  ?q=<name or email>  -> { me, staff, results, log }        (admins)
 * POST { email, role }     -> { person, staff, log }             (admins)
 *
 * Admins may make someone an instructor or a student again. Only a super
 * admin may give or take away the admin and super admin roles. Nobody can
 * change their own role, and the last super admin always stays.
 */
const ROLES: UserRole[] = ['student', 'instructor', 'admin', 'super_admin'];
const HIGH_ROLES: UserRole[] = ['admin', 'super_admin'];
const LOG_KEY = 'roleChanges';
const MAX_LOG = 500;

interface Person {
  email: string;
  full_name: string;
  role: UserRole;
  created_at?: string;
}

interface LogEntry {
  at: string;
  by: string;
  email: string;
  from: UserRole;
  to: UserRole;
}

const error = (message: string, status = 400) => NextResponse.json({ error: message }, { status });
const asRole = (v: unknown): UserRole => (ROLES.includes(v as UserRole) ? (v as UserRole) : 'student');
const RANK: Record<UserRole, number> = { student: 0, instructor: 1, admin: 2, super_admin: 3 };

/** One entry per email address, keeping its highest role (as getCaller does). */
function toPeople(rows: Record<string, any>[]): Person[] {
  const byEmail = new Map<string, Person>();
  for (const row of rows) {
    const email = String(row.email || '').trim().toLowerCase();
    if (!email) continue;
    const person: Person = {
      email,
      full_name: String(row.full_name || '').trim() || email.split('@')[0],
      role: asRole(row.role),
      created_at: row.created_at || undefined,
    };
    const seen = byEmail.get(email);
    if (!seen || RANK[person.role] > RANK[seen.role]) byEmail.set(email, person);
  }
  return Array.from(byEmail.values());
}

async function readStaff(supabase: SupabaseClient): Promise<Person[]> {
  const { data, error: err } = await supabase
    .from('profiles')
    .select('email, full_name, role, created_at')
    .in('role', ['instructor', 'admin', 'super_admin'])
    .limit(500);
  if (err) throw new Error(err.message);
  return toPeople(data || []).sort((a, b) => RANK[b.role] - RANK[a.role] || a.full_name.localeCompare(b.full_name));
}

/** People whose email or name contains `q` (LIKE wildcards in `q` are matched literally). */
async function search(supabase: SupabaseClient, q: string): Promise<Person[]> {
  const term = q.trim().toLowerCase().slice(0, 100);
  if (term.length < 2) return [];
  const pattern = `%${term.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  const cols = 'email, full_name, role, created_at';
  const [byEmail, byName] = await Promise.all([
    supabase.from('profiles').select(cols).ilike('email', pattern).limit(20),
    supabase.from('profiles').select(cols).ilike('full_name', pattern).limit(20),
  ]);
  if (byEmail.error) throw new Error(byEmail.error.message);
  return toPeople([...(byEmail.data || []), ...(byName.data || [])]).slice(0, 20);
}

async function readLog(supabase: SupabaseClient): Promise<LogEntry[]> {
  const { data } = await supabase.from('site_data').select('data').eq('key', LOG_KEY).maybeSingle();
  return Array.isArray(data?.data) ? data.data : [];
}

async function requireAdmin(req: NextRequest): Promise<{ caller: Caller; supabase: SupabaseClient } | NextResponse> {
  const caller = await getCaller(req);
  if (!caller) return error('Sign in to manage the team.', 401);
  if (!hasRoleAtLeast(caller, 'admin')) return error('Only admins can manage the team.', 403);
  const supabase = getSupabaseServiceClient();
  if (!supabase) return error('The database is not available.', 503);
  return { caller, supabase };
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;
  const { caller, supabase } = auth;
  try {
    const q = req.nextUrl.searchParams.get('q') || '';
    const [staff, results, log] = await Promise.all([readStaff(supabase), search(supabase, q), readLog(supabase)]);
    return NextResponse.json({ me: { email: caller.email.toLowerCase(), role: caller.role }, staff, results, log: log.slice(0, 50) });
  } catch (err) {
    console.warn('[roles] read failed:', err);
    return error('Could not load the team. Try again.', 500);
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;
  const { caller, supabase } = auth;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return error('Invalid JSON.');
  }
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const role = body?.role as UserRole;
  if (!email) return error('Choose a person.');
  if (!ROLES.includes(role)) return error('Choose a valid role.');
  if (email === caller.email.toLowerCase()) return error('You cannot change your own role. Ask another super admin.', 403);

  try {
    const rows = await findProfileRowsByEmail(supabase, email);
    if (rows.length === 0) return error('No account uses this email. Ask the person to create an account first.', 404);
    const current = toPeople(rows)[0];
    if (current.role === role) return error(`${current.full_name} is already ${label(role)}.`);

    const isSuper = hasRoleAtLeast(caller, 'super_admin');
    if (!isSuper && (HIGH_ROLES.includes(role) || HIGH_ROLES.includes(current.role))) {
      return error('Only a super admin can give or remove the admin and super admin roles.', 403);
    }
    if (current.role === 'super_admin') {
      const others = (await readStaff(supabase)).filter((p) => p.role === 'super_admin' && p.email !== email);
      if (others.length === 0) return error('This is the last super admin. Make someone else a super admin first.', 409);
    }

    const ids = rows.map((r) => r.id).filter((id): id is string => typeof id === 'string' && !!id);
    const now = new Date().toISOString();
    let { error: updateErr } = await supabase
      .from('profiles')
      .update({ role, privileges: ROLE_PRIVILEGES[role], updated_at: now })
      .in('id', ids);
    if (updateErr) {
      // The table may not have a privileges column
      ({ error: updateErr } = await supabase.from('profiles').update({ role, updated_at: now }).in('id', ids));
    }
    if (updateErr) {
      console.error('[roles] update failed:', updateErr.message);
      // An older database trigger refuses role changes made by the app's server
      if (/only super administrators/i.test(updateErr.message)) {
        return error(
          'The database refused the change. Run supabase/allow_server_role_changes.sql once in the Supabase SQL Editor, then try again.',
          500
        );
      }
      return error(`Could not change the role: ${updateErr.message}`, 500);
    }

    const entry: LogEntry = { at: now, by: caller.email.toLowerCase(), email, from: current.role, to: role };
    const log = [entry, ...(await readLog(supabase))].slice(0, MAX_LOG);
    const { error: logErr } = await supabase.from('site_data').upsert({ key: LOG_KEY, data: log, updated_at: now });
    if (logErr) console.warn('[roles] log write failed:', logErr.message);

    return NextResponse.json({ person: { ...current, role }, staff: await readStaff(supabase), log: log.slice(0, 50) });
  } catch (err) {
    console.warn('[roles] change failed:', err);
    return error('Could not change the role. Try again.', 500);
  }
}

function label(role: UserRole): string {
  return { student: 'a student', instructor: 'an instructor', admin: 'an admin', super_admin: 'a super admin' }[role];
}
