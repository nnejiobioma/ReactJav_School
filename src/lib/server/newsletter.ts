import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { toCsv } from '@/lib/registrarStats';

/**
 * Newsletter sign-ups, sent to Sender (sender.net). Set these on the server
 * (Vercel > Settings > Environment Variables), never in the code:
 *   SENDER_API_TOKEN   an API access token from Sender (Settings > API access tokens)
 *   SENDER_GROUP_ID    optional: the id of the Sender group new subscribers join
 *
 * If Sender is not set up yet, or does not answer, the sign-up is kept in
 * site_data ("newsletterSignups") so nobody is lost. Admins can download that
 * list and import it into Sender.
 */
const KEY = 'newsletterSignups';
const KEEP = 20000;
/** Sign-ups per hour across the whole site before new ones are refused (stops floods) */
const SITE_PER_HOUR = 300;

export const NEWSLETTER_SOURCES = ['blog'] as const;
export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number];

export interface NewsletterSignup {
  email: string;
  name?: string;
  source: NewsletterSource;
  created_at: string;
}

export const isSenderConfigured = () => !!process.env.SENDER_API_TOKEN;

/** A plain check that the address looks like an email; the mail service checks it properly. */
export function cleanEmail(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const email = v.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@"<>()[\],;:]+@[^\s@"<>()[\],;:]+\.[a-z]{2,}$/i.test(email)) return null;
  return email;
}

export const cleanName = (v: unknown) =>
  typeof v === 'string' ? v.replace(/[\r\n<>]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) : '';

export type SenderResult = 'added' | 'already' | 'failed';

/** Adds one subscriber to Sender. Never throws. */
export async function addToSender(s: NewsletterSignup): Promise<SenderResult> {
  const token = process.env.SENDER_API_TOKEN;
  if (!token) return 'failed';
  const group = process.env.SENDER_GROUP_ID?.trim();
  try {
    const res = await fetch('https://api.sender.net/v2/subscribers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email: s.email,
        ...(s.name ? { firstname: s.name } : {}),
        ...(group ? { groups: [group] } : {}),
        // Starts any welcome email set up in Sender
        trigger_automation: true,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return 'added';
    const text = await res.text().catch(() => '');
    // Sender's documentation does not say how it answers for an existing subscriber
    if (res.status === 409 || (res.status === 422 && /already|exist|taken/i.test(text))) return 'already';
    console.error('[Newsletter] Sender refused the sign-up:', res.status, text.slice(0, 200));
    return 'failed';
  } catch (err) {
    console.error('[Newsletter] Sender did not answer:', err instanceof Error ? err.message : err);
    return 'failed';
  }
}

export async function readBackupSignups(supabase: SupabaseClient | null): Promise<NewsletterSignup[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase.from('site_data').select('data').eq('key', KEY).maybeSingle();
    if (!error && Array.isArray(data?.data)) return data.data as NewsletterSignup[];
  } catch {}
  return [];
}

/**
 * Keeps a sign-up that could not reach Sender. Returns true when it is saved
 * (or was already on the list), or a message when sign-ups are coming in too fast.
 */
export async function saveBackupSignup(supabase: SupabaseClient | null, s: NewsletterSignup, now = Date.now()): Promise<true | string | false> {
  if (!supabase) return false;
  const list = await readBackupSignups(supabase);
  if (list.some((x) => x.email === s.email)) return true;
  if (list.filter((x) => now - Date.parse(x.created_at) < 3600e3).length >= SITE_PER_HOUR) {
    return 'We are receiving many sign-ups right now. Please try again later today.';
  }
  try {
    const { error } = await supabase
      .from('site_data')
      .upsert({ key: KEY, data: [...list, s].slice(-KEEP), updated_at: new Date(now).toISOString() });
    if (error) console.error('[Newsletter] backup save failed:', error.message);
    return !error;
  } catch {
    return false;
  }
}

/** The backup list as a spreadsheet that Sender can import (email, first name). */
export function backupSignupsCsv(list: NewsletterSignup[]): string {
  return toCsv([['email', 'firstname', 'source', 'signed_up'], ...list.map((s) => [s.email, s.name || '', s.source, s.created_at])]);
}
