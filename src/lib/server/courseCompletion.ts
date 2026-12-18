import 'server-only';
import type { Course } from '@/types';
import { getCourseCatalog } from '@/lib/server/publicData';
import { getSupabaseServiceClient, hasRoleAtLeast, type Caller } from '@/lib/server/requestAuth';
import { toValidUuid } from '@/lib/utils';

export interface FinalTestCourseStatus {
  /** The course this test belongs to, if any. */
  course: { id: string; slug: string; title: string } | null;
  /** True when the learner may take the test. */
  finished: boolean;
  total: number;
  completed: number;
  /** Lesson ids not yet completed (as recorded on the server). */
  missing: string[];
  /** False when the server could not read progress, so the check was skipped. */
  checked: boolean;
}

/** Every lesson id in the course, including sub-lessons. */
export function courseLessonIds(course: Pick<Course, 'sections'>): string[] {
  const ids: string[] = [];
  for (const s of course.sections || []) {
    for (const l of s.lessons || []) {
      ids.push(l.id);
      for (const sub of l.sub_lessons || []) ids.push(sub.id);
    }
  }
  return ids;
}

/**
 * A course's final test opens only after every lesson of that course is
 * complete. Staff can open any test. Tests that belong to no course are not
 * limited here.
 */
export async function getFinalTestCourseStatus(caller: Caller, examId: string): Promise<FinalTestCourseStatus> {
  const catalog = await getCourseCatalog().catch(() => [] as Course[]);
  const found = catalog.find((c) => c.final_exam_id === examId);
  const course = found ? { id: found.id, slug: found.slug, title: found.title } : null;
  const ids = found ? courseLessonIds(found) : [];
  const open = { course, finished: true, total: ids.length, completed: ids.length, missing: [], checked: true };

  if (!found || ids.length === 0 || hasRoleAtLeast(caller, 'instructor')) return open;

  const supabase = getSupabaseServiceClient();
  if (!supabase) return { ...open, checked: false };

  const { data, error } = await supabase
    .from('lesson_progress')
    .select('lesson_id')
    .eq('user_id', toValidUuid(caller.uid))
    .eq('is_completed', true)
    .in('lesson_id', ids);
  if (error) {
    console.warn('[CBT] Could not read lesson progress:', error.message);
    return { ...open, checked: false };
  }
  const done = new Set((data || []).map((row: { lesson_id: string }) => row.lesson_id));
  const missing = ids.filter((id) => !done.has(id));
  return { course, finished: missing.length === 0, total: ids.length, completed: ids.length - missing.length, missing, checked: true };
}
