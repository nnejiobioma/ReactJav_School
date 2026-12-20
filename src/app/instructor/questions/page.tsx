'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Mail, MessageSquare, Pencil, RefreshCw, Search, Trash2, X } from 'lucide-react';
import type { ManagedLessonQuestion } from '@/types';
import AccessGuard from '@/components/auth/AccessGuard';
import { deleteLessonQuestion, fetchManagedQuestions, saveQuestionAnswer } from '@/lib/questionsClient';
import { timeAgo } from '@/lib/utils';

/**
 * Questions page: every student question on every lesson, for instructors and
 * admins to answer in one place. Answers show on the lesson for every student,
 * and the student who asked is emailed the first answer.
 *
 * Links: ?course=…&lesson=… shows one lesson's questions; ?focus=<id> opens one question.
 */

type StatusFilter = 'unanswered' | 'answered' | 'all';

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.25rem 1.5rem',
};
const fieldLabel: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.3rem' };
const select: React.CSSProperties = { width: '100%' };

const fullDate = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function QuestionsManager() {
  const params = useSearchParams();
  const focusId = params.get('focus') || '';
  const [questions, setQuestions] = useState<ManagedLessonQuestion[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [status, setStatus] = useState<StatusFilter>('unanswered');
  const [courseId, setCourseId] = useState(params.get('course') || '');
  const [lessonId, setLessonId] = useState(params.get('lesson') || '');
  const [student, setStudent] = useState('');
  const [search, setSearch] = useState('');
  // The question whose answer box is open, and its draft
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [rowError, setRowError] = useState<{ id: string; message: string } | null>(null);
  const [notice, setNotice] = useState('');
  const focusHandled = useRef(false);

  const load = useCallback(async () => {
    setLoadError('');
    const res = await fetchManagedQuestions();
    if (res.ok) setQuestions(res.questions);
    else {
      setLoadError(res.error);
      setQuestions((prev) => prev ?? []);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Opened from an email or a lesson: show that question with its answer box open
  useEffect(() => {
    if (!questions || !focusId || focusHandled.current) return;
    const q = questions.find((x) => x.id === focusId);
    if (!q) return;
    focusHandled.current = true;
    setStatus('all');
    setCourseId('');
    setLessonId('');
    setStudent('');
    setSearch('');
    setEditingId(q.id);
    setDraft(q.answer || '');
    setTimeout(() => document.getElementById(`question-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }, [questions, focusId]);

  const list = useMemo(() => questions || [], [questions]);
  const unansweredCount = list.filter((q) => !q.answer).length;

  const courses = useMemo(() => {
    const m = new Map<string, string>();
    list.forEach((q) => m.set(q.course_id, q.course_title));
    return [...m.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [list]);

  const students = useMemo(() => {
    const m = new Map<string, string>();
    list.forEach((q) => {
      const key = q.user_email || `name:${q.user_name}`;
      if (!m.has(key)) m.set(key, q.user_email ? `${q.user_name} (${q.user_email})` : q.user_name);
    });
    return [...m.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [list]);

  const lessonTitle = lessonId ? list.find((q) => q.lesson_id === lessonId)?.lesson_title : undefined;

  const shown = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return list.filter(
      (q) =>
        (status === 'all' || (status === 'answered' ? !!q.answer : !q.answer)) &&
        (!courseId || q.course_id === courseId) &&
        (!lessonId || q.lesson_id === lessonId) &&
        (!student || (q.user_email || `name:${q.user_name}`) === student) &&
        (!needle ||
          [q.user_name, q.user_email, q.question, q.answer || '', q.lesson_title, q.course_title].some((t) => t.toLowerCase().includes(needle)))
    );
  }, [list, status, courseId, lessonId, student, search]);

  const openEditor = (q: ManagedLessonQuestion) => {
    setRowError(null);
    setEditingId(q.id);
    setDraft(q.answer || '');
  };

  const saveAnswer = async (q: ManagedLessonQuestion) => {
    const answer = draft.trim();
    if (!answer) {
      setRowError({ id: q.id, message: 'Write an answer first.' });
      return;
    }
    setBusyId(q.id);
    setRowError(null);
    const res = await saveQuestionAnswer(q.id, answer);
    setBusyId(null);
    if (!res.ok) {
      setRowError({ id: q.id, message: res.error });
      return;
    }
    setQuestions(res.questions);
    setEditingId(null);
    const willEmail = !q.answer && !!q.user_email && !q.answer_emailed_at;
    setNotice(willEmail ? `Answer saved. ${q.user_name} will be emailed the answer.` : 'Answer saved.');
  };

  const removeAnswer = async (q: ManagedLessonQuestion) => {
    if (!window.confirm('Remove this answer? The question will show as unanswered again.')) return;
    setBusyId(q.id);
    const res = await saveQuestionAnswer(q.id, '');
    setBusyId(null);
    if (!res.ok) return setRowError({ id: q.id, message: res.error });
    setQuestions(res.questions);
    setEditingId(null);
    setNotice('Answer removed.');
  };

  const remove = async (q: ManagedLessonQuestion) => {
    if (!window.confirm(`Delete this question from ${q.user_name}? Students will no longer see it.`)) return;
    setBusyId(q.id);
    const res = await deleteLessonQuestion(q.id);
    setBusyId(null);
    if (!res.ok) return setRowError({ id: q.id, message: res.error });
    setQuestions(res.questions);
    setNotice('Question deleted.');
  };

  const clearFilters = () => {
    setCourseId('');
    setLessonId('');
    setStudent('');
    setSearch('');
  };
  const filtered = !!(courseId || lessonId || student || search);

  const renderQuestion = (q: ManagedLessonQuestion) => {
    const editing = editingId === q.id;
    const busy = busyId === q.id;
    return (
      <article
        key={q.id}
        id={`question-${q.id}`}
        data-testid="managed-question"
        style={{
          ...card,
          display: 'grid',
          gap: '0.75rem',
          ...(q.id === focusId ? { border: '1px solid var(--primary)' } : {}),
          boxShadow: q.id === focusId ? '0 0 0 2px color-mix(in srgb, var(--primary) 35%, transparent)' : undefined,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <span>{q.course_title}</span>
            <span aria-hidden="true"> › </span>
            <Link href={`/learn/${encodeURIComponent(q.course_id)}/${encodeURIComponent(q.lesson_id)}`} style={{ color: 'var(--primary)' }}>
              {q.lesson_title}
            </Link>
          </div>
          {q.answer ? (
            <span className="badge" style={{ fontSize: '0.75rem', background: 'color-mix(in srgb, var(--success) 15%, transparent)', color: 'var(--success)' }}>
              Answered
            </span>
          ) : (
            <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>Waiting for an answer</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem 1rem', flexWrap: 'wrap', alignItems: 'baseline', fontSize: '0.88rem' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{q.user_name}</strong>
          {q.user_email ? (
            <a href={`mailto:${q.user_email}`} style={{ color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Mail size={13} aria-hidden="true" /> {q.user_email}
            </a>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>(no email recorded)</span>
          )}
          <span title={fullDate(q.asked_at)} style={{ color: 'var(--text-muted)' }}>{timeAgo(q.asked_at)}</span>
        </div>

        <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{q.question}</p>

        {q.answer && !editing && (
          <div style={{ padding: '0.75rem 1rem', background: 'color-mix(in srgb, var(--primary) 8%, transparent)', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
              Answer by <strong style={{ color: 'var(--text-secondary)' }}>{q.answered_by || 'Instructor'}</strong>
              {q.answered_at && <span title={fullDate(q.answered_at)}> · {timeAgo(q.answered_at)}</span>}
            </div>
            <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: 1.55, whiteSpace: 'pre-wrap', fontSize: '0.92rem' }}>{q.answer}</p>
          </div>
        )}

        {editing && (
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <label htmlFor={`answer-${q.id}`} style={fieldLabel}>
              {q.answer ? 'Edit the answer' : 'Your answer'}
            </label>
            <textarea
              id={`answer-${q.id}`}
              className="form-input"
              rows={5}
              maxLength={5000}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a clear answer. Every student on this lesson will see it."
              autoFocus
            />
            {!q.answer && q.user_email && !q.answer_emailed_at && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{q.user_name} will be emailed your answer.</span>
            )}
          </div>
        )}

        {rowError?.id === q.id && (
          <p role="alert" style={{ margin: 0, color: 'var(--accent-red, #dc2626)', fontSize: '0.85rem' }}>{rowError.message}</p>
        )}

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {editing ? (
            <>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => saveAnswer(q)} disabled={busy} style={{ gap: '0.35rem' }}>
                <CheckCircle2 size={14} aria-hidden="true" /> {busy ? 'Saving…' : 'Save answer'}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)} disabled={busy}>
                Cancel
              </button>
              {q.answer && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => removeAnswer(q)} disabled={busy}>
                  Remove answer
                </button>
              )}
            </>
          ) : (
            <button type="button" className={`btn ${q.answer ? 'btn-secondary' : 'btn-primary'} btn-sm`} onClick={() => openEditor(q)} style={{ gap: '0.35rem' }}>
              <Pencil size={14} aria-hidden="true" /> {q.answer ? 'Edit answer' : 'Answer'}
            </button>
          )}
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => remove(q)} disabled={busy} style={{ gap: '0.35rem', marginLeft: 'auto' }}>
            <Trash2 size={14} aria-hidden="true" /> Delete
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="container" style={{ padding: '3rem 1.25rem 5rem', maxWidth: '980px' }}>
      <Link href="/instructor" className="btn btn-secondary btn-sm" style={{ gap: '0.4rem', marginBottom: '1.5rem' }}>
        <ArrowLeft size={15} aria-hidden="true" /> Instructor Studio
      </Link>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
        <div style={{ maxWidth: '640px' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.6rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <MessageSquare size={30} aria-hidden="true" color="var(--primary)" /> Student questions
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            Questions students ask on lessons, from every course. Answers show on the lesson for every student, and the student who
            asked is emailed the first answer.
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={load} style={{ gap: '0.4rem' }}>
          <RefreshCw size={14} aria-hidden="true" /> Refresh
        </button>
      </header>

      {/* Status tabs */}
      <div role="tablist" aria-label="Show questions" style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {(
          [
            ['unanswered', `Unanswered (${unansweredCount})`],
            ['answered', `Answered (${list.length - unansweredCount})`],
            ['all', `All (${list.length})`],
          ] as [StatusFilter, string][]
        ).map(([value, text]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={status === value}
            onClick={() => setStatus(value)}
            className={`btn btn-sm ${status === value ? 'btn-primary' : 'btn-secondary'}`}
          >
            {text}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.85rem', marginBottom: '1.25rem' }}>
        <div>
          <label htmlFor="filter-course" style={fieldLabel}>Course</label>
          <select
            id="filter-course"
            className="form-input"
            style={select}
            value={courseId}
            onChange={(e) => {
              setCourseId(e.target.value);
              setLessonId('');
            }}
          >
            <option value="">All courses</option>
            {courses.map(([id, title]) => (
              <option key={id} value={id}>{title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-student" style={fieldLabel}>Student</label>
          <select id="filter-student" className="form-input" style={select} value={student} onChange={(e) => setStudent(e.target.value)}>
            <option value="">All students</option>
            {students.map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-search" style={fieldLabel}>Search</label>
          <div style={{ position: 'relative' }}>
            <Search size={15} aria-hidden="true" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="filter-search"
              className="form-input"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name, email or words"
              style={{ width: '100%', paddingLeft: '2.1rem' }}
            />
          </div>
        </div>
      </div>

      {(lessonId || filtered) && (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1rem', fontSize: '0.85rem' }}>
          {lessonId && (
            <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: 'var(--bg-surface-elevated)', color: 'var(--text-secondary)' }}>
              Lesson: {lessonTitle || lessonId}
              <button type="button" aria-label="Show every lesson" onClick={() => setLessonId('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 0, display: 'flex' }}>
                <X size={13} />
              </button>
            </span>
          )}
          {filtered && (
            <button type="button" onClick={clearFilters} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.85rem', textDecoration: 'underline' }}>
              Clear filters
            </button>
          )}
        </div>
      )}

      {notice && (
        <p role="status" style={{ margin: '0 0 1rem', color: 'var(--success)', fontSize: '0.9rem' }}>{notice}</p>
      )}
      {loadError && (
        <p role="alert" style={{ margin: '0 0 1rem', color: 'var(--accent-red, #dc2626)' }}>{loadError}</p>
      )}

      {questions === null ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading questions…</p>
      ) : shown.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', color: 'var(--text-muted)' }}>
          {list.length === 0
            ? 'No student has asked a question yet.'
            : status === 'unanswered' && !filtered && !lessonId
              ? 'Every question has an answer. Well done!'
              : 'No questions match these filters.'}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Showing {shown.length} {shown.length === 1 ? 'question' : 'questions'}
          </p>
          {shown.map(renderQuestion)}
        </div>
      )}
    </div>
  );
}

export default function QuestionsPage() {
  return (
    <AccessGuard level="instructor" pageTitle="Student questions">
      <Suspense fallback={<div className="container" style={{ padding: '3rem 1.25rem' }}>Loading…</div>}>
        <QuestionsManager />
      </Suspense>
    </AccessGuard>
  );
}
