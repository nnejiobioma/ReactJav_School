import { NextRequest, NextResponse, after } from 'next/server';
import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { revalidatePath, revalidateTag } from 'next/cache';
import { SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import { BlogPost, Course, Profile } from '@/types';
import { INITIAL_BLOG_POSTS } from '@/data/blogPosts';
import { AcademyTrack } from '@/data/academyTracks';
import { toValidUuid } from '@/lib/utils';
import { isFinalTestPassLessonId } from '@/lib/finalTestPass';
import { PASS_PLANS, PassPlanId, isPassPlanId, passExpiryOnApproval } from '@/lib/passes';
import {
  Caller,
  getCaller,
  findProfileRowsByEmail,
  getSupabaseServiceClient,
  hasRoleAtLeast,
  isCallerUserId,
  PRIVILEGED_PROFILE_FIELDS,
} from '@/lib/server/requestAuth';
import {
  BLOG_POSTS_FILE,
  COURSES_FILE,
  DATA_DIR,
  SITE_CONTENT_FILE,
  SITE_DATA_TAG,
  TRACKS_FILE,
  isValidCourseList,
  loadPublicSiteData,
  readJsonFile,
  toCourseCatalog,
} from '@/lib/server/publicData';
import { preserveQuizAnswers, stripQuizAnswers, withQuizAnswers } from '@/lib/server/answers';
import { withBuiltInLessonText, withNewerBuiltInCourses } from '@/lib/server/builtInCourses';
import { sendAccessRequestEmail, sendStudentDecisionEmail, shouldEmailTeam, type AccessRequestForEmail } from '@/lib/server/accessRequestEmail';
import {
  MAX_QUESTION_LENGTH,
  QUESTION_ASKERS_KEY,
  type QuestionAskers,
  addLessonQuestion,
  findLesson,
  findNewlyAnswered,
  sendLessonQuestionEmail,
  sendQuestionAnsweredEmail,
  withAsker,
} from '@/lib/server/lessonQuestions';
import { hasIntranetAccess } from '@/lib/server/intranetAccess';

/**
 * Site persistence API.
 *
 * GET  - public site content (site text, courses, tracks, blog posts) for everyone;
 *        user profiles and tutoring inquiries only for admins (a signed-in
 *        non-admin receives only their own profile).
 * POST - every write is checked against the caller's identity and role,
 *        which come from a verified token and the database, never the body.
 */

const PROFILES_FILE = path.join(DATA_DIR, 'persistedProfiles.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'persistedTutoringInquiries.json');

const MAX_INQUIRY_BYTES = 20_000;

function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {}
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

    const wantsCourses = scope === 'courses' || scope === 'catalog';
    const { siteContent, tracks, courses, blogPosts } = await loadPublicSiteData(
      wantsCourses ? ['courses'] : ['siteContent', 'tracks', 'blogPosts']
    );
    const service = getSupabaseServiceClient();

    // Course data is large, so it is only sent when asked for:
    // full content for lesson/course pages, the outline catalog for listings.
    if (wantsCourses) {
      if (scope === 'catalog') return jsonWithEtag(req, { courses: toCourseCatalog(courses) });
      // Quiz answers only for instructors (course editing); students get them from /api/quiz/grade
      const caller = await getCaller(req);
      const canSeeAnswers = !!caller && hasRoleAtLeast(caller, 'instructor');
      return jsonWithEtag(req, { courses: canSeeAnswers ? courses : stripQuizAnswers(courses) });
    }

    const response: Record<string, any> = { siteContent, tracks, blogPosts };

    // Private data: only for signed-in callers
    const caller = await getCaller(req);
    // The role the server checks requests against, so every device shows the same one
    if (caller) response.me = { email: caller.email, role: caller.role };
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
      response.accessRequests = await readAccessRequests(service);
    } else if (caller) {
      if (caller.profileRow) response.profiles = [mapProfileRow(caller.profileRow)];
      // A student sees only their own enrolment requests and their outcome
      const mine = (await readAccessRequests(service)).filter(
        (r) => r.user_email === caller.email.toLowerCase()
      );
      response.accessRequests = mine;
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
      // 1. Update the existing row(s) for this email, whatever its letter case
      const ids = await profileIdsByEmail(supabase, cleanEmail);
      let updateErr: unknown = null;
      if (ids.length > 0) {
        const { data: updatedRows, error } = await supabase
          .from('profiles')
          .update(updates)
          .in('id', ids)
          .select('id');
        updateErr = error;
        databaseOk = !error && !!updatedRows && updatedRows.length > 0;

        // Retry with core columns if the table lacks optional extended columns
        if (error) {
          const coreCols = isAdmin ? [...CORE_PROFILE_COLUMNS, 'role'] : CORE_PROFILE_COLUMNS;
          const { data: coreRows, error: coreErr } = await supabase
            .from('profiles')
            .update({ ...pickColumns(safeData, coreCols), updated_at: new Date().toISOString() })
            .in('id', ids)
            .select('id');
          databaseOk = !coreErr && !!coreRows && coreRows.length > 0;
        }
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
  // Final test passes are recorded only by the grading route
  if (isFinalTestPassLessonId(data.lesson_id)) return forbidden();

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

const QUESTION_ASKERS_FILE = path.join(DATA_DIR, 'persistedLessonQuestionAskers.json');

/** Who asked each lesson question. Private: browsers can't read this site_data key. */
async function readQuestionAskers(supabase: SupabaseClient | null): Promise<QuestionAskers> {
  const fromDb = await readSiteData(supabase, QUESTION_ASKERS_KEY);
  const value = fromDb && typeof fromDb === 'object' && !Array.isArray(fromDb) ? fromDb : readJsonFile<QuestionAskers>(QUESTION_ASKERS_FILE, {});
  return value && typeof value === 'object' ? value : {};
}

async function writeQuestionAskers(supabase: SupabaseClient | null, askers: QuestionAskers): Promise<boolean> {
  const fileOk = writeJsonFile(QUESTION_ASKERS_FILE, askers);
  const databaseOk = await writeSiteData(supabase, QUESTION_ASKERS_KEY, askers);
  return fileOk || databaseOk;
}

/**
 * After an instructor saves course content: email each student whose question
 * has just been answered (once per question), after the response is sent.
 */
function emailAnsweredQuestions(previous: Course[], saved: Course[], supabase: SupabaseClient | null, siteOrigin: string) {
  const answered = saved.flatMap((course) => findNewlyAnswered(previous.find((c) => c.id === course.id), course));
  if (!answered.length) return;
  after(async () => {
    const askers = await readQuestionAskers(supabase);
    let changed = false;
    for (const a of answered) {
      const asker = askers[a.item.id];
      if (!asker || asker.answer_emailed_at) continue;
      if (await sendQuestionAnsweredEmail(asker, a, siteOrigin)) {
        askers[a.item.id] = { ...asker, answer_emailed_at: new Date().toISOString() };
        changed = true;
      }
    }
    if (changed) await writeQuestionAskers(supabase, askers);
  });
}

/** The stored course list, complete with answers and built-in lesson text, ready to change and save. */
async function readCoursesForWrite(supabase: SupabaseClient | null): Promise<Course[]> {
  const fromDb = await readSiteData(supabase, 'courses');
  // Built-in courses ship without answers, so fill them in before saving the list
  return withBuiltInLessonText(
    withQuizAnswers(
      withNewerBuiltInCourses(
        isValidCourseList(fromDb, 'sec_aif_06') ? fromDb : readJsonFile<Course[]>(COURSES_FILE, INITIAL_COURSES)
      )
    )
  );
}

async function saveCourse(data: any, supabase: SupabaseClient | null, siteOrigin: string) {
  if (!data || typeof data !== 'object' || typeof data.id !== 'string') {
    return NextResponse.json({ error: 'Invalid course.' }, { status: 400 });
  }
  const currentCourses = await readCoursesForWrite(supabase);
  // A save from an editor that never received the answers must not wipe them
  const [course] = preserveQuizAnswers([data], currentCourses);
  const index = currentCourses.findIndex((c) => c.id === course.id);
  const before = index >= 0 ? [currentCourses[index]] : [];
  if (index >= 0) {
    currentCourses[index] = course;
  } else {
    currentCourses.unshift(course);
  }
  const fileOk = writeJsonFile(COURSES_FILE, currentCourses);
  const databaseOk = await writeSiteData(supabase, 'courses', currentCourses);
  if (fileOk || databaseOk) emailAnsweredQuestions(before, [course], supabase, siteOrigin);
  return NextResponse.json({ success: fileOk || databaseOk, type: 'course', courseId: data.id });
}

/**
 * A student asks a question on a lesson. Students can't save courses, so the
 * server adds just this question to the lesson's Q&A list. Who asked comes from
 * the verified sign-in, never the request body, and only someone who can open
 * the lesson may ask.
 */
async function askLessonQuestion(caller: Caller, data: any, supabase: SupabaseClient | null, siteOrigin: string) {
  const courseId = cleanText(data?.course_id, 100);
  const lessonId = cleanText(data?.lesson_id, 100);
  const question = cleanText(data?.question, MAX_QUESTION_LENGTH + 1);
  if (!courseId || !lessonId) return NextResponse.json({ error: 'Invalid lesson.' }, { status: 400 });
  if (question.length < 3) return NextResponse.json({ error: 'Please write your question.' }, { status: 400 });
  if (question.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json({ error: `Please keep your question under ${MAX_QUESTION_LENGTH} characters.` }, { status: 400 });
  }

  const courses = await readCoursesForWrite(supabase);
  const course = courses.find((c) => c.id === courseId);
  const lesson = course ? findLesson(course, lessonId) : undefined;
  if (!course || !lesson) return NextResponse.json({ error: 'Lesson not found.' }, { status: 404 });
  if (!lesson.is_free_preview && !(await hasIntranetAccess(caller, supabase))) {
    return forbidden('You need access to this course to ask a question.');
  }

  const profile = caller.profileRow;
  const studentName = cleanText(profile?.full_name, 120) || caller.email.split('@')[0];
  const now = new Date().toISOString();
  const result = addLessonQuestion(courses, courseId, lessonId, {
    id: `qa-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    user_name: studentName,
    user_avatar: typeof profile?.avatar_url === 'string' ? profile.avatar_url.slice(0, 500) : undefined,
    role: caller.role,
    time_ago: 'Just now',
    asked_at: now,
    question,
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });

  const fileOk = writeJsonFile(COURSES_FILE, courses);
  const databaseOk = await writeSiteData(supabase, 'courses', courses);
  if (!fileOk && !databaseOk) return NextResponse.json({ error: 'Could not save your question.' }, { status: 500 });

  // Remember privately who asked, so they can be emailed when it's answered
  const askers = withAsker(await readQuestionAskers(supabase), result.item.id, {
    email: caller.email.toLowerCase(),
    name: studentName,
    course_id: courseId,
    lesson_id: lessonId,
    asked_at: now,
  });
  if (!(await writeQuestionAskers(supabase, askers))) {
    console.warn('[Persist API] Could not record who asked question', result.item.id);
  }

  // Tell the team, after the response so the student isn't kept waiting
  after(async () => {
    await sendLessonQuestionEmail({
      courseTitle: course.title,
      lessonTitle: lesson.title,
      lessonUrl: `${siteOrigin.replace(/\/$/, '')}/learn/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`,
      studentName,
      studentEmail: caller.email,
      question,
    });
  });
  return NextResponse.json({ success: true, type: 'lessonQuestion', item: result.item, qa_items: result.lesson.qa_items });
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

// ==========================================
// Enrolment / access requests (manual payment approval)
// ==========================================

const ACCESS_REQUESTS_FILE = path.join(DATA_DIR, 'persistedAccessRequests.json');
const ACCESS_KINDS = ['programme', 'tutoring', 'subscription'] as const;
const PLAN_IDS = ['term', 'annual', 'lifetime', 'monthly', 'quarterly', 'yearly'] as const;

/** An approved request that still gives access (passes stop at their expiry date). */
const isLiveApproval = (r: any, nowIso: string) => r.status === 'active' && (!r.expires_at || r.expires_at > nowIso);
const MAX_ACCESS_REQUESTS = 5000;

const cleanText = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

async function readAccessRequests(supabase: SupabaseClient | null): Promise<any[]> {
  const fromDb = await readSiteData(supabase, 'accessRequests');
  return Array.isArray(fromDb) ? fromDb : readJsonFile<any[]>(ACCESS_REQUESTS_FILE, []);
}

async function writeAccessRequests(supabase: SupabaseClient | null, list: any[]) {
  const trimmed = list.slice(0, MAX_ACCESS_REQUESTS);
  const fileOk = writeJsonFile(ACCESS_REQUESTS_FILE, trimmed);
  const databaseOk = await writeSiteData(supabase, 'accessRequests', trimmed);
  return fileOk || databaseOk;
}

/** Updates a student's profile row by email; retries without optional tutoring columns. */
/** Ids of the profile rows for an email, ignoring letter case. */
async function profileIdsByEmail(supabase: SupabaseClient, email: string): Promise<string[]> {
  const rows = await findProfileRowsByEmail(supabase, email);
  return rows.map((r) => r.id).filter((id): id is string => typeof id === 'string' && !!id);
}

async function updateProfileByEmail(supabase: SupabaseClient | null, email: string, updates: Record<string, any>) {
  if (!supabase || !email) return false;
  const ids = await profileIdsByEmail(supabase, email);
  if (ids.length === 0) return false;
  const row = { ...updates, updated_at: new Date().toISOString() };
  const { error } = await supabase.from('profiles').update(row).in('id', ids);
  if (!error) return true;
  const core = Object.fromEntries(Object.entries(row).filter(([k]) => !k.startsWith('tutoring_')));
  const { error: coreErr } = await supabase.from('profiles').update(core).in('id', ids);
  if (coreErr) console.warn('[Persist API] Profile access update failed:', coreErr.message);
  return !coreErr;
}

const TUTORING_DETAIL_FIELDS = [
  'learnerName', 'frequency', 'preferredTime', 'notes', 'ageTier', 'objective', 'phone', 'email',
  'parentName', 'parentEmail', 'parentPhone', 'parentRelationship',
];

/**
 * A signed-in student asks for access after paying by bank transfer. Who they
 * are comes from their verified token, never the request body. Access is only
 * granted when an admin approves the request.
 */
async function submitAccessRequest(caller: Caller, data: any, supabase: SupabaseClient | null, siteOrigin: string) {
  const kind = ACCESS_KINDS.find((k) => k === data?.kind);
  if (!kind) return NextResponse.json({ error: 'Invalid request type.' }, { status: 400 });
  // A course pass is priced by the server, not by the browser
  const pass = kind === 'subscription' ? (isPassPlanId(data?.plan_id) ? PASS_PLANS[data.plan_id as PassPlanId] : null) : null;
  if (kind === 'subscription' && !pass) return NextResponse.json({ error: 'Choose a pass: monthly, 3 months or yearly.' }, { status: 400 });
  const amount = pass ? pass.price : Number(data?.amount);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1e9) {
    return NextResponse.json({ error: 'Invalid amount.' }, { status: 400 });
  }
  const profile = caller.profileRow;
  const details: Record<string, any> = {};
  if (kind === 'tutoring' && data?.details && typeof data.details === 'object') {
    for (const f of TUTORING_DETAIL_FIELDS) {
      const v = cleanText(data.details[f], 500);
      if (v) details[f] = v;
    }
    if (Number.isFinite(Number(data.details.age))) details.age = Number(data.details.age);
    if (typeof data.details.parentalConsent === 'boolean') details.parentalConsent = data.details.parentalConsent;
  }

  const now = new Date().toISOString();
  const request: Record<string, any> = {
    id: `req_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
    kind,
    user_id: caller.profileId || toValidUuid(caller.uid),
    user_name: cleanText(profile?.full_name, 120) || caller.email.split('@')[0],
    user_email: caller.email.toLowerCase(),
    user_avatar: profile?.avatar_url || undefined,
    plan_id: pass ? pass.id : PLAN_IDS.find((p) => p === data?.plan_id) || (kind === 'tutoring' ? 'annual' : 'term'),
    plan_name: pass ? pass.name : cleanText(data?.plan_name, 200),
    course_id: pass ? undefined : cleanText(data?.course_id, 100) || undefined,
    course_title: pass ? undefined : cleanText(data?.course_title, 200) || undefined,
    track_id: cleanText(data?.track_id, 100) || undefined,
    track_name: cleanText(data?.track_name, 200) || undefined,
      // As quoted at checkout; the admin checks the bank receipt before approving.
    // Tutoring requests carry no payment: fees are agreed with the family.
    amount_paid: kind === 'tutoring' ? 0 : amount,
    payment_method: 'bank_transfer',
    payment_reference: cleanText(data?.payment_reference, 100),
    payment_date: now,
    status: 'pending_approval',
    admin_granted: false,
    ...(Object.keys(details).length ? { details } : {}),
  };

  const list = await readAccessRequests(supabase);
  const itemOf = (r: any) => r.course_id || r.track_id || r.plan_id;
  // One open request per student and item: a resubmission replaces it
  const open = list.findIndex(
    (r) => r.user_email === request.user_email && r.status === 'pending_approval' && r.kind === kind && itemOf(r) === itemOf(request)
  );
  // Email the team about new requests, every tutoring resubmission (the family may have changed
  // their details), and payment resubmissions with a different transfer reference
  const isUpdate = open >= 0;
  const shouldEmail = shouldEmailTeam(kind, isUpdate ? list[open] : null, request);
  if (open >= 0) {
    request.id = list[open].id;
    list[open] = request;
  } else {
    list.unshift(request);
  }
  const success = await writeAccessRequests(supabase, list);
  if (!success) return NextResponse.json({ error: 'Could not save your request.' }, { status: 500 });

  // A tutoring request involves no payment, so it leaves the course pass status alone
  if (kind !== 'tutoring' && profile?.subscription_status !== 'active') {
    await updateProfileByEmail(supabase, caller.email, { subscription_status: 'pending_approval' });
  }
  // Sent after the response, so a slow or failed email never holds up the student
  if (shouldEmail) {
    after(async () => {
      await sendAccessRequestEmail(request as AccessRequestForEmail, siteOrigin, isUpdate);
    });
  }
  return NextResponse.json({ success, type: 'accessRequest', request });
}

/** Admin approves, rejects or revokes a request; the student's profile follows. */
async function decideAccessRequest(caller: Caller, data: any, supabase: SupabaseClient | null, siteOrigin: string) {
  const decision = data?.decision;
  if (!['approve', 'reject', 'revoke'].includes(decision) || typeof data?.id !== 'string') {
    return NextResponse.json({ error: 'Invalid decision.' }, { status: 400 });
  }
  const list = await readAccessRequests(supabase);
  const request = list.find((r) => r.id === data.id);
  if (!request) return NextResponse.json({ error: 'Request not found.' }, { status: 404 });
  const previousStatus = request.status;

  const now = new Date().toISOString();
  request.reviewed_at = now;
  request.reviewed_by = caller.email;
  let profileUpdates: Record<string, any>;

  if (decision === 'approve') {
    Object.assign(request, { status: 'active', admin_granted: true, rejection_reason: undefined });
    if (request.kind === 'subscription' && isPassPlanId(request.plan_id)) {
      // The term starts now, or when the student's current pass ends if they renew early
      request.expires_at = passExpiryOnApproval(
        request.plan_id,
        now,
        list.filter((r) => r !== request && r.user_email === request.user_email)
      );
    }
    profileUpdates = {
      subscription_status: 'active',
      subscription_plan: request.plan_id,
      payment_reference: request.payment_reference || null,
      payment_date: request.payment_date,
      admin_granted: true,
      granted_at: now,
      granted_by: caller.email,
      rejection_reason: null,
      ...(request.kind === 'tutoring'
        ? {
            tutoring_enrolled: true,
            tutoring_track_id: request.track_id || null,
            tutoring_track_name: request.track_name || null,
            tutoring_enrolled_at: now,
          }
        : {}),
    };
  } else {
    const reason =
      decision === 'reject'
        ? cleanText(data?.reason, 500) || 'The payment could not be verified.'
        : cleanText(data?.reason, 500) || 'Access revoked by the registrar.';
    Object.assign(request, {
      status: decision === 'reject' ? 'rejected' : 'expired',
      admin_granted: false,
      rejection_reason: reason,
    });
    // Keep access if the student still has another approved request
    const stillActive = list.some((r) => r !== request && r.user_email === request.user_email && isLiveApproval(r, now));
    // A tutoring request carries no payment, so declining it only ends the tutoring enrolment
    profileUpdates = request.kind === 'tutoring' && !request.amount_paid
      ? { tutoring_enrolled: false }
      : stillActive
      ? {}
      : {
          subscription_status: decision === 'reject' ? 'rejected' : 'none',
          admin_granted: false,
          rejection_reason: reason,
          ...(request.kind === 'tutoring' ? { tutoring_enrolled: false } : {}),
        };
  }

  const success = await writeAccessRequests(supabase, list);
  if (!success) return NextResponse.json({ error: 'Could not save the decision.' }, { status: 500 });
  const profileUpdated = Object.keys(profileUpdates).length
    ? await updateProfileByEmail(supabase, request.user_email, profileUpdates)
    : true;
  // Tell the student when their request is approved or declined (not on a revoke, and not
  // again if the request already had that status). Sent after the response.
  const studentDecision = decision === 'approve' ? 'approve' : decision === 'reject' ? 'reject' : null;
  if (studentDecision && previousStatus !== request.status && request.user_email) {
    const decided = { ...request };
    after(async () => {
      await sendStudentDecisionEmail(decided, studentDecision, siteOrigin);
    });
  }
  return NextResponse.json({ success, type: 'accessDecision', request, profileUpdated });
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isHttpUrl = (v: unknown) => typeof v === 'string' && /^https?:\/\//i.test(v);
const isStringList = (v: unknown) => Array.isArray(v) && v.every((x) => typeof x === 'string');

/** Checks a blog post's shape; returns an error message, or null if it is valid. */
function blogPostProblem(p: any): string | null {
  if (!p || typeof p !== 'object') return 'Invalid post.';
  if (typeof p.id !== 'string' || !p.id || p.id.length > 100) return 'Invalid post id.';
  if (typeof p.slug !== 'string' || !SLUG_PATTERN.test(p.slug) || p.slug.length > 150) return 'Invalid post address.';
  for (const f of ['title', 'subtitle', 'excerpt', 'content', 'author_name', 'author_role', 'published_at']) {
    if (typeof p[f] !== 'string') return `Invalid ${f}.`;
  }
  if (!p.title.trim() || p.title.length > 300) return 'Invalid title.';
  if (p.content.length > 200_000) return 'Post is too long.';
  if (!isStringList(p.tldr) || !isStringList(p.tags) || !isStringList(p.related_course_slugs)) return 'Invalid lists.';
  if (!isHttpUrl(p.thumbnail_url) || !isHttpUrl(p.author_avatar)) return 'Images must be http(s) links.';
  if (p.code_snippet !== undefined && (typeof p.code_snippet?.code !== 'string' || p.code_snippet.code.length > 50_000)) {
    return 'Invalid code snippet.';
  }
  return null;
}

async function readBlogPosts(supabase: SupabaseClient | null): Promise<BlogPost[]> {
  const fromDb = await readSiteData(supabase, 'blogPosts');
  return Array.isArray(fromDb) ? fromDb : readJsonFile<BlogPost[]>(BLOG_POSTS_FILE, INITIAL_BLOG_POSTS);
}

async function writeBlogPosts(supabase: SupabaseClient | null, posts: BlogPost[]) {
  const fileOk = writeJsonFile(BLOG_POSTS_FILE, posts);
  const databaseOk = await writeSiteData(supabase, 'blogPosts', posts);
  return fileOk || databaseOk;
}

async function saveBlogPost(data: any, supabase: SupabaseClient | null) {
  const problem = blogPostProblem(data);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  const posts = await readBlogPosts(supabase);
  if (posts.some((p) => p.slug === data.slug && p.id !== data.id)) {
    return NextResponse.json({ error: 'Another post already uses this address.' }, { status: 409 });
  }
  const index = posts.findIndex((p) => p.id === data.id);
  if (index >= 0) posts[index] = data;
  else posts.unshift(data);
  const success = await writeBlogPosts(supabase, posts);
  if (!success) return NextResponse.json({ error: 'Could not save the post.' }, { status: 500 });
  return NextResponse.json({ success, type: 'blogPost', postId: data.id, blogPosts: posts });
}

async function deleteBlogPost(data: any, supabase: SupabaseClient | null) {
  if (typeof data?.id !== 'string') return NextResponse.json({ error: 'Invalid post id.' }, { status: 400 });
  const posts = (await readBlogPosts(supabase)).filter((p) => p.id !== data.id);
  const success = await writeBlogPosts(supabase, posts);
  if (!success) return NextResponse.json({ error: 'Could not delete the post.' }, { status: 500 });
  return NextResponse.json({ success, type: 'blogPostDelete', postId: data.id, blogPosts: posts });
}

/** Saves that change what public pages show. */
const PUBLIC_CONTENT_TYPES = new Set([
  'siteContent',
  'courses',
  'course',
  'lessonQuestion',
  'tracks',
  'track',
  'reset',
  'blogPost',
  'blogPostDelete',
]);

/** Make an admin's edit appear on server-rendered pages straight away. */
function refreshPublicPages() {
  try {
    revalidateTag(SITE_DATA_TAG, { expire: 0 });
    revalidatePath('/', 'layout');
  } catch (err) {
    console.warn('[Persist API] Page revalidation failed:', err);
  }
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const res = await handlePost(req, body);
  if (res.status === 200 && PUBLIC_CONTENT_TYPES.has(body?.type)) refreshPublicPages();
  return res;
}

async function handlePost(req: NextRequest, body: any): Promise<Response> {
  try {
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
    if (type === 'accessRequest') return submitAccessRequest(caller, data, supabase, req.nextUrl.origin);
    if (type === 'accessDecision') {
      if (!hasRoleAtLeast(caller, 'admin')) return forbidden();
      return decideAccessRequest(caller, data, supabase, req.nextUrl.origin);
    }
    if (type === 'lesson_progress') return saveLessonProgress(caller, data, supabase);
    if (type === 'lessonQuestion') return askLessonQuestion(caller, data, supabase, req.nextUrl.origin);

    // Course content: instructors and above
    if (type === 'course' || type === 'courses') {
      if (!hasRoleAtLeast(caller, 'instructor')) return forbidden();
      if (type === 'course') return saveCourse(data, supabase, req.nextUrl.origin);
      if (!Array.isArray(data)) return NextResponse.json({ error: 'Invalid courses.' }, { status: 400 });
      const { courses: existingCourses } = await loadPublicSiteData(['courses']);
      const merged = preserveQuizAnswers(data, existingCourses);
      const fileOk = writeJsonFile(COURSES_FILE, merged);
      const databaseOk = await writeSiteData(supabase, 'courses', merged);
      if (fileOk || databaseOk) emailAnsweredQuestions(existingCourses, merged, supabase, req.nextUrl.origin);
      return NextResponse.json({ success: fileOk || databaseOk, type: 'courses' });
    }

    // Blog posts: admins only
    if (type === 'blogPost' || type === 'blogPostDelete') {
      if (!hasRoleAtLeast(caller, 'admin')) return forbidden();
      return type === 'blogPost' ? saveBlogPost(data, supabase) : deleteBlogPost(data, supabase);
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
