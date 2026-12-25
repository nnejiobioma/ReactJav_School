/**
 * Site statistics: Vercel Web Analytics (always on, no cookies) and Google
 * Analytics 4 (only after the visitor clicks "Accept Cookies").
 *
 * Mark a link or button with data-track="event_name" (and optionally
 * data-track-label / data-track-place) and SiteAnalytics reports every click
 * on it. Code that knows an action finished (a newsletter sign-up, a job
 * application) calls trackEvent() directly.
 *
 * Never send names, emails or other personal details in an event.
 */
import { track } from '@vercel/analytics';
import { COOKIE_KEYS, getCookie } from '@/lib/cookies';

type GtagFn = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

/** The GA4 measurement ID (G-XXXXXXX) from Vercel, or null when not set or malformed. */
export const GA_MEASUREMENT_ID: string | null = (() => {
  const id = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '').trim();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
})();

/** True only when the visitor chose "Accept Cookies" (not "Essential Only"). */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  const cookie = getCookie(COOKIE_KEYS.CONSENT);
  if (cookie) return cookie === 'accepted';
  try {
    return localStorage.getItem(COOKIE_KEYS.CONSENT) === 'accepted';
  } catch {
    return false;
  }
}

/** Event names and values: short, lower-case, letters, numbers, - and _ only. */
function clean(value: string | null | undefined, max: number): string | undefined {
  if (!value) return undefined;
  const v = value.toLowerCase().trim().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, max);
  return v || undefined;
}

export interface TrackDetails {
  /** What was clicked, e.g. a course slug or career path slug. */
  label?: string | null;
  /** Where on the site, e.g. course_card or home_banner. */
  place?: string | null;
}

/** Reports one event to Vercel Analytics and, with consent, Google Analytics. */
export function trackEvent(name: string, details: TrackDetails = {}): void {
  if (typeof window === 'undefined') return;
  const event = clean(name, 40);
  if (!event) return;
  const props: Record<string, string> = {};
  const label = clean(details.label, 80);
  const place = clean(details.place, 40);
  if (label) props.label = label;
  if (place) props.place = place;
  try {
    track(event, props);
  } catch {
    // Statistics must never break the page.
  }
  if (GA_MEASUREMENT_ID && typeof window.gtag === 'function' && hasAnalyticsConsent()) {
    try {
      window.gtag('event', event, props);
    } catch {
      // ignore
    }
  }
}
