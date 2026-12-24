import type { Metadata } from 'next';
import CareersPage from '@/components/careers/CareersPage';
import { getSmallSiteData } from '@/lib/server/publicData';

export const metadata: Metadata = {
  title: 'Careers: Teach with ReactJav • ReactJav AI Academy',
  description:
    'Join ReactJav AI Academy as a part-time, remote 1-on-1 tutor or course instructor, and help children and adults learn practical AI and coding skills.',
};

export default async function Page() {
  const { tracks } = await getSmallSiteData();
  return <CareersPage trackNames={tracks.map((t) => t.name)} />;
}
