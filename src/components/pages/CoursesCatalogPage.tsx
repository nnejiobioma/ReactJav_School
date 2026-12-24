'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import CourseCard from '@/components/home/CourseCard';
import REACTJavFaq from '@/components/home/REACTJavFaq';
import { Course, Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { Filter, Search } from 'lucide-react';

const tracks = [
  'All Programmes',
  'Prompt Engineering & RLHF',
  'AI Foundations',
  'Large Language Models',
  'Applied AI & Automation',
  'Python Programming',
  'Claude AI',
  'AI for Business & Careers',
];

export default function CoursesCatalogPage({ initialCourses }: { initialCourses: Course[] }) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState('All Programmes');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedStatus, setSelectedStatus] = useState('All');

  useEffect(() => {
    setCourses(LocalDataService.getCourses());
    setCurrentUser(LocalDataService.getCurrentUser());

    // Links such as /courses?topic=Python%20Programming open the catalog on that topic
    const topic = new URLSearchParams(window.location.search).get('topic');
    if (topic && tracks.includes(topic)) setSelectedTrack(topic);

    const handleStorageChange = () => {
      setCourses(LocalDataService.getCourses());
      setCurrentUser(LocalDataService.getCurrentUser());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((c) => {
    const matchesTrack =
      selectedTrack === 'All Programmes' ||
      c.track === selectedTrack ||
      c.category === selectedTrack;

    const matchesSearch =
      searchQuery.trim() === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.skills && c.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (c.outcome_hook && c.outcome_hook.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesLevel = selectedLevel === 'All Levels' || c.level === selectedLevel;

    const matchesStatus =
      selectedStatus === 'All' ||
      (selectedStatus === 'Now Open' && c.is_now_open) ||
      (selectedStatus === 'Popular' && c.is_popular);

    return matchesTrack && matchesSearch && matchesLevel && matchesStatus;
  });

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      {/* Catalogue header: title, search and result count */}
      <header id="programmes-catalog" style={{ padding: '2.5rem 0 1.5rem', scrollMarginTop: '6rem' }}>
        <h1 style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
          fontWeight: 800,
          color: 'var(--text-primary)',
          lineHeight: 1.2,
          margin: 0,
        }}>
          Courses
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: '0.5rem 0 1.5rem', maxWidth: '640px', lineHeight: 1.55 }}>
          Practical AI programmes in prompting, data annotation, AI foundations, large language models and automation.
        </p>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', margin: '-0.75rem 0 1.5rem' }}>
          Working toward a job?{' '}
          <Link href="/career-paths" style={{ color: 'var(--primary)', fontWeight: 700 }}>
            Follow a career path
          </Link>{' '}
          and take the right courses in the right order.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <label htmlFor="course-search" className="sr-only">Search courses</label>
          <div style={{ position: 'relative', flex: '1 1 320px', maxWidth: '560px' }}>
            <Search
              size={18}
              aria-hidden="true"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              id="course-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course, skill or topic"
              style={{
                width: '100%',
                padding: '0.8rem 1rem 0.8rem 2.6rem',
                borderRadius: '0.75rem',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
              }}
            />
          </div>
          <span aria-live="polite" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Showing {filteredCourses.length} of {courses.length} courses
          </span>
        </div>
      </header>

      <div>
        {/* ReactJav Track Tabs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.6rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          marginBottom: '1.5rem',
        }}>
          {tracks.map((track) => {
            const isActive = selectedTrack === track;
            return (
              <button
                key={track}
                onClick={() => setSelectedTrack(track)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  padding: '0.6rem 1.3rem',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-subtle)',
                  background: isActive ? 'var(--primary-strong)' : 'var(--bg-surface)',
                  color: isActive ? 'var(--on-primary)' : 'var(--text-secondary)',
                  boxShadow: isActive ? 'var(--shadow-md)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {track}
              </button>
            );
          })}
        </div>

        {/* Secondary Sub-filters: Level & Status */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
          fontSize: '0.825rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Filter size={14} />
              Filter by Level:
            </span>
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: '0.5rem',
                  background: selectedLevel === lvl ? 'var(--bg-surface-elevated)' : 'transparent',
                  color: selectedLevel === lvl ? 'var(--text-primary)' : 'var(--text-muted)',
                  border: selectedLevel === lvl ? '1px solid var(--border-accent)' : '1px solid transparent',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: selectedLevel === lvl ? 600 : 400,
                }}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Status:</span>
            {['All', 'Now Open', 'Popular'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: '0.5rem',
                  background: selectedStatus === status ? 'color-mix(in srgb, var(--primary) 20%, transparent)' : 'transparent',
                  color: selectedStatus === status ? 'var(--primary)' : 'var(--text-muted)',
                  border: selectedStatus === status ? '1px solid var(--border-accent)' : '1px solid transparent',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: selectedStatus === status ? 600 : 400,
                }}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Program Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 350px), 1fr))',
          gap: 'clamp(1.5rem, 3vw, 2.25rem)',
          marginBottom: '4rem',
        }}>
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              userId={currentUser?.id}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem', marginBottom: '4rem' }}>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            No programmes found matching your filters in <strong>{selectedTrack}</strong>.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTrack('All Programmes');
              setSelectedLevel('All Levels');
              setSelectedStatus('All');
            }}
            className="btn btn-secondary btn-sm"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* FAQ */}
      <REACTJavFaq />
    </div>
  );
}
