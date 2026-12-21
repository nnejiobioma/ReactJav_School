'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, BookOpen, CheckCircle2, FileText, Loader2, MessageSquareText, Send, Star } from 'lucide-react';
import type { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { FEEDBACK_CATEGORIES, FEEDBACK_LABEL, FEEDBACK_PATH, type FeedbackCategory } from '@/lib/feedback';
import fp from '@/components/freePass/freePass.module.css';
import styles from '@/components/feedback/feedback.module.css';

const MAX = 3000;
const HINT: Record<FeedbackCategory, string> = {
  problem: 'What were you trying to do, what happened, and what did you expect? Mention the device and browser if you can.',
  idea: 'What would make the academy better for you?',
  content: 'Which part of the lesson is wrong, unclear or missing? Quote the sentence if you can.',
  praise: 'What did you like? It helps us know what to keep.',
};

/** A site path to go back to, or null (never another website). */
const safePath = (v: string | null) => (v && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(FEEDBACK_PATH) ? v.slice(0, 300) : null);

export default function FeedbackForm() {
  const params = useSearchParams();
  const from = safePath(params.get('from'));
  const course = (params.get('course') || '').slice(0, 200);
  const lesson = (params.get('lesson') || '').slice(0, 200);
  const typeParam = params.get('type');

  const [user, setUser] = useState<Profile | null>(null);
  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory>(
    FEEDBACK_CATEGORIES.find((c) => c === typeParam) || (lesson ? 'content' : 'problem')
  );
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMounted(true);
    const read = () => {
      const u = LocalDataService.getCurrentUser();
      setUser(u && u.id !== 'guest' ? u : null);
    };
    read();
    window.addEventListener('storage', read);
    return () => window.removeEventListener('storage', read);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 5) {
      setError('Please write a few words about it.');
      return;
    }
    setBusy(true);
    setError(null);
    const result = await LocalDataService.sendFeedback({
      category,
      message: message.trim(),
      ...(rating ? { rating } : {}),
      ...(from ? { page: from } : {}),
      ...(course ? { course_title: course } : {}),
      ...(lesson ? { lesson_title: lesson } : {}),
    });
    setBusy(false);
    if (!result.success) {
      setError(result.message);
      return;
    }
    setSent(true);
  };

  const here = `${FEEDBACK_PATH}?${params.toString()}`;
  const backLink = from ? (
    <Link href={from} className="btn btn-outline">
      <ArrowLeft size={16} /> Back to where I was
    </Link>
  ) : null;

  let body: React.ReactNode;
  if (!mounted) {
    body = <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>;
  } else if (!user) {
    body = (
      <>
        <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
          Please sign in to send feedback, so we can reply to you and keep out spam.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link href={`/auth?mode=signin&redirect=${encodeURIComponent(here)}`} className="btn btn-primary">
            Sign in
          </Link>
          <Link href={`/auth?mode=signup&redirect=${encodeURIComponent(here)}`} className="btn btn-outline">
            Create a free account
          </Link>
        </div>
      </>
    );
  } else if (sent) {
    body = (
      <div role="status">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem', fontSize: '1.35rem', color: 'var(--text-primary)' }}>
          <CheckCircle2 size={22} color="#10b981" /> Thank you!
        </h2>
        <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>
          Your feedback has been sent to the team. If we need more details, we will reply to {user.email}.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {backLink}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setSent(false);
              setMessage('');
              setRating(0);
            }}
          >
            Send more feedback
          </button>
        </div>
      </div>
    );
  } else {
    body = (
      <form onSubmit={submit} noValidate>
        {(course || lesson || from) && (
          <div className={styles.context} aria-label="About">
            {course && (
              <span className={styles.chip} title={course}>
                <BookOpen size={13} aria-hidden="true" /> {course}
              </span>
            )}
            {lesson && (
              <span className={styles.chip} title={lesson}>
                <FileText size={13} aria-hidden="true" /> {lesson}
              </span>
            )}
            {!course && !lesson && from && (
              <span className={styles.chip} title={from}>
                Page: {from}
              </span>
            )}
          </div>
        )}

        <fieldset className={styles.choices}>
          <legend className={styles.legend}>What is it about?</legend>
          {FEEDBACK_CATEGORIES.map((c) => (
            <label key={c} className={`${styles.choice} ${category === c ? styles.choiceOn : ''}`}>
              <input type="radio" name="category" value={c} checked={category === c} onChange={() => setCategory(c)} />
              {FEEDBACK_LABEL[c]}
            </label>
          ))}
        </fieldset>

        <div className={styles.legend} id="rating-label">
          How is your experience so far? <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
        </div>
        <div className={styles.stars} role="radiogroup" aria-labelledby="rating-label">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} out of 5`}
              className={styles.star}
              onClick={() => setRating(rating === n ? 0 : n)}
            >
              <Star size={28} color="#f59e0b" fill={n <= rating ? '#f59e0b' : 'transparent'} />
            </button>
          ))}
        </div>

        <label htmlFor="feedback-message" className={styles.legend} style={{ display: 'block' }}>
          Your message
        </label>
        <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{HINT[category]}</p>
        <textarea
          id="feedback-message"
          className={styles.textarea}
          value={message}
          maxLength={MAX}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.25rem 0 1rem' }}>
          {message.length} / {MAX}
        </div>

        {error && (
          <p role="alert" style={{ color: 'var(--danger)', fontWeight: 600, margin: '0 0 1rem' }}>
            {error}
          </p>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" disabled={busy} aria-busy={busy}>
            {busy ? <Loader2 size={16} className={fp.spin} /> : <Send size={16} />}
            {busy ? 'Sending…' : 'Send feedback'}
          </button>
          {backLink}
        </div>
      </form>
    );
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem 5rem', maxWidth: 820 }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <span className={fp.eyebrow}>
          <MessageSquareText size={14} aria-hidden="true" /> Feedback
        </span>
        <h1 className={fp.title}>Report a problem or suggest an improvement</h1>
        <p className={fp.text} style={{ marginBottom: 0 }}>
          We are testing the academy and every message helps. The team reads all feedback.
        </p>
      </div>
      <section className={fp.card} style={{ padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
        {body}
      </section>
    </div>
  );
}
