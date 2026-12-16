import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import CourseDetailPage from '@/components/pages/CourseDetailPage';
import { findCatalogCourse, getCourseCatalog } from '@/lib/server/publicData';

type Params = { params: Promise<{ slug: string }> };

/** Published courses are pre-rendered; other slugs render on request. */
export async function generateStaticParams() {
  const catalog = await getCourseCatalog();
  return catalog.filter((c) => c.is_published !== false).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = await findCatalogCourse(slug);
  if (!course) return { title: 'Course not found • ReactJav AI Academy' };
  const description = course.outcome_hook || course.description;
  return {
    title: `${course.title} • ReactJav AI Academy`,
    description,
    openGraph: {
      title: course.title,
      description,
      images: course.thumbnail_url ? [course.thumbnail_url] : undefined,
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const course = await findCatalogCourse(slug);
  // Every course, drafts included, is saved on the server, so an unknown slug is a real 404
  if (!course) notFound();
  // Former slugs move permanently to the current address
  if (course && course.slug && course.slug !== slug && course.id !== slug) {
    permanentRedirect(`/courses/${course.slug}`);
  }
  return <CourseDetailPage initialCourse={course} />;
}
