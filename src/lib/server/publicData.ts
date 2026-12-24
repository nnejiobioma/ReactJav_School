import { ACADEMY_AUTHOR, isSampleAuthor } from '@/lib/academyByline';
import { newestFirst, visibleBlogPosts, withLaterBuiltInPosts } from '@/lib/blogPostsMerge';
import fs from 'fs';
import path from 'path';
import { unstable_cache } from 'next/cache';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { BlogPost, Course, SiteContentConfig } from '@/types';
import { DEFAULT_SITE_CONTENT, withSiteContentDefaults } from '@/lib/supabase/defaultSiteContent';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { ACADEMY_TRACKS, AcademyTrack, withCurrentTrackText } from '@/data/academyTracks';
import { INITIAL_BLOG_POSTS } from '@/data/blogPosts';
import { getSupabaseServiceClient } from '@/lib/server/requestAuth';
import { withQuizAnswers } from '@/lib/server/answers';
import { COURSES_ADDED_LATER, withBuiltInLessonText, withNewerBuiltInCourses } from '@/lib/server/builtInCourses';

/**
 * Public site data (site text, academy tracks, courses, blog posts) for server rendering
 * and the /api/admin/persist API. Admin edits live in Supabase `site_data`;
 * the bundled files are the fallback.
 *
 * Server-rendered pages use getSmallSiteData() and getCourseCatalog(), which
 * are cached and tagged SITE_DATA_TAG. Admin saves revalidate the tag, so edits
 * show immediately; otherwise the cache refreshes at most every 60 seconds.
 * Full courses come from getPublicCourses(), kept in memory per server.
 */

export const SITE_DATA_TAG = 'site-data';

export const DATA_DIR = path.join(process.cwd(), 'src', 'data');
export const SITE_CONTENT_FILE = path.join(DATA_DIR, 'persistedSiteContent.json');
export const COURSES_FILE = path.join(DATA_DIR, 'persistedCourses.json');
export const TRACKS_FILE = path.join(DATA_DIR, 'persistedAcademyTracks.json');
export const BLOG_POSTS_FILE = path.join(DATA_DIR, 'persistedBlogPosts.json');

export function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch {
    // Read-only or missing file
  }
  return fallback;
}

/** Read-only client for public site_data, used when no service key is configured. */
export function getPublicReadClient(): SupabaseClient | null {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!rawUrl || !anonKey) return null;
  try {
    return createClient(rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, ''), anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch {
    return null;
  }
}

export function isValidCourseList(courses: any, requiredSection: string): boolean {
  return (
    Array.isArray(courses) &&
    // A list saved before a course was added is still valid; the course is added to it
    courses.length >= INITIAL_COURSES.length - COURSES_ADDED_LATER.length &&
    courses.some((c: any) => c.id === 'crs_coding_with_ai_14') &&
    courses.some((c: any) => c.id === 'crs_ai_basics_02' && c.sections?.some((s: any) => s.id === requiredSection)) &&
    !courses.some((c: any) => c.id === 'crs_nextjs_supabase_01')
  );
}

/** Saved site text unless it is the retired legacy copy. */
function isUsableSiteContent(content: any): boolean {
  return !!content && content.hero?.title_prefix !== 'Every Programme Leads to a';
}

/** Lesson outline without content, quizzes, notes or resources. */
function toLessonOutline(l: any): any {
  return {
    id: l.id,
    section_id: l.section_id,
    parent_lesson_id: l.parent_lesson_id ?? null,
    title: l.title,
    type: l.type,
    duration_seconds: l.duration_seconds,
    position: l.position,
    is_free_preview: !!l.is_free_preview,
    ...(Array.isArray(l.sub_lessons) && l.sub_lessons.length
      ? { sub_lessons: l.sub_lessons.map(toLessonOutline) }
      : {}),
  };
}

/** A paid lesson for someone without access: its outline only, marked as locked. */
function lockPaidLesson(l: any): any {
  const subs = Array.isArray(l.sub_lessons) && l.sub_lessons.length ? { sub_lessons: l.sub_lessons.map(lockPaidLesson) } : {};
  if (l.is_free_preview) return { ...l, ...subs };
  return { ...toLessonOutline(l), ...subs, content_locked: true };
}

/** The course with every paid lesson reduced to its outline (free previews stay whole). */
export function withPaidLessonsLocked(course: Course): Course {
  return {
    ...course,
    sections: (course.sections || []).map((s) => ({ ...s, lessons: (s.lessons || []).map(lockPaidLesson) })),
  };
}

/** True if any lesson came from a locked copy, which must never be saved over the real course. */
export function hasLockedLessons(course: any): boolean {
  const locked = (lessons: any[] | undefined): boolean =>
    (lessons || []).some((l) => l?.content_locked === true || locked(l?.sub_lessons));
  return (course?.sections || []).some((s: any) => locked(s?.lessons));
}

/**
 * Course catalog for listing pages: every course field and the section/lesson
 * outline, but no lesson content. A small fraction of the full course data.
 */
export function toCourseCatalog(courses: Course[]): Course[] {
  return courses.map((c) => ({
    ...c,
    sections: (c.sections || []).map((s) => ({
      id: s.id,
      course_id: s.course_id,
      title: s.title,
      position: s.position,
      lessons: (s.lessons || []).map(toLessonOutline),
    })),
  }));
}

export interface PublicSiteData {
  /** Saved site text exactly as stored (not merged with defaults). */
  siteContent: SiteContentConfig;
  tracks: AcademyTrack[];
  courses: Course[];
  blogPosts: BlogPost[];
}

type SiteDataKey = 'siteContent' | 'tracks' | 'courses' | 'blogPosts';
const ALL_KEYS: SiteDataKey[] = ['siteContent', 'tracks', 'courses', 'blogPosts'];

/** Raw admin edits from Supabase `site_data`, by key. Empty when Supabase is unavailable. */
type StoredSiteData = Partial<Record<SiteDataKey, unknown>>;

async function readStoredSiteData(keys: SiteDataKey[]): Promise<StoredSiteData> {
  const stored: StoredSiteData = {};
  const reader = getSupabaseServiceClient() || getPublicReadClient();
  if (!reader) return stored;
  try {
    const { data: rows, error } = await reader.from('site_data').select('key, data').in('key', keys);
    if (!error && rows) {
      rows.forEach((row: any) => {
        if ((keys as string[]).includes(row.key)) stored[row.key as SiteDataKey] = row.data;
      });
    }
  } catch (dbErr) {
    console.warn('[publicData] Supabase site_data fetch fallback:', dbErr);
  }
  return stored;
}

/** Uncached read: Supabase site_data first, then bundled files. */
export async function loadPublicSiteData(keys: SiteDataKey[] = ALL_KEYS): Promise<PublicSiteData> {
  return buildPublicSiteData(await readStoredSiteData(keys), keys);
}

/** Merges stored admin edits over the bundled files. */
function buildPublicSiteData(stored: StoredSiteData, keys: SiteDataKey[]): PublicSiteData {
  let siteContent: any = DEFAULT_SITE_CONTENT;
  let tracks: AcademyTrack[] = ACADEMY_TRACKS;
  let courses: Course[] = INITIAL_COURSES;
  let blogPosts: BlogPost[] = INITIAL_BLOG_POSTS;

  if (keys.includes('siteContent')) {
    const fromFile = readJsonFile(SITE_CONTENT_FILE, DEFAULT_SITE_CONTENT);
    if (isUsableSiteContent(fromFile)) siteContent = fromFile;
  }
  if (keys.includes('tracks')) tracks = readJsonFile(TRACKS_FILE, ACADEMY_TRACKS);
  if (keys.includes('courses')) {
    const fromFile = readJsonFile(COURSES_FILE, INITIAL_COURSES);
    if (isValidCourseList(fromFile, 'sec_aif_06')) courses = fromFile;
  }
  if (keys.includes('blogPosts')) {
    const fromFile = readJsonFile<BlogPost[]>(BLOG_POSTS_FILE, INITIAL_BLOG_POSTS);
    if (Array.isArray(fromFile)) blogPosts = fromFile;
  }

  if (keys.includes('siteContent') && isUsableSiteContent(stored.siteContent)) siteContent = stored.siteContent;
  if (keys.includes('courses') && isValidCourseList(stored.courses, 'sec_aif_06')) courses = stored.courses as Course[];
  if (keys.includes('tracks') && Array.isArray(stored.tracks)) tracks = stored.tracks;
  if (keys.includes('tracks')) tracks = withCurrentTrackText(tracks);
  if (keys.includes('blogPosts') && Array.isArray(stored.blogPosts)) blogPosts = stored.blogPosts;

  // The saved list may predate newer built-in courses or lesson summaries, and
  // built-in courses ship without quiz answers; the server fills in all three
  if (keys.includes('courses')) courses = withBuiltInLessonText(withQuizAnswers(withNewerBuiltInCourses(courses)));

  if (keys.includes('siteContent')) siteContent = withStatementOnlyTestimonials(siteContent);
  if (keys.includes('blogPosts')) blogPosts = newestFirst(visibleBlogPosts(withAcademyByline(withLaterBuiltInPosts(blogPosts))));
  if (keys.includes('courses')) courses = withAcademyInstructor(courses);

  return { siteContent, tracks, courses, blogPosts };
}

/** Posts saved with the sample author show the academy byline instead. */
function withAcademyByline(posts: BlogPost[]): BlogPost[] {
  return posts.map((p) =>
    isSampleAuthor(p.author_name, p.author_avatar)
      ? { ...p, author_name: ACADEMY_AUTHOR.name, author_role: ACADEMY_AUTHOR.role, author_avatar: ACADEMY_AUTHOR.avatar }
      : p
  );
}

/** Courses saved with the sample instructor name the academy instead. */
function withAcademyInstructor(courses: Course[]): Course[] {
  return courses.map((c: any) =>
    c?.instructor && isSampleAuthor(c.instructor.full_name, c.instructor.avatar_url)
      ? { ...c, instructor: { ...c.instructor, full_name: ACADEMY_AUTHOR.name, avatar_url: ACADEMY_AUTHOR.avatar, bio: 'Courses written and maintained by the ReactJav team.' } }
      : c
  );
}

/**
 * Testimonial cards show only the statement and course label. Names, job titles
 * and photos saved in older content are dropped here, so they never reach a page.
 */
function withStatementOnlyTestimonials(siteContent: any) {
  const items = siteContent?.testimonials?.items;
  if (!Array.isArray(items)) return siteContent;
  return {
    ...siteContent,
    testimonials: {
      ...siteContent.testimonials,
      items: items
        .filter((item: any) => item && typeof item.quote === 'string' && item.quote.trim())
        .map((item: any, index: number) => ({
          id: String(item.id || `t_${index + 1}`),
          quote: item.quote,
          outcome: typeof item.outcome === 'string' ? item.outcome : '',
        })),
    },
  };
}

type SmallSiteData = Pick<PublicSiteData, 'siteContent' | 'tracks' | 'blogPosts'>;
const SMALL_KEYS: SiteDataKey[] = ['siteContent', 'tracks', 'blogPosts'];

/**
 * Site text, tracks and blog posts are small, so their stored rows are cached
 * (tagged SITE_DATA_TAG). Courses are kept out of this cache: with every lesson
 * the courses row is several MB, more than the 2 MB Next.js can cache, and the
 * root layout, which runs on every page, needs only the small keys.
 */
const getStoredSmallData = unstable_cache(() => readStoredSiteData(SMALL_KEYS), ['public-site-data-small-v1'], {
  revalidate: 60,
  tags: [SITE_DATA_TAG],
});

let smallMemo: { key: string; data: SmallSiteData } | null = null;

/** Site text, tracks and blog posts for server-rendered pages. Treat the result as read-only. */
export async function getSmallSiteData(): Promise<SmallSiteData> {
  const stored = await getStoredSmallData();
  const key = JSON.stringify(stored);
  if (smallMemo?.key !== key) {
    const { siteContent, tracks, blogPosts } = buildPublicSiteData(stored, SMALL_KEYS);
    smallMemo = { key, data: { siteContent, tracks, blogPosts } };
  }
  return smallMemo.data;
}

/** A server re-reads the full courses at least this often, even if their version looks unchanged. */
const COURSES_MAX_AGE_MS = 10 * 60 * 1000;

interface CoursesMemo {
  /** The stored row's updated_at (null when there is no row or it couldn't be read). */
  version: string | null;
  loadedAt: number;
  courses: Course[];
}
let coursesMemo: CoursesMemo | null = null;
let coursesLoading: Promise<CoursesMemo> | null = null;

/** The courses row's updated_at: null if there is no row, undefined if it couldn't be checked. */
async function readCoursesVersion(): Promise<string | null | undefined> {
  const reader = getSupabaseServiceClient() || getPublicReadClient();
  if (!reader) return null;
  try {
    const { data, error } = await reader.from('site_data').select('updated_at').eq('key', 'courses').maybeSingle();
    if (error) return undefined;
    return data?.updated_at ?? null;
  } catch {
    return undefined;
  }
}

async function loadCourses(): Promise<CoursesMemo> {
  const stored: StoredSiteData = {};
  let version: string | null = null;
  const reader = getSupabaseServiceClient() || getPublicReadClient();
  if (reader) {
    try {
      const { data, error } = await reader.from('site_data').select('data, updated_at').eq('key', 'courses').maybeSingle();
      if (!error && data) {
        stored.courses = data.data;
        version = data.updated_at ?? null;
      }
    } catch (dbErr) {
      console.warn('[publicData] Supabase courses fetch fallback:', dbErr);
    }
  }
  return { version, loadedAt: Date.now(), courses: buildPublicSiteData(stored, ['courses']).courses };
}

/**
 * Full courses: every lesson, with quiz answers. The stored row is several MB,
 * so each server keeps its own copy and downloads the row again only when its
 * updated_at changes (checking costs one tiny query). Treat the result as read-only.
 */
export async function getPublicCourses(): Promise<Course[]> {
  const memo = coursesMemo;
  if (memo && Date.now() - memo.loadedAt < COURSES_MAX_AGE_MS) {
    const version = await readCoursesVersion();
    // If the check fails, the copy we have is still the best answer
    if (version === undefined || version === memo.version) return memo.courses;
  }
  if (!coursesLoading) {
    coursesLoading = loadCourses()
      .then((loaded) => (coursesMemo = loaded))
      .finally(() => {
        coursesLoading = null;
      });
  }
  return (await coursesLoading).courses;
}

/** Drops this server's copy of the courses, so the next read gets the saved version. */
export function forgetPublicCourses(): void {
  coursesMemo = null;
}

/** The catalog is about 100 KB, so it can be cached like the small keys. */
const getCachedCourseCatalog = unstable_cache(
  async () => toCourseCatalog(await getPublicCourses()),
  ['public-course-catalog-v1'],
  { revalidate: 60, tags: [SITE_DATA_TAG] }
);

/** Site text merged with defaults, as pages display it. */
export async function getSiteContentForRender(): Promise<SiteContentConfig> {
  const { siteContent } = await getSmallSiteData();
  return withSiteContentDefaults(siteContent);
}

/** Lightweight course catalog for listing pages. */
export async function getCourseCatalog(): Promise<Course[]> {
  return getCachedCourseCatalog();
}

/** Catalog entry for a course page, matching current or former slugs. */
export async function findCatalogCourse(slug: string): Promise<Course | undefined> {
  const catalog = await getCourseCatalog();
  return catalog.find((c) => c.slug === slug || c.id === slug) || catalog.find((c) => c.previous_slugs?.includes(slug));
}

/** Published blog posts, newest first. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const { blogPosts } = await getSmallSiteData();
  return [...blogPosts].sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
}

export async function findBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug || p.id === slug);
}
