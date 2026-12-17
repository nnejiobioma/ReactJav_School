import type { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, ShieldAlert } from 'lucide-react';
import { verifyCertificate } from '@/lib/server/certificates';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Certificate verification • ReactJav AI Academy',
  robots: { index: false, follow: false },
};

type Params = { params: Promise<{ code: string }> };

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function VerifyCertificatePage({ params }: Params) {
  const { code } = await params;
  let cert = null;
  try {
    cert = await verifyCertificate(code);
  } catch {
    cert = null;
  }

  return (
    <div className="container" style={{ padding: 'clamp(2.5rem, 6vw, 5rem) 1.25rem', maxWidth: '680px' }}>
      <div className="glass-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', textAlign: 'center' }}>
        {cert ? (
          <>
            <BadgeCheck size={52} color="var(--accent-emerald)" aria-hidden="true" style={{ display: 'block', margin: '0 auto 0.75rem' }} />
            <p style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: '0.5rem' }}>
              Verified certificate
            </p>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              {cert.learnerName}
            </h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              completed <strong style={{ color: 'var(--text-primary)' }}>{cert.courseTitle}</strong> at ReactJav AI Academy
              and passed its final test, as recorded by our servers.
            </p>
            <dl style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '1rem',
              textAlign: 'left',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1.25rem',
              margin: 0,
            }}>
              <div>
                <dt style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Final test passed</dt>
                <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>{formatDate(cert.passedAt)}</dd>
              </div>
              {cert.score !== null && (
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Final test score</dt>
                  <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>{cert.score}%</dd>
                </div>
              )}
              {cert.instructorName && (
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Lead instructor</dt>
                  <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>{cert.instructorName}</dd>
                </div>
              )}
            </dl>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1.5rem', wordBreak: 'break-all', fontFamily: 'var(--font-mono)' }}>
              Certificate code: {cert.code}
            </p>
            {cert.courseSlug && (
              <Link href={`/courses/${cert.courseSlug}`} className="btn btn-secondary btn-sm" style={{ marginTop: '1.25rem' }}>
                About this course
              </Link>
            )}
          </>
        ) : (
          <>
            <ShieldAlert size={52} color="var(--accent-rose)" aria-hidden="true" style={{ display: 'block', margin: '0 auto 0.75rem' }} />
            <h1 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Certificate not verified
            </h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              We have no record of a certificate with this code. Check that the full link was copied, or ask the
              certificate holder to send it again.
            </p>
            <Link href="/contact" className="btn btn-secondary btn-sm">
              Contact ReactJav
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
