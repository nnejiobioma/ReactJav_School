'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import {
  SUPPORT_MAX_HISTORY,
  SUPPORT_MAX_MESSAGE_CHARS,
  parseAnswerLine,
  type SupportMessage,
} from '@/lib/supportChat';
import styles from './SupportAssistant.module.css';
import { trackEvent } from '@/lib/analytics';

/**
 * The "Need help?" button and chat window. It only appears once the assistant
 * is set up on the server (ANTHROPIC_API_KEY), and stays out of tests, live
 * rooms and staff pages. The conversation lives only in this browser tab.
 */

const STORAGE_KEY = 'reactjav_support_chat_v1';
const HIDDEN_PATHS = ['/admin', '/instructor', '/cbt', '/live'];

const WELCOME =
  "Hi! I'm the ReactJav help assistant. Ask me about courses, passes and prices, the free pass, paying, your account or 1-on-1 tutoring.";

const SUGGESTIONS = [
  'How much does a pass cost?',
  'How do I claim the free pass?',
  'Which course should I start with?',
  'How do I pay?',
];

type ChatItem = SupportMessage | { role: 'error'; content: string };

function Answer({ text }: { text: string }) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  return (
    <>
      {lines.map((line, i) => (
        <p key={i}>
          {parseAnswerLine(line).map((part, j) => {
            if (part.kind === 'bold') return <strong key={j}>{part.text}</strong>;
            if (part.kind === 'link') {
              return part.external ? (
                <a key={j} href={part.href}>
                  {part.text}
                </a>
              ) : (
                <Link key={j} href={part.href}>
                  {part.text}
                </Link>
              );
            }
            return <span key={j}>{part.text}</span>;
          })}
        </p>
      ))}
    </>
  );
}

export default function SupportAssistant() {
  const pathname = usePathname() || '/';
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<ChatItem[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const hidden = HIDDEN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    let cancelled = false;
    fetch('/api/support', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setEnabled(d?.enabled === true);
      })
      .catch(() => {});
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setItems(saved.filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string'));
    } catch {
      // Start a fresh conversation
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const keep = items.filter((m): m is SupportMessage => m.role !== 'error');
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(keep.slice(-30)));
    } catch {
      // Storage may be full or blocked; the chat still works
    }
  }, [items]);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [items, busy, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const ask = async (question: string) => {
    const text = question.trim().slice(0, SUPPORT_MAX_MESSAGE_CHARS);
    if (!text || busy) return;
    const conversation = items.filter((m): m is SupportMessage => m.role !== 'error');
    const next: SupportMessage[] = [...conversation, { role: 'user', content: text }];
    setItems(next);
    setDraft('');
    setBusy(true);
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-SUPPORT_MAX_HISTORY) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.answer === 'string') {
        setItems([...next, { role: 'assistant', content: data.answer }]);
      } else {
        setItems([...next, { role: 'error', content: data.error || 'Something went wrong. Please try again, or use the Contact page.' }]);
      }
    } catch {
      setItems([...next, { role: 'error', content: 'Could not reach the assistant. Check your connection and try again.' }]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  };

  const startOver = () => {
    setItems([]);
    setDraft('');
    inputRef.current?.focus();
  };

  if (!enabled || hidden) return null;

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        className={styles.launcher}
        onClick={() => {
          setOpen(true);
          trackEvent('help_assistant_open');
        }}
        aria-haspopup="dialog"
        data-support-launcher
      >
        <MessageCircle size={20} aria-hidden="true" />
        Need help?
      </button>
    );
  }

  const hasConversation = items.some((m) => m.role === 'user');

  return (
    <section className={styles.panel} role="dialog" aria-modal="false" aria-labelledby="support-title" data-support-panel>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h2 id="support-title" className={styles.title}>
            ReactJav help
          </h2>
          <p className={styles.subtitle}>AI assistant · answers can be wrong, so check important details</p>
        </div>
        {hasConversation && (
          <button type="button" className={styles.iconButton} onClick={startOver} title="Start a new conversation">
            <RotateCcw size={14} aria-hidden="true" />
            <span>New</span>
          </button>
        )}
        <button type="button" className={styles.iconButton} onClick={close} aria-label="Close help chat">
          <X size={16} aria-hidden="true" />
        </button>
      </header>

      <div ref={listRef} className={styles.messages} aria-live="polite" aria-relevant="additions" data-support-messages>
        <div className={`${styles.bubble} ${styles.fromAssistant}`}>
          <p>{WELCOME}</p>
        </div>
        {!hasConversation && (
          <div className={styles.chips} aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className={styles.chip} onClick={() => ask(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
        )}
        {items.map((m, i) => (
          <div
            key={i}
            className={`${styles.bubble} ${m.role === 'user' ? styles.fromUser : m.role === 'error' ? `${styles.fromAssistant} ${styles.errorBubble}` : styles.fromAssistant}`}
            data-role={m.role}
            role={m.role === 'error' ? 'alert' : undefined}
          >
            {m.role === 'user' ? <p>{m.content}</p> : <Answer text={m.content} />}
          </div>
        ))}
        {busy && (
          <div className={`${styles.bubble} ${styles.fromAssistant}`}>
            <span className={styles.typing} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.srOnly}>The assistant is writing an answer</span>
          </div>
        )}
      </div>

      <form
        className={styles.composer}
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <label htmlFor="support-input" className={styles.srOnly}>
          Your question
        </label>
        <textarea
          id="support-input"
          ref={inputRef}
          className={styles.input}
          rows={1}
          value={draft}
          maxLength={SUPPORT_MAX_MESSAGE_CHARS}
          placeholder="Type your question…"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              ask(draft);
            }
          }}
        />
        <button type="submit" className={styles.send} disabled={busy || !draft.trim()} aria-label="Send question">
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
      <p className={styles.footer}>
        Please don&apos;t share passwords or bank details. Need a person? Use the <Link href="/contact">Contact page</Link> or{' '}
        <a href="/whatsapp" data-track="whatsapp_click" data-track-place="help_assistant">WhatsApp</a>. Your questions are sent to our AI provider to answer them; see our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </section>
  );
}
