'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { SiteHeroContent } from '@/types';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { HeroLearnerArt } from '@/components/illustrations';
import styles from './LandingHero.module.css';

interface LandingHeroProps {
  content?: SiteHeroContent;
}

export default function LandingHero({
  content = DEFAULT_SITE_CONTENT.hero,
}: LandingHeroProps) {
  return (
    <section style={{
      position: 'relative',
      paddingTop: '2.5rem',
      paddingBottom: 0,
      overflow: 'hidden',
    }}>
      {/* Background Ambient Glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(900px, 90vw)',
        height: '450px',
        background: 'radial-gradient(ellipse at center, color-mix(in srgb, var(--primary) 10%, transparent) 0%, color-mix(in srgb, var(--primary) 5%, transparent) 45%, transparent 75%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 1,
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div className={styles.text}>
        {/* Top link pill */}
        <Link
          href="/courses"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.45rem 1.1rem',
            borderRadius: '9999px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-accent)',
            marginBottom: '1.75rem',
            fontSize: '0.85rem',
            color: 'var(--primary)',
            textDecoration: 'none',
            fontWeight: 700,
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <span>{content.announcement_link_text || 'Explore AI Courses'}</span>
          <ArrowRight size={13} />
        </Link>

        </div>

        <div className={styles.grid}>
        <div className={styles.text}>
        {/* Main High-Impact Headline */}
        <h1 style={{
          fontSize: 'clamp(2.4rem, 5.2vw, 3.9rem)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.12,
          maxWidth: '1000px',
          margin: '0 auto 1.5rem',
          color: 'var(--text-primary)',
        }}>
          {content.title_prefix}{' '}
          <span style={{
            color: 'var(--primary)',
          }}>
            {content.title_highlight}
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p style={{
          fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '780px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.65,
        }}>
          {content.subtitle}
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className={styles.actions}>
          <a
            href="#featured-programmes"
            className="btn btn-primary btn-lg"
            style={{
              padding: '0.95rem 2.25rem',
              fontSize: '1.025rem',
              fontWeight: 800,
              gap: '0.6rem',
              borderRadius: '9999px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <span>Explore Programmes</span>
            <ArrowRight size={18} />
          </a>

          <Link
            href="/sponsorship"
            className="btn btn-outline btn-lg"
            style={{
              padding: '0.95rem 2rem',
              fontSize: '1.025rem',
              fontWeight: 700,
              gap: '0.5rem',
              borderRadius: '9999px',
              background: 'var(--bg-surface)',
            }}
          >
            <Sparkles size={17} color="var(--accent-purple)" />
            <span>Apply For Sponsorship</span>
          </Link>
        </div>

        </div>
        <div className={styles.art}>
          <HeroLearnerArt />
        </div>
        </div>
      </div>
    </section>
  );
}
