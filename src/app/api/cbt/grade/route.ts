import { NextRequest, NextResponse } from 'next/server';
import { getCbtExamWithAnswers, gradeAnswers } from '@/lib/server/answers';

/**
 * Grades a submitted CBT exam on the server and returns the answer review.
 *
 * POST { examId, answers: { [questionId]: chosenOptionIndex } }
 * ->   { score, passed, correct_count, total_questions, review: { [questionId]: {...} } }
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

  // Review every question (unanswered ones count as wrong) once the exam is submitted
  const allAnswers: Record<string, unknown> = {};
  for (const q of exam.questions) allAnswers[q.id] = q.id in answers ? answers[q.id] : null;
  const { results, correctCount } = gradeAnswers(exam.questions, allAnswers);
  const total = exam.questions.length;
  const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  return NextResponse.json({
    score,
    passed: score >= exam.passing_score_percent,
    correct_count: correctCount,
    total_questions: total,
    review: results,
  });
}
