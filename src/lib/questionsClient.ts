'use client';

import type { LessonQuestion, ManagedLessonQuestion } from '@/types';
import { authedFetch } from '@/lib/supabase/client';

/** Browser calls to /api/questions (see app/api/questions/route.ts). */

type Result<T> = { ok: true; questions: T[] } | { ok: false; error: string };

async function call<T>(url: string, init?: RequestInit): Promise<Result<T>> {
  try {
    const res = await authedFetch(url, { cache: 'no-store', ...init });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !Array.isArray(body?.questions)) {
      return { ok: false, error: body?.error || 'Something went wrong. Please try again.' };
    }
    return { ok: true, questions: body.questions };
  } catch {
    return { ok: false, error: 'Could not reach the server. Check your connection and try again.' };
  }
}

const post = <T>(payload: unknown) =>
  call<T>('/api/questions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });

/** A lesson's questions and answers, newest first. */
export const fetchLessonQuestions = (courseId: string, lessonId: string) =>
  call<LessonQuestion>(`/api/questions?course_id=${encodeURIComponent(courseId)}&lesson_id=${encodeURIComponent(lessonId)}`);

/** Asks a question; returns the lesson's updated questions. */
export const askLessonQuestion = (courseId: string, lessonId: string, question: string) =>
  post<LessonQuestion>({ action: 'ask', course_id: courseId, lesson_id: lessonId, question });

/** Every question, unanswered first (instructors and admins). */
export const fetchManagedQuestions = () => call<ManagedLessonQuestion>('/api/questions?scope=manage');

/** Saves an answer ('' clears it); returns every question. */
export const saveQuestionAnswer = (id: string, answer: string) => post<ManagedLessonQuestion>({ action: 'answer', id, answer });

/** Deletes a question; returns every question. */
export const deleteLessonQuestion = (id: string) => post<ManagedLessonQuestion>({ action: 'delete', id });
