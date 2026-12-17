/**
 * Course passes: every course needs one. A single fixed-term payment unlocks all
 * courses (lessons, quizzes, final tests and certificates) for the term. Passes are
 * paid by bank transfer and start when the registrar approves the payment; they do
 * not renew automatically.
 *
 * PRICES ARE PLACEHOLDERS until the academy sets them. Change them here: the
 * checkout page, the course pages and the server all read them.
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
  monthly: { id: 'monthly', name: 'Monthly pass', price: 15, months: 1, note: 'All courses for 1 month' },
  quarterly: { id: 'quarterly', name: '3-month pass', price: 40, months: 3, note: 'All courses for 3 months' },
  yearly: { id: 'yearly', name: 'Yearly pass', price: 120, months: 12, note: 'All courses for 12 months' },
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
