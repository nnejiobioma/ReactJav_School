'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers, Timer, Users, Building, HeartHandshake, GraduationCap, ArrowRight, CheckCircle2, Sparkles, ShieldCheck, ChevronDown } from 'lucide-react';

export default function WhyChooseReactJav() {
  const [activeFeature, setActiveFeature] = useState<number>(0);

  const features = [
    {
      id: 1,
      icon: <Layers size={24} color="var(--primary)" />,
      badge: 'Applied AI Labs',
      title: 'Hands-On AI & RLHF Practice',
      tagline: 'Master real-world AI prompting, data annotation, and LLM workflows.',
      description: 'Go beyond surface-level chat tips. Every learner practices structured prompt engineering, Chain-of-Thought reasoning, RLHF preference ranking, and Large Language Model evaluation rubrics.',
      highlights: [
        'Structured Prompt Engineering & CoT',
        'RLHF & SFT Golden Dataset Annotation',
        'Transformer & LLM Context Mastery',
      ],
      metric: '100% Applied AI Portfolios',
      color: 'var(--primary)',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 2,
      icon: <Timer size={24} color="var(--warning)" />,
      badge: 'Certified Rigor',
      title: 'Timed CBT Examination Engine',
      tagline: 'Validate true engineering competency under realistic test conditions.',
      description: 'Graduation requires passing our 60-minute timed proctored Computer-Based Testing center. Questions test architectural judgment, debugging capabilities, and syntax precision under time limits.',
      highlights: [
        'Proctored 60-minute countdown system',
        'Cryptographically signed score report',
        'Zero open-book shortcuts or guessing',
      ],
      metric: 'Enterprise-Grade Testing',
      color: 'var(--warning)',
      accentBg: 'color-mix(in srgb, var(--warning) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--warning) 25%, transparent)',
    },
    {
      id: 3,
      icon: <Users size={24} color="var(--success)" />,
      badge: '1-on-1 Screen Pairing',
      title: 'Dedicated Senior Mentorship',
      tagline: 'Never get stuck for hours. Screen-pair directly with senior practitioners.',
      description: 'Book private, 1-on-1 virtual pairing sessions with vetted software architects. Get line-by-line PR reviews, architecture feedback, and personalized career roadmaps tailored to your pace.',
      highlights: [
        'Private 1080p screen-sharing pods',
        'Dual-signoff evaluation framework',
        'Tailored from age 5 to working adults',
      ],
      metric: 'Direct Mentor Signoff',
      color: 'var(--success)',
      accentBg: 'color-mix(in srgb, var(--success) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--success) 25%, transparent)',
    },
    {
      id: 4,
      icon: <Building size={24} color="var(--primary)" />,
      badge: 'Campus Architecture',
      title: 'Dual Partition Platform Experience',
      tagline: 'Transparent public catalog meets gated campus intranet facility.',
      description: 'Inspect full syllabi, lesson objectives, and lecture previews openly without friction. Then enter the gated Intranet Campus for real-time examinations, collaborative rooms, and code sandboxes.',
      highlights: [
        'Open curricula transparency for all',
        'Gated Intranet for enrolled students',
        'Role-governed student & instructor suites',
      ],
      metric: 'Zero-Friction Access',
      color: 'var(--primary)',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 5,
      icon: <HeartHandshake size={24} color="var(--primary)" />,
      badge: 'Global Sponsorships',
      title: 'Foundation Grants & $0 Upfront',
      tagline: 'Financial background will never stand between talent and opportunity.',
      description: 'Backed by global tech alliances and foundation endowments, we offer need-based full tuition sponsorship grants. High-performing fellows learn completely tuition-free with verified support.',
      highlights: [
        '100% sponsored scholarship options',
        'Flexible monthly split-tuition plans',
        'Equitable access across 54+ nations',
      ],
      metric: '$0 Upfront Grants',
      color: 'var(--primary)',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 6,
      icon: <GraduationCap size={24} color="var(--primary)" />,
      badge: 'Industry Verified',
      title: 'Permanent Verifiable Credentials',
      tagline: 'Credentials employers can instantly trust and verify with one click.',
      description: 'Every certificate comes with a permanent verification link, serial identification, and tamper-resistant metadata. Recruiters can independently inspect your exam scores and deployed milestone projects.',
      highlights: [
        'Permanent public verification URL',
        'Direct LinkedIn & resume integration',
        'Verified project milestone showcase',
      ],
      metric: '350,000+ Verified Issued',
      color: 'var(--primary)',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
  ];

  return (
    <section style={{ margin: '5rem 0 4rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3.5rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.3rem 0.85rem',
          borderRadius: '9999px',
          background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
          border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
          color: 'var(--primary)',
          fontSize: '0.78rem',
          fontWeight: 700,
          marginBottom: '1rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}>
          <Sparkles size={13} />
          <span>The ReactJav Difference</span>
        </div>

        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 900,
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
        }}>
          Why Engineers & Ambitious Learners{' '}
          <span className="text-gradient">Choose ReactJav</span>
        </h2>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--text-secondary)',
          marginTop: '1rem',
          lineHeight: 1.6,
        }}>
          We removed passive video watching and replaced it with hands-on architecture, proctored examinations, and private 1-on-1 mentorship.
        </p>
      </div>

      {/* Interactive Feature Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '1.75rem',
        marginBottom: '3rem',
      }}>
        {features.map((feat, index) => {
          const isSelected = activeFeature === index;
          return (
            <div
              key={feat.id}
              className={`why-card${isSelected ? ' is-open' : ''}`}
              role="button"
              tabIndex={0}
              aria-expanded={isSelected}
              onClick={() => setActiveFeature(isSelected ? -1 : index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveFeature(isSelected ? -1 : index);
                }
              }}
              style={{
                background: 'var(--bg-surface)',
                border: isSelected ? `2px solid ${feat.color}` : '1px solid var(--border-subtle)',
                borderRadius: '1.25rem',
                padding: '2rem 1.75rem',
                boxShadow: isSelected ? `0 12px 28px -6px color-mix(in srgb, ${feat.color} 15%, transparent)` : 'var(--shadow-sm)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div>
                {/* Header Row: Icon + Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '3.25rem',
                    height: '3.25rem',
                    borderRadius: '0.85rem',
                    background: feat.accentBg,
                    border: `1px solid ${feat.borderAccent}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {feat.icon}
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: feat.color,
                    background: feat.accentBg,
                    border: `1px solid ${feat.borderAccent}`,
                    padding: '0.25rem 0.65rem',
                    borderRadius: '9999px',
                  }}>
                    {feat.badge}
                  </span>
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem',
                  lineHeight: 1.3,
                }}>
                  {feat.title}
                </h3>

                <p style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: feat.color,
                  marginBottom: '0.85rem',
                  lineHeight: 1.45,
                }}>
                  {feat.tagline}
                </p>

                {/* Details: always shown on desktop; on phones only for the open card */}
                <div className="why-card-details">
                <p style={{
                  fontSize: '0.925rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '1.25rem',
                }}>
                  {feat.description}
                </p>

                {/* Highlights List */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.85rem',
                }}>
                  {feat.highlights.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                      <CheckCircle2 size={15} color={feat.color} style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div style={{
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {feat.metric}
                </span>
                {/* Phones only: the card opens and closes its details */}
                <span className="why-card-toggle" style={{
                  fontSize: '0.8rem',
                  color: feat.color,
                  fontWeight: 700,
                  alignItems: 'center',
                  gap: '0.2rem',
                }}>
                  <span>{isSelected ? 'Hide details' : 'Show details'}</span>
                  <ChevronDown size={14} style={{ transform: isSelected ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div style={{
        padding: '1.75rem 2rem',
        borderRadius: '1.25rem',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '3rem',
            height: '3rem',
            borderRadius: '50%',
            background: 'color-mix(in srgb, var(--success) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--success) 25%, transparent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <ShieldCheck size={22} color="var(--success)" />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              The ReactJav 100% Competency Assurance
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0', lineHeight: 1.5 }}>
              If you don't pass your timed CBT certification after completing your project milestones, your mentor stays with you at zero additional cost until you certify.
            </p>
          </div>
        </div>

        <Link
          href="/subscribe"
          className="btn btn-primary"
          style={{ whiteSpace: 'nowrap', gap: '0.5rem', padding: '0.75rem 1.6rem' }}
        >
          <span>Explore Tuition & Sponsorships</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
