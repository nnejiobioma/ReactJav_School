import { redirect } from 'next/navigation';

/**
 * The attendance tracker is switched off for now: sign-offs were only saved in
 * each person's own browser, so a tutor's and a student's sign-off never met.
 * The component (src/components/attendance) is kept for when it is stored on the server.
 */
export default function TutoringAttendancePage() {
  redirect('/dashboard');
}
