import { NextRequest, NextResponse } from 'next/server';
import { getPublicCourses } from '@/lib/server/publicData';
import { findLessonQuestions, gradeAnswers } from '@/lib/server/answers';
import { findLesson } from '@/lib/server/lessonQuestions';
import { hasCourseAccess } from '@/lib/server/intranetAccess';
import { getCaller, getSupabaseServiceClient } from '@/lib/server/requestAuth';

/**
 * Grades lesson quiz answers on the server, so correct answers never ship to
 * the browser before a question is answered.
 *
 * POST { courseId, lessonId, answers: { [questionId]: chosenOptionIndex } }
 * ->   { results: { [questionId]: { correct, correct_option_index, explanation } }, correctCount }
 */
export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const { courseId, lessonId, answers } = body || {};
  if (typeof courseId !== 'string' || typeof lessonId !== 'string' || !answers || typeof answers !== 'object') {
    return NextResponse.json({ error: 'courseId, lessonId and answers are required.' }, { status: 400 });
  }
  const courses = await getPublicCourses();
  const questions = findLessonQuestions(courses, courseId, lessonId);
  if (!questions) return NextResponse.json({ error: 'Lesson not found.' }, { status: 404 });
  // Answers and explanations are lesson content: paid lessons need access
  const course = courses.find((c) => c.id === courseId);
  const lesson = course ? findLesson(course, lessonId) : undefined;
  if (!lesson?.is_free_preview) {
    const caller = await getCaller(req);
    if (!(await hasCourseAccess(caller, courseId, getSupabaseServiceClient()))) {
      return NextResponse.json({ error: 'You need a current course pass to check answers in this lesson.' }, { status: 403 });
    }
  }
  return NextResponse.json(gradeAnswers(questions, answers));
}
