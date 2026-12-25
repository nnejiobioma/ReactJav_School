'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { getTutoringWhatsAppUrl, getWhatsAppUrl } from '@/data/academyTracks';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';

const EMAIL = 'info@reactjav.com';

const TOPICS = [
  { value: 'general', label: 'General question' },
  { value: 'courses', label: 'Courses and passes' },
  { value: 'tutoring', label: '1-on-1 tutoring' },
  { value: 'certificates', label: 'Certificates' },
  { value: 'technical', label: 'Problem with the site' },
  { value: 'privacy', label: 'Privacy request' },
];

const faqs = [
  {
    q: 'Which course should I start with?',
    a: 'If you are new to AI, start with AI Foundations, which needs no coding. If you want to learn to program, start with Python 1: Beginner. Not sure? Send us a message.',
  },
  {
    q: 'I paid for a pass but can’t open my courses. What should I do?',
    a: 'Passes paid by bank transfer are switched on once we’ve confirmed the payment. If it’s taking longer than expected, email us with your name and the payment reference.',
  },
  {
    q: 'How can an employer check a certificate?',
    a: 'Every certificate has a code and a verification link. Opening the link shows the name, course, date and score.',
  },
];

/** Reads ?department= and ?track= (used by the tutoring pages) in its own Suspense boundary. */
function QueryReader({ onChange }: { onChange: (dept: string, track: string) => void }) {
  const params = useSearchParams();
  const dept = params.get('department') || '';
  const track = params.get('track') || '';
  useEffect(() => onChange(dept, track), [dept, track, onChange]);
  return null;
}

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.5rem',
};
const label: React.CSSProperties = { display: 'block', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' };

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'general', message: '' });
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleQuery = useCallback((dept: string, track: string) => {
    if (dept !== 'tutoring') return;
    setForm((f) => ({
      ...f,
      topic: 'tutoring',
      message: f.message || (track
        ? `Hello, I would like to know more about 1-on-1 tutoring (${track}).`
        : 'Hello, I would like to know more about 1-on-1 tutoring.'),
    }));
  }, []);

  const topicLabel = TOPICS.find((t) => t.value === form.topic)?.label || 'General question';
  const whatsappUrl = form.topic === 'tutoring'
    ? getTutoringWhatsAppUrl()
    : getWhatsAppUrl();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard not available: the address is still shown on the page.
    }
  };

  const openEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${topicLabel}: message from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <div className="container" style={{ padding: '3.5rem 1.25rem 5rem', maxWidth: '960px' }}>
      <Suspense fallback={null}>
        <QueryReader onChange={handleQuery} />
      </Suspense>

      <header style={{ marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.75rem' }}>
          Contact us
        </p>
        <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 1rem', letterSpacing: '-0.03em' }}>
          How can we help?
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '640px', margin: 0 }}>
          Questions about courses, passes, tutoring or your account? Email us or send a WhatsApp message, and we’ll get back to you.
        </p>
      </header>

      <section aria-label="Ways to reach us" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem', marginBottom: '3rem' }}>
        <div style={card}>
          <Mail size={22} color="var(--primary)" aria-hidden="true" />
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.75rem 0 0.25rem' }}>Email</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '0 0 1rem' }}>For anything, including privacy requests.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${EMAIL}`} style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1rem' }}>{EMAIL}</a>
            <button type="button" onClick={copyEmail} className="btn btn-secondary btn-sm" style={{ gap: '0.35rem' }} aria-label="Copy the email address">
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div style={card}>
          <WhatsAppIcon size={22} color="#25D366" />
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.75rem 0 0.25rem' }}>WhatsApp</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '0 0 1rem' }}>Quick questions, and help choosing a course or tutoring track.</p>
          <a href={whatsappUrl} data-track="whatsapp_click" data-track-place="contact" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
            <WhatsAppIcon size={16} /> Chat on WhatsApp <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section style={{ ...card, padding: 'clamp(1.5rem, 4vw, 2.25rem)', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem' }}>Write to us</h2>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '0 0 1.5rem' }}>
          Fill this in and we’ll open your email app with the message ready to send.
        </p>

        {opened ? (
          <div role="status" style={{ padding: '1.25rem', borderRadius: '0.75rem', background: 'color-mix(in srgb, var(--success) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--success) 30%, transparent)' }}>
            <p style={{ margin: '0 0 0.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>Your email app should have opened.</p>
            <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Press <strong>Send</strong> there to send your message. If nothing opened, email us directly at{' '}
              <a href={`mailto:${EMAIL}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>{EMAIL}</a>, or use WhatsApp.
            </p>
            <button type="button" onClick={() => setOpened(false)} className="btn btn-secondary btn-sm">Back to the form</button>
          </div>
        ) : (
          <form onSubmit={openEmail} style={{ display: 'grid', gap: '1.1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.1rem' }}>
              <div>
                <label htmlFor="contact-name" style={label}>Your name</label>
                <input id="contact-name" type="text" className="form-input" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label htmlFor="contact-email" style={label}>Your email</label>
                <input id="contact-email" type="email" className="form-input" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div>
              <label htmlFor="contact-topic" style={label}>Topic</label>
              <select id="contact-topic" className="form-input" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                {TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" style={label}>Message</label>
              <textarea id="contact-message" className="form-input" required rows={5} style={{ resize: 'vertical' }} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <div>
              <button type="submit" className="btn btn-primary" style={{ gap: '0.5rem' }}>
                <Send size={16} aria-hidden="true" /> Open in your email app
              </button>
            </div>
          </form>
        )}
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.75rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 1rem' }}>Common questions</h2>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {faqs.map((f) => (
            <details key={f.q} style={{ ...card, padding: '1rem 1.25rem' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)' }}>{f.q}</summary>
              <p style={{ margin: '0.75rem 0 0', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', margin: 0 }}>
        Already a student? Your <Link href="/dashboard" style={{ color: 'var(--primary)', fontWeight: 600 }}>dashboard</Link> shows your courses, progress and certificates.
        Read how we handle your information in the <Link href="/privacy" style={{ color: 'var(--primary)', fontWeight: 600 }}>Privacy Policy</Link>.
      </p>
    </div>
  );
}
