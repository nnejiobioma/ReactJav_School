'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  PlayCircle,
  FileText,
  HelpCircle,
  Award,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Lock,
  Sparkles,
  Pencil,
  ExternalLink,
  BarChart3,
} from 'lucide-react';
import { Course, Lesson, Profile } from '@/types';
import { ENROLLMENTS_EVENT, LocalDataService } from '@/lib/supabase/client';
import { formatCurrency, formatDuration } from '@/lib/utils';
import AdminEditableSection from '@/components/admin/AdminEditableSection';
import { PASS_PLANS } from '@/lib/passes';
import { FreePassCallout } from '@/components/freePass/FreePassBanner';
import RichContentRenderer from '@/components/common/RichContentRenderer';
import { careerPathsForCourse } from '@/data/careerPaths';
import careerPathStyles from '@/components/careerPaths/CareerPaths.module.css';

// Only instructors open the editor: its code, and the course's full content, load when they do
const AdminCourseOutlineModal = dynamic(() => import('@/components/course/AdminCourseOutlineModal'), { ssr: false });

const lessonIcon = (type: Lesson['type'], size: number) => {
  if (type === 'video') return <PlayCircle size={size} color="var(--primary)" aria-hidden="true" />;
  if (type === 'quiz') return <HelpCircle size={size} color="var(--primary)" aria-hidden="true" />;
  return <FileText size={size} color="var(--primary)" aria-hidden="true" />;
};

export default function CourseDetailPage({ initialCourse = null }: { initialCourse?: Course | null }) {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  // Server-rendered from the catalog (outline); full content replaces it after load
  const [course, setCourse] = useState<Course | null>(initialCourse);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const [activePass, setActivePass] = useState<{ name: string; expires_at: string } | null>(null);
  const [isOutlineModalOpen, setIsOutlineModalOpen] = useState(false);
  const [outlineModalTab, setOutlineModalTab] = useState<'curriculum' | 'details'>('curriculum');
  // The page shows the course outline; the editor needs the full saved course (lessons, quizzes)
  const [editorCourse, setEditorCourse] = useState<Course | null>(null);
  const [editorLoadFailed, setEditorLoadFailed] = useState(false);
  // The small course catalog (no lesson content), for progress, enrolment and slug checks
  const [catalogReady, setCatalogReady] = useState(false);

  useEffect(() => {
    let active = true;
    LocalDataService.loadCourseCatalog().then(() => {
      if (active) setCatalogReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const loadCourseData = () => {
      const user = LocalDataService.getCurrentUser();
      setCurrentUser(user);

      // Until the catalog has loaded, the server-rendered course is the current one
      const foundCourse = (catalogReady ? LocalDataService.getCourseBySlug(slug) : undefined) || initialCourse;
      if (foundCourse) {
        if (foundCourse.slug && foundCourse.slug !== slug && foundCourse.id !== slug) {
          router.replace(`/courses/${foundCourse.slug}`);
        }
        setCourse(foundCourse);
        setIsEnrolled(user ? LocalDataService.isEnrolled(user.id, foundCourse.id) : false);
        setHasAccess(LocalDataService.hasCourseAccess(user, foundCourse));
        setActivePass(LocalDataService.getActivePass(user));

        // ?enrol=1: enrol straight away when the student has a pass, and open the course
        if (window.location.search.includes('enrol=1') && LocalDataService.startCourse(user, foundCourse)) {
          router.replace(LocalDataService.getEnrolAction(user, foundCourse).href);
        }
      }
    };

    loadCourseData();

    const handleUpdate = () => {
      loadCourseData();
    };

    window.addEventListener('reactjav-site-content-updated', handleUpdate);
    window.addEventListener('reactjav-courses-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    window.addEventListener(ENROLLMENTS_EVENT, handleUpdate);

    return () => {
      window.removeEventListener('reactjav-site-content-updated', handleUpdate);
      window.removeEventListener('reactjav-courses-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener(ENROLLMENTS_EVENT, handleUpdate);
    };
  }, [slug, router, catalogReady, initialCourse]);

  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'super_admin' || currentUser?.role === 'instructor';

  if (!course) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Course Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          The requested course could not be located in the catalog.
        </p>
        <Link href="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  // With a pass: enrol now and open the first lesson. Otherwise sign-up (guests) and the pass checkout.
  const handleEnroll = () => {
    const action = LocalDataService.getEnrolAction(currentUser, course);
    if (action.startsNow) LocalDataService.startCourse(currentUser, course);
    router.push(action.href);
  };
  const formatDay = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const countLessons = (lessons: Lesson[] = []) =>
    lessons.reduce((acc, l) => acc + 1 + (l.sub_lessons?.length || 0), 0);

  const lessonsDuration = (lessons: Lesson[] = []) =>
    lessons.reduce(
      (acc, l) => acc + l.duration_seconds + (l.sub_lessons?.reduce((s, sl) => s + sl.duration_seconds, 0) || 0),
      0
    );

  const sections = course.sections || [];
  const totalLessons = sections.reduce((acc, sec) => acc + countLessons(sec.lessons), 0);
  const totalDuration = sections.reduce((acc, sec) => acc + lessonsDuration(sec.lessons), 0);

  const firstPreviewLesson = sections
    .flatMap((s) => (s.lessons || []).flatMap((l) => [l, ...(l.sub_lessons || [])]))
    .find((l) => l.is_free_preview);

  const openOutlineEditor = (tab: 'curriculum' | 'details') => {
    setOutlineModalTab(tab);
    setIsOutlineModalOpen(true);
    if (editorCourse?.id === course.id) return;
    // Edit the latest saved course, never the outline: saving an outline would drop the lessons
    setEditorLoadFailed(false);
    const courseId = course.id;
    LocalDataService.loadFullCourse(courseId).then((full) => {
      // Editing needs every lesson: a locked copy means the server didn't confirm a staff sign-in
      if (full && full.id === courseId && !LocalDataService.isLockedCopy(full)) setEditorCourse(full);
      else setEditorLoadFailed(true);
    });
  };

  const lessonAction = (lesson: Lesson, small: boolean) => {
    const pad = small ? '0.15rem 0.5rem' : '0.2rem 0.6rem';
    if (lesson.is_free_preview) {
      return (
        <Link
          href={`/learn/${course.id}/${lesson.id}`}
          className="btn btn-outline btn-sm"
          style={{ padding: pad, fontSize: '0.8125rem' }}
        >
          Preview
        </Link>
      );
    }
    if (!isEnrolled) {
      return <Lock size={small ? 13 : 14} color="var(--text-muted)" aria-label="Locked until you enrol" />;
    }
    return (
      <Link
        href={`/learn/${course.id}/${lesson.id}`}
        className="btn btn-secondary btn-sm"
        style={{ padding: pad, fontSize: '0.8125rem' }}
      >
        Open
      </Link>
    );
  };

  const facts: { icon: React.ReactNode; label: string }[] = [
    course.duration_weeks
      ? {
          icon: <CalendarDays size={16} aria-hidden="true" />,
          label: `${course.duration_weeks} weeks${course.weekly_hours ? ` · ${course.weekly_hours}` : ''}`,
        }
      : null,
    { icon: <BookOpen size={16} aria-hidden="true" />, label: `${sections.length} modules · ${totalLessons} lessons` },
    totalDuration > 0 ? { icon: <Clock size={16} aria-hidden="true" />, label: `${formatDuration(totalDuration)} of content` } : null,
    { icon: <BarChart3 size={16} aria-hidden="true" />, label: `${course.level} level` },
    { icon: <Award size={16} aria-hidden="true" />, label: course.final_exam_id ? 'Certificate when you pass the final test' : 'Certificate on completion' },
  ].filter(Boolean) as { icon: React.ReactNode; label: string }[];

  return (
    <div>
      {/* Course header */}
      <AdminEditableSection
        sectionKey={`course_hero_${course.id}`}
        sectionTitle="Course Overview & Details"
        onEdit={() => openOutlineEditor('details')}
      >
        <section
          style={{
            background: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '2rem 0 2.5rem',
          }}
        >
          <div className="container">
            <nav
              aria-label="Breadcrumb"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                flexWrap: 'wrap',
                fontSize: '0.8125rem',
                color: 'var(--text-muted)',
                marginBottom: '1.25rem',
              }}
            >
              <Link href="/courses" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
                Courses
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span>{course.category}</span>
            </nav>

            <div style={{ maxWidth: '760px' }}>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  lineHeight: 1.2,
                  margin: '0 0 0.9rem',
                }}
              >
                {course.title}
              </h1>

              {course.outcome_hook && (
                <p style={{ fontSize: '1.075rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
                  {course.outcome_hook}
                </p>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.6rem 1.5rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary)',
                }}
              >

                <span className="badge badge-primary">{course.level}</span>
              </div>

              {careerPathsForCourse(course.slug).length > 0 && (
                <p className={careerPathStyles.coursePaths} style={{ margin: '1rem 0 0' }}>
                  <span>Part of the career {careerPathsForCourse(course.slug).length === 1 ? 'path' : 'paths'}:</span>
                  {careerPathsForCourse(course.slug).map((p) => (
                    <Link key={p.slug} href={`/career-paths/${p.slug}`}>
                      <span aria-hidden="true">{p.emoji}</span> {p.title}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>
        </section>
      </AdminEditableSection>

      <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <div className="course-detail-layout">
          {/* Main column */}
          <div>
            {course.skills && course.skills.length > 0 && (
              <section className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }} aria-labelledby="learn-heading">
                <h2 id="learn-heading" style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '0 0 1rem' }}>
                  What you&apos;ll learn
                </h2>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                    gap: '0.65rem 1.5rem',
                  }}
                >
                  {course.skills.map((skill) => (
                    <li key={skill} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: '0.1rem' }} aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {course.description && (
              <section style={{ marginBottom: '2.5rem' }} aria-labelledby="about-heading">
                <h2 id="about-heading" style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '0 0 0.75rem' }}>
                  About this course
                </h2>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  <RichContentRenderer content={course.description} />
                </div>
              </section>
            )}

            {/* Syllabus */}
            <AdminEditableSection
              sectionKey={`course_outline_${course.id}`}
              sectionTitle="Course Outline & Curriculum"
              onEdit={() => openOutlineEditor('curriculum')}
            >
              <section aria-labelledby="syllabus-heading">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <h2 id="syllabus-heading" style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '0 0 0.25rem' }}>
                      Syllabus
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
                      {sections.length} modules · {totalLessons} lessons
                      {totalDuration > 0 ? ` · ${formatDuration(totalDuration)}` : ''}
                    </p>
                  </div>

                  {isAdmin && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button type="button" onClick={() => openOutlineEditor('curriculum')} className="btn btn-sm btn-primary">
                        <Pencil size={13} />
                        <span>Edit Course Outline</span>
                      </button>
                      <Link href={`/instructor/builder/${course.id}`} className="btn btn-sm btn-secondary">
                        <ExternalLink size={13} />
                        <span>Builder Studio</span>
                      </Link>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {sections.map((section, idx) => (
                    <details
                      key={section.id}
                      open={idx === 0}
                      className="glass-card syllabus-module"
                      style={{ padding: 0, overflow: 'hidden' }}
                    >
                      <summary
                        style={{
                          padding: '1rem 1.25rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          cursor: 'pointer',
                          listStyle: 'none',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                          <ChevronRight size={16} className="syllabus-chevron" aria-hidden="true" style={{ flexShrink: 0, color: 'var(--text-muted)' }} />
                          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{section.title}</span>
                        </span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                          {countLessons(section.lessons)} lessons
                        </span>
                      </summary>

                      <ul style={{ listStyle: 'none', margin: 0, padding: '0 1.25rem 0.75rem' }}>
                        {section.lessons?.map((lesson) => (
                          <li key={lesson.id} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                            <div
                              style={{
                                padding: '0.7rem 0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '0.75rem',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                                {lessonIcon(lesson.type, 16)}
                                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{lesson.title}</span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                                {lesson.duration_seconds > 0 && (
                                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                                    {formatDuration(lesson.duration_seconds)}
                                  </span>
                                )}
                                {lessonAction(lesson, false)}
                              </div>
                            </div>

                            {lesson.sub_lessons && lesson.sub_lessons.length > 0 && (
                              <ul
                                style={{
                                  listStyle: 'none',
                                  margin: '0 0 0.6rem 0.5rem',
                                  padding: '0 0 0 1rem',
                                  borderLeft: '2px solid var(--border-subtle)',
                                }}
                              >
                                {lesson.sub_lessons.map((subLesson) => (
                                  <li
                                    key={subLesson.id}
                                    style={{
                                      padding: '0.45rem 0',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '0.75rem',
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                                      {lessonIcon(subLesson.type, 14)}
                                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{subLesson.title}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
                                      {subLesson.duration_seconds > 0 && (
                                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                                          {formatDuration(subLesson.duration_seconds)}
                                        </span>
                                      )}
                                      {lessonAction(subLesson, true)}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </section>
            </AdminEditableSection>
          </div>

          {/* Enrol card */}
          <aside aria-label="Enrolment">
            <div className="glass-card course-enrol-card" style={{ padding: '1.25rem', boxShadow: 'var(--shadow-md)' }}>
              <div
                style={{
                  position: 'relative',
                  borderRadius: '0.65rem',
                  overflow: 'hidden',
                  aspectRatio: '16/9',
                  marginBottom: '1.25rem',
                  background: 'var(--bg-inset)',
                }}
              >
                <img src={course.thumbnail_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {firstPreviewLesson && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0,0,0,0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Link
                      href={`/learn/${course.id}/${firstPreviewLesson.id}`}
                      className="btn btn-primary btn-sm"
                      style={{ borderRadius: '9999px' }}
                    >
                      <PlayCircle size={18} />
                      <span>Watch free preview</span>
                    </Link>
                  </div>
                )}
              </div>

              {!isEnrolled && (
                <div style={{ marginBottom: '1rem' }} data-testid="course-price">
                  <div style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                    {activePass ? 'Included in your pass' : `From ${formatCurrency(PASS_PLANS.monthly.price)} a month`}
                  </div>
                  {!activePass && (
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '0.4rem 0 0', lineHeight: 1.5 }}>
                      With a course pass, which unlocks every course.{' '}
                      <Link href={`/subscribe?courseId=${course.id}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                        See passes
                      </Link>
                    </p>
                  )}
                  {course.sponsorship_note && (
                    <p
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8125rem',
                        color: 'var(--text-secondary)',
                        margin: '0.4rem 0 0',
                      }}
                    >
                      <Sparkles size={14} color="var(--primary)" aria-hidden="true" />
                      <span>Sponsorship available: {course.sponsorship_note}</span>
                    </p>
                  )}
                </div>
              )}

              {isEnrolled && !hasAccess ? (
                <Link href={`/subscribe?courseId=${course.id}`} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  <span>{LocalDataService.getExpiredPass(currentUser) ? 'Renew your pass' : 'Get a course pass'}</span>
                  <ArrowRight size={18} />
                </Link>
              ) : isEnrolled ? (
                <Link
                  href={`/learn/${course.id}/${LocalDataService.getNextOrLastLessonId(course.id, currentUser?.id || '')}`}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <span>Continue learning</span>
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <button onClick={handleEnroll} data-track="enrol_click" data-track-label={course.slug} data-track-place="course_page" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  <span>Enrol now</span>
                  <ArrowRight size={18} />
                </button>
              )}

              {isEnrolled && !hasAccess ? (
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.75rem 0 0', lineHeight: 1.5 }}>
                  {LocalDataService.getExpiredPass(currentUser)
                    ? 'Your pass has ended, so this course is locked. Your progress and certificates are kept.'
                    : 'This course needs a course pass. Your progress and certificates are kept.'}
                </p>
              ) : isEnrolled ? (
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem', color: 'var(--success)', fontWeight: 600, margin: '0.75rem 0 0' }}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>You are enrolled in this course</span>
                </p>
              ) : (
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.75rem 0 0', lineHeight: 1.5 }}>
                  {activePass
                      ? `Your ${activePass.name.toLowerCase()} runs until ${formatDay(activePass.expires_at)}. Enrol and start straight away.`
                      : 'Your pass starts once the registrar confirms your bank transfer.'}
                </p>
              )}

              {!hasAccess && (
                <div style={{ marginTop: '1rem' }}>
                  <FreePassCallout context="course" />
                </div>
              )}

              <ul
                style={{
                  listStyle: 'none',
                  margin: '1.25rem 0 0',
                  padding: '1rem 0 0',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {facts.map((f) => (
                  <li key={f.label} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'inline-flex' }}>{f.icon}</span>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Admin Course Outline & Curriculum Editor Modal */}
      {isOutlineModalOpen && editorCourse?.id === course.id && (
        <AdminCourseOutlineModal
          isOpen
          onClose={() => setIsOutlineModalOpen(false)}
          course={editorCourse}
          onCourseUpdated={(updated) => {
            setEditorCourse(updated);
            setCourse(updated);
          }}
          initialTab={outlineModalTab}
        />
      )}
      {isOutlineModalOpen && editorCourse?.id !== course.id && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Course editor"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div className="glass-card" role="status" style={{ padding: '1.5rem 2rem', textAlign: 'center', maxWidth: '26rem' }}>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
              {editorLoadFailed
                ? 'The course could not be loaded for editing. Check your connection, or sign out and sign in again, then retry.'
                : 'Loading the latest saved course...'}
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsOutlineModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Programme Tuition Checkout Modal */}
    </div>
  );
}
