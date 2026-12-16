import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticlePage from '@/components/pages/BlogArticlePage';
import { INITIAL_BLOG_POSTS } from '@/data/blogPosts';
import { getCourseCatalog } from '@/lib/server/publicData';

type Params = { params: Promise<{ slug: string }> };

/** Built-in posts are pre-rendered; other slugs render on request. */
export function generateStaticParams() {
  return INITIAL_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Post not found • ReactJav AI Blog' };
  return {
    title: `${post.title} • ReactJav AI Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.published_at },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);
  // Unknown slugs are a real 404; not-found.tsx still shows posts saved in this browser
  if (!post) notFound();
  const catalog = await getCourseCatalog();
  const matched = catalog.filter((c) => post.related_course_slugs?.includes(c.slug));
  const related = matched.length > 0 ? matched : catalog.slice(0, 3);
  const others = INITIAL_BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  return <BlogArticlePage initialPost={post} initialRelatedCourses={related} initialOtherPosts={others} />;
}
