import Link from 'next/link';

export const metadata = { title: 'Page not found • ReactJav AI Academy' };

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '6rem 1.25rem', textAlign: 'center', maxWidth: '640px' }}>
      <p style={{ color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '0.5rem' }}>404</p>
      <h1 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Page not found</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        The page you were looking for doesn&apos;t exist or has moved.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/courses" className="btn btn-primary">
          Browse courses
        </Link>
        <Link href="/" className="btn btn-secondary">
          Go home
        </Link>
      </div>
    </div>
  );
}
