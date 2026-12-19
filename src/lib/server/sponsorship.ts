import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import {
  APPLICATION_LABELS,
  type SponsorshipApplication,
} from '@/lib/sponsorship';

/**
 * Sponsorship applications: each one is kept in the database (site_data key
 * "sponsorshipApplications") as a backup, then emailed to the team.
 *
 * Email goes out through Gmail. Set these on the server (Vercel > Settings >
 * Environment Variables), never in the code:
 *   GMAIL_APP_PASSWORD   an App password for the sending Gmail account (required to email)
 *   GMAIL_USER           the sending Gmail address (default reactjav@gmail.com)
 *   SPONSORSHIP_EMAIL_TO where applications go (default reactjav@gmail.com)
 */
const KEY = 'sponsorshipApplications';
const KEEP = 2000;
const DEFAULT_ADDRESS = 'reactjav@gmail.com';

/** Most applications one email address may send in a day, and the whole site in an hour. */
export const PER_EMAIL_PER_DAY = 3;
export const SITE_PER_HOUR = 60;

interface Stored {
  list: SponsorshipApplication[];
  version: string | null;
}

async function readStored(supabase: SupabaseClient): Promise<Stored> {
  const { data, error } = await supabase.from('site_data').select('data, updated_at').eq('key', KEY).maybeSingle();
  if (error) throw error;
  return { list: Array.isArray(data?.data) ? data.data : [], version: data ? data.updated_at ?? null : null };
}

/** Saves only if nobody else saved since we read; returns false otherwise. */
async function writeIfUnchanged(supabase: SupabaseClient, list: SponsorshipApplication[], version: string | null) {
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

/** Applies `change` to the latest list and saves it, retrying if someone saved in between. */
async function updateList(
  supabase: SupabaseClient,
  change: (list: SponsorshipApplication[]) => SponsorshipApplication[] | string
): Promise<true | string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { list, version } = await readStored(supabase);
    const next = change(list);
    if (typeof next === 'string') return next;
    if (await writeIfUnchanged(supabase, next, version)) return true;
  }
  return 'We are receiving many applications right now. Please try again in a minute.';
}

/**
 * Stores a new application. Returns a message for the applicant instead when
 * they, or the site as a whole, have sent too many recently.
 */
export async function saveApplication(supabase: SupabaseClient, app: SponsorshipApplication, now = Date.now()): Promise<true | string> {
  return updateList(supabase, (list) => {
    const since = (ms: number) => list.filter((a) => now - Date.parse(a.submitted_at) < ms);
    if (since(24 * 3600e3).filter((a) => a.email === app.email).length >= PER_EMAIL_PER_DAY) {
      return 'You have already sent several applications today. We have them, and we will reply by email.';
    }
    if (since(3600e3).length >= SITE_PER_HOUR) {
      return 'We are receiving many applications right now. Please try again later today.';
    }
    return [...list, app].slice(-KEEP);
  });
}

/** Records that an application's email was sent. Best effort: the application is already saved. */
export async function markEmailed(supabase: SupabaseClient, id: string): Promise<void> {
  await updateList(supabase, (list) => list.map((a) => (a.id === id ? { ...a, emailed: true } : a))).catch(() => undefined);
}

export const isEmailConfigured = () => !!process.env.GMAIL_APP_PASSWORD;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

/** The email the team receives, as plain text and HTML. */
export function applicationEmail(app: SponsorshipApplication) {
  const rows = APPLICATION_LABELS.filter(([k]) => String(app[k] ?? '').trim() !== '');
  const subject = oneLine(`Sponsorship application: ${app.full_name} – ${app.course} (${app.support_type})`).slice(0, 200);
  const text = [
    `New sponsorship application (reference ${app.id})`,
    `Submitted ${new Date(app.submitted_at).toUTCString()}`,
    '',
    ...rows.map(([k, label]) => `${label}:\n${app[k]}\n`),
    'The applicant confirmed their answers are true and agreed to the Privacy Policy.',
    'Reply to this email to answer the applicant directly.',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:680px">
<h2 style="margin:0 0 4px">New sponsorship application</h2>
<p style="margin:0 0 16px;color:#4b5563">Reference ${escapeHtml(app.id)} · ${escapeHtml(new Date(app.submitted_at).toUTCString())}</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, label]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e5e7eb;width:34%;color:#374151">${escapeHtml(label)}</th>` +
        `<td style="padding:8px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(String(app[k]))}</td></tr>`
    )
    .join('')}</table>
<p style="color:#4b5563">The applicant confirmed their answers are true and agreed to the Privacy Policy. Reply to this email to answer them directly.</p>
</div>`;
  return { subject, text, html };
}

/** Emails an application to the team. Returns false if email is not set up or sending fails. */
export async function sendApplicationEmail(app: SponsorshipApplication): Promise<boolean> {
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return false;
  const user = process.env.GMAIL_USER || DEFAULT_ADDRESS;
  const to = process.env.SPONSORSHIP_EMAIL_TO || DEFAULT_ADDRESS;
  const { subject, text, html } = applicationEmail(app);
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass: pass.replace(/\s+/g, '') } });
    await transport.sendMail({
      from: { name: 'ReactJav sponsorship form', address: user },
      to,
      replyTo: { name: oneLine(app.full_name).slice(0, 100), address: app.email },
      subject,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error('Sponsorship email failed:', err instanceof Error ? err.message : err);
    return false;
  }
}
