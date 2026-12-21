import { SITE_URL } from '@/lib/siteUrl';

/** Byline for blog posts and course pages written by the academy, not a named person. */
export const ACADEMY_AUTHOR = {
  name: 'ReactJav AI Academy',
  role: 'ReactJav team',
  // Absolute, because saved blog posts must use http(s) image links
  avatar: `${SITE_URL}/icon.svg`,
} as const;

/** The sample author that shipped with the site, replaced by ACADEMY_AUTHOR wherever it is still saved. */
const SAMPLE_AUTHOR_NAME = /elena\s+chen/i;
const SAMPLE_AUTHOR_PHOTO = 'photo-1580489944761-15a19d654956';

export function isSampleAuthor(name?: string | null, avatar?: string | null): boolean {
  return SAMPLE_AUTHOR_NAME.test(name || '') || (avatar || '').includes(SAMPLE_AUTHOR_PHOTO);
}
