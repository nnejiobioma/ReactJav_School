'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, KeyRound, RefreshCw, Upload } from 'lucide-react';
import { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { updateUserProfileFirebase } from '@/lib/firebase/auth';
import AccessGuard from '@/components/auth/AccessGuard';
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

const DICEBEAR = 'https://api.dicebear.com/7.x';
const AVATAR_STYLES = [
  { id: 'initials', name: 'Initials' },
  { id: 'adventurer', name: 'Cartoon' },
  { id: 'lorelei', name: 'Sketch' },
  { id: 'micah', name: 'Modern' },
  { id: 'bottts', name: 'Robot' },
  { id: 'fun-emoji', name: 'Emoji' },
];
const drawnAvatar = (style: string, seed: string) => `${DICEBEAR}/${style}/svg?seed=${encodeURIComponent(seed || 'Student')}`;

type FormValues = {
  fullName: string;
  avatarUrl: string;
  bio: string;
  phone: string;
  country: string;
  state: string;
  emergencyContact: string;
  educationLevel: string;
  preferredTrack: string;
  experienceLevel: string;
  careerGoal: string;
};

const EMPTY: FormValues = {
  fullName: '', avatarUrl: '', bio: '', phone: '', country: '', state: '', emergencyContact: '',
  educationLevel: '', preferredTrack: '', experienceLevel: '', careerGoal: '',
};

function valuesFrom(user: Profile): FormValues {
  return {
    fullName: user.full_name || '',
    avatarUrl: user.avatar_url || '',
    bio: user.bio || '',
    phone: user.phone || '',
    country: user.country || '',
    state: user.state || '',
    emergencyContact: user.emergency_contact || '',
    educationLevel: user.education_level || '',
    preferredTrack: user.preferred_track || '',
    experienceLevel: user.experience_level || '',
    careerGoal: user.career_goal || '',
  };
}

export default function ProfileEditPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  const [saved, setSaved] = useState<FormValues>(EMPTY);
  const [form, setForm] = useState<FormValues>(EMPTY);
  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSuccessMessage(null);
  };

  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      const v = valuesFrom(user);
      setSaved(v);
      setForm(v);
    }
    setLoading(false);
  }, []);

  const hasChanges = useMemo(
    () => (Object.keys(form) as (keyof FormValues)[]).some((k) => form[k] !== saved[k]),
    [form, saved]
  );

  // Warn before leaving the page with unsaved changes
  useEffect(() => {
    if (!hasChanges) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasChanges]);

  const seed = form.fullName.trim() || currentUser?.email?.split('@')[0] || 'Student';
  const previewUrl = form.avatarUrl || drawnAvatar('initials', seed);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please choose an image file (PNG, JPG, WebP or GIF).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('That photo is larger than 5 MB. Please choose a smaller one.');
      return;
    }
    setErrorMessage(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Crop to a centred square and shrink to 320 × 320
        const canvas = document.createElement('canvas');
        const size = Math.min(img.width, img.height);
        canvas.width = 320;
        canvas.height = 320;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, (img.width - size) / 2, (img.height - size) / 2, size, size, 0, 0, 320, 320);
        set('avatarUrl', canvas.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = () => setErrorMessage('We could not read that image. Please try another one.');
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const selectedStyle = AVATAR_STYLES.find((st) => form.avatarUrl === drawnAvatar(st.id, seed))?.id
    ?? (!form.avatarUrl ? 'initials' : null);

  const handleSave = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!form.fullName.trim()) {
      setNameError('Please enter your name.');
      document.getElementById('pf-name')?.focus();
      return;
    }

    setSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const updates: Partial<Profile> = {
        full_name: form.fullName.trim(),
        avatar_url: form.avatarUrl.trim() || drawnAvatar('initials', form.fullName.trim()),
        bio: form.bio.trim() || null,
        phone: form.phone.trim() || undefined,
        country: form.country.trim() || undefined,
        state: form.state.trim() || undefined,
        emergency_contact: form.emergencyContact.trim() || undefined,
        education_level: form.educationLevel || undefined,
        preferred_track: form.preferredTrack || undefined,
        experience_level: form.experienceLevel || undefined,
        career_goal: form.careerGoal || undefined,
      };

      const res = await LocalDataService.updateUserProfile(currentUser.id, updates);
      if (!res.success) {
        setErrorMessage(res.error || 'We could not save your changes. Please try again.');
        return;
      }

      await updateUserProfileFirebase({
        displayName: updates.full_name || undefined,
        photoURL: updates.avatar_url || undefined,
      });

      setCurrentUser(res.profile);
      const v = valuesFrom(res.profile);
      setSaved(v);
      setForm(v);
      setSuccessMessage('Your changes are saved.');
      window.dispatchEvent(new Event('storage'));
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'We could not save your changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <RefreshCw className="animate-spin" size={28} style={{ margin: '0 auto', color: 'var(--primary)' }} aria-hidden="true" />
      </div>
    );
  }

  return (
    <AccessGuard level="authenticated" pageTitle="Your profile">
      <div className={s.page}>
        <Link href="/dashboard" className={s.backLink}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to dashboard</span>
        </Link>

        <header className={s.pageHeader}>
          <h1 className={s.title}>Your profile</h1>
          <p className={s.lead}>Keep your details up to date. Your name is shown on your certificates.</p>
        </header>

        {errorMessage && <Notice kind="error">{errorMessage}</Notice>}
        {successMessage && <Notice kind="success">{successMessage}</Notice>}

        <form onSubmit={handleSave} noValidate>
          <div className={s.card}>
            <Section title="Photo">
              <div className={s.photoRow}>
                <img
                  src={previewUrl}
                  alt=""
                  className={s.avatar}
                  onError={() => { if (form.avatarUrl) set('avatarUrl', ''); }}
                />
                <div>
                  <div className={s.photoButtons}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => fileInputRef.current?.click()} style={{ gap: '0.4rem' }}>
                      <Upload size={15} aria-hidden="true" />
                      <span>Upload a photo</span>
                    </button>
                    {form.avatarUrl && selectedStyle !== 'initials' && (
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => set('avatarUrl', drawnAvatar('initials', seed))}>
                        Remove photo
                      </button>
                    )}
                  </div>
                  <p className={s.hint} style={{ margin: '0.5rem 0 0' }}>PNG, JPG, WebP or GIF, up to 5 MB. We crop it to a square.</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  aria-label="Upload a profile photo"
                />
              </div>

              <p className={s.hint} style={{ margin: '1.25rem 0 0' }}>Or pick a drawn picture:</p>
              <div className={s.styleRow} role="group" aria-label="Drawn pictures">
                {AVATAR_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={s.styleOption}
                    aria-pressed={selectedStyle === st.id}
                    aria-label={st.name}
                    title={st.name}
                    onClick={() => set('avatarUrl', drawnAvatar(st.id, seed))}
                  >
                    <img src={drawnAvatar(st.id, seed)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </Section>

            <Section title="About you">
              <div className={s.grid}>
                <Field id="pf-name" label="Full name" required error={nameError} hint="Shown on your certificates." full>
                  <input
                    id="pf-name"
                    type="text"
                    className="form-input"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => { set('fullName', e.target.value); setNameError(null); }}
                    {...describedBy('pf-name', nameError, 'Shown on your certificates.')}
                  />
                </Field>
                <Field id="pf-bio" label="Short bio" optional full>
                  <textarea
                    id="pf-bio"
                    className="form-input"
                    rows={3}
                    maxLength={500}
                    value={form.bio}
                    onChange={(e) => set('bio', e.target.value)}
                    placeholder="A sentence or two about you and what you want to learn."
                    style={{ resize: 'vertical', lineHeight: 1.5 }}
                  />
                </Field>
              </div>
            </Section>

            <Section title="Contact details" text="Only our team sees these.">
              <div className={s.grid}>
                <Field id="pf-phone" label="Phone (WhatsApp if you have it)" full>
                  <input
                    id="pf-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="e.g. +234 803 123 4567"
                  />
                </Field>
                <Field id="pf-country" label="Country">
                  <input
                    id="pf-country"
                    type="text"
                    autoComplete="country-name"
                    list="pf-country-list"
                    className="form-input"
                    value={form.country}
                    onChange={(e) => set('country', e.target.value)}
                    placeholder="e.g. Nigeria"
                  />
                  <datalist id="pf-country-list">
                    {COUNTRY_SUGGESTIONS.map((c) => <option key={c} value={c} />)}
                  </datalist>
                </Field>
                <Field id="pf-state" label="State or region">
                  <input
                    id="pf-state"
                    type="text"
                    autoComplete="address-level1"
                    className="form-input"
                    value={form.state}
                    onChange={(e) => set('state', e.target.value)}
                    placeholder="e.g. Lagos"
                  />
                </Field>
                <Field id="pf-emergency" label="Emergency contact" optional hint="A name and phone number." full>
                  <input
                    id="pf-emergency"
                    type="text"
                    className="form-input"
                    value={form.emergencyContact}
                    onChange={(e) => set('emergencyContact', e.target.value)}
                    placeholder="e.g. Jane Okafor, +234 802 000 0000"
                    {...describedBy('pf-emergency', null, 'A name and phone number.')}
                  />
                </Field>
              </div>
            </Section>

            <Section title="Your learning" text="Helps us suggest the right courses.">
              <div className={s.grid}>
                <Field id="pf-track" label="What do you want to learn?">
                  <ProfileSelect id="pf-track" value={form.preferredTrack} onChange={(v) => set('preferredTrack', v)} options={LEARNING_TRACKS} />
                </Field>
                <Field id="pf-experience" label="Coding experience">
                  <ProfileSelect id="pf-experience" value={form.experienceLevel} onChange={(v) => set('experienceLevel', v)} options={EXPERIENCE_LEVELS} />
                </Field>
                <Field id="pf-goal" label="Main goal">
                  <ProfileSelect id="pf-goal" value={form.careerGoal} onChange={(v) => set('careerGoal', v)} options={CAREER_GOALS} />
                </Field>
                <Field id="pf-education" label="Education">
                  <ProfileSelect id="pf-education" value={form.educationLevel} onChange={(v) => set('educationLevel', v)} options={EDUCATION_LEVELS} />
                </Field>
              </div>
            </Section>

            <Section title="Account">
              <div className={s.accountRow}>
                <div>
                  <span className={s.hint} style={{ display: 'block' }}>Email (used to sign in)</span>
                  <span className={s.accountEmail}>{currentUser?.email}</span>
                </div>
                <Link href="/auth?mode=resetPassword" className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
                  <KeyRound size={14} aria-hidden="true" />
                  <span>Change password</span>
                </Link>
              </div>
            </Section>
          </div>

          <div className={s.saveBar}>
            <span className={s.actionsNote} aria-live="polite">
              {hasChanges ? 'You have unsaved changes.' : 'All changes saved.'}
            </span>
            {hasChanges && (
              <button type="button" className="btn btn-secondary" onClick={() => { setForm(saved); setNameError(null); }}>
                Undo changes
              </button>
            )}
            <button type="submit" className="btn btn-primary" disabled={saving || !hasChanges} style={{ gap: '0.45rem', minWidth: '140px', justifyContent: 'center' }}>
              {saving ? (
                <>
                  <RefreshCw size={16} className="animate-spin" aria-hidden="true" />
                  <span>Saving…</span>
                </>
              ) : (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Save changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AccessGuard>
  );
}
