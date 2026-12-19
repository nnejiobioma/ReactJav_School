import { NextRequest, NextResponse } from 'next/server';
import { getCaller, getSupabaseServiceClient, hasRoleAtLeast } from '@/lib/server/requestAuth';
import {
  confirmSession,
  newSession,
  readSessions,
  readTutoringStudents,
  removeSession,
  updateSessions,
  visibleTo,
} from '@/lib/server/tutoringAttendance';

/**
 * 1-on-1 tutoring attendance.
 *
 * GET  -> { role: 'student' | 'tutor' | 'admin', me, sessions, students }
 * POST { action: 'create', session: { student_email, starts_at, duration_minutes, topic } }  (tutors)
 *      { action: 'confirm', id, confirmed }   (the class's student or tutor, for their own side)
 *      { action: 'remove', id }               (the class's tutor before both confirm, or an admin)
 */
const error = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

export async function GET(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller) return error('Sign in to see your tutoring attendance.', 401);
  const supabase = getSupabaseServiceClient();
  if (!supabase) return error('The database is not available.', 503);
  try {
    const isTutor = hasRoleAtLeast(caller, 'instructor');
    const students = await readTutoringStudents(supabase);
    const email = caller.email.toLowerCase();
    if (!isTutor && !students.some((s) => s.email === email)) {
      return error('Attendance is for students with an approved 1-on-1 tutoring request.', 403);
    }
    const sessions = visibleTo(caller, await readSessions(supabase));
    return NextResponse.json({
      role: hasRoleAtLeast(caller, 'admin') ? 'admin' : isTutor ? 'tutor' : 'student',
      me: { email },
      sessions,
      students: isTutor ? students : [],
    });
  } catch (err) {
    console.warn('[tutoring-attendance] read failed:', err);
    return error('Could not load attendance. Try again.', 500);
  }
}

export async function POST(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller) return error('Sign in to record attendance.', 401);
  const supabase = getSupabaseServiceClient();
  if (!supabase) return error('The database is not available.', 503);
  let body: any;
  try {
    body = await req.json();
  } catch {
    return error('Invalid JSON.');
  }
  const id = typeof body?.id === 'string' ? body.id.slice(0, 80) : '';

  try {
    let result: Awaited<ReturnType<typeof updateSessions>>;
    if (body?.action === 'create') {
      if (!hasRoleAtLeast(caller, 'instructor')) return error('Only tutors can add classes.', 403);
      const session = newSession(caller, body.session, await readTutoringStudents(supabase));
      if (typeof session === 'string') return error(session);
      result = await updateSessions(supabase, (all) => [...all, session]);
    } else if (body?.action === 'confirm') {
      result = await updateSessions(supabase, (all) => confirmSession(caller, all, id, body.confirmed !== false));
    } else if (body?.action === 'remove') {
      result = await updateSessions(supabase, (all) => removeSession(caller, all, id));
    } else {
      return error('Unknown action.');
    }
    if (typeof result === 'string') return error(result, 409);
    return NextResponse.json({ sessions: visibleTo(caller, result) });
  } catch (err) {
    console.warn('[tutoring-attendance] save failed:', err);
    return error('Could not save. Try again.', 500);
  }
}
