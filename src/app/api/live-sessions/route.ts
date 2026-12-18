import { NextRequest, NextResponse } from 'next/server';
import type { LiveSession } from '@/types';
import { getCaller, getSupabaseServiceClient, hasRoleAtLeast } from '@/lib/server/requestAuth';
import { hasIntranetAccess } from '@/lib/server/intranetAccess';

/**
 * Live classes and their meeting links. They are stored in the private
 * `site_data` row "liveSessions", which the public cannot read, so meeting
 * links reach only signed-in students with intranet access.
 *
 * GET  -> { sessions, canManage }
 * POST { action: 'save', session } | { action: 'delete', id }   (instructors and admins)
 */
const KEY = 'liveSessions';
const MAX_SESSIONS = 300;

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function cleanMeetingUrl(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  try {
    const url = new URL(v.trim());
    return url.protocol === 'https:' && v.length <= 500 ? url.toString() : null;
  } catch {
    return null;
  }
}

function cleanSession(raw: any): LiveSession | string {
  const title = text(raw?.title, 120);
  if (!title) return 'Give the session a title.';
  const start = new Date(typeof raw?.starts_at === 'string' ? raw.starts_at : '');
  if (Number.isNaN(start.getTime())) return 'Choose a valid date and time.';
  const meeting_url = cleanMeetingUrl(raw?.meeting_url);
  if (!meeting_url) return 'The meeting link must be a full https:// link (for example from Google Meet or Zoom).';
  const duration = Math.round(Number(raw?.duration_minutes));
  const id = text(raw?.id, 60);
  return {
    id: /^[a-zA-Z0-9_-]+$/.test(id) ? id : `ls_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title,
    description: text(raw?.description, 600) || undefined,
    course_title: text(raw?.course_title, 120) || undefined,
    host_name: text(raw?.host_name, 80) || undefined,
    starts_at: start.toISOString(),
    duration_minutes: Number.isFinite(duration) ? Math.min(480, Math.max(15, duration)) : 60,
    meeting_url,
    updated_at: new Date().toISOString(),
  };
}

async function readSessions(): Promise<LiveSession[]> {
  const supabase = getSupabaseServiceClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from('site_data').select('data').eq('key', KEY).maybeSingle();
  if (error) throw new Error(error.message);
  return Array.isArray(data?.data) ? data.data : [];
}

const byStart = (a: LiveSession, b: LiveSession) => a.starts_at.localeCompare(b.starts_at);

export async function GET(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller) return NextResponse.json({ error: 'Sign in to see live sessions.' }, { status: 401 });
  const supabase = getSupabaseServiceClient();
  if (!(await hasIntranetAccess(caller, supabase))) {
    return NextResponse.json({ error: 'Live sessions are for students with a course pass.' }, { status: 403 });
  }
  try {
    const sessions = (await readSessions()).sort(byStart);
    return NextResponse.json({ sessions, canManage: hasRoleAtLeast(caller, 'instructor') });
  } catch (err) {
    console.warn('[live-sessions] read failed:', err);
    return NextResponse.json({ error: 'Could not load live sessions.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller || !hasRoleAtLeast(caller, 'instructor')) {
    return NextResponse.json({ error: 'Only instructors and admins can change live sessions.' }, { status: 403 });
  }
  const supabase = getSupabaseServiceClient();
  if (!supabase) return NextResponse.json({ error: 'The database is not available.' }, { status: 503 });

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  let sessions: LiveSession[];
  try {
    sessions = await readSessions();
  } catch {
    return NextResponse.json({ error: 'Could not load live sessions.' }, { status: 500 });
  }

  if (body?.action === 'delete') {
    const id = text(body.id, 60);
    sessions = sessions.filter((s) => s.id !== id);
  } else if (body?.action === 'save') {
    const session = cleanSession(body.session);
    if (typeof session === 'string') return NextResponse.json({ error: session }, { status: 400 });
    const index = sessions.findIndex((s) => s.id === session.id);
    if (index >= 0) sessions[index] = session;
    else sessions.push(session);
    // Keep the list bounded: drop the oldest past sessions first
    sessions.sort(byStart);
    while (sessions.length > MAX_SESSIONS) sessions.shift();
  } else {
    return NextResponse.json({ error: 'Unknown action.' }, { status: 400 });
  }

  const { error } = await supabase.from('site_data').upsert({ key: KEY, data: sessions, updated_at: new Date().toISOString() });
  if (error) {
    console.error('[live-sessions] save failed:', error.message);
    return NextResponse.json({ error: 'Could not save. Try again.' }, { status: 500 });
  }
  return NextResponse.json({ sessions: sessions.sort(byStart), canManage: true });
}
