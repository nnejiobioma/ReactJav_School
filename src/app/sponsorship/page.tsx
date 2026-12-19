import type { Metadata } from 'next';
import SponsorshipForm from '@/components/sponsorship/SponsorshipForm';
import { getCourseCatalog } from '@/lib/server/publicData';

/**
 * Sponsorship application. Reached only from the site's sponsorship buttons:
 * it is not in the menus or footer, and search engines are asked not to list it.
 */
export const metadata: Metadata = {
  title: 'Apply for a Sponsorship • ReactJav AI Academy',
  description: 'Apply for a full or partial scholarship for a ReactJav AI Academy course.',
  robots: { index: false, follow: false },
};

export default async function SponsorshipPage() {
  const courses = (await getCourseCatalog()).filter((c) => c.is_published !== false).map((c) => c.title);
  return <SponsorshipForm courseTitles={courses} />;
}
