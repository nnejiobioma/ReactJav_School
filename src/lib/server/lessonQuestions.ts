import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Course, Lesson, LessonQuestion, ManagedLessonQuestion } from '@/types';
import { DEFAULT_TEAM_ADDRESS, escapeHtml, sendTeamEmail } from '@/lib/server/mailer';

/**
 * Students' questions on lessons ("Ask a Question"), kept in their own private
 * `site_data` row, separate from course content. Asking or answering saves one
 * small list instead of the whole course catalogue, and editing a course can
 * never remove a question.
 *
 * Students see a lesson's questions without anyone's email address; instructors
 * and admins see and answer every question on the Questions page.
 */

export const QUESTIONS_KEY = 'lessonQuestions';
/** Where askers' emails were kept before questions had their own row, read once when moving them over */
const OLD_ASKERS_KEY = 'lessonQuestionAskers';

export const MAX_QUESTION_LENGTH = 1000;
export const MAX_ANSWER_LENGTH = 5000;
/** Unanswered questions a lesson can hold, to stop one lesson filling up with spam */
export const MAX_OPEN_QUESTIONS_PER_LESSON = 50;
/** Total questions kept; the oldest answered ones go first */
const MAX_QUESTIONS = 5000;

// ==========================================
// Lessons
// ==========================================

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

/** A course without any lesson's old qa_items (questions no longer live in course content). */
export function withoutLessonQuestions(course: Course): Course {
  const strip = (l: Lesson): Lesson => {
    const { qa_items: _drop, ...rest } = l;
    return rest.sub_lessons ? { ...rest, sub_lessons: rest.sub_lessons.map(strip) } : rest;
  };
  return { ...course, sections: (course.sections || []).map((s) => ({ ...s, lessons: (s.lessons || []).map(strip) })) };
}

// ==========================================
// What each reader may see
// ==========================================

/** A question as students see it: no email address. */
export function toPublicQuestion(q: ManagedLessonQuestion): LessonQuestion {
  const { user_email: _email, answer_emailed_at: _sent, ...rest } = q;
  return rest;
}

/** A lesson's questions for students, newest first. */
export function questionsForLesson(all: ManagedLessonQuestion[], courseId: string, lessonId: string): LessonQuestion[] {
  return all
    .filter((q) => q.course_id === courseId && q.lesson_id === lessonId)
    .sort((a, b) => b.asked_at.localeCompare(a.asked_at))
    .map(toPublicQuestion);
}

// ==========================================
// Changes (pure: they return a new list, or an error message)
// ==========================================

export function addQuestion(all: ManagedLessonQuestion[], q: ManagedLessonQuestion): ManagedLessonQuestion[] | string {
  const open = all.filter((x) => x.course_id === q.course_id && x.lesson_id === q.lesson_id && !x.answer).length;
  if (open >= MAX_OPEN_QUESTIONS_PER_LESSON) {
    return 'This lesson has many questions waiting for an answer. Please try again later.';
  }
  let next = [q, ...all];
  if (next.length > MAX_QUESTIONS) {
    // Drop the oldest answered questions first, never unanswered ones
    const answered = next.filter((x) => x.answer).sort((a, b) => a.asked_at.localeCompare(b.asked_at));
    const drop = new Set(answered.slice(0, next.length - MAX_QUESTIONS).map((x) => x.id));
    next = next.filter((x) => !drop.has(x.id));
  }
  return next;
}

/** Sets (or, with an empty answer, clears) the answer to a question. */
export function answerQuestion(
  all: ManagedLessonQuestion[],
  id: string,
  answer: string,
  answeredBy: string,
  now: string
): ManagedLessonQuestion[] | string {
  const i = all.findIndex((q) => q.id === id);
  if (i < 0) return 'That question no longer exists.';
  const next = all.slice();
  if (answer) {
    next[i] = { ...all[i], answer, answered_by: answeredBy, answered_at: now };
  } else {
    const { answer: _a, answered_by: _b, answered_at: _c, ...rest } = all[i];
    next[i] = rest;
  }
  return next;
}

export function deleteQuestion(all: ManagedLessonQuestion[], id: string): ManagedLessonQuestion[] | string {
  if (!all.some((q) => q.id === id)) return 'That question no longer exists.';
  return all.filter((q) => q.id !== id);
}

/** Marks that the student has been emailed about the answer. */
export function markAnswerEmailed(all: ManagedLessonQuestion[], id: string, now: string): ManagedLessonQuestion[] {
  return all.map((q) => (q.id === id ? { ...q, answer_emailed_at: now } : q));
}

// ==========================================
// Moving questions out of course content (once)
// ==========================================

interface OldAsker {
  email?: string;
  answer_emailed_at?: string;
}

/**
 * Questions saved before they had their own row lived in each lesson's
 * qa_items, with the asker's email in a separate private row. Builds the new
 * list from them.
 */
export function questionsFromCourses(courses: Course[], askers: Record<string, OldAsker>, now: string): ManagedLessonQuestion[] {
  const out: ManagedLessonQuestion[] = [];
  for (const course of courses) {
    for (const section of course.sections || []) {
      for (const lesson of section.lessons || []) {
        for (const l of [lesson, ...(lesson.sub_lessons || [])]) {
          for (const qa of l.qa_items || []) {
            if (!qa?.id || !qa.question) continue;
            const asker = askers[qa.id] || {};
            const answered = !!qa.answer?.trim();
            out.push({
              id: qa.id,
              course_id: course.id,
              course_title: course.title,
              lesson_id: l.id,
              lesson_title: l.title,
              user_name: qa.user_name || 'Student',
              user_email: asker.email || '',
              ...(qa.user_avatar ? { user_avatar: qa.user_avatar } : {}),
              ...(qa.role ? { role: qa.role } : {}),
              question: qa.question,
              asked_at: qa.asked_at || new Date(0).toISOString(),
              ...(answered
                ? {
                    answer: qa.answer,
                    answered_by: qa.answered_by || 'Instructor',
                    ...(qa.answered_at ? { answered_at: qa.answered_at } : {}),
                    // Answers given before the move are never emailed again
                    answer_emailed_at: asker.answer_emailed_at || now,
                  }
                : {}),
            });
          }
        }
      }
    }
  }
  return out.sort((a, b) => b.asked_at.localeCompare(a.asked_at));
}

// ==========================================
// Storage: one private site_data row, saved safely
// ==========================================

interface Stored {
  questions: ManagedLessonQuestion[];
  /** The row's updated_at when read, for a safe write; null if there is no row yet */
  version: string | null;
}

async function readRow(supabase: SupabaseClient, key: string): Promise<{ data: any; updated_at: string | null } | null> {
  const { data, error } = await supabase.from('site_data').select('data, updated_at').eq('key', key).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? { data: data.data, updated_at: data.updated_at ?? null } : null;
}

/** First use: move the questions kept in course content into their own row. */
async function createFromCourses(supabase: SupabaseClient): Promise<void> {
  const courses = await readRow(supabase, 'courses');
  const askers = await readRow(supabase, OLD_ASKERS_KEY);
  const list = Array.isArray(courses?.data) ? (courses!.data as Course[]) : [];
  const now = new Date().toISOString();
  const questions = questionsFromCourses(list, askers?.data && typeof askers.data === 'object' ? askers.data : {}, now);
  // If another request created the row first, this insert fails and theirs stands
  const { error } = await supabase.from('site_data').insert({ key: QUESTIONS_KEY, data: questions, updated_at: now });
  if (error) return;
  // Tidy the course content: its old qa_items are no longer read. Only if nobody
  // saved the courses meanwhile; otherwise the next course save tidies them.
  if (courses && questions.length) {
    await supabase
      .from('site_data')
      .update({ data: list.map(withoutLessonQuestions), updated_at: new Date().toISOString() })
      .eq('key', 'courses')
      .eq('updated_at', courses.updated_at);
  }
}

async function readStored(supabase: SupabaseClient): Promise<Stored> {
  let row = await readRow(supabase, QUESTIONS_KEY);
  if (!row) {
    await createFromCourses(supabase);
    row = await readRow(supabase, QUESTIONS_KEY);
  }
  return { questions: Array.isArray(row?.data) ? row!.data : [], version: row ? row.updated_at : null };
}

export async function readQuestions(supabase: SupabaseClient): Promise<ManagedLessonQuestion[]> {
  return (await readStored(supabase)).questions;
}

/** Writes only if nobody else saved since we read, so two people saving at once never undo each other. */
async function writeIfUnchanged(supabase: SupabaseClient, questions: ManagedLessonQuestion[], version: string | null) {
  const updated_at = new Date().toISOString();
  if (version === null) {
    const { error } = await supabase.from('site_data').insert({ key: QUESTIONS_KEY, data: questions, updated_at });
    return !error;
  }
  const { data, error } = await supabase
    .from('site_data')
    .update({ data: questions, updated_at })
    .eq('key', QUESTIONS_KEY)
    .eq('updated_at', version)
    .select('key');
  return !error && !!data && data.length > 0;
}

/** Applies `change` to the latest list and saves it, retrying if someone saved in between. */
export async function updateQuestions(
  supabase: SupabaseClient,
  change: (questions: ManagedLessonQuestion[]) => ManagedLessonQuestion[] | string
): Promise<ManagedLessonQuestion[] | string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { questions, version } = await readStored(supabase);
    const next = change(questions.map((q) => ({ ...q })));
    if (typeof next === 'string') return next;
    if (await writeIfUnchanged(supabase, next, version)) return next;
  }
  return 'Someone else was saving at the same time. Please try again.';
}

// ==========================================
// Emails
// ==========================================

const button = (href: string, text: string) =>
  `<p style="margin:20px 0"><a href="${escapeHtml(href)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">${escapeHtml(text)}</a></p>`;
const quote = (label: string, body: string, color: string) =>
  `<p style="margin:16px 0 6px;font-weight:bold">${escapeHtml(label)}</p>` +
  `<blockquote style="margin:0;padding:10px 14px;background:#f3f4f6;border-left:4px solid ${color};white-space:pre-wrap">${escapeHtml(body)}</blockquote>`;

/** The email the team receives about a new question. */
export function newQuestionEmail(q: ManagedLessonQuestion, questionsUrl: string) {
  const subject = `New lesson question: ${q.course_title} – ${q.lesson_title}`;
  const intro = 'A student has asked a question on a lesson. Answer it on the Questions page, and every student on that lesson will see the answer.';
  const rows: [string, string][] = [
    ['Student', q.user_name],
    ['Email', q.user_email],
    ['Course', q.course_title],
    ['Lesson', q.lesson_title],
  ];
  const text = [
    intro,
    '',
    ...rows.map(([l, v]) => `${l}: ${v}`),
    '',
    'Question:',
    q.question,
    '',
    `Answer it on the Questions page: ${questionsUrl}`,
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
${quote('Question', q.question, '#2952cc')}
${button(questionsUrl, 'Answer on the Questions page')}
<p style="color:#4b5563">Reply to this email to answer the student privately.</p>
</div>`;
  return { subject, text, html };
}

export async function sendNewQuestionEmail(q: ManagedLessonQuestion, siteOrigin: string): Promise<boolean> {
  const url = `${siteOrigin.replace(/\/$/, '')}/instructor/questions?focus=${encodeURIComponent(q.id)}`;
  const { subject, text, html } = newQuestionEmail(q, url);
  return sendTeamEmail({
    fromName: 'ReactJav lesson questions',
    to: process.env.QUESTIONS_EMAIL_TO || DEFAULT_TEAM_ADDRESS,
    replyTo: { name: q.user_name, address: q.user_email },
    subject,
    text,
    html,
  });
}

/** The email a student receives when their question is answered. */
export function questionAnsweredEmail(q: ManagedLessonQuestion, lessonUrl: string) {
  const firstName = q.user_name.trim().split(/\s+/)[0] || 'there';
  const subject = `Your question has been answered: ${q.lesson_title}`;
  const intro = `An instructor has answered the question you asked on “${q.lesson_title}” in ${q.course_title}.`;
  const by = q.answered_by?.trim() || 'Instructor';
  const answer = q.answer || '';
  const text = [
    `Hello ${firstName},`,
    '',
    intro,
    '',
    'Your question:',
    q.question,
    '',
    `Answer from ${by}:`,
    answer,
    '',
    `See it on the lesson: ${lessonUrl}`,
    '',
    'ReactJav AI Academy',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 12px">Your question has been answered</h2>
<p style="margin:0 0 12px">Hello ${escapeHtml(firstName)},</p>
<p style="margin:0 0 12px">${escapeHtml(intro)}</p>
${quote('Your question', q.question, '#9ca3af')}
${quote(`Answer from ${by}`, answer, '#2952cc')}
${button(lessonUrl, 'Open the lesson')}
<p style="color:#4b5563">ReactJav AI Academy</p>
</div>`;
  return { subject, text, html };
}

export async function sendQuestionAnsweredEmail(q: ManagedLessonQuestion, siteOrigin: string): Promise<boolean> {
  if (!q.user_email || !q.answer) return false;
  const lessonUrl = `${siteOrigin.replace(/\/$/, '')}/learn/${encodeURIComponent(q.course_id)}/${encodeURIComponent(q.lesson_id)}`;
  const { subject, text, html } = questionAnsweredEmail(q, lessonUrl);
  return sendTeamEmail({
    fromName: 'ReactJav AI Academy',
    to: q.user_email,
    // Replies reach whoever handles lesson questions
    replyTo: { name: 'ReactJav AI Academy', address: process.env.QUESTIONS_EMAIL_TO || DEFAULT_TEAM_ADDRESS },
    subject,
    text,
    html,
  });
}
