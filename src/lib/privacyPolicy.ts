import type { Profile } from '@/types';

/**
 * The date the current Privacy Policy took effect. Users who accepted before this
 * date are asked to accept again, so change it only for changes that affect everyone.
 */
export const PRIVACY_POLICY_DATE = '2026-12-18';
/**
 * The date shown on /privacy. It can be later than PRIVACY_POLICY_DATE for small
 * additions, such as the sponsorship form (19 December 2026) and the newsletter
 * (23 December 2026), whose users agree on the form, and Google Analytics
 * (25 December 2026), which runs only after a visitor accepts cookies.
 */
export const PRIVACY_POLICY_LAST_UPDATED = '25 December 2026';

/**
 * True when a signed-in user still needs to accept the current policy:
 * they never accepted, or they accepted a version older than PRIVACY_POLICY_DATE.
 * Accepting again stores a new privacy_accepted_at, so they are asked only once.
 */
export function needsPrivacyAcceptance(user: Pick<Profile, 'privacy_accepted' | 'privacy_accepted_at'> | null | undefined): boolean {
  if (!user) return false;
  if (user.privacy_accepted !== true) return true;
  const acceptedAt = user.privacy_accepted_at ? Date.parse(user.privacy_accepted_at) : NaN;
  if (Number.isNaN(acceptedAt)) return true;
  return acceptedAt < Date.parse(`${PRIVACY_POLICY_DATE}T00:00:00Z`);
}
