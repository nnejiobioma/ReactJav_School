import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Briefcase, Map } from 'lucide-react';
import { CAREER_PATHS } from '@/data/careerPaths';
import styles from './CareerPathsShowcase.module.css';

const FEATURED = ['data-analyst', 'prompt-engineer-ai-workflows', 'web-developer-ai', 'ai-data-annotator'];

/** Home page banner that sends visitors to the career paths. */
export default function CareerPathsShowcase() {
  const featured = FEATURED.map((slug) => CAREER_PATHS.find((p) => p.slug === slug)).filter((p): p is (typeof CAREER_PATHS)[number] => !!p);
  const more = CAREER_PATHS.length - featured.length;

  return (
    <section className={styles.banner} aria-labelledby="home-paths-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.text}>
        <p className={styles.eyebrow}><Map size={15} aria-hidden="true" /> New: career paths</p>
        <h2 id="home-paths-title" className={styles.title}>
          Don’t just take courses. <span className={styles.highlight}>Train for a job.</span>
        </h2>
        <p className={styles.lead}>
          Choose the career you want and follow a ready-made path of ReactJav courses, in the right order, ending with a
          project you can show employers.
        </p>
        <ul className={styles.points}>
          <li><Briefcase size={17} aria-hidden="true" /> {CAREER_PATHS.length} paths, from AI data annotator to AI engineer</li>
          <li><Award size={17} aria-hidden="true" /> A certificate for every course you finish</li>
          <li><ArrowRight size={17} aria-hidden="true" /> Track your progress along the way</li>
        </ul>
        <div className={styles.actions}>
          <Link href="/career-paths" data-track="career_paths_click" data-track-place="home_banner" className={styles.ctaPrimary}>
            Explore career paths <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className={styles.tiles} aria-label="Featured career paths">
        {featured.map((p) => (
          <li key={p.slug} className={`hover-card hover-card-lift ${styles.tile}`} style={{ '--path-accent': p.accent } as React.CSSProperties}>
            <div className={styles.tileArt}>
              <img src={`/career-paths/${p.slug}.svg`} alt="" width={640} height={300} loading="lazy" />
            </div>
            <div className={styles.tileBody}>
              <span className={`hover-card-icon ${styles.tileEmoji}`} aria-hidden="true">{p.emoji}</span>
              <div>
                <h3 className={styles.tileTitle}>
                  <Link href={`/career-paths/${p.slug}`} data-track="career_path_open" data-track-label={p.slug} data-track-place="home_banner" className={styles.tileLink}>{p.title}</Link>
                </h3>
                <p className={styles.tileMeta}>{p.steps.filter((s) => !s.optional).length} courses · {p.coding}</p>
              </div>
            </div>
          </li>
        ))}
        {more > 0 && (
          <li className={styles.moreTile}>
            <Link href="/career-paths" className={styles.moreLink}>+{more} more paths <ArrowRight size={16} aria-hidden="true" /></Link>
          </li>
        )}
      </ul>
    </section>
  );
}
