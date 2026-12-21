import type { BlogPost } from '@/types';

const DAY_MS = 24 * 60 * 60 * 1000;

/** A post this new always shows first, so a new article is never rotated out. */
export const FRESH_POST_DAYS = 3;
/** Rotation draws from this many of the newest posts. */
export const ROTATION_POOL_SIZE = 12;

/**
 * The posts for the home page today: posts from the last FRESH_POST_DAYS days
 * first (newest first), then the rest filled from the newest ROTATION_POOL_SIZE
 * posts, moving on by `count` each day (UTC) and wrapping round. Everyone sees
 * the same posts on the same day. `posts` must be sorted newest first.
 */
export function pickDailyPosts<T extends Pick<BlogPost, 'id' | 'published_at'>>(
  posts: T[],
  now: Date = new Date(),
  count = 3
): T[] {
  if (posts.length <= count) return posts.slice();

  const nowMs = now.getTime();
  const published = (p: T) => Date.parse(p.published_at || '');
  const fresh = posts
    .filter((p) => {
      const at = published(p);
      return Number.isFinite(at) && at <= nowMs && nowMs - at < FRESH_POST_DAYS * DAY_MS;
    })
    .slice(0, count);

  const slots = count - fresh.length;
  if (slots === 0) return fresh;

  const freshIds = new Set(fresh.map((p) => p.id));
  const pool = posts.filter((p) => !freshIds.has(p.id)).slice(0, ROTATION_POOL_SIZE);
  if (pool.length <= slots) return [...fresh, ...pool];

  const day = Math.floor(nowMs / DAY_MS);
  const start = (day * slots) % pool.length;
  const rotated = Array.from({ length: slots }, (_, i) => pool[(start + i) % pool.length]);
  // Shown newest first within the day's picks
  rotated.sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
  return [...fresh, ...rotated];
}

/**
 * Order for the home page blog slider: today's picks from pickDailyPosts first,
 * then the other recent posts (fresh ones and the newest ROTATION_POOL_SIZE),
 * continuing the rotation from where today's picks stop.
 */
export function orderDailyPosts<T extends Pick<BlogPost, 'id' | 'published_at'>>(
  posts: T[],
  now: Date = new Date(),
  count = 3
): T[] {
  const picks = pickDailyPosts(posts, now, count);
  const pickIds = new Set(picks.map((p) => p.id));
  const nowMs = now.getTime();
  const fresh = posts.filter((p) => {
    const at = Date.parse(p.published_at || '');
    return Number.isFinite(at) && at <= nowMs && nowMs - at < FRESH_POST_DAYS * DAY_MS;
  });
  const freshIds = new Set(fresh.map((p) => p.id));
  const pool = posts.filter((p) => !freshIds.has(p.id)).slice(0, ROTATION_POOL_SIZE);

  // Continue round the pool after today's rotated picks
  const slots = Math.max(0, count - Math.min(fresh.length, count));
  const day = Math.floor(nowMs / DAY_MS);
  const start = pool.length ? (day * slots + slots) % pool.length : 0;
  const rest = [
    ...fresh.filter((p) => !pickIds.has(p.id)),
    ...Array.from({ length: pool.length }, (_, i) => pool[(start + i) % pool.length]).filter((p) => !pickIds.has(p.id)),
  ];
  const seen = new Set<string>();
  return [...picks, ...rest].filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
}
