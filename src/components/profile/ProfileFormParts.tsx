'use client';

import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import styles from './profileForm.module.css';

export { styles as formStyles };

/** A labelled form field with an optional hint and error under it. */
export function Field({
  id,
  label,
  required,
  optional,
  hint,
  error,
  full,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string | null;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`${styles.field} ${full ? styles.full : ''}`}>
      <label htmlFor={id} className={styles.label}>
        <span>
          {label}
          {required && <span className={styles.required} aria-hidden="true">*</span>}
        </span>
        {optional && <span className={styles.optional}>Optional</span>}
      </label>
      {children}
      {error ? (
        <span id={`${id}-error`} className={styles.error} role="alert">{error}</span>
      ) : hint ? (
        <span id={`${id}-hint`} className={styles.hint}>{hint}</span>
      ) : null}
    </div>
  );
}

/** Props that tie an input to its hint or error, for screen readers. */
export function describedBy(id: string, error?: string | null, hint?: string) {
  if (error) return { 'aria-invalid': true as const, 'aria-describedby': `${id}-error` };
  if (hint) return { 'aria-describedby': `${id}-hint` };
  return {};
}

/** A select that also keeps an older saved answer that is no longer in the list. */
export function ProfileSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Choose one',
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
}) {
  const all = value && !options.includes(value) ? [value, ...options] : options;
  return (
    <select id={id} className="form-input" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{placeholder}</option>
      {all.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

export function Section({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {text ? <p className={styles.sectionText}>{text}</p> : <div style={{ height: '1rem' }} />}
      {children}
    </section>
  );
}

export function Notice({ kind, children }: { kind: 'error' | 'success'; children: React.ReactNode }) {
  const Icon = kind === 'error' ? AlertCircle : CheckCircle2;
  return (
    <div
      className={`${styles.notice} ${kind === 'error' ? styles.noticeError : styles.noticeSuccess}`}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      <Icon size={18} className={styles.noticeIcon} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
