import Link from 'next/link';

export default function BlogPostNotFound() {
  return (
    <div className="container" style={{ padding: '6rem 1.25rem', textAlign: 'center', maxWidth: '640px' }}>
      <p style={{ color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '0.5rem' }}>404</p>
      <h1 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Post not found</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        This article doesn&apos;t exist or has been removed.
      </p>
      <Link href="/blog" className="btn btn-primary">
        Back to the blog
      </Link>
    </div>
  );
}
