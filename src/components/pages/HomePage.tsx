'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import LandingHero from '@/components/home/LandingHero';
import WhyChooseReactJav from '@/components/home/WhyChooseReactJav';
import FeaturedProgrammesSection from '@/components/home/FeaturedProgrammesSection';
import CareerPathsShowcase from '@/components/home/CareerPathsShowcase';
import AIBlogPreviewSection from '@/components/home/AIBlogPreviewSection';
import REACTJavLearningModel from '@/components/home/REACTJavLearningModel';
import REACTJavTestimonials from '@/components/home/REACTJavTestimonials';
import REACTJavFaq from '@/components/home/REACTJavFaq';
import AdminEditableSection from '@/components/admin/AdminEditableSection';
import AdminSectionEditorModal from '@/components/admin/AdminSectionEditorModal';
import { BlogPost, Course, Profile, SiteContentConfig } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { useSiteData } from '@/components/common/SiteDataProvider';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { Sparkles } from 'lucide-react';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';
import { FreePassBanner } from '@/components/freePass/FreePassBanner';
import { getTutoringWhatsAppUrl } from '@/data/academyTracks';

export default function HomePage({
  initialCourses,
  latestPosts,
}: {
  initialCourses: Course[];
  latestPosts: BlogPost[];
}) {
  const serverData = useSiteData();
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [siteContent, setSiteContent] = useState<SiteContentConfig>(serverData.siteContent);
  const [activeEditModal, setActiveEditModal] = useState<{ key: keyof SiteContentConfig; title: string } | null>(null);

  useEffect(() => {
    setCourses(LocalDataService.getCourses());
    setCurrentUser(LocalDataService.getCurrentUser());
    setSiteContent(LocalDataService.getSiteContent());

    const handleStorageChange = () => {
      setCourses(LocalDataService.getCourses());
      setCurrentUser(LocalDataService.getCurrentUser());
      setSiteContent(LocalDataService.getSiteContent());
    };

    const handleSiteContentUpdate = () => {
      setSiteContent(LocalDataService.getSiteContent());
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('reactjav-site-content-updated', handleSiteContentUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('reactjav-site-content-updated', handleSiteContentUpdate);
    };
  }, []);

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--home-section-gap)', paddingBottom: 'var(--home-section-gap)' }}>
      {/* 1. High-Converting Landing Hero with Platform Mockup & Trust Stats */}
      <AdminEditableSection
        sectionKey="hero"
        sectionTitle="Hero & Platform Metrics"
        onEdit={() => setActiveEditModal({ key: 'hero', title: 'Hero & Platform Metrics' })}
      >
        <LandingHero content={siteContent.hero} />
      </AdminEditableSection>

      {/* The free 1-month pass offer (shown only while it is open, or while the visitor's pass runs) */}
      <FreePassBanner />

      {/* 2. Programmes: what people come for */}
      <FeaturedProgrammesSection courses={courses} userId={currentUser?.id} />

      {/* Career paths: courses grouped toward a job */}
      <CareerPathsShowcase />

      {/* 3. How it works */}
      <AdminEditableSection
        sectionKey="learning_model"
        sectionTitle="ReactJav Learning Framework Pillars"
        onEdit={() => setActiveEditModal({ key: 'learning_model', title: 'ReactJav Learning Framework Pillars' })}
      >
        <REACTJavLearningModel content={siteContent.learning_model} />
      </AdminEditableSection>

      {/* 4. Why ReactJav */}
      <WhyChooseReactJav />

      {/* 5. Direct 1-on-1 Tutoring Spotlight */}
      <AdminEditableSection
        sectionKey="direct_tutoring"
        sectionTitle="Direct 1-on-1 Tutoring & Academy Spotlight"
        onEdit={() => setActiveEditModal({ key: 'direct_tutoring', title: 'Direct 1-on-1 Tutoring & Academy Spotlight' })}
      >
        <div style={{
          margin: 0,
          padding: 'clamp(2rem, 4vw, 3.75rem) clamp(1.5rem, 3vw, 2.75rem)',
          borderRadius: '1.75rem',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
        }}>
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-emerald" style={{ fontSize: '0.8125rem', padding: '0.25rem 0.65rem', whiteSpace: 'nowrap' }}>
                {siteContent.direct_tutoring?.badge || '1-on-1 tutoring'}
              </span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {siteContent.direct_tutoring?.eyebrow || 'Live lessons with your own tutor'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                margin: 0,
              }}>
                {siteContent.direct_tutoring?.title || 'Prefer learning with a personal tutor?'}
              </h2>
              <p style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '780px',
                margin: 0,
              }}>
                {siteContent.direct_tutoring?.description || 'One-hour live online lessons, one learner at a time, for ages 5 and up. Choose a track, send a request, and we will contact you to arrange lesson times.'}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2.5rem',
            }}>
              <div className="hover-card hover-card-lift" style={{
                padding: '1.5rem',
                borderRadius: '1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}>
                <div className="hover-card-icon" style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'inline-block' }}>👶 🧠</div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {siteContent.direct_tutoring?.zone_1_title || 'Starting out'}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                  {siteContent.direct_tutoring?.zone_1_desc || 'Junior Dev Track (ages 5–10), Logic & Problem Solving, and Python Programming.'}
                </div>
              </div>

              <div className="hover-card hover-card-lift" style={{
                padding: '1.5rem',
                borderRadius: '1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}>
                <div className="hover-card-icon" style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'inline-block' }}>🌐 📱</div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {siteContent.direct_tutoring?.zone_2_title || 'Building real projects'}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                  {siteContent.direct_tutoring?.zone_2_desc || 'Web Development, App Development, Digital Design, and Working as a Developer.'}
                </div>
              </div>

              <div className="hover-card hover-card-lift" style={{
                padding: '1.5rem',
                borderRadius: '1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}>
                <div className="hover-card-icon" style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'inline-block' }}>🛠️ 🎯</div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {siteContent.direct_tutoring?.zone_3_title || 'Build your own track'}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                  {siteContent.direct_tutoring?.zone_3_desc || 'Tell us what the learner wants to learn, such as schoolwork or a project, and we plan the lessons around it.'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link
                href="/academy"
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2rem',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  background: 'var(--primary-strong)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <Sparkles size={16} />
                <span>{siteContent.direct_tutoring?.cta_primary_text || 'See the tutoring tracks'}</span>
              </Link>

              <a
                href={getTutoringWhatsAppUrl()}
                data-track="whatsapp_click"
                data-track-place="home_tutoring"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.5rem',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  textDecoration: 'none',
                }}
              >
                <WhatsAppIcon size={16} color="#25D366" />
                <span>{siteContent.direct_tutoring?.cta_whatsapp_text || 'Chat on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>
      </AdminEditableSection>

      {/* 6. Learner stories */}
      <AdminEditableSection
        sectionKey="testimonials"
        sectionTitle="Learner Voices & Proven Career Outcomes"
        onEdit={() => setActiveEditModal({ key: 'testimonials', title: 'Learner Voices & Proven Career Outcomes' })}
      >
        <REACTJavTestimonials content={siteContent.testimonials} />
      </AdminEditableSection>

      {/* 7. Frequently asked questions */}
      <AdminEditableSection
        sectionKey="faq"
        sectionTitle="Frequently Asked Questions (FAQ)"
        onEdit={() => setActiveEditModal({ key: 'faq', title: 'Frequently Asked Questions (FAQ)' })}
      >
        <REACTJavFaq content={siteContent.faq} />
      </AdminEditableSection>

      {/* 8. Latest from the blog */}
      <AIBlogPreviewSection posts={latestPosts} />

      {/* 9. Final call to action */}
      <AdminEditableSection
        sectionKey="bottom_cta"
        sectionTitle="Bottom Call-To-Action Banner"
        onEdit={() => setActiveEditModal({ key: 'bottom_cta', title: 'Bottom Call-To-Action Banner' })}
      >
        <div style={{
          marginTop: 0,
          padding: 'clamp(2.5rem, 5vw, 4rem) 2rem',
          borderRadius: '1.75rem',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
            fontWeight: 900,
            color: 'var(--text-primary)',
            marginBottom: '1rem',
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
          }}>
            {siteContent.bottom_cta?.title_prefix || 'Ready to'}{' '}
            <span style={{
              color: 'var(--primary)',
            }}>
              {siteContent.bottom_cta?.title_highlight || 'Do Hard Things'}
            </span>?
          </h2>
          <p style={{
            fontSize: '1.08rem',
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            margin: '0 auto 2.25rem',
            lineHeight: 1.65,
          }}>
            {siteContent.bottom_cta?.subtitle || 'Start with AI Prompting and Data Annotation, AI Basics, or Intro to Large Language Models (LLM). Enrol today and build verifiable AI expertise.'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              href="/courses"
              className="btn btn-primary btn-lg"
              style={{
                padding: '0.95rem 2.25rem',
                fontSize: '1.025rem',
                fontWeight: 800,
                gap: '0.55rem',
                borderRadius: '9999px',
                background: 'var(--primary-strong)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <Sparkles size={17} />
              <span>{siteContent.bottom_cta?.cta_primary_text || 'Apply For A Programme'}</span>
            </Link>
            <Link
              href="/sponsorship"
              className="btn btn-secondary btn-lg"
              style={{
                padding: '0.95rem 2rem',
                fontSize: '1.025rem',
                borderRadius: '9999px',
              }}
            >
              <span>{siteContent.bottom_cta?.cta_secondary_text || 'View Tuition & Sponsorships'}</span>
            </Link>
          </div>
        </div>
      </AdminEditableSection>

      {/* Global Section Editor Modal for Administrators */}
      <AdminSectionEditorModal
        sectionKey={activeEditModal?.key || null}
        sectionTitle={activeEditModal?.title || ''}
        isOpen={!!activeEditModal}
        onClose={() => setActiveEditModal(null)}
        onSaved={() => {
          setSiteContent(LocalDataService.getSiteContent());
        }}
      />
    </div>
  );
}
