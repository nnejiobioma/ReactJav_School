import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, Briefcase, Clock, Code2, Sparkles } from 'lucide-react';
import type { Course } from '@/types';
import { CAREER_PATHS } from '@/data/careerPaths';
import { requiredWeeks, resolveSteps } from './careerPathCourses';
import styles from './CareerPaths.module.css';

/** /career-paths: every career path as an illustrated card, built from the live course catalog. */
export default function CareerPathsIndex({ catalog }: { catalog: Course[] }) {
  const paths = CAREER_PATHS.map((path) => ({ path, steps: resolveSteps(path, catalog) })).filter((p) => p.steps.length > 0);
  const courseCount = new Set(paths.flatMap(({ steps }) => steps.map((s) => s.info.id))).size;

  return (
    <div className="container" style={{ maxWidth: '1180px', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <header className={styles.indexHero}>
        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}><Sparkles size={15} aria-hidden="true" /> Career paths</p>
          <h1 className={styles.heroTitle}>
            Pick a career. <span className={styles.heroHighlight}>We’ll map the way.</span>
          </h1>
          <p className={styles.heroLead}>
            Each path is a step-by-step set of ReactJav courses that builds the skills for one kind of job, and ends with
            a project you can show employers. Start with the first course and go at your own pace.
          </p>
          <ul className={styles.heroStats} aria-label="Career paths at a glance">
            <li><strong>{paths.length}</strong><span>career paths</span></li>
            <li><strong>{courseCount}</strong><span>courses inside</span></li>
            <li><strong><Award size={22} aria-hidden="true" /></strong><span>certificate for every course</span></li>
          </ul>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          {paths.slice(0, 3).map(({ path }, i) => (
            <img key={path.slug} src={`/career-paths/${path.slug}.svg`} alt="" className={styles[`heroArt${i}`]} width={640} height={300} />
          ))}
        </div>
      </header>

      <ul className={styles.pathGrid} aria-label="Career paths">
        {paths.map(({ path, steps }) => {
          const required = steps.filter((s) => !s.optional).length;
          const optional = steps.length - required;
          const weeks = requiredWeeks(steps);
          return (
            <li
              key={path.slug}
              className={`hover-card hover-card-lift ${styles.pathCard}`}
              style={{ '--path-accent': path.accent } as React.CSSProperties}
            >
              <div className={styles.cardArt}>
                <div className={styles.artClip}>
                  <img src={`/career-paths/${path.slug}.svg`} alt="" width={640} height={300} loading="lazy" />
                  <span className={styles.levelPill}>{path.level}</span>
                </div>
                <span className={`hover-card-icon ${styles.cardBadge}`} aria-hidden="true">{path.emoji}</span>
              </div>
              <div className={styles.cardBody}>
                <h2 className={styles.pathTitle}>
                  <Link href={`/career-paths/${path.slug}`} data-track="career_path_open" data-track-label={path.slug} data-track-place="career_paths_page" className={styles.cardLink}>{path.title}</Link>
                </h2>
                <p className={styles.pathTagline}>{path.tagline}</p>

                <p className={styles.jobsLabel}><Briefcase size={14} aria-hidden="true" /> Jobs you can aim for</p>
                <ul className={styles.jobChips}>
                  {path.jobTitles.slice(0, 2).map((j) => <li key={j}>{j}</li>)}
                  {path.jobTitles.length > 2 && <li className={styles.jobMore}>+{path.jobTitles.length - 2} more</li>}
                </ul>

                <div className={styles.stepDots} aria-label={`${required} required courses${optional ? `, ${optional} optional` : ''}`}>
                  {steps.map((s, i) => (
                    <span key={s.info.id} className={s.optional ? styles.dotOptional : styles.dot} style={{ animationDelay: `${i * 0.12}s` }} />
                  ))}
                </div>

                <ul className={styles.cardFacts}>
                  <li><BookOpen size={15} aria-hidden="true" /> {required} courses{optional ? ` + ${optional} optional` : ''}</li>
                  {weeks > 0 && <li><Clock size={15} aria-hidden="true" /> About {weeks} weeks</li>}
                  <li><Code2 size={15} aria-hidden="true" /> {path.coding}</li>
                </ul>

                <span className={styles.cardCta} aria-hidden="true">
                  Explore the path <ArrowRight size={16} />
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <section className={styles.helpBanner} aria-labelledby="paths-help-title">
        <div>
          <h2 id="paths-help-title" className={styles.helpTitle}>Not sure which path fits you?</h2>
          <p className={styles.helpText}>
            Start with the free AI Basics course, which begins most of our paths. Prefer a personal guide? Our 1-on-1 tutors
            can plan a path around your goals.
          </p>
        </div>
        <div className={styles.helpActions}>
          <Link href="/courses/ai-basics-getting-started-with-ai" className="btn btn-primary">Start AI Basics free</Link>
          <Link href="/academy" className="btn btn-secondary">Talk to a tutor</Link>
        </div>
      </section>
    </div>
  );
}
