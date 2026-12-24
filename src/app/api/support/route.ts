import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServiceClient } from '@/lib/server/requestAuth';
import { cleanSupportMessages } from '@/lib/supportChat';
import { loadSupportFacts } from '@/lib/server/supportKnowledge';
import {
  BUSY_MESSAGE,
  UNAVAILABLE_MESSAGE,
  allowVisitor,
  askSupportAssistant,
  dailyLimit,
  isSupportConfigured,
  takeDailySlot,
} from '@/lib/server/supportAssistant';

/**
 * The help assistant (no sign-in needed).
 *
 * GET:  { enabled } so the chat button only shows once the assistant is set up.
 * POST: { messages: [{ role: 'user' | 'assistant', content }] }, ending with the new question.
 *       Responses: { answer } | { error }
 */
export const maxDuration = 60;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export function GET() {
  return NextResponse.json({ enabled: isSupportConfigured() }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  if (!isSupportConfigured()) return fail(UNAVAILABLE_MESSAGE, 503);

  // Only this site's own pages may use the assistant
  const origin = req.headers.get('origin');
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === req.nextUrl.host;
    } catch {
      sameSite = false;
    }
    if (!sameSite) return fail('Not allowed.', 403);
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail('Your message could not be read. Please try again.', 400);
  }
  const messages = cleanSupportMessages(body?.messages);
  if (!messages) return fail('Please type a question.', 400);

  const visitor = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (!allowVisitor(visitor)) {
    return fail('You have sent a lot of questions in a short time. Please wait a few minutes, or use the Contact page.', 429);
  }
  if (!(await takeDailySlot(getSupabaseServiceClient(), dailyLimit()))) {
    return fail('The assistant has answered many questions today. Please use the Contact page or WhatsApp, and the team will help you.', 429);
  }

  let facts: string;
  try {
    facts = await loadSupportFacts();
  } catch (err) {
    console.error('[Support] could not load the site facts:', err instanceof Error ? err.message : err);
    return fail(BUSY_MESSAGE, 503);
  }

  const reply = await askSupportAssistant(facts, messages);
  if (!reply.ok) return fail(reply.error, reply.status);
  return NextResponse.json({ answer: reply.answer }, { headers: { 'Cache-Control': 'no-store' } });
}
