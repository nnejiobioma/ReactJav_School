'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight, Clock, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import type { TutoringAttendanceRecord, TutoringStudent } from '@/types';
import { authedFetch, LocalDataService } from '@/lib/supabase/client';
import styles from './attendance.module.css';
import { NoClassesArt } from '@/components/illustrations';

type Role = 'student' | 'tutor' | 'admin';

interface Data {
  role: Role;
  me: { email: string };
  sessions: TutoringAttendanceRecord[];
  students: TutoringStudent[];
}

const isValid = (s: TutoringAttendanceRecord) => !!s.student_confirmed_at && !!s.tutor_confirmed_at;
const hasStarted = (s: TutoringAttendanceRecord) => new Date(s.starts_at).getTime() <= Date.now();

/** Month key (YYYY-MM) in the viewer's time zone. */
const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

/** Monday 00:00 of the week containing `d`, in the viewer's time zone. */
function weekStart(d: Date): Date {
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return start;
}

/** The Monday-to-Sunday weeks that overlap a month, labelled with the days inside the month. */
function weeksOfMonth(year: number, month: number): { start: number; end: number; label: string }[] {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const weeks = [];
  for (let w = weekStart(first); w <= last; w = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 7)) {
    const next = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 7);
    const from = w < first ? first : w;
    const to = new Date(Math.min(next.getTime() - 1, last.getTime()));
    const short = (x: Date) => x.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    weeks.push({ start: w.getTime(), end: next.getTime(), label: from.getDate() === to.getDate() ? short(from) : `${from.getDate()}–${short(to)}` });
  }
  return weeks;
}

const formatWhen = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const formatStamp = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const hours = (minutes: number) => `${Math.round((minutes / 60) * 10) / 10} h`;

function status(s: TutoringAttendanceRecord): { label: string; tone: 'ok' | 'wait' | 'muted' } {
  if (isValid(s)) return { label: 'Valid', tone: 'ok' };
  if (!hasStarted(s)) return { label: 'Upcoming', tone: 'muted' };
  if (!s.student_confirmed_at && !s.tutor_confirmed_at) return { label: 'Waiting for both', tone: 'wait' };
  return { label: s.student_confirmed_at ? 'Waiting for tutor' : 'Waiting for student', tone: 'wait' };
}

const todayInput = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export default function TutoringAttendancePage() {
  const [data, setData] = useState<Data | null>(null);
  const [problem, setProblem] = useState<{ status: number; message: string } | null>(null);
  const [notice, setNotice] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ student_email: '', date: todayInput(), time: '16:00', duration_minutes: 60, topic: '' });

  const load = useCallback(async () => {
    setProblem(null);
    if (!LocalDataService.getCurrentUser()) {
      setProblem({ status: 401, message: 'Sign in to see your tutoring attendance.' });
      return;
    }
    try {
      const res = await authedFetch('/api/tutoring/attendance', { cache: 'no-store' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) setProblem({ status: res.status, message: body.error || 'Could not load attendance.' });
      else setData(body);
    } catch {
      setProblem({ status: 0, message: 'Network error: could not load attendance.' });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const post = async (payload: object, success: string) => {
    try {
      const res = await authedFetch('/api/tutoring/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ tone: 'error', text: body.error || 'Could not save. Try again.' });
        return false;
      }
      setData((d) => (d ? { ...d, sessions: body.sessions } : d));
      setNotice({ tone: 'ok', text: success });
      return true;
    } catch {
      setNotice({ tone: 'error', text: 'Network error: nothing was saved. Try again.' });
      return false;
    }
  };

  const confirm = async (s: TutoringAttendanceRecord, confirmed: boolean) => {
    setBusyId(s.id);
    const otherDone = data?.me.email === s.student_email ? !!s.tutor_confirmed_at : !!s.student_confirmed_at;
    await post(
      { action: 'confirm', id: s.id, confirmed },
      !confirmed ? 'Your confirmation was removed.' : otherDone ? 'Both of you have confirmed. The class is now valid.' : 'Confirmed. The class becomes valid when the other person confirms too.'
    );
    setBusyId(null);
  };

  const remove = async (s: TutoringAttendanceRecord) => {
    if (!window.confirm(`Remove the class with ${s.student_name} on ${formatWhen(s.starts_at)}?`)) return;
    setBusyId(s.id);
    await post({ action: 'remove', id: s.id }, 'The class was removed.');
    setBusyId(null);
  };

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(`${form.date}T${form.time}`);
    if (!form.student_email || Number.isNaN(start.getTime())) {
      setNotice({ tone: 'error', text: 'Choose a student, a date and a start time.' });
      return;
    }
    setBusyId('new');
    const ok = await post(
      { action: 'create', session: { student_email: form.student_email, starts_at: start.toISOString(), duration_minutes: form.duration_minutes, topic: form.topic } },
      'Class added. You and the student can confirm it once it has started.'
    );
    setBusyId(null);
    if (ok) {
      setShowForm(false);
      setForm((f) => ({ ...f, topic: '' }));
      setMonth({ year: start.getFullYear(), month: start.getMonth() });
    }
  };

  const key = monthKey(new Date(month.year, month.month, 1));
  const monthLabel = new Date(month.year, month.month, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const weeks = useMemo(() => weeksOfMonth(month.year, month.month), [month]);
  const inMonth = useMemo(
    () => (data?.sessions || []).filter((s) => monthKey(new Date(s.starts_at)) === key).sort((a, b) => a.starts_at.localeCompare(b.starts_at)),
    [data, key]
  );

  /** Valid classes per student: per week of the month, month total, hours, and classes still waiting. */
  const byStudent = useMemo(() => {
    const rows = new Map<string, { name: string; track?: string; perWeek: number[]; valid: number; minutes: number; waiting: number }>();
    for (const s of inMonth) {
      const row = rows.get(s.student_email) || { name: s.student_name, track: s.track_name, perWeek: weeks.map(() => 0), valid: 0, minutes: 0, waiting: 0 };
      if (isValid(s)) {
        const t = new Date(s.starts_at).getTime();
        const w = weeks.findIndex((wk) => t >= wk.start && t < wk.end);
        if (w >= 0) row.perWeek[w] += 1;
        row.valid += 1;
        row.minutes += s.duration_minutes;
      } else if (hasStarted(s)) {
        row.waiting += 1;
      }
      rows.set(s.student_email, row);
    }
    return Array.from(rows.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [inMonth, weeks]);

  /** For admins: valid classes and hours per tutor, for payment. */
  const byTutor = useMemo(() => {
    const rows = new Map<string, { name: string; email: string; valid: number; minutes: number; waiting: number }>();
    for (const s of inMonth) {
      const row = rows.get(s.tutor_email) || { name: s.tutor_name, email: s.tutor_email, valid: 0, minutes: 0, waiting: 0 };
      if (isValid(s)) {
        row.valid += 1;
        row.minutes += s.duration_minutes;
      } else if (hasStarted(s)) row.waiting += 1;
      rows.set(s.tutor_email, row);
    }
    return Array.from(rows.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [inMonth]);

  const shiftMonth = (by: number) => setMonth((m) => {
    const d = new Date(m.year, m.month + by, 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  if (problem) {
    return (
      <main className={styles.page}>
        <section className={styles.card} style={{ textAlign: 'center' }}>
          <CalendarCheck size={32} color="var(--primary)" aria-hidden="true" />
          <h1 className={styles.title}>Tutoring attendance</h1>
          <p className={styles.lead}>{problem.message}</p>
          <div className={styles.actions} style={{ justifyContent: 'center' }}>
            {problem.status === 401 ? (
              <Link href="/auth?redirect=/tutoring/attendance" className="btn btn-primary btn-sm">Sign in</Link>
            ) : problem.status === 403 ? (
              <Link href="/tutoring" className="btn btn-primary btn-sm">About 1-on-1 tutoring</Link>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={load}>Try again</button>
            )}
          </div>
        </section>
      </main>
    );
  }

  if (!data) {
    return (
      <main className={styles.page}>
        <p className={styles.lead} role="status">Loading attendance…</p>
      </main>
    );
  }

  const isStaff = data.role !== 'student';

  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1 className={styles.title}>Tutoring attendance</h1>
          <p className={styles.lead}>
            A class counts only when <strong>both the student and the tutor</strong> tick it. Each of you ticks your own box, from your own
            account, once the class has started. When both have ticked, the class is valid and can’t be changed.
          </p>
        </div>
        <div className={styles.actions}>
          {isStaff && (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm((v) => !v)} aria-expanded={showForm}>
              {showForm ? <X size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
              <span>{showForm ? 'Close' : 'Add a class'}</span>
            </button>
          )}
          <button type="button" className="btn btn-secondary btn-sm" onClick={load}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
      </header>

      {notice && (
        <p role="status" className={notice.tone === 'ok' ? styles.noticeOk : styles.noticeError}>
          {notice.text}
          <button type="button" aria-label="Dismiss message" className={styles.dismiss} onClick={() => setNotice(null)}><X size={14} /></button>
        </p>
      )}

      {isStaff && showForm && (
        <form className={styles.card} onSubmit={create} aria-label="Add a class">
          <h2 className={styles.sectionTitle}>Add a class</h2>
          {data.students.length === 0 ? (
            <p className={styles.muted}>
              No students have an approved 1-on-1 tutoring request yet. Approve a request on the{' '}
              <Link href="/admin/access" className={styles.link}>registration desk</Link> first.
            </p>
          ) : (
            <>
              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Student</span>
                  <select required value={form.student_email} onChange={(e) => setForm({ ...form, student_email: e.target.value })}>
                    <option value="">Choose a student</option>
                    {data.students.map((s) => (
                      <option key={s.email} value={s.email}>{s.name}{s.track_name ? ` · ${s.track_name}` : ''}</option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span>Date</span>
                  <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </label>
                <label className={styles.field}>
                  <span>Start time</span>
                  <input type="time" required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                </label>
                <label className={styles.field}>
                  <span>Length</span>
                  <select value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })}>
                    {[30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m === 60 ? '1 hour' : m > 60 ? `${m / 60} hours` : `${m} minutes`}</option>)}
                  </select>
                </label>
                <label className={`${styles.field} ${styles.wide}`}>
                  <span>Topic (optional)</span>
                  <input type="text" maxLength={200} value={form.topic} placeholder="For example: loops and lists" onChange={(e) => setForm({ ...form, topic: e.target.value })} />
                </label>
              </div>
              <p className={styles.muted}>Times are in your own time zone. You will be the tutor for this class.</p>
              <div className={styles.actions}>
                <button type="submit" className="btn btn-primary btn-sm" disabled={busyId === 'new'}>{busyId === 'new' ? 'Adding…' : 'Add class'}</button>
              </div>
            </>
          )}
        </form>
      )}

      <div className={styles.monthBar}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => shiftMonth(-1)} aria-label="Previous month"><ChevronLeft size={16} /></button>
        <h2 className={styles.monthLabel} aria-live="polite">{monthLabel}</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => shiftMonth(1)} aria-label="Next month"><ChevronRight size={16} /></button>
      </div>

      <section className={styles.card} aria-labelledby="summary-title">
        <h2 id="summary-title" className={styles.sectionTitle}>
          {data.role === 'student' ? 'Your valid classes' : 'Valid classes per student'}
        </h2>
        {byStudent.length === 0 ? (
          <p className={styles.muted}>No classes in {monthLabel}.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table} data-testid="attendance-summary">
              <thead>
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col" className={styles.num}>Month</th>
                  <th scope="col" className={styles.num}>Hours</th>
                  <th scope="col" className={styles.num}>Waiting</th>
                  {weeks.map((w) => <th scope="col" key={w.start} className={styles.num}>Week {w.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {byStudent.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      {r.name}
                      {r.track && <span className={styles.sub}>{r.track}</span>}
                    </th>
                    <td className={`${styles.num} ${styles.total}`}>{r.valid}</td>
                    <td className={styles.num}>{hours(r.minutes)}</td>
                    <td className={styles.num}>{r.waiting}</td>
                    {r.perWeek.map((n, i) => <td key={i} className={styles.num}>{n}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className={styles.muted}>Weeks run Monday to Sunday. Only valid classes are counted; “Waiting” is classes that have started but are not yet confirmed by both.</p>
      </section>

      {data.role === 'admin' && byTutor.length > 0 && (
        <section className={styles.card} aria-labelledby="tutor-title">
          <h2 id="tutor-title" className={styles.sectionTitle}>Valid classes per tutor (for payment)</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table} data-testid="attendance-tutors">
              <thead>
                <tr>
                  <th scope="col">Tutor</th>
                  <th scope="col" className={styles.num}>Valid classes</th>
                  <th scope="col" className={styles.num}>Hours</th>
                  <th scope="col" className={styles.num}>Waiting</th>
                </tr>
              </thead>
              <tbody>
                {byTutor.map((r) => (
                  <tr key={r.email}>
                    <th scope="row">{r.name}<span className={styles.sub}>{r.email}</span></th>
                    <td className={`${styles.num} ${styles.total}`}>{r.valid}</td>
                    <td className={styles.num}>{hours(r.minutes)}</td>
                    <td className={styles.num}>{r.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section aria-labelledby="classes-title">
        <h2 id="classes-title" className={styles.sectionTitle}>Classes in {monthLabel}</h2>
        {inMonth.length === 0 ? (
          <div className={styles.emptyState}>
            <NoClassesArt style={{ maxWidth: '170px', margin: '0 auto 0.5rem' }} />
            <p className={styles.muted}>{isStaff ? 'No classes yet. Use “Add a class” to create one.' : 'Your tutor has not added any classes for this month yet.'}</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {inMonth.map((s) => {
              const st = status(s);
              const mySide = data.me.email === s.student_email ? 'student' : data.me.email === s.tutor_email ? 'tutor' : null;
              const locked = isValid(s);
              const canRemove = (data.role === 'admin' || (mySide === 'tutor' && !locked));
              return (
                <li key={s.id} className={styles.session} data-testid="attendance-session">
                  <div className={styles.sessionHead}>
                    <div>
                      <p className={styles.when}><Clock size={14} aria-hidden="true" /> {formatWhen(s.starts_at)} · {s.duration_minutes} min</p>
                      <p className={styles.who}>
                        {data.role === 'student' ? `Tutor: ${s.tutor_name}` : `${s.student_name} · Tutor: ${s.tutor_name}`}
                      </p>
                      {s.topic && <p className={styles.muted}>{s.topic}</p>}
                    </div>
                    <span className={st.tone === 'ok' ? styles.badgeOk : st.tone === 'wait' ? styles.badgeWait : styles.badgeMuted}>
                      {st.tone === 'ok' && <CheckCircle2 size={13} aria-hidden="true" />} {st.label}
                    </span>
                  </div>
                  <div className={styles.checks}>
                    <Check
                      who="Student"
                      stamp={s.student_confirmed_at}
                      editable={mySide === 'student' && !locked}
                      started={hasStarted(s)}
                      busy={busyId === s.id}
                      onChange={(v) => confirm(s, v)}
                    />
                    <Check
                      who="Tutor"
                      stamp={s.tutor_confirmed_at}
                      editable={mySide === 'tutor' && !locked}
                      started={hasStarted(s)}
                      busy={busyId === s.id}
                      onChange={(v) => confirm(s, v)}
                    />
                    {canRemove && (
                      <button type="button" className={styles.remove} onClick={() => remove(s)} disabled={busyId === s.id} aria-label={`Remove the class on ${formatWhen(s.starts_at)}`}>
                        <Trash2 size={14} aria-hidden="true" /> Remove
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}

/** One side's confirmation: a checkbox for the person whose side it is, a read-only state for everyone else. */
function Check({ who, stamp, editable, started, busy, onChange }: {
  who: 'Student' | 'Tutor';
  stamp: string | null;
  editable: boolean;
  started: boolean;
  busy: boolean;
  onChange: (confirmed: boolean) => void;
}) {
  if (editable) {
    return (
      <label className={`${styles.check} ${stamp ? styles.checkDone : ''}`}>
        <input type="checkbox" checked={!!stamp} disabled={busy || (!stamp && !started)} onChange={(e) => onChange(e.target.checked)} />
        <span>
          <strong>{who}: </strong>
          {stamp ? `confirmed ${formatStamp(stamp)}` : started ? 'I confirm this class took place' : 'You can confirm once the class starts'}
        </span>
      </label>
    );
  }
  return (
    <p className={`${styles.check} ${stamp ? styles.checkDone : ''}`}>
      {stamp ? <CheckCircle2 size={16} color="var(--accent-emerald)" aria-hidden="true" /> : <span className={styles.emptyBox} aria-hidden="true" />}
      <span><strong>{who}: </strong>{stamp ? `confirmed ${formatStamp(stamp)}` : 'not confirmed yet'}</span>
    </p>
  );
}
