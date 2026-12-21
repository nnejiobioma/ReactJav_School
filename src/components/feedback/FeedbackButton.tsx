'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { MessageSquareText } from 'lucide-react';
import { FEEDBACK_PATH, feedbackHref } from '@/lib/feedback';
import styles from './feedback.module.css';

/** The "Feedback" tab on the right edge of every page. It remembers the page it was pressed on. */
export default function FeedbackButton() {
  const pathname = usePathname() || '/';
  const search = useSearchParams()?.toString();
  if (pathname.startsWith(FEEDBACK_PATH) || pathname.startsWith('/admin')) return null;
  const page = search ? `${pathname}?${search}` : pathname;
  return (
    <Link href={feedbackHref({ page })} className={styles.tab} aria-label="Send feedback: report a problem or suggest an improvement">
      <MessageSquareText size={16} aria-hidden="true" />
      <span>Feedback</span>
    </Link>
  );
}
