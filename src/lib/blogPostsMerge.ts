import type { BlogPost } from '@/types';
import { BLOG_POSTS_ADDED_LATER, INITIAL_BLOG_POSTS } from '@/data/blogPosts';

const BUILT_IN_BY_ID: Record<string, BlogPost> = Object.fromEntries(INITIAL_BLOG_POSTS.map((p) => [p.id, p]));

/**
 * The saved blog list with any built-in post added later (BLOG_POSTS_ADDED_LATER)
 * that it lacks. Hidden posts stay in the list, so a deleted built-in post
 * isn't added back; leave them out with visibleBlogPosts before showing.
 */
export function withLaterBuiltInPosts(posts: BlogPost[]): BlogPost[] {
  const missing = BLOG_POSTS_ADDED_LATER.filter((id) => BUILT_IN_BY_ID[id] && !posts.some((p) => p.id === id));
  return missing.length ? [...posts, ...missing.map((id) => BUILT_IN_BY_ID[id])] : posts;
}

export const isLaterBuiltInPost = (id: string) => BLOG_POSTS_ADDED_LATER.includes(id);

export const visibleBlogPosts = (posts: BlogPost[]) => posts.filter((p) => !p.is_hidden);

const publishedTime = (p: BlogPost) => {
  const t = Date.parse(p.published_at);
  return Number.isNaN(t) ? 0 : t;
};

/** The posts sorted newest first by publish date; posts with the same date keep their order. */
export const newestFirst = (posts: BlogPost[]) => [...posts].sort((a, b) => publishedTime(b) - publishedTime(a));
