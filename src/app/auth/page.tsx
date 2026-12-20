'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Check, ArrowRight, LogOut, RefreshCw, User, KeyRound, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { LocalDataService } from '@/lib/supabase/client';
import { Profile, Course } from '@/types';
import { hasAcceptedCookies, acceptCookies } from '@/lib/cookies';
import { Field, Notice, formStyles as s } from '@/components/profile/ProfileFormParts';
import { needsPrivacyAcceptance } from '@/lib/privacyPolicy';
import { emailProblem, passwordProblem, PASSWORD_RULES, PASSWORD_RULES_TEXT } from '@/lib/accountRules';

/*
 * The Firebase and Supabase SDKs load when this page opens (or on first use),
 * not with the page's code, so pre-fetching /auth from other pages stays light.
 */
const loadFirebaseAuth = () => import('@/lib/firebase/auth');
const signOutUser = async () => (await import('@/lib/firebase/auth')).signOutFirebase();

/** Ticks off each password rule as the person types. */
function PasswordChecklist({ id, password }: { id: string; password: string }) {
  return (
    <ul id={id} aria-label="Password rules" style={{ listStyle: 'none', margin: '0.5rem 0 0', padding: 0, display: 'grid', gap: '0.2rem' }}>
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password);
        return (
          <li
            key={rule.id}
            data-met={met}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: met ? 'var(--success)' : 'var(--text-secondary)' }}
          >
            <span aria-hidden="true" style={{ width: '1rem', textAlign: 'center', fontWeight: 700 }}>{met ? '✓' : '•'}</span>
            <span>{rule.label}</span>
            <span className="sr-only">{met ? '(done)' : '(not yet)'}</span>
          </li>
        );
      })}
    </ul>
  );
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modeParam = searchParams.get('mode') || searchParams.get('tab');
  const oobCodeParam = searchParams.get('oobCode');
  const redirectUrl = searchParams.get('redirect') || searchParams.get('callbackUrl');
  const courseIdParam = searchParams.get('courseId') || searchParams.get('course');

  // Extract selected course if user came from a course card / enroll action
  let targetCourseId = courseIdParam;
  if (!targetCourseId && redirectUrl) {
    const match = redirectUrl.match(/[?&]courseId=([^&]+)/);
    if (match) {
      targetCourseId = decodeURIComponent(match[1]);
    }
  }
  // Course being enrolled in (from the catalog; cached copy first, then fresh)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  useEffect(() => {
    if (!targetCourseId) return;
    const pick = (courses: Course[]) => setSelectedCourse(courses.find((c) => c.id === targetCourseId) || null);
    pick(LocalDataService.getCourses());
    LocalDataService.loadCourseCatalog().then(pick);
  }, [targetCourseId]);
  const isEnrolling = !!selectedCourse || !!courseIdParam || (redirectUrl?.includes('subscribe') ?? false);

  const [activeTab, setActiveTab] = useState<'signin' | 'signup' | 'forgot' | 'reset'>(
    oobCodeParam || modeParam === 'resetPassword' || modeParam === 'reset'
      ? 'reset'
      : modeParam === 'signup' || (isEnrolling && modeParam !== 'signin')
        ? 'signup' 
        : modeParam === 'forgot'
          ? 'forgot'
          : 'signin'
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [requiresRecentLogin, setRequiresRecentLogin] = useState(false);
  const [verifiedResetEmail, setVerifiedResetEmail] = useState<string | null>(null);
  const [isSendingResetEmail, setIsSendingResetEmail] = useState(false);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedCookiesOnLogin, setAcceptedCookiesOnLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // The address waiting to be confirmed, while the "Confirm your email" step shows
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);
  const [confirmNotice, setConfirmNotice] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  // Hide the small confirmation message after a few seconds
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const loadCurrentUser = () => {
    setCurrentUser(LocalDataService.getCurrentUser());
  };

  useEffect(() => {
    loadCurrentUser();
    setAcceptedCookiesOnLogin(hasAcceptedCookies());

    const handleStorage = () => loadCurrentUser();
    window.addEventListener('storage', handleStorage);

    // If an action code is in the URL from a Firebase password reset email
    if (oobCodeParam) {
      setActiveTab('reset');
      loadFirebaseAuth().then((fb) => fb.verifyPasswordResetCodeFirebase(oobCodeParam)).then((res) => {
        if (res.success && res.email) {
          setVerifiedResetEmail(res.email);
        } else if (res.error) {
          setErrorMessage(res.error);
        }
      });
    }

    // Detect recovery token from hash or query param
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.includes('type=recovery') || modeParam === 'reset' || modeParam === 'resetPassword') {
        setActiveTab('reset');
      } else if (modeParam === 'signup' || (isEnrolling && modeParam !== 'signin')) {
        setActiveTab('signup');
      }
    }

    // Start Firebase now so signing in doesn't wait for it
    let unsubscribeFb: (() => void) | undefined;
    let cancelled = false;
    loadFirebaseAuth().then(async (fb) => {
      if (cancelled) return;
      unsubscribeFb = fb.onFirebaseAuthStateChange((fbUser) => {
        if (fbUser) loadCurrentUser();
      });

      if (modeParam === 'verified') {
        // Back from the link in the confirmation email
        setActiveTab('signin');
        const res = await fb.completeVerifiedSignIn();
        if (cancelled) return;
        if (res.success && res.user) {
          setConfirmEmail(null);
          goAfterSignIn(res.user, 'Your email is confirmed. Welcome!');
        } else if (res.needsVerification) {
          setConfirmEmail(res.email || null);
          setConfirmNotice(null);
          setErrorMessage(res.error || null);
        } else if (res.noSession) {
          setToastMessage('Your email is confirmed. Please sign in.');
        } else if (res.error) {
          setErrorMessage(res.error);
        }
      } else if (modeParam === 'verify') {
        // Sent here because the email of the account signed in on this browser isn't confirmed
        const unconfirmed = await fb.getUnconfirmedEmail();
        if (cancelled) return;
        if (unconfirmed) {
          setActiveTab('signin');
          setConfirmEmail(unconfirmed);
          setConfirmNotice('Please confirm your email address to carry on. If you cannot find our email, press "Send the link again".');
        }
      }
    });

    return () => {
      cancelled = true;
      window.removeEventListener('storage', handleStorage);
      unsubscribeFb?.();
    };
  }, [modeParam, isEnrolling]);

  const handleSignOut = async () => {
    await signOutUser();
    setCurrentUser(null);
    setToastMessage('You are signed out.');
  };

  // Sign in / Sign up submit
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    if (!email.trim() || !password) {
      setErrorMessage('Please enter your email and password.');
      setIsSubmitting(false);
      return;
    }

    try {
      const cleanEmail = email.trim().toLowerCase();

      if (activeTab === 'signup') {
        if (!fullName.trim()) {
          setErrorMessage('Please enter your full name.');
          setIsSubmitting(false);
          return;
        }

        const badEmail = emailProblem(cleanEmail);
        if (badEmail) {
          setErrorMessage(badEmail);
          setIsSubmitting(false);
          return;
        }

        const weakPassword = passwordProblem(password);
        if (weakPassword) {
          setErrorMessage(weakPassword);
          setIsSubmitting(false);
          return;
        }

        if (!acceptedPrivacy || !acceptedTerms) {
          setErrorMessage('Please tick both boxes to agree to the Terms of Service and the Privacy Policy.');
          setIsSubmitting(false);
          return;
        }

        const res = await (await loadFirebaseAuth()).signUpWithFirebase(cleanEmail, password, fullName.trim(), acceptedPrivacy, acceptedTerms);
        if (!res.success) {
          setErrorMessage(res.error || 'We could not create your account. Please try again.');
          setIsSubmitting(false);
          return;
        }

        if (res.needsVerification) {
          setConfirmEmail(res.email || cleanEmail);
          setConfirmNotice(res.message || null);
          setPassword('');
          setIsSubmitting(false);
          return;
        }

        setToastMessage('Your account is ready.');
        loadCurrentUser();

        setTimeout(() => {
          // If destination is specifically tutoring enrollment or checkout, proceed directly there
          if (redirectUrl && (redirectUrl.includes('/tutoring') || redirectUrl.includes('enroll'))) {
            router.push(redirectUrl);
          } else if (redirectUrl) {
            router.push(`/onboarding?redirect=${encodeURIComponent(redirectUrl)}`);
          } else {
            router.push('/onboarding');
          }
        }, 800);
      } else {
        if (!acceptedCookiesOnLogin) {
          setErrorMessage('Please tick the box to allow the cookies that keep you signed in.');
          setIsSubmitting(false);
          return;
        }

        acceptCookies(true);

        const res = await (await loadFirebaseAuth()).signInWithFirebase(cleanEmail, password);
        if (res.needsVerification) {
          setConfirmEmail(res.email || cleanEmail);
          setConfirmNotice(res.message || null);
          setPassword('');
          setIsSubmitting(false);
          return;
        }
        if (!res.success) {
          setErrorMessage(res.error || 'The email or password is not right. Please try again.');
          setIsSubmitting(false);
          return;
        }

        goAfterSignIn(res.user || null, 'You are signed in.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An unexpected error occurred';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Forgot password submit
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      
      // 1. Dispatch reset email via Firebase Auth client
      const res = await (await loadFirebaseAuth()).sendPasswordResetFirebase(cleanEmail);

      if (!res.success) {
        setErrorMessage(res.error || 'We could not send the reset email. Please try again.');
        setIsSubmitting(false);
        return;
      }
      setResetSuccess(true);
      setToastMessage('Reset link sent.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Password reset failed';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Set new password submit
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const weakNewPassword = passwordProblem(newPassword);
    if (weakNewPassword) {
      setErrorMessage(weakNewPassword);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('The two passwords are not the same. Please type them again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const effectiveCode = oobCodeParam;
      const res = await (await loadFirebaseAuth()).updatePasswordFirebase(newPassword, currentPassword || undefined, effectiveCode || undefined);
      if (res.success) {
        setToastMessage('Your password is changed.');
        setResetSuccess(true);
        setRequiresRecentLogin(false);
        setTimeout(() => {
          setActiveTab('signin');
          setResetSuccess(false);
          setNewPassword('');
          setConfirmPassword('');
          setCurrentPassword('');
        }, 1800);
      } else {
        if (res.error === 'auth/requires-recent-login' || (res.error && res.error.includes('requires-recent-login'))) {
          setRequiresRecentLogin(true);
          setErrorMessage('For your safety, please enter your current password to confirm it is you. If you do not know it, we can email you a reset link instead.');
        } else {
          setErrorMessage(res.error || 'We could not change your password. Please try again.');
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Password update failed';
      if (msg.includes('requires-recent-login')) {
        setRequiresRecentLogin(true);
        setErrorMessage('For your safety, please enter your current password to confirm it is you. If you do not know it, we can email you a reset link instead.');
      } else {
        setErrorMessage(msg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendEmailResetInstead = async () => {
    const targetEmail = (email || verifiedResetEmail || currentUser?.email || '').trim().toLowerCase();
    if (!targetEmail) {
      setActiveTab('forgot');
      setErrorMessage('Please enter your email address and we will send you a reset link.');
      return;
    }
    setIsSendingResetEmail(true);
    try {
      const res = await (await loadFirebaseAuth()).sendPasswordResetFirebase(targetEmail);
      if (res.success) {
        setToastMessage('Reset link sent. Check your email.');
        setActiveTab('forgot');
        setResetSuccess(true);
      } else {
        setErrorMessage(res.error || 'We could not send the reset email. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'We could not send the reset email. Please try again.');
    } finally {
      setIsSendingResetEmail(false);
    }
  };

  const handleGoogleSignIn = () => handleProviderSignIn('google');
  const handleGithubSignIn = () => handleProviderSignIn('github');

  const handleProviderSignIn = async (provider: 'google' | 'github') => {
    const providerName = provider === 'github' ? 'GitHub' : 'Google';
    setErrorMessage(null);
    setIsSubmitting(true);

    if (activeTab === 'signin' && !acceptedCookiesOnLogin) {
      setErrorMessage('Please tick the box to allow the cookies that keep you signed in.');
      setIsSubmitting(false);
      return;
    }

    if (activeTab === 'signup' && (!acceptedPrivacy || !acceptedTerms)) {
      setErrorMessage('Please tick both boxes to agree to the Terms of Service and the Privacy Policy first.');
      setIsSubmitting(false);
      return;
    }

    acceptCookies(true);

    try {
      const fb = await loadFirebaseAuth();
      const res = provider === 'github'
        ? await fb.signInWithGithubFirebase(acceptedPrivacy || true, acceptedTerms || true)
        : await fb.signInWithGoogleFirebase(acceptedPrivacy || true, acceptedTerms || true);
      if (res.needsVerification) {
        // GitHub address not confirmed yet: same step as an email sign-up
        setConfirmEmail(res.email || null);
        setConfirmNotice(res.message || null);
        setIsSubmitting(false);
        return;
      }
      if (!res.success) {
        setErrorMessage(res.error || `${providerName} sign-in did not work. Please try again.`);
        setIsSubmitting(false);
        return;
      }

      setToastMessage('You are signed in.');
      loadCurrentUser();

      if (res.user && needsPrivacyAcceptance(res.user)) {
        setIsSubmitting(false);
        return;
      }

      setTimeout(() => {
        if (redirectUrl) {
          router.push(redirectUrl);
        } else {
          router.push('/courses');
        }
      }, 800);
    } catch (err: any) {
      setErrorMessage(err?.message || `${providerName} sign-in did not work. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  /** Takes a signed-in person on to where they were going. */
  function goAfterSignIn(user: Profile | null, toast: string) {
    setToastMessage(toast);
    loadCurrentUser();

    // If existing user has not accepted the Privacy Policy, let the PrivacyPolicyPopup appear immediately
    if (user && needsPrivacyAcceptance(user)) return;

    setTimeout(() => {
      if (user?.role === 'instructor') {
        router.push(redirectUrl || '/instructor');
      } else if (user?.role === 'admin' || user?.role === 'super_admin') {
        router.push(redirectUrl || '/admin/access');
      } else {
        // If destination is specifically tutoring enrollment or checkout, proceed directly there
        if (redirectUrl && (redirectUrl.includes('/tutoring') || redirectUrl.includes('enroll') || redirectUrl.includes('subscribe'))) {
          router.push(redirectUrl);
        } else if (!user?.registration_completed) {
          if (redirectUrl) {
            router.push(`/onboarding?redirect=${encodeURIComponent(redirectUrl)}`);
          } else {
            router.push('/onboarding');
          }
        } else if (redirectUrl) {
          router.push(redirectUrl);
        } else {
          router.push('/courses');
        }
      }
    }, 800);
  }

  // "I've clicked the link": check with Firebase, then sign in
  const handleConfirmContinue = async () => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      const res = await (await loadFirebaseAuth()).completeVerifiedSignIn();
      if (res.success && res.user) {
        setConfirmEmail(null);
        setConfirmNotice(null);
        goAfterSignIn(res.user, 'Your email is confirmed. Welcome!');
      } else if (res.noSession) {
        setConfirmEmail(null);
        setConfirmNotice(null);
        setErrorMessage('Please sign in again to continue.');
      } else {
        setErrorMessage(res.error || 'Your email is not confirmed yet.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendConfirmation = async () => {
    setErrorMessage(null);
    setIsResending(true);
    try {
      const res = await (await loadFirebaseAuth()).resendConfirmationEmail();
      if (res.success) {
        setConfirmNotice(res.message || 'A new link is on its way.');
        setToastMessage('Link sent.');
      } else {
        setErrorMessage(res.error || 'We could not send the email. Please try again.');
      }
    } finally {
      setIsResending(false);
    }
  };

  const handleConfirmUseAnother = async () => {
    await signOutUser();
    setCurrentUser(null);
    setConfirmEmail(null);
    setConfirmNotice(null);
    setErrorMessage(null);
    setActiveTab('signin');
  };

  const goTo = (tab: 'signin' | 'signup' | 'forgot' | 'reset') => {
    setActiveTab(tab);
    setErrorMessage(null);
    setResetSuccess(false);
  };

  const homeFor = (u: Profile) =>
    u.role === 'instructor' ? '/instructor' : (u.role === 'admin' || u.role === 'super_admin') ? '/admin/access' : '/dashboard';

  const confirming = !!confirmEmail;
  const isAuthTab = (activeTab === 'signin' || activeTab === 'signup') && !confirming;
  const showSession = !!currentUser && isAuthTab;

  const heading = confirming
    ? { title: 'Confirm your email', lead: 'One quick step, so we know this email address is really yours.' }
    : showSession
    ? { title: "You're signed in", lead: 'Carry on where you left off, or sign out.' }
    : activeTab === 'signup'
      ? { title: 'Create your account', lead: 'It takes a minute. Next, you tell us a little about yourself.' }
      : activeTab === 'forgot'
        ? { title: 'Reset your password', lead: "Enter your email and we'll send you a link to choose a new password." }
        : activeTab === 'reset'
          ? { title: 'Choose a new password', lead: PASSWORD_RULES_TEXT }
          : { title: 'Welcome back', lead: 'Sign in to carry on with your courses.' };

  const submitLabel = isEnrolling
    ? activeTab === 'signup' ? 'Create account and continue' : 'Sign in and continue'
    : activeTab === 'signup' ? 'Create account' : 'Sign in';

  const passwordToggle = (
    <button
      type="button"
      className={s.showPassword}
      onClick={() => setShowPassword((v) => !v)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      aria-pressed={showPassword}
    >
      {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
    </button>
  );

  return (
    <div className={s.authPage}>
      <header className={s.authHeader}>
        <h1 className={s.title}>{heading.title}</h1>
        <p className={s.lead}>{heading.lead}</p>
      </header>

      {/* The course the student was about to start */}
      {isEnrolling && !currentUser && isAuthTab && (
        <div className={s.courseBanner}>
          {selectedCourse?.thumbnail_url && <img src={selectedCourse.thumbnail_url} alt="" />}
          <div style={{ minWidth: 0 }}>
            <span className={s.hint} style={{ display: 'block' }}>
              {activeTab === 'signup' ? 'Create an account to continue with' : 'Sign in to continue with'}
            </span>
            <strong style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
              {selectedCourse?.title || (redirectUrl?.includes('subscribe') ? 'your course pass' : 'your course')}
            </strong>
          </div>
        </div>
      )}

      {isAuthTab && !showSession && (
        <div className={s.switch} role="group" aria-label="Sign in or create an account">
          <button type="button" className={s.switchButton} aria-pressed={activeTab === 'signin'} onClick={() => goTo('signin')}>
            Sign in
          </button>
          <button type="button" className={s.switchButton} aria-pressed={activeTab === 'signup'} onClick={() => goTo('signup')}>
            Create account
          </button>
        </div>
      )}

      {errorMessage && <Notice kind="error">{errorMessage}</Notice>}

      <div className={s.card}>
        {/* ---------- Confirm the email address ---------- */}
        {confirming && (
          <div className={s.stack} data-testid="confirm-email">
            <p style={{ margin: 0 }}>
              We sent a confirmation link to <strong style={{ color: 'var(--text-primary)' }}>{confirmEmail}</strong>.
              Open the email and click the link, then come back here and press <strong>Continue</strong>.
            </p>
            {confirmNotice && <Notice kind="success">{confirmNotice}</Notice>}
            <div>
              <p className={s.hint} style={{ margin: '0 0 0.35rem', fontWeight: 600 }}>Can&apos;t see the email?</p>
              <ul className={s.tipList}>
                <li>Wait a minute, then check your spam or junk folder.</li>
                <li>Make sure the address above is spelled right. If not, use a different email.</li>
              </ul>
            </div>
            <button type="button" onClick={handleConfirmContinue} className="btn btn-primary" style={{ justifyContent: 'center', gap: '0.45rem' }} disabled={isSubmitting}>
              <span>{isSubmitting ? 'Checking…' : "I've confirmed — Continue"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={handleResendConfirmation} className="btn btn-secondary" style={{ justifyContent: 'center', gap: '0.4rem' }} disabled={isResending}>
              <RefreshCw size={14} aria-hidden="true" />
              <span>{isResending ? 'Sending…' : 'Send the link again'}</span>
            </button>
            <div className={s.cardFooter}>
              <button type="button" className={s.linkButton} onClick={handleConfirmUseAnother} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Use a different email</span>
              </button>
            </div>
          </div>
        )}

        {/* ---------- Already signed in ---------- */}
        {showSession && currentUser && (
          <div>
            <div className={s.sessionCard}>
              <img
                src={currentUser.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser.full_name || currentUser.email)}`}
                alt=""
                className={s.sessionAvatar}
              />
              <div className={s.sessionText}>
                <span className={s.sessionName}>{currentUser.full_name || 'Your account'}</span>
                <span className={s.sessionEmail}>{currentUser.email}</span>
              </div>
            </div>
            <div className={s.stack} style={{ gap: '0.6rem' }}>
              <Link href={redirectUrl || homeFor(currentUser)} className="btn btn-primary" style={{ justifyContent: 'center', gap: '0.45rem' }}>
                <span>{redirectUrl ? 'Continue' : 'Go to my dashboard'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <div className={s.sessionButtons}>
                <Link href="/profile" className="btn btn-secondary btn-sm" style={{ justifyContent: 'center', gap: '0.4rem' }}>
                  <User size={14} aria-hidden="true" />
                  <span>Edit profile</span>
                </Link>
                <button type="button" onClick={() => goTo('reset')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'center', gap: '0.4rem' }}>
                  <KeyRound size={14} aria-hidden="true" />
                  <span>Change password</span>
                </button>
                <button type="button" onClick={handleSignOut} className="btn btn-secondary btn-sm" style={{ justifyContent: 'center', gap: '0.4rem', color: 'var(--danger)' }}>
                  <LogOut size={14} aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- Forgot password ---------- */}
        {activeTab === 'forgot' && (
          <div>
            {resetSuccess ? (
              <div className={s.stack}>
                <Notice kind="success">
                  If there is an account for <strong>{email || 'that email'}</strong>, a reset link is on its way.
                </Notice>
                <div>
                  <p className={s.hint} style={{ margin: '0 0 0.35rem', fontWeight: 600 }}>Can&apos;t see the email?</p>
                  <ul className={s.tipList}>
                    <li>Wait a minute, then check your spam or junk folder.</li>
                    <li>Make sure you typed the email you signed up with.</li>
                  </ul>
                </div>
                <button type="button" onClick={() => setResetSuccess(false)} className="btn btn-secondary" style={{ justifyContent: 'center', gap: '0.4rem' }}>
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Try another email</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className={s.stack} noValidate>
                <Field id="auth-forgot-email" label="Email">
                  <input
                    id="auth-forgot-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                  />
                </Field>
                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
            )}
            <div className={s.cardFooter}>
              <button type="button" className={s.linkButton} onClick={() => goTo('signin')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to sign in</span>
              </button>
            </div>
          </div>
        )}

        {/* ---------- Set a new password ---------- */}
        {activeTab === 'reset' && (
          <div>
            {resetSuccess ? (
              <Notice kind="success">Your password is changed. Taking you to sign in…</Notice>
            ) : (
              <form onSubmit={handleResetSubmit} className={s.stack} noValidate>
                {verifiedResetEmail && (
                  <p className={s.hint} style={{ margin: 0 }}>
                    For <strong style={{ color: 'var(--text-primary)' }}>{verifiedResetEmail}</strong>
                  </p>
                )}

                {(requiresRecentLogin || (!oobCodeParam && !!currentUser)) && (
                  <Field id="auth-current-password" label="Current password">
                    <input
                      id="auth-current-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="form-input"
                    />
                  </Field>
                )}

                <Field id="auth-new-password" label="New password">
                  <div className={s.passwordWrap}>
                    <input
                      id="auth-new-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="form-input"
                      aria-describedby="auth-new-password-rules"
                    />
                    {passwordToggle}
                  </div>
                  <PasswordChecklist id="auth-new-password-rules" password={newPassword} />
                </Field>

                <Field id="auth-confirm-password" label="Type the new password again">
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="form-input"
                  />
                </Field>

                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} disabled={isSubmitting}>
                  {isSubmitting ? 'Saving…' : 'Save new password'}
                </button>

                {requiresRecentLogin && (
                  <button
                    type="button"
                    onClick={handleSendEmailResetInstead}
                    disabled={isSendingResetEmail}
                    className="btn btn-secondary"
                    style={{ justifyContent: 'center' }}
                  >
                    {isSendingResetEmail ? 'Sending…' : 'Email me a reset link instead'}
                  </button>
                )}
              </form>
            )}
            <div className={s.cardFooter}>
              <button type="button" className={s.linkButton} onClick={() => goTo('signin')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <ArrowLeft size={14} aria-hidden="true" />
                <span>{currentUser ? 'Back' : 'Back to sign in'}</span>
              </button>
            </div>
          </div>
        )}

        {/* ---------- Sign in / create account ---------- */}
        {isAuthTab && !showSession && (
          <form onSubmit={handleAuthSubmit} className={s.stack} noValidate>
            {activeTab === 'signup' && (
              <Field id="auth-name" label="Full name" hint="Shown on your certificates.">
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Ada Okafor"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="form-input"
                  aria-describedby="auth-name-hint"
                />
              </Field>
            )}

            <Field id="auth-email" label="Email">
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
              />
            </Field>

            <Field id="auth-password" label="Password">
              <div className={s.passwordWrap}>
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={activeTab === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  {...(activeTab === 'signup' ? { 'aria-describedby': 'auth-password-rules' } : {})}
                />
                {passwordToggle}
              </div>
              {activeTab === 'signup' && <PasswordChecklist id="auth-password-rules" password={password} />}
            </Field>

            {activeTab === 'signin' && (
              <div style={{ marginTop: '-0.5rem', textAlign: 'right' }}>
                <button type="button" className={s.linkButton} onClick={() => goTo('forgot')}>
                  Forgot your password?
                </button>
              </div>
            )}

            {activeTab === 'signin' ? (
              <label className={s.checkRow} htmlFor="cookieConsentSigninCheckbox">
                <input
                  type="checkbox"
                  id="cookieConsentSigninCheckbox"
                  checked={acceptedCookiesOnLogin}
                  onChange={(e) => setAcceptedCookiesOnLogin(e.target.checked)}
                />
                <span>
                  I allow the cookies that keep me signed in and save my progress (
                  <Link href="/cookies" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Cookie Policy</Link>).
                </span>
              </label>
            ) : (
              <div className={s.stack} style={{ gap: '0.75rem' }}>
                <label className={s.checkRow} htmlFor="termsOfServiceCheckbox">
                  <input
                    type="checkbox"
                    id="termsOfServiceCheckbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />
                  <span>
                    I agree to the{' '}
                    <Link href="/terms" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Terms of Service</Link>.
                  </span>
                </label>
                <label className={s.checkRow} htmlFor="privacyPolicyCheckbox">
                  <input
                    type="checkbox"
                    id="privacyPolicyCheckbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  />
                  <span>
                    I have read the{' '}
                    <Link href="/privacy" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Privacy Policy</Link>.
                  </span>
                </label>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', gap: '0.45rem' }} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <RefreshCw className="animate-spin" size={16} aria-hidden="true" />
                  <span>{activeTab === 'signup' ? 'Creating your account…' : 'Signing in…'}</span>
                </>
              ) : (
                <>
                  <span>{submitLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <div className={s.divider}>or</div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSubmitting}
              className="btn btn-secondary"
              style={{ justifyContent: 'center', gap: '0.6rem' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={handleGithubSignIn}
              disabled={isSubmitting}
              className="btn btn-secondary"
              style={{ justifyContent: 'center', gap: '0.6rem' }}
            >
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              <span>Continue with GitHub</span>
            </button>

            <p className={s.hint} style={{ textAlign: 'center', margin: 0 }}>
              {activeTab === 'signin' ? (
                <>New here? <button type="button" className={s.linkButton} onClick={() => goTo('signup')}>Create an account</button></>
              ) : (
                <>Already have an account? <button type="button" className={s.linkButton} onClick={() => goTo('signin')}>Sign in</button></>
              )}
            </p>
          </form>
        )}
      </div>

      {toastMessage && (
        <div className={s.toast} role="status">
          <Check size={18} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <RefreshCw className="animate-spin" size={24} style={{ margin: '0 auto', color: 'var(--primary)' }} />
      </div>
    }>
      <AuthContent />
    </Suspense>
  );
}
