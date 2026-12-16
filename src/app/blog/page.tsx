import BlogListPage from '@/components/pages/BlogListPage';
import { getBlogPosts } from '@/lib/server/publicData';

/** Blog: rendered on the server with the current posts. */
export default async function Page() {
  const posts = await getBlogPosts();
  return <BlogListPage initialPosts={posts} />;
}
