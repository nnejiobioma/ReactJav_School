/**
 * Course passes: every course needs one. A single fixed-term payment unlocks all
 * courses (lessons, quizzes, final tests and certificates) for the term. Passes are
 * paid by bank transfer and start when the registrar approves the payment; they do
 * not renew automatically.
 *
 * Prices are in US dollars. Change them here: the checkout page, the course pages and the server all read them.
 */
export type PassPlanId = 'monthly' | 'quarterly' | 'yearly';

export interface PassPlan {
  id: PassPlanId;
  name: string;
  /** Price in US dollars */
  price: number;
  /** Length of the pass in calendar months */
  months: number;
  /** Short line shown under the price */
  note: string;
}

export const PASS_PLANS: Record<PassPlanId, PassPlan> = {
  monthly: { id: 'monthly', name: 'Monthly pass', price: 10, months: 1, note: 'All courses for 1 month' },
  quarterly: { id: 'quarterly', name: '3-month pass', price: 25, months: 3, note: 'All courses for 3 months' },
  yearly: { id: 'yearly', name: 'Yearly pass', price: 80, months: 12, note: 'All courses for 12 months' },
};

export const PASS_PLAN_LIST: PassPlan[] = [PASS_PLANS.monthly, PASS_PLANS.quarterly, PASS_PLANS.yearly];

export function isPassPlanId(value: unknown): value is PassPlanId {
  return value === 'monthly' || value === 'quarterly' || value === 'yearly';
}

/** Adds calendar months, keeping the day where possible (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(fromIso: string, months: number): string {
  const d = new Date(fromIso);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, lastDay));
  return d.toISOString();
}

/**
 * When a newly approved pass ends. The term starts now, or when the student's
 * current pass ends if they renew early, so no paid time is lost.
 */
export function passExpiryOnApproval(
  plan: PassPlanId,
  nowIso: string,
  otherRequestsForStudent: { kind?: string; status?: string; expires_at?: string }[]
): string {
  const currentEnd = otherRequestsForStudent
    .filter((r) => r.kind === 'subscription' && r.status === 'active' && !!r.expires_at && r.expires_at > nowIso)
    .reduce((latest, r) => (r.expires_at! > latest ? r.expires_at! : latest), nowIso);
  return addMonths(currentEnd, PASS_PLANS[plan].months);
}

// ==========================================
// Single-course approvals
// ==========================================

/** How long an approved single-course payment gives access to that course */
export const COURSE_ACCESS_MONTHS = 12;

/**
 * Single-course approvals made before they had an end date keep access at
 * least until this date: 30 days' notice from when end dates were introduced.
 */
export const COURSE_ACCESS_NOTICE_UNTIL = '2027-01-20T00:00:00.000Z';

interface AccessRecord {
  kind?: string;
  status?: string;
  course_id?: string;
  expires_at?: string;
  reviewed_at?: string;
  payment_date?: string;
}

/** A request for one course (older records have no kind, only a course id). */
export function isSingleCourseRequest(r: AccessRecord): boolean {
  return r.kind === 'programme' || (!r.kind && !!r.course_id);
}

/**
 * When an approved request stops giving access, or undefined if it does not
 * end (tutoring lasts until revoked). Passes and new single-course approvals
 * store their end date. Older single-course approvals have none, so theirs is
 * worked out: 12 months from approval, but not before the notice date.
 */
export function accessEndsAt(r: AccessRecord): string | undefined {
  if (r.expires_at) return r.expires_at;
  if (r.status !== 'active' || !isSingleCourseRequest(r)) return undefined;
  const approvedAt = r.reviewed_at || r.payment_date || '';
  const byTerm = Number.isNaN(Date.parse(approvedAt)) ? COURSE_ACCESS_NOTICE_UNTIL : addMonths(approvedAt, COURSE_ACCESS_MONTHS);
  return byTerm > COURSE_ACCESS_NOTICE_UNTIL ? byTerm : COURSE_ACCESS_NOTICE_UNTIL;
}

/** An approved request that still gives access right now. */
export function isLiveApprovalAt(r: AccessRecord, nowIso: string): boolean {
  if (r.status !== 'active') return false;
  const end = accessEndsAt(r);
  return !end || end > nowIso;
}

/**
 * When a newly approved single-course payment ends: 12 months from now, or
 * from when the student's current access to the same course ends if they pay
 * again early, so no paid time is lost.
 */
export function courseAccessExpiryOnApproval(
  courseId: string | undefined,
  nowIso: string,
  otherRequestsForStudent: AccessRecord[]
): string {
  const currentEnd = otherRequestsForStudent
    .filter((r) => isSingleCourseRequest(r) && !!courseId && r.course_id === courseId && isLiveApprovalAt(r, nowIso))
    .map((r) => accessEndsAt(r)!)
    .reduce((latest, end) => (end > latest ? end : latest), nowIso);
  return addMonths(currentEnd, COURSE_ACCESS_MONTHS);
}
