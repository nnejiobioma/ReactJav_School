import 'server-only';
import crypto from 'crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_TEAM_ADDRESS, escapeHtml, sendTeamEmail } from '@/lib/server/mailer';
import { FEEDBACK_CATEGORIES, FEEDBACK_LABEL, type FeedbackCategory, type FeedbackItem } from '@/lib/feedback';

/**
 * Feedback from learners ("Report a problem / Suggest an improvement"), kept in
 * site_data under the key "feedback", newest first. Only admins read it.
 */
const KEY = 'feedback';
const MAX_ITEMS = 3000;
/** Per person per day, so one account cannot flood the list or the team's inbox */
const MAX_PER_DAY = 20;
export const MAX_FEEDBACK_MESSAGE = 3000;

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function readFeedback(supabase: SupabaseClient | null): Promise<FeedbackItem[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase.from('site_data').select('data').eq('key', KEY).maybeSingle();
    if (!error && Array.isArray(data?.data)) return data.data as FeedbackItem[];
  } catch {}
  return [];
}

async function writeFeedback(supabase: SupabaseClient | null, list: FeedbackItem[]): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from('site_data')
      .upsert({ key: KEY, data: list.slice(0, MAX_ITEMS), updated_at: new Date().toISOString() });
    if (error) console.error('[Feedback] save failed:', error.message);
    return !error;
  } catch {
    return false;
  }
}

export type FeedbackResult = { ok: true; item: FeedbackItem } | { ok: false; status: number; error: string };

/** Checks and saves one piece of feedback from a signed-in person. Who they are comes from their verified sign-in. */
export async function addFeedback(
  who: { email: string; name: string; hasFreePass: boolean },
  data: any,
  supabase: SupabaseClient | null
): Promise<FeedbackResult> {
  const category = FEEDBACK_CATEGORIES.find((c) => c === data?.category) as FeedbackCategory | undefined;
  if (!category) return { ok: false, status: 400, error: 'Choose what kind of feedback this is.' };
  const message = clean(data?.message, MAX_FEEDBACK_MESSAGE);
  if (message.length < 5) return { ok: false, status: 400, error: 'Please write a few words about it.' };
  const rating = Number(data?.rating);
  const page = clean(data?.page, 300);

  const list = await readFeedback(supabase);
  const dayAgo = new Date(Date.now() - 86_400_000).toISOString();
  if (list.filter((f) => f.user_email === who.email && f.created_at > dayAgo).length >= MAX_PER_DAY) {
    return { ok: false, status: 429, error: 'Thank you! You have sent a lot of feedback today. Please try again tomorrow.' };
  }

  const item: FeedbackItem = {
    id: `fb_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
    created_at: new Date().toISOString(),
    user_email: who.email,
    user_name: who.name,
    category,
    message,
    ...(Number.isInteger(rating) && rating >= 1 && rating <= 5 ? { rating } : {}),
    ...(/^\/(?!\/)/.test(page) ? { page } : {}),
    ...(clean(data?.course_title, 200) ? { course_title: clean(data.course_title, 200) } : {}),
    ...(clean(data?.lesson_title, 200) ? { lesson_title: clean(data.lesson_title, 200) } : {}),
    has_free_pass: who.hasFreePass,
    status: 'new',
  };
  list.unshift(item);
  if (!(await writeFeedback(supabase, list))) return { ok: false, status: 500, error: 'We could not save your feedback. Please try again.' };
  return { ok: true, item };
}

/** An admin marks feedback as dealt with, or as new again. */
export async function setFeedbackStatus(data: any, supabase: SupabaseClient | null): Promise<FeedbackResult> {
  const status = data?.status === 'done' ? 'done' : data?.status === 'new' ? 'new' : null;
  if (!status || typeof data?.id !== 'string') return { ok: false, status: 400, error: 'Invalid change.' };
  const list = await readFeedback(supabase);
  const item = list.find((f) => f.id === data.id);
  if (!item) return { ok: false, status: 404, error: 'Feedback not found.' };
  item.status = status;
  if (!(await writeFeedback(supabase, list))) return { ok: false, status: 500, error: 'Could not save the change.' };
  return { ok: true, item };
}

/** Emails the team about new feedback; replying goes to the person who sent it. */
export async function sendFeedbackEmail(item: FeedbackItem, siteOrigin: string): Promise<boolean> {
  const label = FEEDBACK_LABEL[item.category];
  const rows: [string, string][] = [
    ['From', `${item.user_name} <${item.user_email}>`],
    ['Type', label],
    ...(item.rating ? [['Rating', `${item.rating} out of 5`] as [string, string]] : []),
    ...(item.course_title ? [['Course', item.course_title] as [string, string]] : []),
    ...(item.lesson_title ? [['Lesson', item.lesson_title] as [string, string]] : []),
    ...(item.page ? [['Page', `${siteOrigin.replace(/\/$/, '')}${item.page}`] as [string, string]] : []),
    ['Free pass', item.has_free_pass ? 'Yes' : 'No'],
  ];
  const adminUrl = `${siteOrigin.replace(/\/$/, '')}/admin/feedback`;
  const text = [`New feedback: ${label}`, '', item.message, '', ...rows.map(([k, v]) => `${k}: ${v}`), '', `All feedback: ${adminUrl}`].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111827;max-width:620px">
<h2 style="margin:0 0 12px">New feedback: ${escapeHtml(label)}</h2>
<p style="margin:0 0 16px;white-space:pre-wrap;padding:12px;background:#f3f4f6;border-radius:8px">${escapeHtml(item.message)}</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, v]) =>
        `<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #e5e7eb;width:30%;color:#374151">${escapeHtml(k)}</th><td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(v)}</td></tr>`
    )
    .join('')}</table>
<p style="margin:20px 0"><a href="${escapeHtml(adminUrl)}" style="background:#2952cc;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Open all feedback</a></p>
<p style="color:#4b5563">Reply to this email to answer the person directly.</p>
</div>`;
  return sendTeamEmail({
    fromName: 'ReactJav feedback',
    to: process.env.FEEDBACK_EMAIL_TO || process.env.PAYMENTS_EMAIL_TO || DEFAULT_TEAM_ADDRESS,
    replyTo: { name: item.user_name, address: item.user_email },
    subject: `Feedback (${label}): ${item.message.slice(0, 60)}`,
    text,
    html,
  });
}
