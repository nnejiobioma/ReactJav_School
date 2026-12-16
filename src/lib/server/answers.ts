import 'server-only';
import type { CBTExam, Course, QuizQuestion } from '@/types';
import { SAMPLE_CBT_EXAMS } from '@/lib/supabase/mockData';
import { AnswerKeyEntry, CBT_ANSWER_KEY, QUIZ_ANSWER_KEY } from '@/lib/server/answerKeys';

/**
 * Quiz and CBT answers live only on the server. Students receive questions
 * without `correct_option_index` / `explanation` and get them back from the
 * grading endpoints only for questions they have answered.
 */

export interface QuestionResult {
  correct: boolean;
  correct_option_index: number;
  explanation?: string;
}

type AnyQuestion = { id: string; correct_option_index?: number; explanation?: string };

function fillAnswer<Q extends AnyQuestion>(q: Q, key: Record<string, AnswerKeyEntry>): Q {
  if (typeof q.correct_option_index === 'number') return q;
  const entry = key[q.id];
  return entry ? { ...q, ...entry } : q;
}

type LessonLike = { id: string; quiz_questions?: QuizQuestion[]; sub_lessons?: LessonLike[] };

/** Applies fn to every quiz question in a lesson and its sub-lessons. */
function mapLesson<L extends LessonLike>(lesson: L, fn: (q: QuizQuestion) => QuizQuestion): L {
  let next = lesson;
  if (lesson.quiz_questions) next = { ...next, quiz_questions: lesson.quiz_questions.map(fn) };
  if (lesson.sub_lessons?.length) next = { ...next, sub_lessons: lesson.sub_lessons.map((l) => mapLesson(l, fn)) };
  return next;
}

function* allLessons(lessons: LessonLike[] = []): Generator<LessonLike> {
  for (const l of lessons) {
    yield l;
    yield* allLessons(l.sub_lessons);
  }
}

function mapQuizQuestions(courses: Course[], fn: (q: QuizQuestion) => QuizQuestion): Course[] {
  return courses.map((course) => ({
    ...course,
    sections: (course.sections || []).map((section) => ({
      ...section,
      lessons: (section.lessons || []).map((lesson) => mapLesson(lesson, fn)),
    })),
  }));
}

/** Courses with every built-in quiz answer filled in (saved courses keep their own). */
export function withQuizAnswers(courses: Course[]): Course[] {
  return mapQuizQuestions(courses, (q) => fillAnswer(q, QUIZ_ANSWER_KEY));
}

/** Courses safe to send to students: quiz questions without answers or explanations. */
export function stripQuizAnswers(courses: Course[]): Course[] {
  return mapQuizQuestions(courses, ({ correct_option_index: _c, explanation: _e, ...rest }) => rest as QuizQuestion);
}

/**
 * Keeps existing answers when an incoming course save has questions without
 * them (e.g. an editor that loaded the student copy), so a save can't wipe them.
 */
export function preserveQuizAnswers(incoming: Course[], existing: Course[]): Course[] {
  const known: Record<string, AnswerKeyEntry> = { ...QUIZ_ANSWER_KEY };
  for (const c of existing)
    for (const s of c.sections || [])
      for (const l of allLessons(s.lessons))
        for (const q of l.quiz_questions || [])
          if (typeof q.correct_option_index === 'number') {
            known[q.id] = { correct_option_index: q.correct_option_index, explanation: q.explanation };
          }
  return mapQuizQuestions(incoming, (q) => fillAnswer(q, known));
}

/** A lesson's quiz questions with answers, or null if the lesson doesn't exist. */
export function findLessonQuestions(courses: Course[], courseId: string, lessonId: string): QuizQuestion[] | null {
  const course = courses.find((c) => c.id === courseId || c.slug === courseId);
  for (const s of course?.sections || []) {
    for (const lesson of allLessons(s.lessons)) {
      if (lesson.id === lessonId) return (lesson.quiz_questions || []).map((q) => fillAnswer(q, QUIZ_ANSWER_KEY));
    }
  }
  return null;
}

/** Grades only the questions present in `answers` (questionId -> chosen option). */
export function gradeAnswers(questions: AnyQuestion[], answers: Record<string, unknown>) {
  const results: Record<string, QuestionResult> = {};
  let correctCount = 0;
  for (const q of questions) {
    if (!(q.id in answers)) continue;
    if (typeof q.correct_option_index !== 'number') continue;
    const chosen = answers[q.id];
    const correct = typeof chosen === 'number' && chosen === q.correct_option_index;
    if (correct) correctCount++;
    results[q.id] = { correct, correct_option_index: q.correct_option_index, explanation: q.explanation };
  }
  return { results, correctCount };
}

/** Built-in CBT exam with its answers, for grading. */
export function getCbtExamWithAnswers(examId: string): CBTExam | undefined {
  const exam = SAMPLE_CBT_EXAMS.find((e) => e.id === examId || e.slug === examId);
  if (!exam) return undefined;
  return { ...exam, questions: exam.questions.map((q) => fillAnswer(q, CBT_ANSWER_KEY)) };
}
