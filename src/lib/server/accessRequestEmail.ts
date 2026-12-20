import 'server-only';
import { DEFAULT_TEAM_ADDRESS, escapeHtml, sendTeamEmail } from '@/lib/server/mailer';

/**
 * Emails the team when a student submits a bank transfer for approval, or a
 * family sends a tutoring request, so nobody has to keep checking the
 * Registrar desk. Goes to PAYMENTS_EMAIL_TO (default reactjav@gmail.com).
 *
 * The email holds only what is needed to match the transfer; tutoring details
 * (which can be about children) stay in the Registrar desk.
 */
export interface AccessRequestForEmail {
  id: string;
  kind: 'programme' | 'tutoring' | 'subscription';
  user_name: string;
  user_email: string;
  plan_name?: string;
  course_title?: string;
  track_name?: string;
  amount_paid: number;
  payment_reference?: string;
  payment_date: string;
}

const KIND_LABEL: Record<AccessRequestForEmail['kind'], string> = {
  subscription: 'Course pass',
  programme: 'Programme',
  tutoring: 'Tutoring request',
};

/**
 * Whether a submission should email the team: always for a new request and for
 * every tutoring resubmission (the family may have changed their details); for a
 * resubmitted payment only when the transfer reference changed, so pressing
 * submit twice doesn't send two identical emails.
 */
export function shouldEmailTeam(
  kind: AccessRequestForEmail['kind'],
  previous: { payment_reference?: string } | null,
  next: { payment_reference?: string }
): boolean {
  if (!previous) return true;
  if (kind === 'tutoring') return true;
  return (previous.payment_reference || '') !== (next.payment_reference || '');
}

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

/**
 * The email the team receives, as plain text and HTML. `updated` marks a
 * resubmission that replaced a request still waiting for approval.
 */
export function accessRequestEmail(r: AccessRequestForEmail, registrarUrl: string, updated = false) {
  const isTutoring = r.kind === 'tutoring';
  const item = r.course_title || r.track_name || r.plan_name || KIND_LABEL[r.kind];
  const rows: [string, string][] = [
    ['Student', r.user_name],
    ['Email', r.user_email],
    ['Type', KIND_LABEL[r.kind]],
    ['For', item],
    ...(isTutoring
      ? ([['Details', 'See the Registrar desk']] as [string, string][])
      : ([
          ['Amount', money(r.amount_paid)],
          ['Transfer reference', r.payment_reference || '(none given)'],
        ] as [string, string][])),
    ['Submitted', new Date(r.payment_date).toUTCString()],
    ['Request ID', r.id],
  ];

  const heading = isTutoring
    ? updated ? 'Updated tutoring request' : 'New tutoring request'
    : updated ? 'Updated payment to check' : 'Payment to check';
  const subject = isTutoring
    ? `${heading}: ${r.user_name}`
    : `${heading}: ${r.user_name} – ${item} (${money(r.amount_paid)})`;
  const intro = isTutoring
    ? updated
      ? 'A family has sent their tutoring request again, possibly with changed details. It replaces their earlier request.'
      : 'A family has sent a tutoring request.'
    : updated
      ? 'A student has resubmitted their payment with a new transfer reference. It replaces their earlier request. Check the new reference against your bank account, then approve or decline it.'
      : 'A student says they have paid by bank transfer. Check the reference against your bank account, then approve or decline the request.';

  const text = [
    intro,
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    `Open the Registrar desk: ${registrarUrl}`,
    'Reply to this email to contact the student directly.',
  ].join('\n');

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 8px">${escapeHtml(heading)}</h2>
<p style="margin:0 0 16px;color:#4b5563">${escapeHtml(intro)}</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([label, value]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e5e7eb;width:36%;color:#374151">${escapeHtml(label)}</th>` +
        `<td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(value)}</td></tr>`
    )
    .join('')}</table>
<p style="margin:20px 0"><a href="${escapeHtml(registrarUrl)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Open the Registrar desk</a></p>
<p style="color:#4b5563">Reply to this email to contact the student directly.</p>
</div>`;

  return { subject, text, html };
}

/** Emails the team about a request. Returns false if email is not set up or sending fails. */
export async function sendAccessRequestEmail(r: AccessRequestForEmail, siteOrigin: string, updated = false): Promise<boolean> {
  const { subject, text, html } = accessRequestEmail(r, `${siteOrigin.replace(/\/$/, '')}/admin/access`, updated);
  return sendTeamEmail({
    fromName: r.kind === 'tutoring' ? 'ReactJav tutoring requests' : 'ReactJav payments',
    to: process.env.PAYMENTS_EMAIL_TO || DEFAULT_TEAM_ADDRESS,
    replyTo: { name: r.user_name, address: r.user_email },
    subject,
    text,
    html,
  });
}
