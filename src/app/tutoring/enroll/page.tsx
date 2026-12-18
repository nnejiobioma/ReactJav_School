'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import DirectTutoringEnrollmentForm from '@/components/academy/DirectTutoringEnrollmentForm';

function TutoringEnrollContent() {
  const searchParams = useSearchParams();
  const trackId = searchParams.get('trackId') || searchParams.get('track');

  return (
    <div className="container" style={{ padding: '3rem 1.25rem 5rem', maxWidth: '760px' }}>
      <Link
        href="/academy"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', marginBottom: '2rem' }}
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to 1-on-1 tutoring
      </Link>

      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)', margin: '0 0 0.75rem' }}>
          Request 1-on-1 tutoring
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          This takes about three minutes and nothing is paid now. If the learner is under 18, a parent or guardian
          should fill it in. We’ll contact you to agree lesson times and explain the fees.
        </p>
      </header>

      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '1.25rem', padding: 'clamp(1.25rem, 4vw, 2.25rem)' }}>
        <DirectTutoringEnrollmentForm initialTrackId={trackId || undefined} />
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '1.5rem', textAlign: 'center' }}>
        Have a question first?{' '}
        <Link href="/contact?department=tutoring" style={{ color: 'var(--primary)', fontWeight: 600 }}>Contact us</Link>.
        {' '}We explain how we use these details in our{' '}
        <Link href="/privacy" style={{ color: 'var(--primary)', fontWeight: 600 }}>Privacy Policy</Link>.
      </p>
    </div>
  );
}

export default function TutoringEnrollPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading the form…</p>
        </div>
      }
    >
      <TutoringEnrollContent />
    </Suspense>
  );
}
