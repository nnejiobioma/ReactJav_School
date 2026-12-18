'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Terminal,
  Timer,
  Video,
} from 'lucide-react';
import IntranetGuard from '@/components/intranet/IntranetGuard';
import { Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import StudentRecordModal from '@/components/student/StudentRecordModal';

const STAFF_ROLES = ['instructor', 'admin', 'super_admin'];

/** One line saying what gives this person access to the intranet. */
function accessLabel(user: Profile | null): string {
  if (!user) return '';
  if (STAFF_ROLES.includes(user.role)) return 'Staff access';
  if (user.tutoring_enrolled) return `1-on-1 tutoring${user.tutoring_track_name ? `: ${user.tutoring_track_name}` : ''}`;
  const pass = LocalDataService.getActivePass(user);
  if (pass) {
    const until = new Date(pass.expires_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    return `${pass.name}, until ${until}`;
  }
  return 'Course access';
}

interface FacilityProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  action: string;
  accent: string;
}

function Facility({ href, icon, title, text, action, accent }: FacilityProps) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }} className="glass-card">
      <div style={{ padding: '1.75rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '0.75rem',
            background: `color-mix(in srgb, ${accent} 15%, transparent)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}>
            {icon}
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{title}</h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{text}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: accent, fontSize: '0.875rem', fontWeight: 600 }}>
          <span>{action}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export default function IntranetHubPage() {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [resumeHref, setResumeHref] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => {
      const user = LocalDataService.getCurrentUser();
      setCurrentUser(user);
      const last = user ? LocalDataService.getLastAccessedLesson(user.id) : null;
      setResumeHref(last?.course_id && last.lesson_id ? `/learn/${last.course_id}/${last.lesson_id}` : null);
    };
    refresh();
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  const isStaff = !!currentUser && STAFF_ROLES.includes(currentUser.role);
  const track = currentUser?.tutoring_enrolled
    ? ACADEMY_TRACKS.find((t) => t.id === currentUser.tutoring_track_id)
    : undefined;

  return (
    <IntranetGuard requiredFeatureTitle="Campus Intranet Portal">
      <div className="container" style={{ padding: '2.5rem 1rem 5rem' }}>
        {/* Welcome */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          borderRadius: '1.25rem',
          background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 8%, transparent) 0%, var(--bg-surface) 100%)',
          border: '1px solid var(--border-accent)',
          marginBottom: '2.5rem',
        }}>
          <div style={{ maxWidth: '620px' }}>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.5rem' }}>
              Campus Intranet
            </p>
            <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: '0 0 0.5rem' }}>
              Welcome, {currentUser?.full_name?.split(' ')[0] || 'there'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', margin: 0 }}>
              Everything for your studies in one place: live sessions with a tutor, final tests, the code sandbox and your learning record.
            </p>
          </div>

          <div style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
            padding: '1.25rem',
            minWidth: 'min(100%, 280px)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              {currentUser?.avatar_url && (
                <img
                  src={currentUser.avatar_url}
                  alt=""
                  style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
                />
              )}
              <div>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block' }}>
                  {currentUser?.full_name || 'Student'}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: 600 }} data-testid="intranet-access-label">
                  {accessLabel(currentUser)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsRecordModalOpen(true)}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', gap: '0.4rem' }}
            >
              <GraduationCap size={14} color="var(--primary)" aria-hidden="true" />
              <span>View my learning record</span>
            </button>
          </div>
        </div>

        {/* Tutoring track */}
        {track && (
          <section
            aria-label="Your tutoring track"
            style={{
              borderRadius: '1.25rem',
              border: '1px solid color-mix(in srgb, var(--success) 35%, transparent)',
              background: 'color-mix(in srgb, var(--success) 6%, transparent)',
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              <div style={{ maxWidth: '640px' }}>
                <span className="badge badge-emerald" style={{ fontSize: '0.8125rem' }}>1-on-1 tutoring</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.5rem 0 0.35rem' }}>
                  Your track: {currentUser?.tutoring_track_name || track.name}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                  Your tutor will go through these topics with you, at your pace.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/live" className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
                  <Video size={16} aria-hidden="true" /> Live sessions
                </Link>
                <Link href="/intranet/ide" className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
                  <Terminal size={16} aria-hidden="true" /> Code sandbox
                </Link>
              </div>
            </div>
            <ol style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '0.6rem',
            }}>
              {track.syllabus.map((topic, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.85rem',
                  background: 'var(--bg-surface)',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.85rem',
                  color: 'var(--text-primary)',
                }}>
                  <span style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ lineHeight: 1.35 }}>{topic}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Facilities */}
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
          What you can do here
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: 'clamp(1rem, 2.5vw, 1.5rem)',
        }}>
          {isStaff && (
            <Facility
              href="/instructor"
              icon={<GraduationCap size={22} color="var(--accent-emerald)" />}
              title="Instructor studio"
              text="Create and edit courses, lessons, quizzes and tutoring tracks."
              action="Open the studio"
              accent="var(--accent-emerald)"
            />
          )}
          <Facility
            href={resumeHref || '/courses'}
            icon={<BookOpen size={22} color="var(--primary)" />}
            title={resumeHref ? 'Continue learning' : 'Courses'}
            text={resumeHref ? 'Go back to the lesson you were last working on.' : 'Choose a course and start learning.'}
            action={resumeHref ? 'Resume my lesson' : 'Browse courses'}
            accent="var(--primary)"
          />
          <Facility
            href="/live"
            icon={<Video size={22} color="var(--primary)" />}
            title="Live sessions"
            text="See upcoming live classes with a tutor and join them online."
            action="See live sessions"
            accent="var(--primary)"
          />
          <Facility
            href="/cbt"
            icon={<Timer size={22} color="var(--accent-amber)" />}
            title="Final tests"
            text="Each course's final test opens once you have finished every lesson of that course. Pass it to earn the certificate."
            action="Go to final tests"
            accent="var(--accent-amber)"
          />
          <Facility
            href="/intranet/ide"
            icon={<Terminal size={22} color="var(--accent-emerald)" />}
            title="Code sandbox"
            text="Write and run Python, JavaScript, SQL and HTML right in your browser."
            action="Open the sandbox"
            accent="var(--accent-emerald)"
          />
          <Facility
            href="/dashboard"
            icon={<LayoutDashboard size={22} color="var(--accent-emerald)" />}
            title="My dashboard"
            text="Your courses, progress, test results and certificates."
            action="Open my dashboard"
            accent="var(--accent-emerald)"
          />
        </div>
      </div>

      <StudentRecordModal isOpen={isRecordModalOpen} onClose={() => setIsRecordModalOpen(false)} autoPrint={false} />
    </IntranetGuard>
  );
}
