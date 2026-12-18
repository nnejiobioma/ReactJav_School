import { redirect } from 'next/navigation';

/** Old simulated room links now go to the list of real live sessions. */
export default function LiveRoomRedirect() {
  redirect('/live');
}
