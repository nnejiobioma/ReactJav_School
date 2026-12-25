'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, Globe2, HeartHandshake, Send } from 'lucide-react';
import { LocalDataService } from '@/lib/supabase/client';
import {
  EMPTY_CAREER_APPLICATION,
  ESSAY_MAX,
  EXPERIENCE_MIN,
  HOURS_PER_WEEK,
  MOTIVATION_MIN,
  OPEN_ROLES,
  ROLE_CHOICES,
  TUTOR_AGE_GROUPS,
  checkCareerApplication,
  wantsInstructing,
  wantsTutoring,
  type CareerApplicationInput,
  type CareerErrors,
} from '@/lib/careers';
import formStyles from '@/components/sponsorship/SponsorshipForm.module.css';
import styles from './Careers.module.css';
import { trackEvent } from '@/lib/analytics';

type Field = keyof CareerApplicationInput;

const PERKS = [
  { icon: Globe2, title: 'Work from anywhere', text: 'All teaching happens online, so you can work from home.' },
  { icon: Clock, title: 'Hours that fit you', text: 'Tell us the days and times you are free, and we plan around them.' },
  { icon: BookOpenCheck, title: 'Ready-made materials', text: 'Every tutoring track has a lesson plan and an instructor guide.' },
  { icon: HeartHandshake, title: 'Work that matters', text: 'Help children and adults learn practical AI and coding skills.' },
];

const ROLE_FOR: Record<string, string> = { tutor: '1-on-1 Tutor', instructor: 'Course Instructor' };

export default function CareersPage({ trackNames }: { trackNames: string[] }) {
  const [form, setForm] = useState<CareerApplicationInput>(EMPTY_CAREER_APPLICATION);
  const [errors, setErrors] = useState<CareerErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(Date.now());

  // Fill in the name and email of a signed-in visitor
  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    if (user && user.id !== 'guest') {
      setForm((f) => ({ ...f, full_name: f.full_name || user.full_name || '', email: f.email || user.email || '' }));
    }
  }, []);

  useEffect(() => {
    if (status === 'sent') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [status]);

  const set = <K extends Field>(key: K, value: CareerApplicationInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggle = (key: 'tracks' | 'age_groups', item: string) => {
    const current = form[key];
    set(key, current.includes(item) ? current.filter((x) => x !== item) : [...current, item]);
  };

  const applyFor = (roleId: string) => {
    set('role', ROLE_FOR[roleId] || '');
    requestAnimationFrame(() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    const { errors: found } = checkCareerApplication(form, trackNames);
    if (Object.keys(found).length) {
      setErrors(found);
      setMessage('Please check the highlighted answers.');
      focusFirstError(found);
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/careers', {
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
      trackEvent('job_application_sent');
    } catch {
      setStatus('idle');
      setMessage('You seem to be offline. Check your connection and try again; your answers are still here.');
    }
  };

  if (status === 'sent') {
    return (
      <div className={`container ${formStyles.page}`}>
        <div className={`glass-card ${formStyles.done}`} role="status">
          <CheckCircle2 size={44} color="var(--success)" aria-hidden="true" />
          <h1 className={formStyles.title}>Application sent</h1>
          <p className={formStyles.lead}>
            Thank you, {form.full_name.split(' ')[0]}. We’ve received your application for <strong>{form.role}</strong>
            {reference ? <> (reference <strong>{reference}</strong>)</> : null}.
          </p>
          <p className={formStyles.muted}>
            We read every application and will reply to <strong>{form.email}</strong>. If it looks like a good fit, we’ll
            invite you to a short video call. Questions in the meantime? Email{' '}
            <a href="mailto:info@reactjav.com">info@reactjav.com</a> and mention your reference.
          </p>
          <div className={formStyles.doneActions}>
            <Link href="/academy" className="btn btn-primary">See our tutoring tracks <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/" className="btn btn-secondary">Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  const err = (k: Field) => (errors[k] ? <p className={formStyles.error} id={`${k}-error`}>{errors[k]}</p> : null);
  const aria = (k: Field) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  const text = (k: Field, label: string, opts: { optional?: boolean; type?: string; placeholder?: string; autoComplete?: string } = {}) => (
    <div className={formStyles.field}>
      <label htmlFor={k} className={formStyles.label}>
        {label} {opts.optional && <span className={formStyles.optional}>(optional)</span>}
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

  const essay = (k: 'experience' | 'motivation', label: string, hint: string, min: number) => {
    const n = form[k].trim().length;
    return (
      <div className={formStyles.field}>
        <label htmlFor={k} className={formStyles.label}>{label}</label>
        <p className={formStyles.hint} id={`${k}-hint`}>{hint}</p>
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
        <p className={formStyles.count} id={`${k}-count`}>
          {n < min ? `${min - n} more characters needed` : `${n} / ${ESSAY_MAX}`}
        </p>
        {err(k)}
      </div>
    );
  };

  const checkboxes = (k: 'tracks' | 'age_groups', label: string, options: readonly string[]) => (
    <div className={formStyles.field}>
      <span className={formStyles.label} id={`${k}-label`}>{label}</span>
      <div className={styles.checkGrid} role="group" aria-labelledby={`${k}-label`} id={k} tabIndex={-1} {...aria(k)}>
        {options.map((o) => {
          const on = form[k].includes(o);
          return (
            <label key={o} className={`${formStyles.choice} ${on ? formStyles.choiceOn : ''}`}>
              <input type="checkbox" name={k} value={o} checked={on} onChange={() => toggle(k, o)} />
              <span>{o}</span>
            </label>
          );
        })}
      </div>
      {err(k)}
    </div>
  );

  return (
    <div className={`container ${formStyles.page}`} style={{ maxWidth: '1080px' }}>
      <header className={formStyles.header}>
        <p className={formStyles.eyebrow}>Careers</p>
        <h1 className={formStyles.title}>Teach with ReactJav</h1>
        <p className={formStyles.lead}>
          ReactJav AI Academy teaches practical AI and coding skills online, through self-paced courses and live 1-on-1
          tutoring. We are looking for people who know their subject well and love explaining it clearly.
        </p>
        <ul className={styles.perks}>
          {PERKS.map(({ icon: Icon, title, text: body }) => (
            <li key={title} className={styles.perk}>
              <span className={styles.perkIcon} aria-hidden="true"><Icon size={18} /></span>
              <div>
                <strong>{title}</strong>
                <span>{body}</span>
              </div>
            </li>
          ))}
        </ul>
      </header>

      <section aria-labelledby="roles-title">
        <h2 id="roles-title" className={styles.sectionTitle}>Open roles</h2>
        <p className={styles.sectionLead}>Both roles are part-time and fully remote. You can apply for one or both.</p>
        <div className={styles.roles}>
          {OPEN_ROLES.map((r) => (
            <article key={r.id} className={`glass-card hover-card ${styles.role}`}>
              <div className={styles.roleTop}>
                <h3 className={styles.roleTitle}>{r.title}</h3>
                <span className={styles.badge}>{r.type}</span>
              </div>
              <p className={styles.roleSummary}>{r.summary}</p>
              <p className={styles.roleSub}>What you’ll do</p>
              <ul className={styles.roleList}>{r.duties.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className={styles.roleSub}>What we’re looking for</p>
              <ul className={styles.roleList}>{r.looking_for.map((d) => <li key={d}>{d}</li>)}</ul>
              {r.id === 'tutor' && (
                <p className={styles.roleSummary} style={{ marginBottom: 0 }}>
                  See all the tracks on the <Link href="/academy">1-on-1 tutoring page</Link>.
                </p>
              )}
              <div className={styles.roleApply}>
                <button type="button" className="btn btn-primary" onClick={() => applyFor(r.id)}>
                  Apply as {r.title} <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="process-title">
        <h2 id="process-title" className={styles.sectionTitle}>How it works</h2>
        <ol className={styles.process} style={{ marginTop: '1rem' }}>
          <li><span className={styles.stepNo}>1</span><strong>Apply</strong>Fill in the form below. It takes about 10 minutes.</li>
          <li><span className={styles.stepNo}>2</span><strong>We read it</strong>We read every application and reply by email.</li>
          <li><span className={styles.stepNo}>3</span><strong>Video call</strong>If it’s a good fit, we invite you to a short call about the role, hours and pay.</li>
          <li><span className={styles.stepNo}>4</span><strong>Get started</strong>We share the guides and materials for your track or courses.</li>
        </ol>
      </section>

      <section id="apply" className={styles.formAnchor} aria-labelledby="apply-title">
        <h2 id="apply-title" className={styles.sectionTitle}>Apply now</h2>
        <p className={styles.sectionLead}>
          Questions before you apply? Use the <Link href="/contact">Contact page</Link>.
        </p>

        <form onSubmit={submit} noValidate className={formStyles.form}>
          <div className={formStyles.trap} aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>

          <fieldset className={`glass-card ${formStyles.section}`}>
            <legend className={formStyles.legend}>The role</legend>
            <div className={formStyles.field}>
              <span className={formStyles.label} id="role-label">Which role are you applying for?</span>
              <div className={formStyles.choices} role="radiogroup" aria-labelledby="role-label" id="role" tabIndex={-1} {...aria('role')}>
                {ROLE_CHOICES.map((r) => (
                  <label key={r} className={`${formStyles.choice} ${form.role === r ? formStyles.choiceOn : ''}`}>
                    <input type="radio" name="role" value={r} checked={form.role === r} onChange={() => set('role', r)} />
                    <span>{r}</span>
                  </label>
                ))}
              </div>
              {err('role')}
            </div>
          </fieldset>

          <fieldset className={`glass-card ${formStyles.section}`}>
            <legend className={formStyles.legend}>About you</legend>
            <div className={formStyles.grid}>
              {text('full_name', 'Full name', { autoComplete: 'name' })}
              {text('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {text('phone', 'Phone or WhatsApp number', { type: 'tel', autoComplete: 'tel', placeholder: 'With country code, e.g. +234…' })}
              {text('country', 'Country', { autoComplete: 'country-name' })}
              {text('city', 'City or state', { optional: true, autoComplete: 'address-level2' })}
              {text('profile_url', 'LinkedIn, GitHub or portfolio link', { optional: true, type: 'url', placeholder: 'https://…' })}
            </div>
          </fieldset>

          {(wantsTutoring(form.role) || wantsInstructing(form.role)) && (
            <fieldset className={`glass-card ${formStyles.section}`}>
              <legend className={formStyles.legend}>What you could teach</legend>
              {wantsTutoring(form.role) && checkboxes('tracks', 'Tracks you could teach (choose all that apply)', trackNames)}
              {wantsTutoring(form.role) && checkboxes('age_groups', 'Age groups you are comfortable teaching', TUTOR_AGE_GROUPS)}
              {wantsInstructing(form.role) &&
                text('expertise', 'Which AI or coding topics do you know best?', { placeholder: 'e.g. prompt engineering, data annotation, Python, LLMs' })}
            </fieldset>
          )}

          <fieldset className={`glass-card ${formStyles.section}`}>
            <legend className={formStyles.legend}>Experience and availability</legend>
            {essay('experience', 'Your teaching and work experience', 'Where you have taught, tutored, mentored or worked, and what you are good at.', EXPERIENCE_MIN)}
            {essay('motivation', 'Why would you like to teach with ReactJav?', 'A few sentences are enough.', MOTIVATION_MIN)}
            <div className={formStyles.grid}>
              <div className={formStyles.field}>
                <label htmlFor="hours_per_week" className={formStyles.label}>Hours you could work each week</label>
                <select id="hours_per_week" name="hours_per_week" className="form-input" value={form.hours_per_week} onChange={(e) => set('hours_per_week', e.target.value)} {...aria('hours_per_week')}>
                  <option value="">Choose…</option>
                  {HOURS_PER_WEEK.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {err('hours_per_week')}
              </div>
              {text('availability', 'Days and times that usually suit you', { placeholder: 'e.g. weekday evenings and Saturdays, West Africa Time' })}
            </div>
            {text('heard_from', 'How did you hear about this role?', { optional: true })}
          </fieldset>

          <div className={`glass-card ${formStyles.section}`}>
            <label className={formStyles.check}>
              <input id="confirm_true" type="checkbox" checked={form.confirm_true} onChange={(e) => set('confirm_true', e.target.checked)} {...aria('confirm_true')} />
              <span>The information I have given is true and complete.</span>
            </label>
            {err('confirm_true')}
            <label className={formStyles.check}>
              <input id="accept_privacy" type="checkbox" checked={form.accept_privacy} onChange={(e) => set('accept_privacy', e.target.checked)} {...aria('accept_privacy')} />
              <span>
                I agree that ReactJav can keep and use these details to review my application, as described in the{' '}
                <Link href="/privacy" target="_blank">Privacy Policy</Link>.
              </span>
            </label>
            {err('accept_privacy')}

            {message && <p className={formStyles.formError} role="alert">{message}</p>}
            <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'} style={{ gap: '0.5rem', marginTop: '1rem' }}>
              <Send size={17} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send application'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function focusFirstError(found: CareerErrors) {
  const first = Object.keys(found)[0];
  if (!first) return;
  requestAnimationFrame(() => {
    const el = document.getElementById(first) || document.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
