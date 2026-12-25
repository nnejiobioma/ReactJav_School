'use client';

import Link from 'next/link';
import { ArrowRight, CalendarClock, CheckCircle2, Gift, MessageSquareText, Ticket, Users } from 'lucide-react';
import { FREE_PASS_PATH, formatOfferDate } from '@/lib/freePass';
import { feedbackHref } from '@/lib/feedback';
import { FreePassArtLink } from './FreePassIllustration';
import { useFreePass } from './useFreePass';
import styles from './freePass.module.css';

const INCLUDED = [
  'Every self-paced course, lesson and quiz',
  'Final tests and certificates',
  'No payment details needed, and nothing to cancel',
];

/** "8 of 100 left", or nothing when there is no limit or the count has not loaded */
function LeftCount({ left, max }: { left: number | null | undefined; max: number }) {
  if (left == null || max <= 0) return null;
  return (
    <span>
      <Users size={15} aria-hidden="true" /> {left} of {max} passes left
    </span>
  );
}

/**
 * The large free pass banner on the home page. Shows the offer to visitors who
 * can claim it, and the days left to someone whose free pass is running.
 * Nothing shows once the offer is closed (unless the visitor's pass is running).
 */
export function FreePassBanner() {
  const { offer, open, status, isStaff, claim, activeFree, freeDaysLeft } = useFreePass();

  if (activeFree) {
    return (
      <section className={styles.banner} aria-label="Your free pass">
        <div>
          <span className={styles.eyebrow}>
            <Ticket size={14} aria-hidden="true" /> Your free pass
          </span>
          <h2 className={styles.title}>
            {freeDaysLeft} {freeDaysLeft === 1 ? 'day' : 'days'} left on your free pass
          </h2>
          <p className={styles.text}>
            Every course is open until {formatOfferDate(claim!.expires_at!)}. Tell us what works and what needs fixing as you learn.
          </p>
          <div className={styles.actions}>
            <Link href="/courses" className="btn btn-primary btn-lg">
              Continue learning <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href={feedbackHref({ page: '/' })} className="btn btn-outline btn-lg">
              <MessageSquareText size={18} aria-hidden="true" /> Send feedback
            </Link>
          </div>
        </div>
        <FreePassArtLink href="/courses" label="Continue learning: browse the courses" className={styles.bannerArt} svgClassName={styles.artSvg} />
      </section>
    );
  }

  if (!open || isStaff || claim) return null;

  return (
    <section className={styles.banner} aria-label="Free 1-month pass">
      <div>
        <span className={styles.eyebrow}>
          <Gift size={14} aria-hidden="true" /> Limited free offer
        </span>
        <h2 className={styles.title}>{offer.headline}</h2>
        <p className={styles.text}>{offer.message}</p>
        <ul className={styles.points}>
          {INCLUDED.map((p) => (
            <li key={p}>
              <CheckCircle2 size={18} color="#10b981" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} /> {p}
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link href={FREE_PASS_PATH} data-track="free_pass_click" data-track-place="home_banner" className="btn btn-primary btn-lg">
            Claim your free month <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.meta}>
          <span>
            <CalendarClock size={15} aria-hidden="true" /> Claim by {formatOfferDate(offer.claim_until)}
          </span>
          <LeftCount left={status?.left} max={offer.max_claims} />
        </div>
      </div>
      <FreePassArtLink href={FREE_PASS_PATH} label="Claim your free month" className={styles.bannerArt} svgClassName={styles.artSvg} />
    </section>
  );
}

/** A short "try it free first" note for the pass checkout and course pages. */
export function FreePassCallout({ context }: { context: 'checkout' | 'course' }) {
  const { open, isStaff, claim, activePass, status } = useFreePass();
  if (!open || isStaff || claim || activePass) return null;
  return (
    <div className={`${styles.callout} ${context === 'course' ? styles.calloutStack : ''}`}>
      <div className={styles.calloutIcon}>
        <Gift size={20} aria-hidden="true" />
      </div>
      <div className={styles.calloutBody}>
        <p className={styles.calloutTitle}>{context === 'course' ? 'Start this course free' : 'Try a month free first'}</p>
        <p className={styles.calloutText}>
          Claim a free 1-month pass: every course, quiz, final test and certificate. No payment needed.
          {status?.left != null ? ` ${status.left} left.` : ''}
        </p>
      </div>
      <Link href={FREE_PASS_PATH} data-track="free_pass_click" data-track-place={`${context}_callout`} className="btn btn-primary btn-sm">
        Claim free pass <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** On the dashboard: days left on a free pass, with a nudge to buy a pass near the end. */
export function FreePassNotice() {
  const { activeFree, claim, freeDaysLeft } = useFreePass();
  if (!activeFree || !claim?.expires_at) return null;
  const ending = freeDaysLeft <= 5;
  return (
    <div className={`${styles.notice} ${ending ? styles.noticeEnding : ''}`}>
      <Ticket size={22} color={ending ? '#d97706' : '#059669'} aria-hidden="true" />
      <div className={styles.noticeBody}>
        <strong style={{ color: 'var(--text-primary)' }}>
          Free pass: {freeDaysLeft} {freeDaysLeft === 1 ? 'day' : 'days'} left
        </strong>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {ending
            ? `Your free month ends on ${formatOfferDate(claim.expires_at)}. Buy a pass to keep going; your progress is kept.`
            : `Every course is open until ${formatOfferDate(claim.expires_at)}. We would love your feedback as you go.`}
        </div>
      </div>
      <Link href={feedbackHref({ page: '/dashboard' })} className="btn btn-outline btn-sm">
        <MessageSquareText size={15} aria-hidden="true" /> Feedback
      </Link>
      {ending && (
        <Link href="/subscribe" className="btn btn-primary btn-sm">
          Buy a pass <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
