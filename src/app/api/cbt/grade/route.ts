import { NextRequest, NextResponse } from 'next/server';
import { getCbtExamWithAnswers, gradeAnswers } from '@/lib/server/answers';
import { getCaller, getSupabaseServiceClient } from '@/lib/server/requestAuth';
import { finalTestPassLessonId } from '@/lib/finalTestPass';
import { toValidUuid } from '@/lib/utils';
import { readPassNotes } from '@/lib/server/certificates';
import { getFinalTestCourseStatus } from '@/lib/server/courseCompletion';

/**
 * Records a passed final test for a signed-in learner. Only this route writes
 * these rows, and only after grading the answers itself. A later fail never
 * overwrites a pass, because only passes are written. A retake keeps the first
 * pass date and the best score, which the certificate verification page shows.
 */
async function recordPass(caller: Awaited<ReturnType<typeof getCaller>>, examId: string, score: number): Promise<boolean> {
  const supabase = getSupabaseServiceClient();
  if (!caller || !supabase) return false;
  try {
    const userId = toValidUuid(caller.uid);
    const lessonId = finalTestPassLessonId(examId);
    const id = `prog_${userId}_${lessonId}`;
    const now = new Date().toISOString();
    const { data: existing } = await supabase.from('lesson_progress').select('user_notes').eq('id', id).limit(1);
    const previous = readPassNotes(existing?.[0]?.user_notes);
    const notes = {
      exam_id: examId,
      score: Math.max(score, typeof previous.score === 'number' ? previous.score : 0),
      email: caller.email,
      full_name: caller.profileRow?.full_name || previous.full_name || undefined,
      first_passed_at: previous.first_passed_at || now,
    };
    const { error } = await supabase.from('lesson_progress').upsert(
      {
        id,
        user_id: userId,
        lesson_id: lessonId,
        course_id: null,
        is_completed: true,
        last_position_seconds: 0,
        user_notes: JSON.stringify(notes),
        updated_at: now,
      },
      { onConflict: 'id' }
    );
    if (error) console.warn('[CBT grade] Could not record final test pass:', error.message);
    return !error;
  } catch (err) {
    console.warn('[CBT grade] Could not record final test pass:', err);
    return false;
  }
}

/**
 * Can the signed-in learner take this test? A course's final test opens only
 * after every lesson of that course is complete.
 *
 * GET ?examId=... -> { course, finished, total, completed, missing, checked }
 */
export async function GET(req: NextRequest) {
  const examId = req.nextUrl.searchParams.get('examId') || '';
  const exam = getCbtExamWithAnswers(examId);
  if (!exam) return NextResponse.json({ error: 'Exam not found.' }, { status: 404 });
  const caller = await getCaller(req);
  if (!caller) return NextResponse.json({ error: 'Sign in to take this test.' }, { status: 401 });
  return NextResponse.json(await getFinalTestCourseStatus(caller, exam.id));
}

/**
 * Grades a submitted CBT exam on the server and returns the answer review.
 * Only a signed-in learner who has finished the test's course is graded,
 * and a pass is recorded on the server.
 *
 * POST { examId, answers: { [questionId]: chosenOptionIndex } }
 * ->   { score, passed, correct_count, total_questions, review: { [questionId]: {...} }, recorded }
 */
export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const { examId, answers } = body || {};
  if (typeof examId !== 'string' || !answers || typeof answers !== 'object') {
    return NextResponse.json({ error: 'examId and answers are required.' }, { status: 400 });
  }
  const exam = getCbtExamWithAnswers(examId);
  if (!exam) return NextResponse.json({ error: 'Exam not found.' }, { status: 404 });

  const caller = await getCaller(req);
  if (!caller) return NextResponse.json({ error: 'Sign in to take this test.' }, { status: 401 });
  const status = await getFinalTestCourseStatus(caller, exam.id);
  if (!status.finished) {
    return NextResponse.json(
      { error: 'course_not_finished', message: 'Finish every lesson of this course before taking its final test.', ...status },
      { status: 403 }
    );
  }

  // Review every question (unanswered ones count as wrong) once the exam is submitted
  const allAnswers: Record<string, unknown> = {};
  for (const q of exam.questions) allAnswers[q.id] = q.id in answers ? answers[q.id] : null;
  const { results, correctCount } = gradeAnswers(exam.questions, allAnswers);
  const total = exam.questions.length;
  const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const passed = score >= exam.passing_score_percent;
  const recorded = passed ? await recordPass(caller, exam.id, score) : false;
  return NextResponse.json({
    score,
    passed,
    recorded,
    correct_count: correctCount,
    total_questions: total,
    review: results,
  });
}
