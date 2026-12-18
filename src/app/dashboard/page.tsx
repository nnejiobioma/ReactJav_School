'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import qrcode from 'qrcode-generator';
import Link from 'next/link';
import { 
  BookOpen, 
  Award, 
  Clock, 
  Flame, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  X, 
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Printer,
  Mail,
  FileText,
  Video,
  Terminal,
  Timer,
  Building,
  Check,
  Calendar,
  PlayCircle,
  User,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Course, Profile, LearningCheckpoint } from '@/types';
import { ENROLLMENTS_EVENT, PROGRESS_EVENT, LocalDataService, authedFetch } from '@/lib/supabase/client';
import '@/lib/courseContent'; // full course content (lessons, quizzes)
import { formatDuration, formatTimeMMSS } from '@/lib/utils';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import StudentRecordModal from '@/components/student/StudentRecordModal';
import TutoringAttendanceTracker from '@/components/attendance/TutoringAttendanceTracker';
import AccessGuard from '@/components/auth/AccessGuard';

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
      const enrolledIds = LocalDataService.getEnrollments(latestUser.id);
      const allCourses = LocalDataService.getCourses();
      setEnrolledCourses(
        enrolledIds
          .map((id) => allCourses.find((c) => c.id === id))
          .filter((c): c is Course => !!c)
          .map((course) => ({ course, stats: LocalDataService.getCourseStats(course.id, latestUser.id) }))
      );
    };
    loadEnrolled();
    const events = [ENROLLMENTS_EVENT, PROGRESS_EVENT, 'storage', 'reactjav-courses-updated'];
    events.forEach((e) => window.addEventListener(e, loadEnrolled));
    return () => events.forEach((e) => window.removeEventListener(e, loadEnrolled));
  }, []);

  const totalCompletedLessons = enrolledCourses.reduce((acc, curr) => acc + curr.stats.completedLessons, 0);
  const userIdForCerts = currentUser?.id || '';
  const totalCertificates = enrolledCourses.filter(
    (c) => LocalDataService.getCertificateStatus(c.course, userIdForCerts, c.stats).earned
  ).length;

  return (
    <AccessGuard level="authenticated" pageTitle="Student Learning Dashboard">
      <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) clamp(0.75rem, 2.5vw, 1.5rem) 6rem' }}>
        {/* Welcome Header */}
        <div className="glass-card" style={{
          padding: 'clamp(1.2rem, 3vw, 2rem)',
          marginBottom: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)',
          border: '1px solid var(--border-accent)',
        }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img
            src={currentUser?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
            alt="Profile"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--primary)',
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <h1 style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
                Welcome back, {currentUser?.full_name?.split(' ')[0] || 'Scholar'}!
              </h1>
              <span className={`badge ${
                currentUser?.role === 'instructor'
                  ? 'badge-emerald'
                  : currentUser?.role === 'admin'
                    ? 'badge-amber'
                    : currentUser?.role === 'super_admin'
                      ? 'badge-purple'
                      : 'badge-primary'
              }`}>
                {currentUser?.role === 'instructor'
                  ? 'Faculty Instructor'
                  : currentUser?.role === 'admin'
                    ? 'Academic Administrator'
                    : currentUser?.role === 'super_admin'
                      ? 'Super Administrator'
                      : 'Student Portal'}
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
              {currentUser?.role === 'instructor'
                ? 'Faculty Clearance Active: Manage courses, author curricula in builder, and audit tutoring attendances.'
                : 'Keep advancing your curriculum milestones. Your progress is synced securely.'}
            </p>
            {currentUser?.role === 'student' && <PassStatusLine user={currentUser} />}
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {(currentUser?.role === 'instructor' || currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                <Link
                  href="/instructor"
                  className="btn btn-primary btn-sm"
                  style={{ background: 'var(--primary-strong)', gap: '0.45rem', fontWeight: 700 }}
                >
                  <GraduationCap size={15} />
                  <span>Open Instructor Studio</span>
                </Link>
              )}
              <Link
                href="/profile"
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.45rem' }}
              >
                <User size={15} />
                <span>Edit Profile & Avatar</span>
              </Link>
              <button
                onClick={() => {
                  setAutoPrintRecord(false);
                  setIsRecordModalOpen(true);
                }}
                className="btn btn-primary btn-sm"
              >
                <GraduationCap size={15} />
                <span>Official Academic Record</span>
              </button>
              <button
                onClick={() => {
                  setAutoPrintRecord(true);
                  setIsRecordModalOpen(true);
                }}
                className="btn btn-secondary btn-sm"
              >
                <Printer size={15} />
                <span>Print Record</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{
            padding: '0.75rem 1.25rem',
            background: 'var(--bg-surface-elevated)',
            borderRadius: '0.75rem',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <Flame size={22} color="var(--accent-amber)" />
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'block' }}>5 Days</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Learning Streak</span>
            </div>
          </div>

          <div style={{
            padding: '0.75rem 1.25rem',
            background: 'var(--bg-surface-elevated)',
            borderRadius: '0.75rem',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <CheckCircle2 size={22} color="var(--accent-emerald)" />
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'block' }}>
                {totalCompletedLessons}
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Lessons Mastered</span>
            </div>
          </div>

          <div style={{
            padding: '0.75rem 1.25rem',
            background: 'var(--bg-surface-elevated)',
            borderRadius: '0.75rem',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <Award size={22} color="var(--accent-purple)" />
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'block' }}>
                {totalCertificates}
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Certificates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Where You Stopped Hero Banner */}
      {lastCheckpoint && (
        <div style={{
          marginBottom: '2.5rem',
          padding: '1.5rem 1.75rem',
          borderRadius: '1rem',
          background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 12%, transparent) 0%, color-mix(in srgb, var(--success) 8%, transparent) 100%)',
          border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'color-mix(in srgb, var(--primary) 20%, transparent)',
              border: '1px solid var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)',
              flexShrink: 0,
            }}>
              <PlayCircle size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.8125rem' }}>
                  Pick Up Where You Left Off
                </span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                  {lastCheckpoint.course_title}
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                {lastCheckpoint.lesson_title}
              </h3>
              {lastCheckpoint.last_position_seconds > 0 && !lastCheckpoint.is_completed && (
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', marginTop: '0.25rem', display: 'inline-block' }}>
                  Stopped at playback position: <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>{formatTimeMMSS(lastCheckpoint.last_position_seconds)}</span>
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/learn/${lastCheckpoint.course_id}/${lastCheckpoint.lesson_id}`}
            className="btn btn-primary btn-md"
            style={{
              padding: '0.7rem 1.4rem',
              fontWeight: 700,
              gap: '0.5rem',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <PlayCircle size={18} />
            <span>Resume Learning Session</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* 1-on-1 Direct Tutoring Fellow Track & Intranet Study Tracking */}
      {currentUser?.tutoring_enrolled && (() => {
        const tutoringTrack = ACADEMY_TRACKS.find(t => t.id === currentUser?.tutoring_track_id) || ACADEMY_TRACKS[0];
        return (
          <div style={{
            marginBottom: '3.5rem',
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--success) 8%, transparent) 0%, color-mix(in srgb, var(--primary) 5%, transparent) 100%)',
            border: '1px solid color-mix(in srgb, var(--success) 35%, transparent)',
            borderRadius: '1.25rem',
            padding: '2rem',
            boxShadow: 'var(--shadow-md)',
          }}>
            {/* Header & Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.5rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid color-mix(in srgb, var(--success) 25%, transparent)',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-emerald" style={{ fontSize: '0.8125rem', padding: '0.2rem 0.6rem' }}>
                    1-on-1 Direct Tutoring Fellow
                  </span>
                  {currentUser.tutoring_learner_name && currentUser.tutoring_learner_name !== currentUser.full_name && (
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Learner: {currentUser.tutoring_learner_name}
                    </span>
                  )}
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Cadence: {currentUser.tutoring_frequency || '2x per week'}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>•</span>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: 'var(--success)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                  }}>
                    <ShieldCheck size={14} />
                    <span>Campus Intranet Unrestricted Clearance</span>
                  </span>
                </div>

                <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                  Active Pathway: {tutoringTrack.name}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.35rem 0 0', maxWidth: '720px', lineHeight: 1.5 }}>
                  {tutoringTrack.description}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <Link
                  href="/live"
                  className="btn btn-primary btn-sm"
                  style={{
                    background: 'var(--primary-strong)',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    padding: '0.55rem 1.15rem',
                    gap: '0.4rem',
                  }}
                >
                  <Video size={16} />
                  <span>Join 1-on-1 Live Room</span>
                </Link>

                <Link
                  href="/tutoring/attendance"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.85rem', padding: '0.55rem 1.1rem', gap: '0.4rem' }}
                >
                  <Calendar size={16} color="var(--accent-emerald)" />
                  <span>Attendance & Sign-Off</span>
                </Link>

                <button
                  onClick={() => {
                    setAutoPrintRecord(false);
                    setIsRecordModalOpen(true);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.85rem', padding: '0.55rem 1.1rem', gap: '0.4rem' }}
                >
                  <GraduationCap size={16} color="var(--primary)" />
                  <span>Transcript & Studies Record</span>
                </button>
              </div>
            </div>

            {/* Campus Intranet Facilities Fast-Lane Access Grid */}
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}>
              <Building size={16} color="var(--primary)" />
              <span>Campus Intranet Resources & Study Facilities (Fully Cleared)</span>
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              {/* Card 1: Intranet Hub */}
              <Link href="/intranet" style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '0.875rem',
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}>
                  <div>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '0.5rem',
                      background: 'color-mix(in srgb, var(--primary) 15%, transparent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.75rem',
                    }}>
                      <Building size={18} color="var(--primary)" />
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                      Campus Intranet Hub
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Private bulletins, internal academic records, and university announcements.
                    </p>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontSize: '0.8125rem', fontWeight: 600 }}>
                    <span>Enter Intranet Hub</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>

              {/* Card 2: 1-on-1 Live Room */}
              <Link href="/live" style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '0.875rem',
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}>
                  <div>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '0.5rem',
                      background: 'color-mix(in srgb, var(--primary) 15%, transparent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.75rem',
                    }}>
                      <Video size={18} color="var(--accent-pink)" />
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                      1-on-1 Live Mentoring
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Hardware 1080p screen share, shared code whiteboard, and direct faculty pairing.
                    </p>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-pink)', fontSize: '0.8125rem', fontWeight: 600 }}>
                    <span>Open Live Room</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>

              {/* Card 3: CBT Examination */}
              <Link href="/cbt" style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '0.875rem',
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}>
                  <div>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '0.5rem',
                      background: 'color-mix(in srgb, var(--warning) 15%, transparent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.75rem',
                    }}>
                      <Timer size={18} color="var(--accent-amber)" />
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                      CBT Examination Center
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Timed standardized assessments, objective evaluations, and digital test slips.
                    </p>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-amber)', fontSize: '0.8125rem', fontWeight: 600 }}>
                    <span>Take CBT Assessment</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>

              {/* Card 4: IDE Sandbox */}
              <Link href="/intranet/ide" style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '0.875rem',
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}>
                  <div>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '0.5rem',
                      background: 'color-mix(in srgb, var(--success) 15%, transparent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.75rem',
                    }}>
                      <Terminal size={18} color="var(--accent-emerald)" />
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                      Engineering IDE Sandbox
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Multi-file compiler, real-time preview, and playground for coursework code.
                    </p>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-emerald)', fontSize: '0.8125rem', fontWeight: 600 }}>
                    <span>Open Code Sandbox</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            </div>

            {/* Track Syllabus Milestones Checklist */}
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '1rem',
              padding: '1.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  Curriculum Modules & Study Milestones for {tutoringTrack.name}
                </h4>
                <span className="badge badge-emerald" style={{ fontSize: '0.8125rem' }}>
                  Award: {tutoringTrack.certification}
                </span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '0.75rem',
              }}>
                {tutoringTrack.syllabus.map((mod: any, idx: number) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '0.65rem',
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: idx === 0 ? 'color-mix(in srgb, var(--success) 20%, transparent)' : 'var(--bg-surface)',
                      border: idx === 0 ? '1px solid var(--success)' : '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: idx === 0 ? 'var(--success)' : 'var(--text-muted)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}>
                      {idx === 0 ? <Check size={14} /> : idx + 1}
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.4 }}>
                      {mod}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 1-on-1 Direct Tutoring Attendance Tracker (Dual Sign-off) */}
            <div style={{ marginTop: '2rem' }}>
              <TutoringAttendanceTracker initialRole="student" showHeaderBanner={false} />
            </div>
          </div>
        );
      })()}

      {/* Enrolled Courses Section */}
      <div style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>Your Enrolled Curricula</h2>
          <Link href="/" className="btn btn-secondary btn-sm">
            Browse More Courses
          </Link>
        </div>

        {enrolledCourses.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1rem, 2.5vw, 2rem)',
          }}>
            {enrolledCourses.map(({ course, stats }) => {
              const targetLessonId = LocalDataService.getNextOrLastLessonId(course.id, currentUser?.id || '');
              const cert = LocalDataService.getCertificateStatus(course, currentUser?.id || '', stats);
              const isCompleted = cert.earned;
              const awaitingFinalTest = cert.lessonsComplete && !cert.finalTestPassed;
              // A course locks when the student's pass ends (earned certificates stay)
              const locked = !LocalDataService.hasCourseAccess(currentUser, course);
              const passEnded = locked && !!LocalDataService.getExpiredPass(currentUser);

              return (
                <div key={course.id} className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', height: '160px' }}>
                    <img
                      src={course.thumbnail_url}
                      alt={course.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 0%, var(--bg-surface) 100%)',
                    }} />
                    <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem' }}>
                      {isCompleted ? (
                        <span className="badge badge-emerald">Course Completed</span>
                      ) : locked ? (
                        <span className="badge badge-amber">{passEnded ? 'Pass Ended' : 'Pass Needed'}</span>
                      ) : awaitingFinalTest ? (
                        <span className="badge badge-primary">Final Test Pending</span>
                      ) : (
                        <span className="badge badge-primary">In Progress</span>
                      )}
                    </div>
                  </div>

                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                        {course.title}
                      </h3>
                    </div>

                    <div>
                      {/* Progress Bar */}
                      <div style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>
                            {stats.completedLessons} of {stats.totalLessons} lessons
                          </span>
                          <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{stats.percentage}%</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${stats.percentage}%` }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {locked ? (
                          <Link href={`/subscribe?courseId=${course.id}`} className="btn btn-sm btn-primary" style={{ flexGrow: 1 }}>
                            <span>{passEnded ? 'Renew Pass to Continue' : 'Get a Pass to Continue'}</span>
                            <ArrowRight size={14} />
                          </Link>
                        ) : (
                          <Link
                            href={`/learn/${course.id}/${targetLessonId}`}
                            className={`btn btn-sm ${isCompleted || awaitingFinalTest ? 'btn-secondary' : 'btn-primary'}`}
                            style={{ flexGrow: 1 }}
                          >
                            <span>{isCompleted || awaitingFinalTest ? 'Review Material' : 'Resume Where You Stopped'}</span>
                            <ArrowRight size={14} />
                          </Link>
                        )}

                        {awaitingFinalTest && !locked && course.final_exam_id && (
                          <Link
                            href={`/cbt/${course.final_exam_id}`}
                            className="btn btn-primary btn-sm"
                            title="Pass the final test to earn your certificate"
                          >
                            <Award size={15} />
                            <span>Take Final Test</span>
                          </Link>
                        )}

                        {isCompleted && (
                          <button aria-label="View Certificate"
                            onClick={() => setSelectedCertificateCourse(course)}
                            className="btn btn-success btn-sm"
                            title="View Certificate"
                          >
                            <Award size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              You have not enrolled in any courses yet.
            </p>
            <Link href="/" className="btn btn-primary">
              Explore Course Catalog
            </Link>
          </div>
        )}
      </div>

      {/* Official Academic Records & Official Transcript Section */}
      <div style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
              Official Academic Records & Transcripts
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Comprehensive log of candidate matriculation, coursework progress, and Computer-Based Testing (CDT) evaluations.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setAutoPrintRecord(true);
                setIsRecordModalOpen(true);
              }}
              className="btn btn-secondary btn-sm"
            >
              <Printer size={15} />
              <span>Print Official Transcript</span>
            </button>
            <button
              onClick={() => {
                setAutoPrintRecord(false);
                setIsRecordModalOpen(true);
              }}
              className="btn btn-primary btn-sm"
            >
              <FileText size={15} />
              <span>Manage & View Full Record</span>
            </button>
          </div>
        </div>

        {/* Academic Record Summary Showcase Card */}
        <div className="glass-card" style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)',
          border: '1px solid var(--border-accent)',
          borderRadius: '1rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                background: 'var(--primary-strong)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                boxShadow: 'var(--shadow-md)',
              }}>
                <GraduationCap size={30} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Matriculation Dossier
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.1rem' }}>
                  {currentUser?.full_name || 'Scholar'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  Matric No: RJ-2026-ENG-{(currentUser?.id || 'usr_001').slice(-5).toUpperCase()} • Track: Full-Stack Software Engineering
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="badge badge-emerald" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', padding: '0.4rem 0.75rem' }}>
                <ShieldCheck size={14} />
                <span>Verified Academic Standing</span>
              </span>
              <button
                onClick={() => {
                  setAutoPrintRecord(false);
                  setIsRecordModalOpen(true);
                }}
                className="btn btn-secondary btn-sm"
                title="Send record to sponsor, employer, or registered email"
              >
                <Mail size={15} />
                <span>Send via Email</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Breakdown */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-subtle)',
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                Cumulative Standing
              </span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
                3.92 GPA
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--accent-emerald)', display: 'block', fontWeight: 600 }}>
                First Class Honours
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                Course Modules Completed
              </span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {totalCompletedLessons} Lessons
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                Across {enrolledCourses.length} Curricula
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                CDT / CBT Exam Assessment
              </span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                3 Passed (90% Avg)
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                Proctor Verified
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                Engineering Sandbox
              </span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-amber)' }}>
                48 Labs Logged
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                Python & WebAssembly Active
              </span>
            </div>
          </div>
        </div>
      </div>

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
              ReactJav Engineering Academy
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
              Has successfully mastered all modules, assessments, and technical checkpoints in{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{selectedCertificateCourse.title}</strong>.
            </p>

            {/* Certificate Meta */}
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
                  {new Date(verification.status === 'ready' ? verification.passedAt : Date.now()).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span>Date Issued</span>
              </div>

              <div>
                <span style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  {verification.status === 'ready'
                    ? verification.code.split('.').pop()
                    : `EDF-${selectedCertificateCourse.id.substring(4, 12).toUpperCase()}`}
                </span>
                <span>Credential Verification ID</span>
              </div>
            </div>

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
                  We have no server record of your final test pass yet, so this certificate has no verification link.
                  Make sure you&apos;re signed in, then take the final test again: your pass will be recorded and the link will appear here.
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
  const style: React.CSSProperties = { fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '-0.25rem 0 0.9rem' };
  if (active) {
    return (
      <p data-testid="pass-status" style={style}>
        Your {active.name.toLowerCase()} is active until <strong style={{ color: 'var(--text-primary)' }}>{day(active.expires_at)}</strong>.{' '}
        <Link href="/subscribe" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Extend it</Link>
      </p>
    );
  }
  if (pending) {
    return <p data-testid="pass-status" style={style}>Your {pending.plan_name.toLowerCase()} is waiting for the registrar to confirm your transfer.</p>;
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
