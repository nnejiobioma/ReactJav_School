/**
 * The free 1-month pass offer. An admin turns it on or off and sets the last day
 * to claim and how many passes there are (Registrar desk). A signed-in student
 * with a confirmed email claims it once; it opens every course for one month,
 * like a paid Monthly pass, but not 1-on-1 tutoring.
 */
export interface FreePassOffer {
  enabled: boolean;
  /** Last moment to claim (ISO date-time). Each pass then runs 1 month from its claim. */
  claim_until: string;
  /** How many passes can be claimed in total; 0 means no limit */
  max_claims: number;
  /** Short line in the strip across the top of the site */
  strip_text: string;
  /** Banner heading on the home page and the free pass page */
  headline: string;
  /** Banner text under the heading */
  message: string;
}

export const DEFAULT_FREE_PASS_OFFER: FreePassOffer = {
  enabled: true,
  claim_until: '2027-01-31T23:59:59.000Z',
  max_claims: 100,
  strip_text: 'Free for one month: every course, quiz and certificate, with no payment needed.',
  headline: 'Every course, free for one month',
  message:
    'Claim your free pass to unlock every course, quiz, final test and certificate for one month. No payment details needed, and nothing to cancel.',
};

/** Earlier default wording: a saved offer still holding it gets the current default instead. */
const RETIRED_DEFAULTS = new Set([
  'Free 1-month pass: try every course free while we test the academy.',
  'Try every course free for 1 month',
  'Help us test ReactJav AI Academy. Claim a free 1-month pass to unlock every course, quiz, final test and certificate, then tell us what works and what needs fixing.',
]);

/** Months of access a free pass gives */
export const FREE_PASS_MONTHS = 1;
export const FREE_PASS_NAME = 'Free 1-month pass';
export const FREE_PASS_PATH = '/free-pass';

/** The saved offer with defaults for anything missing or malformed. */
export function withFreePassDefaults(saved: unknown): FreePassOffer {
  const s = saved && typeof saved === 'object' ? (saved as Record<string, unknown>) : {};
  const d = DEFAULT_FREE_PASS_OFFER;
  const text = (v: unknown, fallback: string, max: number) =>
    typeof v === 'string' && v.trim() && !RETIRED_DEFAULTS.has(v.trim()) ? v.trim().slice(0, max) : fallback;
  const until = typeof s.claim_until === 'string' && !Number.isNaN(Date.parse(s.claim_until)) ? s.claim_until : d.claim_until;
  const max = Number(s.max_claims);
  return {
    enabled: typeof s.enabled === 'boolean' ? s.enabled : d.enabled,
    claim_until: until,
    max_claims: Number.isFinite(max) && max >= 0 ? Math.min(Math.floor(max), 100000) : d.max_claims,
    strip_text: text(s.strip_text, d.strip_text, 200),
    headline: text(s.headline, d.headline, 120),
    message: text(s.message, d.message, 600),
  };
}

/** A request record that is a claimed free pass. */
export const isFreePassRequest = (r: { is_free_pass?: boolean } | null | undefined) => r?.is_free_pass === true;

export type FreePassClosedReason = 'off' | 'ended' | 'full';

/** Whether new passes can be claimed now, and if not, why. */
export function freePassClosedReason(offer: FreePassOffer, nowIso: string, claimed: number): FreePassClosedReason | null {
  if (!offer.enabled) return 'off';
  if (nowIso > offer.claim_until) return 'ended';
  if (offer.max_claims > 0 && claimed >= offer.max_claims) return 'full';
  return null;
}

/** Passes left, or null when there is no limit. */
export function freePassesLeft(offer: FreePassOffer, claimed: number): number | null {
  return offer.max_claims > 0 ? Math.max(0, offer.max_claims - claimed) : null;
}

/** Whole days until an end date, counting a part day as a day (0 once it has passed). */
export function daysLeft(endIso: string, nowMs: number = Date.now()): number {
  const ms = Date.parse(endIso) - nowMs;
  return ms > 0 ? Math.ceil(ms / 86_400_000) : 0;
}

export const formatOfferDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
