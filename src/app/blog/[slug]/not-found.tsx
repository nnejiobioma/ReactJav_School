'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BlogArticlePage from '@/components/pages/BlogArticlePage';
import { LocalDataService } from '@/lib/supabase/client';
import type { BlogPost } from '@/types';

/**
 * The server doesn't know this post. Posts published from the blog editor are
 * saved only in that browser, so show one if it is here; otherwise a 404.
 */
export default function BlogPostNotFound() {
  const pathname = usePathname() || '';
  const slug = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || '');
  const [localPost, setLocalPost] = useState<BlogPost | null | undefined>(undefined);

  useEffect(() => {
    setLocalPost(LocalDataService.getBlogPostBySlug(slug) || null);
  }, [slug]);

  if (localPost) return <BlogArticlePage initialPost={localPost} slug={slug} />;
  if (localPost === undefined) return null;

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
