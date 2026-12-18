'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import DirectTutoringEnrollmentForm from '@/components/academy/DirectTutoringEnrollmentForm';
import {
  Field,
  ProfileSelect,
  Section,
  Notice,
  describedBy,
  formStyles as s,
} from '@/components/profile/ProfileFormParts';
import {
  CAREER_GOALS,
  COUNTRY_SUGGESTIONS,
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  LEARNING_TRACKS,
} from '@/lib/profileOptions';

type Errors = Partial<Record<'fullName' | 'phone' | 'country' | 'state', string>>;

const FIELD_ORDER: (keyof Errors)[] = ['fullName', 'phone', 'country', 'state'];
const FIELD_IDS: Record<keyof Errors, string> = {
  fullName: 'reg-name',
  phone: 'reg-phone',
  country: 'reg-country',
  state: 'reg-state',
};

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Only pages on this site, never another website
  const rawRedirect = searchParams.get('redirect') || searchParams.get('callbackUrl');
  const redirectUrl = rawRedirect && rawRedirect.startsWith('/') && !rawRedirect.startsWith('//') && !rawRedirect.includes('\\') ? rawRedirect : null;

  const isTutoringInitial = searchParams.get('mode') === 'tutoring' || (redirectUrl?.includes('tutoring') ?? false);
  const [enrollmentType, setEnrollmentType] = useState<'programme' | 'tutoring'>(
    isTutoringInitial ? 'tutoring' : 'programme'
  );

  let initialTutoringTrackId: string | undefined;
  if (redirectUrl) {
    const match = redirectUrl.match(/[?&]tutoringTrackId=([^&]+)/) || redirectUrl.match(/[?&]trackId=([^&]+)/);
    if (match) initialTutoringTrackId = decodeURIComponent(match[1]);
  }

  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [preferredTrack, setPreferredTrack] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [careerGoal, setCareerGoal] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');

  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    if (!user || user.id === 'guest') {
      const authRedirect = redirectUrl
        ? `/auth?mode=signup&redirect=${encodeURIComponent(redirectUrl)}`
        : '/auth?mode=signup&redirect=/onboarding';
      router.push(authRedirect);
      return;
    }
    setCurrentUser(user);
    setFullName(user.full_name || '');
    setPhone(user.phone || '');
    setCountry(user.country || '');
    setState(user.state || '');
    setEducationLevel(user.education_level || '');
    setPreferredTrack(user.preferred_track || '');
    setExperienceLevel(user.experience_level || '');
    setCareerGoal(user.career_goal || '');
    setEmergencyContact(user.emergency_contact || '');
    setIsLoading(false);
  }, [redirectUrl, router]);

  const clearError = (key: keyof Errors) => {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) next.phone = 'Please enter a phone number.';
    else if (digits.length < 7) next.phone = 'This phone number looks too short.';
    if (!country.trim()) next.country = 'Please enter your country.';
    if (!state.trim()) next.state = 'Please enter your state or region.';
    return next;
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const found = validate();
    setErrors(found);
    const firstBad = FIELD_ORDER.find((k) => found[k]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`#${FIELD_IDS[firstBad]}`)?.focus();
      return;
    }
    if (!currentUser) return;

    setIsSubmitting(true);
    try {
      const res = LocalDataService.updateRegistrationDetails(currentUser.id, {
        full_name: fullName.trim(),
        phone: phone.trim(),
        country: country.trim(),
        state: state.trim(),
        education_level: educationLevel,
        preferred_track: preferredTrack,
        experience_level: experienceLevel,
        career_goal: careerGoal,
        emergency_contact: emergencyContact.trim(),
      });

      if (res.success) {
        setSuccess(true);
        setTimeout(() => router.push(redirectUrl || '/courses'), 900);
      } else {
        setErrorMessage('We could not save your details. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'We could not save your details. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <RefreshCw className="animate-spin" size={28} style={{ margin: '0 auto', color: 'var(--primary)' }} aria-hidden="true" />
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Loading…</p>
      </div>
    );
  }

  const isTutoring = enrollmentType === 'tutoring';

  return (
    <div className={s.page}>
      <header className={s.pageHeader}>
        <span className={s.eyebrow}>{isTutoring ? 'Register for 1-on-1 tutoring' : 'Step 1 of 2: your details'}</span>
        <h1 className={s.title}>
          {isTutoring ? 'Ask for 1-on-1 tutoring' : `Welcome${fullName.trim() ? `, ${fullName.trim().split(' ')[0]}` : ''}! Tell us about yourself`}
        </h1>
        <p className={s.lead}>
          {isTutoring
            ? 'Fill in the form and we will contact you to agree lesson times. Children under 18 need a parent or guardian to fill it in.'
            : 'This takes about a minute. Next, you choose a course.'}
        </p>
      </header>

      <div className={s.switch} role="group" aria-label="What are you registering for?">
        <button
          type="button"
          className={s.switchButton}
          aria-pressed={!isTutoring}
          onClick={() => setEnrollmentType('programme')}
        >
          Online courses
        </button>
        <button
          type="button"
          className={s.switchButton}
          aria-pressed={isTutoring}
          onClick={() => setEnrollmentType('tutoring')}
        >
          1-on-1 tutoring
        </button>
      </div>

      {isTutoring ? (
        <div className={s.card}>
          <DirectTutoringEnrollmentForm initialTrackId={initialTutoringTrackId} />
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className={s.card}>
          {errorMessage && <Notice kind="error">{errorMessage}</Notice>}
          {success && <Notice kind="success">Saved. Taking you to the courses…</Notice>}

          <Section title="About you" text="We use these to contact you about your courses.">
            <div className={s.grid}>
              <Field id="reg-name" label="Full name" required error={errors.fullName} hint="Shown on your certificates." full>
                <input
                  id="reg-name"
                  type="text"
                  className="form-input"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => { setFullName(e.target.value); clearError('fullName'); }}
                  placeholder="e.g. Ada Okafor"
                  {...describedBy('reg-name', errors.fullName, 'Shown on your certificates.')}
                />
              </Field>

              <Field id="reg-phone" label="Phone (WhatsApp if you have it)" required error={errors.phone} full>
                <input
                  id="reg-phone"
                  type="tel"
                  className="form-input"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); clearError('phone'); }}
                  placeholder="e.g. +234 803 123 4567"
                  {...describedBy('reg-phone', errors.phone)}
                />
              </Field>

              <Field id="reg-country" label="Country" required error={errors.country}>
                <input
                  id="reg-country"
                  type="text"
                  className="form-input"
                  autoComplete="country-name"
                  list="reg-country-list"
                  value={country}
                  onChange={(e) => { setCountry(e.target.value); clearError('country'); }}
                  placeholder="e.g. Nigeria"
                  {...describedBy('reg-country', errors.country)}
                />
                <datalist id="reg-country-list">
                  {COUNTRY_SUGGESTIONS.map((c) => <option key={c} value={c} />)}
                </datalist>
              </Field>

              <Field id="reg-state" label="State or region" required error={errors.state}>
                <input
                  id="reg-state"
                  type="text"
                  className="form-input"
                  autoComplete="address-level1"
                  value={state}
                  onChange={(e) => { setState(e.target.value); clearError('state'); }}
                  placeholder="e.g. Lagos"
                  {...describedBy('reg-state', errors.state)}
                />
              </Field>
            </div>
          </Section>

          <Section title="Your learning" text="Optional. It helps us suggest the right courses.">
            <div className={s.grid}>
              <Field id="reg-track" label="What do you want to learn?" optional>
                <ProfileSelect id="reg-track" value={preferredTrack} onChange={setPreferredTrack} options={LEARNING_TRACKS} />
              </Field>
              <Field id="reg-experience" label="Coding experience" optional>
                <ProfileSelect id="reg-experience" value={experienceLevel} onChange={setExperienceLevel} options={EXPERIENCE_LEVELS} />
              </Field>
              <Field id="reg-goal" label="Main goal" optional>
                <ProfileSelect id="reg-goal" value={careerGoal} onChange={setCareerGoal} options={CAREER_GOALS} />
              </Field>
              <Field id="reg-education" label="Education" optional>
                <ProfileSelect id="reg-education" value={educationLevel} onChange={setEducationLevel} options={EDUCATION_LEVELS} />
              </Field>
              <Field id="reg-emergency" label="Emergency contact" optional hint="A name and phone number." full>
                <input
                  id="reg-emergency"
                  type="text"
                  className="form-input"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  placeholder="e.g. Jane Okafor, +234 802 000 0000"
                  {...describedBy('reg-emergency', null, 'A name and phone number.')}
                />
              </Field>
            </div>
          </Section>

          <div className={s.actions}>
            <span className={s.actionsNote}>You can change these later on your profile.</span>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting || success} style={{ gap: '0.5rem' }}>
              {isSubmitting || success ? (
                <>
                  <RefreshCw className="animate-spin" size={16} aria-hidden="true" />
                  <span>Saving…</span>
                </>
              ) : (
                <>
                  <span>Save and choose a course</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function StudentOnboardingPage() {
  return (
    <Suspense fallback={
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <RefreshCw className="animate-spin" size={28} style={{ margin: '0 auto', color: 'var(--primary)' }} aria-hidden="true" />
      </div>
    }>
      <OnboardingContent />
    </Suspense>
  );
}
