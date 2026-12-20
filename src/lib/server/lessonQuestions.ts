import 'server-only';
import type { Course, Lesson, LessonQaItem } from '@/types';
import { DEFAULT_TEAM_ADDRESS, escapeHtml, sendTeamEmail } from '@/lib/server/mailer';

/**
 * Students' questions on a lesson ("Ask a Question"). A question is added to
 * the lesson's Q&A list on the server, where instructors answer it with the
 * lesson's Q&A editor.
 */

export const MAX_QUESTION_LENGTH = 1000;
/** Unanswered questions a lesson can hold, to stop one lesson filling up with spam */
export const MAX_OPEN_QUESTIONS_PER_LESSON = 50;

/** Finds a lesson (or a sub-lesson) in a course. */
export function findLesson(course: Course, lessonId: string): Lesson | undefined {
  for (const section of course.sections || []) {
    for (const lesson of section.lessons || []) {
      if (lesson.id === lessonId) return lesson;
      const sub = (lesson.sub_lessons || []).find((s) => s.id === lessonId);
      if (sub) return sub;
    }
  }
  return undefined;
}

const allLessons = (course: Course): Lesson[] =>
  (course.sections || []).flatMap((s) => (s.lessons || []).flatMap((l) => [l, ...(l.sub_lessons || [])]));

/**
 * A rewritten built-in course keeps the students' questions and instructors'
 * answers saved on its lessons (matched by lesson id), so updating a course
 * doesn't wipe its Q&A.
 */
export function withSavedQuestions(builtIn: Course, saved: Course): Course {
  const savedQa = new Map(
    allLessons(saved)
      .filter((l) => l.qa_items?.length)
      .map((l) => [l.id, l.qa_items!])
  );
  if (!savedQa.size) return builtIn;
  const withQa = (l: Lesson): Lesson => {
    const qa = savedQa.get(l.id);
    const own = qa ? { ...l, qa_items: [...qa, ...(l.qa_items || []).filter((q) => !qa.some((s) => s.id === q.id))] } : l;
    return own.sub_lessons ? { ...own, sub_lessons: own.sub_lessons.map(withQa) } : own;
  };
  return {
    ...builtIn,
    sections: (builtIn.sections || []).map((s) => ({ ...s, lessons: (s.lessons || []).map(withQa) })),
  };
}

export type AddQuestionResult =
  | { ok: true; course: Course; lesson: Lesson; item: LessonQaItem }
  | { ok: false; status: number; error: string };

/**
 * Adds a question to a lesson in the course list, changing the list in place.
 * The caller saves the list afterwards.
 */
export function addLessonQuestion(
  courses: Course[],
  courseId: string,
  lessonId: string,
  item: LessonQaItem
): AddQuestionResult {
  const course = courses.find((c) => c.id === courseId);
  const lesson = course ? findLesson(course, lessonId) : undefined;
  if (!course || !lesson) return { ok: false, status: 404, error: 'Lesson not found.' };
  const existing = lesson.qa_items || [];
  if (existing.filter((q) => !q.answer).length >= MAX_OPEN_QUESTIONS_PER_LESSON) {
    return { ok: false, status: 429, error: 'This lesson has many questions waiting for an answer. Please try again later.' };
  }
  lesson.qa_items = [item, ...existing];
  return { ok: true, course, lesson, item };
}

/** Emails the team about a new question. Returns false if email is not set up or sending fails. */
export async function sendLessonQuestionEmail(args: {
  courseTitle: string;
  lessonTitle: string;
  lessonUrl: string;
  studentName: string;
  studentEmail: string;
  question: string;
}): Promise<boolean> {
  const { courseTitle, lessonTitle, lessonUrl, studentName, studentEmail, question } = args;
  const subject = `New lesson question: ${courseTitle} – ${lessonTitle}`;
  const intro = 'A student has asked a question on a lesson. Answer it from the lesson’s Q&A tab (Manage / Edit Q&A), so every student can see the answer.';
  const rows: [string, string][] = [
    ['Student', studentName],
    ['Email', studentEmail],
    ['Course', courseTitle],
    ['Lesson', lessonTitle],
  ];
  const text = [
    intro,
    '',
    ...rows.map(([l, v]) => `${l}: ${v}`),
    '',
    'Question:',
    question,
    '',
    `Open the lesson: ${lessonUrl}`,
    'Reply to this email to answer the student privately.',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 8px">New lesson question</h2>
<p style="margin:0 0 16px;color:#4b5563">${escapeHtml(intro)}</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([l, v]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e5e7eb;width:30%;color:#374151">${escapeHtml(l)}</th>` +
        `<td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(v)}</td></tr>`
    )
    .join('')}</table>
<p style="margin:16px 0 6px;font-weight:bold">Question</p>
<blockquote style="margin:0;padding:10px 14px;background:#f3f4f6;border-left:4px solid #2952cc;white-space:pre-wrap">${escapeHtml(question)}</blockquote>
<p style="margin:20px 0"><a href="${escapeHtml(lessonUrl)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Open the lesson</a></p>
<p style="color:#4b5563">Reply to this email to answer the student privately.</p>
</div>`;
  return sendTeamEmail({
    fromName: 'ReactJav lesson questions',
    to: process.env.QUESTIONS_EMAIL_TO || DEFAULT_TEAM_ADDRESS,
    replyTo: { name: studentName, address: studentEmail },
    subject,
    text,
    html,
  });
}

// ==========================================
// Telling a student their question was answered
// ==========================================

/**
 * Who asked a question, kept privately on the server (site_data key
 * QUESTION_ASKERS_KEY, which browsers can't read). The public lesson Q&A shows
 * only the name.
 */
export interface QuestionAsker {
  email: string;
  name: string;
  course_id: string;
  lesson_id: string;
  asked_at: string;
  /** Set once the "your question was answered" email has been sent */
  answer_emailed_at?: string;
}
export type QuestionAskers = Record<string, QuestionAsker>;

export const QUESTION_ASKERS_KEY = 'lessonQuestionAskers';
const MAX_ASKER_RECORDS = 5000;

/** Adds a record, dropping the oldest when there are too many. */
export function withAsker(askers: QuestionAskers, questionId: string, asker: QuestionAsker): QuestionAskers {
  const next: QuestionAskers = { ...askers, [questionId]: asker };
  const ids = Object.keys(next);
  if (ids.length <= MAX_ASKER_RECORDS) return next;
  ids
    .sort((a, b) => (next[a].asked_at < next[b].asked_at ? -1 : 1))
    .slice(0, ids.length - MAX_ASKER_RECORDS)
    .forEach((id) => delete next[id]);
  return next;
}

export interface AnsweredQuestion {
  courseId: string;
  courseTitle: string;
  lesson: Lesson;
  item: LessonQaItem;
}

/** Questions that had no answer in the saved course and have one in the new version. */
export function findNewlyAnswered(before: Course | undefined, after: Course): AnsweredQuestion[] {
  const previous = new Map<string, LessonQaItem>();
  if (before) for (const l of allLessons(before)) for (const q of l.qa_items || []) previous.set(q.id, q);
  const found: AnsweredQuestion[] = [];
  for (const lesson of allLessons(after)) {
    for (const item of lesson.qa_items || []) {
      const was = previous.get(item.id);
      if (item.answer?.trim() && was && !was.answer?.trim()) {
        found.push({ courseId: after.id, courseTitle: after.title, lesson, item });
      }
    }
  }
  return found;
}

/** The email a student receives when their question is answered. */
export function questionAnsweredEmail(args: {
  studentName: string;
  courseTitle: string;
  lessonTitle: string;
  lessonUrl: string;
  question: string;
  answer: string;
  answeredBy?: string;
}) {
  const { studentName, courseTitle, lessonTitle, lessonUrl, question, answer, answeredBy } = args;
  const firstName = studentName.trim().split(/\s+/)[0] || 'there';
  const subject = `Your question has been answered: ${lessonTitle}`;
  const intro = `An instructor has answered the question you asked on “${lessonTitle}” in ${courseTitle}.`;
  const by = answeredBy?.trim() || 'Instructor';
  const text = [
    `Hello ${firstName},`,
    '',
    intro,
    '',
    'Your question:',
    question,
    '',
    `Answer from ${by}:`,
    answer,
    '',
    `See it on the lesson: ${lessonUrl}`,
    '',
    'ReactJav AI Academy',
  ].join('\n');
  const block = (label: string, body: string, color: string) =>
    `<p style="margin:16px 0 6px;font-weight:bold">${escapeHtml(label)}</p>` +
    `<blockquote style="margin:0;padding:10px 14px;background:#f3f4f6;border-left:4px solid ${color};white-space:pre-wrap">${escapeHtml(body)}</blockquote>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 12px">Your question has been answered</h2>
<p style="margin:0 0 12px">Hello ${escapeHtml(firstName)},</p>
<p style="margin:0 0 12px">${escapeHtml(intro)}</p>
${block('Your question', question, '#9ca3af')}
${block(`Answer from ${by}`, answer, '#2952cc')}
<p style="margin:20px 0"><a href="${escapeHtml(lessonUrl)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Open the lesson</a></p>
<p style="color:#4b5563">ReactJav AI Academy</p>
</div>`;
  return { subject, text, html };
}

/** Emails a student that their question was answered. Returns false if email is not set up or sending fails. */
export async function sendQuestionAnsweredEmail(asker: QuestionAsker, answered: AnsweredQuestion, siteOrigin: string): Promise<boolean> {
  const lessonUrl = `${siteOrigin.replace(/\/$/, '')}/learn/${encodeURIComponent(answered.courseId)}/${encodeURIComponent(answered.lesson.id)}`;
  const { subject, text, html } = questionAnsweredEmail({
    studentName: asker.name,
    courseTitle: answered.courseTitle,
    lessonTitle: answered.lesson.title,
    lessonUrl,
    question: answered.item.question,
    answer: answered.item.answer || '',
    answeredBy: answered.item.answered_by,
  });
  return sendTeamEmail({
    fromName: 'ReactJav AI Academy',
    to: asker.email,
    // Replies reach whoever handles lesson questions
    replyTo: { name: 'ReactJav AI Academy', address: process.env.QUESTIONS_EMAIL_TO || DEFAULT_TEAM_ADDRESS },
    subject,
    text,
    html,
  });
}
