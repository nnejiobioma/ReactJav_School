import type { MetadataRoute } from 'next';
import { getBlogPosts, getCourseCatalog } from '@/lib/server/publicData';
import { SITE_URL } from '@/lib/siteUrl';
import { CAREER_PATHS } from '@/data/careerPaths';

/** sitemap.xml: the public pages, every published course and every blog post. */
export const revalidate = 3600;

const PUBLIC_PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/courses', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/academy', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/career-paths', priority: 0.8, changeFrequency: 'monthly' },
  ...CAREER_PATHS.map((p) => ({ path: `/career-paths/${p.slug}`, priority: 0.7, changeFrequency: 'monthly' as const })),
  { path: '/tutoring', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/subscribe', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/free-pass', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/sponsorship', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/careers', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/cookies', priority: 0.2, changeFrequency: 'yearly' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, posts] = await Promise.all([
    getCourseCatalog().catch(() => []),
    getBlogPosts().catch(() => []),
  ]);
  return [
    ...PUBLIC_PAGES.map((p) => ({ url: `${SITE_URL}${p.path === '/' ? '' : p.path}`, priority: p.priority, changeFrequency: p.changeFrequency })),
    ...courses
      .filter((c) => c.is_published !== false && c.slug)
      .map((c) => ({
        url: `${SITE_URL}/courses/${c.slug}`,
        ...(c.updated_at ? { lastModified: c.updated_at } : {}),
        priority: 0.7,
        changeFrequency: 'monthly' as const,
      })),
    ...posts
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${SITE_URL}/blog/${p.slug}`,
        ...(p.published_at ? { lastModified: p.published_at } : {}),
        priority: 0.5,
        changeFrequency: 'yearly' as const,
      })),
  ];
}
