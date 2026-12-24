'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import { ENROLLMENTS_EVENT, PROGRESS_EVENT, LocalDataService } from '@/lib/supabase/client';
import styles from './CareerPaths.module.css';

export type PathCourse = {
  id: string;
  slug: string;
  title: string;
  final_exam_id?: string;
  optional?: boolean;
};

type Status = 'done' | 'test' | 'started' | 'enrolled' | 'todo';
type Row = PathCourse & { status: Status; percentage: number };

const LABEL: Record<Status, string> = {
  done: 'Certificate earned',
  test: 'Lessons done · final test next',
  started: 'In progress',
  enrolled: 'Not started yet',
  todo: 'Not enrolled',
};

/**
 * A signed-in learner's progress through a career path: each course's status
 * from their own lessons, final tests and certificates, and how many of the
 * required courses are complete. Visitors who are not signed in see a prompt.
 */
export default function PathProgress({ pathTitle, courses }: { pathTitle: string; courses: PathCourse[] }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const load = () => {
      const user = LocalDataService.getCurrentUser();
      if (!user || user.id === 'guest') {
        setSignedIn(false);
        return;
      }
      setSignedIn(true);
      const mine = new Set(LocalDataService.getMyCourseIds(user));
      setRows(
        courses.map((c) => {
          const stats = LocalDataService.getCourseStats(c.id, user.id);
          const cert = LocalDataService.getCertificateStatus(c, user.id, stats);
          const status: Status = cert.earned && stats.totalLessons > 0
            ? 'done'
            : cert.lessonsComplete && stats.totalLessons > 0
              ? 'test'
              : stats.completedLessons > 0
              ? 'started'
              : mine.has(c.id)
                ? 'enrolled'
                : 'todo';
          return { ...c, status, percentage: stats.percentage };
        })
      );
    };
    load();
    // Lesson outlines are needed to count progress; re-read once they arrive
    LocalDataService.loadCourseCatalog().then(load).catch(() => undefined);
    const events = [ENROLLMENTS_EVENT, PROGRESS_EVENT, 'storage', 'reactjav-courses-updated'];
    events.forEach((e) => window.addEventListener(e, load));
    return () => events.forEach((e) => window.removeEventListener(e, load));
  }, [courses]);

  if (signedIn === null) return null;

  if (!signedIn) {
    return (
      <div className={`glass-card ${styles.progressCard}`}>
        <h2 className={styles.progressTitle}>Track your progress</h2>
        <p className={styles.muted}>Sign in to see which courses on this path you have finished and what to do next.</p>
        <div className={styles.actions}>
          <Link href="/auth?mode=signup" className="btn btn-primary btn-sm">Create a free account</Link>
          <Link href="/auth?mode=signin" className="btn btn-secondary btn-sm">Sign in</Link>
        </div>
      </div>
    );
  }

  if (!rows) return null;
  const required = rows.filter((r) => !r.optional);
  const done = required.filter((r) => r.status === 'done').length;
  const percent = required.length ? Math.round((done / required.length) * 100) : 0;
  const complete = required.length > 0 && done === required.length;
  const next = required.find((r) => r.status !== 'done');

  return (
    <div className={`glass-card ${styles.progressCard}`} aria-labelledby="path-progress-title">
      <h2 id="path-progress-title" className={styles.progressTitle}>Your progress</h2>
      {complete ? (
        <p className={styles.completeNote}>
          <Award size={18} aria-hidden="true" /> You have completed the {pathTitle} path. Well done!
        </p>
      ) : (
        <p className={styles.muted}>
          {done} of {required.length} required courses complete
        </p>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-label={`${pathTitle} path progress`}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <ul className={styles.progressList}>
        {rows.map((r) => (
          <li key={r.id} className={styles.progressRow} data-status={r.status}>
            {r.status === 'done' ? (
              <CheckCircle2 size={18} aria-hidden="true" className={styles.iconDone} />
            ) : r.status === 'started' || r.status === 'test' ? (
              <PlayCircle size={18} aria-hidden="true" className={styles.iconStarted} />
            ) : (
              <Circle size={18} aria-hidden="true" className={styles.iconTodo} />
            )}
            <Link href={`/courses/${r.slug}`} className={styles.progressCourse}>
              {r.title}
              {r.optional && <span className={styles.optionalTag}>Optional</span>}
            </Link>
            <span className={styles.progressStatus}>
              {r.status === 'started' ? `${LABEL.started} · ${r.percentage}%` : LABEL[r.status]}
            </span>
          </li>
        ))}
      </ul>
      {next && (
        <div className={styles.actions}>
          <Link href={`/courses/${next.slug}`} className="btn btn-primary btn-sm">
            {next.status === 'test' ? 'Take the final test' : next.status === 'started' ? 'Continue' : 'Next'}: {next.title}
          </Link>
        </div>
      )}
      {complete && (
        <div className={styles.actions}>
          <Link href="/dashboard" className="btn btn-success btn-sm">View your certificates</Link>
        </div>
      )}
    </div>
  );
}
