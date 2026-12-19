import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { checkApplication, type SponsorshipApplication } from '@/lib/sponsorship';
import { getSupabaseServiceClient } from '@/lib/server/requestAuth';
import { getCourseCatalog } from '@/lib/server/publicData';
import { markEmailed, saveApplication, sendApplicationEmail } from '@/lib/server/sponsorship';

/**
 * POST a sponsorship application (no sign-in needed).
 * Body: the answers (see src/lib/sponsorship.ts), plus two spam checks:
 *   website     a hidden field people never fill in
 *   started_at  when the form was opened (ms); real applicants take more than a few seconds
 * Responses: { ok: true, reference } | { error, fields? }
 */
const MIN_FILL_MS = 5000;
const fail = (error: string, status: number, fields?: Record<string, string>) =>
  NextResponse.json(fields ? { error, fields } : { error }, { status });

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail('The form could not be read. Please try again.', 400);
  }

  const reference = 'SP-' + randomBytes(4).toString('hex').toUpperCase();
  // Likely a bot: answer as if it worked, and keep nothing.
  const startedAt = Number(body?.started_at);
  if ((typeof body?.website === 'string' && body.website.trim() !== '') || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true, reference });
  }

  const titles = (await getCourseCatalog()).filter((c) => c.is_published !== false).map((c) => c.title);
  const { value, errors } = checkApplication(body, titles);
  if (Object.keys(errors).length) return fail('Please check the highlighted answers.', 400, errors as Record<string, string>);

  const app: SponsorshipApplication = { ...value, id: reference, submitted_at: new Date().toISOString(), emailed: false };

  const supabase = getSupabaseServiceClient();
  let saved = false;
  if (supabase) {
    try {
      const result = await saveApplication(supabase, app);
      if (typeof result === 'string') return fail(result, 429);
      saved = true;
    } catch (err) {
      console.error('Saving sponsorship application failed:', err instanceof Error ? err.message : err);
    }
  }

  const emailed = await sendApplicationEmail(app);
  if (emailed && saved && supabase) await markEmailed(supabase, app.id);

  if (!saved && !emailed) {
    return fail('Your application could not be sent just now. Please try again, or email it to reactjav@gmail.com.', 503);
  }
  return NextResponse.json({ ok: true, reference });
}
