'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clock, Pause, Play, Sparkles } from 'lucide-react';
import { BlogPost } from '@/types';

/** Seconds before the slider moves on by one article. */
const SLIDE_SECONDS = 6;
/** Space between cards, in px (matches .blog-slider-track gap). */
const GAP_PX = 24;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Recent blog posts as a slider: three cards side by side (two on tablets,
 * one on phones), moving on one card at a time. Today's picks come first
 * (see orderDailyPosts). Hover, keyboard focus or the pause button stops it;
 * it doesn't move by itself when reduced motion is set.
 */
export default function AIBlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [perView, setPerView] = useState(3);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = posts.length;
  const lastStart = Math.max(0, count - perView);

  const step = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + GAP_PX : 0;
  };

  // Cards per view follow the CSS breakpoints; measure them.
  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    const measure = () => {
      const track = trackRef.current;
      const first = track?.firstElementChild as HTMLElement | null;
      if (!track || !first) return;
      setPerView(Math.max(1, Math.round((track.clientWidth + GAP_PX) / (first.offsetWidth + GAP_PX))));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = index > lastStart ? 0 : index < 0 ? lastStart : index;
      track.scrollTo({ left: next * step(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      setActive(next);
    },
    [lastStart]
  );

  const onScroll = () => {
    const track = trackRef.current;
    const s = step();
    if (!track || !s) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const index = atEnd ? lastStart : Math.round(track.scrollLeft / s);
    if (index !== active) setActive(Math.min(lastStart, Math.max(0, index)));
  };

  const autoPlaying = playing && !held && !reducedMotion && lastStart > 0;
  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') goTo(active + 1);
    }, SLIDE_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [autoPlaying, active, goTo]);

  if (posts.length === 0) return null;

  return (
    <section
      style={{
        margin: 0,
        background: 'var(--blog-bg)',
        color: 'var(--blog-text)',
        border: '1px solid var(--blog-border)',
        borderRadius: '1.25rem',
        padding: 'clamp(1.75rem, 3.5vw, 3rem)',
        backgroundImage:
          'linear-gradient(var(--blog-grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--blog-grid-line) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        boxShadow: 'var(--shadow-md)',
        transition: 'background-color 0.25s ease, color 0.25s ease',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '2.25rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--blog-border)',
        }}
      >
        <div>
          <h2
            style={{
              fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)',
              fontWeight: 900,
              color: 'var(--blog-text)',
              margin: 0,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
            }}
          >
            From Our <span style={{ color: 'var(--blog-accent-cyan)' }}>Blog</span>
          </h2>
          <p
            style={{
              fontSize: '0.96rem',
              color: 'var(--blog-text-secondary)',
              marginTop: '0.5rem',
              maxWidth: '680px',
              marginBottom: 0,
            }}
          >
            Explore deep-dive technical articles on Frontier LLMs, AI Coding & Web Development,
            RLHF Data Annotation, and remote AI job opportunities.
          </p>
        </div>

        <Link
          href="/blog"
          className="btn btn-outline"
          style={{ gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem', padding: '0.75rem 1.5rem', borderRadius: '9999px' }}
        >
          <span>View all articles</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Slider: three theme-adaptive cards per view */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Blog articles"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
        }}
      >
        <div ref={trackRef} className="blog-slider-track" onScroll={onScroll}>
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="blog-slider-card"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
            >
              <Link
                href={`/blog/${post.slug}`}
                style={{
                  width: '100%',
                  height: '100%',
                  boxSizing: 'border-box',
                  background: 'var(--blog-surface)',
                  border: '1px solid var(--blog-border)',
                  borderRadius: '0.6rem',
                  padding: '1.35rem',
                  textDecoration: 'none',
                  color: 'var(--blog-text)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.8125rem',
                      color: 'var(--blog-text-muted)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <span>
                      {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span
                      style={{
                        color: 'var(--blog-text-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <Clock size={11} /> {post.reading_time_minutes}m
                    </span>
                  </div>

                  <span
                    style={{
                      display: 'inline-block',
                      background: 'var(--blog-btn-bg)',
                      color: 'var(--blog-btn-text)',
                      padding: '0.18rem 0.55rem',
                      borderRadius: '0.2rem',
                      fontSize: '0.8125rem',
                      fontWeight: 800,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {post.category}
                  </span>

                  <h3
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 800,
                      color: 'var(--blog-text)',
                      lineHeight: 1.35,
                      marginBottom: '0.6rem',
                    }}
                  >
                    {post.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--blog-text-secondary)',
                      lineHeight: 1.55,
                      margin: 0,
                    }}
                  >
                    {post.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--blog-border)',
                    fontSize: '0.8125rem',
                    fontWeight: 800,
                    color: 'var(--blog-accent-emerald)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Sparkles size={12} /> Key takeaways included
                  </span>
                  <span
                    style={{
                      color: 'var(--blog-text)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    Read <ArrowUpRight size={13} color="var(--blog-accent-cyan)" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {lastStart > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '1.5rem',
            }}
          >
            <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous articles" className="blog-slider-btn">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {Array.from({ length: lastStart + 1 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show articles from ${index + 1} of ${count}`}
                  aria-current={index === active ? 'true' : undefined}
                  className="blog-slider-dot"
                >
                  <span
                    style={{
                      width: index === active ? '1.25rem' : '0.5rem',
                      height: '0.5rem',
                      borderRadius: '999px',
                      background: index === active ? 'var(--blog-accent-cyan)' : 'var(--blog-border)',
                      transition: 'width 0.25s ease, background 0.25s ease',
                    }}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goTo(active + 1)} aria-label="Next articles" className="blog-slider-btn">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause the articles slider' : 'Play the articles slider'}
                className="blog-slider-btn"
                style={{ marginLeft: '0.25rem' }}
              >
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
