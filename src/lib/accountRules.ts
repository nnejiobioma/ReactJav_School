/**
 * Rules for new accounts, shared by the sign-in page and the server:
 * what counts as a usable email address and a strong enough password.
 *
 * No list can prove that an address is real: that is what the confirmation
 * email is for. These checks only catch the obvious cases early (typing
 * mistakes in well-known domains and throwaway inboxes).
 */

export const MIN_PASSWORD_LENGTH = 8;

export interface PasswordRule {
  id: 'length' | 'lower' | 'upper' | 'number';
  label: string;
  test: (password: string) => boolean;
}

/** Keep in step with Authentication → Settings → Password policy in the Firebase Console. */
export const PASSWORD_RULES: PasswordRule[] = [
  { id: 'length', label: `At least ${MIN_PASSWORD_LENGTH} characters`, test: (p) => p.length >= MIN_PASSWORD_LENGTH },
  { id: 'lower', label: 'A small letter (a–z)', test: (p) => /[a-z]/.test(p) },
  { id: 'upper', label: 'A capital letter (A–Z)', test: (p) => /[A-Z]/.test(p) },
  { id: 'number', label: 'A number (0–9)', test: (p) => /[0-9]/.test(p) },
];

export const PASSWORD_RULES_TEXT = `At least ${MIN_PASSWORD_LENGTH} characters, with a small letter, a capital letter and a number.`;

/** A plain message for the first rule the password breaks, or null when it meets them all. */
export function passwordProblem(password: string): string | null {
  const missing = PASSWORD_RULES.filter((r) => !r.test(password || ''));
  if (missing.length === 0) return null;
  return `Please choose a stronger password. Use ${PASSWORD_RULES_TEXT.charAt(0).toLowerCase()}${PASSWORD_RULES_TEXT.slice(1)}`;
}

/**
 * Throwaway ("temporary" or "10-minute") inbox services. A subdomain of one
 * of these (e.g. x.mailinator.com) counts too.
 */
const DISPOSABLE_DOMAINS = new Set([
  '0-mail.com', '10mail.org', '10minutemail.co.uk', '10minutemail.com', '10minutemail.net', '10minutemail.org',
  '20minutemail.com', '33mail.com', 'anonaddy.me', 'armyspy.com', 'burnermail.io', 'byom.de',
  'cuvox.de', 'dayrep.com', 'discard.email', 'discardmail.com', 'discardmail.de', 'disposableemailaddresses.com',
  'dispostable.com', 'dropmail.me', 'einrot.com', 'emailondeck.com', 'emailtemporanea.com', 'emailtemporanea.net',
  'fakeinbox.com', 'fakemail.net', 'fakemailgenerator.com', 'fleckens.hu', 'getairmail.com', 'getnada.com',
  'gishpuppy.com', 'grr.la', 'guerrillamail.biz', 'guerrillamail.com', 'guerrillamail.de', 'guerrillamail.info',
  'guerrillamail.net', 'guerrillamail.org', 'guerrillamailblock.com', 'gustr.com', 'harakirimail.com', 'hmamail.com',
  'inboxbear.com', 'inboxkitten.com', 'incognitomail.org', 'jetable.org', 'jourrapide.com', 'kasmail.com',
  'mail-temp.com', 'mail.tm', 'mailcatch.com', 'maildrop.cc', 'mailexpire.com', 'mailinator.com',
  'mailinator.net', 'mailinator.org', 'mailinator2.com', 'mailnesia.com', 'mailnull.com', 'mailpoof.com',
  'mailsac.com', 'mailtemp.net', 'meltmail.com', 'mintemail.com', 'mohmal.com', 'moakt.com',
  'mt2015.com', 'mytemp.email', 'mytrashmail.com', 'nada.email', 'no-spam.ws', 'nowmymail.com',
  'one-time.email', 'onewaymail.com', 'pokemail.net', 'rhyta.com', 'sharklasers.com', 'sling.me',
  'spam4.me', 'spambog.com', 'spambox.us', 'spamgourmet.com', 'spamex.com', 'spamfree24.org',
  'spamgourmet.net', 'spamherelots.com', 'superrito.com', 'teleworm.us', 'temp-mail.io', 'temp-mail.org',
  'tempail.com', 'tempinbox.com', 'tempmail.com', 'tempmail.dev', 'tempmail.net', 'tempmail.plus',
  'tempmailaddress.com', 'tempmailo.com', 'tempr.email', 'temporary-mail.net', 'temporarymail.com', 'throwawaymail.com',
  'tmail.ws', 'tmailor.com', 'tmpmail.net', 'tmpmail.org', 'trash-mail.com', 'trashmail.com',
  'trashmail.de', 'trashmail.io', 'trashmail.me', 'trashmail.net', 'trbvm.com', 'wegwerfmail.de',
  'wegwerfmail.net', 'yopmail.com', 'yopmail.fr', 'yopmail.net', 'zetmail.com',
]);

/** Common misspellings of big email providers, and what the person most likely meant. */
const DOMAIN_TYPOS: Record<string, string> = {
  'gamil.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com',
  'gmaill.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com', 'gmail.cmo': 'gmail.com', 'gmail.comm': 'gmail.com', 'gnail.com': 'gmail.com',
  'gmsil.com': 'gmail.com', 'gmaul.com': 'gmail.com', 'gmeil.com': 'gmail.com',
  'yaho.com': 'yahoo.com', 'yahooo.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yhoo.com': 'yahoo.com',
  'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'outlook.con': 'outlook.com', 'outloo.com': 'outlook.com',
  'iclod.com': 'icloud.com', 'icloud.co': 'icloud.com', 'icoud.com': 'icloud.com',
};

function domainOf(email: string): string {
  const clean = (email || '').trim().toLowerCase();
  const at = clean.lastIndexOf('@');
  return at >= 0 ? clean.slice(at + 1) : '';
}

/** True when the address belongs to a throwaway inbox service. */
export function isDisposableEmail(email: string): boolean {
  const parts = domainOf(email).split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(parts.slice(i).join('.'))) return true;
  }
  return false;
}

/**
 * A plain message for an email address we should not accept for a new
 * account, or null when it looks fine. Only a confirmation email can prove
 * the address is real.
 */
export function emailProblem(email: string): string | null {
  const clean = (email || '').trim().toLowerCase();
  // name@domain.tld: no spaces, one @, a dot in the domain, a letter-only ending of 2+ letters
  if (!/^[^\s@]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/.test(clean) || clean.includes('..')) {
    return 'Please enter a valid email address, like name@example.com.';
  }
  const domain = domainOf(clean);
  const meant = DOMAIN_TYPOS[domain];
  if (meant) {
    return `Please check your email address. Did you mean ${clean.slice(0, clean.lastIndexOf('@'))}@${meant}?`;
  }
  if (isDisposableEmail(clean)) {
    return 'Please use a permanent email address. Temporary or throwaway inboxes cannot be used, because we send your course access and certificates by email.';
  }
  return null;
}
