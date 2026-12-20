import { NextRequest, NextResponse } from 'next/server';
import { getCaller, hasRoleAtLeast } from '@/lib/server/requestAuth';
import { getTutoringGuide, listTutoringGuides } from '@/lib/server/tutoringGuides';

/**
 * Instructor guides for the 1-on-1 tutoring tracks: instructors and admins only.
 *   GET /api/tutoring/guides            -> { guides: TutoringGuideListItem[] }
 *   GET /api/tutoring/guides?track=<id> -> { guide: TutoringGuide }
 */

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'private, no-store', Vary: 'Authorization' } });

export async function GET(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller) return json({ error: 'Please sign in as an instructor or admin.' }, 401);
  if (!hasRoleAtLeast(caller, 'instructor')) return json({ error: 'Only instructors and admins can view tutoring guides.' }, 403);

  const trackId = req.nextUrl.searchParams.get('track');
  if (!trackId) return json({ guides: listTutoringGuides() });

  const guide = getTutoringGuide(trackId);
  if (!guide) return json({ error: 'There is no guide for this track yet.' }, 404);
  return json({ guide });
}
