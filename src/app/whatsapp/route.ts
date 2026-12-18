/**
 * Opens a WhatsApp chat with ReactJav.
 *
 * The phone number lives only here, on the server, so it never appears in
 * the pages a visitor downloads. Buttons link to /whatsapp?topic=...&track=...
 * and this handler sends the browser on to WhatsApp with a message ready.
 */
const WHATSAPP_NUMBER = '358465695068';

function buildMessage(topic: string | null, track: string | null): string {
  if (topic === 'tutoring') {
    return track
      ? `Hello ReactJav 👋 I'm interested in 1-on-1 tutoring (${track}). Could you tell me more about lesson times and how to enrol?`
      : `Hello ReactJav 👋 I'd like to know more about 1-on-1 tutoring. Which track would suit our learner, and when are lessons available?`;
  }
  return 'Hello ReactJav 👋 I have a question.';
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const topic = searchParams.get('topic');
  const rawTrack = searchParams.get('track');
  const track = rawTrack ? rawTrack.replace(/[\r\n]+/g, ' ').trim().slice(0, 100) : null;
  const message = buildMessage(topic, track || null);
  return Response.redirect(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, 302);
}
