'use client';

/**
 * Import this module (for its side effect) in any page or component that needs
 * FULL course content: lessons, lesson text, quizzes, progress statistics or
 * course editing.
 *
 *   import '@/lib/courseContent';
 *
 * It registers the built-in course content with LocalDataService and refreshes
 * it from the server once per page load. Pages that only list courses (cards,
 * titles, prices) should call LocalDataService.loadCourseCatalog() instead, so
 * they don't download every lesson and quiz.
 */
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { LocalDataService } from '@/lib/supabase/client';

LocalDataService.registerBundledCourses(INITIAL_COURSES);

if (typeof window !== 'undefined') {
  LocalDataService.syncCoursesFromServer();
}
