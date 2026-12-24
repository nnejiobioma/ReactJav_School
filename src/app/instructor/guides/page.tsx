'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, BookOpenCheck, CheckCircle2, Clock, ExternalLink, GraduationCap, Printer, ShieldCheck } from 'lucide-react';
import AccessGuard from '@/components/auth/AccessGuard';
import { useSiteData } from '@/components/common/SiteDataProvider';
import { ACADEMY_TRACKS, type AcademyTrack } from '@/data/academyTracks';
import { authedFetch } from '@/lib/supabase/client';
import type { GuideLesson, GuideLessonStudy, TutoringGuide, TutoringGuideListItem } from '@/types/tutoringGuide';

/**
 * Tutoring guides: lesson-by-lesson teaching guides for the 1-on-1 tracks.
 * The guides come from /api/tutoring/guides, which sends them only to
 * instructors and admins. ?track=<id> opens one guide.
 */

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.25rem 1.5rem',
};
const h2: React.CSSProperties = { fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', margin: '2.25rem 0 0.85rem' };
const h3: React.CSSProperties = { fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '1.1rem 0 0.5rem' };
const text: React.CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 };
const list: React.CSSProperties = { ...text, paddingLeft: '1.25rem', display: 'grid', gap: '0.35rem' };
const label: React.CSSProperties = { fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' };

async function getJson(url: string): Promise<{ ok: boolean; body: any }> {
  try {
    const res = await authedFetch(url, { cache: 'no-store' });
    return { ok: res.ok, body: await res.json().catch(() => ({})) };
  } catch {
    return { ok: false, body: { error: 'Could not reach the server. Check your connection and try again.' } };
  }
}

const formatDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });

function Steps({ steps }: { steps: { minutes: number; activity: string }[] }) {
  return (
    <ol style={{ ...list, listStyle: 'none', paddingLeft: 0 }}>
      {steps.map((s, i) => (
        <li key={i} style={{ display: 'grid', gridTemplateColumns: '4.2rem 1fr', gap: '0.6rem' }}>
          <span style={{ fontWeight: 700, color: 'var(--primary)', whiteSpace: 'nowrap' }}>{s.minutes} min</span>
          <span>{s.activity}</span>
        </li>
      ))}
    </ol>
  );
}

const strong: React.CSSProperties = { color: 'var(--text-primary)' };

/** A lesson's study notes: background reading for the tutor, and sources to look up */
function StudyNotes({ study }: { study: GuideLessonStudy }) {
  return (
    <section
      className="guide-study"
      aria-label="Study notes and sources"
      style={{
        display: 'grid',
        gap: '0.85rem',
        padding: '1rem 1.1rem',
        borderRadius: '0.8rem',
        background: 'color-mix(in srgb, var(--primary) 5%, transparent)',
        border: '1px solid color-mix(in srgb, var(--primary) 22%, transparent)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
        <GraduationCap size={17} aria-hidden="true" style={{ color: 'var(--primary)' }} /> Study notes
      </div>
      {study.notes.map((n, i) => <p key={i} style={text}>{n}</p>)}

      {study.keyTerms.length > 0 && (
        <div>
          <div style={label}>Key words</div>
          <dl style={{ margin: '0.4rem 0 0', display: 'grid', gap: '0.35rem' }}>
            {study.keyTerms.map((k) => (
              <div key={k.term} style={{ ...text, display: 'grid', gridTemplateColumns: 'minmax(7rem, 11rem) 1fr', gap: '0.75rem' }}>
                <dt style={{ ...strong, fontWeight: 700 }}>{k.term}</dt>
                <dd style={{ margin: 0 }}>{k.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {study.walkthrough && study.walkthrough.length > 0 && (
        <div>
          <div style={label}>Walking through the example</div>
          <ol style={{ ...list, marginTop: '0.4rem' }}>
            {study.walkthrough.map((w) => <li key={w}>{w}</li>)}
          </ol>
        </div>
      )}

      {study.misconceptions.length > 0 && (
        <div>
          <div style={label}>Misunderstandings to listen for</div>
          <ul style={{ ...list, marginTop: '0.4rem' }}>
            {study.misconceptions.map((m) => (
              <li key={m.idea}>
                <strong style={strong}>“{m.idea}”</strong> {m.correction}
              </li>
            ))}
          </ul>
        </div>
      )}

      {study.questions && study.questions.length > 0 && (
        <div>
          <div style={label}>Questions to ask</div>
          <ul style={{ ...list, marginTop: '0.4rem' }}>
            {study.questions.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </div>
      )}

      {study.sources.length > 0 && (
        <div>
          <div style={label}>Sources to look up</div>
          <ul style={{ ...list, marginTop: '0.4rem' }}>
            {study.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  {s.label}
                  <ExternalLink size={12} aria-hidden="true" style={{ marginLeft: '0.25rem', verticalAlign: '-1px' }} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                : {s.note}
                <span className="print-url"> {s.url}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function Lesson({ lesson }: { lesson: GuideLesson }) {
  return (
    <details className="guide-lesson" style={{ ...card, padding: '0.9rem 1.25rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)' }}>
        Lesson {lesson.number}: {lesson.title}
        {lesson.study && (
          <span style={{ marginLeft: '0.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)', whiteSpace: 'nowrap' }}>
            · study notes
          </span>
        )}
      </summary>
      <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.85rem' }}>
        <p style={text}>
          <strong style={{ color: 'var(--text-primary)' }}>Goal:</strong> {lesson.goal}
        </p>
        <div>
          <div style={label}>Lesson plan</div>
          <div style={{ marginTop: '0.4rem' }}>
            <Steps steps={lesson.steps} />
          </div>
        </div>
        {lesson.example && (
          <div>
            <div style={label}>Example to build together</div>
            <pre
              style={{
                margin: '0.4rem 0 0',
                padding: '0.85rem 1rem',
                borderRadius: '0.6rem',
                background: 'var(--bg-elevated, rgba(15, 23, 42, 0.06))',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                lineHeight: 1.55,
                overflowX: 'auto',
                whiteSpace: 'pre',
              }}
            >
              <code>{lesson.example.code}</code>
            </pre>
          </div>
        )}
        <p style={text}>
          <strong style={{ color: 'var(--text-primary)' }}>Check:</strong> {lesson.check}
        </p>
        <p style={text}>
          <strong style={{ color: 'var(--text-primary)' }}>Homework:</strong> {lesson.homework}
        </p>
        {lesson.study && <StudyNotes study={lesson.study} />}
      </div>
    </details>
  );
}

function GuideView({ guide, track }: { guide: TutoringGuide; track?: AcademyTrack }) {
  // Printing shows every lesson, not only the open ones
  useEffect(() => {
    const openAll = () => document.querySelectorAll<HTMLDetailsElement>('details.guide-lesson').forEach((d) => (d.open = true));
    window.addEventListener('beforeprint', openAll);
    return () => window.removeEventListener('beforeprint', openAll);
  }, []);

  return (
    <article className="guide-sheet">
      <header style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          <span className="badge badge-emerald" style={{ gap: '0.3rem' }}>
            <ShieldCheck size={13} aria-hidden="true" /> Instructors and admins only
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Updated {formatDate(guide.updated)}</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.3rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.6rem' }}>
          {track?.icon ? `${track.icon} ` : ''}
          {track?.name || guide.trackId}: instructor guide
        </h1>
        <p style={text}>{guide.summary}</p>
      </header>

      <section aria-labelledby="g-glance">
        <h2 id="g-glance" style={{ ...h2, marginTop: 0 }}>At a glance</h2>
        <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
          {guide.atAGlance.map((row) => (
            <div key={row.label}>
              <div style={label}>{row.label}</div>
              <div style={{ color: 'var(--text-primary)', marginTop: '0.2rem', lineHeight: 1.5 }}>{row.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="g-before">
        <h2 id="g-before" style={h2}>Before the first lesson</h2>
        <ul style={list}>
          {guide.beforeFirstLesson.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section aria-labelledby="g-first">
        <h2 id="g-first" style={h2}>The first lesson: finding the starting level</h2>
        <p style={text}>{guide.firstLesson.intro}</p>
        <h3 style={h3}>Questions to ask</h3>
        <ul style={list}>
          {guide.firstLesson.questions.map((q) => <li key={q}>{q}</li>)}
        </ul>
        <h3 style={h3}>Choosing the pace</h3>
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {guide.firstLesson.placement.map((p) => (
            <div key={p.ifLearner} style={{ ...card, padding: '0.85rem 1.1rem' }}>
              <p style={text}>
                <strong style={{ color: 'var(--text-primary)' }}>If the learner {p.ifLearner}:</strong> {p.then}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="g-shape">
        <h2 id="g-shape" style={h2}>How each lesson runs</h2>
        <div style={card}>
          <Steps steps={guide.lessonShape} />
        </div>
        <h3 style={h3}>Teaching tips</h3>
        <ul style={list}>
          {guide.teachingTips.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <section aria-labelledby="g-lessons">
        <h2 id="g-lessons" style={h2}>Lesson plans</h2>
        <p style={{ ...text, marginBottom: '0.5rem' }} className="no-print">
          Open a lesson to see its plan
          {guide.modules.some((m) => m.lessons.some((l) => l.study)) ? ', study notes and sources to look up' : ''}. Printing includes
          every lesson.
        </p>
        {guide.modules.map((m, i) => (
          <div key={m.title} style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ ...h3, fontSize: '1.12rem' }}>
              Module {i + 1}: {m.title}
            </h3>
            <div style={{ display: 'grid', gap: '0.55rem' }}>
              {m.lessons.map((l) => <Lesson key={l.number} lesson={l} />)}
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <div style={label}>Common mistakes in this module</div>
              <ul style={{ ...list, marginTop: '0.4rem' }}>
                {m.commonMistakes.map((c) => (
                  <li key={c.mistake}>
                    <strong style={{ color: 'var(--text-primary)' }}>{c.mistake}.</strong> {c.help}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="g-projects">
        <h2 id="g-projects" style={h2}>Projects and marking</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {guide.projects.map((p) => (
            <div key={p.title} style={card} className="guide-block">
              <h3 style={{ ...h3, marginTop: 0 }}>{p.title}</h3>
              <div style={{ ...label, marginBottom: '0.4rem' }}>{p.when}</div>
              <p style={text}>{p.brief}</p>
              <h4 style={{ ...h3, fontSize: '0.95rem' }}>Must have</h4>
              <ul style={list}>
                {p.mustHave.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <h4 style={{ ...h3, fontSize: '0.95rem' }}>Ideas for learners who finish early</h4>
              <ul style={list}>
                {p.stretch.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <h4 style={{ ...h3, fontSize: '0.95rem' }}>Marking guide</h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <thead>
                    <tr>
                      {['What to look at', 'Secure', 'Still developing'].map((hd) => (
                        <th key={hd} scope="col" style={{ textAlign: 'left', padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>
                          {hd}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.rubric.map((r) => (
                      <tr key={r.criterion}>
                        <th scope="row" style={{ textAlign: 'left', padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontWeight: 600 }}>
                          {r.criterion}
                        </th>
                        <td style={{ padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-subtle)' }}>{r.secure}</td>
                        <td style={{ padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-subtle)' }}>{r.developing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="g-adapt">
        <h2 id="g-adapt" style={h2}>Adapting for different learners</h2>
        <ul style={list}>
          {guide.adapting.map((a) => (
            <li key={a.learner}>
              <strong style={{ color: 'var(--text-primary)' }}>{a.learner}:</strong> {a.advice}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="g-cert">
        <h2 id="g-cert" style={h2}>Certificate requirements</h2>
        <p style={text}>{guide.certificate.intro}</p>
        <ul style={{ ...list, listStyle: 'none', paddingLeft: 0, marginTop: '0.6rem' }}>
          {guide.certificate.requirements.map((r) => (
            <li key={r} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <CheckCircle2 size={17} aria-hidden="true" color="var(--primary)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="g-report">
        <h2 id="g-report" style={h2}>Progress reports</h2>
        <p style={text}>{guide.progressReport.intro}</p>
        <ol style={{ ...list, marginTop: '0.6rem' }}>
          {guide.progressReport.headings.map((hd) => <li key={hd}>{hd}</li>)}
        </ol>
      </section>

      <section aria-labelledby="g-safe">
        <h2 id="g-safe" style={h2}>Safeguarding and safety</h2>
        <ul style={list}>
          {guide.safeguarding.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section aria-labelledby="g-res">
        <h2 id="g-res" style={h2}>Resources</h2>
        <ul style={list}>
          {guide.resources.map((r) => (
            <li key={r.label}>
              {r.url ? (
                <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  {r.label}
                </a>
              ) : (
                <strong style={{ color: 'var(--text-primary)' }}>{r.label}</strong>
              )}
              : {r.note}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function GuidesPage() {
  const params = useSearchParams();
  const router = useRouter();
  const trackId = params.get('track') || '';
  const { tracks: siteTracks } = useSiteData();
  const tracks: AcademyTrack[] = Array.isArray(siteTracks) && siteTracks.length ? siteTracks : ACADEMY_TRACKS;

  const [available, setAvailable] = useState<TutoringGuideListItem[] | null>(null);
  const [guide, setGuide] = useState<TutoringGuide | null>(null);
  const [error, setError] = useState('');
  const [loadingGuide, setLoadingGuide] = useState(false);

  useEffect(() => {
    getJson('/api/tutoring/guides').then(({ ok, body }) => {
      if (ok && Array.isArray(body?.guides)) setAvailable(body.guides);
      else {
        setAvailable([]);
        setError(body?.error || 'Could not load the guides.');
      }
    });
  }, []);

  const openGuide = useCallback(async (id: string) => {
    setGuide(null);
    setError('');
    if (!id) return;
    setLoadingGuide(true);
    const { ok, body } = await getJson(`/api/tutoring/guides?track=${encodeURIComponent(id)}`);
    setLoadingGuide(false);
    if (ok && body?.guide) setGuide(body.guide);
    else setError(body?.error || 'Could not load this guide.');
  }, []);

  useEffect(() => {
    openGuide(trackId);
  }, [trackId, openGuide]);

  const track = tracks.find((t) => t.id === trackId);

  return (
    <div className="container guide-page" style={{ padding: '3rem 1.25rem 5rem', maxWidth: '980px' }}>
      <style>{`
        .print-url { display: none; }
        @media print {
          @page { margin: 14mm; }
          .print-url { display: inline; font-size: 0.8em; color: #475569; word-break: break-all; }
          .guide-study { background: #ffffff !important; }
          body > *:not(main) { display: none !important; }
          html, body { background: #ffffff !important; }
          .no-print { display: none !important; }
          .guide-page {
            --text-primary: #0f172a;
            --text-secondary: #334155;
            --text-muted: #64748b;
            --border-subtle: #cbd5e1;
            --bg-surface: #ffffff;
            padding: 0 !important;
          }
          .guide-block { break-inside: avoid; }
          .guide-lesson:not(:has(.guide-study)) { break-inside: avoid; }
          pre { white-space: pre-wrap !important; }
        }
      `}</style>

      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <Link
          href={trackId ? '/instructor/guides' : '/instructor'}
          className="btn btn-secondary btn-sm"
          style={{ gap: '0.4rem' }}
        >
          <ArrowLeft size={15} aria-hidden="true" /> {trackId ? 'All tutoring guides' : 'Instructor Studio'}
        </Link>
        {guide && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()} style={{ gap: '0.4rem' }}>
            <Printer size={15} aria-hidden="true" /> Print or save as PDF
          </button>
        )}
      </div>

      {!trackId && (
        <>
          <header style={{ marginBottom: '1.75rem', maxWidth: '680px' }}>
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.6rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <BookOpenCheck size={30} aria-hidden="true" color="var(--primary)" /> Tutoring guides
            </h1>
            <p style={text}>
              Lesson-by-lesson teaching guides for the 1-on-1 tutoring tracks: lesson plans, examples, projects, marking and
              safeguarding. Only instructors and admins can see them.
            </p>
          </header>

          {error && <p role="alert" style={{ ...text, color: 'var(--danger, #dc2626)', marginBottom: '1rem' }}>{error}</p>}
          {available === null ? (
            <p style={text}>Loading guides…</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '0.85rem' }}>
              {tracks.map((t) => {
                const g = available.find((x) => x.trackId === t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!g}
                    onClick={() => router.push(`/instructor/guides?track=${encodeURIComponent(t.id)}`)}
                    style={{ ...card, textAlign: 'left', cursor: g ? 'pointer' : 'default', opacity: g ? 1 : 0.6, display: 'grid', gap: '0.35rem', font: 'inherit' }}
                  >
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.02rem' }}>
                      {t.icon} {t.name}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t.sub}</span>
                    {g ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
                        <BookOpenCheck size={14} aria-hidden="true" /> {g.lessons} lesson plans
                        {g.studyLessons > 0 ? ` with study notes` : ''} · updated {formatDate(g.updated)}
                      </span>
                    ) : (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <Clock size={14} aria-hidden="true" /> Guide coming soon
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      {trackId && (
        <>
          {loadingGuide && <p style={text}>Loading the guide…</p>}
          {error && <p role="alert" style={{ ...text, color: 'var(--danger, #dc2626)' }}>{error}</p>}
          {guide && <GuideView guide={guide} track={track} />}
        </>
      )}
    </div>
  );
}

export default function TutoringGuidesPage() {
  return (
    <AccessGuard level="instructor" pageTitle="Tutoring guides">
      <Suspense fallback={null}>
        <GuidesPage />
      </Suspense>
    </AccessGuard>
  );
}
