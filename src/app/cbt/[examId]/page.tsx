'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Timer, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Send,
  HelpCircle,
  X
} from 'lucide-react';
import { CBTExam, CBTAttempt, Course, Profile } from '@/types';
import Link from 'next/link';
import { LocalDataService, authedFetch } from '@/lib/supabase/client';
import AccessGuard from '@/components/auth/AccessGuard';
import { formatTimeMMSS } from '@/lib/utils';
import { applyCBTOrder, createCBTOrder, readLastCBTOrder, saveLastCBTOrder, type CBTOrder } from '@/lib/cbtShuffle';

const STAFF_ROLES = ['admin', 'super_admin', 'instructor'];

interface CourseStatus {
  finished: boolean;
  total: number;
  completed: number;
  missing: string[];
}

/** The server's view of whether this learner finished the test's course. */
async function fetchCourseStatus(examId: string): Promise<CourseStatus | null> {
  try {
    const res = await authedFetch(`/api/cbt/grade?examId=${encodeURIComponent(examId)}`);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default function CBTActiveExamRunnerPage() {
  const params = useParams();
  const router = useRouter();
  const examId = params.examId as string;

  const [exam, setExam] = useState<CBTExam | null>(null);
  // A course's final test needs a current pass (or an approved payment for that course)
  const [lockedCourse, setLockedCourse] = useState<Course | null>(null);
  const [accessCheckFailed, setAccessCheckFailed] = useState(false);
  // A course's final test opens only after every lesson of that course is complete
  const [unfinishedCourse, setUnfinishedCourse] = useState<{ course: Course; completed: number; total: number; nextLessonId?: string } | null>(null);
  // Questions and answer choices are shuffled for every attempt
  const [order, setOrder] = useState<CBTOrder | null>(null);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Exam answers & flags
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());

  const orderedQuestions = useMemo(() => (exam ? applyCBTOrder(exam.questions, order) : []), [exam, order]);

  // Countdown timer state
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Submit confirmation dialog
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);

    const foundExam = LocalDataService.getCBTExamById(examId);
    if (!foundExam) return;
    // Check the course before the test starts: the catalog may not be cached yet on a first visit
    let cancelled = false;
    LocalDataService.loadCourseCatalog()
      .catch(() => [] as Course[])
      .then(async (catalog) => {
        if (cancelled) return;
        const courses = catalog.length ? catalog : LocalDataService.getCourses();
        if (courses.length === 0) {
          // Without the course list the test cannot be checked: do not start it
          setAccessCheckFailed(true);
          return;
        }
        const examCourse = courses.find((c) => c.final_exam_id === foundExam.id);
        if (examCourse ? !LocalDataService.hasCourseAccess(user, examCourse) : !LocalDataService.hasAllCourseAccess(user)) {
          // A test with no course still needs a pass
          setLockedCourse(examCourse || ({ id: '', slug: '', title: foundExam.title } as Course));
          return;
        }

        const isStaff = !!user && STAFF_ROLES.includes(user.role);
        const lessonIds = LocalDataService.getCourseLessonIds(examCourse);
        if (user && examCourse && !isStaff && lessonIds.length > 0) {
          // Lessons finished on another device are fetched first
          const progress = await LocalDataService.fetchProgressFromSupabase(user.id).catch(() => LocalDataService.getProgress(user.id));
          if (cancelled) return;
          const nextLessonId = lessonIds.find((id) => !progress[id]?.is_completed);
          if (nextLessonId) {
            const completed = lessonIds.filter((id) => progress[id]?.is_completed).length;
            setUnfinishedCourse({ course: examCourse, completed, total: lessonIds.length, nextLessonId });
            return;
          }
          // The server grades the test, so it must agree the course is finished
          let status = await fetchCourseStatus(foundExam.id);
          if (status && !status.finished) {
            await LocalDataService.resendCompletedLessons(user.id, status.missing, examCourse.id);
            status = await fetchCourseStatus(foundExam.id);
          }
          if (cancelled) return;
          if (!status) {
            setAccessCheckFailed(true);
            return;
          }
          if (!status.finished) {
            setUnfinishedCourse({ course: examCourse, completed: status.completed, total: status.total, nextLessonId: status.missing[0] });
            return;
          }
        }

        // A new order for every attempt, never the same question order as last time
        const newOrder = createCBTOrder(foundExam.questions, user ? readLastCBTOrder(user.id, foundExam.id) : null);
        if (user) saveLastCBTOrder(user.id, foundExam.id, newOrder);
        setOrder(newOrder);
        setExam(foundExam);
        setSecondsRemaining(foundExam.duration_minutes * 60);
      });
    return () => {
      cancelled = true;
    };
  }, [examId]);

  // Start timer once exam loads
  useEffect(() => {
    if (!exam || secondsRemaining <= 0) return;

    timerRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Timer expired: auto-submit!
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [exam]);

  const handleSelectOption = (optionIndex: number) => {
    if (!exam) return;
    // optionIndex is the choice's original index, which the server grades against
    const currentQ = orderedQuestions[currentIdx].question;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
  };

  const handleClearAnswer = () => {
    if (!exam) return;
    const currentQ = orderedQuestions[currentIdx].question;
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const handleToggleFlag = () => {
    if (!exam) return;
    const currentQ = orderedQuestions[currentIdx].question;
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) {
        next.delete(currentQ.id);
      } else {
        next.add(currentQ.id);
      }
      return next;
    });
  };

  const handleFinalSubmit = async () => {
    if (!exam || !currentUser || isSubmitting) return;
    setIsSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);

    // Graded on the server: the answers are not in this page
    let graded: { score: number; passed: boolean; correct_count: number; total_questions: number; review: CBTAttempt['review'] };
    try {
      // Signed in, so the server can record a pass
      const res = await authedFetch('/api/cbt/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examId: exam.id, answers }),
      });
      if (res.status === 403) {
        setIsSubmitting(false);
        window.alert('Finish every lesson of this course before taking its final test.');
        return;
      }
      if (!res.ok) throw new Error(`status ${res.status}`);
      graded = await res.json();
    } catch (err) {
      console.error('[CBT] Grading failed:', err);
      setIsSubmitting(false);
      window.alert('Your answers could not be submitted. Check your connection and try again — your answers are kept.');
      return;
    }

    const timeSpent = exam.duration_minutes * 60 - secondsRemaining;

    const attemptId = `att_${Date.now()}`;
    const attempt: CBTAttempt = {
      id: attemptId,
      user_id: currentUser.id,
      exam_id: exam.id,
      exam_title: exam.title,
      score: graded.score,
      passed: graded.passed,
      total_questions: graded.total_questions,
      answered_count: Object.keys(answers).length,
      correct_count: graded.correct_count,
      time_spent_seconds: Math.max(timeSpent, 10),
      answers,
      flagged_questions: Array.from(flagged),
      review: graded.review,
      question_order: order?.question_order,
      option_orders: order?.option_orders,
      created_at: new Date().toISOString(),
    };

    LocalDataService.saveCBTAttempt(attempt);
    router.push(`/cbt/results/${attemptId}`);
  };

  const handleAutoSubmit = () => {
    handleFinalSubmit();
  };

  if (accessCheckFailed) {
    return (
      <AccessGuard level="authenticated" pageTitle="CBT Active Examination">
        <div className="container" style={{ padding: '4rem 1.5rem 5rem', maxWidth: '640px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>We could not open this test</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Check your connection and reload the page. Your timer has not started.</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
        </div>
      </AccessGuard>
    );
  }

  if (unfinishedCourse) {
    const { course, completed, total, nextLessonId } = unfinishedCourse;
    return (
      <AccessGuard level="authenticated" pageTitle="CBT Active Examination">
        <div className="container" style={{ padding: '4rem 1.5rem 5rem', maxWidth: '640px' }}>
          <div className="glass-card" style={{ padding: '2.5rem 2rem', textAlign: 'center' }} data-testid="final-test-course-unfinished">
            <h1 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Finish the course first
            </h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
              The final test for <strong>{course.title}</strong> opens once you have completed every lesson of the course.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.75rem' }}>
              {completed} of {total} lessons completed.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={nextLessonId ? `/learn/${course.id}/${nextLessonId}` : `/courses/${course.slug}`} className="btn btn-primary">
                Continue the course
              </Link>
              <Link href="/dashboard" className="btn btn-secondary">
                Go to my dashboard
              </Link>
            </div>
          </div>
        </div>
      </AccessGuard>
    );
  }

  if (lockedCourse) {
    const ended = LocalDataService.getExpiredPass(currentUser);
    return (
      <AccessGuard level="authenticated" pageTitle="CBT Active Examination">
        <div className="container" style={{ padding: '4rem 1.5rem 5rem', maxWidth: '640px' }}>
          <div className="glass-card" style={{ padding: '2.5rem 2rem', textAlign: 'center' }} data-testid="final-test-locked">
            <h1 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              {ended ? 'Your pass has ended' : 'This final test needs a course pass'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              {lockedCourse.id ? (
                <>The final test for <strong>{lockedCourse.title}</strong> is included in a course pass, with every course and its certificate.</>
              ) : (
                <><strong>{lockedCourse.title}</strong> is included in a course pass, with every course and its certificate.</>
              )}{ended ? ' Renew your pass to take it.' : ''}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={lockedCourse.id ? `/subscribe?courseId=${lockedCourse.id}` : '/subscribe'} className="btn btn-primary">
                {ended ? 'Renew your pass' : 'Get a course pass'}
              </Link>
              <Link href={lockedCourse.slug ? `/courses/${lockedCourse.slug}` : '/courses'} className="btn btn-secondary">
                {lockedCourse.slug ? 'About this course' : 'View all courses'}
              </Link>
            </div>
          </div>
        </div>
      </AccessGuard>
    );
  }

  if (!exam) {
    return (
      <AccessGuard level="authenticated" pageTitle="CBT Active Examination">
        <div className="container" style={{ padding: '2rem 1.5rem 5rem', maxWidth: '1000px' }}>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Initializing CBT Hall...</h2>
        </div>
      </AccessGuard>
    );
  }

  const current = orderedQuestions[currentIdx] || orderedQuestions[0];
  const currentQ = current.question;
  const isTimeCritical = secondsRemaining < 180; // < 3 mins remaining
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = exam.questions.length - answeredCount;
  const isFlagged = flagged.has(currentQ.id);

  return (
    <AccessGuard level="authenticated" pageTitle="CBT Active Examination">
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg-surface)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Top CBT Hall Header */}
        <header style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0.75rem 1.5rem',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1400px',
            margin: '0 auto',
            width: '100%',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}>
            {/* Candidate & Exam details */}
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Standardized CBT Examination
              </span>
              <h2 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {exam.title}
              </h2>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                Candidate: {currentUser?.full_name} • Pass Mark: {exam.passing_score_percent}%
              </span>
            </div>

            {/* Center: Live Digital Countdown Timer */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1.25rem',
              borderRadius: '0.75rem',
              background: isTimeCritical ? 'color-mix(in srgb, var(--danger) 20%, transparent)' : 'var(--bg-surface-elevated)',
              border: isTimeCritical ? '2px solid var(--accent-rose)' : '1px solid var(--border-accent)',
              animation: isTimeCritical ? 'pulseGlow 1.5s infinite' : 'none',
            }}>
              <Timer size={22} color={isTimeCritical ? 'var(--accent-rose)' : 'var(--accent-amber)'} />
              <div style={{ textAlign: 'left' }}>
                <span style={{
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)',
                  color: isTimeCritical ? 'var(--danger)' : 'var(--text-primary)',
                  lineHeight: 1,
                  display: 'block',
                }}>
                  {formatTimeMMSS(secondsRemaining)}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Remaining Time
                </span>
              </div>
            </div>

            {/* Right: Submit Button */}
            <button
              onClick={() => setShowSubmitModal(true)}
              className="btn btn-sm"
              style={{
                background: 'var(--grad-emerald)',
                color: '#ffffff',
                boxShadow: 'var(--shadow-md)',
                padding: '0.6rem 1.25rem',
              }}
            >
              <Send size={15} />
              <span>Finish & Submit Test</span>
            </button>
          </div>
        </header>

        {/* Main Examination Hall Content */}
        <div className="cbt-exam-layout">
          {/* Left Column: Current Question Card */}
          <div className="glass-card" style={{ padding: 'clamp(1.25rem, 3vw, 2.5rem)', border: '1px solid var(--border-subtle)' }}>
            {/* Question Sub-header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: '1rem',
              marginBottom: '1.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  background: 'var(--bg-surface-elevated)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-subtle)',
                }}>
                  Question {currentIdx + 1} of {exam.questions.length}
                </span>
                <span className="badge badge-primary">{currentQ.topic}</span>
              </div>

              {/* Flag for Review Button */}
              <button
                onClick={handleToggleFlag}
                className={`btn btn-sm ${isFlagged ? 'btn-secondary' : 'btn-outline'}`}
                style={{
                  borderColor: isFlagged ? 'var(--accent-amber)' : 'var(--border-subtle)',
                  color: isFlagged ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  padding: '0.4rem 0.8rem',
                }}
              >
                <Flag size={14} fill={isFlagged ? 'var(--accent-amber)' : 'none'} />
                <span>{isFlagged ? 'Flagged for Review' : 'Flag for Review'}</span>
              </button>
            </div>

            {/* Question Prompt */}
            <h3 style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1.5,
              marginBottom: '2rem',
            }}>
              {currentQ.question}
            </h3>

            {/* Options (A, B, C, D) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '2.5rem' }}>
              {current.options.map((opt, oIdx) => {
                const letter = String.fromCharCode(65 + oIdx); // A, B, C, D in the order shown
                const isSelected = answers[currentQ.id] === opt.index;

                return (
                  <div
                    key={opt.index}
                    onClick={() => handleSelectOption(opt.index)}
                    style={{
                      padding: '1.1rem 1.25rem',
                      borderRadius: '0.75rem',
                      background: isSelected ? 'color-mix(in srgb, var(--primary) 15%, transparent)' : 'var(--bg-surface)',
                      border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span style={{
                      width: '2rem',
                      height: '2rem',
                      borderRadius: '0.5rem',
                      background: isSelected ? 'var(--primary-strong)' : 'color-mix(in srgb, var(--text-primary) 8%, transparent)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {letter}
                    </span>

                    <span style={{ fontSize: '1rem', color: isSelected ? 'var(--text-primary)' : 'var(--text-primary)', lineHeight: 1.4 }}>
                      {opt.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Question Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <button
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="btn btn-secondary btn-sm"
                style={{ opacity: currentIdx === 0 ? 0.4 : 1 }}
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              {answers[currentQ.id] !== undefined && (
                <button
                  onClick={handleClearAnswer}
                  className="btn btn-outline btn-sm"
                  style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}
                >
                  <RotateCcw size={13} />
                  <span>Clear Option</span>
                </button>
              )}

              <button
                onClick={() => setCurrentIdx((prev) => Math.min(exam.questions.length - 1, prev + 1))}
                disabled={currentIdx === exam.questions.length - 1}
                className="btn btn-primary btn-sm"
                style={{ opacity: currentIdx === exam.questions.length - 1 ? 0.4 : 1 }}
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Question Navigator Palette */}
          <aside className="glass-card" style={{ padding: '1.5rem', position: 'sticky', top: '5.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                Question Palette
              </h4>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                {answeredCount}/{exam.questions.length} answered
              </span>
            </div>

            {/* Question Numbers Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '0.5rem',
              marginBottom: '1.5rem',
            }}>
              {orderedQuestions.map(({ question: q }, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isQFlagged = flagged.has(q.id);
                const isCurrent = idx === currentIdx;

                let bgColor = 'var(--bg-surface)';
                let textColor = 'var(--text-secondary)';
                let borderColor = 'var(--border-subtle)';

                if (isAnswered) {
                  bgColor = 'color-mix(in srgb, var(--success) 20%, transparent)';
                  textColor = 'var(--success)';
                  borderColor = 'color-mix(in srgb, var(--success) 40%, transparent)';
                }

                if (isQFlagged) {
                  bgColor = 'color-mix(in srgb, var(--warning) 20%, transparent)';
                  textColor = 'var(--warning)';
                  borderColor = 'color-mix(in srgb, var(--warning) 50%, transparent)';
                }

                if (isCurrent) {
                  borderColor = 'var(--primary)';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    style={{
                      aspectRatio: '1',
                      borderRadius: '0.5rem',
                      background: bgColor,
                      color: textColor,
                      border: `2px solid ${borderColor}`,
                      cursor: 'pointer',
                      fontWeight: isCurrent ? 800 : 600,
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isCurrent ? 'var(--shadow-md)' : 'none',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Palette Legend */}
            <div style={{
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'color-mix(in srgb, var(--success) 40%, transparent)', border: '1px solid var(--success)' }} />
                <span>Answered ({answeredCount})</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'color-mix(in srgb, var(--warning) 40%, transparent)', border: '1px solid var(--warning)' }} />
                <span>Flagged for Review ({flagged.size})</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }} />
                <span>Unanswered ({unansweredCount})</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Confirmation Submit Modal */}
        {showSubmitModal && (
          <div className="modal-overlay" style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 600,
            padding: '1.5rem',
          }}>
            <div className="glass-card animate-fade-in" style={{
              width: '100%',
              maxWidth: '520px',
              background: 'var(--bg-surface-elevated)',
              border: '2px solid var(--border-accent)',
              padding: '2rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff' }}>Confirm CBT Submission</h3>
                <button aria-label="Close" onClick={() => setShowSubmitModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <X size={20} />
                </button>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                Are you sure you want to conclude and submit your examination? Once submitted, your answers will be locked and graded immediately.
              </p>

              <div style={{
                background: 'var(--bg-surface)',
                borderRadius: '0.75rem',
                padding: '1rem',
                marginBottom: '1.75rem',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.85rem',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total Questions:</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{exam.questions.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Questions Answered:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>{answeredCount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Flagged for Review:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-amber)' }}>{flagged.size}</span>
                </div>
                {unansweredCount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-rose)' }}>
                    <span>Unanswered Questions:</span>
                    <span style={{ fontWeight: 700 }}>{unansweredCount}</span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Return to Test
                </button>
                <button
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="btn btn-primary btn-sm"
                  style={{ background: 'var(--grad-emerald)', color: '#ffffff' }}
                >
                  {isSubmitting ? 'Grading...' : 'Yes, Submit Final Exam'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AccessGuard>
  );
}
