import type { Metadata } from 'next';
import CareerPathsIndex from '@/components/careerPaths/CareerPathsIndex';
import { getCourseCatalog } from '@/lib/server/publicData';

export const metadata: Metadata = {
  title: 'Career Paths • ReactJav AI Academy',
  description:
    'Step-by-step career paths in AI data annotation, prompt engineering, web development, data analysis and AI engineering, built from ReactJav courses.',
};

/** Career paths: rendered on the server from the live course catalog. */
export default async function Page() {
  const catalog = await getCourseCatalog();
  return <CareerPathsIndex catalog={catalog} />;
}
