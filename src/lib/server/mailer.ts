import 'server-only';
import nodemailer from 'nodemailer';

/**
 * Sends emails through the ReactJav Gmail account. Set these on the server
 * (Vercel > Settings > Environment Variables), never in the code:
 *   GMAIL_APP_PASSWORD  an App password for the sending Gmail account (required to email)
 *   GMAIL_USER          the sending Gmail address (default reactjav@gmail.com)
 * Team notifications go to, and replies come back to, DEFAULT_TEAM_ADDRESS
 * (the main public address) unless a *_EMAIL_TO variable overrides it.
 */
export const DEFAULT_TEAM_ADDRESS = 'info@reactjav.com';

/** The Gmail account that logs in and sends. Stays on Gmail because the App password belongs to it. */
export const DEFAULT_SENDER_ADDRESS = 'reactjav@gmail.com';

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
  /**
   * Files fetched from a URL and attached. If one can't be fetched, the email is
   * sent again without attachments, so the message itself still arrives.
   */
  attachments?: { filename: string; href: string; contentType?: string }[];
}

/** Sends one email. Returns false if email is not set up or sending fails; never throws. */
export async function sendTeamEmail(email: TeamEmail): Promise<boolean> {
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return false;
  const user = process.env.GMAIL_USER || DEFAULT_SENDER_ADDRESS;
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass: pass.replace(/\s+/g, '') } });
    const message = {
      from: { name: email.fromName, address: user },
      to: email.to,
      ...(email.replyTo
        ? { replyTo: { name: oneLine(email.replyTo.name).slice(0, 100), address: email.replyTo.address } }
        : {}),
      subject: oneLine(email.subject).slice(0, 200),
      text: email.text,
      html: email.html,
    };
    if (email.attachments?.length) {
      try {
        await transport.sendMail({ ...message, attachments: email.attachments });
        return true;
      } catch (err) {
        console.warn(`Email "${email.fromName}" with attachments failed, sending without:`, err instanceof Error ? err.message : err);
      }
    }
    await transport.sendMail(message);
    return true;
  } catch (err) {
    console.error(`Email "${email.fromName}" failed:`, err instanceof Error ? err.message : err);
    return false;
  }
}
