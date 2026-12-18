'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, ArrowRight, LogOut, ExternalLink, RefreshCw } from 'lucide-react';
import { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
/** Sign-out code (and the auth SDKs it uses) loads only when someone signs out. */
const signOutUser = async () => (await import('@/lib/firebase/auth')).signOutFirebase();
import { setCookie } from '@/lib/cookies';
import { needsPrivacyAcceptance } from '@/lib/privacyPolicy';

/** The short version of the Privacy Policy, as on the /privacy page. */
const POLICY_POINTS = [
  'We collect what we need to run your account, your courses, your certificates and any tutoring.',
  'We never sell your information, and we don’t use it for advertising.',
  'A few service providers store or process it for us, such as for sign-in and hosting.',
  'You can ask to see, correct or delete your information at any time.',
];

export default function PrivacyPolicyPopup() {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkUserStatus = () => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);

    // Ask signed-in users who have not accepted the current policy yet,
    // including those who accepted an older version.
    if (user && user.id !== 'guest' && needsPrivacyAcceptance(user)) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    checkUserStatus();

    const handleStorage = () => checkUserStatus();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleAccept = async () => {
    if (!hasAgreed || !currentUser) return;
    setIsSubmitting(true);

    try {
      // Persist acceptance in profile & database
      LocalDataService.acceptPrivacyPolicy(currentUser.id);
      setCookie('reactjav_privacy_accepted', 'true', 365);
      
      // Update local state
      const updatedUser = LocalDataService.getCurrentUser();
      setCurrentUser(updatedUser);
      setIsOpen(false);
      window.dispatchEvent(new Event('storage'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeclineSignOut = async () => {
    await signOutUser();
    setIsOpen(false);
    setCurrentUser(null);
    window.location.href = '/auth?mode=signin';
  };

  if (!isOpen || !currentUser) return null;

  return (
    <div className="modal-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'var(--bg-surface)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        animation: 'fadeIn 0.25s ease',
      }}
    >
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid color-mix(in srgb, var(--primary) 35%, transparent)',
          borderRadius: '1.5rem',
          maxWidth: '560px',
          width: '100%',
          padding: 'clamp(1.75rem, 4vw, 2.5rem)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 50px color-mix(in srgb, var(--primary) 20%, transparent)',
          position: 'relative',
        }}
      >
        {/* Header Badge & Icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '1rem',
              background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 25%, transparent), color-mix(in srgb, var(--primary) 25%, transparent))',
              border: '1px solid color-mix(in srgb, var(--primary) 35%, transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <ShieldCheck size={26} color="var(--primary)" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Our Privacy Policy
            </h2>
          </div>
        </div>

        {/* Description */}
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          Hello <strong style={{ color: 'var(--text-primary)' }}>{currentUser.full_name || currentUser.email}</strong>. Before you
          continue, please read how ReactJav looks after your information. In short:
        </p>

        {/* The short version */}
        <ul
          style={{
            listStyle: 'none',
            background: 'color-mix(in srgb, var(--primary) 6%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
            borderRadius: '0.85rem',
            padding: '1rem',
            margin: '0 0 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
          }}
        >
          {POLICY_POINTS.map((point) => (
            <li key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <CheckCircle2 size={16} color="var(--success)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Review Link */}
        <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--primary)',
              fontSize: '0.86rem',
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            <span>Read the full Privacy Policy</span>
            <ExternalLink size={14} />
          </Link>
        </div>

        {/* Consent Checkbox */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '0.75rem',
            padding: '0.85rem 1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
          }}
        >
          <input
            type="checkbox"
            id="privacyPopupConsentCheckbox"
            checked={hasAgreed}
            onChange={(e) => setHasAgreed(e.target.checked)}
            style={{
              width: '18px',
              height: '18px',
              accentColor: 'var(--primary)',
              marginTop: '2px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          />
          <label
            htmlFor="privacyPopupConsentCheckbox"
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.45,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            I have read and accept the <strong style={{ color: 'var(--text-primary)' }}>ReactJav Privacy Policy</strong>.
          </label>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={handleDeclineSignOut}
            className="btn btn-secondary btn-sm"
            style={{ color: 'var(--danger)', gap: '0.4rem' }}
          >
            <LogOut size={14} />
            <span>No thanks, sign me out</span>
          </button>

          <button
            onClick={handleAccept}
            disabled={!hasAgreed || isSubmitting}
            className="btn btn-primary"
            style={{
              gap: '0.5rem',
              opacity: !hasAgreed ? 0.6 : 1,
              cursor: !hasAgreed ? 'not-allowed' : 'pointer',
            }}
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="animate-spin" size={16} />
                <span>Saving…</span>
              </>
            ) : (
              <>
                <span>Accept and continue</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
