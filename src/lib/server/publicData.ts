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
 * Server-rendered pages use getPublicSiteData(), which is cached and tagged
 * SITE_DATA_TAG. Admin saves revalidate the tag, so edits show immediately;
 * otherwise the cache refreshes at most every 60 seconds.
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

  return { siteContent, tracks, courses, blogPosts };
}

/**
 * Only the stored admin edits are cached, not the merged result: Next.js can't
 * cache items over 2 MB, and the merged data with every built-in lesson is
 * larger. When an item can't be cached, Next.js keeps serving the last entry
 * that fit, which was out of date. The bundled files never change while the
 * server runs, so the merge is reused until the stored rows change.
 */
const getStoredSiteData = unstable_cache(() => readStoredSiteData(ALL_KEYS), ['public-site-data-rows-v1'], {
  revalidate: 60,
  tags: [SITE_DATA_TAG],
});

let merged: { key: string; data: PublicSiteData } | null = null;

/** Public site data for server-rendered pages and quiz grading. Treat the result as read-only. */
export async function getPublicSiteData(): Promise<PublicSiteData> {
  const stored = await getStoredSiteData();
  const key = JSON.stringify(stored);
  if (merged?.key !== key) merged = { key, data: buildPublicSiteData(stored, ALL_KEYS) };
  return merged.data;
}

/** Site text merged with defaults, as pages display it. */
export async function getSiteContentForRender(): Promise<SiteContentConfig> {
  const { siteContent } = await getPublicSiteData();
  return withSiteContentDefaults(siteContent);
}

/** Lightweight course catalog for listing pages. */
export async function getCourseCatalog(): Promise<Course[]> {
  const { courses } = await getPublicSiteData();
  return toCourseCatalog(courses);
}

/** Catalog entry for a course page, matching current or former slugs. */
export async function findCatalogCourse(slug: string): Promise<Course | undefined> {
  const catalog = await getCourseCatalog();
  return catalog.find((c) => c.slug === slug || c.id === slug) || catalog.find((c) => c.previous_slugs?.includes(slug));
}

/** Published blog posts, newest first. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const { blogPosts } = await getPublicSiteData();
  return [...blogPosts].sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
}

export async function findBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug || p.id === slug);
}
