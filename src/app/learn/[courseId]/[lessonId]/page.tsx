'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatTimeMMSS, timeAgo } from '@/lib/utils';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  Circle, 
  Clock,
  BookOpen, 
  MessageSquare, 
  Download, 
  Lock,
  CreditCard,
  GraduationCap, 
  Award, 
  FileText, 
  ShieldCheck,
  Edit3,
  Plus,
  X
} from 'lucide-react';
import { Course, Lesson, Profile, LessonQuestion, LessonResourceItem } from '@/types';
import { askLessonQuestion, fetchLessonQuestions } from '@/lib/questionsClient';
import { ENROLLMENTS_EVENT, LocalDataService } from '@/lib/supabase/client';
import AccessGuard from '@/components/auth/AccessGuard';
import VideoPlayer from '@/components/player/VideoPlayer';
import LessonSidebar from '@/components/player/LessonSidebar';
import QuizRunner from '@/components/quiz/QuizRunner';
import StudentRecordModal from '@/components/student/StudentRecordModal';
import LessonTabEditorModal, { LessonEditorSection } from '@/components/player/LessonTabEditorModal';
import AIFoundationsAssessmentWorkspace from '@/components/course/AIFoundationsAssessmentWorkspace';
import RichContentRenderer from '@/components/common/RichContentRenderer';
import { FreePassCallout } from '@/components/freePass/FreePassBanner';
import { feedbackHref } from '@/lib/feedback';

export default function CoursePlayerPage() {
  const params = useParams();
  const router = useRouter();

  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;

  const [course, setCourse] = useState<Course | null>(null);
  // Only this course is downloaded (not every course); editors open once it has arrived
  const [contentSynced, setContentSynced] = useState(false);
  const [courseMissing, setCourseMissing] = useState(false);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, boolean>>({});
  const [lastPosition, setLastPosition] = useState<number>(0);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(false);
  const [studentNotes, setStudentNotes] = useState<string>('');
  const [notesSaveStatus, setNotesSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [activeTab, setActiveTab] = useState<'summary' | 'notes' | 'qa' | 'resources'>('summary');
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [autoPrintRecord, setAutoPrintRecord] = useState(false);
  const [editingSection, setEditingSection] = useState<LessonEditorSection | null>(null);
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [isSendingQuestion, setIsSendingQuestion] = useState(false);
  const [questionError, setQuestionError] = useState<string | null>(null);
  const [questionSentFor, setQuestionSentFor] = useState<string | null>(null);
  // The lesson's questions and answers, loaded on their own (they aren't part of the course content)
  const [questions, setQuestions] = useState<{ lessonId: string; list: LessonQuestion[] } | null>(null);
  const [questionsLoadError, setQuestionsLoadError] = useState(false);

  const latestPositionRef = useRef<number>(0);
  const isCompletedRef = useRef<boolean>(false);
  const studentNotesRef = useRef<string>('');

  // An approval can arrive after the page loads: re-read the user so the lock re-checks
  const [, setEnrollmentVersion] = useState(0);
  useEffect(() => {
    const refresh = () => {
      setCurrentUser(LocalDataService.getCurrentUser());
      setEnrollmentVersion((v) => v + 1);
    };
    window.addEventListener(ENROLLMENTS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(ENROLLMENTS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  // Load course, progress, and student workspace
  useEffect(() => {
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    if (!user) return;

    let active = true;
    setCourseMissing(false);
    LocalDataService.loadFullCourse(courseId).then((foundCourse) => {
      if (!active) return;
      if (!foundCourse) {
        setCourseMissing(true);
        return;
      }
      setCourse(foundCourse);
      setContentSynced(true);
      // Opening a lesson with a pass enrols the student
      if (!LocalDataService.isEnrolled(user.id, foundCourse.id)) LocalDataService.startCourse(user, foundCourse);

      // Find current lesson (including any nested sub-lessons)
      const allLessons = foundCourse.sections?.flatMap((s) =>
        (s.lessons || []).flatMap((l) => [l, ...(l.sub_lessons || [])])
      ) || [];
      const foundLesson = allLessons.find((l) => l.id === lessonId);
      if (foundLesson) {
        setCurrentLesson(foundLesson);
      } else {
        setCourseMissing(true);
        return;
      }

      // Load cached progress
      const userProg = LocalDataService.getProgress(user.id);
      const map: Record<string, boolean> = {};
      Object.keys(userProg).forEach((lid) => {
        map[lid] = userProg[lid].is_completed;
      });
      setProgressMap(map);

      const savedPos = userProg[lessonId]?.last_position_seconds || 0;
      if (savedPos > 0) {
        setLastPosition(savedPos);
        latestPositionRef.current = savedPos;
        setShowResumeBanner(true);
      }

      // Load student personal notes
      const savedNotes = LocalDataService.getStudentNotes(user.id, lessonId);
      setStudentNotes(savedNotes);
      studentNotesRef.current = savedNotes;

      // Sync from Supabase database to guarantee multi-device state
      LocalDataService.fetchProgressFromSupabase(user.id).then((cloudProg) => {
        if (cloudProg && cloudProg[lessonId]) {
          const cloudPos = cloudProg[lessonId].last_position_seconds || 0;
          if (cloudPos > savedPos) {
            setLastPosition(cloudPos);
            latestPositionRef.current = cloudPos;
            setShowResumeBanner(true);
          }
          if (cloudProg[lessonId].user_notes && !savedNotes) {
            setStudentNotes(cloudProg[lessonId].user_notes || '');
            studentNotesRef.current = cloudProg[lessonId].user_notes || '';
          }
        }
      });
    });
    return () => {
      active = false;
    };
  }, [courseId, lessonId]);

  // This lesson's questions and answers
  useEffect(() => {
    let active = true;
    setQuestionsLoadError(false);
    fetchLessonQuestions(courseId, lessonId).then((res) => {
      if (!active) return;
      if (res.ok) setQuestions({ lessonId, list: res.questions });
      else setQuestionsLoadError(true);
    });
    return () => {
      active = false;
    };
  }, [courseId, lessonId]);

  // Saved edits replace the course shown, but not while an editor is open,
  // so an edit in progress isn't replaced
  const editingRef = useRef(false);
  const reloadLatestCourse = useRef(() => {});
  reloadLatestCourse.current = () => {
    if (editingRef.current) return;
    const latest = LocalDataService.getCourseById(courseId);
    if (!latest) return;
    setCourse(latest);
    const lesson = (latest.sections || [])
      .flatMap((s) => (s.lessons || []).flatMap((l) => [l, ...(l.sub_lessons || [])]))
      .find((l) => l.id === lessonId);
    if (lesson) setCurrentLesson(lesson);
  };
  useEffect(() => {
    const reload = () => reloadLatestCourse.current();
    window.addEventListener('reactjav-courses-updated', reload);
    return () => window.removeEventListener('reactjav-courses-updated', reload);
  }, []);
  // An update that arrived while an editor was open is shown once it closes
  useEffect(() => {
    editingRef.current = editingSection !== null;
    if (editingSection === null) reloadLatestCourse.current();
  }, [editingSection]);

  // Keep refs synchronized for unload save
  useEffect(() => {
    isCompletedRef.current = !!progressMap[lessonId];
  }, [progressMap, lessonId]);

  useEffect(() => {
    latestPositionRef.current = lastPosition;
  }, [lastPosition]);

  useEffect(() => {
    studentNotesRef.current = studentNotes;
  }, [studentNotes]);

  // Automatically save progress checkpoint on window exit / tab navigation
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentUser && lessonId && courseId) {
        LocalDataService.updateLessonProgress(
          currentUser.id,
          lessonId,
          isCompletedRef.current,
          latestPositionRef.current,
          courseId,
          studentNotesRef.current
        );
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      handleBeforeUnload();
    };
  }, [currentUser, lessonId, courseId]);

  if (courseMissing) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>This lesson could not be loaded</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Check your connection and refresh the page, or go back to the courses.
        </p>
        <Link href="/courses" className="btn btn-primary">Browse courses</Link>
      </div>
    );
  }

  if (!course || !currentLesson) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Loading Learning Session...</h2>
      </div>
    );
  }

  // Check instructor, admin, or super admin editing privileges
  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'super_admin' || currentUser?.role === 'instructor';

  // Lesson materials: only what the lesson actually has (no sample content)
  const qaItems = questions?.lessonId === currentLesson.id ? questions.list : [];
  const questionsLoading = questions?.lessonId !== currentLesson.id && !questionsLoadError;
  const manageQuestionsHref = `/instructor/questions?course=${encodeURIComponent(course.id)}&lesson=${encodeURIComponent(currentLesson.id)}`;
  const resources = currentLesson.resources || [];
  const summaryContent = currentLesson.summary || '';
  const tipContent = currentLesson.implementation_tip || '';
  const notesContent = currentLesson.lecture_notes || currentLesson.content || '';

  // Lessons open with a current pass, or with an approved single-course payment (previews are open to all)
  const isFaculty = currentUser?.role === 'admin' || currentUser?.role === 'super_admin' || currentUser?.role === 'instructor';
  const hasAccess = LocalDataService.hasCourseAccess(currentUser, course);
  const expiredPass = hasAccess ? null : LocalDataService.getExpiredPass(currentUser);
  // An approved single-course payment for this course that has ended (shown when there is no ended pass)
  const endedCourse = hasAccess || expiredPass ? null : LocalDataService.getEndedCourseAccess(currentUser, course.id);
  const pendingPass = hasAccess ? null : LocalDataService.getPendingPass(currentUser);
  const isGuest = !currentUser || currentUser.id === 'guest';

  if (!hasAccess && !isFaculty && !currentLesson.is_free_preview) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem 6rem', maxWidth: '640px' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <div style={{
            width: '4.5rem',
            height: '4.5rem',
            borderRadius: '1.25rem',
            background: 'color-mix(in srgb, var(--warning) 12%, transparent)',
            border: '1px solid color-mix(in srgb, var(--warning) 30%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}>
            <Lock size={36} color="var(--accent-amber)" />
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--warning) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--warning) 25%, transparent)',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--warning)',
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            <ShieldCheck size={13} />
            <span>{expiredPass ? 'Pass ended' : endedCourse ? 'Course access ended' : pendingPass ? 'Pass awaiting confirmation' : isGuest ? 'Sign in required' : 'Course pass required'}</span>
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            {expiredPass ? 'Your pass has ended' : endedCourse ? 'Your course access has ended' : 'This lesson is locked'}
          </h2>
          <p data-testid="lesson-lock-message" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 2rem' }}>
            {isGuest
              ? <>Sign in to study <strong>{course.title}</strong>.</>
              : expiredPass
                ? <>Your {expiredPass.name.toLowerCase()} ended on {new Date(expiredPass.expires_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Renew it to continue <strong>{course.title}</strong>. Your progress and certificates are kept.</>
                : endedCourse && !pendingPass
                ? <>Your access to <strong>{course.title}</strong> ended on {new Date(endedCourse.ended).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. A course pass opens it again, along with every other course. Your progress and certificates are kept.</>
                : pendingPass
                  ? <>We have your payment for a {pendingPass.plan_name.toLowerCase()}. <strong>{course.title}</strong> unlocks as soon as the registrar confirms it, usually within one working day.</>
                  : <><strong>{course.title}</strong> is included in a course pass, which unlocks every course, its final test and certificate.</>}
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {!pendingPass && (
              <Link
                href={
                  isGuest
                    ? `/auth?mode=signin&courseId=${course.id}&redirect=${encodeURIComponent(`/learn/${course.id}/${currentLesson.id}`)}`
                    : `/subscribe?courseId=${course.id}`
                }
                className="btn btn-primary"
                style={{ gap: '0.5rem' }}
              >
                <CreditCard size={16} />
                <span>{isGuest ? 'Sign in' : expiredPass ? 'Renew your pass' : 'Get a course pass'}</span>
              </Link>
            )}
            <Link href="/courses" className="btn btn-secondary">
              <span>View all courses</span>
            </Link>
          </div>
          {!pendingPass && !isGuest && (
            <div style={{ maxWidth: '560px', margin: '1.5rem auto 0', textAlign: 'left' }}>
              <FreePassCallout context="course" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // The server sends a paid lesson's content only to people it can confirm have
  // access; this page's copy of the user's access may be older than the server's
  if (currentLesson.content_locked) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>This lesson could not be opened</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
          We could not confirm your access to this lesson. Please sign out and sign in again. If your course pass has
          ended, renew it to continue.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/subscribe" className="btn btn-primary">See course passes</Link>
          <Link href="/dashboard" className="btn btn-secondary">Go to my dashboard</Link>
        </div>
      </div>
    );
  }

  const allLessons = course.sections?.flatMap((s) =>
    (s.lessons || []).flatMap((l) => [l, ...(l.sub_lessons || [])])
  ) || [];
  const currentIdx = allLessons.findIndex((l) => l.id === currentLesson.id);
  const nextLesson = allLessons[currentIdx + 1] || null;
  const prevLesson = allLessons[currentIdx - 1] || null;

  // Find parent lesson if this is a sub-lesson
  const parentLesson = course.sections
    ?.flatMap((s) => s.lessons || [])
    .find((l) => l.sub_lessons?.some((sl) => sl.id === currentLesson.id));

  const isCompleted = !!progressMap[currentLesson.id];

  const handleToggleComplete = (targetLessonId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!currentUser || !course) return;

    const nextState = !progressMap[targetLessonId];
    LocalDataService.updateLessonProgress(currentUser.id, targetLessonId, nextState, lastPosition, course.id, studentNotesRef.current);
    setProgressMap((prev) => ({ ...prev, [targetLessonId]: nextState }));
  };

  const handleTimeUpdate = (currentTime: number) => {
    if (!currentUser || !course) return;
    setLastPosition(currentTime);
    latestPositionRef.current = currentTime;
    // Persist position checkpoint continuously every 3 seconds
    if (Math.floor(currentTime) % 3 === 0) {
      LocalDataService.updateLessonProgress(currentUser.id, currentLesson.id, isCompleted, currentTime, course.id, studentNotesRef.current);
    }
  };

  const handleLessonAutoCompleted = () => {
    if (!currentUser || !course) return;
    LocalDataService.updateLessonProgress(currentUser.id, currentLesson.id, true, lastPosition, course.id, studentNotesRef.current);
    setProgressMap((prev) => ({ ...prev, [currentLesson.id]: true }));
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      router.push(`/learn/${course.id}/${nextLesson.id}`);
    }
  };

  // Save updated lesson materials to course and disk
  const handleSaveLesson = (updatedLesson: Lesson) => {
    if (!course) return;
    if (!contentSynced) {
      alert('The latest course content is still loading. Please try again in a moment.');
      return;
    }
    const newSections = (course.sections || []).map((sec) => {
      let sectionChanged = false;
      const newLessons = (sec.lessons || []).map((l) => {
        if (l.id === updatedLesson.id) {
          sectionChanged = true;
          return updatedLesson;
        }
        if (l.sub_lessons && l.sub_lessons.some((sl) => sl.id === updatedLesson.id)) {
          sectionChanged = true;
          return {
            ...l,
            sub_lessons: l.sub_lessons.map((sl) => (sl.id === updatedLesson.id ? updatedLesson : sl)),
          };
        }
        return l;
      });
      return sectionChanged ? { ...sec, lessons: newLessons } : sec;
    });

    const updatedCourse: Course = {
      ...course,
      sections: newSections,
    };

    LocalDataService.saveCourse(updatedCourse);
    setCourse(updatedCourse);
    setCurrentLesson(updatedLesson);
    setEditingSection(null);
  };

  // Student question submission: the server adds it to the lesson's Q&A list
  const handleStudentAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim() || !currentLesson || !course || isSendingQuestion) return;
    setIsSendingQuestion(true);
    setQuestionError(null);
    const lessonIdAsked = currentLesson.id;
    const res = await askLessonQuestion(course.id, lessonIdAsked, newQuestionText.trim());
    setIsSendingQuestion(false);
    if (!res.ok) {
      setQuestionError(res.error);
      return;
    }
    setQuestions({ lessonId: lessonIdAsked, list: res.questions });
    setNewQuestionText('');
    setIsAskModalOpen(false);
    setQuestionSentFor(currentLesson.id);
  };

  // Resource download handler
  const handleDownloadResource = (res: LessonResourceItem) => {
    if (res.url && res.url !== '#' && res.url.startsWith('http')) {
      window.open(res.url, '_blank');
      return;
    }
    const blobContent = `-- ReactJav Engineering Material: ${res.name}\n-- Type: ${res.type} (${res.size})\n-- Course: ${course.title}\n-- Module: ${currentLesson.title}\n\n${res.description || 'Supplementary reference material and engineering assets for this lesson.'}\n`;
    const blob = new Blob([blobContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = res.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const stats = currentUser ? LocalDataService.getCourseStats(course.id, currentUser.id) : { totalLessons: 0, completedLessons: 0, percentage: 0 };

  return (
    <AccessGuard level="authenticated" pageTitle="Interactive Learning Classroom">
      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      {/* Main Layout: Lesson on Left, Curriculum Sidebar on Right */}
      <div className="lesson-player-layout">
        {/* Left Column: Title, Lesson Content, Navigation, Tabs */}
        <div>
          {/* Breadcrumb + Lesson Title */}
          <header style={{ marginBottom: '1.5rem' }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                flexWrap: 'wrap',
                fontSize: '0.8125rem',
                color: 'var(--text-muted)',
                marginBottom: '0.75rem',
              }}
            >
              {/* No prefetch: the course page still bundles every course's content (several MB) */}
              <Link href={`/courses/${course.slug}`} prefetch={false} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
                {course.title}
              </Link>
              {parentLesson && (
                <>
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link
                    href={`/learn/${course.id}/${parentLesson.id}`}
                    style={{ color: 'var(--primary)', textDecoration: 'none' }}
                  >
                    {parentLesson.title}
                  </Link>
                </>
              )}
              <ChevronRight size={14} aria-hidden="true" />
              <span>
                Lesson {currentIdx + 1} of {allLessons.length}
              </span>
            </nav>

            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.25, margin: 0 }}>
              {currentLesson.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              <span className="badge badge-primary">
                {currentLesson.type === 'video' ? 'Video' : currentLesson.type === 'quiz' ? 'Quiz' : 'Reading'}
              </span>
              {currentLesson.duration_seconds > 0 && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} aria-hidden="true" />
                  {Math.max(1, Math.round(currentLesson.duration_seconds / 60))} min
                </span>
              )}
              {isCompleted && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--success)', fontWeight: 600 }}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Completed
                </span>
              )}
            </div>
          </header>

          {/* Lesson Stage */}
          <div style={{ marginBottom: '2rem' }}>
            {/* Auto-Resume / Save State Notification Banner */}
            {showResumeBanner && lastPosition > 10 && !isCompleted && (
              <div style={{
                marginBottom: '1rem',
                padding: '0.75rem 1.25rem',
                borderRadius: '0.75rem',
                background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 15%, transparent) 0%, color-mix(in srgb, var(--success) 10%, transparent) 100%)',
                border: '1px solid color-mix(in srgb, var(--primary) 35%, transparent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--success-strong)',
                    boxShadow: 'var(--shadow-md)',
                  }} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    Resuming playback at <span style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>{formatTimeMMSS(lastPosition)}</span> where you stopped.
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <button
                    onClick={() => {
                      setLastPosition(0);
                      setShowResumeBanner(false);
                      if (currentUser && course) {
                        LocalDataService.updateLessonProgress(currentUser.id, currentLesson.id, false, 0, course.id, studentNotes);
                      }
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.8125rem', padding: '0.3rem 0.65rem' }}
                  >
                    Restart from 00:00
                  </button>
                  <button aria-label="Dismiss resume message"
                    onClick={() => setShowResumeBanner(false)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem' }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            )}

            {currentLesson.type === 'video' && currentLesson.video_url && (
              <VideoPlayer
                videoUrl={currentLesson.video_url}
                title={currentLesson.title}
                initialTime={lastPosition}
                isCompleted={isCompleted}
                onTimeUpdate={handleTimeUpdate}
                onComplete={handleLessonAutoCompleted}
              />
            )}

            {currentLesson.type === 'quiz' && (
              <QuizRunner
                courseId={course.id}
                lessonId={currentLesson.id}
                questions={currentLesson.quiz_questions || []}
                lessonTitle={currentLesson.title}
                onComplete={handleLessonAutoCompleted}
                canEdit={canEdit}
                onUpdateQuestions={(newQuestions) => {
                  const updatedLesson: Lesson = {
                    ...currentLesson,
                    quiz_questions: newQuestions,
                  };
                  handleSaveLesson(updatedLesson);
                }}
              />
            )}

            {currentLesson.type === 'article' && (
              <div className="glass-card" style={{ padding: '2.5rem' }}>
                {canEdit && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
                    <button
                      onClick={() => setEditingSection('notes')}
                      className="btn btn-secondary btn-sm"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--primary)',
                        borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
                        background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                      }}
                      title="Edit Article Rich Text & Pictures"
                    >
                      <Edit3 size={14} />
                      <span>Edit Content & Add Pictures</span>
                    </button>
                  </div>
                )}

                <RichContentRenderer content={currentLesson.content} />

                {(currentLesson.id === 'les_aif_06_01' || currentLesson.id === 'les_aif_07_01') && (
                  <AIFoundationsAssessmentWorkspace
                    courseId={course.id}
                    lessonId={currentLesson.id}
                    userName={currentUser?.full_name || currentUser?.email?.split('@')[0] || 'Student'}
                    onCompleteLesson={handleLessonAutoCompleted}
                  />
                )}

              </div>
            )}
          </div>

          {/* Lesson Navigation: Previous / Mark complete / Next */}
          <nav
            aria-label="Lesson navigation"
            className="lesson-nav-bar"
          >
            <div className="lesson-nav-side">
              {prevLesson && (
                <Link
                  href={`/learn/${course.id}/${prevLesson.id}`}
                  className="btn btn-secondary"
                  title={prevLesson.title}
                >
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </Link>
              )}
            </div>

            <button
              onClick={() => handleToggleComplete(currentLesson.id)}
              className={`btn ${isCompleted ? 'btn-success' : 'btn-secondary'}`}
              aria-pressed={isCompleted}
            >
              {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
              <span>{isCompleted ? 'Completed' : 'Mark complete'}</span>
            </button>

            <div className="lesson-nav-side" style={{ justifyContent: 'flex-end' }}>
              {nextLesson && (
                <button
                  onClick={() => {
                    // Readings have no player to finish, so moving on marks them complete
                    if (currentLesson.type === 'article' && !isCompleted) handleToggleComplete(currentLesson.id);
                    handleNextLesson();
                  }}
                  className="btn btn-primary"
                  title={nextLesson.title}
                >
                  <span>Next lesson</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </nav>
          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.25rem 0 1rem' }}>
            Something wrong or unclear in this lesson?{' '}
            <Link
              href={feedbackHref({ page: `/learn/${course.id}/${currentLesson.id}`, course: course.title, lesson: currentLesson.title, category: 'content' })}
              style={{ color: 'var(--primary)', textDecoration: 'underline', fontWeight: 600 }}
            >
              Tell us
            </Link>
          </p>

          {/* Tab Navigation: 4 Explicit Sections */}
          <div className="responsive-tabs-bar">
            <button
              onClick={() => setActiveTab('summary')}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeTab === 'summary' ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'summary' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
              }}
            >
              <FileText size={16} color={activeTab === 'summary' ? 'var(--primary)' : undefined} />
              <span>Summary</span>
            </button>

            <button
              onClick={() => setActiveTab('notes')}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeTab === 'notes' ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'notes' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
              }}
            >
              <BookOpen size={16} color={activeTab === 'notes' ? 'var(--primary)' : undefined} />
              <span>Notes</span>
            </button>

            <button
              onClick={() => setActiveTab('qa')}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeTab === 'qa' ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'qa' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
              }}
            >
              <MessageSquare size={16} color={activeTab === 'qa' ? 'var(--primary)' : undefined} />
              <span>Q&A ({qaItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('resources')}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeTab === 'resources' ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'resources' ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
              }}
            >
              <Download size={16} color={activeTab === 'resources' ? 'var(--primary)' : undefined} />
              <span>Resources ({resources.length})</span>
            </button>
          </div>

          {/* TAB 1: Summary & Key Takeaways Panel */}
          {activeTab === 'summary' && (
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>
                  Summary & Key Takeaways
                </h3>
                {canEdit && (
                  <button
                    onClick={() => setEditingSection('summary')}
                    className="btn btn-secondary btn-sm"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--primary)',
                      borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
                      background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                    }}
                    title="Edit Summary & Key Takeaways"
                  >
                    <Edit3 size={14} />
                    <span>Edit Summary & Takeaways</span>
                  </button>
                )}
              </div>
              <div style={{ marginBottom: tipContent ? '1.25rem' : 0 }}>
                {summaryContent ? (
                  <RichContentRenderer content={summaryContent} />
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>There&apos;s no summary for this lesson yet.</p>
                )}
              </div>
              {tipContent && (
              <div style={{
                background: 'var(--bg-surface-elevated)',
                padding: '1rem 1.25rem',
                borderRadius: '0.65rem',
                borderLeft: '4px solid var(--primary)',
                fontSize: '0.875rem',
                color: 'var(--primary)',
                lineHeight: 1.6,
              }}>
                <strong>Tip:</strong> {tipContent}
              </div>
              )}
            </div>
          )}

          {/* TAB 2: Lecture Notes & Key Concepts Panel */}
          {activeTab === 'notes' && (
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>
                    Lecture Notes & Key Concepts
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Detailed architectural notes and technical principles
                  </span>
                </div>
                {canEdit && (
                  <button
                    onClick={() => setEditingSection('notes')}
                    className="btn btn-secondary btn-sm"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--primary)',
                      borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
                      background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                    }}
                    title="Edit Lecture Notes & Key Concepts"
                  >
                    <Edit3 size={14} />
                    <span>Edit Lecture Notes</span>
                  </button>
                )}
              </div>
              {notesContent ? (
                <RichContentRenderer content={notesContent} />
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>There are no notes for this lesson yet.</p>
              )}

              {/* Personal Student Study Notebook */}
              <div style={{
                marginTop: '2.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--border-subtle)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BookOpen size={17} color="var(--primary)" />
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                      My Personal Study Notes & Workspace
                    </h4>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.8125rem',
                      color: notesSaveStatus === 'saving' ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                      fontWeight: 600,
                    }}>
                      <span style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: notesSaveStatus === 'saving' ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                      }} />
                      {notesSaveStatus === 'saving' ? 'Saving changes...' : 'Auto-saved to Cloud & Local State'}
                    </span>
                  </div>
                </div>
                <textarea
                  value={studentNotes}
                  onChange={(e) => {
                    const val = e.target.value;
                    setStudentNotes(val);
                    setNotesSaveStatus('saving');
                    if (currentUser && course) {
                      LocalDataService.saveStudentNotes(currentUser.id, currentLesson.id, val, course.id);
                      setTimeout(() => setNotesSaveStatus('saved'), 600);
                    }
                  }}
                  placeholder="Jot down personal key concepts, code snippets, questions, or ideas while studying this lecture. Everything is saved automatically and preserved whenever you return..."
                  rows={6}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '0.75rem',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    resize: 'vertical',
                    outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>
          )}

          {/* TAB 3: Discussion / Q&A Panel */}
          {activeTab === 'qa' && (
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>
                    Discussion / Q&A ({qaItems.length})
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Student questions and instructor guidance
                  </span>
                  {questionSentFor === currentLesson.id && (
                    <p role="status" style={{ fontSize: '0.8rem', color: 'var(--accent-green, #16a34a)', margin: '0.35rem 0 0' }}>
                      Your question has been sent. An instructor will answer it here, and we will email you the
                      answer. If you can&apos;t find our email, check your spam or junk folder.
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {canEdit && (
                    <Link
                      href={manageQuestionsHref}
                      className="btn btn-secondary btn-sm"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--primary)',
                        borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
                        background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                      }}
                      title="Answer and manage this lesson's questions on the Questions page"
                    >
                      <Edit3 size={14} />
                      <span>Answer questions</span>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setQuestionError(null);
                      setIsAskModalOpen(true);
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <Plus size={14} />
                    <span>Ask a Question</span>
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {questionsLoading && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Loading questions…</p>}
                {questionsLoadError && questions?.lessonId !== currentLesson.id && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Questions could not be loaded. Reload the page to try again.</p>
                )}
                {!questionsLoading && !questionsLoadError && qaItems.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>No questions yet. Ask the first one.</p>
                )}
                {qaItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '1rem 1.25rem',
                      borderRadius: '0.65rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{item.user_name}</span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{timeAgo(item.asked_at)}</span>
                      </div>
                      {canEdit && (
                        <Link
                          href={`/instructor/questions?focus=${encodeURIComponent(item.id)}`}
                          style={{
                            color: 'var(--primary)',
                            fontSize: '0.8125rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.2rem',
                            textDecoration: 'none',
                          }}
                        >
                          <Edit3 size={12} /> {item.answer ? 'Edit answer' : 'Answer'}
                        </Link>
                      )}
                    </div>

                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.question}
                    </p>

                    {item.answer && (
                      <div style={{
                        marginTop: '0.75rem',
                        padding: '0.75rem 1rem',
                        background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                        borderRadius: '0.5rem',
                        borderLeft: '3px solid var(--primary)',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.8125rem', color: 'var(--accent-purple)', fontWeight: 700 }}>
                            {item.answered_by || 'Instructor Answer'}:
                          </span>
                        </div>
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-primary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Downloadable Resources Panel */}
          {activeTab === 'resources' && (
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>
                    Downloadable Resources ({resources.length})
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Lecture attachments, starter files, slides, and cheat sheets
                  </span>
                </div>
                {canEdit && (
                  <button
                    onClick={() => setEditingSection('resources')}
                    className="btn btn-secondary btn-sm"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--primary)',
                      borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
                      background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                    }}
                    title="Edit & Add Downloadable Resources"
                  >
                    <Edit3 size={14} />
                    <span>Manage / Edit Resources</span>
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {resources.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>There are no resources for this lesson.</p>}
                {resources.map((res) => (
                  <div
                    key={res.id}
                    style={{
                      padding: '0.85rem 1.25rem',
                      borderRadius: '0.5rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                      }}>
                        <FileText size={18} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block' }}>
                          {res.name}
                        </span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                          {res.type} • {res.size}
                          {res.description && ` — ${res.description}`}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {canEdit && (
                        <button aria-label="Edit Resource"
                          onClick={() => setEditingSection('resources')}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.8125rem' }}
                          title="Edit Resource"
                        >
                          <Edit3 size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDownloadResource(res)}
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                      >
                        <Download size={14} />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* End of course: record and certification */}
          {(!nextLesson || stats.percentage === 100) && (
            <section
              className="glass-card"
              aria-labelledby="course-finish-heading"
              style={{
                marginTop: '2rem',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <GraduationCap size={28} color="var(--primary)" aria-hidden="true" />
                <div>
                  <h2 id="course-finish-heading" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                    {stats.percentage === 100 ? 'Course complete' : 'You have reached the last lesson'}
                  </h2>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0' }}>
                    {stats.completedLessons} of {stats.totalLessons} lessons complete ({stats.percentage}%)
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    setAutoPrintRecord(false);
                    setIsRecordModalOpen(true);
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  <FileText size={15} />
                  <span>View record</span>
                </button>
                <Link href={course.final_exam_id ? `/cbt/${course.final_exam_id}` : '/cbt'} className="btn btn-primary btn-sm">
                  <Award size={15} />
                  <span>{course.final_exam_id ? 'Take the final test' : 'Take certification exam'}</span>
                </Link>
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Sticky Curriculum Sidebar */}
        <div>
          <LessonSidebar
            course={course}
            currentLessonId={currentLesson.id}
            progressMap={progressMap}
            onToggleComplete={handleToggleComplete}
            stats={stats}
            onOpenRecord={() => {
              setAutoPrintRecord(false);
              setIsRecordModalOpen(true);
            }}
          />
        </div>
      </div>

      {/* Student Academic Record & Transcript Modal */}
      <StudentRecordModal
        isOpen={isRecordModalOpen}
        onClose={() => setIsRecordModalOpen(false)}
        specificCourseId={course.id}
        autoPrint={autoPrintRecord}
      />

      {/* Instructor & Admin Lesson Materials Editor Modal */}
      {editingSection && contentSynced && (
        <LessonTabEditorModal
          isOpen={editingSection !== null}
          initialSection={editingSection}
          lesson={currentLesson}
          onClose={() => setEditingSection(null)}
          onSave={handleSaveLesson}
        />
      )}

      {/* Student Ask Question Modal */}
      {isAskModalOpen && (
        <div className="modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(5, 7, 15, 0.8)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAskModalOpen(false);
          }}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '520px',
              padding: '1.75rem',
              borderRadius: '1rem',
              border: '1px solid color-mix(in srgb, var(--primary) 35%, transparent)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Ask a Question
              </h3>
              <button aria-label="Close"
                onClick={() => setIsAskModalOpen(false)}
                style={{
                  background: 'color-mix(in srgb, var(--text-primary) 5%, transparent)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '0.4rem',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.3rem',
                }}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleStudentAskQuestion}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Your Question or Discussion Topic for {currentLesson.title}
                </label>
                <textarea
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  rows={4}
                  required
                  maxLength={1000}
                  className="form-input"
                  placeholder="Ask for clarification on concepts, implementation tips, or edge cases..."
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                  }}
                />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0 0', lineHeight: 1.5 }}>
                  We will email you when an instructor answers. If you can&apos;t find our email in your inbox, please
                  check your spam or junk folder.
                </p>
              </div>
              {questionError && (
                <p role="alert" style={{ color: 'var(--accent-red, #dc2626)', fontSize: '0.85rem', margin: '0 0 1rem' }}>
                  {questionError}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setIsAskModalOpen(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={isSendingQuestion}
                >
                  {isSendingQuestion ? 'Sending…' : 'Post Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
    </AccessGuard>
  );
}
