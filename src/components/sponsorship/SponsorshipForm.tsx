'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Send } from 'lucide-react';
import { LocalDataService } from '@/lib/supabase/client';
import {
  AGE_GROUPS,
  DEVICE_ACCESS,
  EMPTY_APPLICATION,
  ESSAY_MAX,
  ESSAY_MIN,
  HOURS_PER_WEEK,
  NOT_SURE_COURSE,
  STUDY_LEVELS,
  SUPPORT_TYPES,
  UNDER_18,
  WORK_STATUSES,
  checkApplication,
  type SponsorshipApplicationInput,
} from '@/lib/sponsorship';
import styles from './SponsorshipForm.module.css';

type Field = keyof SponsorshipApplicationInput;
type Errors = Partial<Record<Field, string>>;

export default function SponsorshipForm({ courseTitles }: { courseTitles: string[] }) {
  const [form, setForm] = useState<SponsorshipApplicationInput>(EMPTY_APPLICATION);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(Date.now());

  // Fill in the name and email of a signed-in learner
  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    if (user && user.id !== 'guest') {
      setForm((f) => ({ ...f, full_name: f.full_name || user.full_name || '', email: f.email || user.email || '' }));
    }
  }, []);

  // The confirmation is short, so show it from the top of the page
  useEffect(() => {
    if (status === 'sent') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [status]);

  const set = <K extends Field>(key: K, value: SponsorshipApplicationInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const minor = UNDER_18.has(form.age_group);
  const courseOptions = [...courseTitles, NOT_SURE_COURSE];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    const { errors: found } = checkApplication(form, courseTitles);
    if (Object.keys(found).length) {
      setErrors(found);
      setMessage('Please check the highlighted answers.');
      focusFirstError(found);
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/sponsorship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot, started_at: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('idle');
        if (data.fields) {
          setErrors(data.fields);
          focusFirstError(data.fields);
        }
        setMessage(data.error || 'Your application could not be sent. Please try again.');
        return;
      }
      setReference(data.reference || '');
      setStatus('sent');
    } catch {
      setStatus('idle');
      setMessage('You seem to be offline. Check your connection and try again; your answers are still here.');
    }
  };

  if (status === 'sent') {
    return (
      <div className={`container ${styles.page}`}>
        <div className={`glass-card ${styles.done}`} role="status">
          <CheckCircle2 size={44} color="var(--success)" aria-hidden="true" />
          <h1 className={styles.title}>Application sent</h1>
          <p className={styles.lead}>
            Thank you, {form.full_name.split(' ')[0]}. We’ve received your sponsorship application
            {reference ? <> (reference <strong>{reference}</strong>)</> : null}.
          </p>
          <p className={styles.muted}>
            We read every application and will reply to <strong>{form.email}</strong>. If you have a question in the
            meantime, email <a href="mailto:reactjav@gmail.com">reactjav@gmail.com</a> and mention your reference.
          </p>
          <div className={styles.doneActions}>
            <Link href="/courses" className="btn btn-primary">Browse courses <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/" className="btn btn-secondary">Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  const err = (k: Field) => (errors[k] ? <p className={styles.error} id={`${k}-error`}>{errors[k]}</p> : null);
  const aria = (k: Field) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  const text = (k: Field, label: string, opts: { optional?: boolean; type?: string; placeholder?: string; autoComplete?: string } = {}) => (
    <div className={styles.field}>
      <label htmlFor={k} className={styles.label}>
        {label} {opts.optional && <span className={styles.optional}>(optional)</span>}
      </label>
      <input
        id={k}
        name={k}
        type={opts.type || 'text'}
        className="form-input"
        value={form[k] as string}
        placeholder={opts.placeholder}
        autoComplete={opts.autoComplete}
        onChange={(e) => set(k, e.target.value)}
        {...aria(k)}
      />
      {err(k)}
    </div>
  );

  const select = (k: Field, label: string, options: readonly string[]) => (
    <div className={styles.field}>
      <label htmlFor={k} className={styles.label}>{label}</label>
      <select id={k} name={k} className="form-input" value={form[k] as string} onChange={(e) => set(k, e.target.value)} {...aria(k)}>
        <option value="">Choose…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {err(k)}
    </div>
  );

  const essay = (k: 'background' | 'reason' | 'goals', label: string, hint: string) => {
    const n = form[k].trim().length;
    return (
      <div className={styles.field}>
        <label htmlFor={k} className={styles.label}>{label}</label>
        <p className={styles.hint} id={`${k}-hint`}>{hint}</p>
        <textarea
          id={k}
          name={k}
          rows={5}
          maxLength={ESSAY_MAX}
          className="form-input"
          value={form[k]}
          onChange={(e) => set(k, e.target.value)}
          aria-invalid={!!errors[k] || undefined}
          aria-describedby={[`${k}-hint`, `${k}-count`, errors[k] ? `${k}-error` : ''].filter(Boolean).join(' ')}
        />
        <p className={styles.count} id={`${k}-count`}>
          {n < ESSAY_MIN ? `${ESSAY_MIN - n} more characters needed` : `${n} / ${ESSAY_MAX}`}
        </p>
        {err(k)}
      </div>
    );
  };

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Sponsorships</p>
        <h1 className={styles.title}>Apply for a sponsorship</h1>
        <p className={styles.lead}>
          If the cost of a course is holding you back, tell us about yourself. We offer full and partial scholarships
          to learners who need them and are ready to put in the work.
        </p>
        <ul className={styles.steps}>
          <li><strong>1.</strong> Fill in this form. It takes about 10 minutes.</li>
          <li><strong>2.</strong> We read every application.</li>
          <li><strong>3.</strong> We reply by email with our decision and next steps.</li>
        </ul>
        <p className={styles.muted}>
          Just want to buy a course pass? <Link href="/subscribe">See course passes</Link>.
        </p>
      </header>

      <form onSubmit={submit} noValidate className={styles.form}>
        {/* Hidden from people; bots tend to fill it in */}
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>

        <fieldset className={`glass-card ${styles.section}`}>
          <legend className={styles.legend}>About you</legend>
          <div className={styles.grid}>
            {text('full_name', 'Full name', { autoComplete: 'name' })}
            {text('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {text('phone', 'Phone or WhatsApp number', { type: 'tel', autoComplete: 'tel', placeholder: 'With country code, e.g. +234…' })}
            {select('age_group', 'Age group', AGE_GROUPS)}
            {text('country', 'Country', { autoComplete: 'country-name' })}
            {text('city', 'City or state', { optional: true, autoComplete: 'address-level2' })}
          </div>
          {minor && (
            <div className={styles.guardian}>
              <p className={styles.hint}>Because you are under 18, please give a parent or guardian’s details. We will contact them too.</p>
              <div className={styles.grid}>
                {text('guardian_name', 'Parent or guardian’s name')}
                {text('guardian_contact', 'Parent or guardian’s email or phone')}
              </div>
            </div>
          )}
        </fieldset>

        <fieldset className={`glass-card ${styles.section}`}>
          <legend className={styles.legend}>Study and work</legend>
          <div className={styles.grid}>
            {select('study_level', 'Current study level', STUDY_LEVELS)}
            {select('work_status', 'What do you do now?', WORK_STATUSES)}
            {text('field', 'What do you study, or what work do you do?', { placeholder: 'e.g. Computer science, accounting, teaching' })}
            {text('institution', 'School, college or university', { optional: true })}
          </div>
        </fieldset>

        <fieldset className={`glass-card ${styles.section}`}>
          <legend className={styles.legend}>The course you want</legend>
          <div className={styles.grid}>
            {select('course', 'Course', courseOptions)}
            {select('hours_per_week', 'Time you can study each week', HOURS_PER_WEEK)}
            {select('device_access', 'How you will get online', DEVICE_ACCESS)}
          </div>
          <div className={styles.field}>
            <span className={styles.label} id="support-label">Support you are asking for</span>
            <div className={styles.choices} role="radiogroup" aria-labelledby="support-label" {...aria('support_type')}>
              {SUPPORT_TYPES.map((s) => (
                <label key={s} className={`${styles.choice} ${form.support_type === s ? styles.choiceOn : ''}`}>
                  <input type="radio" name="support_type" value={s} checked={form.support_type === s} onChange={() => set('support_type', s)} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
            {err('support_type')}
          </div>
          {form.support_type === 'Partial scholarship' &&
            text('contribution', 'How much could you pay towards the course?', { optional: true, placeholder: 'An amount, or “about half”' })}
        </fieldset>

        <fieldset className={`glass-card ${styles.section}`}>
          <legend className={styles.legend}>Your application</legend>
          {essay('background', 'Tell us about yourself and your background', 'Where you are from, your education so far, and anything that has shaped you.')}
          {essay('reason', 'Why do you need a scholarship?', 'Your situation and why paying for the course is hard for you right now.')}
          {essay('goals', 'What will you do with what you learn?', 'Your goals for the next year or two, and how this course helps.')}
          {text('heard_from', 'How did you hear about ReactJav?', { optional: true })}
        </fieldset>

        <div className={`glass-card ${styles.section}`}>
          <label className={styles.check}>
            <input id="confirm_true" type="checkbox" checked={form.confirm_true} onChange={(e) => set('confirm_true', e.target.checked)} {...aria('confirm_true')} />
            <span>The information I have given is true and complete.</span>
          </label>
          {err('confirm_true')}
          <label className={styles.check}>
            <input id="accept_privacy" type="checkbox" checked={form.accept_privacy} onChange={(e) => set('accept_privacy', e.target.checked)} {...aria('accept_privacy')} />
            <span>
              I agree that ReactJav can keep and use these details to review my application, as described in the{' '}
              <Link href="/privacy" target="_blank">Privacy Policy</Link>.
            </span>
          </label>
          {err('accept_privacy')}

          {message && <p className={styles.formError} role="alert">{message}</p>}
          <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'} style={{ gap: '0.5rem', marginTop: '1rem' }}>
            <Send size={17} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Submit application'}
          </button>
        </div>
      </form>
    </div>
  );
}

function focusFirstError(found: Errors) {
  const first = Object.keys(found)[0];
  if (!first) return;
  requestAnimationFrame(() => {
    // Questions appear on the page in the same order as checkApplication reports them
    const el = document.getElementById(first) || document.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
