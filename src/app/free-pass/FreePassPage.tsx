'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Gift,
  Loader2,
  MessageSquareText,
  PartyPopper,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { LocalDataService } from '@/lib/supabase/client';
import { FREE_PASS_PATH, formatOfferDate } from '@/lib/freePass';
import { feedbackHref } from '@/lib/feedback';
import { FreePassArtLink } from '@/components/freePass/FreePassIllustration';
import { useFreePass } from '@/components/freePass/useFreePass';
import styles from '@/components/freePass/freePass.module.css';
import { trackEvent } from '@/lib/analytics';

const STEPS = [
  { icon: UserPlus, title: 'Create a free account', text: 'Sign up and confirm your email address with the link we send you.' },
  { icon: Gift, title: 'Claim your pass', text: 'Press "Claim my free month". Your pass starts straight away.' },
  { icon: BookOpen, title: 'Learn and tell us', text: 'Take any course, then use the Feedback button to tell us what works and what to fix.' },
];

const RULES = [
  'One free pass per person and account.',
  'It opens every self-paced course, quiz and final test, and you can earn certificates.',
  '1-on-1 tutoring is not included, because it uses a tutor’s time.',
  'It lasts 1 month from the day you claim it, then ends by itself. There is nothing to cancel and no payment details are needed.',
  'Your progress is kept. If you buy a pass later, you carry on where you stopped.',
  'If you buy a pass during your free month, the paid time starts when the free month ends, so you lose nothing.',
];

const CLOSED_TEXT = {
  off: 'The free pass offer is not running at the moment.',
  ended: 'The free pass offer has ended. Thank you to everyone who took part!',
  full: 'All the free passes have been claimed. Thank you for your interest!',
} as const;

export default function FreePassPage() {
  const fp = useFreePass();
  const { offer, status, open, mounted, signedIn, isStaff, claim, activeFree } = fp;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justClaimed, setJustClaimed] = useState(false);

  const claimNow = async () => {
    setBusy(true);
    setError(null);
    const result = await LocalDataService.claimFreePass();
    setBusy(false);
    if (!result.success) {
      setError(result.message);
      fp.refresh();
      return;
    }
    setJustClaimed(true);
    trackEvent('free_pass_claimed');
    fp.refresh();
  };

  const signUpHref = `/auth?mode=signup&redirect=${encodeURIComponent(FREE_PASS_PATH)}`;
  const signInHref = `/auth?mode=signin&redirect=${encodeURIComponent(FREE_PASS_PATH)}`;

  let panel: React.ReactNode;
  if (!mounted) {
    panel = <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>;
  } else if (activeFree && claim?.expires_at) {
    panel = (
      <>
        <h2 style={panelTitle}>
          {justClaimed ? <PartyPopper size={22} color="#10b981" /> : <CheckCircle2 size={22} color="#10b981" />}
          {justClaimed ? 'Your free pass is active!' : 'Your free pass is active'}
        </h2>
        <p style={panelText}>
          Every course is open until <strong>{formatOfferDate(claim.expires_at)}</strong>.
          {justClaimed ? ' We have also emailed you a welcome message with our student guide (check your spam folder if you cannot see it).' : ''}
        </p>
        <div className={styles.actions}>
          <Link href="/courses" className="btn btn-primary btn-lg">
            Browse the courses <ArrowRight size={18} />
          </Link>
          <Link href="/dashboard" className="btn btn-outline btn-lg">
            Go to my dashboard
          </Link>
        </div>
      </>
    );
  } else if (claim) {
    panel = (
      <>
        <h2 style={panelTitle}>You have used your free pass</h2>
        <p style={panelText}>
          Your free month ended on {claim.expires_at ? formatOfferDate(claim.expires_at) : 'its end date'}. The free pass can be used once per
          account. Your progress is kept: buy a pass to carry on where you stopped.
        </p>
        <Link href="/subscribe" className="btn btn-primary btn-lg">
          See the course passes <ArrowRight size={18} />
        </Link>
      </>
    );
  } else if (isStaff) {
    panel = (
      <>
        <h2 style={panelTitle}>You already have every course</h2>
        <p style={panelText}>Staff accounts open every course, so there is no need to claim a free pass.</p>
      </>
    );
  } else if (!open) {
    panel = (
      <>
        <h2 style={panelTitle}>The offer is closed</h2>
        <p style={panelText}>{CLOSED_TEXT[status?.closed_reason || 'ended']}</p>
        <Link href="/subscribe" className="btn btn-primary btn-lg">
          See the course passes <ArrowRight size={18} />
        </Link>
      </>
    );
  } else if (!signedIn) {
    panel = (
      <>
        <h2 style={panelTitle}>Claim your free month</h2>
        <p style={panelText}>First create a free account (or sign in). You will come straight back here to claim your pass.</p>
        <div className={styles.actions}>
          <Link href={signUpHref} className="btn btn-primary btn-lg">
            <UserPlus size={18} /> Create a free account
          </Link>
          <Link href={signInHref} className="btn btn-outline btn-lg">
            I already have an account
          </Link>
        </div>
      </>
    );
  } else {
    panel = (
      <>
        <h2 style={panelTitle}>Claim your free month</h2>
        <p style={panelText}>Your pass starts as soon as you press the button and lasts 1 month.</p>
        <button type="button" className="btn btn-primary btn-lg" onClick={claimNow} disabled={busy} aria-busy={busy}>
          {busy ? <Loader2 size={18} className={styles.spin} /> : <Gift size={18} />}
          {busy ? 'Activating your pass…' : 'Claim my free month'}
        </button>
        {error && (
          <p role="alert" style={{ color: 'var(--danger, #dc2626)', marginTop: '0.85rem', fontWeight: 600 }}>
            {error}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem 5rem', display: 'grid', gap: '2rem' }}>
      <section className={styles.banner} aria-labelledby="free-pass-title">
        <div>
          <span className={styles.eyebrow}>
            <Gift size={14} aria-hidden="true" /> Free 1-month pass
          </span>
          <h1 id="free-pass-title" className={styles.title}>
            {offer.headline}
          </h1>
          <p className={styles.text}>{offer.message}</p>
          <div className={styles.meta} style={{ marginTop: 0 }}>
            <span>
              <CalendarClock size={15} aria-hidden="true" /> Claim by {formatOfferDate(offer.claim_until)}
            </span>
            {status?.left != null && offer.max_claims > 0 && (
              <span>
                <Users size={15} aria-hidden="true" /> {status.left} of {offer.max_claims} passes left
              </span>
            )}
            <span>
              <ShieldCheck size={15} aria-hidden="true" /> No payment details needed
            </span>
          </div>
        </div>
        <FreePassArtLink href="#claim" label="Go to your free pass" className={styles.bannerArt} svgClassName={styles.artSvg} />
      </section>

      <section id="claim" className={styles.card} style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', scrollMarginTop: '6rem' }} aria-live="polite">
        {panel}
      </section>

      <section aria-labelledby="how-title">
        <h2 id="how-title" style={sectionTitle}>
          How it works
        </h2>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {STEPS.map((s, i) => (
            <div key={s.title} className={styles.card} style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <span style={stepNumber}>{i + 1}</span>
                <s.icon size={20} color="var(--primary)" aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem', color: 'var(--text-primary)' }}>{s.title}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="rules-title" className={styles.card} style={{ padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
        <h2 id="rules-title" style={sectionTitle}>
          The rules, in plain words
        </h2>
        <ul className={styles.points} style={{ marginBottom: 0 }}>
          {RULES.map((r) => (
            <li key={r}>
              <CheckCircle2 size={18} color="#10b981" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} /> {r}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.callout} aria-label="Feedback">
        <div className={styles.calloutIcon}>
          <MessageSquareText size={20} aria-hidden="true" />
        </div>
        <div className={styles.calloutBody}>
          <p className={styles.calloutTitle}>Help us improve the academy</p>
          <p className={styles.calloutText}>
            Found something broken, confusing or great? Tell us with the Feedback button on any page. Every message is read by the team.
          </p>
        </div>
        <Link href={feedbackHref({ page: FREE_PASS_PATH })} className="btn btn-outline btn-sm">
          Send feedback
        </Link>
      </section>
    </div>
  );
}

const panelTitle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '1.4rem',
  fontWeight: 800,
  margin: '0 0 0.5rem',
  color: 'var(--text-primary)',
};
const panelText: React.CSSProperties = { color: 'var(--text-secondary)', margin: '0 0 1.1rem', lineHeight: 1.6 };
const sectionTitle: React.CSSProperties = { fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1rem', color: 'var(--text-primary)' };
const stepNumber: React.CSSProperties = {
  width: '1.9rem',
  height: '1.9rem',
  borderRadius: '999px',
  display: 'grid',
  placeItems: 'center',
  background: 'color-mix(in srgb, var(--primary) 14%, transparent)',
  color: 'var(--primary)',
  fontWeight: 800,
  fontSize: '0.9rem',
};
