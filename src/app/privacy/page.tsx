import Link from 'next/link';
import { PRIVACY_POLICY_LAST_UPDATED } from '@/lib/privacyPolicy';

const LAST_UPDATED = PRIVACY_POLICY_LAST_UPDATED;
const EMAIL = 'info@reactjav.com';

const contents = [
  ['summary', 'The short version'],
  ['who', 'Who we are'],
  ['collect', 'What we collect'],
  ['why', 'Why we use it'],
  ['share', 'Who else handles it'],
  ['browser', 'Your browser and cookies'],
  ['certificates', 'Certificates'],
  ['children', 'Children'],
  ['keep', 'How long we keep it'],
  ['rights', 'Your rights'],
  ['safe', 'Keeping it safe'],
  ['changes', 'Changes and contact'],
] as const;

const h2: React.CSSProperties = { fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.75rem', letterSpacing: '-0.01em' };
const list: React.CSSProperties = { paddingLeft: '1.25rem', margin: '0.5rem 0 0', display: 'grid', gap: '0.4rem' };
const link: React.CSSProperties = { color: 'var(--primary)', fontWeight: 600 };

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ scrollMarginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
      <h2 style={h2}>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="container" style={{ padding: '3.5rem 1.25rem 5rem', maxWidth: '780px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.75rem' }}>
          Privacy Policy
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.75rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 1rem', letterSpacing: '-0.025em' }}>
          How we handle your information
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Last updated: {LAST_UPDATED}</p>
      </header>

      <nav aria-label="Contents" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '1rem', padding: '1.25rem 1.5rem', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.75rem' }}>Contents</h2>
        <ol style={{ margin: 0, paddingLeft: '1.25rem', columns: '2 14rem', columnGap: '2rem', fontSize: '0.92rem', lineHeight: 1.9 }}>
          {contents.map(([id, title]) => (
            <li key={id}><a href={`#${id}`} style={{ color: 'var(--text-secondary)' }}>{title}</a></li>
          ))}
        </ol>
      </nav>

      <div style={{ display: 'grid', gap: '2rem', fontSize: '0.98rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        <Section id="summary" title="The short version">
          <ul style={list}>
            <li>We collect what we need to run your account, your courses and your certificates.</li>
            <li>We never sell your information, and we don’t use it for advertising.</li>
            <li>A few service providers store or process it for us, such as for sign-in and hosting.</li>
            <li>You can ask to see, correct or delete your information at any time.</li>
          </ul>
        </Section>

        <Section id="who" title="Who we are">
          <p style={{ margin: 0 }}>
            ReactJav AI Academy (“ReactJav”, “we”) runs this website and its online courses, final tests, certificates and
            1-on-1 tutoring. We are responsible for the personal information described here. You can reach us at{' '}
            <a href={`mailto:${EMAIL}`} style={link}>{EMAIL}</a>.
          </p>
        </Section>

        <Section id="collect" title="What we collect">
          <ul style={list}>
            <li><strong>Your account:</strong> your name and email address. If you sign in with Google or GitHub, we receive your name and email from them. Your password is handled by our sign-in provider; we never see it.</li>
            <li><strong>Profile details you choose to give:</strong> for example your phone number, country and state, education level, experience, career goal, preferred course track, an emergency contact and a profile picture.</li>
            <li><strong>Your learning:</strong> the courses you join, the lessons you complete, your quiz answers and scores, your final test attempts and results, your certificates, and notes you write in lessons.</li>
            <li><strong>Payments:</strong> the pass you choose and the reference and date of your bank transfer, so we can confirm it. We don’t collect card details.</li>
            <li><strong>Tutoring requests:</strong> the learner’s name and age, the track, their goal, how many lessons a week and which times suit you, any notes you add, a phone number or email address to reach you, and later their attendance. For learners under 18, also a parent or guardian’s name, email, phone number and relationship, and their consent.</li>
            <li><strong>Sponsorship applications:</strong> if you apply for a sponsorship, your name, email, phone number, country and city, age group, study level, school, field of study or work, the course you want, your time and internet access, the support you ask for, and what you write about your background, your situation and your goals. For applicants under 18, also a parent or guardian’s name and contact details.</li>
            <li><strong>Job applications:</strong> if you apply to work with us, your name, email, phone number, country and city, the role and what you could teach, your experience, availability and any profile link you give, and what you write in your application.</li>
            <li><strong>Messages:</strong> what you send us by email or WhatsApp, and what you post in live rooms or lesson Q&amp;A.</li>
            <li><strong>Newsletter:</strong> if you sign up for our newsletter, your email address, when you signed up and which form you used. Our newsletter service also records whether our emails are opened and which links are clicked.</li>
            <li><strong>Help assistant:</strong> if you use the &quot;Need help?&quot; chat, the questions you type and the answers. We do not save these conversations on our servers; they stay in your browser tab until you close it. We only keep a count of how many questions are asked each day.</li>
          </ul>
        </Section>

        <Section id="why" title="Why we use it">
          <ul style={list}>
            <li>To create and run your account and give you access to the courses you’ve paid for.</li>
            <li>To save your progress, grade quizzes and tests, and issue certificates.</li>
            <li>To confirm payments and arrange tutoring.</li>
            <li>To review sponsorship applications and reply to applicants.</li>
            <li>To review job applications and reply to applicants.</li>
            <li>To answer your questions and tell you about important changes to your account or courses.</li>
            <li>To send our newsletter, only if you signed up for it. Every newsletter has a link to unsubscribe at any time.</li>
            <li>To answer questions you ask the help assistant.</li>
            <li>To keep the site secure and working properly.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0' }}>
            We use your information because we need it to provide the service you signed up for, because you agreed to it,
            or because the law requires it.
          </p>
        </Section>

        <Section id="share" title="Who else handles it">
          <p style={{ margin: 0 }}>We share information only with providers that help us run the site:</p>
          <ul style={list}>
            <li><strong>Google Firebase</strong>: sign-in and account security.</li>
            <li><strong>Supabase</strong>: the database where accounts and progress are stored.</li>
            <li><strong>Google (Gmail)</strong>: sponsorship and job applications are sent to our team’s email inbox.</li>
            <li><strong>Sender (sender.net)</strong>: storing newsletter subscribers and sending the newsletter.</li>
            <li><strong>Anthropic (Claude)</strong>: writing the help assistant&apos;s answers. Your questions are sent to Anthropic for this and are not used to train its AI models.</li>
            <li><strong>Vercel</strong>: hosting the website, measuring how fast pages load, and counting visits (which pages are viewed, the country, the type of device and which buttons are clicked). Vercel Web Analytics uses no cookies and does not identify you.</li>
            <li><strong>Google Analytics</strong>: only if you choose &quot;Accept Cookies&quot;. It helps us understand how visitors use the site, such as which pages and courses are most popular. It sets cookies and records your approximate location, device and the pages you visit. We never send it your name or email. If you choose &quot;Essential Only&quot;, it is not loaded.</li>
            <li><strong>DiceBear</strong>: drawing default profile pictures. The picture is made from your name or email, which is sent to them for this.</li>
            <li><strong>Google or GitHub</strong>, if you choose to sign in with them.</li>
            <li><strong>WhatsApp, Zoom or similar tools</strong>, if you contact us or take tutoring sessions through them.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0' }}>
            Some of these providers may store information outside your country. We may also share information if the law requires it.
          </p>
        </Section>

        <Section id="browser" title="Your browser and cookies">
          <p style={{ margin: 0 }}>
            To keep the site fast, it keeps a copy of your account details, progress and settings in your browser’s storage
            on your device. Clearing your browser’s data for this site removes that copy. We also use a few
            cookies; the <Link href="/cookies" style={link}>Cookie Policy</Link> explains them. Google Analytics cookies are set only if you
            choose &quot;Accept Cookies&quot;.
          </p>
        </Section>

        <Section id="certificates" title="Certificates">
          <p style={{ margin: 0 }}>
            Each certificate has a code and a public verification page, so that employers and others can check it. Anyone
            with the code or link can see the name on the certificate, the course, the date and the score.
          </p>
        </Section>

        <Section id="children" title="Children">
          <p style={{ margin: 0 }}>
            Our tutoring includes tracks for children and teenagers. A learner under 18 can only join with a parent or
            guardian’s consent, and their contact details. Parents and guardians can ask us at any time to see, correct or
            delete their child’s information. We never share children’s information with advertisers.
          </p>
        </Section>

        <Section id="keep" title="How long we keep it">
          <p style={{ margin: 0 }}>
            We keep your information while you have an account. If you ask us to delete your account, we delete your
            personal information, except for anything the law requires us to keep, such as payment records. We keep the
            record of certificates we issued so they can still be verified, unless you ask us to remove them too. We keep
            sponsorship applications while we review them and as a record of our decision; you can ask us to delete yours at any time.
          </p>
        </Section>

        <Section id="rights" title="Your rights">
          <p style={{ margin: 0 }}>Depending on where you live, you have the right to:</p>
          <ul style={list}>
            <li>get a copy of the information we hold about you;</li>
            <li>correct it (you can change most of it yourself on your <Link href="/profile" style={link}>profile page</Link>);</li>
            <li>ask us to delete it, or to stop using it;</li>
            <li>withdraw your consent at any time;</li>
            <li>complain to the data protection authority in your country.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0' }}>
            To use any of these rights, email <a href={`mailto:${EMAIL}`} style={link}>{EMAIL}</a>. We may ask you to
            confirm who you are first.
          </p>
        </Section>

        <Section id="safe" title="Keeping it safe">
          <p style={{ margin: 0 }}>
            Information travels between your browser and our servers over encrypted connections (HTTPS). Sign-in is
            handled by Firebase, and we limit who on our team can see account and payment records. No system is perfectly
            secure, so please use a strong password and don’t share your account.
          </p>
        </Section>

        <Section id="changes" title="Changes and contact">
          <p style={{ margin: 0 }}>
            If we change this policy, we’ll update the date at the top, and tell you on the site or by email if the change
            is important. Questions? Email <a href={`mailto:${EMAIL}`} style={link}>{EMAIL}</a> or use the{' '}
            <Link href="/contact" style={link}>contact page</Link>.
          </p>
        </Section>
      </div>
    </div>
  );
}
