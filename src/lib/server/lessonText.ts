import 'server-only';
import type { Course, Lesson } from '@/types';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';

/**
 * Lesson summaries and tips that ship with the built-in courses. The saved course
 * list (database or file) can be older than these, so any lesson it has without a
 * summary or tip gets the built-in one. Text an admin has saved always wins.
 */
type LessonText = Pick<Lesson, 'summary' | 'implementation_tip'>;

const BUILT_IN_TEXT: Record<string, LessonText> = {};
for (const course of INITIAL_COURSES)
  for (const section of course.sections || [])
    for (const lesson of section.lessons || [])
      for (const l of [lesson, ...(lesson.sub_lessons || [])])
        if (l.summary || l.implementation_tip) {
          BUILT_IN_TEXT[l.id] = { summary: l.summary, implementation_tip: l.implementation_tip };
        }

function fillLesson(lesson: Lesson): Lesson {
  const builtIn = BUILT_IN_TEXT[lesson.id];
  let next = lesson;
  if (builtIn) {
    if (!lesson.summary && builtIn.summary) next = { ...next, summary: builtIn.summary };
    if (!lesson.implementation_tip && builtIn.implementation_tip) {
      next = { ...next, implementation_tip: builtIn.implementation_tip };
    }
  }
  if (lesson.sub_lessons?.length) next = { ...next, sub_lessons: lesson.sub_lessons.map(fillLesson) };
  return next;
}

/** Courses with missing lesson summaries and tips filled in from the built-in courses. */
export function withBuiltInLessonText(courses: Course[]): Course[] {
  return courses.map((course) => ({
    ...course,
    sections: (course.sections || []).map((section) => ({
      ...section,
      lessons: (section.lessons || []).map(fillLesson),
    })),
  }));
}
