'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import { LocalDataService } from '@/lib/supabase/client';
import { useSiteData } from '@/components/common/SiteDataProvider';

interface DirectTutoringEnrollmentFormProps {
  initialTrackId?: string;
  onSuccessRedirect?: (url: string) => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

const FREQUENCIES = [
  { value: '1 lesson a week', label: '1 lesson a week' },
  { value: '2 lessons a week', label: '2 lessons a week', note: 'Recommended' },
  { value: '3 lessons a week', label: '3 lessons a week' },
];

const TIMES = [
  'Weekday afternoons (3pm – 6pm)',
  'Weekday evenings (6pm – 9pm)',
  'Weekend mornings (9am – 12pm)',
  'Weekend afternoons (1pm – 5pm)',
  'Any time – we’ll agree together',
];

const GOALS = [
  'Learn something new',
  'Help with school work or exams',
  'Prepare for a coding competition',
  'Build a particular project',
  'Get ready for a job in tech',
];

const RELATIONSHIPS = [
  { value: 'Mother', label: 'Mother' },
  { value: 'Father', label: 'Father' },
  { value: 'Legal Guardian', label: 'Legal guardian' },
  { value: 'Other', label: 'Other family member' },
] as const;

type Relationship = (typeof RELATIONSHIPS)[number]['value'];

/** The age group saved with the enrolment, worked out from the learner's age. */
function ageTierFor(age: number): string {
  if (age < 10) return 'Ages 5–9';
  if (age < 14) return 'Ages 10–13';
  if (age < 18) return 'Ages 14–17';
  return 'Ages 18+';
}

const label: React.CSSProperties = { display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' };
const hint: React.CSSProperties = { margin: '0.4rem 0 0', fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5 };
const twoColumns: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' };

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <legend style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', padding: 0, marginBottom: '1rem' }}>
        <span aria-hidden="true" style={{ width: '1.75rem', height: '1.75rem', borderRadius: '50%', background: 'var(--primary-strong)', color: '#ffffff', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          {n}
        </span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export default function DirectTutoringEnrollmentForm({
  initialTrackId,
  onCloseModal,
}: DirectTutoringEnrollmentFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { tracks: siteTracks } = useSiteData();
  const tracks = siteTracks?.length ? siteTracks : ACADEMY_TRACKS;

  const [selectedTrackId, setSelectedTrackId] = useState<string>(initialTrackId || tracks[0].id);
  const [learnerName, setLearnerName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [learnerEmail, setLearnerEmail] = useState('');
  const [learnerPhone, setLearnerPhone] = useState('');
  const [objective, setObjective] = useState(GOALS[0]);
  const [frequency, setFrequency] = useState(FREQUENCIES[1].value);
  const [preferredTime, setPreferredTime] = useState(TIMES[0]);
  const [notes, setNotes] = useState('');

  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentRelationship, setParentRelationship] = useState<Relationship>('Mother');
  const [parentalConsentApproved, setParentalConsentApproved] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  // Where we will contact the family, once the request is sent
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    if (initialTrackId) setSelectedTrackId(initialTrackId);
  }, [initialTrackId]);

  // Fill in the account's contact details. The learner's name is left empty,
  // because a parent may be filling this in for their child.
  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    setIsGuest(!user || user.id === 'guest');
    if (user && user.id !== 'guest') {
      if (user.email) setLearnerEmail((v) => v || user.email);
      if (user.phone) setLearnerPhone((v) => v || user.phone || '');
    }
  }, []);

  const currentTrack = tracks.find((t) => t.id === selectedTrackId) || tracks[0];
  const hasAge = typeof age === 'number' && age > 0;
  const isMinor = hasAge ? (age as number) < 18 : false;
  const ageTier = hasAge ? ageTierFor(age as number) : '';

  const query = searchParams?.toString();
  const backHere = encodeURIComponent(`${pathname || '/tutoring/enroll'}${query ? `?${query}` : ''}`);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (isGuest) {
      setErrorMessage('Please sign in or create a free account first, so we can link the request to you.');
      return;
    }

    if (!learnerName.trim()) {
      setErrorMessage('Please enter the learner’s full name.');
      return;
    }
    if (age === '' || age < 4 || age > 90) {
      setErrorMessage('Please enter the learner’s age (between 4 and 90).');
      return;
    }
    if (isMinor) {
      if (!parentName.trim()) {
        setErrorMessage('Please enter the parent or guardian’s name.');
        return;
      }
      if (!parentPhone.trim() && !parentEmail.trim()) {
        setErrorMessage('Please enter a phone number or email address for the parent or guardian.');
        return;
      }
      if (!parentalConsentApproved) {
        setErrorMessage('Because the learner is under 18, the parent or guardian needs to tick the consent box.');
        return;
      }
    } else if (!learnerPhone.trim() && !learnerEmail.trim()) {
      setErrorMessage('Please enter a phone number or email address so we can reach you.');
      return;
    }

    setIsSubmitting(true);

    try {
      const studentEmail = learnerEmail.trim() || (isMinor ? parentEmail.trim() : '');
      const studentPhone = isMinor ? parentPhone.trim() : learnerPhone.trim();

      // Send the request to the ReactJav team (no payment is taken)
      const result = await LocalDataService.requestTutoring(selectedTrackId, currentTrack.name, {
        learnerName: learnerName.trim(),
        age: Number(age),
        ageTier,
        objective,
        frequency,
        preferredTime,
        notes: notes.trim(),
        phone: isMinor ? undefined : learnerPhone.trim(),
        email: isMinor ? undefined : learnerEmail.trim(),
        parentName: isMinor ? parentName.trim() : undefined,
        parentEmail: isMinor ? parentEmail.trim() : undefined,
        parentPhone: isMinor ? parentPhone.trim() : undefined,
        parentRelationship: isMinor ? parentRelationship : undefined,
        parentalConsent: isMinor ? parentalConsentApproved : true,
      });
      if (!result.success) {
        setErrorMessage(result.message);
        setIsSubmitting(false);
        return;
      }

      // Keep a copy of the request in this browser (one per learner name)
      const existing = JSON.parse(localStorage.getItem('reactjav_tutoring_inquiries') || '[]');
      const others = existing.filter((inq: any) => inq.learnerName?.toLowerCase().trim() !== learnerName.trim().toLowerCase());
      others.unshift({
        id: 'inq_' + Date.now(),
        trackId: selectedTrackId,
        trackName: currentTrack.name,
        learnerName: learnerName.trim(),
        learnerEmail: studentEmail,
        learnerPhone: studentPhone,
        age: Number(age),
        ageTier,
        objective,
        frequency,
        preferredTime,
        parentName: isMinor ? parentName.trim() : 'Self (Adult)',
        parentRelationship: isMinor ? parentRelationship : 'Self',
        parentalConsentApproved: isMinor ? parentalConsentApproved : true,
        notes: notes.trim(),
        status: 'requested',
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('reactjav_tutoring_inquiries', JSON.stringify(others));

      // Save the tutoring details on the learner's profile
      const currentUser = LocalDataService.getCurrentUser();
      LocalDataService.registerDirectTutoringEnrollment({
        userId: currentUser?.id,
        full_name: learnerName.trim(),
        email: studentEmail || undefined,
        phone: studentPhone,
        age: Number(age),
        age_tier: ageTier,
        tutoring_objective: objective,
        track_id: selectedTrackId,
        track_name: currentTrack.name,
        frequency,
        parent_name: isMinor ? parentName.trim() : undefined,
        parent_email: isMinor ? parentEmail.trim() : undefined,
        parent_phone: isMinor ? parentPhone.trim() : undefined,
        parent_relationship: isMinor ? parentRelationship : undefined,
        parental_consent: isMinor ? parentalConsentApproved : true,
        notes: notes.trim(),
      });

      onCloseModal?.();
      setSentTo([studentPhone, studentEmail].filter(Boolean).join(' or '));
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (sentTo !== null) {
    return (
      <div role="status" style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
        <CheckCircle2 size={40} color="var(--accent-emerald)" aria-hidden="true" style={{ margin: '0 auto' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.75rem 0 0.5rem' }}>Thank you, your request is sent</h2>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 1.5rem' }}>
          We’ll contact you{sentTo ? <> on <strong style={{ color: 'var(--text-primary)' }}>{sentTo}</strong></> : ''} to agree lesson
          times for {learnerName.trim() || 'the learner'} ({currentTrack.name}) and to explain the fees.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/academy" className="btn btn-secondary">Back to 1-on-1 tutoring</Link>
          <Link href="/dashboard" className="btn btn-primary">Go to my dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
      {isGuest && (
        <div style={{ padding: '1rem 1.1rem', borderRadius: '0.85rem', border: '1px solid var(--border-accent)', background: 'color-mix(in srgb, var(--primary) 7%, transparent)', fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
          <strong>Please sign in first.</strong> You need a free ReactJav account to send a request, so we can link it to you.
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
            <Link href={`/auth?mode=signup&redirect=${backHere}`} className="btn btn-primary btn-sm">Create an account</Link>
            <Link href={`/auth?mode=signin&redirect=${backHere}`} className="btn btn-secondary btn-sm">Sign in</Link>
          </div>
        </div>
      )}

      <Step n={1} title="Choose a track">
        <div>
          <label htmlFor="tut-track" style={label}>Track</label>
          <select id="tut-track" value={selectedTrackId} onChange={(e) => setSelectedTrackId(e.target.value)} className="form-input" style={{ cursor: 'pointer' }}>
            {tracks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.tier})
              </option>
            ))}
          </select>
          <p style={hint}>{currentTrack.description}</p>
        </div>
      </Step>

      <Step n={2} title="About the learner">
        <div style={twoColumns}>
          <div>
            <label htmlFor="tut-name" style={label}>Learner’s full name</label>
            <input id="tut-name" type="text" autoComplete="name" value={learnerName} onChange={(e) => setLearnerName(e.target.value)} className="form-input" />
          </div>
          <div>
            <label htmlFor="tut-age" style={label}>Learner’s age</label>
            <input
              id="tut-age"
              type="number"
              inputMode="numeric"
              min={4}
              max={90}
              value={age}
              onChange={(e) => setAge(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
              className="form-input"
            />
          </div>
        </div>
        <div>
          <label htmlFor="tut-goal" style={label}>Main goal</label>
          <select id="tut-goal" value={objective} onChange={(e) => setObjective(e.target.value)} className="form-input" style={{ cursor: 'pointer' }}>
            {GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="tut-notes" style={label}>Anything else we should know? (optional)</label>
          <textarea
            id="tut-notes"
            rows={3}
            placeholder="For example: loves making games, has a school exam in June, has done some Scratch before"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="form-input"
            style={{ resize: 'vertical' }}
          />
        </div>
      </Step>

      <Step n={3} title="Lessons">
        <div>
          <span id="tut-frequency-label" style={label}>How many lessons a week?</span>
          <div role="radiogroup" aria-labelledby="tut-frequency-label" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: '0.6rem' }}>
            {FREQUENCIES.map((f) => {
              const active = frequency === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setFrequency(f.value)}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.75rem',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: active ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                    background: active ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'var(--bg-surface-elevated)',
                    color: active ? 'var(--primary)' : 'var(--text-secondary)',
                  }}
                >
                  {f.label}
                  {f.note && <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginTop: '0.15rem' }}>{f.note}</span>}
                </button>
              );
            })}
          </div>
          {currentTrack.recommendedSchedule && <p style={hint}>Suggested for this track: {currentTrack.recommendedSchedule}.</p>}
        </div>
        <div>
          <label htmlFor="tut-time" style={label}>Which times suit you best?</label>
          <select id="tut-time" value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className="form-input" style={{ cursor: 'pointer' }}>
            {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <p style={hint}>We’ll agree the exact times with you before the first lesson.</p>
        </div>
      </Step>

      <Step n={4} title={isMinor ? 'Parent or guardian' : 'How can we reach you?'}>
        {!hasAge && (
          <p style={{ ...hint, marginTop: 0 }}>Enter the learner’s age above. If they are under 18, we’ll ask for a parent or guardian’s details here.</p>
        )}

        {hasAge && isMinor && (
          <>
            <p style={{ ...hint, marginTop: 0 }}>
              The learner is under 18, so we need a parent or guardian’s details and their permission.
            </p>
            <div style={twoColumns}>
              <div>
                <label htmlFor="tut-parent-name" style={label}>Parent or guardian’s name</label>
                <input id="tut-parent-name" type="text" autoComplete="name" value={parentName} onChange={(e) => setParentName(e.target.value)} className="form-input" />
              </div>
              <div>
                <label htmlFor="tut-relationship" style={label}>Relationship to the learner</label>
                <select id="tut-relationship" value={parentRelationship} onChange={(e) => setParentRelationship(e.target.value as Relationship)} className="form-input" style={{ cursor: 'pointer' }}>
                  {RELATIONSHIPS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="tut-parent-phone" style={label}>Phone or WhatsApp number</label>
                <input id="tut-parent-phone" type="tel" autoComplete="tel" value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} className="form-input" />
              </div>
              <div>
                <label htmlFor="tut-parent-email" style={label}>Email address</label>
                <input id="tut-parent-email" type="email" autoComplete="email" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} className="form-input" />
              </div>
            </div>
            <p style={{ ...hint, marginTop: 0 }}>Give at least a phone number or an email address.</p>
            <label
              htmlFor="tut-consent"
              style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
                padding: '1rem 1.1rem',
                borderRadius: '0.85rem',
                border: parentalConsentApproved ? '1px solid color-mix(in srgb, var(--success) 45%, transparent)' : '1px solid var(--border-subtle)',
                background: parentalConsentApproved ? 'color-mix(in srgb, var(--success) 8%, transparent)' : 'var(--bg-surface-elevated)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                lineHeight: 1.55,
                color: 'var(--text-primary)',
              }}
            >
              <input
                id="tut-consent"
                type="checkbox"
                checked={parentalConsentApproved}
                onChange={(e) => setParentalConsentApproved(e.target.checked)}
                style={{ width: '20px', height: '20px', marginTop: '2px', flexShrink: 0, accentColor: 'var(--accent-emerald)', cursor: 'pointer' }}
              />
              <span>
                I am {learnerName.trim() ? `${learnerName.trim()}’s` : 'the learner’s'} parent or legal guardian, and I agree to them taking part in
                live online lessons with a ReactJav tutor, including video calls and screen sharing.
              </span>
            </label>
          </>
        )}

        {hasAge && !isMinor && (
          <>
            <div style={twoColumns}>
              <div>
                <label htmlFor="tut-phone" style={label}>Phone or WhatsApp number</label>
                <input id="tut-phone" type="tel" autoComplete="tel" value={learnerPhone} onChange={(e) => setLearnerPhone(e.target.value)} className="form-input" />
              </div>
              <div>
                <label htmlFor="tut-email" style={label}>Email address</label>
                <input id="tut-email" type="email" autoComplete="email" value={learnerEmail} onChange={(e) => setLearnerEmail(e.target.value)} className="form-input" />
              </div>
            </div>
            <p style={{ ...hint, marginTop: 0 }}>Give at least a phone number or an email address.</p>
          </>
        )}
      </Step>

      <div>
        {errorMessage && (
          <div
            role="alert"
            style={{
              display: 'flex',
              gap: '0.6rem',
              alignItems: 'flex-start',
              padding: '0.85rem 1rem',
              marginBottom: '1rem',
              borderRadius: '0.75rem',
              border: '1px solid color-mix(in srgb, var(--danger) 40%, transparent)',
              background: 'color-mix(in srgb, var(--danger) 10%, transparent)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              lineHeight: 1.5,
            }}
          >
            <AlertCircle size={18} color="var(--danger)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}
        <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%', gap: '0.5rem', padding: '0.9rem 1.5rem', fontSize: '1rem' }}>
          {isSubmitting ? 'Sending…' : <><Send size={18} aria-hidden="true" /> Send request</>}
        </button>
        <p style={{ ...hint, textAlign: 'center', marginTop: '0.75rem' }}>
          Nothing is paid now. We’ll contact you to agree lesson times and explain the fees.
        </p>
      </div>
    </form>
  );
}
