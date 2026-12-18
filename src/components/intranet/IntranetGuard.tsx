'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Clock, 
  CreditCard, 
  ArrowRight, 
  Lock, 
  Timer, 
  Video, 
  GraduationCap,
  RefreshCw
} from 'lucide-react';
import { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';

interface IntranetGuardProps {
  children: React.ReactNode;
  requiredFeatureTitle?: string;
}

export default function IntranetGuard({ children, requiredFeatureTitle }: IntranetGuardProps) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [accessState, setAccessState] = useState<{
    hasAccess: boolean;
    status: string;
    reason: string;
  }>({ hasAccess: false, status: 'none', reason: 'Loading clearance credentials...' });
  const [isLoading, setIsLoading] = useState(true);

  const checkAccess = () => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    const result = LocalDataService.checkIntranetAccess(user);
    setAccessState(result);
    setIsLoading(false);
  };

  useEffect(() => {
    checkAccess();

    const handleStorageChange = () => {
      checkAccess();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 2rem',
          background: 'var(--bg-surface)',
          borderRadius: '9999px',
          border: '1px solid var(--border-subtle)',
          color: 'var(--text-secondary)'
        }}>
          <RefreshCw className="animate-spin" size={18} />
          <span>Checking your access…</span>
        </div>
      </div>
    );
  }

  // ==========================================
  // CASE 1: Active Access Granted (Admin, Faculty, or Cleared Student)
  // ==========================================
  if (accessState.hasAccess) {
    const isStudent = currentUser?.role === 'student';
    return (
      <>
        {/* Intranet Verified Campus Header Bar */}
        <div style={{
          background: isStudent ? 'color-mix(in srgb, var(--success) 8%, transparent)' : 'color-mix(in srgb, var(--primary) 8%, transparent)',
          borderBottom: isStudent ? '1px solid color-mix(in srgb, var(--success) 25%, transparent)' : '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
          padding: '0.45rem 1rem',
          fontSize: '0.8125rem',
          backdropFilter: 'blur(10px)',
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isStudent ? 'var(--success)' : 'var(--primary)',
                fontWeight: 600,
              }}>
                <ShieldCheck size={15} />
                <span>ReactJav Campus Intranet</span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>•</span>
              <span style={{ color: 'var(--text-secondary)' }}>
                {currentUser?.tutoring_enrolled
                  ? `1-on-1 tutoring${currentUser.tutoring_track_name ? ` (${currentUser.tutoring_track_name})` : ''}`
                  : isStudent
                  ? 'Student access'
                  : 'Staff access'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link 
                href="/" 
                style={{ 
                  color: 'var(--text-muted)', 
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
              >
                <span>Switch to Public Catalog</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {children}
      </>
    );
  }

  // ==========================================
  // CASE 2: Payment sent, waiting for an admin to approve it
  // ==========================================
  if (accessState.status === 'pending_approval') {
    return (
      <div className="container" style={{ padding: '4rem 1rem 6rem' }}>
        <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2.5rem)', textAlign: 'center' }}>
          <Clock size={36} color="var(--accent-amber)" aria-hidden="true" />
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 1.9rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '1rem 0 0.75rem' }}>
            We are checking your payment
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
            Thank you{currentUser?.full_name ? `, ${currentUser.full_name.split(' ')[0]}` : ''}. Once we have confirmed your payment, the
            Campus Intranet opens automatically. This is usually within one working day.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/dashboard" className="btn btn-primary btn-sm">Go to my dashboard</Link>
            <Link href="/contact" className="btn btn-secondary btn-sm">Contact us</Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // CASE 3: The payment could not be confirmed
  // ==========================================
  if (accessState.status === 'rejected') {
    return (
      <div className="container" style={{ padding: '4rem 1rem 6rem' }}>
        <div className="glass-card" style={{ maxWidth: '620px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2rem)', textAlign: 'center' }}>
          <ShieldAlert size={36} color="var(--accent-red)" aria-hidden="true" />
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 1.75rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '1rem 0 0.75rem' }}>
            We could not confirm your payment
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            {currentUser?.rejection_reason || 'Please check the payment details and try again, or contact us and we will help.'}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/subscribe" className="btn btn-primary btn-sm">
              <CreditCard size={16} aria-hidden="true" />
              <span>Try again</span>
            </Link>
            <Link href="/contact" className="btn btn-secondary btn-sm">Contact us</Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // CASE 4: No access yet, or the pass has ended
  // ==========================================
  const features = [
    { icon: <Video size={18} color="var(--primary)" />, title: 'Live sessions', text: 'Join live online classes with a tutor.' },
    { icon: <Timer size={18} color="var(--accent-amber)" />, title: 'Final tests', text: 'Take a course\'s final test when you finish it, and earn the certificate.' },
    { icon: <GraduationCap size={18} color="var(--accent-emerald)" />, title: 'Code sandbox', text: 'Write and run Python, JavaScript, SQL and HTML in your browser.' },
  ];

  return (
    <div className="container" style={{ padding: '4rem 1rem 6rem' }}>
      <div className="glass-card" style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2.5rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Lock size={32} color="var(--primary)" aria-hidden="true" />
          <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '1rem 0 0.75rem' }}>
            {accessState.status === 'expired' ? 'Your pass has ended' : 'The Campus Intranet is for students with a course pass'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.6 }}>
            {accessState.status === 'expired'
              ? accessState.reason
              : 'A course pass opens every course and the Campus Intranet. Students in 1-on-1 tutoring get access once their request is approved.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {features.map((f) => (
            <div key={f.title} style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '0.875rem', padding: '1.25rem' }}>
              {f.icon}
              <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.6rem 0 0.35rem' }}>{f.title}</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{f.text}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/subscribe" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            <CreditCard size={18} aria-hidden="true" />
            <span>{accessState.status === 'expired' ? 'Renew my pass' : 'Get a course pass'}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/academy" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <GraduationCap size={18} aria-hidden="true" />
            <span>1-on-1 tutoring</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
