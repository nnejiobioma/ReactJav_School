import { NextRequest, NextResponse } from 'next/server';
import { getPublicSiteData } from '@/lib/server/publicData';
import { findLessonQuestions, gradeAnswers } from '@/lib/server/answers';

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
  const { courses } = await getPublicSiteData();
  const questions = findLessonQuestions(courses, courseId, lessonId);
  if (!questions) return NextResponse.json({ error: 'Lesson not found.' }, { status: 404 });
  return NextResponse.json(gradeAnswers(questions, answers));
}
