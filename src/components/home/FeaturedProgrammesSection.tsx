'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Flame } from 'lucide-react';
import { Course } from '@/types';
import CourseCard from '@/components/home/CourseCard';

interface FeaturedProgrammesSectionProps {
  courses: Course[];
  userId?: string;
}

export default function FeaturedProgrammesSection({ courses, userId }: FeaturedProgrammesSectionProps) {
  // A short selection keeps the home page scannable; the full catalog is on /courses
  const HOME_COURSE_COUNT = 3;
  const published = courses.filter((c) => c.is_published !== false);
  const displayCourses = published.slice(0, HOME_COURSE_COUNT);
  const totalCount = published.length;

  return (
    <section id="featured-programmes" style={{ margin: '5rem 0', scrollMarginTop: '6rem' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
        marginBottom: '2.5rem',
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.3rem 0.85rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
            color: 'var(--primary)',
            fontSize: '0.78rem',
            fontWeight: 700,
            marginBottom: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            <Flame size={13} color="var(--danger)" />
            <span>Curated For 2026 Admissions</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.8vw, 2.75rem)',
            fontWeight: 900,
            color: 'var(--text-primary)',
            lineHeight: 1.2,
            letterSpacing: '-0.025em',
            margin: 0,
          }}>
            Core <span className="text-gradient">AI Skill Development Programmes</span>
          </h2>
          <p style={{
            fontSize: '1rem',
            color: 'var(--text-secondary)',
            marginTop: '0.5rem',
            maxWidth: '650px',
            lineHeight: 1.55,
          }}>
            Focused, high-impact Artificial Intelligence curricula covering AI Prompting & Data Annotation, AI Basics, and Large Language Models (LLMs).
          </p>
        </div>

        <Link
          href="/courses"
          className="btn btn-outline"
          style={{
            gap: '0.5rem',
            fontWeight: 700,
            fontSize: '0.9rem',
            padding: '0.75rem 1.5rem',
            borderRadius: '9999px',
          }}
        >
          <span>View all {totalCount} programmes</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Course Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: 'clamp(1.5rem, 2.5vw, 2rem)',
      }}>
        {displayCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            userId={userId}
          />
        ))}
      </div>

    </section>
  );
}
