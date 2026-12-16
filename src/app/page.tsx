import HomePage from '@/components/pages/HomePage';
import { CourseCatalogSeed } from '@/components/common/SiteDataProvider';
import { getBlogPosts, getCourseCatalog } from '@/lib/server/publicData';

/** Home: rendered on the server with the current course catalog. */
export default async function Page() {
  const [courses, posts] = await Promise.all([getCourseCatalog(), getBlogPosts()]);
  return (
    <CourseCatalogSeed courses={courses}>
      <HomePage initialCourses={courses} latestPosts={posts.slice(0, 3).map((p) => ({ ...p, content: '', code_snippet: undefined }))} />
    </CourseCatalogSeed>
  );
}
