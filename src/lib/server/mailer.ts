import 'server-only';
import nodemailer from 'nodemailer';

/**
 * Sends emails to the ReactJav team through Gmail. Set these on the server
 * (Vercel > Settings > Environment Variables), never in the code:
 *   GMAIL_APP_PASSWORD  an App password for the sending Gmail account (required to email)
 *   GMAIL_USER          the sending Gmail address (default reactjav@gmail.com)
 */
export const DEFAULT_TEAM_ADDRESS = 'reactjav@gmail.com';

export const isEmailConfigured = () => !!process.env.GMAIL_APP_PASSWORD;

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

export const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

export interface TeamEmail {
  /** Name shown as the sender, e.g. "ReactJav payments". */
  fromName: string;
  to: string;
  /** Replying to the email goes to this person. */
  replyTo?: { name: string; address: string };
  subject: string;
  text: string;
  html: string;
}

/** Sends one email. Returns false if email is not set up or sending fails; never throws. */
export async function sendTeamEmail(email: TeamEmail): Promise<boolean> {
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return false;
  const user = process.env.GMAIL_USER || DEFAULT_TEAM_ADDRESS;
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass: pass.replace(/\s+/g, '') } });
    await transport.sendMail({
      from: { name: email.fromName, address: user },
      to: email.to,
      ...(email.replyTo
        ? { replyTo: { name: oneLine(email.replyTo.name).slice(0, 100), address: email.replyTo.address } }
        : {}),
      subject: oneLine(email.subject).slice(0, 200),
      text: email.text,
      html: email.html,
    });
    return true;
  } catch (err) {
    console.error(`Email "${email.fromName}" failed:`, err instanceof Error ? err.message : err);
    return false;
  }
}
