import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, CheckCircle2, Clock, Code2, Flag, GraduationCap, Hourglass } from 'lucide-react';
import type { Course } from '@/types';
import type { CareerPath } from '@/data/careerPaths';
import { lessonCount, requiredWeeks, resolveSteps } from './careerPathCourses';
import PathProgress, { type PathCourse } from './PathProgress';
import pageStyles from '@/components/sponsorship/SponsorshipForm.module.css';
import styles from './CareerPaths.module.css';

/** /career-paths/[slug]: the path's courses in order, what you learn, and your progress. */
export default function CareerPathDetail({ path, catalog }: { path: CareerPath; catalog: Course[] }) {
  const steps = resolveSteps(path, catalog);
  const weeks = requiredWeeks(steps);
  const progressCourses: PathCourse[] = steps.map((s) => ({
    id: s.info.id,
    slug: s.info.slug,
    title: s.info.title,
    final_exam_id: s.info.final_exam_id,
    optional: s.optional,
  }));
  let stepNo = 0;

  return (
    <div className={`container ${pageStyles.page}`} style={{ maxWidth: '1120px', '--path-accent': path.accent } as React.CSSProperties}>
      <Link href="/career-paths" className={styles.back}>
        <ArrowLeft size={15} aria-hidden="true" /> All career paths
      </Link>

      <div className={styles.detailHead}>
      <header className={pageStyles.header}>
        <p className={pageStyles.eyebrow}>Career path · {path.level}</p>
        <h1 className={pageStyles.title}>
          <span aria-hidden="true">{path.emoji} </span>
          {path.title}
        </h1>
        <p className={pageStyles.lead}>{path.about}</p>
        <ul className={styles.facts}>
          <li><GraduationCap size={15} aria-hidden="true" /> {steps.filter((s) => !s.optional).length} courses</li>
          {weeks > 0 && <li><Clock size={15} aria-hidden="true" /> About {weeks} weeks at each course’s suggested pace</li>}
          <li><Code2 size={15} aria-hidden="true" /> {path.coding}</li>
        </ul>
        <p className={styles.muted}><strong>Who it’s for:</strong> {path.whoFor}</p>
      </header>
      <img src={`/career-paths/${path.slug}.svg`} alt="" className={styles.detailArt} width={640} height={300} />
      </div>

      <div className={styles.detailLayout}>
        <div>
          <h2 className={styles.sectionTitle}>The courses, in order</h2>
          <ol className={styles.stepList}>
            {steps.map((s) => {
              if (!s.optional) stepNo += 1;
              const lessons = lessonCount(s.info);
              return (
                <li key={s.course} className={`glass-card hover-card ${styles.stepCard}`}>
                  <span className={`hover-card-icon ${styles.stepNo}`} aria-hidden="true">{s.optional ? '+' : stepNo}</span>
                  <div className={styles.stepBody}>
                    <h3 className={styles.stepTitle}>
                      <Link href={`/courses/${s.info.slug}`} className={styles.cardLink}>{s.info.title}</Link>
                      {s.optional && <span className={styles.optionalTag}>Optional</span>}
                    </h3>
                    <p className={styles.stepWhy}>{s.why}</p>
                    <ul className={styles.stepFacts}>
                      <li>{s.info.level}</li>
                      {s.info.duration_weeks ? <li>{s.info.duration_weeks} {s.info.duration_weeks === 1 ? 'week' : 'weeks'}</li> : null}
                      {lessons > 0 && <li>{lessons} lessons</li>}
                      <li>{s.info.price === 0 ? 'Free' : 'Included in course passes'}</li>
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>

          {path.comingLater && path.comingLater.length > 0 && (
            <div className={styles.comingLater}>
              <p className={styles.subHeading}><Hourglass size={15} aria-hidden="true" /> Coming later to this path</p>
              <p className={styles.muted}>
                We’re writing more courses to complete this path: {path.comingLater.join(', ')}. You can start now; new
                courses will appear here when they’re ready.
              </p>
            </div>
          )}

          <h2 className={styles.sectionTitle}><Flag size={20} aria-hidden="true" /> Final project</h2>
          <p className={styles.bodyText}>{path.finalProject}</p>
        </div>

        <aside className={styles.sidebar}>
          <PathProgress pathTitle={path.title} courses={progressCourses} />

          <div className={`glass-card ${styles.sideCard}`}>
            <h2 className={styles.progressTitle}>Skills you’ll build</h2>
            <ul className={styles.checkList}>
              {path.skills.map((skill) => (
                <li key={skill}><CheckCircle2 size={16} aria-hidden="true" /> {skill}</li>
              ))}
            </ul>
          </div>

          <div className={`glass-card ${styles.sideCard}`}>
            <h2 className={styles.progressTitle}><Briefcase size={17} aria-hidden="true" /> Jobs this leads to</h2>
            <ul className={styles.tagList}>
              {path.jobTitles.map((job) => <li key={job}>{job}</li>)}
            </ul>
            <p className={styles.smallNote}>Job titles vary by employer and country.</p>
          </div>

          <div className={`glass-card ${styles.sideCard}`}>
            <h2 className={styles.progressTitle}>How to get access</h2>
            <p className={styles.muted}>
              A <Link href="/subscribe">course pass</Link> unlocks every course on this path, and each course you finish
              earns its own certificate. You can also check whether the <Link href="/free-pass">free one-month pass</Link> is open.
            </p>
            {path.tutoringTrack && (
              <p className={styles.muted}>
                Want a personal tutor? Our <Link href="/academy#tracks">{path.tutoringTrack.name}</Link> 1-on-1 track covers
                the same ground with live lessons.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
