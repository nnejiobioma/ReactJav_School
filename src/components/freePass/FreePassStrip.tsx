'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Gift, X } from 'lucide-react';
import { FREE_PASS_PATH } from '@/lib/freePass';
import { useFreePass } from './useFreePass';
import styles from './freePass.module.css';

const CLOSED_KEY = 'reactjav_free_pass_strip_closed';

/**
 * The thin strip at the top of every page while the free pass offer is open.
 * Hidden for staff and for people who have already claimed a pass, and for the
 * rest of the offer once someone closes it.
 */
export default function FreePassStrip() {
  const { offer, open, mounted, isStaff, claim, status } = useFreePass();
  const pathname = usePathname();
  const [closedFor, setClosedFor] = useState<string | null>(null);

  useEffect(() => {
    try {
      setClosedFor(localStorage.getItem(CLOSED_KEY));
    } catch {}
  }, []);

  if (!mounted || !open || isStaff || claim || pathname.startsWith(FREE_PASS_PATH)) return null;
  // Closing it hides it for this offer; a new end date shows it again
  if (closedFor === offer.claim_until) return null;

  const close = () => {
    try {
      localStorage.setItem(CLOSED_KEY, offer.claim_until);
    } catch {}
    setClosedFor(offer.claim_until);
  };

  return (
    <div className={styles.strip} role="region" aria-label="Free pass offer">
      <Gift size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
      <span className={styles.stripText}>
        {offer.strip_text}
        {status?.left != null && status.left <= 50 ? ` Only ${status.left} left.` : ''}
      </span>
      <Link href={FREE_PASS_PATH} data-track="free_pass_click" data-track-place="top_strip" className={styles.stripLink}>
        Claim it now <ArrowRight size={14} aria-hidden="true" />
      </Link>
      <button type="button" className={styles.stripClose} onClick={close} aria-label="Close the free pass message">
        <X size={16} />
      </button>
    </div>
  );
}
