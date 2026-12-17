import crypto from 'crypto';
import { getSupabaseServiceClient } from '@/lib/server/requestAuth';
import { getCourseCatalog } from '@/lib/server/publicData';
import { finalTestPassLessonId, FINAL_TEST_PASS_PREFIX } from '@/lib/finalTestPass';

/**
 * Certificate verification.
 *
 * A certificate code names a learner (their progress user id) and a final test,
 * and carries an HMAC signature, so codes cannot be guessed or edited.
 * Verifying a code reads only the server's record of the pass (written by
 * /api/cbt/grade), never anything the learner's browser says.
 *
 * Code format: <user id, 32 hex>.<exam id>.<signature>
 */

const UUID_HEX = /^[0-9a-f]{32}$/;
const EXAM_ID = /^[a-z0-9_]{1,80}$/;

/**
 * Signing key: CERTIFICATE_SIGNING_SECRET if set, otherwise derived from the
 * service-role key (which never leaves the server). Changing either one
 * invalidates existing verification links.
 */
function signingKey(): Buffer | null {
  const secret = process.env.CERTIFICATE_SIGNING_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) return null;
  return crypto.createHmac('sha256', 'reactjav-certificate-v1').update(secret).digest();
}

function signature(key: Buffer, userHex: string, examId: string): string {
  return crypto.createHmac('sha256', key).update(`${userHex}|${examId}`).digest('base64url').slice(0, 16);
}

export function createCertificateCode(userId: string, examId: string): string | null {
  const key = signingKey();
  const userHex = userId.replace(/-/g, '').toLowerCase();
  if (!key || !UUID_HEX.test(userHex) || !EXAM_ID.test(examId)) return null;
  return `${userHex}.${examId}.${signature(key, userHex, examId)}`;
}

export function parseCertificateCode(code: string): { userId: string; examId: string } | null {
  const key = signingKey();
  const parts = decodeURIComponent(code || '').trim().split('.');
  if (!key || parts.length !== 3) return null;
  const [userHex, examId, sig] = parts;
  if (!UUID_HEX.test(userHex) || !EXAM_ID.test(examId)) return null;
  const expected = Buffer.from(signature(key, userHex, examId));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  const h = userHex;
  const userId = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  return { userId, examId };
}

/** What the server recorded when the test was passed (stored in user_notes). */
export interface PassNotes {
  exam_id?: string;
  score?: number;
  email?: string;
  full_name?: string;
  first_passed_at?: string;
}

export function readPassNotes(raw: unknown): PassNotes {
  if (typeof raw !== 'string') return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export interface VerifiedCertificate {
  code: string;
  learnerName: string;
  courseTitle: string;
  courseSlug?: string;
  instructorName?: string;
  examId: string;
  score: number | null;
  passedAt: string;
}

async function courseForExam(examId: string) {
  try {
    const catalog = await getCourseCatalog();
    return catalog.find((c) => c.final_exam_id === examId);
  } catch {
    return undefined;
  }
}

/** Looks up a code. Returns null when the code is invalid or no pass is recorded. */
export async function verifyCertificate(code: string): Promise<VerifiedCertificate | null> {
  const parsed = parseCertificateCode(code);
  const supabase = getSupabaseServiceClient();
  if (!parsed || !supabase) return null;
  const lessonId = finalTestPassLessonId(parsed.examId);
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('user_id, lesson_id, is_completed, user_notes, updated_at')
    .eq('id', `prog_${parsed.userId}_${lessonId}`)
    .limit(1);
  const row = !error && data && data[0];
  if (!row || !row.is_completed || row.lesson_id !== lessonId) return null;

  const notes = readPassNotes(row.user_notes);
  let learnerName = notes.full_name || '';
  if (notes.email) {
    const { data: profiles } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('email', notes.email)
      .order('updated_at', { ascending: false })
      .limit(1);
    if (profiles?.[0]?.full_name) learnerName = profiles[0].full_name;
  }
  const course = await courseForExam(parsed.examId);
  return {
    code: createCertificateCode(parsed.userId, parsed.examId) || code,
    learnerName: learnerName || 'ReactJav learner',
    courseTitle: course?.title || parsed.examId,
    courseSlug: course?.slug,
    instructorName: course?.instructor?.full_name || undefined,
    examId: parsed.examId,
    score: typeof notes.score === 'number' ? notes.score : null,
    passedAt: notes.first_passed_at || row.updated_at,
  };
}

/** Every recorded final test pass for the given progress user ids, with its code. */
export async function listCertificates(userIds: string[]) {
  const supabase = getSupabaseServiceClient();
  if (!supabase || userIds.length === 0) return [];
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('user_id, lesson_id, is_completed, user_notes, updated_at')
    .in('user_id', userIds)
    .like('lesson_id', `${FINAL_TEST_PASS_PREFIX}%`);
  if (error || !data) return [];
  return data
    .filter((row) => row.is_completed)
    .map((row) => {
      const examId = String(row.lesson_id).slice(FINAL_TEST_PASS_PREFIX.length);
      const notes = readPassNotes(row.user_notes);
      return {
        exam_id: examId,
        code: createCertificateCode(String(row.user_id), examId),
        score: typeof notes.score === 'number' ? notes.score : null,
        passed_at: notes.first_passed_at || row.updated_at,
      };
    })
    .filter((c) => !!c.code);
}
