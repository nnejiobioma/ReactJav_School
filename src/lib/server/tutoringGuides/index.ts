import type { TutoringGuide, TutoringGuideListItem } from '@/types/tutoringGuide';
import { PYTHON_ENGINEERING_GUIDE } from './pythonEngineering';

/**
 * Instructor guides for the 1-on-1 tutoring tracks. Server only: import this
 * from API routes, never from a client component, so the guides are not
 * bundled into pages students can download. /api/tutoring/guides sends them
 * to instructors and admins.
 */
const GUIDES: TutoringGuide[] = [PYTHON_ENGINEERING_GUIDE];

export function listTutoringGuides(): TutoringGuideListItem[] {
  return GUIDES.map((g) => ({
    trackId: g.trackId,
    updated: g.updated,
    lessons: g.modules.reduce((n, m) => n + m.lessons.length, 0),
  }));
}

export function getTutoringGuide(trackId: string): TutoringGuide | null {
  return GUIDES.find((g) => g.trackId === trackId) ?? null;
}
