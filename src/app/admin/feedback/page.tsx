'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Mail, MessageSquareText, RefreshCw, RotateCcw, Star, Ticket } from 'lucide-react';
import AccessGuard from '@/components/auth/AccessGuard';
import { LocalDataService } from '@/lib/supabase/client';
import { FEEDBACK_CATEGORIES, FEEDBACK_LABEL, type FeedbackCategory, type FeedbackItem } from '@/lib/feedback';
import fp from '@/components/freePass/freePass.module.css';
import styles from '@/components/feedback/feedback.module.css';

type StatusFilter = 'new' | 'done' | 'all';

const when = (iso: string) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Admins: everything learners sent with the Feedback button, newest first. */
export default function AdminFeedbackPage() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<StatusFilter>('new');
  const [category, setCategory] = useState<FeedbackCategory | 'all'>('all');

  const load = useCallback(async () => {
    setLoading(true);
    const res = await LocalDataService.fetchFeedback();
    setItems(res.items);
    setError(res.error || null);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const mark = async (item: FeedbackItem, next: 'new' | 'done') => {
    setItems((list) => list.map((f) => (f.id === item.id ? { ...f, status: next } : f)));
    const res = await LocalDataService.setFeedbackStatus(item.id, next);
    if (!res.success) {
      setError(res.error || 'The change was not saved.');
      setItems((list) => list.map((f) => (f.id === item.id ? { ...f, status: item.status } : f)));
    }
  };

  const shown = useMemo(
    () => items.filter((f) => (status === 'all' || f.status === status) && (category === 'all' || f.category === category)),
    [items, status, category]
  );
  const newCount = items.filter((f) => f.status === 'new').length;
  const rated = items.filter((f) => f.rating);
  const average = rated.length ? rated.reduce((s, f) => s + (f.rating || 0), 0) / rated.length : null;

  return (
    <AccessGuard level="admin" pageTitle="Learner feedback">
      <div className="container" style={{ padding: '2.5rem 1rem 5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className={fp.eyebrow}>
              <MessageSquareText size={14} aria-hidden="true" /> Admin
            </span>
            <h1 className={fp.title} style={{ marginBottom: '0.4rem' }}>
              Learner feedback
            </h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {items.length} in total, {newCount} new
              {average != null ? `, average rating ${average.toFixed(1)} out of 5 (${rated.length} rated)` : ''}.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Link href="/admin/access" className="btn btn-secondary btn-sm">
              <Ticket size={15} /> Registrar desk
            </Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={load} disabled={loading}>
              <RefreshCw size={15} className={loading ? fp.spin : undefined} /> Refresh
            </button>
          </div>
        </div>

        <div className={styles.toolbar} role="group" aria-label="Show">
          {(['new', 'done', 'all'] as StatusFilter[]).map((s) => (
            <button
              key={s}
              type="button"
              className={`${styles.filter} ${status === s ? styles.filterOn : ''}`}
              aria-pressed={status === s}
              onClick={() => setStatus(s)}
            >
              {s === 'new' ? `New (${newCount})` : s === 'done' ? 'Dealt with' : 'All'}
            </button>
          ))}
          <span style={{ width: 1, height: 24, background: 'var(--border-subtle)', margin: '0 0.25rem' }} aria-hidden="true" />
          <button
            type="button"
            className={`${styles.filter} ${category === 'all' ? styles.filterOn : ''}`}
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            Every type
          </button>
          {FEEDBACK_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`${styles.filter} ${category === c ? styles.filterOn : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {FEEDBACK_LABEL[c]}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" style={{ color: 'var(--danger)', fontWeight: 600 }}>
            {error}
          </p>
        )}
        {!loading && shown.length === 0 && (
          <div className={fp.card} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Nothing to show here.
          </div>
        )}

        <div style={{ display: 'grid', gap: '0.85rem' }}>
          {shown.map((f) => (
            <article key={f.id} className={`${fp.card} ${styles.item} ${f.status === 'done' ? styles.itemDone : ''}`}>
              <div className={styles.itemHead}>
                <strong style={{ color: 'var(--text-primary)' }}>{FEEDBACK_LABEL[f.category]}</strong>
                <span>{when(f.created_at)}</span>
                <span>
                  {f.user_name} ({f.user_email})
                </span>
                {f.has_free_pass && <span className="badge badge-indigo">Free pass</span>}
                {f.rating ? (
                  <span aria-label={`${f.rating} out of 5`} style={{ display: 'inline-flex', gap: 1 }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={14} color="#f59e0b" fill={n <= (f.rating || 0) ? '#f59e0b' : 'transparent'} />
                    ))}
                  </span>
                ) : null}
              </div>
              <p className={styles.itemMessage}>{f.message}</p>
              {(f.course_title || f.lesson_title || f.page) && (
                <div className={styles.itemHead}>
                  {f.course_title && <span>Course: {f.course_title}</span>}
                  {f.lesson_title && <span>Lesson: {f.lesson_title}</span>}
                  {f.page && (
                    <Link href={f.page} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Page: {f.page} <ExternalLink size={12} />
                    </Link>
                  )}
                </div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {f.status === 'new' ? (
                  <button type="button" className="btn btn-success btn-sm" onClick={() => mark(f, 'done')}>
                    <CheckCircle2 size={15} /> Mark as dealt with
                  </button>
                ) : (
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => mark(f, 'new')}>
                    <RotateCcw size={15} /> Mark as new
                  </button>
                )}
                <a
                  href={`mailto:${f.user_email}?subject=${encodeURIComponent('About your feedback to ReactJav AI Academy')}`}
                  className="btn btn-outline btn-sm"
                >
                  <Mail size={15} /> Reply by email
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AccessGuard>
  );
}
