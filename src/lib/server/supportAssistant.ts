import 'server-only';
import Anthropic from '@anthropic-ai/sdk';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { SupportMessage } from '@/lib/supportChat';
import { SUPPORT_RULES } from '@/lib/server/supportKnowledge';

/**
 * The help assistant's call to Claude, and the limits that keep its cost
 * predictable. It is switched on by setting ANTHROPIC_API_KEY in Vercel.
 *
 * Optional settings (Vercel environment variables):
 *   SUPPORT_AI_MODEL     the Claude model (default claude-opus-5-5)
 *   SUPPORT_DAILY_LIMIT  most questions answered per day across the site (default 200)
 *
 * Conversations are not stored; only a daily question count is kept.
 */

export const DEFAULT_SUPPORT_MODEL = 'claude-opus-5-5';
const DEFAULT_DAILY_LIMIT = 200;
/** Per visitor (by network address, per server): questions in a 10-minute window */
export const PER_VISITOR_LIMIT = 20;
const PER_VISITOR_WINDOW_MS = 10 * 60 * 1000;
const USAGE_KEY = 'supportUsage';

/** Models that accept the server-side refusal fallback */
const FALLBACK_MODELS = new Set(['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-opus-5', 'claude-fable-5-2', 'claude-fable-5-1']);

export const isSupportConfigured = () => !!process.env.ANTHROPIC_API_KEY;
export const supportModel = () => process.env.SUPPORT_AI_MODEL?.trim() || DEFAULT_SUPPORT_MODEL;

export function dailyLimit(): number {
  const n = Number(process.env.SUPPORT_DAILY_LIMIT);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : DEFAULT_DAILY_LIMIT;
}

// ---- Per-visitor limit (kept in memory: a best-effort brake against one visitor sending many questions)
const visitorHits = new Map<string, number[]>();

export function allowVisitor(key: string, now = Date.now()): boolean {
  const recent = (visitorHits.get(key) || []).filter((t) => now - t < PER_VISITOR_WINDOW_MS);
  if (recent.length >= PER_VISITOR_LIMIT) {
    visitorHits.set(key, recent);
    return false;
  }
  recent.push(now);
  visitorHits.set(key, recent);
  if (visitorHits.size > 5000) {
    for (const [k, times] of visitorHits) if (!times.some((t) => now - t < PER_VISITOR_WINDOW_MS)) visitorHits.delete(k);
  }
  return true;
}

// ---- Site-wide daily limit (kept in site_data so every server counts together)
let memoryUsage = { day: '', count: 0 };

/** Counts one question for today; false when today's limit has been reached. */
export async function takeDailySlot(supabase: SupabaseClient | null, limit: number, now = new Date()): Promise<boolean> {
  const day = now.toISOString().slice(0, 10);
  let usage = memoryUsage.day === day ? { ...memoryUsage } : { day, count: 0 };
  if (supabase) {
    try {
      const { data } = await supabase.from('site_data').select('data').eq('key', USAGE_KEY).maybeSingle();
      const stored = data?.data as { day?: string; count?: number } | undefined;
      if (stored?.day === day && Number.isFinite(stored.count)) usage = { day, count: Math.max(usage.count, Number(stored.count)) };
    } catch {
      // Fall back to this server's own count
    }
  }
  if (usage.count >= limit) return false;
  usage.count += 1;
  memoryUsage = usage;
  if (supabase) {
    try {
      await supabase.from('site_data').upsert({ key: USAGE_KEY, data: usage, updated_at: now.toISOString() });
    } catch {
      // The in-memory count still applies
    }
  }
  return true;
}

export type SupportReply = { ok: true; answer: string } | { ok: false; status: number; error: string };

export const BUSY_MESSAGE = 'The assistant is busy right now. Please try again in a minute, or use the Contact page.';
export const UNAVAILABLE_MESSAGE = 'The assistant is not available right now. Please use the Contact page or WhatsApp, and the team will help you.';
const REFUSAL_ANSWER =
  "Sorry, I can't help with that here. For questions about ReactJav, the [Contact page](/contact) or [WhatsApp](/whatsapp) will reach the team.";

let client: Anthropic | null = null;
function getClient(): Anthropic {
  // The key is passed explicitly so the assistant never falls back to other saved credentials
  if (!client) client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 45_000 });
  return client;
}

export async function askSupportAssistant(facts: string, messages: SupportMessage[]): Promise<SupportReply> {
  const model = supportModel();
  const params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming = {
    model,
    max_tokens: 2000,
    output_config: { effort: 'low' },
    system: [
      { type: 'text', text: SUPPORT_RULES },
      // The facts change only when the site's courses or offers change, so they are cached
      { type: 'text', text: facts, cache_control: { type: 'ephemeral' } },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  };
  if (FALLBACK_MODELS.has(model)) {
    params.betas = ['server-side-fallback-2026-07-01'];
    params.fallbacks = 'default';
  }

  try {
    const res = await getClient().beta.messages.create(params);
    const u = res.usage;
    console.log(
      `[Support] ${res.model} stop=${res.stop_reason} in=${u.input_tokens} cache_read=${u.cache_read_input_tokens ?? 0} cache_write=${u.cache_creation_input_tokens ?? 0} out=${u.output_tokens}`
    );
    if (res.stop_reason === 'refusal') return { ok: true, answer: REFUSAL_ANSWER };
    const answer = res.content
      .map((b) => (b.type === 'text' ? b.text : ''))
      .join('')
      .trim();
    if (!answer) return { ok: false, status: 502, error: UNAVAILABLE_MESSAGE };
    return { ok: true, answer };
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return { ok: false, status: 503, error: BUSY_MESSAGE };
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error('[Support] The Claude API key was refused; check ANTHROPIC_API_KEY in Vercel.');
    } else if (error instanceof Anthropic.APIError) {
      console.error(`[Support] Claude API error ${error.status}: ${error.message}`);
    } else {
      console.error('[Support] Claude request failed:', error instanceof Error ? error.message : error);
    }
    return { ok: false, status: 503, error: UNAVAILABLE_MESSAGE };
  }
}
