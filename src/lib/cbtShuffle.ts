import type { CBTQuestion } from '@/types';

/**
 * The order a learner saw one attempt of a test in: the questions, and for
 * each question the order of its answer choices (as indexes into q.options).
 * Answers are always stored by the original option index, so grading on the
 * server does not change when the choices are shuffled.
 */
export interface CBTOrder {
  question_order: string[];
  option_orders: Record<string, number[]>;
}

function randomInt(max: number): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % max;
  }
  return Math.floor(Math.random() * max);
}

/** Fisher–Yates shuffle; returns a new array. */
export function shuffled<T>(items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function sameOrder(a: readonly string[], b: readonly string[] | undefined): boolean {
  return !!b && a.length === b.length && a.every((id, i) => id === b[i]);
}

/**
 * A new random order for an attempt. When the previous attempt's order is
 * given, the question order is guaranteed to differ from it (if the test has
 * more than one question).
 */
export function createCBTOrder(questions: readonly CBTQuestion[], previous?: CBTOrder | null): CBTOrder {
  const ids = questions.map((q) => q.id);
  let order = shuffled(ids);
  for (let tries = 0; ids.length > 1 && sameOrder(order, previous?.question_order) && tries < 20; tries++) {
    order = shuffled(ids);
  }
  if (ids.length > 1 && sameOrder(order, previous?.question_order)) {
    order = [...order.slice(1), order[0]];
  }
  const option_orders: Record<string, number[]> = {};
  for (const q of questions) option_orders[q.id] = shuffled(q.options.map((_, i) => i));
  return { question_order: order, option_orders };
}

export interface OrderedQuestion {
  question: CBTQuestion;
  /** The choices in the order shown; `index` is the original option index. */
  options: { text: string; index: number }[];
}

/**
 * The questions in the given order. Questions or choices the order does not
 * cover (for example after the test was edited) keep their original order.
 */
export function applyCBTOrder(questions: readonly CBTQuestion[], order?: Partial<CBTOrder> | null): OrderedQuestion[] {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const seen = new Set<string>();
  const list: CBTQuestion[] = [];
  for (const id of order?.question_order || []) {
    const q = byId.get(id);
    if (q && !seen.has(id)) {
      list.push(q);
      seen.add(id);
    }
  }
  for (const q of questions) if (!seen.has(q.id)) list.push(q);

  return list.map((q) => {
    const saved = order?.option_orders?.[q.id];
    const valid =
      Array.isArray(saved) &&
      saved.length === q.options.length &&
      new Set(saved).size === saved.length &&
      saved.every((i) => Number.isInteger(i) && i >= 0 && i < q.options.length);
    const indexes = valid ? saved : q.options.map((_, i) => i);
    return { question: q, options: indexes.map((i) => ({ text: q.options[i], index: i })) };
  });
}

const LAST_ORDER_KEY = 'reactjav_cbt_last_order';

/** The order of this learner's last attempt at this test, in this browser. */
export function readLastCBTOrder(userId: string, examId: string): CBTOrder | null {
  if (typeof window === 'undefined') return null;
  try {
    const all = JSON.parse(localStorage.getItem(LAST_ORDER_KEY) || '{}');
    return all?.[`${userId}:${examId}`] || null;
  } catch {
    return null;
  }
}

export function saveLastCBTOrder(userId: string, examId: string, order: CBTOrder): void {
  if (typeof window === 'undefined') return;
  try {
    const all = JSON.parse(localStorage.getItem(LAST_ORDER_KEY) || '{}') || {};
    all[`${userId}:${examId}`] = order;
    localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: the next attempt is still shuffled, just not checked against this one
  }
}
