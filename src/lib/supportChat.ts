/**
 * Shared by the help assistant's chat window and its server route: the shape
 * of a chat message, the limits on what a visitor can send, and the small
 * parser that turns an answer into text, bold text and safe links.
 */

export type SupportRole = 'user' | 'assistant';

export interface SupportMessage {
  role: SupportRole;
  content: string;
}

/** Longest single question a visitor can send */
export const SUPPORT_MAX_MESSAGE_CHARS = 1000;
/** Earlier messages sent along with a new question, so the assistant keeps the thread */
export const SUPPORT_MAX_HISTORY = 12;
/** Longest earlier answer kept in that history */
export const SUPPORT_MAX_ANSWER_CHARS = 4000;

/**
 * Keeps only well-formed messages, trims them, keeps the most recent
 * SUPPORT_MAX_HISTORY, and makes sure the list starts with the visitor and
 * ends with a new visitor question. Returns null when there is nothing to answer.
 */
export function cleanSupportMessages(input: unknown): SupportMessage[] | null {
  if (!Array.isArray(input)) return null;
  const cleaned: SupportMessage[] = [];
  for (const m of input) {
    if (!m || typeof m !== 'object') continue;
    const role = (m as any).role;
    const raw = (m as any).content;
    if ((role !== 'user' && role !== 'assistant') || typeof raw !== 'string') continue;
    const limit = role === 'user' ? SUPPORT_MAX_MESSAGE_CHARS : SUPPORT_MAX_ANSWER_CHARS;
    const content = raw.replace(/\u0000/g, '').trim().slice(0, limit);
    if (content) cleaned.push({ role, content });
  }
  let recent = cleaned.slice(-SUPPORT_MAX_HISTORY);
  while (recent.length && recent[0].role !== 'user') recent = recent.slice(1);
  if (!recent.length || recent[recent.length - 1].role !== 'user') return null;
  return recent;
}

export type AnswerPart =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'link'; text: string; href: string; external: boolean };

/**
 * Only links to this site's own pages, WhatsApp via /whatsapp, or plain email
 * addresses become links; anything else stays as text.
 */
export function safeSupportHref(href: string): { href: string; external: boolean } | null {
  const h = href.trim();
  if (/^\/(?!\/)[\w\-./?=&%#]*$/.test(h)) return { href: h, external: false };
  const site = h.match(/^https?:\/\/(?:www\.)?reactjav\.com(\/[\w\-./?=&%#]*)?$/i);
  if (site) return { href: site[1] || '/', external: false };
  if (/^mailto:[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(h)) return { href: h, external: true };
  return null;
}

/** Splits one line of an answer into text, **bold** and [link](href) parts. */
export function parseAnswerLine(line: string): AnswerPart[] {
  const parts: AnswerPart[] = [];
  const re = /\[([^\]\n]{1,120})\]\(([^)\s]{1,300})\)|\*\*([^*\n]{1,200})\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const pushText = (text: string) => {
    if (!text) return;
    const prev = parts[parts.length - 1];
    if (prev && prev.kind === 'text') prev.text += text;
    else parts.push({ kind: 'text', text });
  };
  while ((m = re.exec(line))) {
    pushText(line.slice(last, m.index));
    if (m[3] !== undefined) {
      parts.push({ kind: 'bold', text: m[3] });
    } else {
      const safe = safeSupportHref(m[2]);
      if (safe) parts.push({ kind: 'link', text: m[1], href: safe.href, external: safe.external });
      else pushText(m[1]);
    }
    last = m.index + m[0].length;
  }
  pushText(line.slice(last));
  return parts;
}
