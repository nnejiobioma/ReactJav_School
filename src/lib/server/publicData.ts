import fs from 'fs';
import path from 'path';
import { unstable_cache } from 'next/cache';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Course, SiteContentConfig } from '@/types';
import { DEFAULT_SITE_CONTENT, withSiteContentDefaults } from '@/lib/supabase/defaultSiteContent';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';
import { ACADEMY_TRACKS, AcademyTrack } from '@/data/academyTracks';
import { getSupabaseServiceClient } from '@/lib/server/requestAuth';

/**
 * Public site data (site text, academy tracks, courses) for server rendering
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
    courses.length >= INITIAL_COURSES.length &&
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
}

/** Uncached read: Supabase site_data first, then bundled files. */
export async function loadPublicSiteData(
  keys: Array<'siteContent' | 'tracks' | 'courses'> = ['siteContent', 'tracks', 'courses']
): Promise<PublicSiteData> {
  let siteContent: any = DEFAULT_SITE_CONTENT;
  let tracks: AcademyTrack[] = ACADEMY_TRACKS;
  let courses: Course[] = INITIAL_COURSES;

  if (keys.includes('siteContent')) {
    const fromFile = readJsonFile(SITE_CONTENT_FILE, DEFAULT_SITE_CONTENT);
    if (isUsableSiteContent(fromFile)) siteContent = fromFile;
  }
  if (keys.includes('tracks')) tracks = readJsonFile(TRACKS_FILE, ACADEMY_TRACKS);
  if (keys.includes('courses')) {
    const fromFile = readJsonFile(COURSES_FILE, INITIAL_COURSES);
    if (isValidCourseList(fromFile, 'sec_aif_06')) courses = fromFile;
  }

  const reader = getSupabaseServiceClient() || getPublicReadClient();
  if (reader) {
    try {
      const { data: rows, error } = await reader.from('site_data').select('key, data').in('key', keys);
      if (!error && rows) {
        rows.forEach((row: any) => {
          if (row.key === 'siteContent' && isUsableSiteContent(row.data)) siteContent = row.data;
          if (row.key === 'courses' && isValidCourseList(row.data, 'sec_aif_06')) courses = row.data;
          if (row.key === 'tracks' && Array.isArray(row.data)) tracks = row.data;
        });
      }
    } catch (dbErr) {
      console.warn('[publicData] Supabase site_data fetch fallback:', dbErr);
    }
  }

  return { siteContent, tracks, courses };
}

/** Cached public site data for server-rendered pages. */
export const getPublicSiteData = unstable_cache(() => loadPublicSiteData(), ['public-site-data-v1'], {
  revalidate: 60,
  tags: [SITE_DATA_TAG],
});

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
