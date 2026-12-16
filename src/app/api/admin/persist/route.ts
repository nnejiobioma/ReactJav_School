import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import { Course, Profile } from '@/types';
import { AcademyTrack } from '@/data/academyTracks';
import { toValidUuid } from '@/lib/utils';
import {
  Caller,
  getCaller,
  getSupabaseServiceClient,
  hasRoleAtLeast,
  isCallerUserId,
  PRIVILEGED_PROFILE_FIELDS,
} from '@/lib/server/requestAuth';

/**
 * Site persistence API.
 *
 * GET  - public site content (site text, courses, tracks) for everyone;
 *        user profiles and tutoring inquiries only for admins (a signed-in
 *        non-admin receives only their own profile).
 * POST - every write is checked against the caller's identity and role,
 *        which come from a verified token and the database, never the body.
 */

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const SITE_CONTENT_FILE = path.join(DATA_DIR, 'persistedSiteContent.json');
const COURSES_FILE = path.join(DATA_DIR, 'persistedCourses.json');
const TRACKS_FILE = path.join(DATA_DIR, 'persistedAcademyTracks.json');
const PROFILES_FILE = path.join(DATA_DIR, 'persistedProfiles.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'persistedTutoringInquiries.json');

const MAX_INQUIRY_BYTES = 20_000;

/** Read-only client for public site_data, used only when no service key is configured. */
function getPublicReadClient(): SupabaseClient | null {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!rawUrl || !anonKey) return null;
  try {
    return createClient(rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, ''), anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch {
    return null;
  }
}

function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {}
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch {
    // Readonly on Vercel or missing file
  }
  return fallback;
}

function writeJsonFile(filePath: string, data: any): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch {
    // Non-fatal on serverless hosts like Vercel with read-only filesystems
    return false;
  }
}

function isValidCourseList(courses: any, requiredSection: string): boolean {
  return (
    Array.isArray(courses) &&
    courses.length >= INITIAL_COURSES.length &&
    courses.some((c: any) => c.id === 'crs_coding_with_ai_14') &&
    courses.some((c: any) => c.id === 'crs_ai_basics_02' && c.sections?.some((s: any) => s.id === requiredSection)) &&
    !courses.some((c: any) => c.id === 'crs_nextjs_supabase_01')
  );
}

/** Lesson outline without content, quizzes, notes or resources. */
function toLessonOutline(l: any): any {
  return {
    id: l.id,
    section_id: l.section_id,
    parent_lesson_id: l.parent_lesson_id ?? null,
    title: l.title,
    type: l.type,
    duration_seconds: l.duration_seconds,
    position: l.position,
    is_free_preview: !!l.is_free_preview,
    ...(Array.isArray(l.sub_lessons) && l.sub_lessons.length
      ? { sub_lessons: l.sub_lessons.map(toLessonOutline) }
      : {}),
  };
}

/**
 * Course catalog for listing pages: every course field and the section/lesson
 * outline, but no lesson content. A small fraction of the full course data.
 */
function toCourseCatalog(courses: Course[]): Course[] {
  return courses.map((c) => ({
    ...c,
    sections: (c.sections || []).map((s) => ({
      id: s.id,
      course_id: s.course_id,
      title: s.title,
      position: s.position,
      lessons: (s.lessons || []).map(toLessonOutline),
    })),
  }));
}

/**
 * JSON response with an ETag. Browsers revalidate with If-None-Match and get a
 * bodiless 304 when nothing changed, so large course data is only downloaded
 * after an edit.
 */
function jsonWithEtag(req: NextRequest, payload: unknown): Response {
  const body = JSON.stringify(payload);
  const etag = `"${crypto.createHash('sha1').update(body).digest('base64url')}"`;
  const headers = { ETag: etag, 'Cache-Control': 'no-cache' };
  if (req.headers.get('if-none-match') === etag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(body, { status: 200, headers: { ...headers, 'Content-Type': 'application/json' } });
}

function mapProfileRow(p: any): Profile {
  return {
    id: p.id,
    firebase_uid: p.firebase_uid || undefined,
    email: p.email,
    full_name: p.full_name || p.email?.split('@')[0] || 'Learner',
    avatar_url: p.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(p.full_name || p.email)}`,
    bio: p.bio || undefined,
    phone: p.phone || undefined,
    country: p.country || undefined,
    state: p.state || undefined,
    education_level: p.education_level || undefined,
    preferred_track: p.preferred_track || undefined,
    experience_level: p.experience_level || undefined,
    career_goal: p.career_goal || undefined,
    emergency_contact: p.emergency_contact || undefined,
    role: p.role || 'student',
    subscription_status: p.subscription_status || 'none',
    subscription_plan: p.subscription_plan || undefined,
    payment_reference: p.payment_reference || undefined,
    payment_date: p.payment_date || undefined,
    admin_granted: !!p.admin_granted,
    granted_at: p.granted_at || undefined,
    granted_by: p.granted_by || undefined,
    rejection_reason: p.rejection_reason || undefined,
    tutoring_enrolled: !!p.tutoring_enrolled,
    tutoring_track_id: p.tutoring_track_id || undefined,
    tutoring_track_name: p.tutoring_track_name || undefined,
    registration_completed: !!p.registration_completed,
    privacy_accepted: p.privacy_accepted !== undefined ? !!p.privacy_accepted : false,
    privacy_accepted_at: p.privacy_accepted_at || undefined,
    terms_accepted: p.terms_accepted !== undefined ? !!p.terms_accepted : false,
    terms_accepted_at: p.terms_accepted_at || undefined,
    created_at: p.created_at || new Date().toISOString(),
  } as Profile;
}

async function readSiteData(supabase: SupabaseClient | null, key: string): Promise<any | undefined> {
  if (!supabase) return undefined;
  try {
    const { data, error } = await supabase.from('site_data').select('data').eq('key', key).maybeSingle();
    if (!error && data) return data.data;
  } catch {}
  return undefined;
}

async function writeSiteData(supabase: SupabaseClient | null, key: string, data: any): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('site_data').upsert({
      key,
      data,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      console.error(`[Persist API] site_data upsert (${key}) failed:`, error.message);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function forbidden(message = 'You do not have permission to do this.') {
  return NextResponse.json({ error: message }, { status: 403 });
}

function unauthorized() {
  return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });
}

// ==========================================
// GET
// ==========================================

export async function GET(req: NextRequest) {
  try {
    // Lightweight per-user reads: the caller's own profile or lesson progress
    const scope = req.nextUrl.searchParams.get('scope');
    if (scope === 'me' || scope === 'progress') {
      const caller = await getCaller(req);
      if (!caller) return unauthorized();
      if (scope === 'me') {
        return NextResponse.json({ profile: caller.profileRow ? mapProfileRow(caller.profileRow) : null });
      }
      const service = getSupabaseServiceClient();
      if (!service) return NextResponse.json({ progress: [] });
      const ids = Array.from(
        new Set([toValidUuid(caller.uid), ...(caller.profileId ? [toValidUuid(caller.profileId)] : [])])
      );
      const { data, error } = await service.from('lesson_progress').select('*').in('user_id', ids);
      return NextResponse.json({ progress: error || !data ? [] : data });
    }

    let siteContent = readJsonFile(SITE_CONTENT_FILE, DEFAULT_SITE_CONTENT);
    if (siteContent?.hero?.title_prefix === 'Every Programme Leads to a') {
      siteContent = DEFAULT_SITE_CONTENT;
    }
    const wantsCourses = scope === 'courses' || scope === 'catalog';
    let courses: Course[] = INITIAL_COURSES;
    if (wantsCourses) {
      const fromFile = readJsonFile(COURSES_FILE, INITIAL_COURSES);
      if (isValidCourseList(fromFile, 'sec_aif_06')) courses = fromFile;
    }
    let tracks = readJsonFile(TRACKS_FILE, ACADEMY_TRACKS);

    const service = getSupabaseServiceClient();
    const reader = service || getPublicReadClient();

    // Public site content stored in Supabase takes priority over bundled files
    if (reader) {
      try {
        const { data: rows, error } = await reader
          .from('site_data')
          .select('key, data')
          .in('key', wantsCourses ? ['courses'] : ['siteContent', 'tracks']);
        if (!error && rows) {
          rows.forEach((row: any) => {
            if (row.key === 'siteContent' && row.data && row.data.hero?.title_prefix !== 'Every Programme Leads to a') {
              siteContent = row.data;
            }
            if (row.key === 'courses' && isValidCourseList(row.data, 'sec_aif_06')) {
              courses = row.data;
            }
            if (row.key === 'tracks' && Array.isArray(row.data)) tracks = row.data;
          });
        }
      } catch (dbErr) {
        console.warn('[Persist API] Supabase site_data fetch fallback:', dbErr);
      }
    }

    // Course data is large, so it is only sent when asked for:
    // full content for lesson/course pages, the outline catalog for listings.
    if (wantsCourses) {
      return jsonWithEtag(req, { courses: scope === 'catalog' ? toCourseCatalog(courses) : courses });
    }

    const response: Record<string, any> = { siteContent, tracks };

    // Private data: only for signed-in callers
    const caller = await getCaller(req);
    if (caller && hasRoleAtLeast(caller, 'admin')) {
      let profiles = readJsonFile<Profile[]>(PROFILES_FILE, []);
      let inquiries = readJsonFile<any[]>(INQUIRIES_FILE, []);
      if (service) {
        try {
          const { data: dbProfiles, error: pErr } = await service
            .from('profiles')
            .select('*')
            .order('created_at', { ascending: false });
          if (!pErr && dbProfiles && dbProfiles.length > 0) {
            const profileMap = new Map<string, Profile>();
            profiles.forEach((p) => profileMap.set(p.id, p));
            dbProfiles.forEach((p: any) => {
              const mapped = mapProfileRow(p);
              profileMap.set(mapped.id, mapped);
              if (mapped.email) profileMap.set(mapped.email.toLowerCase(), mapped);
            });
            profiles = Array.from(new Set(profileMap.values()));
          }
        } catch (dbErr) {
          console.warn('[Persist API] Supabase profiles fetch fallback:', dbErr);
        }
        const dbInquiries = await readSiteData(service, 'inquiries');
        if (Array.isArray(dbInquiries)) inquiries = dbInquiries;
      }
      response.profiles = profiles;
      response.inquiries = inquiries;
    } else if (caller?.profileRow) {
      response.profiles = [mapProfileRow(caller.profileRow)];
    }

    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ==========================================
// POST
// ==========================================

/** Profile columns a user may set on their own row. */
const SELF_EDITABLE_PROFILE_COLUMNS = [
  'full_name',
  'avatar_url',
  'bio',
  'phone',
  'country',
  'state',
  'education_level',
  'preferred_track',
  'experience_level',
  'career_goal',
  'emergency_contact',
  'tutoring_track_id',
  'tutoring_track_name',
  'registration_completed',
  'privacy_accepted',
  'privacy_accepted_at',
  'terms_accepted',
  'terms_accepted_at',
] as const;

/** Extra profile columns only an admin may set. */
const ADMIN_PROFILE_COLUMNS = [
  'role',
  'subscription_status',
  'subscription_plan',
  'payment_reference',
  'admin_granted',
  'tutoring_enrolled',
] as const;

const CORE_PROFILE_COLUMNS = ['full_name', 'avatar_url', 'bio'] as const;

function pickColumns(source: Record<string, any>, columns: readonly string[]): Record<string, any> {
  const out: Record<string, any> = {};
  columns.forEach((col) => {
    if (source[col] !== undefined) out[col] = source[col] === '' ? null : source[col];
  });
  return out;
}

async function saveProfile(caller: Caller, data: any, supabase: SupabaseClient | null) {
  if (!data || typeof data !== 'object') {
    return NextResponse.json({ error: 'Invalid profile.' }, { status: 400 });
  }

  const isAdmin = hasRoleAtLeast(caller, 'admin');
  const targetEmail = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const isSelf = targetEmail ? targetEmail === caller.email : isCallerUserId(caller, data.id);

  if (!isSelf && !isAdmin) return forbidden();

  // Granting admin or super-admin is reserved for super admins
  if (isAdmin && (data.role === 'admin' || data.role === 'super_admin') && !hasRoleAtLeast(caller, 'super_admin')) {
    const existingRole = isSelf ? caller.role : undefined;
    if (data.role !== existingRole) return forbidden('Only a super admin can grant admin roles.');
  }

  // Non-admins can never set privileged fields, not even on their own profile
  const safeData: Record<string, any> = { ...data };
  if (!isAdmin) {
    PRIVILEGED_PROFILE_FIELDS.forEach((field) => delete safeData[field]);
    safeData.email = caller.email;
  }

  const cleanEmail = isSelf ? caller.email : targetEmail;
  if (!cleanEmail) {
    return NextResponse.json({ error: 'Profile email is required.' }, { status: 400 });
  }

  // Local JSON file (development only; read-only on serverless hosts)
  const currentProfiles = readJsonFile<Profile[]>(PROFILES_FILE, []);
  const index = currentProfiles.findIndex(
    (p) => p.id === safeData.id || (p.email && p.email.toLowerCase() === cleanEmail)
  );
  if (index >= 0) {
    currentProfiles[index] = { ...currentProfiles[index], ...safeData };
  } else {
    currentProfiles.push({ role: 'student', subscription_status: 'none', ...safeData, email: cleanEmail } as Profile);
  }
  const fileOk = writeJsonFile(PROFILES_FILE, currentProfiles);

  let databaseOk = false;
  if (supabase) {
    const columns = isAdmin
      ? [...SELF_EDITABLE_PROFILE_COLUMNS, ...ADMIN_PROFILE_COLUMNS]
      : SELF_EDITABLE_PROFILE_COLUMNS;
    const updates = { ...pickColumns(safeData, columns), updated_at: new Date().toISOString() };

    try {
      // 1. Update the existing row for this email
      const { data: updatedRows, error: updateErr } = await supabase
        .from('profiles')
        .update(updates)
        .eq('email', cleanEmail)
        .select('id');
      databaseOk = !updateErr && !!updatedRows && updatedRows.length > 0;

      // Retry with core columns if the table lacks optional extended columns
      if (updateErr) {
        const coreCols = isAdmin ? [...CORE_PROFILE_COLUMNS, 'role'] : CORE_PROFILE_COLUMNS;
        const { data: coreRows, error: coreErr } = await supabase
          .from('profiles')
          .update({ ...pickColumns(safeData, coreCols), updated_at: new Date().toISOString() })
          .eq('email', cleanEmail)
          .select('id');
        databaseOk = !coreErr && !!coreRows && coreRows.length > 0;
      }

      // 2. No row yet: create one. New users always start as unsubscribed students
      //    unless an admin is creating the profile.
      if (!databaseOk && !updateErr) {
        const insertRow: Record<string, any> = {
          ...updates,
          // A user's own row id always derives from their verified account, so
          // nobody can overwrite another person's row by choosing its id.
          id: isSelf ? toValidUuid(caller.uid) : toValidUuid(safeData.id),
          firebase_uid: isSelf ? caller.uid : safeData.firebase_uid || safeData.id || null,
          email: cleanEmail,
          full_name: safeData.full_name || 'Learner',
          role: isAdmin && safeData.role ? safeData.role : 'student',
          subscription_status: isAdmin && safeData.subscription_status ? safeData.subscription_status : 'none',
        };
        const { error: insertErr } = await supabase.from('profiles').upsert(insertRow, { onConflict: 'id' });
        if (insertErr) {
          const { error: coreInsertErr } = await supabase.from('profiles').upsert(
            {
              id: insertRow.id,
              email: insertRow.email,
              full_name: insertRow.full_name,
              avatar_url: insertRow.avatar_url ?? null,
              bio: insertRow.bio ?? null,
              role: insertRow.role,
              subscription_status: insertRow.subscription_status,
              updated_at: insertRow.updated_at,
            },
            { onConflict: 'id' }
          );
          databaseOk = !coreInsertErr;
        } else {
          databaseOk = true;
        }
      }
    } catch (dbErr) {
      console.warn('[Persist API] Supabase profile save error:', dbErr);
    }
  }

  return NextResponse.json({
    success: fileOk || databaseOk,
    type: 'profile',
    profileId: safeData.id,
    stored: { file: fileOk, database: databaseOk },
  });
}

async function saveLessonProgress(caller: Caller, data: any, supabase: SupabaseClient | null) {
  if (!data || typeof data !== 'object' || typeof data.lesson_id !== 'string') {
    return NextResponse.json({ error: 'Invalid progress record.' }, { status: 400 });
  }
  if (!isCallerUserId(caller, data.user_id)) return forbidden();

  let databaseOk = false;
  if (supabase) {
    try {
      const validUid = toValidUuid(data.user_id);
      const { error } = await supabase.from('lesson_progress').upsert(
        {
          id: `prog_${validUid}_${data.lesson_id}`,
          user_id: validUid,
          lesson_id: data.lesson_id,
          course_id: data.course_id || null,
          is_completed: !!data.is_completed,
          last_position_seconds: Math.max(0, Math.floor(Number(data.last_position_seconds) || 0)),
          user_notes: typeof data.user_notes === 'string' ? data.user_notes : null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      databaseOk = !error;
    } catch (dbErr) {
      console.warn('[Persist API] Supabase progress upsert error:', dbErr);
    }
  }
  return NextResponse.json({ success: databaseOk, type: 'lesson_progress' });
}

async function saveInquiry(caller: Caller | null, data: any, supabase: SupabaseClient | null) {
  if (!data || typeof data !== 'object' || typeof data.id !== 'string' || !data.id) {
    return NextResponse.json({ error: 'Invalid inquiry.' }, { status: 400 });
  }
  if (JSON.stringify(data).length > MAX_INQUIRY_BYTES) {
    return NextResponse.json({ error: 'Inquiry is too large.' }, { status: 413 });
  }

  const fromDb = await readSiteData(supabase, 'inquiries');
  const currentInquiries: any[] = Array.isArray(fromDb) ? fromDb : readJsonFile<any[]>(INQUIRIES_FILE, []);
  const index = currentInquiries.findIndex((i) => i.id === data.id);

  // Anyone may submit a new inquiry; only admins may change an existing one
  if (index >= 0 && !hasRoleAtLeast(caller, 'admin')) return forbidden();

  if (index >= 0) {
    currentInquiries[index] = data;
  } else {
    currentInquiries.unshift(data);
  }
  const fileOk = writeJsonFile(INQUIRIES_FILE, currentInquiries);
  const databaseOk = await writeSiteData(supabase, 'inquiries', currentInquiries);

  return NextResponse.json({ success: fileOk || databaseOk, type: 'inquiry', inquiryId: data.id });
}

async function saveCourse(data: any, supabase: SupabaseClient | null) {
  if (!data || typeof data !== 'object' || typeof data.id !== 'string') {
    return NextResponse.json({ error: 'Invalid course.' }, { status: 400 });
  }
  const fromDb = await readSiteData(supabase, 'courses');
  const currentCourses: Course[] = isValidCourseList(fromDb, 'sec_aif_06')
    ? fromDb
    : readJsonFile<Course[]>(COURSES_FILE, INITIAL_COURSES);
  const index = currentCourses.findIndex((c) => c.id === data.id);
  if (index >= 0) {
    currentCourses[index] = data;
  } else {
    currentCourses.unshift(data);
  }
  const fileOk = writeJsonFile(COURSES_FILE, currentCourses);
  const databaseOk = await writeSiteData(supabase, 'courses', currentCourses);
  return NextResponse.json({ success: fileOk || databaseOk, type: 'course', courseId: data.id });
}

async function saveTrack(data: any, supabase: SupabaseClient | null) {
  if (!data || typeof data !== 'object' || typeof data.id !== 'string') {
    return NextResponse.json({ error: 'Invalid track.' }, { status: 400 });
  }
  const fromDb = await readSiteData(supabase, 'tracks');
  const currentTracks: AcademyTrack[] = Array.isArray(fromDb)
    ? fromDb
    : readJsonFile<AcademyTrack[]>(TRACKS_FILE, ACADEMY_TRACKS);
  const index = currentTracks.findIndex((t) => t.id === data.id);
  if (index >= 0) {
    currentTracks[index] = data;
  } else {
    currentTracks.push(data);
  }
  const fileOk = writeJsonFile(TRACKS_FILE, currentTracks);
  const databaseOk = await writeSiteData(supabase, 'tracks', currentTracks);
  return NextResponse.json({ success: fileOk || databaseOk, type: 'track', trackId: data.id });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body || {};
    const supabase = getSupabaseServiceClient();
    const caller = await getCaller(req);

    // Public: tutoring inquiries from the enrollment form
    if (type === 'inquiry') {
      return saveInquiry(caller, data, supabase);
    }

    // Everything else needs a signed-in user
    if (!caller) return unauthorized();

    if (type === 'profile') return saveProfile(caller, data, supabase);
    if (type === 'lesson_progress') return saveLessonProgress(caller, data, supabase);

    // Course content: instructors and above
    if (type === 'course' || type === 'courses') {
      if (!hasRoleAtLeast(caller, 'instructor')) return forbidden();
      if (type === 'course') return saveCourse(data, supabase);
      if (!Array.isArray(data)) return NextResponse.json({ error: 'Invalid courses.' }, { status: 400 });
      const fileOk = writeJsonFile(COURSES_FILE, data);
      const databaseOk = await writeSiteData(supabase, 'courses', data);
      return NextResponse.json({ success: fileOk || databaseOk, type: 'courses' });
    }

    // Site content, tracks, profile lists and resets: admins only
    if (!hasRoleAtLeast(caller, 'admin')) return forbidden();

    if (type === 'siteContent') {
      if (!data || typeof data !== 'object') return NextResponse.json({ error: 'Invalid content.' }, { status: 400 });
      const fileOk = writeJsonFile(SITE_CONTENT_FILE, data);
      const databaseOk = await writeSiteData(supabase, 'siteContent', data);
      return NextResponse.json({ success: fileOk || databaseOk, type: 'siteContent' });
    }

    if (type === 'profiles') {
      if (!Array.isArray(data)) return NextResponse.json({ error: 'Invalid profiles.' }, { status: 400 });
      const fileOk = writeJsonFile(PROFILES_FILE, data);
      return NextResponse.json({ success: fileOk, type: 'profiles' });
    }

    if (type === 'tracks') {
      if (!Array.isArray(data)) return NextResponse.json({ error: 'Invalid tracks.' }, { status: 400 });
      const fileOk = writeJsonFile(TRACKS_FILE, data);
      const databaseOk = await writeSiteData(supabase, 'tracks', data);
      return NextResponse.json({ success: fileOk || databaseOk, type: 'tracks' });
    }

    if (type === 'track') return saveTrack(data, supabase);

    if (type === 'reset') {
      const { target } = data || {};
      if (target === 'siteContent' || !target) writeJsonFile(SITE_CONTENT_FILE, DEFAULT_SITE_CONTENT);
      if (target === 'courses' || !target) writeJsonFile(COURSES_FILE, INITIAL_COURSES);
      if (target === 'tracks' || !target) writeJsonFile(TRACKS_FILE, ACADEMY_TRACKS);

      if (supabase) {
        try {
          const keysToDelete: string[] = [];
          if (target === 'siteContent' || !target) keysToDelete.push('siteContent');
          if (target === 'courses' || !target) keysToDelete.push('courses');
          if (target === 'tracks' || !target) keysToDelete.push('tracks');
          if (keysToDelete.length) {
            await supabase.from('site_data').delete().in('key', keysToDelete);
          }
        } catch {}
      }
      return NextResponse.json({ success: true, reset: target || 'all' });
    }

    return NextResponse.json({ error: `Unknown type: ${type}` }, { status: 400 });
  } catch (error: any) {
    console.error('[Persist API] Error saving data:', error);
    return NextResponse.json({ error: 'Failed to save data.' }, { status: 500 });
  }
}
