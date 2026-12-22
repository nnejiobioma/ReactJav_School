import type { IntranetAccessRequest } from '@/types';
import { accessEndsAt, isLiveApprovalAt } from '@/lib/passes';
import { isFreePassRequest } from '@/lib/freePass';

/**
 * Registrar figures worked out from the access request list. Used by the
 * Registrar page and by the admin statistics download, so both always agree.
 *
 * Statuses: pending_approval (waiting), active (approved; access may since have
 * ended), rejected, expired (access revoked by an admin after approval).
 */

type Req = Pick<
  IntranetAccessRequest,
  'user_email' | 'status' | 'amount_paid' | 'payment_date' | 'reviewed_at' | 'expires_at' | 'kind' | 'plan_id' | 'course_id' | 'is_free_pass'
>;

export type RequestType = 'course_pass' | 'single_course' | 'tutoring' | 'free_pass';

export const REQUEST_TYPE_LABEL: Record<RequestType, string> = {
  course_pass: 'Course pass',
  single_course: 'Single course',
  tutoring: 'Tutoring',
  free_pass: 'Free pass',
};

export function requestType(r: Req): RequestType {
  if (isFreePassRequest(r)) return 'free_pass';
  if (r.kind === 'tutoring') return 'tutoring';
  if (r.kind === 'subscription') return 'course_pass';
  return 'single_course';
}

const email = (r: Req) => (r.user_email || '').trim().toLowerCase();
const amount = (r: Req) => (isFreePassRequest(r) ? 0 : Number(r.amount_paid) || 0);
/** Approved at some point: still approved, or approved and later revoked */
const wasApproved = (r: Req) => r.status === 'active' || r.status === 'expired';

export interface RegistrarSummary {
  generated_at: string;
  pending: { count: number; amount: number };
  /** People (not requests) whose access is running right now */
  active_students: { total: number; paid: number; free_pass: number };
  /** Payments the registrar approved; the money has been checked against the bank */
  tuition_received: number;
  applications: {
    total: number;
    by_status: { pending: number; approved: number; rejected: number; revoked: number };
    by_type: Record<RequestType, number>;
  };
}

/** People with running access at a moment, split by whether any of it is paid. */
function activeStudentsAt(list: Req[], atIso: string, approvedBy?: string) {
  const paid = new Set<string>();
  const free = new Set<string>();
  for (const r of list) {
    const who = email(r);
    if (!who || !isLiveApprovalAt(r, atIso)) continue;
    // For a past date, the approval must already have happened then
    if (approvedBy && (r.reviewed_at || r.payment_date || '') > approvedBy) continue;
    (isFreePassRequest(r) ? free : paid).add(who);
  }
  paid.forEach((who) => free.delete(who));
  return { total: paid.size + free.size, paid: paid.size, free_pass: free.size };
}

export function registrarSummary(list: Req[], nowIso = new Date().toISOString()): RegistrarSummary {
  const pending = list.filter((r) => r.status === 'pending_approval');
  const by_type: Record<RequestType, number> = { course_pass: 0, single_course: 0, tutoring: 0, free_pass: 0 };
  list.forEach((r) => {
    by_type[requestType(r)] += 1;
  });
  return {
    generated_at: nowIso,
    pending: { count: pending.length, amount: pending.reduce((s, r) => s + amount(r), 0) },
    active_students: activeStudentsAt(list, nowIso),
    tuition_received: list.filter(wasApproved).reduce((s, r) => s + amount(r), 0),
    applications: {
      total: list.length,
      by_status: {
        pending: pending.length,
        approved: list.filter((r) => r.status === 'active').length,
        rejected: list.filter((r) => r.status === 'rejected').length,
        revoked: list.filter((r) => r.status === 'expired').length,
      },
      by_type,
    },
  };
}

export interface RegistrarMonth {
  /** YYYY-MM, by the date the student sent the request */
  month: string;
  applications: number;
  course_pass: number;
  single_course: number;
  tutoring: number;
  free_pass: number;
  approved: number;
  rejected: number;
  still_pending: number;
  /** Approved payments from requests sent that month */
  tuition_received: number;
  /** People with running access on the last day of the month (today for the current month) */
  active_students_at_month_end: number;
  paid_students_at_month_end: number;
}

const monthOf = (iso?: string) => (iso && /^\d{4}-\d{2}/.test(iso) ? iso.slice(0, 7) : '');

function monthEndIso(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m, 1) - 1).toISOString();
}

/** One row per month, from the first request to now, oldest first. */
export function registrarMonths(list: Req[], nowIso = new Date().toISOString()): RegistrarMonth[] {
  const months = list.map((r) => monthOf(r.payment_date)).filter(Boolean).sort();
  if (!months.length) return [];
  const rows: RegistrarMonth[] = [];
  const last = monthOf(nowIso) > months[months.length - 1] ? monthOf(nowIso) : months[months.length - 1];
  let [y, m] = months[0].split('-').map(Number);
  for (;;) {
    const month = `${y}-${String(m).padStart(2, '0')}`;
    const sent = list.filter((r) => monthOf(r.payment_date) === month);
    const endIso = month === monthOf(nowIso) ? nowIso : monthEndIso(month);
    const atEnd = endIso <= nowIso ? activeStudentsAt(list, endIso, endIso) : { total: 0, paid: 0, free_pass: 0 };
    rows.push({
      month,
      applications: sent.length,
      course_pass: sent.filter((r) => requestType(r) === 'course_pass').length,
      single_course: sent.filter((r) => requestType(r) === 'single_course').length,
      tutoring: sent.filter((r) => requestType(r) === 'tutoring').length,
      free_pass: sent.filter((r) => requestType(r) === 'free_pass').length,
      approved: sent.filter(wasApproved).length,
      rejected: sent.filter((r) => r.status === 'rejected').length,
      still_pending: sent.filter((r) => r.status === 'pending_approval').length,
      tuition_received: sent.filter(wasApproved).reduce((s, r) => s + amount(r), 0),
      active_students_at_month_end: atEnd.total,
      paid_students_at_month_end: atEnd.paid,
    });
    if (month === last) break;
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return rows;
}

// ---------------------------------------------------------------- CSV

const cell = (v: unknown) => {
  const s = v === undefined || v === null ? '' : String(v);
  // Quote when needed; a leading = + - @ is neutralised so spreadsheets never run it as a formula
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
export const toCsv = (rows: unknown[][]) => rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';

/** Summary and month-by-month figures, ready to open in a spreadsheet. */
export function registrarReportCsv(list: Req[], nowIso = new Date().toISOString()): string {
  const s = registrarSummary(list, nowIso);
  const months = registrarMonths(list, nowIso);
  const rows: unknown[][] = [
    ['ReactJav registrar report'],
    ['Generated (UTC)', nowIso],
    [],
    ['Summary', 'Value'],
    ['Pending approvals', s.pending.count],
    ['Pending amount (USD, not yet checked)', s.pending.amount],
    ['Active students now', s.active_students.total],
    ['  of whom paying', s.active_students.paid],
    ['  of whom on a free pass only', s.active_students.free_pass],
    ['Tuition received (USD, approved payments)', s.tuition_received],
    ['Total applications', s.applications.total],
    ['  approved', s.applications.by_status.approved],
    ['  rejected', s.applications.by_status.rejected],
    ['  revoked', s.applications.by_status.revoked],
    ['  pending', s.applications.by_status.pending],
    ...(Object.keys(REQUEST_TYPE_LABEL) as RequestType[]).map((t) => [`  ${REQUEST_TYPE_LABEL[t].toLowerCase()} requests`, s.applications.by_type[t]]),
    [],
    ['By month (month the request was sent)'],
    [
      'Month', 'Applications', 'Course passes', 'Single courses', 'Tutoring', 'Free passes',
      'Approved', 'Rejected', 'Still pending', 'Tuition received (USD)', 'Active students at month end', 'Paying students at month end',
    ],
    ...months.map((r) => [
      r.month, r.applications, r.course_pass, r.single_course, r.tutoring, r.free_pass,
      r.approved, r.rejected, r.still_pending, r.tuition_received, r.active_students_at_month_end, r.paid_students_at_month_end,
    ]),
  ];
  return toCsv(rows);
}

const STATUS_LABEL: Record<string, string> = {
  pending_approval: 'Pending',
  active: 'Approved',
  rejected: 'Rejected',
  expired: 'Revoked',
};

/** Every request, one row each, for your own analysis. Contains names and emails: keep it private. */
export function registrarRequestsCsv(list: IntranetAccessRequest[], nowIso = new Date().toISOString()): string {
  const rows: unknown[][] = [[
    'Request ID', 'Sent (UTC)', 'Type', 'Item', 'Student name', 'Student email', 'Amount (USD)', 'Payment reference',
    'Status', 'Decided (UTC)', 'Decided by', 'Access ends (UTC)', 'Access running now',
  ]];
  [...list]
    .sort((a, b) => (a.payment_date || '').localeCompare(b.payment_date || ''))
    .forEach((r) => {
      rows.push([
        r.id, r.payment_date, REQUEST_TYPE_LABEL[requestType(r)], r.course_title || r.track_name || r.plan_name,
        r.user_name, r.user_email, amount(r), r.payment_reference,
        STATUS_LABEL[r.status] || r.status, r.reviewed_at, r.reviewed_by, accessEndsAt(r), isLiveApprovalAt(r, nowIso) ? 'Yes' : 'No',
      ]);
    });
  return toCsv(rows);
}
