'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Printer, X } from 'lucide-react';
import { Course, Profile, CBTAttempt } from '@/types';
import { ENROLLMENTS_EVENT, PROGRESS_EVENT, LocalDataService } from '@/lib/supabase/client';

interface StudentRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Show only this course. */
  specificCourseId?: string;
  /** Open the print dialog as soon as the record is shown. */
  autoPrint?: boolean;
}

interface CourseRow {
  course: Course;
  stats: { totalLessons: number; completedLessons: number; percentage: number };
}

const dateFmt: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };

const th: React.CSSProperties = { padding: '0.6rem 0.75rem', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'left' };
const td: React.CSSProperties = { padding: '0.65rem 0.75rem', fontSize: '0.88rem', borderTop: '1px solid var(--border-subtle)', verticalAlign: 'top' };

/**
 * The learner's own record of their progress on the site: courses, final tests
 * and certificates. It can be printed or saved as a PDF. It is not an official
 * transcript; each certificate has its own verification link on the dashboard.
 */
export default function StudentRecordModal({ isOpen, onClose, specificCourseId, autoPrint = false }: StudentRecordModalProps) {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [rows, setRows] = useState<CourseRow[]>([]);
  const [attempts, setAttempts] = useState<CBTAttempt[]>([]);
  // Parents pass a new function each render; keep the latest without re-running the effect
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    if (!user) return;

    const load = () => {
      const allCourses = LocalDataService.getCourses();
      const ids = specificCourseId ? [specificCourseId] : LocalDataService.getEnrollments(user.id);
      setRows(
        ids
          .map((id) => allCourses.find((c) => c.id === id))
          .filter((c): c is Course => !!c)
          .map((course) => ({ course, stats: LocalDataService.getCourseStats(course.id, user.id) }))
      );
      setAttempts(LocalDataService.getCBTAttempts(user.id));
    };
    load();
    // The course outlines are enough here; pages without them fetch the small catalog
    let active = true;
    LocalDataService.loadCourseCatalog().then(() => {
      if (active) load();
    });
    window.addEventListener(ENROLLMENTS_EVENT, load);
    window.addEventListener(PROGRESS_EVENT, load);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKey);

    const timer = autoPrint ? setTimeout(() => window.print(), 600) : null;
    return () => {
      active = false;
      window.removeEventListener(ENROLLMENTS_EVENT, load);
      window.removeEventListener(PROGRESS_EVENT, load);
      window.removeEventListener('keydown', onKey);
      if (timer) clearTimeout(timer);
    };
  }, [isOpen, autoPrint, specificCourseId]);

  if (!isOpen || !currentUser) return null;

  const examIds = new Set(rows.map((r) => r.course.final_exam_id).filter(Boolean));
  const shownAttempts = (specificCourseId ? attempts.filter((a) => examIds.has(a.exam_id)) : attempts)
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 25);

  const courseInfo = rows.map(({ course, stats }) => {
    const cert = LocalDataService.getCertificateStatus(course, currentUser.id, stats);
    const best = attempts
      .filter((a) => course.final_exam_id && a.exam_id === course.final_exam_id)
      .reduce<number | null>((max, a) => (max === null || a.score > max ? a.score : max), null);
    return { course, stats, cert, best };
  });

  const lessonsDone = rows.reduce((sum, r) => sum + r.stats.completedLessons, 0);
  const certificates = courseInfo.filter((c) => c.cert.earned).length;
  const testsPassed = courseInfo.filter((c) => c.course.final_exam_id && c.cert.finalTestPassed).length;
  const singleCourse = specificCourseId ? rows[0]?.course : undefined;

  const summary = [
    { label: specificCourseId ? 'Course' : 'Courses', value: rows.length },
    { label: 'Lessons completed', value: lessonsDone },
    { label: 'Final tests passed', value: testsPassed },
    { label: 'Certificates', value: certificates },
  ];

  return (
    <>
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          .printable-record-overlay,
          .printable-record-overlay * {
            visibility: visible !important;
          }
          .printable-record-overlay {
            position: absolute !important;
            inset: 0 auto auto 0 !important;
            width: 100% !important;
            padding: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
          }
          .printable-sheet {
            box-shadow: none !important;
            border: none !important;
            max-width: 100% !important;
            background: #ffffff !important;
            color: #0f172a !important;
          }
          .printable-sheet * {
            color: #0f172a !important;
            border-color: #cbd5e1 !important;
          }
          .no-print {
            display: none !important;
          }
          @page {
            size: A4 portrait;
            margin: 14mm;
          }
        }
      `}</style>

      <div
        className="printable-record-overlay modal-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Learning record"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 7, 12, 0.85)',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          padding: 'clamp(0.75rem, 2vw, 2rem) clamp(0.5rem, 1.5vw, 1rem) 3rem',
        }}
      >
        <div
          className="printable-sheet"
          style={{
            width: '100%',
            maxWidth: '860px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div
            className="no-print"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.85rem 1.25rem',
              background: 'var(--bg-surface-elevated)',
              borderBottom: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Your learning record</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" onClick={() => window.print()} className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
                <Printer size={15} aria-hidden="true" /> Print or save as PDF
              </button>
              <button type="button" onClick={onClose} className="btn btn-secondary btn-sm" aria-label="Close">
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div style={{ padding: 'clamp(1.25rem, 4vw, 2.5rem)' }}>
            <header style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.35rem' }}>
                ReactJav AI Academy
              </p>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.75rem' }}>
                Learning record{singleCourse ? `: ${singleCourse.title}` : ''}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <span><strong style={{ color: 'var(--text-primary)' }}>{currentUser.full_name || 'Student'}</strong></span>
                {currentUser.email && <span>{currentUser.email}</span>}
                <span>Date: {new Date().toLocaleDateString('en-GB', dateFmt)}</span>
              </div>
              {currentUser.tutoring_enrolled && currentUser.tutoring_track_name && (
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.5rem 0 0' }}>
                  1-on-1 tutoring track: {currentUser.tutoring_track_name}
                </p>
              )}
            </header>

            <section aria-label="Summary" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
              {summary.map((s) => (
                <div key={s.label} style={{ border: '1px solid var(--border-subtle)', borderRadius: '0.75rem', padding: '0.85rem 1rem' }}>
                  <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{s.label}</span>
                </div>
              ))}
            </section>

            <section aria-label="Courses" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.75rem' }}>Courses</h3>
              {courseInfo.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No courses started yet.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', minWidth: '560px', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
                    <thead style={{ color: 'var(--text-muted)' }}>
                      <tr>
                        <th style={th}>Course</th>
                        <th style={th}>Lessons</th>
                        <th style={th}>Final test</th>
                        <th style={th}>Certificate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courseInfo.map(({ course, stats, cert, best }) => (
                        <tr key={course.id}>
                          <td style={{ ...td, fontWeight: 600 }}>{course.title}</td>
                          <td style={td}>
                            {stats.completedLessons} of {stats.totalLessons} ({stats.percentage}%)
                          </td>
                          <td style={td}>
                            {!course.final_exam_id
                              ? 'No final test'
                              : cert.finalTestPassed
                                ? `Passed${best !== null ? ` (best score ${best}%)` : ''}`
                                : best !== null
                                  ? `Not passed yet (best score ${best}%)`
                                  : 'Not taken yet'}
                          </td>
                          <td style={td}>{cert.earned ? 'Earned' : 'Not yet'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section aria-label="Final test attempts" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.75rem' }}>Final test attempts</h3>
              {shownAttempts.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No final tests taken yet.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', minWidth: '520px', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
                    <thead style={{ color: 'var(--text-muted)' }}>
                      <tr>
                        <th style={th}>Test</th>
                        <th style={th}>Date</th>
                        <th style={th}>Score</th>
                        <th style={th}>Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shownAttempts.map((a) => (
                        <tr key={a.id}>
                          <td style={td}>{a.exam_title}</td>
                          <td style={td}>{new Date(a.created_at).toLocaleDateString('en-GB', dateFmt)}</td>
                          <td style={td}>{a.score}%</td>
                          <td style={td}>{a.passed ? 'Passed' : 'Not passed'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0, borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              This record shows your progress on the ReactJav website on the date above. It is not an official academic
              transcript. Each certificate has its own verification link, shown with the certificate on your dashboard.
              Final test attempts are listed from this browser.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
