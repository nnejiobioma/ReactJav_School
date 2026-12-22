'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, Timer, Users, Building, HeartHandshake, GraduationCap, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function WhyChooseReactJav() {

  const features = [
    {
      id: 1,
      icon: <Layers size={24} color="var(--primary)" />,
      title: 'Hands-On AI & RLHF Practice',
      tagline: 'Master real-world AI prompting, data annotation, and LLM workflows.',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 2,
      icon: <Timer size={24} color="var(--warning)" />,
      title: 'Timed CBT Examination Engine',
      tagline: 'Validate true engineering competency under realistic test conditions.',
      accentBg: 'color-mix(in srgb, var(--warning) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--warning) 25%, transparent)',
    },
    {
      id: 3,
      icon: <Users size={24} color="var(--success)" />,
      title: 'Dedicated Senior Mentorship',
      tagline: 'Never get stuck for hours. Screen-pair directly with senior practitioners.',
      accentBg: 'color-mix(in srgb, var(--success) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--success) 25%, transparent)',
    },
    {
      id: 4,
      icon: <Building size={24} color="var(--primary)" />,
      title: 'Dual Partition Platform Experience',
      tagline: 'Transparent public catalog meets gated campus intranet facility.',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 5,
      icon: <HeartHandshake size={24} color="var(--primary)" />,
      title: 'Foundation Grants & Sponsorships',
      tagline: 'Financial background will never stand between talent and opportunity.',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
    {
      id: 6,
      icon: <GraduationCap size={24} color="var(--primary)" />,
      title: 'Permanent Verifiable Credentials',
      tagline: 'Credentials employers can instantly trust and verify with one click.',
      accentBg: 'color-mix(in srgb, var(--primary) 8%, transparent)',
      borderAccent: 'color-mix(in srgb, var(--primary) 25%, transparent)',
    },
  ];

  return (
    <section style={{ margin: 0 }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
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
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        {features.map((feat) => (
          <div
            key={feat.id}
            className="why-card hover-card"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '1rem',
              padding: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
            }}
          >
            <div className="hover-card-icon" style={{
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '0.75rem',
              background: feat.accentBg,
              border: `1px solid ${feat.borderAccent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              {feat.icon}
            </div>
            <div>
              <h3 style={{ fontSize: '1.075rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.35rem', lineHeight: 1.3 }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                {feat.tagline}
              </p>
            </div>
          </div>
        ))}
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
          href="/sponsorship"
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
