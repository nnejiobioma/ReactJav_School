import HomePage from '@/components/pages/HomePage';
import { CourseCatalogSeed } from '@/components/common/SiteDataProvider';
import { getCourseCatalog } from '@/lib/server/publicData';

/** Home: rendered on the server with the current course catalog. */
export default async function Page() {
  const courses = await getCourseCatalog();
  return (
    <CourseCatalogSeed courses={courses}>
      <HomePage initialCourses={courses} />
    </CourseCatalogSeed>
  );
}
