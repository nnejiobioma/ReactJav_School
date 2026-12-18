'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  RefreshCw, 
  KeyRound, 
  ExternalLink,
  ChevronRight,
  Shield,
  GraduationCap
} from 'lucide-react';
import { Profile, UserRole } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';

export type AccessLevel = 'authenticated' | 'intranet' | 'instructor' | 'admin' | 'super_admin';

interface AccessGuardProps {
  children: React.ReactNode;
  level?: AccessLevel;
  pageTitle?: string;
  customDescription?: string;
}

export default function AccessGuard({
  children,
  level = 'authenticated',
  pageTitle = 'Protected Resource',
  customDescription,
}: AccessGuardProps) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Where to come back to after filling in the registration form
  const [returnTo, setReturnTo] = useState('');

  const evaluateState = () => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    setIsLoading(false);
  };

  useEffect(() => {
    evaluateState();
    setReturnTo(window.location.pathname + window.location.search);

    const handleStorage = () => {
      evaluateState();
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.85rem 1.75rem',
          background: 'var(--bg-surface)',
          borderRadius: '9999px',
          border: '1px solid var(--border-subtle)',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem',
        }}>
          <RefreshCw className="animate-spin" size={16} />
          <span>Validating Access Permissions & Clearance...</span>
        </div>
      </div>
    );
  }

  // ==========================================
  // LEVEL 1: CHECK AUTHENTICATION
  // ==========================================
  const isAuthenticated = !!currentUser && currentUser.id !== 'guest';

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <div style={{
            width: '4.5rem',
            height: '4.5rem',
            borderRadius: '1.25rem',
            background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}>
            <Lock size={36} color="var(--primary)" />
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--primary)',
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            <KeyRound size={13} />
            <span>Authentication Required</span>
          </div>

          <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Sign In to Access {pageTitle}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 2rem' }}>
            {customDescription || `Access to this academic space is restricted to registered ReactJav scholars and faculty. Please sign in or register to proceed.`}
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <Link href="/auth" className="btn btn-primary">
              <span>Sign In / Register</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/courses" className="btn btn-secondary">
              <span>Browse Catalog</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // LEVEL 1.25: CHECK LEGAL TERMS & PRIVACY ACCEPTANCE
  // ==========================================
  if (currentUser && (currentUser.privacy_accepted === false || currentUser.terms_accepted === false)) {
    const missingTerms = currentUser.terms_accepted === false;
    const missingPrivacy = currentUser.privacy_accepted === false;

    return (
      <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <div style={{
            width: '4.5rem',
            height: '4.5rem',
            borderRadius: '1.25rem',
            background: 'color-mix(in srgb, var(--danger) 12%, transparent)',
            border: '1px solid color-mix(in srgb, var(--danger) 30%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}>
            <ShieldAlert size={36} color="var(--danger)" />
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--danger) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--danger) 25%, transparent)',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--danger)',
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            <Shield size={13} />
            <span>
              {missingTerms && missingPrivacy
                ? 'Terms & Privacy Acceptance Required'
                : missingTerms
                  ? 'Terms of Service Acceptance Required'
                  : 'Privacy Policy Acceptance Required'}
            </span>
          </div>

          <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Access Not Granted
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 2rem' }}>
            In accordance with ReactJav academic integrity policies and legal governance, all students, instructors, and members must read and accept our Terms of Service and Privacy Policy before access to learning materials, intranet, and examinations is granted.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {missingTerms && (
              <Link href="/terms" target="_blank" className="btn btn-secondary btn-sm">
                <span>Review Terms of Service</span>
                <ExternalLink size={14} />
              </Link>
            )}
            {missingPrivacy && (
              <Link href="/privacy" target="_blank" className="btn btn-secondary btn-sm">
                <span>Review Privacy Policy</span>
                <ExternalLink size={14} />
              </Link>
            )}
          </div>

          <button
            onClick={() => {
              if (currentUser?.id) {
                LocalDataService.acceptAllLegalTerms(currentUser.id);
                evaluateState();
              }
            }}
            className="btn btn-primary"
            style={{ width: '100%', maxWidth: '360px', margin: '0 auto' }}
          >
            <span>Accept All Terms & Grant Access</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // LEVEL 1.5: CHECK STUDENT REGISTRATION COMPLETION
  // ==========================================
  if (currentUser?.role === 'student' && !currentUser.registration_completed) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <div style={{
            width: '4.5rem',
            height: '4.5rem',
            borderRadius: '1.25rem',
            background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}>
            <GraduationCap size={36} color="var(--primary)" />
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--primary)',
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            <Sparkles size={13} />
            <span>Registration Profile Required</span>
          </div>

          <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Complete Your Student Registration
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 2rem' }}>
            Before accessing academic programmes or campus intranet resources, please fill your student registration profile.
          </p>

          <Link href={returnTo ? `/onboarding?redirect=${encodeURIComponent(returnTo)}` : '/onboarding'} className="btn btn-primary">
            <span>Fill Registration Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // LEVEL 2: INSTRUCTOR FACULTY LEVEL
  // ==========================================
  if (level === 'instructor') {
    const hasInstructorAccess = currentUser.role === 'instructor' || currentUser.role === 'admin' || currentUser.role === 'super_admin';

    if (!hasInstructorAccess) {
      return (
        <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <div style={{
              width: '4.5rem',
              height: '4.5rem',
              borderRadius: '1.25rem',
              background: 'color-mix(in srgb, var(--danger) 12%, transparent)',
              border: '1px solid color-mix(in srgb, var(--danger) 30%, transparent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}>
              <ShieldAlert size={36} color="var(--danger)" />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--danger) 10%, transparent)',
              border: '1px solid color-mix(in srgb, var(--danger) 25%, transparent)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--danger)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              <Lock size={13} />
              <span>Instructor Clearance Required</span>
            </div>

            <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Faculty Privileges Required
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 1.5rem' }}>
              Your account (<strong>{currentUser.email}</strong>) currently holds the <strong>Student</strong> role.
              The Instructor Studio and Curriculum Builder are strictly reserved for verified faculty leads and administrators.
            </p>

            <div style={{
              padding: '1rem',
              borderRadius: '0.85rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '2rem',
              textAlign: 'left',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.3rem' }}>
                <GraduationCap size={16} color="var(--primary)" />
                <span>Want to publish courses on ReactJav?</span>
              </div>
              <span>Instructors can design interactive curricula, create CBT quizzes, host live pairing rooms, and track cohort completion metrics.</span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <Link href="/dashboard" className="btn btn-primary">
                <span>Return to Student Dashboard</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  // ==========================================
  // LEVEL 3: ADMINISTRATOR LEVEL
  // ==========================================
  if (level === 'admin') {
    const hasAdminAccess = currentUser.role === 'admin' || currentUser.role === 'super_admin';

    if (!hasAdminAccess) {
      return (
        <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <div style={{
              width: '4.5rem',
              height: '4.5rem',
              borderRadius: '1.25rem',
              background: 'color-mix(in srgb, var(--warning) 12%, transparent)',
              border: '1px solid color-mix(in srgb, var(--warning) 30%, transparent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}>
              <ShieldAlert size={36} color="var(--accent-amber)" />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--warning) 10%, transparent)',
              border: '1px solid color-mix(in srgb, var(--warning) 25%, transparent)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--warning)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              <Shield size={13} />
              <span>Administrative Clearance Level 4</span>
            </div>

            <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Registrar Clearance Desk Restricted
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 1.5rem' }}>
              You are currently authenticated as <strong>{currentUser.full_name || currentUser.email}</strong> ({currentUser.role}).
              The Registrar Clearance Desk manages tuition audits, access grants, and system policies, requiring Administrative clearance.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <Link href="/dashboard" className="btn btn-primary">
                <span>Return to Dashboard</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  // ==========================================
  // LEVEL 3.5: SUPER ADMINISTRATOR LEVEL
  // ==========================================
  if (level === 'super_admin') {
    const hasSuperAdminAccess = currentUser.role === 'super_admin';

    if (!hasSuperAdminAccess) {
      return (
        <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '680px' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <div style={{
              width: '4.5rem',
              height: '4.5rem',
              borderRadius: '1.25rem',
              background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 20%, transparent), color-mix(in srgb, var(--primary) 20%, transparent))',
              border: '1px solid color-mix(in srgb, var(--primary) 40%, transparent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}>
              <ShieldAlert size={36} color="var(--primary)" />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
              border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--primary)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              <Sparkles size={13} />
              <span>Super Administrator Clearance Level 5</span>
            </div>

            <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Root Executive Console Restricted
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 1.5rem' }}>
              You are currently authenticated as <strong>{currentUser.full_name || currentUser.email}</strong> ({currentUser.role}).
              Platform Governance, Staff Role Promotions, and System Overrides strictly require <strong>Super Administrator</strong> authority.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <Link href="/dashboard" className="btn btn-primary">
                <span>Return to Dashboard</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  // ==========================================
  // LEVEL 4: INTRANET & FELLOWSHIP CLEARANCE
  // ==========================================
  if (level === 'intranet') {
    const clearance = LocalDataService.checkIntranetAccess(currentUser);

    if (!clearance.hasAccess) {
      return (
        <div className="container" style={{ padding: '4rem 1.5rem 6rem', maxWidth: '720px' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <div style={{
              width: '4.5rem',
              height: '4.5rem',
              borderRadius: '1.25rem',
              background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
              border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}>
              <Lock size={36} color="var(--primary)" />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              background: clearance.status === 'pending_approval' ? 'color-mix(in srgb, var(--warning) 12%, transparent)' : 'color-mix(in srgb, var(--primary) 10%, transparent)',
              border: clearance.status === 'pending_approval' ? '1px solid color-mix(in srgb, var(--warning) 30%, transparent)' : '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: clearance.status === 'pending_approval' ? 'var(--warning)' : 'var(--primary)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              <ShieldCheck size={13} />
              <span>{clearance.status === 'pending_approval' ? 'Clearance Pending Approval' : 'Intranet Fellowship Required'}</span>
            </div>

            <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Campus Intranet Clearance Required
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 2rem' }}>
              {clearance.reason || 'This portal is restricted to active tuition subscribers and Direct Tutoring Fellows.'}
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <Link href="/courses" className="btn btn-primary" style={{ gap: '0.5rem' }}>
                <GraduationCap size={16} />
                <span>Browse courses</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/subscribe" className="btn btn-secondary">
                <span>Course passes</span>
              </Link>
            </div>


          </div>
        </div>
      );
    }
  }

  // All checks passed!
  return <>{children}</>;
}
