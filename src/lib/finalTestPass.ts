/**
 * A passed final test is stored on the server as a reserved row in the
 * `lesson_progress` table. Only the grading route (/api/cbt/grade) may write
 * these rows: the progress-saving route refuses any lesson id with this prefix,
 * so a learner cannot record a pass without actually passing the test.
 */
export const FINAL_TEST_PASS_PREFIX = 'final_test_pass:';

/** The reserved lesson id that records a pass of the given final test. */
export function finalTestPassLessonId(examId: string): string {
  return `${FINAL_TEST_PASS_PREFIX}${examId}`;
}

export function isFinalTestPassLessonId(lessonId: unknown): boolean {
  return typeof lessonId === 'string' && lessonId.startsWith(FINAL_TEST_PASS_PREFIX);
}
