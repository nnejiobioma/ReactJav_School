'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, MessageCircle, Pencil, Video } from 'lucide-react';
import { AcademyTrack, getTutoringWhatsAppUrl } from '@/data/academyTracks';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';
import AdminTrackEditorModal from '@/components/academy/AdminTrackEditorModal';
import { LocalDataService } from '@/lib/supabase/client';
import { useSiteData } from '@/components/common/SiteDataProvider';
import { TutoringCallArt } from '@/components/illustrations';
import heroStyles from './academy.module.css';

const CUSTOM_TRACK_ID = 'build-your-own-track';

const steps = [
  {
    title: 'Choose a track',
    text: 'Pick the track that fits the learner’s age and interests. Not sure? Send us a message and we’ll help.',
  },
  {
    title: 'Send a request',
    text: 'Fill in a short form. It takes about three minutes. If the learner is under 18, a parent or guardian fills it in. You’ll need a free ReactJav account.',
  },
  {
    title: 'We contact you',
    text: 'We get in touch to agree lesson times and explain the fees. Nothing is paid when you send the request.',
  },
  {
    title: 'Start your lessons',
    text: 'Each lesson is a one-hour live video call. The tutor and learner share screens to code together.',
  },
];

const groups = [
  { zone: 'zone-01', title: 'Starting out', text: 'For children and complete beginners.' },
  { zone: 'zone-02', title: 'Building real projects', text: 'For teenagers and adults who are ready to build websites, apps, designs, AI and data projects, or to use AI at work.' },
] as const;

const faqs = [
  {
    q: 'Who are the lessons for?',
    a: 'Children from age 5, teenagers and adults. Each track shows the ages it suits best.',
  },
  {
    q: 'What does the learner need?',
    a: 'A computer or tablet with a good internet connection, a camera and a microphone. Each track lists anything else it needs under “What’s covered”.',
  },
  {
    q: 'How often are the lessons?',
    a: 'Each lesson lasts one hour. Most learners have two a week, but you can choose one, two or three a week on the form and say which times suit you.',
  },
  {
    q: 'How much does it cost?',
    a: 'We explain the fees when we contact you about your request, before any lessons are booked. Nothing is paid when you send the request.',
  },
  {
    q: 'Can I try the self-paced courses instead?',
    a: 'Yes. The online courses are a separate option that you study on your own, at your own pace.',
  },
];

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.5rem',
};
const h2: React.CSSProperties = { fontSize: 'clamp(1.5rem, 3vw, 1.9rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.5rem', letterSpacing: '-0.02em' };
const body: React.CSSProperties = { fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 };
const section: React.CSSProperties = { marginBottom: '4rem' };
const smallHeading: React.CSSProperties = { fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', margin: '1rem 0 0.35rem' };
const list: React.CSSProperties = { margin: 0, paddingLeft: '1.2rem', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 };

/** "Ages 8–13" from a track's tier text, whatever else the text says. */
function ageLabel(track: AcademyTrack): string {
  const text = `${track.tier || ''} ${track.sub || ''}`;
  const match = text.match(/Ages?\s*\d+\s*(?:–|-|to)\s*\d+\+?|Ages?\s*\d+\s*(?:\+|and up)/i);
  if (match) return match[0].replace(/^Age\b/i, 'Ages');
  return /all/i.test(text) ? 'All ages' : track.tier || '';
}

export default function AcademyPage() {
  const router = useRouter();
  const serverData = useSiteData();
  const [tracks, setTracks] = useState<AcademyTrack[]>(serverData.tracks);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingTrack, setEditingTrack] = useState<AcademyTrack | null>(null);

  useEffect(() => {
    const load = () => {
      setTracks(LocalDataService.getAcademyTracks());
      const user = LocalDataService.getCurrentUser();
      const canEdit = user?.role === 'admin' || user?.role === 'super_admin' || user?.role === 'instructor';
      setIsAdmin(Boolean(canEdit && LocalDataService.isEditModeActive()));
    };
    load();
    window.addEventListener('reactjav-edit-mode-toggled', load);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener('reactjav-edit-mode-toggled', load);
      window.removeEventListener('storage', load);
    };
  }, []);

  // Sends new visitors to sign up first, then on to the form for the chosen track
  const enrol = (trackId: string) => {
    const formUrl = `/tutoring/enroll?trackId=${encodeURIComponent(trackId)}`;
    const user = LocalDataService.getCurrentUser();
    if (!user || user.id === 'guest') {
      router.push(`/auth?mode=signup&tutoringTrackId=${encodeURIComponent(trackId)}&redirect=${encodeURIComponent(formUrl)}`);
    } else {
      router.push(formUrl);
    }
  };

  const customTrack = tracks.find((t) => t.id === CUSTOM_TRACK_ID);

  const renderTrack = (track: AcademyTrack) => (
    <article key={track.id} className="hover-card hover-card-lift" style={{ ...card, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
        <span aria-hidden="true" className="hover-card-icon" style={{ fontSize: '1.6rem', lineHeight: 1, display: 'inline-block' }}>{track.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{track.name}</h3>
          <span style={{ display: 'inline-block', marginTop: '0.35rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', background: 'color-mix(in srgb, var(--primary) 10%, transparent)', borderRadius: '9999px', padding: '0.15rem 0.6rem' }}>
            {ageLabel(track)}
          </span>
        </div>
        {isAdmin && (
          <button type="button" onClick={() => setEditingTrack(track)} className="btn btn-secondary btn-sm" style={{ gap: '0.35rem' }}>
            <Pencil size={14} aria-hidden="true" /> Edit
          </button>
        )}
      </div>

      <p style={{ ...body, fontSize: '0.92rem' }}>{track.description}</p>

      <details>
        <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>What’s covered</summary>
        {track.overview && <p style={{ ...body, fontSize: '0.9rem', marginTop: '0.75rem' }}>{track.overview}</p>}
        {track.syllabus?.length > 0 && (
          <>
            <h4 style={smallHeading}>Topics</h4>
            <ul style={list}>{track.syllabus.map((item) => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {track.projects?.length > 0 && (
          <>
            <h4 style={smallHeading}>Projects you’ll make</h4>
            <ul style={list}>{track.projects.map((item) => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {track.prerequisites?.length > 0 && (
          <>
            <h4 style={smallHeading}>You’ll need</h4>
            <ul style={list}>{track.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {track.recommendedSchedule && (
          <>
            <h4 style={smallHeading}>Suggested lessons</h4>
            <p style={{ ...body, fontSize: '0.9rem' }}>{track.recommendedSchedule}</p>
          </>
        )}
      </details>

      <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
        <button type="button" onClick={() => enrol(track.id)} className="btn btn-primary" style={{ gap: '0.45rem', width: '100%' }}>
          Request this track <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );

  return (
    <div className="container" style={{ padding: '3.5rem 1.25rem 5rem', maxWidth: '1040px' }}>
      <header className={heroStyles.hero}>
        <div>
        <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.75rem' }}>
          1-on-1 tutoring
        </p>
        <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.1rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 1.25rem', letterSpacing: '-0.03em', maxWidth: '760px' }}>
          Learn to code with <span className="text-gradient">your own tutor</span>
        </h1>
        <p style={{ ...body, fontSize: '1.1rem', maxWidth: '720px' }}>
          Live online lessons with a tutor, one learner at a time. The tutor goes at the learner’s pace and helps them build
          real projects. There are tracks for children from age 5, for teenagers and for adults.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <a href="#tracks" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Choose a track <ArrowRight size={16} aria-hidden="true" />
          </a>
          <Link href="/contact?department=tutoring" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <MessageCircle size={16} aria-hidden="true" /> Ask a question
          </Link>
          <a href={getTutoringWhatsAppUrl()} data-track="whatsapp_click" data-track-place="academy" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <WhatsAppIcon size={16} color="#25D366" /> Chat on WhatsApp
          </a>
        </div>
        </div>
        <div className={heroStyles.art}>
          <TutoringCallArt />
        </div>
      </header>

      <section style={section} aria-labelledby="how-it-works">
        <h2 id="how-it-works" style={{ ...h2, marginBottom: '1.25rem' }}>How it works</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
          {steps.map((s, i) => (
            <li key={s.title} className="hover-card hover-card-lift" style={{ ...card, padding: '1.25rem' }}>
              <span aria-hidden="true" className="hover-card-icon" style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--primary-strong)', color: '#ffffff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>
                {i + 1}
              </span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.75rem 0 0.3rem' }}>{s.title}</h3>
              <p style={{ ...body, fontSize: '0.9rem' }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* "learning-zones" is kept so older links to this part of the page still work */}
      <section id="tracks" style={section} aria-labelledby="tracks-heading">
        <span id="learning-zones" />
        <h2 id="tracks-heading" style={h2}>Choose a track</h2>
        <p style={{ ...body, marginBottom: '2rem' }}>Open “What’s covered” on any track to see its topics, projects and what the learner needs.</p>

        {groups.map((g) => {
          const groupTracks = tracks.filter((t) => t.zone === g.zone && t.id !== CUSTOM_TRACK_ID);
          if (groupTracks.length === 0) return null;
          return (
            <div key={g.zone} style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.25rem' }}>{g.title}</h3>
              <p style={{ ...body, fontSize: '0.9rem', marginBottom: '1rem' }}>{g.text}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1rem', alignItems: 'start' }}>
                {groupTracks.map(renderTrack)}
              </div>
            </div>
          );
        })}

        {customTrack && (
          <div className="hover-card hover-card-lift" style={{ ...card, display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', borderColor: 'var(--border-accent)' }}>
            <div style={{ flex: '1 1 320px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem' }}>
                <span aria-hidden="true">{customTrack.icon} </span>Want something different? {customTrack.name}
              </h3>
              <p style={{ ...body, fontSize: '0.92rem' }}>{customTrack.description}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {isAdmin && (
                <button type="button" onClick={() => setEditingTrack(customTrack)} className="btn btn-secondary btn-sm" style={{ gap: '0.35rem' }}>
                  <Pencil size={14} aria-hidden="true" /> Edit
                </button>
              )}
              <button type="button" onClick={() => enrol(customTrack.id)} className="btn btn-primary" style={{ gap: '0.45rem' }}>
                Plan my own track <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      <section style={section} aria-labelledby="tutoring-questions">
        <h2 id="tutoring-questions" style={{ ...h2, marginBottom: '1.25rem' }}>Common questions</h2>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {faqs.map((f) => (
            <details key={f.q} style={{ ...card, padding: '1rem 1.25rem' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>{f.q}</summary>
              <p style={{ ...body, marginTop: '0.75rem' }}>
                {f.a}
                {f.q.startsWith('Can I try') && (
                  <> <Link href="/courses" style={{ color: 'var(--primary)', fontWeight: 600 }}>Browse the courses</Link>.</>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section style={{ ...card, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <Video size={28} color="var(--primary)" aria-hidden="true" />
        <h2 style={{ ...h2, margin: '0.75rem 0 0.5rem' }}>Ready to start?</h2>
        <p style={{ ...body, maxWidth: '520px', margin: '0 auto 1.5rem' }}>
          Choose a track and send a request, or ask us first which track fits best.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#tracks" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Choose a track <ArrowRight size={16} aria-hidden="true" />
          </a>
          <Link href="/contact?department=tutoring" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <MessageCircle size={16} aria-hidden="true" /> Ask a question
          </Link>
          <a href={getTutoringWhatsAppUrl()} data-track="whatsapp_click" data-track-place="academy" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <WhatsAppIcon size={16} color="#25D366" /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <AdminTrackEditorModal
        track={editingTrack}
        isOpen={!!editingTrack}
        onClose={() => setEditingTrack(null)}
        onSaved={() => setTracks(LocalDataService.getAcademyTracks())}
      />
    </div>
  );
}
