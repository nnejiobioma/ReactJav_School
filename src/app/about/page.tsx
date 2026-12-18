import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, FlaskConical, GraduationCap, MessageCircle, ShieldCheck } from 'lucide-react';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';

const courseCount = INITIAL_COURSES.length;

const beliefs = [
  {
    icon: MessageCircle,
    title: 'Plain language first',
    text: 'Every idea starts with an everyday example before the technical detail, so you understand what AI is doing and why.',
  },
  {
    icon: FlaskConical,
    title: 'Learn by doing',
    text: 'Lessons are full of examples to try, and every module ends with a practice lab with full solutions.',
  },
  {
    icon: ShieldCheck,
    title: 'Check the AI’s work',
    text: 'AI tools make mistakes. Our courses teach you to test their answers and stay in charge of the decisions.',
  },
];

const steps = [
  { title: 'Lessons', text: 'Short written lessons with examples, diagrams and real outputs.' },
  { title: 'Practice labs', text: 'Exercises at three levels, with full solutions to compare against.' },
  { title: 'Quizzes', text: 'A short quiz after each module. Retake it as often as you like.' },
  { title: 'Final test and certificate', text: 'A timed final test. Pass it to get a certificate anyone can verify online.' },
];

const startPoints = [
  { who: 'New to AI', course: 'AI Foundations: Getting Started with AI', href: '/courses/ai-basics-getting-started-with-ai', note: 'No coding needed.' },
  { who: 'Want to learn to code', course: 'Python 1: Beginner', href: '/courses/python-1-beginner', note: 'The first of three Python courses.' },
  { who: 'Build things with AI', course: 'Coding with AI', href: '/courses/coding-with-ai', note: 'Use AI to write, test and fix code.' },
];

const faqs = [
  {
    q: 'Do I need to know how to code?',
    a: 'No. AI Foundations and several other beginner courses need no coding at all. If you want to code, start with Python 1: Beginner.',
  },
  {
    q: 'How does paying work?',
    a: 'One pass gives you every course for as long as the pass runs: one month, three months or a year. The details are on the checkout page.',
  },
  {
    q: 'Can employers check my certificate?',
    a: 'Yes. Each certificate has its own code and a verification page that shows your name, the course, the date and your score.',
  },
];

const card: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '1rem',
  padding: '1.5rem',
};
const h2: React.CSSProperties = { fontSize: 'clamp(1.5rem, 3vw, 1.9rem)', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 1.25rem', letterSpacing: '-0.02em' };
const body: React.CSSProperties = { fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 };
const section: React.CSSProperties = { marginBottom: '4rem' };

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '3.5rem 1.25rem 5rem', maxWidth: '960px' }}>
      <header style={{ marginBottom: '3.5rem' }}>
        <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.75rem' }}>
          About ReactJav
        </p>
        <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.1rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 1.25rem', letterSpacing: '-0.03em', maxWidth: '760px' }}>
          Helping everyone learn and build with <span className="text-gradient">AI</span>
        </h1>
        <p style={{ ...body, fontSize: '1.1rem', maxWidth: '720px' }}>
          ReactJav AI Academy is an online school. We teach people how AI works, how to use it well and how to build with it,
          from a first look at AI with no coding to writing Python and shipping AI-powered applications.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <Link href="/courses" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            <BookOpen size={18} /> Browse the courses
          </Link>
          <Link href="/contact" className="btn btn-secondary">Contact us</Link>
        </div>
      </header>

      <section aria-label="ReactJav at a glance" style={{ ...section, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
        {[
          [`${courseCount} courses`, 'From beginner to advanced'],
          ['One pass', 'Every course, one payment'],
          ['Self-paced', 'Start any time, study when it suits you'],
        ].map(([value, label]) => (
          <div key={value} style={card}>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{value}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{label}</div>
          </div>
        ))}
      </section>

      <section style={section}>
        <h2 style={h2}>What we believe</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1rem' }}>
          {beliefs.map(({ icon: Icon, title, text }) => (
            <div key={title} style={card}>
              <Icon size={22} color="var(--primary)" aria-hidden="true" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.75rem 0 0.4rem' }}>{title}</h3>
              <p style={{ ...body, fontSize: '0.9rem' }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={h2}>How you learn</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
          {steps.map((s, i) => (
            <li key={s.title} style={{ ...card, display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.1rem 1.25rem' }}>
              <span aria-hidden="true" style={{ flexShrink: 0, width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--primary-strong)', color: '#ffffff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>
                {i + 1}
              </span>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.2rem 0 0.2rem' }}>{s.title}</h3>
                <p style={{ ...body, fontSize: '0.9rem' }}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p style={{ ...body, marginTop: '1rem' }}>
          Prefer a personal teacher? <Link href="/academy" style={{ color: 'var(--primary)', fontWeight: 600 }}>1-on-1 tutoring</Link> is available too, including tracks for children and teenagers.
        </p>
      </section>

      <section style={section}>
        <h2 style={h2}>Where to start</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1rem' }}>
          {startPoints.map((p) => (
            <Link key={p.href} href={p.href} style={{ ...card, display: 'block', textDecoration: 'none' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{p.who}</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.4rem 0' }}>{p.course}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{p.note}</div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', marginTop: '0.9rem' }}>
                View course <ArrowRight size={15} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={h2}>Who’s behind ReactJav</h2>
        <p style={{ ...body, maxWidth: '720px' }}>
          ReactJav was founded by Obioma Nneji to make AI and programming skills easier to learn for
          anyone, wherever they are.
        </p>
      </section>

      <section style={section}>
        <h2 style={h2}>Common questions</h2>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {faqs.map((f) => (
            <details key={f.q} style={{ ...card, padding: '1rem 1.25rem' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>{f.q}</summary>
              <p style={{ ...body, marginTop: '0.75rem' }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section style={{ ...card, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <GraduationCap size={28} color="var(--primary)" aria-hidden="true" />
        <h2 style={{ ...h2, margin: '0.75rem 0 0.5rem' }}>Ready to start?</h2>
        <p style={{ ...body, maxWidth: '520px', margin: '0 auto 1.5rem' }}>
          Look through the courses, or ask us which one fits you best.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/courses" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Browse the courses <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn btn-secondary" style={{ gap: '0.5rem' }}>
            <CheckCircle2 size={16} aria-hidden="true" /> Ask a question
          </Link>
        </div>
      </section>
    </div>
  );
}
