'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import qrcode from 'qrcode-generator';
import Link from 'next/link';
import {
  BookOpen,
  Award,
  CheckCircle2,
  ArrowRight,
  Download,
  X,
  GraduationCap,
  ShieldCheck,
  FileText,
  Video,
  Timer,
  Check,
  PlayCircle,
  User,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Course, Profile, LearningCheckpoint } from '@/types';
import { ENROLLMENTS_EVENT, PROGRESS_EVENT, LocalDataService, authedFetch } from '@/lib/supabase/client';
import { formatTimeMMSS } from '@/lib/utils';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import StudentRecordModal from '@/components/student/StudentRecordModal';
import AccessGuard from '@/components/auth/AccessGuard';
import { FreePassNotice } from '@/components/freePass/FreePassBanner';
import styles from './dashboard.module.css';
import { EmptyCoursesArt } from '@/components/illustrations';

export default function StudentDashboardPage() {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<{ course: Course; stats: { totalLessons: number; completedLessons: number; percentage: number } }[]>([]);
  const [selectedCertificateCourse, setSelectedCertificateCourse] = useState<Course | null>(null);
  // Server verification for the open certificate: 'none' = this course has no final test,
  // 'missing' = no pass recorded on the server for this learner
  const [verification, setVerification] = useState<
    | { status: 'loading' | 'none' | 'missing' }
    | { status: 'ready'; url: string; code: string; passedAt: string; score: number | null }
  >({ status: 'loading' });
  const [linkCopied, setLinkCopied] = useState(false);
  const verificationUrl = verification.status === 'ready' ? verification.url : '';
  // QR code of the verification link, for the printed certificate
  const verificationQrSvg = useMemo(() => {
    if (!verificationUrl) return '';
    const qr = qrcode(0, 'M');
    qr.addData(verificationUrl);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }, [verificationUrl]);

  useEffect(() => {
    const examId = selectedCertificateCourse?.final_exam_id;
    setLinkCopied(false);
    if (!selectedCertificateCourse) return;
    if (!examId) {
      setVerification({ status: 'none' });
      return;
    }
    let cancelled = false;
    setVerification({ status: 'loading' });
    authedFetch('/api/certificates')
      .then((res) => (res.ok ? res.json() : { certificates: [] }))
      .then(({ certificates }) => {
        if (cancelled) return;
        const found = (certificates || []).find((c: { exam_id: string }) => c.exam_id === examId);
        setVerification(
          found
            ? { status: 'ready', code: found.code, url: `${window.location.origin}/verify/${found.code}`, passedAt: found.passed_at, score: found.score }
            : { status: 'missing' }
        );
      })
      .catch(() => !cancelled && setVerification({ status: 'missing' }));
    return () => {
      cancelled = true;
    };
  }, [selectedCertificateCourse]);
  const [lastCheckpoint, setLastCheckpoint] = useState<LearningCheckpoint | null>(null);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [autoPrintRecord, setAutoPrintRecord] = useState(false);

  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    if (!user) return;

    // Load last accessed checkpoint for quick resumption
    const checkpoint = LocalDataService.getLastAccessedLesson(user.id);
    setLastCheckpoint(checkpoint);

    // Background sync progress from Supabase
    LocalDataService.fetchProgressFromSupabase(user.id).then(() => {
      const updatedCp = LocalDataService.getLastAccessedLesson(user.id);
      if (updatedCp) setLastCheckpoint(updatedCp);
    });

    // Re-read when an approval arrives from the server or the course list changes
    const loadEnrolled = () => {
      const latestUser = LocalDataService.getCurrentUser() || user;
      setCurrentUser(latestUser);
      const enrolledIds = LocalDataService.getMyCourseIds(latestUser);
      const allCourses = LocalDataService.getCourses();
      setEnrolledCourses(
        enrolledIds
          .map((id) => allCourses.find((c) => c.id === id))
          .filter((c): c is Course => !!c)
          .map((course) => ({ course, stats: LocalDataService.getCourseStats(course.id, latestUser.id) }))
      );
    };
    loadEnrolled();
    // Fetch the latest registrar decisions, so a course approved since the
    // last visit (or on another device) shows up straight away
    LocalDataService.syncFromServer().then(loadEnrolled);
    // Course outlines (no lesson content) are enough for progress and certificates
    LocalDataService.loadCourseCatalog().then(loadEnrolled);
    const events = [ENROLLMENTS_EVENT, PROGRESS_EVENT, 'storage', 'reactjav-courses-updated'];
    events.forEach((e) => window.addEventListener(e, loadEnrolled));
    return () => events.forEach((e) => window.removeEventListener(e, loadEnrolled));
  }, []);

  const totalCompletedLessons = enrolledCourses.reduce((acc, curr) => acc + curr.stats.completedLessons, 0);
  const userIdForCerts = currentUser?.id || '';
  const certStatuses = enrolledCourses.map((c) => ({
    course: c.course,
    cert: LocalDataService.getCertificateStatus(c.course, userIdForCerts, c.stats),
  }));
  const totalCertificates = certStatuses.filter((c) => c.cert.earned).length;
  const finalTestsPassed = certStatuses.filter((c) => c.course.final_exam_id && c.cert.finalTestPassed).length;
  const isStaff = currentUser?.role === 'instructor' || currentUser?.role === 'admin' || currentUser?.role === 'super_admin';
  const roleLabel =
    currentUser?.role === 'instructor' ? 'Instructor'
      : currentUser?.role === 'admin' ? 'Admin'
        : currentUser?.role === 'super_admin' ? 'Super admin'
          : null;
  const openRecord = (print: boolean) => {
    setAutoPrintRecord(print);
    setIsRecordModalOpen(true);
  };

  const stats = [
    { icon: <BookOpen size={20} color="var(--primary)" aria-hidden="true" />, value: enrolledCourses.length, label: enrolledCourses.length === 1 ? 'Course' : 'Courses' },
    { icon: <CheckCircle2 size={20} color="var(--accent-emerald)" aria-hidden="true" />, value: totalCompletedLessons, label: 'Lessons completed' },
    { icon: <Timer size={20} color="var(--accent-amber)" aria-hidden="true" />, value: finalTestsPassed, label: 'Final tests passed' },
    { icon: <Award size={20} color="var(--accent-purple)" aria-hidden="true" />, value: totalCertificates, label: totalCertificates === 1 ? 'Certificate' : 'Certificates' },
  ];

  return (
    <AccessGuard level="authenticated" pageTitle="Your dashboard">
      <div className={`container ${styles.page}`}>
        {/* Welcome */}
        <section className={styles.welcome}>
          <div className={styles.welcomeTop}>
            <img
              src={currentUser?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser?.full_name || currentUser?.email || 'Student')}`}
              alt=""
              className={styles.avatar}
            />
            <div className={styles.welcomeText}>
              <h1 className={styles.title}>
                Welcome back{currentUser?.full_name ? `, ${currentUser.full_name.split(' ')[0]}` : ''}!
                {roleLabel && <span className="badge badge-primary" style={{ marginLeft: '0.6rem', verticalAlign: 'middle' }}>{roleLabel}</span>}
              </h1>
              {currentUser?.role === 'student' ? (
                <PassStatusLine user={currentUser} />
              ) : (
                <p className={styles.lead}>Your own courses and progress are below. Course tools are in the Instructor studio.</p>
              )}
            </div>
          </div>

          <FreePassNotice />

          <div className={styles.actions}>
            {isStaff && (
              <Link href="/instructor" className="btn btn-primary btn-sm" style={{ gap: '0.45rem' }}>
                <GraduationCap size={15} aria-hidden="true" />
                <span>Instructor studio</span>
              </Link>
            )}
            <button type="button" onClick={() => openRecord(false)} className={`btn btn-sm ${isStaff ? 'btn-secondary' : 'btn-primary'}`} style={{ gap: '0.45rem' }}>
              <FileText size={15} aria-hidden="true" />
              <span>My learning record</span>
            </button>
            <Link href="/profile" className="btn btn-secondary btn-sm" style={{ gap: '0.45rem' }}>
              <User size={15} aria-hidden="true" />
              <span>Edit profile</span>
            </Link>
          </div>

          <ul className={styles.stats} aria-label="Your progress">
            {stats.map((s) => (
              <li key={s.label} className={styles.stat}>
                {s.icon}
                <div>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Continue where you left off */}
        {lastCheckpoint && (
          <section className={styles.resume} aria-label="Continue where you left off">
            <div className={styles.resumeText}>
              <span className={styles.eyebrow}>Continue where you left off</span>
              <h2 className={styles.resumeTitle}>{lastCheckpoint.lesson_title}</h2>
              <span className={styles.muted}>
                {lastCheckpoint.course_title}
                {lastCheckpoint.last_position_seconds > 0 && !lastCheckpoint.is_completed && (
                  <> · stopped at {formatTimeMMSS(lastCheckpoint.last_position_seconds)}</>
                )}
              </span>
            </div>
            <Link href={`/learn/${lastCheckpoint.course_id}/${lastCheckpoint.lesson_id}`} className="btn btn-primary" style={{ gap: '0.5rem' }}>
              <PlayCircle size={18} aria-hidden="true" />
              <span>Continue</span>
            </Link>
          </section>
        )}

        {/* 1-on-1 tutoring */}
        {currentUser?.tutoring_enrolled && (() => {
          const tutoringTrack = ACADEMY_TRACKS.find((t) => t.id === currentUser?.tutoring_track_id) || ACADEMY_TRACKS[0];
          return (
            <section className={styles.tutoring} aria-label="1-on-1 tutoring">
              <div className={styles.tutoringHead}>
                <div>
                  <div className={styles.tags}>
                    <span className="badge badge-emerald">1-on-1 tutoring</span>
                    {currentUser.tutoring_learner_name && currentUser.tutoring_learner_name !== currentUser.full_name && (
                      <span className={styles.muted}>Learner: {currentUser.tutoring_learner_name}</span>
                    )}
                    {currentUser.tutoring_frequency && (
                      <span className={styles.muted}>Lessons: {currentUser.tutoring_frequency}</span>
                    )}
                  </div>
                  <h2 className={styles.sectionTitle}>Your track: {tutoringTrack.name}</h2>
                  <p className={styles.lead}>{tutoringTrack.description}</p>
                </div>
                <div className={styles.actions} style={{ marginTop: 0 }}>
                  <Link href="/live" className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
                    <Video size={15} aria-hidden="true" />
                    <span>Live sessions</span>
                  </Link>
                  <Link href="/tutoring/attendance" className="btn btn-secondary btn-sm">Attendance</Link>
                  <Link href="/intranet" className="btn btn-secondary btn-sm">Campus Intranet</Link>
                </div>
              </div>
              <h3 className={styles.smallTitle}>Topics in your track</h3>
              <ol className={styles.topics}>
                {tutoringTrack.syllabus.map((topic: string, idx: number) => (
                  <li key={idx}>
                    <span className={styles.topicNumber}>{idx + 1}</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })()}

        {/* My courses */}
        <section aria-labelledby="my-courses">
          <div className={styles.sectionHead}>
            <h2 id="my-courses" className={styles.sectionTitle}>My courses</h2>
            <Link href="/courses" className="btn btn-secondary btn-sm">Browse courses</Link>
          </div>

          {enrolledCourses.length > 0 ? (
            <div className={styles.courseGrid}>
              {enrolledCourses.map(({ course, stats }) => {
                const targetLessonId = LocalDataService.getNextOrLastLessonId(course.id, currentUser?.id || '');
                const cert = LocalDataService.getCertificateStatus(course, currentUser?.id || '', stats);
                const isCompleted = cert.earned;
                const awaitingFinalTest = cert.lessonsComplete && !cert.finalTestPassed;
                // A course locks when the student's pass ends (earned certificates stay)
                const locked = !LocalDataService.hasCourseAccess(currentUser, course);
                const passEnded = locked && !!LocalDataService.getExpiredPass(currentUser);

                return (
                  <article key={course.id} className={`glass-card ${styles.courseCard}`} data-testid="dashboard-course">
                    <div className={styles.courseImage}>
                      <img src={course.thumbnail_url} alt="" />
                      <span className={styles.courseBadge}>
                        {isCompleted ? (
                          <span className="badge badge-emerald">Completed</span>
                        ) : locked ? (
                          <span className="badge badge-amber">{passEnded ? 'Pass ended' : 'Pass needed'}</span>
                        ) : awaitingFinalTest ? (
                          <span className="badge badge-primary">Final test next</span>
                        ) : stats.completedLessons > 0 ? (
                          <span className="badge badge-primary">In progress</span>
                        ) : (
                          <span className="badge badge-primary">Not started</span>
                        )}
                      </span>
                    </div>

                    <div className={styles.courseBody}>
                      <h3 className={styles.courseTitle}>{course.title}</h3>
                      <div>
                        <div className={styles.progressLabel}>
                          <span>{stats.completedLessons} of {stats.totalLessons} lessons</span>
                          <strong>{stats.percentage}%</strong>
                        </div>
                        <div className="progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={stats.percentage} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-fill" style={{ width: `${stats.percentage}%` }} />
                        </div>
                      </div>

                      <div className={styles.courseButtons}>
                        {locked ? (
                          <Link href={`/subscribe?courseId=${course.id}`} className="btn btn-sm btn-primary">
                            <span>{passEnded ? 'Renew your pass' : 'Get a pass'}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        ) : awaitingFinalTest && course.final_exam_id ? (
                          <>
                            <Link href={`/cbt/${course.final_exam_id}`} className="btn btn-primary btn-sm">
                              <Award size={15} aria-hidden="true" />
                              <span>Take the final test</span>
                            </Link>
                            <Link href={`/learn/${course.id}/${targetLessonId}`} className="btn btn-secondary btn-sm">Review</Link>
                          </>
                        ) : isCompleted ? (
                          <>
                            <button type="button" onClick={() => setSelectedCertificateCourse(course)} className="btn btn-success btn-sm">
                              <Award size={15} aria-hidden="true" />
                              <span>View certificate</span>
                            </button>
                            <Link href={`/learn/${course.id}/${targetLessonId}`} className="btn btn-secondary btn-sm">Review</Link>
                          </>
                        ) : (
                          <Link href={`/learn/${course.id}/${targetLessonId}`} className="btn btn-sm btn-primary">
                            <span>{stats.completedLessons > 0 ? 'Continue' : 'Start the course'}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={`glass-card ${styles.empty}`}>
              <EmptyCoursesArt style={{ maxWidth: '200px', margin: '0 auto 0.75rem' }} />
              <h3 className={styles.smallTitle}>You haven&apos;t started a course yet</h3>
              <p className={styles.muted} style={{ margin: '0 0 1.25rem' }}>Pick a course to begin. Your progress will show here.</p>
              <Link href="/courses" className="btn btn-primary">Browse courses</Link>
            </div>
          )}
        </section>

      {/* Completion Certificate Modal */}
      {selectedCertificateCourse && createPortal(
        <div className="certificate-print-overlay modal-overlay" style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 500,
          padding: 'clamp(0.75rem, 3vw, 1.5rem)',
          overflowY: 'auto',
        }}>
          {/* Printing shows only the certificate, on one landscape page, without the buttons */}
          <style>{`
            .certificate-print-only { display: none; }
            @media print {
              @page { size: A4 landscape; margin: 12mm; }
              body > *:not(.certificate-print-overlay) { display: none !important; }
              html, body { background: #ffffff !important; }
              .certificate-print-overlay {
                position: static !important;
                display: block !important;
                padding: 0 !important;
                background: #ffffff !important;
                overflow: visible !important;
              }
              .certificate-sheet {
                --text-primary: #0f172a;
                --text-secondary: #334155;
                --text-muted: #64748b;
                --border-subtle: #cbd5e1;
                --border-accent: #94a3b8;
                max-width: none !important;
                margin: 0 !important;
                padding: 1.75rem 2.5rem !important;
                background: #ffffff !important;
                box-shadow: none !important;
                animation: none !important;
                break-inside: avoid;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              .certificate-sheet .no-print { display: none !important; }
              .certificate-print-only { display: flex; }
            }
          `}</style>
          <div className="glass-card animate-fade-in certificate-sheet" style={{
            width: '100%',
            maxWidth: '750px',
            margin: 'auto', // centred when it fits, scrollable from the top when it doesn't
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)',
            border: '2px solid color-mix(in srgb, var(--primary) 50%, transparent)',
            padding: 'clamp(2rem, 5vw, 3rem) clamp(1rem, 4vw, 2.5rem)',
            position: 'relative',
            textAlign: 'center',
            boxShadow: 'var(--shadow-xl)',
          }}>
            <button aria-label="Close certificate"
              className="no-print"
              onClick={() => setSelectedCertificateCourse(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>

            {/* Certificate Header */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'var(--grad-primary)',
              margin: '0 auto 1.25rem',
              boxShadow: 'var(--shadow-md)',
            }}>
              <GraduationCap size={32} color="#ffffff" />
            </div>

            <span style={{
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-purple)',
              fontWeight: 700,
              display: 'block',
              marginBottom: '0.5rem',
            }}>
              Certificate of Completion
            </span>

            <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              ReactJav AI Academy
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              This certifies that
            </p>

            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              borderBottom: '2px dashed var(--border-accent)',
              paddingBottom: '0.75rem',
              margin: '0 auto 1.5rem',
              maxWidth: '450px',
            }}>
              {currentUser?.full_name}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '540px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
              has completed every lesson of{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{selectedCertificateCourse.title}</strong>
              {selectedCertificateCourse.final_exam_id ? ' and passed its final test' : ''}.
            </p>

            {/* Date and ID come from the server record of the final test pass; nothing is shown without one */}
            {verification.status === 'ready' && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '1.5rem',
                marginBottom: '2rem',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}>
                <div>
                  <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {new Date(verification.passedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                  <span>Date issued</span>
                </div>
                <div>
                  <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                    {verification.code.split('.').pop()}
                  </span>
                  <span>Certificate ID</span>
                </div>
              </div>
            )}

            {/* Printed verification link with QR code (print only) */}
            {verification.status === 'ready' && (
              <div
                className="certificate-print-only"
                data-testid="certificate-print-verification"
                style={{
                  alignItems: 'center',
                  gap: '1.25rem',
                  textAlign: 'left',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '1rem',
                }}
              >
                <div
                  aria-label="QR code for the verification link"
                  role="img"
                  style={{ width: '88px', height: '88px', flexShrink: 0 }}
                  dangerouslySetInnerHTML={{ __html: verificationQrSvg }}
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    Verify this certificate
                  </div>
                  <div style={{ marginBottom: '0.3rem' }}>
                    Scan the code or visit this link to confirm this certificate with ReactJav AI Academy:
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-primary)', wordBreak: 'break-all' }}>
                    {verification.url}
                  </div>
                </div>
              </div>
            )}

            {/* Verification link */}
            <div
              data-testid="certificate-verification"
              className="no-print"
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: '0.75rem',
                padding: '0.9rem 1rem',
                marginBottom: '1.5rem',
                textAlign: 'left',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                <ShieldCheck size={16} color="var(--accent-emerald)" aria-hidden="true" />
                <span>Verify this certificate</span>
              </div>
              {verification.status === 'loading' && <p style={{ margin: 0 }}>Checking our records...</p>}
              {verification.status === 'none' && (
                <p style={{ margin: 0 }}>This course has no final test, so its certificate can&apos;t be verified online.</p>
              )}
              {verification.status === 'missing' && (
                <p style={{ margin: 0 }}>
                  We can&apos;t find your final test pass in our records yet, so there is no check link.
                  Make sure you&apos;re signed in, then take the final test again; the link will appear here.
                </p>
              )}
              {verification.status === 'ready' && (
                <>
                  <p style={{ margin: '0 0 0.6rem' }}>
                    Anyone can confirm this certificate with this link. Add it to your CV or LinkedIn profile.
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <code style={{ flex: '1 1 240px', minWidth: 0, wordBreak: 'break-all', fontSize: '0.75rem', padding: '0.45rem 0.6rem', borderRadius: '0.5rem', background: 'var(--bg-surface-elevated)', color: 'var(--text-primary)' }}>
                      {verification.url}
                    </code>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        navigator.clipboard?.writeText(verification.url).then(() => setLinkCopied(true), () => setLinkCopied(false));
                      }}
                    >
                      {linkCopied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{linkCopied ? 'Copied' : 'Copy link'}</span>
                    </button>
                    <a href={verification.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <ExternalLink size={14} />
                      <span>Open</span>
                    </a>
                  </div>
                </>
              )}
            </div>

            <div className="no-print" style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button
                onClick={() => window.print()}
                className="btn btn-primary"
              >
                <Download size={16} />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

        {/* Student Academic Record & Transcript Modal */}
        <StudentRecordModal
          isOpen={isRecordModalOpen}
          onClose={() => setIsRecordModalOpen(false)}
          autoPrint={autoPrintRecord}
        />
      </div>
    </AccessGuard>
  );
}

/** One line about the student's course pass: active until, awaiting confirmation, or ended. */
function PassStatusLine({ user }: { user: Profile }) {
  const [, setVersion] = useState(0);
  useEffect(() => {
    const refresh = () => setVersion((v) => v + 1);
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);
  const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const active = LocalDataService.getActivePass(user);
  const pending = LocalDataService.getPendingPass(user);
  const ended = LocalDataService.getExpiredPass(user);
  const style: React.CSSProperties = { fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 };
  if (active) {
    return (
      <p data-testid="pass-status" style={style}>
        Your {active.name.toLowerCase()} is active until <strong style={{ color: 'var(--text-primary)' }}>{day(active.expires_at)}</strong>.{' '}
        <Link href="/subscribe" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Extend it</Link>
      </p>
    );
  }
  if (pending) {
    return <p data-testid="pass-status" style={style}>Your {pending.plan_name.toLowerCase()} is waiting for us to confirm your bank transfer, usually within one working day.</p>;
  }
  if (ended) {
    return (
      <p data-testid="pass-status" style={style}>
        Your {ended.name.toLowerCase()} ended on {day(ended.expires_at)}.{' '}
        <Link href="/subscribe" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Renew it</Link> to unlock your courses again.
      </p>
    );
  }
  return (
    <p data-testid="pass-status" style={style}>
      <Link href="/subscribe" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Get a course pass</Link> to unlock every course, with its final test and certificate.
    </p>
  );
}
