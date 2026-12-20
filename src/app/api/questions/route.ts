import crypto from 'crypto';
import { NextRequest, NextResponse, after } from 'next/server';
import type { Course, ManagedLessonQuestion } from '@/types';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { loadPublicSiteData } from '@/lib/server/publicData';
import { getCaller, getSupabaseServiceClient, hasRoleAtLeast, type Caller } from '@/lib/server/requestAuth';
import { hasIntranetAccess } from '@/lib/server/intranetAccess';
import {
  MAX_ANSWER_LENGTH,
  MAX_QUESTION_LENGTH,
  addQuestion,
  answerQuestion,
  deleteQuestion,
  findLesson,
  markAnswerEmailed,
  questionsForLesson,
  readQuestions,
  sendNewQuestionEmail,
  sendQuestionAnsweredEmail,
  updateQuestions,
} from '@/lib/server/lessonQuestions';

/**
 * Lesson questions ("Ask a Question").
 *
 * GET  ?course_id=…&lesson_id=…  -> { questions }  a lesson's questions, without email addresses
 * GET  ?scope=manage             -> { questions }  every question with the asker's email (instructors and admins)
 * POST { action: 'ask', course_id, lesson_id, question }  signed-in users who can open the lesson
 * POST { action: 'answer', id, answer }                   instructors and admins ('' clears the answer)
 * POST { action: 'delete', id }                           instructors and admins
 */

export const dynamic = 'force-dynamic';

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const noStore = { 'Cache-Control': 'no-store' };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: noStore });

const BUILT_IN_BY_ID = new Map<string, Course>(INITIAL_COURSES.map((c) => [c.id, c]));

/** The course and lesson, from the built-in courses (fast) or else the saved ones (courses added by instructors). */
async function lookUpLesson(courseId: string, lessonId: string) {
  const builtIn = BUILT_IN_BY_ID.get(courseId);
  const builtInLesson = builtIn ? findLesson(builtIn, lessonId) : undefined;
  if (builtIn && builtInLesson) return { course: builtIn, lesson: builtInLesson };
  const { courses } = await loadPublicSiteData(['courses']);
  const course = courses.find((c) => c.id === courseId);
  const lesson = course ? findLesson(course, lessonId) : undefined;
  return course && lesson ? { course, lesson } : null;
}

/** Unanswered first, then newest first. */
const forManaging = (list: ManagedLessonQuestion[]) =>
  list.slice().sort((a, b) => Number(!!a.answer) - Number(!!b.answer) || b.asked_at.localeCompare(a.asked_at));

export async function GET(req: NextRequest) {
  const supabase = getSupabaseServiceClient();
  if (!supabase) return json({ error: 'Questions are not available right now.' }, 503);
  const params = req.nextUrl.searchParams;
  try {
    if (params.get('scope') === 'manage') {
      const caller = await getCaller(req);
      if (!caller) return json({ error: 'Sign in required.' }, 401);
      if (!hasRoleAtLeast(caller, 'instructor')) return json({ error: 'Only instructors and admins can manage questions.' }, 403);
      return json({ questions: forManaging(await readQuestions(supabase)) });
    }
    const courseId = text(params.get('course_id'), 100);
    const lessonId = text(params.get('lesson_id'), 100);
    if (!courseId || !lessonId) return json({ error: 'Choose a lesson.' }, 400);
    return json({ questions: questionsForLesson(await readQuestions(supabase), courseId, lessonId) });
  } catch (err) {
    console.error('[Questions API] Read failed:', err instanceof Error ? err.message : err);
    return json({ error: 'Could not load questions. Please try again.' }, 500);
  }
}

async function ask(caller: Caller, data: any, siteOrigin: string) {
  const supabase = getSupabaseServiceClient()!;
  const courseId = text(data?.course_id, 100);
  const lessonId = text(data?.lesson_id, 100);
  const question = text(data?.question, MAX_QUESTION_LENGTH + 1);
  if (!courseId || !lessonId) return json({ error: 'Choose a lesson.' }, 400);
  if (question.length < 3) return json({ error: 'Please write your question.' }, 400);
  if (question.length > MAX_QUESTION_LENGTH) {
    return json({ error: `Please keep your question under ${MAX_QUESTION_LENGTH} characters.` }, 400);
  }
  const found = await lookUpLesson(courseId, lessonId);
  if (!found) return json({ error: 'Lesson not found.' }, 404);
  if (!found.lesson.is_free_preview && !(await hasIntranetAccess(caller, supabase))) {
    return json({ error: 'You need access to this course to ask a question.' }, 403);
  }

  const profile = caller.profileRow;
  const avatar = typeof profile?.avatar_url === 'string' ? profile.avatar_url.slice(0, 500) : '';
  const q: ManagedLessonQuestion = {
    id: `qa-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    course_id: courseId,
    course_title: found.course.title,
    lesson_id: lessonId,
    lesson_title: found.lesson.title,
    user_name: text(profile?.full_name, 120) || caller.email.split('@')[0],
    user_email: caller.email.toLowerCase(),
    ...(avatar ? { user_avatar: avatar } : {}),
    role: caller.role,
    question,
    asked_at: new Date().toISOString(),
  };
  const result = await updateQuestions(supabase, (all) => addQuestion(all, q));
  if (typeof result === 'string') return json({ error: result }, 429);

  // Tell the team, after the response so the student isn't kept waiting
  after(async () => {
    await sendNewQuestionEmail(q, siteOrigin);
  });
  return json({ success: true, questions: questionsForLesson(result, courseId, lessonId) });
}

async function answer(caller: Caller, data: any, siteOrigin: string) {
  const supabase = getSupabaseServiceClient()!;
  const id = text(data?.id, 100);
  const answerText = text(data?.answer, MAX_ANSWER_LENGTH + 1);
  if (!id) return json({ error: 'Choose a question.' }, 400);
  if (answerText.length > MAX_ANSWER_LENGTH) {
    return json({ error: `Please keep the answer under ${MAX_ANSWER_LENGTH} characters.` }, 400);
  }
  const answeredBy = text(caller.profileRow?.full_name, 120) || 'Instructor';
  const now = new Date().toISOString();
  const result = await updateQuestions(supabase, (all) => answerQuestion(all, id, answerText, answeredBy, now));
  if (typeof result === 'string') return json({ error: result }, result.includes('no longer') ? 404 : 409);

  // The first answer to a question is emailed to the student, once
  const answered = result.find((q) => q.id === id);
  if (answered?.answer && answered.user_email && !answered.answer_emailed_at) {
    after(async () => {
      if (await sendQuestionAnsweredEmail(answered, siteOrigin)) {
        await updateQuestions(supabase, (all) => markAnswerEmailed(all, id, new Date().toISOString()));
      }
    });
  }
  return json({ success: true, questions: forManaging(result) });
}

async function remove(data: any) {
  const supabase = getSupabaseServiceClient()!;
  const id = text(data?.id, 100);
  if (!id) return json({ error: 'Choose a question.' }, 400);
  const result = await updateQuestions(supabase, (all) => deleteQuestion(all, id));
  if (typeof result === 'string') return json({ error: result }, result.includes('no longer') ? 404 : 409);
  return json({ success: true, questions: forManaging(result) });
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }
  if (!getSupabaseServiceClient()) return json({ error: 'Questions are not available right now.' }, 503);
  const caller = await getCaller(req);
  if (!caller) return json({ error: 'Please sign in to ask a question.' }, 401);
  const action = body?.action;
  try {
    if (action === 'ask') return await ask(caller, body, req.nextUrl.origin);
    if (action === 'answer' || action === 'delete') {
      if (!hasRoleAtLeast(caller, 'instructor')) return json({ error: 'Only instructors and admins can do this.' }, 403);
      return action === 'answer' ? await answer(caller, body, req.nextUrl.origin) : await remove(body);
    }
    return json({ error: 'Unknown action.' }, 400);
  } catch (err) {
    console.error('[Questions API] Save failed:', err instanceof Error ? err.message : err);
    return json({ error: 'Could not save. Please try again.' }, 500);
  }
}
