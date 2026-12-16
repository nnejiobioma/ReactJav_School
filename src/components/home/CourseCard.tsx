'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, Calendar, CheckCircle2, ArrowRight, Sparkles, Flame, Laptop, Award } from 'lucide-react';
import { Course } from '@/types';
import { ENROLLMENTS_EVENT, LocalDataService } from '@/lib/supabase/client';
import ProgrammeCheckoutModal from '@/components/checkout/ProgrammeCheckoutModal';

interface CourseCardProps {
  course: Course;
  userId?: string;
  onEnrollSuccess?: () => void;
}

export default function CourseCard({ course, userId, onEnrollSuccess }: CourseCardProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  // Re-render when the student's enrolments change (e.g. an approval arrives)
  const [, setEnrollmentVersion] = useState(0);
  useEffect(() => {
    const refresh = () => setEnrollmentVersion((v) => v + 1);
    window.addEventListener(ENROLLMENTS_EVENT, refresh);
    return () => window.removeEventListener(ENROLLMENTS_EVENT, refresh);
  }, []);
  const currentUserId = userId || LocalDataService.getCurrentUser()?.id;
  const isEnrolled = currentUserId ? LocalDataService.isEnrolled(currentUserId, course.id) : false;

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!currentUserId || currentUserId === 'guest') {
      window.location.href = `/auth?mode=signup&courseId=${course.id}&redirect=${encodeURIComponent(`/subscribe?courseId=${course.id}`)}`;
      return;
    }
    setShowCheckout(true);
  };

  const trackBadgeColors: Record<string, { bg: string; text: string; border: string }> = {
    'AI & Data': {
      bg: 'color-mix(in srgb, var(--primary) 12%, transparent)',
      text: 'var(--primary)',
      border: 'color-mix(in srgb, var(--primary) 30%, transparent)',
    },
    'Software Engineering': {
      bg: 'color-mix(in srgb, var(--primary) 12%, transparent)',
      text: 'var(--primary)',
      border: 'color-mix(in srgb, var(--primary) 30%, transparent)',
    },
    'Creative & Design': {
      bg: 'color-mix(in srgb, var(--primary) 12%, transparent)',
      text: 'var(--primary)',
      border: 'color-mix(in srgb, var(--primary) 30%, transparent)',
    },
    'Entrepreneurship': {
      bg: 'color-mix(in srgb, var(--warning) 12%, transparent)',
      text: 'var(--warning)',
      border: 'color-mix(in srgb, var(--warning) 30%, transparent)',
    },
    'Game Development': {
      bg: 'color-mix(in srgb, var(--success) 12%, transparent)',
      text: 'var(--success)',
      border: 'color-mix(in srgb, var(--success) 30%, transparent)',
    },
  };

  const trackStyle = trackBadgeColors[course.track || 'Software Engineering'] || {
    bg: 'rgba(99, 102, 241, 0.12)',
    text: '#818cf8',
    border: 'color-mix(in srgb, var(--primary) 30%, transparent)',
  };

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: 0,
        overflow: 'hidden',
        position: 'relative',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '1.25rem',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = 'var(--border-accent)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-subtle)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      {/* Visual Image Header */}
      <div style={{ position: 'relative', width: '100%', height: '210px', overflow: 'hidden' }}>
        <img
          src={course.thumbnail_url}
          alt={course.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, var(--bg-inset) 0%, var(--bg-surface) 100%)',
        }} />

        {/* Top Badges: Status & Track */}
        <div style={{
          position: 'absolute',
          top: '0.85rem',
          left: '0.85rem',
          right: '0.85rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          {/* Track Tag */}
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            padding: '0.25rem 0.65rem',
            borderRadius: '9999px',
            // Solid dark chip: readable on light and dark course images alike
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: `1px solid ${trackStyle.border}`,
            maxWidth: '65%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {course.track || course.category}
          </span>

          {/* Status Badge */}
          {course.is_now_open ? (
            <span style={{
              fontSize: '0.8125rem',
              fontWeight: 700,
              padding: '0.22rem 0.6rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--success) 20%, transparent)',
              color: 'var(--success)',
              border: '1px solid color-mix(in srgb, var(--success) 40%, transparent)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--success-strong)',
                boxShadow: 'var(--shadow-md)',
              }} />
              NOW OPEN
            </span>
          ) : course.is_popular ? (
            <span style={{
              fontSize: '0.8125rem',
              fontWeight: 700,
              padding: '0.22rem 0.6rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--danger) 20%, transparent)',
              color: 'var(--danger)',
              border: '1px solid color-mix(in srgb, var(--danger) 40%, transparent)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}>
              <Flame size={12} color="var(--danger)" />
              POPULAR
            </span>
          ) : (
            <span style={{
              fontSize: '0.8125rem',
              fontWeight: 600,
              padding: '0.22rem 0.6rem',
              borderRadius: '9999px',
              background: 'color-mix(in srgb, var(--text-primary) 8%, transparent)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
              backdropFilter: 'blur(8px)',
            }}>
              {course.level}
            </span>
          )}
        </div>

        {/* Bottom Metadata inside Image: Enrollment or Cohort */}
        <div style={{
          position: 'absolute',
          bottom: '0.65rem',
          left: '0.85rem',
          right: '0.85rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.8125rem',
        }}>
          <span style={{
            color: '#ffffff',
            fontWeight: 600,
            background: 'rgba(0,0,0,0.6)',
            padding: '0.18rem 0.55rem',
            borderRadius: '0.4rem',
            border: '1px solid var(--border-subtle)',
            backdropFilter: 'blur(6px)',
          }}>
            {course.cohort_date ? `Next Cohort: ${course.cohort_date}` : 'Self-Paced'}
          </span>

          {isEnrolled && (
            <span style={{
              color: 'var(--success)',
              fontWeight: 700,
              background: 'color-mix(in srgb, var(--success) 25%, transparent)',
              padding: '0.18rem 0.55rem',
              borderRadius: '0.4rem',
              border: '1px solid color-mix(in srgb, var(--success) 40%, transparent)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              backdropFilter: 'blur(6px)',
            }}>
              <CheckCircle2 size={12} />
              Enrolled
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div style={{
        padding: 'clamp(1.15rem, 2.5vw, 1.6rem)',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between',
      }}>
        <div>
          {/* Programme Title */}
          <Link
            href={`/courses/${course.slug}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <h3 style={{
              fontSize: '1.26rem',
              fontWeight: 800,
              lineHeight: 1.35,
              marginBottom: '0.75rem',
              color: 'var(--text-primary)',
              letterSpacing: '-0.015em',
            }}>
              {course.title}
            </h3>
          </Link>

          {/* Outcome Statement (REACTJav style punchy career hook) */}
          <p style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            marginBottom: '1.35rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '4.2rem',
          }}>
            {course.outcome_hook || course.description}
          </p>

          {/* REACTJav Key Programme Metadata Strip */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.5rem',
            padding: '0.9rem 0.85rem',
            background: 'var(--bg-surface-elevated)',
            borderRadius: '0.75rem',
            border: '1px solid var(--border-subtle)',
            marginBottom: '1.35rem',
            fontSize: '0.82rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)', minWidth: 0 }}>
              <Clock size={15} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {course.duration_weeks ? `${course.duration_weeks} Weeks` : 'Self-Paced'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)', minWidth: 0 }}>
              <Laptop size={15} color="var(--accent-purple)" style={{ flexShrink: 0 }} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {course.weekly_hours || '20 hrs/week'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)', minWidth: 0 }}>
              <Award size={15} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {course.level}
              </span>
            </div>
          </div>

          {/* Skills Acquired Chips */}
          {course.skills && course.skills.length > 0 && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '1.5rem',
            }}>
              {course.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-surface-elevated)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '0.4rem',
                    border: '1px solid var(--border-subtle)',
                    fontWeight: 500,
                  }}
                >
                  {skill}
                </span>
              ))}
              {course.skills.length > 4 && (
                <span style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-muted)',
                  padding: '0.25rem 0.4rem',
                }}>
                  +{course.skills.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons: View Curriculum & Quick Enroll */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-subtle)',
        }}>
          <Link
            href={`/courses/${course.slug}`}
            className="btn btn-secondary btn-sm"
            style={{
              flex: 1,
              justifyContent: 'center',
              fontSize: '0.86rem',
              padding: '0.65rem 0.85rem',
            }}
          >
            <span>View Syllabus</span>
            <ArrowRight size={14} />
          </Link>

          {!isEnrolled ? (
            <Link
              href={
                !currentUserId || currentUserId === 'guest'
                  ? `/auth?mode=signup&courseId=${course.id}&redirect=${encodeURIComponent(`/subscribe?courseId=${course.id}`)}`
                  : `/subscribe?courseId=${course.id}`
              }
              className="btn btn-primary btn-sm"
              style={{
                flex: 1,
                justifyContent: 'center',
                fontSize: '0.86rem',
                padding: '0.65rem 0.85rem',
                background: 'var(--primary-strong)',
              }}
            >
              <Sparkles size={14} />
              <span>Enroll Now</span>
            </Link>
          ) : (
            <Link
              href={`/learn/${course.id}/${course.sections?.[0]?.lessons?.[0]?.id || 'overview'}`}
              className="btn btn-primary btn-sm"
              style={{
                flex: 1,
                justifyContent: 'center',
                fontSize: '0.86rem',
                padding: '0.65rem 0.85rem',
                background: 'var(--primary-strong)',
              }}
            >
              <span>Resume</span>
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>

      {/* Programme Tuition & Checkout Modal */}
      <ProgrammeCheckoutModal
        course={course}
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
      />
    </div>
  );
}
