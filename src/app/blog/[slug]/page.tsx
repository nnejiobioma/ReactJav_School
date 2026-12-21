import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticlePage from '@/components/pages/BlogArticlePage';
import { findBlogPost, getBlogPosts, getCourseCatalog } from '@/lib/server/publicData';
import { SOCIAL_PREVIEW_IMAGE } from '@/lib/siteUrl';

type Params = { params: Promise<{ slug: string }> };

/** Current posts are pre-rendered; newer ones render on request. */
export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await findBlogPost(slug);
  if (!post) return { title: 'Post not found • ReactJav AI Blog' };
  return {
    title: `${post.title} • ReactJav AI Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.published_at, images: [SOCIAL_PREVIEW_IMAGE] },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const post = await findBlogPost(slug);
  if (!post) notFound();
  const [catalog, posts] = await Promise.all([getCourseCatalog(), getBlogPosts()]);
  const matched = catalog.filter((c) => post.related_course_slugs?.includes(c.slug));
  const related = matched.length > 0 ? matched : catalog.slice(0, 3);
  const others = posts.filter((p) => p.id !== post.id).slice(0, 3);
  return <BlogArticlePage initialPost={post} initialRelatedCourses={related} initialOtherPosts={others} />;
}
