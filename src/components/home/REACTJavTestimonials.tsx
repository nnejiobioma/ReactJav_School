'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { SiteTestimonialsContent } from '@/types';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';

interface REACTJavTestimonialsProps {
  content?: SiteTestimonialsContent;
}

/** Seconds each statement stays before the next one slides in. */
const SLIDE_SECONDS = 6;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Statement cards as a slider: one card at a time, moving on by itself.
 * Swipe or use the arrows and dots to move; hovering, focusing or the pause
 * button stops it. It doesn't move on its own when reduced motion is set.
 */
export default function REACTJavTestimonials({ content }: REACTJavTestimonialsProps) {
  const data = content || DEFAULT_SITE_CONTENT.testimonials;
  const items = (data.items || []).filter((item) => item?.quote?.trim());
  const count = items.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const next = (index + count) % count;
      track.scrollTo({ left: next * track.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      setActive(next);
    },
    [count]
  );

  // Keep the dots in step when the learner swipes.
  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== active && index >= 0 && index < count) setActive(index);
  };

  // Stay on the same card when the window is resized.
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (track) track.scrollTo({ left: active * track.clientWidth, behavior: 'auto' });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active]);

  const autoPlaying = playing && !held && !reducedMotion && count > 1;
  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') goTo(active + 1);
    }, SLIDE_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [autoPlaying, active, goTo]);

  const arrowStyle: React.CSSProperties = {
    width: '2.5rem',
    height: '2.5rem',
    borderRadius: '50%',
    border: '1px solid var(--border-subtle)',
    background: 'var(--bg-surface)',
    color: 'var(--text-primary)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    flexShrink: 0,
  };

  return (
    <section style={{ margin: 0 }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span style={{
          fontSize: '0.8rem',
          color: 'var(--accent-emerald)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          fontWeight: 700,
        }}>
          {data.eyebrow}
        </span>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          fontWeight: 900,
          color: 'var(--text-primary)',
          marginTop: '0.35rem',
          letterSpacing: '-0.02em',
        }}>
          {data.title}
        </h2>
        <p style={{
          fontSize: '1rem',
          color: 'var(--text-secondary)',
          maxWidth: '650px',
          margin: '0.75rem auto 0',
          lineHeight: 1.55,
        }}>
          {data.subtitle}
        </p>
      </div>

      {count > 0 && (
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={data.title || 'Statements'}
          style={{ maxWidth: '760px', margin: '0 auto' }}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
          }}
        >
          <div
            ref={trackRef}
            className="statement-slider-track"
            onScroll={onScroll}
            aria-live={autoPlaying ? 'off' : 'polite'}
            style={{
              display: 'flex',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              scrollbarWidth: 'none',
              borderRadius: '1.25rem',
            }}
          >
            {items.map((story, index) => (
              <div
                key={story.id || index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                style={{
                  flex: '0 0 100%',
                  scrollSnapAlign: 'start',
                  padding: '0.25rem',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  className="glass-card"
                  style={{
                    height: '100%',
                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                    borderRadius: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '1rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-sm)',
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.2rem' }} aria-label="5 out of 5 stars" role="img">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#f59e0b" color="var(--warning)" aria-hidden="true" />
                    ))}
                  </div>
                  <p style={{
                    fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
                    color: 'var(--text-primary)',
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                    margin: 0,
                  }}>
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  {story.outcome && (
                    <span style={{
                      fontSize: '0.8125rem',
                      color: 'var(--accent-cyan)',
                      fontWeight: 600,
                    }}>
                      {story.outcome}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {count > 1 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '1.25rem',
            }}>
              <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous statement" style={arrowStyle}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {items.map((story, index) => (
                  <button
                    key={story.id || index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show statement ${index + 1} of ${count}`}
                    aria-current={index === active ? 'true' : undefined}
                    style={{
                      // 24px tap area around a small dot
                      width: '1.5rem',
                      height: '1.5rem',
                      padding: 0,
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{
                      width: index === active ? '1.25rem' : '0.5rem',
                      height: '0.5rem',
                      borderRadius: '999px',
                      background: index === active ? 'var(--primary)' : 'var(--border-strong, var(--text-muted))',
                      transition: 'width 0.25s ease, background 0.25s ease',
                    }} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => goTo(active + 1)} aria-label="Next statement" style={arrowStyle}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause the slides' : 'Play the slides'}
                  style={{ ...arrowStyle, marginLeft: '0.25rem' }}
                >
                  {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
