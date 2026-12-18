'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarClock, Clock, ExternalLink, Pencil, Plus, RefreshCw, Trash2, User, Video, X } from 'lucide-react';
import type { Course, LiveSession } from '@/types';
import { LocalDataService, authedFetch } from '@/lib/supabase/client';

/** A session counts as live from 10 minutes before it starts until it ends. */
const EARLY_JOIN_MS = 10 * 60 * 1000;

interface FormState {
  id?: string;
  title: string;
  course_title: string;
  host_name: string;
  starts_at_local: string;
  duration_minutes: number;
  meeting_url: string;
  description: string;
}

const EMPTY_FORM: FormState = {
  title: '',
  course_title: '',
  host_name: '',
  starts_at_local: '',
  duration_minutes: 60,
  meeting_url: '',
  description: '',
};

/** ISO time -> value for <input type="datetime-local"> in the viewer's time zone. */
function toLocalInput(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatWhen(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
}

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.5rem',
};

const label: React.CSSProperties = { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' };

export default function LiveSessionsPage() {
  const [sessions, setSessions] = useState<LiveSession[] | null>(null);
  const [canManage, setCanManage] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [now, setNow] = useState(() => Date.now());
  const [form, setForm] = useState<FormState | null>(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [courseTitles, setCourseTitles] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoadError('');
    try {
      const res = await authedFetch('/api/live-sessions');
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Could not load live sessions.');
      setSessions(body.sessions || []);
      setCanManage(!!body.canManage);
    } catch (err: any) {
      setLoadError(err?.message || 'Could not load live sessions.');
      setSessions((prev) => prev ?? []);
    }
  }, []);

  useEffect(() => {
    load();
    LocalDataService.loadCourseCatalog()
      .catch(() => [] as Course[])
      .then((courses) => setCourseTitles(courses.map((c) => c.title)));
    // Keep "Live now" up to date while the page is open
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, [load]);

  const { upcoming, past } = useMemo(() => {
    const list = sessions || [];
    const ends = (s: LiveSession) => new Date(s.starts_at).getTime() + s.duration_minutes * 60000;
    return {
      upcoming: list.filter((s) => ends(s) > now),
      past: list.filter((s) => ends(s) <= now).reverse().slice(0, 10),
    };
  }, [sessions, now]);

  const isLive = (s: LiveSession) => {
    const start = new Date(s.starts_at).getTime();
    return now >= start - EARLY_JOIN_MS && now < start + s.duration_minutes * 60000;
  };

  const startEdit = (s?: LiveSession) => {
    setFormError('');
    setForm(
      s
        ? {
            id: s.id,
            title: s.title,
            course_title: s.course_title || '',
            host_name: s.host_name || '',
            starts_at_local: toLocalInput(s.starts_at),
            duration_minutes: s.duration_minutes,
            meeting_url: s.meeting_url,
            description: s.description || '',
          }
        : { ...EMPTY_FORM }
    );
  };

  const send = async (payload: unknown) => {
    const res = await authedFetch('/api/live-sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'Could not save. Try again.');
    setSessions(body.sessions || []);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    const start = new Date(form.starts_at_local);
    if (!form.starts_at_local || Number.isNaN(start.getTime())) {
      setFormError('Choose a date and time.');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      await send({
        action: 'save',
        session: {
          id: form.id,
          title: form.title,
          course_title: form.course_title,
          host_name: form.host_name,
          starts_at: start.toISOString(),
          duration_minutes: form.duration_minutes,
          meeting_url: form.meeting_url,
          description: form.description,
        },
      });
      setForm(null);
    } catch (err: any) {
      setFormError(err?.message || 'Could not save. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (s: LiveSession) => {
    if (!window.confirm(`Delete "${s.title}"?`)) return;
    try {
      await send({ action: 'delete', id: s.id });
    } catch (err: any) {
      window.alert(err?.message || 'Could not delete. Try again.');
    }
  };

  const renderSession = (s: LiveSession, isPast: boolean) => {
    const live = !isPast && isLive(s);
    return (
      <article key={s.id} style={{ ...card, display: 'flex', flexDirection: 'column', gap: '0.75rem', opacity: isPast ? 0.75 : 1 }} data-testid="live-session">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
          {live ? (
            <span className="badge badge-red" style={{ fontSize: '0.8rem' }}>● Live now</span>
          ) : isPast ? (
            <span className="badge" style={{ fontSize: '0.8rem', background: 'var(--bg-surface-elevated)', color: 'var(--text-muted)' }}>Finished</span>
          ) : (
            <span className="badge badge-primary" style={{ fontSize: '0.8rem' }}>Upcoming</span>
          )}
          {s.course_title && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.course_title}</span>}
        </div>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, lineHeight: 1.3 }}>{s.title}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CalendarClock size={15} aria-hidden="true" /> {formatWhen(s.starts_at)}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Clock size={15} aria-hidden="true" /> {s.duration_minutes} minutes
          </span>
          {s.host_name && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={15} aria-hidden="true" /> {s.host_name}
            </span>
          )}
        </div>
        {s.description && <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{s.description}</p>}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
          {!isPast && (
            <a href={s.meeting_url} target="_blank" rel="noopener noreferrer" className={`btn ${live ? 'btn-primary' : 'btn-secondary'} btn-sm`} style={{ gap: '0.4rem' }}>
              <Video size={15} aria-hidden="true" /> Join the session <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
          {canManage && (
            <>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => startEdit(s)} style={{ gap: '0.35rem' }}>
                <Pencil size={14} aria-hidden="true" /> Edit
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => remove(s)} style={{ gap: '0.35rem' }}>
                <Trash2 size={14} aria-hidden="true" /> Delete
              </button>
            </>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="container" style={{ padding: '3rem 1.25rem 5rem', maxWidth: '1100px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <div style={{ maxWidth: '680px' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.5rem' }}>
            Campus Intranet
          </p>
          <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.6rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.75rem', letterSpacing: '-0.02em' }}>
            Live sessions
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            Live online classes with a tutor. Times are shown in your own time zone. Press “Join the session” to open the
            meeting in a new tab. You can join up to 10 minutes early.
          </p>
        </div>
        {canManage && !form && (
          <button type="button" className="btn btn-primary" onClick={() => startEdit()} style={{ gap: '0.4rem' }}>
            <Plus size={16} aria-hidden="true" /> Add a session
          </button>
        )}
      </header>

      {form && (
        <form onSubmit={save} style={{ ...card, marginBottom: '2rem', display: 'grid', gap: '1rem' }} aria-label={form.id ? 'Edit session' : 'Add a session'}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{form.id ? 'Edit session' : 'Add a session'}</h2>
            <button type="button" aria-label="Close" onClick={() => setForm(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
            <div>
              <label htmlFor="ls-title" style={label}>Title *</label>
              <input id="ls-title" className="form-input" required maxLength={120} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Python 1: weekly Q&A" />
            </div>
            <div>
              <label htmlFor="ls-course" style={label}>Course (optional)</label>
              <input id="ls-course" className="form-input" list="ls-course-list" maxLength={120} value={form.course_title} onChange={(e) => setForm({ ...form, course_title: e.target.value })} />
              <datalist id="ls-course-list">
                {courseTitles.map((t) => <option key={t} value={t} />)}
              </datalist>
            </div>
            <div>
              <label htmlFor="ls-start" style={label}>Date and time (your time zone) *</label>
              <input id="ls-start" type="datetime-local" className="form-input" required value={form.starts_at_local} onChange={(e) => setForm({ ...form, starts_at_local: e.target.value })} />
            </div>
            <div>
              <label htmlFor="ls-duration" style={label}>Length</label>
              <select id="ls-duration" className="form-input" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })}>
                {[30, 45, 60, 90, 120, 180].map((m) => <option key={m} value={m}>{m} minutes</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="ls-host" style={label}>Tutor (optional)</label>
              <input id="ls-host" className="form-input" maxLength={80} value={form.host_name} onChange={(e) => setForm({ ...form, host_name: e.target.value })} />
            </div>
            <div>
              <label htmlFor="ls-url" style={label}>Meeting link *</label>
              <input id="ls-url" type="url" className="form-input" required maxLength={500} value={form.meeting_url} onChange={(e) => setForm({ ...form, meeting_url: e.target.value })} placeholder="https://meet.google.com/..." />
            </div>
          </div>
          <div>
            <label htmlFor="ls-notes" style={label}>Notes for students (optional)</label>
            <textarea id="ls-notes" className="form-input" rows={3} maxLength={600} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What the session covers, or what to prepare." />
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
            Only signed-in students with a course pass or tutoring can see the meeting link.
          </p>
          {formError && <p role="alert" style={{ color: 'var(--danger)', fontSize: '0.88rem', margin: 0 }}>{formError}</p>}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save session'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      {loadError && (
        <div role="alert" style={{ ...card, marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--text-secondary)' }}>{loadError}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={load} style={{ gap: '0.35rem' }}>
            <RefreshCw size={14} aria-hidden="true" /> Try again
          </button>
        </div>
      )}

      {sessions === null ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading live sessions…</p>
      ) : (
        <>
          <section aria-label="Upcoming sessions" style={{ marginBottom: '2.5rem' }}>
            {upcoming.length === 0 ? (
              <div style={{ ...card, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
                <Video size={28} color="var(--text-muted)" aria-hidden="true" />
                <p style={{ color: 'var(--text-primary)', fontWeight: 600, margin: '0.75rem 0 0.25rem' }}>No live sessions are scheduled right now.</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  {canManage ? 'Press “Add a session” to schedule one.' : 'Check back soon. New sessions appear here.'}
                </p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1.25rem' }}>
                {upcoming.map((s) => renderSession(s, false))}
              </div>
            )}
          </section>

          {past.length > 0 && (
            <section aria-label="Past sessions">
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>Recent sessions</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1.25rem' }}>
                {past.map((s) => renderSession(s, true))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
