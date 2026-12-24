import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CareerPathDetail from '@/components/careerPaths/CareerPathDetail';
import { CAREER_PATHS, findCareerPath } from '@/data/careerPaths';
import { getCourseCatalog } from '@/lib/server/publicData';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CAREER_PATHS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const path = findCareerPath(slug);
  if (!path) return { title: 'Career path not found • ReactJav AI Academy' };
  return {
    title: `${path.title} Career Path • ReactJav AI Academy`,
    description: `${path.tagline} ${path.whoFor}`,
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const path = findCareerPath(slug);
  if (!path) notFound();
  const catalog = await getCourseCatalog();
  return <CareerPathDetail path={path} catalog={catalog} />;
}
