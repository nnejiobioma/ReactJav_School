'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Clock,
  BookOpen,
  GraduationCap,
  Award,
  Send
} from 'lucide-react';
import { Profile, Course } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { formatCurrency } from '@/lib/utils';
import { PASS_PLANS, PASS_PLAN_LIST, PassPlanId, isPassPlanId } from '@/lib/passes';
import AccessGuard from '@/components/auth/AccessGuard';
import BankTransferDetails from '@/components/checkout/BankTransferDetails';
import { FreePassCallout } from '@/components/freePass/FreePassBanner';
import styles from './subscribe.module.css';

function SubscribeContent() {
  const searchParams = useSearchParams();
  const courseId = searchParams.get('courseId') || searchParams.get('course');
  const planParam = searchParams.get('plan');
  // 1-on-1 tutoring is requested on its own form, not paid for here
  const tutoringTrackId = searchParams.get('tutoringTrackId') || searchParams.get('trackId');

  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);

  // The course the student came from, if any (a pass unlocks it and every other course)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PassPlanId>(isPassPlanId(planParam) ? planParam : 'monthly');
  const plan = PASS_PLANS[selectedPlan];
  const [activePass, setActivePass] = useState<{ name: string; expires_at: string } | null>(null);
  const [pendingPass, setPendingPass] = useState<{ plan_name: string; payment_date: string } | null>(null);

  // Card Form State
  const [transferRef, setTransferRef] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedRef, setGeneratedRef] = useState('');

  useEffect(() => {
    if (tutoringTrackId) return;
    // Anyone can see the passes and prices; paying needs an account
    const user = LocalDataService.getCurrentUser();
    if (user && user.id !== 'guest') {
      setCurrentUser(user);
      setActivePass(LocalDataService.getActivePass(user));
      const pending = LocalDataService.getIntranetRequests().find(
        (r) => r.kind === 'subscription' && r.status === 'pending_approval' && r.user_email?.toLowerCase() === user.email.toLowerCase()
      );
      setPendingPass(pending ? { plan_name: pending.plan_name, payment_date: pending.payment_date } : null);
    }

    const applyCourses = (allCourses: Course[]) => {
      const availableCourses = allCourses.filter((c) => c.is_published !== false);
      setCourses(availableCourses);
      if (courseId) {
        const course = allCourses.find((c) => c.id === courseId);
        if (course) setSelectedCourse(course);
      }
    };
    applyCourses(LocalDataService.getCourses());
    LocalDataService.loadCourseCatalog().then(applyCourses);

  }, [courseId, tutoringTrackId]);

  const payableAmount = plan.price;
  const courseCount = courses.length;

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setSubmitError(null);

    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const txnRef = transferRef.trim() || `PASS-${randomSuffix}`;

    // Records a "payment pending" request; the registrar unlocks access after checking the transfer
    const result = await LocalDataService.processPassPayment(selectedPlan, txnRef);

    setIsProcessing(false);
    if (!result.success) {
      setSubmitError(result.message);
      return;
    }
    setGeneratedRef(txnRef);
    setIsSuccess(true);
  };

  // Where to come back to after signing in or creating an account, with the chosen pass
  const returnUrl = `/subscribe?plan=${selectedPlan}${courseId ? `&courseId=${encodeURIComponent(courseId)}` : ''}`;
  const signUpHref = `/auth?mode=signup&redirect=${encodeURIComponent(returnUrl)}`;
  const signInHref = `/auth?mode=signin&redirect=${encodeURIComponent(returnUrl)}`;

  return (
    <div className="container" style={{ padding: '3.5rem 1rem 6rem' }}>
      {/* Page Title Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 1.1rem',
          borderRadius: '9999px',
          background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
          border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
          fontSize: '0.85rem',
          color: 'var(--primary)',
          fontWeight: 600,
          marginBottom: '1rem',
        }}>
          <Sparkles size={16} color="var(--primary)" />
          <span>
            ReactJav Course Passes
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.1rem, 4vw, 3.1rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
          marginBottom: '0.85rem',
        }}>
          <>One pass, <span className="text-gradient">every course</span></>
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--text-secondary)',
          maxWidth: '680px',
          margin: '0 auto',
          lineHeight: 1.6,
        }}>
          {`A pass opens all ${courseCount ? `${courseCount} ` : ''}courses${selectedCourse ? `, including ${selectedCourse.title},` : ''} with their final tests and certificates, and the Campus Intranet. You pay once by bank transfer, and it does not renew automatically.`}
        </p>
      </div>

      {!isSuccess && (
        <div style={{ maxWidth: '760px', margin: '0 auto 2rem' }}>
          <FreePassCallout context="checkout" />
        </div>
      )}

      {!isSuccess && (
        <ol className={styles.steps} aria-label="How it works">
          <li><span className={styles.stepNumber}>1</span><span>Choose a pass</span></li>
          <li><span className={styles.stepNumber}>2</span><span>Make the bank transfer</span></li>
          <li><span className={styles.stepNumber}>3</span><span>We confirm it, usually within one working day</span></li>
        </ol>
      )}

      {/* PAYMENT SUBMITTED: waiting for the registrar */}
      {isSuccess && (
        <div role="status" style={{
          maxWidth: '680px',
          margin: '0 auto 3rem',
          background: 'var(--bg-surface)',
          border: '1px solid color-mix(in srgb, var(--warning) 40%, transparent)',
          borderRadius: '1.25rem',
          padding: '3rem 2.5rem',
          textAlign: 'center',
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeIn 0.3s ease',
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'color-mix(in srgb, var(--warning) 15%, transparent)',
            border: '1px solid color-mix(in srgb, var(--warning) 40%, transparent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}>
            <Clock size={34} color="var(--accent-amber)" aria-hidden="true" />
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Payment submitted for review
          </h2>

          <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
            We have recorded your {formatCurrency(payableAmount)} transfer for{' '}
            <strong style={{ color: 'var(--text-primary)' }}>
              your {plan.name.toLowerCase()}
            </strong>
            . The registrar will confirm it and unlock your access, usually within one working day. You will see
            the change on your dashboard.
          </p>

          <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
            We will also email you when your payment is confirmed. If you can&apos;t find our email in your inbox,
            please check your <strong style={{ color: 'var(--text-primary)' }}>spam or junk folder</strong>.
          </p>

          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '0.75rem',
            padding: '1rem',
            maxWidth: '380px',
            margin: '0 auto 2rem',
            fontFamily: 'monospace',
            color: 'var(--text-primary)',
            fontSize: '1.05rem',
            fontWeight: 700,
          }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Your reference</span>
            {generatedRef}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/dashboard" className="btn btn-primary btn-lg">
              <GraduationCap size={18} />
              <span>Go to my dashboard</span>
              <ArrowRight size={18} />
            </Link>
            <Link href="/courses" className="btn btn-outline btn-lg">
              <BookOpen size={18} />
              <span>Browse courses</span>
            </Link>
          </div>
        </div>
      )}

      {/* COURSE PASS CHOICE */}
      {!isSuccess && (
        <div style={{ maxWidth: '780px', margin: '0 auto 2.5rem' }}>
          {pendingPass && (
            <p role="status" className="glass-card" style={{ padding: '0.9rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Clock size={18} color="var(--accent-amber)" aria-hidden="true" style={{ flexShrink: 0 }} />
              <span>
                We are checking your payment for the <strong style={{ color: 'var(--text-primary)' }}>{pendingPass.plan_name.toLowerCase()}</strong>
                {pendingPass.payment_date ? ` (sent ${new Date(pendingPass.payment_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })})` : ''}.
                {' '}There is nothing more to do. Only send a new one if you made a different transfer.
                {' '}We will email you when it is confirmed; if you can&apos;t find our email, check your spam or junk folder.
              </span>
            </p>
          )}
          {activePass && (
            <p role="status" className="glass-card" style={{ padding: '0.9rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <CheckCircle2 size={18} color="var(--accent-emerald)" aria-hidden="true" style={{ flexShrink: 0 }} />
              <span>
                Your {activePass.name.toLowerCase()} is active until{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {new Date(activePass.expires_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </strong>
                . Buying another pass now adds its time after that date.
              </span>
            </p>
          )}
          <div role="radiogroup" aria-label="Choose a pass" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {PASS_PLAN_LIST.map((p) => {
              const selected = p.id === selectedPlan;
              const monthlyEquivalent = p.price / p.months;
              const saving = Math.round((1 - monthlyEquivalent / PASS_PLANS.monthly.price) * 100);
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-plan={p.id}
                  onClick={() => setSelectedPlan(p.id)}
                  className="glass-card"
                  style={{
                    textAlign: 'left',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    border: selected ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                    boxShadow: selected ? 'var(--shadow-md)' : 'none',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    font: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>{p.name}</span>
                    {saving > 0 && <span className="badge badge-emerald" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>Save {saving}%</span>}
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                    {formatCurrency(p.price)}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    {p.note}
                    {p.months > 1 && ` (${formatCurrency(Math.round(monthlyEquivalent * 100) / 100)} a month)`}
                  </div>
                </button>
              );
            })}
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.75rem',
            marginTop: '1.25rem',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={16} color="var(--primary)" aria-hidden="true" />
              <span>Every course, lesson and quiz</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={16} color="var(--accent-amber)" aria-hidden="true" />
              <span>Final tests and certificates</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="var(--accent-emerald)" aria-hidden="true" />
              <span>Campus Intranet access</span>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
            Certificates you earn stay valid after your pass ends.{' '}
            <Link href="/courses" style={{ textDecoration: 'underline', color: 'var(--text-muted)' }}>Browse the courses</Link>
          </p>
        </div>
      )}

      {/* NOT SIGNED IN: ask for an account before paying */}
      {!isSuccess && !currentUser && (
        <div className="glass-card" data-testid="pass-signin-cta" style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: 'clamp(1.5rem, 3vw, 2.25rem)',
          borderRadius: '1.5rem',
          border: '1px solid var(--border-accent)',
          textAlign: 'center',
        }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.5rem' }}>
            {plan.name}: {formatCurrency(payableAmount)}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 auto 1.5rem', maxWidth: '480px' }}>
            To buy a pass, create a free account or sign in. Your pass is linked to your account, and you will see the bank details next.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={signUpHref} className="btn btn-primary">
              <span>Create an account to buy</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={signInHref} className="btn btn-secondary">
              I already have an account
            </Link>
          </div>
        </div>
      )}

      {/* CHECKOUT PAYMENT DRAWER */}
      {!isSuccess && currentUser && (
        <div className="glass-card" style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          borderRadius: '1.5rem',
          border: '1px solid var(--border-accent)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Course pass payment
              </span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {plan.name} — {formatCurrency(payableAmount)}
              </h3>
            </div>

            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block' }}>
                Bank transfer
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                Confirmed by the registrar
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmitPayment}>
            <BankTransferDetails
              amountLabel={formatCurrency(payableAmount)}
              memo={currentUser?.email || 'your email address'}
              transferRef={transferRef}
              onTransferRefChange={setTransferRef}
            />

            {submitError && (
              <p role="alert" style={{ color: 'var(--accent-rose, var(--danger))', fontSize: '0.9rem', marginTop: '1rem' }}>
                {submitError}
              </p>
            )}

            <div style={{ marginTop: '2rem' }}>
              <button
                type="submit"
                disabled={isProcessing}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', padding: '0.9rem' }}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="animate-spin" size={18} />
                    <span>Submitting…</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>I have made the transfer ({formatCurrency(payableAmount)})</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      )}
    </div>
  );
}

export default function SubscribePage() {
  return (
    <Suspense fallback={
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>
      </div>
    }>
      <TutoringRedirect />
      <SubscribeGate />
    </Suspense>
  );
}

/**
 * Visitors who are not signed in see the passes and prices straight away.
 * Signed-in students go through the usual checks first (terms accepted, registration filled in).
 */
function SubscribeGate() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const user = LocalDataService.getCurrentUser();
      setSignedIn(!!user && user.id !== 'guest');
    };
    check();
    window.addEventListener('storage', check);
    return () => window.removeEventListener('storage', check);
  }, []);

  if (signedIn === null) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>
      </div>
    );
  }
  if (!signedIn) return <SubscribeContent key="guest" />;
  return (
    <AccessGuard level="authenticated" pageTitle="Course passes" customDescription="Please sign in or create an account to buy a course pass.">
      <SubscribeContent key="member" />
    </AccessGuard>
  );
}

/** Old links that sent tutoring here: tutoring is now requested on its own form, without payment. */
function TutoringRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackId = searchParams.get('tutoringTrackId') || searchParams.get('trackId');
  useEffect(() => {
    if (trackId) router.replace(`/tutoring/enroll?trackId=${encodeURIComponent(trackId)}`);
  }, [trackId, router]);
  return null;
}
