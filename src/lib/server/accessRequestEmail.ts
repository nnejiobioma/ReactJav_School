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
  /** A free pass the student claimed (no payment) */
  is_free_pass?: boolean;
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

export type StudentDecision = 'approve' | 'reject';

/** The student guide PDF, attached to approval emails. Its source is docs/student-guide/student-guide.html. */
export const STUDENT_GUIDE_PATH = '/guides/reactjav-student-guide.pdf';

const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * The email a student receives when the registrar approves or declines their
 * request, as plain text and HTML. A decline includes the reason the registrar
 * typed, which the Registrar desk already tells them the student will see.
 */
export function studentDecisionEmail(
  r: AccessRequestForEmail & { rejection_reason?: string; expires_at?: string },
  decision: StudentDecision,
  dashboardUrl: string,
  /** Link to the student guide PDF; approval emails attach it and link to it. */
  guideUrl?: string
) {
  const isTutoring = r.kind === 'tutoring';
  const item = r.course_title || r.track_name || r.plan_name || KIND_LABEL[r.kind];
  const firstName = r.user_name.trim().split(/\s+/)[0] || 'there';
  const approved = decision === 'approve';

  const subject = approved
    ? r.is_free_pass ? `Your ${item} is active` : isTutoring ? `Your tutoring request is approved: ${item}` : `Your access is approved: ${item}`
    : isTutoring ? `Update on your tutoring request: ${item}` : `We could not approve your payment: ${item}`;
  const heading = approved ? (r.is_free_pass ? 'Welcome to ReactJav AI Academy' : 'You’re approved') : isTutoring ? 'About your tutoring request' : 'About your payment';

  const paragraphs: string[] = approved
    ? [
        isTutoring
          ? `Good news: your tutoring request for ${item} has been approved.`
          : r.is_free_pass
            ? `Welcome! Your ${item} is now active. It gives you every course on the academy: lessons, quizzes, final tests and certificates.`
          : r.kind === 'subscription'
            ? `Good news: we have confirmed your payment, and your ${item} is now active. It gives you every course on the academy.`
            : `Good news: we have confirmed your payment, and your access to ${item} is now active.`,
        ...(r.expires_at && !isTutoring ? [`Your access runs until ${formatDay(r.expires_at)}.`] : []),
        'Sign in to ReactJav AI Academy to get started.',
        ...(guideUrl
          ? ['We have attached our student guide (PDF). It shows the features of the academy and how to use them: lessons, final tests, certificates, the code sandbox, live sessions and more.']
          : []),
        ...(r.is_free_pass
          ? ['While you learn, please tell us what works and what needs fixing: use the Feedback button on any page of the site.']
          : []),
      ]
    : [
        isTutoring
          ? `We are not able to approve your tutoring request for ${item}.`
          : `We were not able to approve your payment for ${item}.`,
        `Reason: ${r.rejection_reason || 'The payment could not be verified.'}`,
        isTutoring
          ? 'If you have any questions, reply to this email and we will help.'
          : 'If you have paid, reply to this email with your transfer receipt and we will check again.',
      ];

  const rows: [string, string][] = isTutoring
    ? [['Request', item]]
    : r.is_free_pass
    ? [['For', item], ['Price', 'Free']]
    : [
        ['For', item],
        ['Amount', money(r.amount_paid)],
        ['Transfer reference', r.payment_reference || '(none given)'],
      ];

  const text = [
    `Hello ${firstName},`,
    '',
    ...paragraphs.flatMap((p) => [p, '']),
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    `Your dashboard: ${dashboardUrl}`,
    ...(approved && guideUrl ? [`Student guide (PDF): ${guideUrl}`] : []),
    '',
    'ReactJav AI Academy',
  ].join('\n');

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 12px">${escapeHtml(heading)}</h2>
<p style="margin:0 0 12px">Hello ${escapeHtml(firstName)},</p>
${paragraphs.map((p) => `<p style="margin:0 0 12px">${escapeHtml(p)}</p>`).join('\n')}
<table style="border-collapse:collapse;width:100%;margin-top:8px">${rows
    .map(
      ([label, value]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e5e7eb;width:36%;color:#374151">${escapeHtml(label)}</th>` +
        `<td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(value)}</td></tr>`
    )
    .join('')}</table>
<p style="margin:20px 0"><a href="${escapeHtml(dashboardUrl)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Go to your dashboard</a>${
   approved && guideUrl
     ? ` <a href="${escapeHtml(guideUrl)}" style="margin-left:8px;color:#2952cc;padding:10px 4px;font-weight:bold">Open the student guide (PDF)</a>`
     : ''
 }</p>
<p style="color:#4b5563">ReactJav AI Academy</p>
</div>`;

  return { subject, text, html };
}

/** Emails the student about the registrar's decision. Returns false if email is not set up or sending fails. */
export async function sendStudentDecisionEmail(
  r: AccessRequestForEmail & { rejection_reason?: string; expires_at?: string },
  decision: StudentDecision,
  siteOrigin: string
): Promise<boolean> {
  const origin = siteOrigin.replace(/\/$/, '');
  const guideUrl = `${origin}${STUDENT_GUIDE_PATH}`;
  const approved = decision === 'approve';
  const { subject, text, html } = studentDecisionEmail(r, decision, `${origin}/dashboard`, approved ? guideUrl : undefined);
  return sendTeamEmail({
    fromName: 'ReactJav AI Academy',
    to: r.user_email,
    // Replies reach whoever handles payments
    replyTo: { name: 'ReactJav AI Academy', address: process.env.PAYMENTS_EMAIL_TO || DEFAULT_TEAM_ADDRESS },
    subject,
    text,
    html,
    ...(approved
      ? { attachments: [{ filename: 'ReactJav-Student-Guide.pdf', href: guideUrl, contentType: 'application/pdf' }] }
      : {}),
  });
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
