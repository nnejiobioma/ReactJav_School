import type { Metadata } from 'next';
import CoursesCatalogPage from '@/components/pages/CoursesCatalogPage';
import { CourseCatalogSeed } from '@/components/common/SiteDataProvider';
import { getCourseCatalog } from '@/lib/server/publicData';

export const metadata: Metadata = {
  title: 'AI Courses & Programmes • ReactJav AI Academy',
  description:
    'Browse ReactJav AI Academy courses in AI prompting, data annotation, AI basics, large language models and coding with AI.',
};

/** Course catalogue: rendered on the server with every course card. */
export default async function Page() {
  const courses = await getCourseCatalog();
  return (
    <CourseCatalogSeed courses={courses}>
      <CoursesCatalogPage initialCourses={courses} />
    </CourseCatalogSeed>
  );
}
