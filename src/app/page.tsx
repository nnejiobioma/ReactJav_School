import HomePage from '@/components/pages/HomePage';
import { CourseCatalogSeed } from '@/components/common/SiteDataProvider';
import { getBlogPosts, getCourseCatalog } from '@/lib/server/publicData';
import { pickDailyPosts } from '@/lib/blogRotation';

// Rebuilt at least hourly, so the day's blog picks change soon after midnight (UTC).
export const revalidate = 3600;

/** Home: rendered on the server with the current course catalog. */
export default async function Page() {
  const [courses, posts] = await Promise.all([getCourseCatalog(), getBlogPosts()]);
  return (
    <CourseCatalogSeed courses={courses}>
      <HomePage initialCourses={courses} latestPosts={pickDailyPosts(posts).map((p) => ({ ...p, content: '', code_snippet: undefined }))} />
    </CourseCatalogSeed>
  );
}
