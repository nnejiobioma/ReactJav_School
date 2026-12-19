import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { TutoringAttendanceRecord, TutoringStudent } from '@/types';
import { hasRoleAtLeast, type Caller } from '@/lib/server/requestAuth';

/**
 * 1-on-1 tutoring attendance, kept in the private `site_data` row
 * "tutoringAttendance" (the public cannot read it). A class counts only when
 * the student and the tutor have both confirmed it, each from their own
 * signed-in account, so it can be used to pay tutors.
 */
const KEY = 'tutoringAttendance';

export const isValidSession = (s: TutoringAttendanceRecord) => !!s.student_confirmed_at && !!s.tutor_confirmed_at;

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const lower = (v: unknown) => (typeof v === 'string' ? v.trim().toLowerCase() : '');

/** Students with an approved 1-on-1 tutoring request, one entry per account. */
export async function readTutoringStudents(supabase: SupabaseClient): Promise<TutoringStudent[]> {
  const { data, error } = await supabase.from('site_data').select('data').eq('key', 'accessRequests').maybeSingle();
  if (error) throw new Error(error.message);
  const requests: any[] = Array.isArray(data?.data) ? data.data : [];
  const byEmail = new Map<string, TutoringStudent>();
  for (const r of requests) {
    const email = lower(r?.user_email);
    if (r?.kind !== 'tutoring' || r.status !== 'active' || !email || byEmail.has(email)) continue;
    // A parent may apply for a child: show the learner's name with the account's
    const learner = text(r.details?.learnerName, 120);
    const account = text(r.user_name, 120) || email.split('@')[0];
    byEmail.set(email, {
      email,
      name: learner && learner.toLowerCase() !== account.toLowerCase() ? `${learner} (${account})` : account,
      track_name: text(r.track_name, 200) || undefined,
    });
  }
  return Array.from(byEmail.values()).sort((a, b) => a.name.localeCompare(b.name));
}

interface Stored {
  sessions: TutoringAttendanceRecord[];
  /** The row's updated_at when it was read, for a safe write; null if there is no row yet */
  version: string | null;
}

async function readStored(supabase: SupabaseClient): Promise<Stored> {
  const { data, error } = await supabase.from('site_data').select('data, updated_at').eq('key', KEY).maybeSingle();
  if (error) throw new Error(error.message);
  return { sessions: Array.isArray(data?.data) ? data.data : [], version: data ? data.updated_at ?? null : null };
}

export async function readSessions(supabase: SupabaseClient): Promise<TutoringAttendanceRecord[]> {
  return (await readStored(supabase)).sessions;
}

/**
 * Writes only if nobody else saved since we read (otherwise returns false),
 * so a student and a tutor confirming at the same moment never undo each other.
 */
async function writeIfUnchanged(supabase: SupabaseClient, sessions: TutoringAttendanceRecord[], version: string | null) {
  const updated_at = new Date().toISOString();
  if (version === null) {
    const { error } = await supabase.from('site_data').insert({ key: KEY, data: sessions, updated_at });
    return !error;
  }
  const { data, error } = await supabase
    .from('site_data')
    .update({ data: sessions, updated_at })
    .eq('key', KEY)
    .eq('updated_at', version)
    .select('key');
  return !error && !!data && data.length > 0;
}

/** Applies `change` to the latest list and saves it, retrying if someone saved in between. */
export async function updateSessions(
  supabase: SupabaseClient,
  change: (sessions: TutoringAttendanceRecord[]) => TutoringAttendanceRecord[] | string
): Promise<TutoringAttendanceRecord[] | string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { sessions, version } = await readStored(supabase);
    const next = change(sessions.map((s) => ({ ...s })));
    if (typeof next === 'string') return next;
    if (await writeIfUnchanged(supabase, next, version)) return next;
  }
  return 'Someone else was saving at the same time. Please try again.';
}

/** What this caller may see: their own classes, a tutor's classes, or everything for admins. */
export function visibleTo(caller: Caller, sessions: TutoringAttendanceRecord[]): TutoringAttendanceRecord[] {
  if (hasRoleAtLeast(caller, 'admin')) return sessions;
  const email = caller.email.toLowerCase();
  return sessions.filter((s) => s.student_email === email || s.tutor_email === email);
}

/** Checks a new class from a tutor; returns the record or a message for the tutor. */
export function newSession(caller: Caller, raw: any, students: TutoringStudent[]): TutoringAttendanceRecord | string {
  const student = students.find((s) => s.email === lower(raw?.student_email));
  if (!student) return 'Choose a student with an approved 1-on-1 tutoring request.';
  if (student.email === caller.email.toLowerCase()) return 'You cannot record a class with yourself.';
  const start = new Date(typeof raw?.starts_at === 'string' ? raw.starts_at : '');
  if (Number.isNaN(start.getTime())) return 'Choose a valid date and start time.';
  const yearMs = 365 * 24 * 60 * 60 * 1000;
  if (Math.abs(start.getTime() - Date.now()) > yearMs) return 'The class must be within a year of today.';
  const duration = Math.round(Number(raw?.duration_minutes));
  const profile = caller.profileRow;
  return {
    id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    student_email: student.email,
    student_name: student.name,
    track_name: student.track_name,
    tutor_email: caller.email.toLowerCase(),
    tutor_name: text(profile?.full_name, 120) || caller.email.split('@')[0],
    starts_at: start.toISOString(),
    duration_minutes: Number.isFinite(duration) ? Math.min(240, Math.max(15, duration)) : 60,
    topic: text(raw?.topic, 200) || undefined,
    created_at: new Date().toISOString(),
    student_confirmed_at: null,
    tutor_confirmed_at: null,
  };
}

/**
 * The caller confirms (or takes back) their own side of a class. Only the
 * student can confirm as the student and only the class's tutor as the tutor.
 * A class can't be confirmed before it starts, and once both have confirmed
 * it is final.
 */
export function confirmSession(
  caller: Caller,
  sessions: TutoringAttendanceRecord[],
  id: string,
  confirmed: boolean
): TutoringAttendanceRecord[] | string {
  const session = sessions.find((s) => s.id === id);
  if (!session) return 'This class was not found. Reload the page.';
  const email = caller.email.toLowerCase();
  const side = email === session.student_email ? 'student_confirmed_at' : email === session.tutor_email ? 'tutor_confirmed_at' : null;
  if (!side) return 'Only the student and the tutor of this class can confirm it.';
  if (isValidSession(session)) return 'This class is already confirmed by both of you and can no longer be changed.';
  if (confirmed && new Date(session.starts_at).getTime() > Date.now()) return 'You can confirm a class once it has started.';
  session[side] = confirmed ? new Date().toISOString() : null;
  return sessions;
}

/** Tutors can remove their own classes until both sides confirm; admins can remove any. */
export function removeSession(caller: Caller, sessions: TutoringAttendanceRecord[], id: string): TutoringAttendanceRecord[] | string {
  const session = sessions.find((s) => s.id === id);
  if (!session) return 'This class was not found. Reload the page.';
  const isAdmin = hasRoleAtLeast(caller, 'admin');
  if (!isAdmin && session.tutor_email !== caller.email.toLowerCase()) return 'Only the tutor of this class or an admin can remove it.';
  if (!isAdmin && isValidSession(session)) return 'A class confirmed by both of you can only be removed by an admin.';
  return sessions.filter((s) => s.id !== id);
}
