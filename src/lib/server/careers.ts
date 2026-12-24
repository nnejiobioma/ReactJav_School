import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { CAREER_LABELS, type CareerApplication } from '@/lib/careers';
import { DEFAULT_TEAM_ADDRESS, escapeHtml, oneLine, sendTeamEmail } from '@/lib/server/mailer';

/**
 * Job applications from the Careers page: each one is kept in the database
 * (site_data key "careerApplications") as a backup, then emailed to the team.
 *
 * Email goes out through Gmail (see mailer.ts). Applications go to
 * CAREERS_EMAIL_TO (default reactjav@gmail.com).
 */
const KEY = 'careerApplications';
const KEEP = 2000;

/** Most applications one email address may send in a day, and the whole site in an hour. */
export const PER_EMAIL_PER_DAY = 3;
export const SITE_PER_HOUR = 40;

interface Stored {
  list: CareerApplication[];
  version: string | null;
}

async function readStored(supabase: SupabaseClient): Promise<Stored> {
  const { data, error } = await supabase.from('site_data').select('data, updated_at').eq('key', KEY).maybeSingle();
  if (error) throw error;
  return { list: Array.isArray(data?.data) ? data.data : [], version: data ? data.updated_at ?? null : null };
}

/** Saves only if nobody else saved since we read; returns false otherwise. */
async function writeIfUnchanged(supabase: SupabaseClient, list: CareerApplication[], version: string | null) {
  const updated_at = new Date().toISOString();
  if (version === null) {
    const { error } = await supabase.from('site_data').insert({ key: KEY, data: list, updated_at });
    return !error;
  }
  const { data, error } = await supabase
    .from('site_data')
    .update({ data: list, updated_at })
    .eq('key', KEY)
    .eq('updated_at', version)
    .select('key');
  return !error && !!data && data.length > 0;
}

async function updateList(
  supabase: SupabaseClient,
  change: (list: CareerApplication[]) => CareerApplication[] | string
): Promise<true | string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { list, version } = await readStored(supabase);
    const next = change(list);
    if (typeof next === 'string') return next;
    if (await writeIfUnchanged(supabase, next, version)) return true;
  }
  return 'We are receiving many applications right now. Please try again in a minute.';
}

/** The limits on how often applications can be sent; a message for the applicant when one is reached. */
export function tooManyApplications(list: CareerApplication[], app: CareerApplication, now = Date.now()): string | null {
  const since = (ms: number) => list.filter((a) => now - Date.parse(a.submitted_at) < ms);
  if (since(24 * 3600e3).filter((a) => a.email === app.email).length >= PER_EMAIL_PER_DAY) {
    return 'You have already sent several applications today. We have them, and we will reply by email.';
  }
  if (since(3600e3).length >= SITE_PER_HOUR) {
    return 'We are receiving many applications right now. Please try again later today.';
  }
  return null;
}

export async function saveCareerApplication(supabase: SupabaseClient, app: CareerApplication, now = Date.now()): Promise<true | string> {
  return updateList(supabase, (list) => tooManyApplications(list, app, now) ?? [...list, app].slice(-KEEP));
}

/** Records that an application's email was sent. Best effort: the application is already saved. */
export async function markCareerEmailed(supabase: SupabaseClient, id: string): Promise<void> {
  await updateList(supabase, (list) => list.map((a) => (a.id === id ? { ...a, emailed: true } : a))).catch(() => undefined);
}

const shown = (v: unknown) => (Array.isArray(v) ? v.join(', ') : String(v ?? ''));

/** The email the team receives, as plain text and HTML. */
export function careerApplicationEmail(app: CareerApplication) {
  const rows = CAREER_LABELS.filter(([k]) => shown(app[k]).trim() !== '');
  const subject = oneLine(`Job application: ${app.full_name} – ${app.role}`).slice(0, 200);
  const text = [
    `New job application (reference ${app.id})`,
    `Submitted ${new Date(app.submitted_at).toUTCString()}`,
    '',
    ...rows.map(([k, label]) => `${label}:\n${shown(app[k])}\n`),
    'The applicant confirmed their answers are true and agreed to the Privacy Policy.',
    'Reply to this email to answer the applicant directly.',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:680px">
<h2 style="margin:0 0 4px">New job application: ${escapeHtml(app.role)}</h2>
<p style="margin:0 0 16px;color:#4b5563">Reference ${escapeHtml(app.id)} · ${escapeHtml(new Date(app.submitted_at).toUTCString())}</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, label]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e5e7eb;width:34%;color:#374151">${escapeHtml(label)}</th>` +
        `<td style="padding:8px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(shown(app[k]))}</td></tr>`
    )
    .join('')}</table>
<p style="color:#4b5563">The applicant confirmed their answers are true and agreed to the Privacy Policy. Reply to this email to answer them directly.</p>
</div>`;
  return { subject, text, html };
}

/** Emails an application to the team. Returns false if email is not set up or sending fails. */
export async function sendCareerApplicationEmail(app: CareerApplication): Promise<boolean> {
  const { subject, text, html } = careerApplicationEmail(app);
  return sendTeamEmail({
    fromName: 'ReactJav careers form',
    to: process.env.CAREERS_EMAIL_TO || DEFAULT_TEAM_ADDRESS,
    replyTo: { name: app.full_name, address: app.email },
    subject,
    text,
    html,
  });
}
