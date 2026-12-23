import { NextRequest, NextResponse } from 'next/server';
import { getCaller, getSupabaseServiceClient, hasRoleAtLeast } from '@/lib/server/requestAuth';
import {
  NEWSLETTER_SOURCES,
  addToSender,
  backupSignupsCsv,
  cleanEmail,
  cleanName,
  isSenderConfigured,
  readBackupSignups,
  saveBackupSignup,
  type NewsletterSignup,
} from '@/lib/server/newsletter';

/**
 * POST a newsletter sign-up (no sign-in needed).
 * Body: { email, name?, source, website, started_at }
 *   website     a hidden field people never fill in
 *   started_at  when the form was opened (ms); people take more than a moment to type an email
 * Responses: { ok: true, already?: true } | { error }
 *
 * GET (admins only): the sign-ups kept on the site because Sender was not
 * reachable, as JSON ({ configured, count }) or, with ?format=csv, a spreadsheet.
 */
const MIN_FILL_MS = 2000;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail('The form could not be read. Please try again.', 400);
  }

  // Likely a bot: answer as if it worked, and keep nothing.
  const startedAt = Number(body?.started_at);
  if ((typeof body?.website === 'string' && body.website.trim() !== '') || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const email = cleanEmail(body?.email);
  if (!email) return fail('Please enter a valid email address.', 400);
  const source = NEWSLETTER_SOURCES.find((s) => s === body?.source) ?? 'blog';
  const name = cleanName(body?.name);
  const signup: NewsletterSignup = { email, ...(name ? { name } : {}), source, created_at: new Date().toISOString() };

  const sent = await addToSender(signup);
  if (sent === 'added') return NextResponse.json({ ok: true });
  if (sent === 'already') return NextResponse.json({ ok: true, already: true });

  // Sender is not set up or did not answer: keep the sign-up so it is not lost
  const kept = await saveBackupSignup(getSupabaseServiceClient(), signup);
  if (kept === true) return NextResponse.json({ ok: true });
  if (typeof kept === 'string') return fail(kept, 429);
  return fail('We could not sign you up just now. Please try again in a few minutes.', 503);
}

export async function GET(req: NextRequest) {
  const caller = await getCaller(req);
  if (!hasRoleAtLeast(caller, 'admin')) return fail('Admins only.', caller ? 403 : 401);
  const list = await readBackupSignups(getSupabaseServiceClient());
  if (req.nextUrl.searchParams.get('format') === 'csv') {
    return new NextResponse(backupSignupsCsv(list), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="reactjav-newsletter-signups-${new Date().toISOString().slice(0, 10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  }
  return NextResponse.json({ configured: isSenderConfigured(), count: list.length }, { headers: { 'Cache-Control': 'no-store' } });
}
