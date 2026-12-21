import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteUrl';

/** robots.txt: public pages may be indexed; signed-in areas and the API may not. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/instructor/',
          '/dashboard',
          '/learn/',
          '/profile',
          '/onboarding',
          '/intranet',
          '/live',
          '/cbt',
          '/tutoring/attendance',
          '/auth',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
