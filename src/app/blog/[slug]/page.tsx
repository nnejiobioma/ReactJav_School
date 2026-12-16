import type { Metadata } from 'next';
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
  if (!post) return { title: 'AI Blog • ReactJav AI Academy', robots: { index: false } };
  return {
    title: `${post.title} • ReactJav AI Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.published_at },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
  let related: Awaited<ReturnType<typeof getCourseCatalog>> = [];
  let others: typeof INITIAL_BLOG_POSTS = [];
  if (post) {
    const catalog = await getCourseCatalog();
    const matched = catalog.filter((c) => post.related_course_slugs?.includes(c.slug));
    related = matched.length > 0 ? matched : catalog.slice(0, 3);
    others = INITIAL_BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  }
  return <BlogArticlePage initialPost={post} initialRelatedCourses={related} initialOtherPosts={others} />;
}
