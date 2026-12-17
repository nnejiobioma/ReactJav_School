import { NextRequest, NextResponse } from 'next/server';
import { getCaller } from '@/lib/server/requestAuth';
import { listCertificates } from '@/lib/server/certificates';
import { toValidUuid } from '@/lib/utils';

export const dynamic = 'force-dynamic';

/**
 * The signed-in learner's verifiable certificates: one per final test the
 * server has recorded them passing, each with its verification code.
 *
 * GET -> { certificates: [{ exam_id, code, score, passed_at }] }
 */
export async function GET(req: NextRequest) {
  const caller = await getCaller(req);
  if (!caller) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });
  const ids = Array.from(
    new Set([toValidUuid(caller.uid), ...(caller.profileId ? [toValidUuid(caller.profileId)] : [])])
  );
  const certificates = await listCertificates(ids);
  return NextResponse.json({ certificates }, { headers: { 'Cache-Control': 'private, no-store' } });
}
