'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2, Star, Users, Award, Globe, DollarSign, ShieldCheck } from 'lucide-react';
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
      paddingBottom: '4rem',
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
        maxWidth: '1100px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div className={styles.text}>
        {/* Top Announcement Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0.6rem',
          padding: '0.45rem 1.25rem',
          borderRadius: '9999px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-accent)',
          marginBottom: '1.75rem',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          fontWeight: 600,
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: 'var(--primary)',
            fontWeight: 800,
            textTransform: 'uppercase',
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
          }}>
            <Sparkles size={14} color="var(--primary)" />
            <span>{content.announcement_badge}</span>
          </div>
          <span className="hero-announcement-detail" style={{ color: 'var(--border-focus)' }}>•</span>
          <span className="hero-announcement-detail" style={{ color: 'var(--text-secondary)' }}>
            {content.announcement_text}
          </span>
          <Link
            href="/subscribe"
            className="hero-announcement-detail"
            style={{
              color: 'var(--primary)',
              textDecoration: 'none',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem',
              marginLeft: '0.25rem',
            }}
          >
            <span>{content.announcement_link_text || 'Apply Now'}</span>
            <ArrowRight size={13} />
          </Link>
        </div>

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
            href="/subscribe"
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

        {/* Trust Badges & Social Proof Row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          padding: '1rem 1.5rem',
          borderRadius: '1.25rem',
          background: 'var(--bg-glass)',
          border: '1px solid var(--border-subtle)',
          width: 'fit-content',
          maxWidth: '100%',
          margin: '0 auto 3.5rem',
          boxShadow: 'var(--shadow-sm)',
        }}>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', color: 'var(--warning)' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill="#f59e0b" color="var(--warning)" />
              ))}
            </div>
            <span style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              4.9/5
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Learner Satisfaction
            </span>
          </div>

          <div className="hero-trust-divider" style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }} />

          {/* Verification Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CheckCircle2 size={16} color="var(--success)" />
            <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              100% Production-Grade Portfolios
            </span>
          </div>

          <div className="hero-trust-divider" style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }} />

          {/* Certified Testing */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <ShieldCheck size={16} color="var(--accent-purple)" />
            <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Timed CBT Verification
            </span>
          </div>
        </div>

        {/* 4 Impact Metrics Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.25rem',
          maxWidth: '1050px',
          margin: '0 auto',
        }}>
          <div className="glass-card" style={{
            padding: '1.25rem 1.4rem',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.85rem',
              background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Users size={24} color="var(--accent-cyan)" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {content.metric_1_value}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem', fontWeight: 600 }}>
                {content.metric_1_label}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{
            padding: '1.25rem 1.4rem',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.85rem',
              background: 'color-mix(in srgb, var(--success) 12%, transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Award size={24} color="var(--accent-emerald)" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {content.metric_2_value}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem', fontWeight: 600 }}>
                {content.metric_2_label}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{
            padding: '1.25rem 1.4rem',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.85rem',
              background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Globe size={24} color="var(--accent-purple)" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {content.metric_3_value}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem', fontWeight: 600 }}>
                {content.metric_3_label}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{
            padding: '1.25rem 1.4rem',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '1rem',
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.85rem',
              background: 'color-mix(in srgb, var(--warning) 12%, transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <DollarSign size={24} color="var(--accent-amber)" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {content.metric_4_value}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem', fontWeight: 600 }}>
                {content.metric_4_label}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
