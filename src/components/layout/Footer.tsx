'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check, GraduationCap } from 'lucide-react';
import { LocalDataService } from '@/lib/supabase/client';
import { useSiteData } from '@/components/common/SiteDataProvider';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { SiteFooterContent } from '@/types';
import AdminEditableSection from '@/components/admin/AdminEditableSection';
import AdminSectionEditorModal from '@/components/admin/AdminSectionEditorModal';
import styles from './Footer.module.css';

// The course topics in the catalog. Each link opens the catalog filtered to that topic.
const COURSE_TOPICS = [
  { label: 'AI Foundations', value: 'AI Foundations' },
  { label: 'Large Language Models', value: 'Large Language Models' },
  { label: 'Prompting & Data Annotation', value: 'Prompt Engineering & RLHF' },
  { label: 'Applied AI & Automation', value: 'Applied AI & Automation' },
  { label: 'Python Programming', value: 'Python Programming' },
  { label: 'Claude AI', value: 'Claude AI' },
  { label: 'AI for Business & Careers', value: 'AI for Business & Careers' },
];

export default function Footer() {
  const { siteContent: serverSiteContent } = useSiteData();
  const [footerContent, setFooterContent] = useState<SiteFooterContent>(serverSiteContent.footer || DEFAULT_SITE_CONTENT.footer);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadContent = () => {
      const config = LocalDataService.getSiteContent();
      setFooterContent(config.footer || DEFAULT_SITE_CONTENT.footer);
    };

    loadContent();

    const handleUpdate = () => {
      loadContent();
    };

    window.addEventListener('reactjav-site-content-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('reactjav-site-content-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return (
    <>
      <AdminEditableSection
        sectionKey="footer"
        sectionTitle="Footer"
        onEdit={() => setIsModalOpen(true)}
      >
        <footer className={styles.footer}>
          <div className="container">
            <div className={styles.grid}>
              {/* Brand */}
              <div className={styles.brand}>
                <Link href="/" className={`footer-link ${styles.logo}`} aria-label="ReactJav home">
                  <span className={styles.logoIcon} aria-hidden="true">
                    <GraduationCap size={18} color="#ffffff" />
                  </span>
                  <span>React<span className="text-gradient">Jav</span></span>
                </Link>
                <p className={styles.tagline}>{footerContent.brand_tagline}</p>
                <ul className={styles.points}>
                  {[footerContent.alliance_1, footerContent.alliance_2, footerContent.alliance_3]
                    .filter(Boolean)
                    .map((point) => (
                      <li key={point}>
                        <Check size={15} aria-hidden="true" className={styles.pointIcon} />
                        <span>{point}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <nav aria-label="Courses">
                <h2 className={styles.heading}>Courses</h2>
                <ul className={styles.links}>
                  {COURSE_TOPICS.map((topic) => (
                    <li key={topic.value}>
                      {/* A full page load, so the catalog picks up the topic even when it is already open */}
                      <a href={`/courses?topic=${encodeURIComponent(topic.value)}`} className="footer-link">{topic.label}</a>
                    </li>
                  ))}
                  <li><Link href="/courses" className="footer-link">All courses</Link></li>
                </ul>
              </nav>

              <nav aria-label="Learning">
                <h2 className={styles.heading}>Learning</h2>
                <ul className={styles.links}>
                  <li><Link href="/career-paths" className="footer-link">Career paths</Link></li>
                  <li><Link href="/subscribe" className="footer-link">Course passes</Link></li>
                  <li><Link href="/free-pass" className="footer-link">Free 1-month pass</Link></li>
                  <li><Link href="/academy" className="footer-link">1-on-1 tutoring</Link></li>
                  <li><Link href="/live" className="footer-link">Live sessions</Link></li>
                  <li><Link href="/cbt" className="footer-link">Final tests</Link></li>
                  <li><Link href="/intranet" className="footer-link">Campus Intranet</Link></li>
                </ul>
              </nav>

              <nav aria-label="ReactJav">
                <h2 className={styles.heading}>ReactJav</h2>
                <ul className={styles.links}>
                  <li><Link href="/about" className="footer-link">About us</Link></li>
                  <li><Link href="/blog" className="footer-link">Blog</Link></li>
                  <li><Link href="/careers" className="footer-link">Careers</Link></li>
                  <li><Link href="/contact" className="footer-link">Contact us</Link></li>
                  <li><Link href="/feedback" className="footer-link">Send feedback</Link></li>
                </ul>
              </nav>
            </div>

            <div className={styles.bottom}>
              <p>{footerContent.copyright_text}</p>
              <ul className={styles.legal}>
                <li><Link href="/privacy" className="footer-link">Privacy Policy</Link></li>
                <li><Link href="/terms" className="footer-link">Terms of Service</Link></li>
                <li><Link href="/cookies" className="footer-link">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </footer>
      </AdminEditableSection>

      <AdminSectionEditorModal
        sectionKey="footer"
        sectionTitle="Footer"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaved={() => {
          const config = LocalDataService.getSiteContent();
          setFooterContent(config.footer || DEFAULT_SITE_CONTENT.footer);
        }}
      />
    </>
  );
}
