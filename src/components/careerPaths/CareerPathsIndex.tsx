import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Code2 } from 'lucide-react';
import type { Course } from '@/types';
import { CAREER_PATHS } from '@/data/careerPaths';
import { requiredWeeks, resolveSteps } from './careerPathCourses';
import pageStyles from '@/components/sponsorship/SponsorshipForm.module.css';
import styles from './CareerPaths.module.css';

/** /career-paths: every career path as a card, built from the live course catalog. */
export default function CareerPathsIndex({ catalog }: { catalog: Course[] }) {
  const paths = CAREER_PATHS.map((path) => ({ path, steps: resolveSteps(path, catalog) })).filter((p) => p.steps.length > 0);

  return (
    <div className={`container ${pageStyles.page}`} style={{ maxWidth: '1120px' }}>
      <header className={pageStyles.header}>
        <p className={pageStyles.eyebrow}>Career paths</p>
        <h1 className={pageStyles.title}>Pick a career. We’ll show you the courses, in order.</h1>
        <p className={pageStyles.lead}>
          Each career path is a step-by-step set of ReactJav courses that builds the skills for one kind of job, and
          ends with a project you can show employers. Start with the first course and work through at your own pace.
        </p>
      </header>

      <ul className={styles.pathGrid} aria-label="Career paths">
        {paths.map(({ path, steps }) => {
          const required = steps.filter((s) => !s.optional).length;
          const weeks = requiredWeeks(steps);
          return (
            <li key={path.slug} className={`glass-card hover-card ${styles.pathCard}`} style={{ '--path-accent': path.accent } as React.CSSProperties}>
              <span className={`hover-card-icon ${styles.pathEmoji}`} aria-hidden="true">{path.emoji}</span>
              <h2 className={styles.pathTitle}>
                <Link href={`/career-paths/${path.slug}`} className={styles.cardLink}>{path.title}</Link>
              </h2>
              <p className={styles.pathTagline}>{path.tagline}</p>
              <ul className={styles.facts}>
                <li><BookOpen size={15} aria-hidden="true" /> {required} courses{steps.length > required ? ` + ${steps.length - required} optional` : ''}</li>
                {weeks > 0 && <li><Clock size={15} aria-hidden="true" /> About {weeks} weeks</li>}
                <li><Code2 size={15} aria-hidden="true" /> {path.coding}</li>
              </ul>
              <p className={styles.level}>{path.level}</p>
              <span className={styles.cardMore} aria-hidden="true">
                See the path <ArrowRight size={15} />
              </span>
            </li>
          );
        })}
      </ul>

      <section className={`glass-card ${styles.helpCard}`} aria-labelledby="paths-help-title">
        <h2 id="paths-help-title" className={styles.helpTitle}>Not sure which path fits you?</h2>
        <p className={styles.muted}>
          Start with the free <Link href="/courses/ai-basics-getting-started-with-ai">AI Basics</Link> course, which begins
          most of our paths. Prefer a personal guide? Our <Link href="/academy">1-on-1 tutors</Link> can plan a path around
          your goals.
        </p>
      </section>
    </div>
  );
}
