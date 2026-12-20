import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced: Production AI Web Apps with TypeScript. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_WEB_APPS_TS_COURSE: Course = {
  id: 'crs_ai_web_apps_ts_51',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced: Production AI Web Apps with TypeScript',
  slug: 'advanced-production-ai-web-apps-with-typescript',
  description: 'The advanced follow-up to Integrating AI into Your Website. Take an AI feature from demo to production in TypeScript: design the architecture, define typed contracts with zod and structured outputs, stream robustly, design for latency and failure, give the model tools with per-user authorisation, retrieve only what each user may see, handle errors, rate limits, refusals and fallbacks, control cost and speed, test with evals, defend against prompt injection and XSS, observe usage without leaking personal data, and ship model and prompt changes safely. For web developers anywhere. Ends with a production readiness review and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Advanced',
  outcome_hook: 'Ship AI features that stay fast, safe, affordable and correct with real users.',
  duration_weeks: 5,
  weekly_hours: '3 hrs/week',
  skills: [
    'TypeScript AI Architecture',
    'Structured Outputs with Zod',
    'Streaming Responses',
    'Tool Use with Authorisation',
    'Error Handling and Fallbacks',
    'Cost and Latency Control',
    'LLM Evals and Testing',
    'AI App Security and Observability',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 54.99,
  thumbnail_url: '/course-covers/advanced-production-ai-web-apps-with-typescript.svg',
  is_published: true,
  created_at: '2026-12-24T13:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_web_apps_ts_51',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_awt_00',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_awt_00_00',
          section_id: 'sec_awt_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Pick an AI feature to harden before Module 1.',
          content: `### Welcome to Advanced: Production AI Web Apps with TypeScript

In [Integrating AI into Your Website](/courses/integrating-ai-into-your-website) you built AI features: a secure backend route, a chat widget, search, smart forms. A demo that works for you is a good start. Production is different: thousands of users, slow networks, malicious input, rate limits, bills, model upgrades and 3 a.m. incidents.

This course teaches the engineering that turns an AI demo into a **dependable product**, using TypeScript and the official Anthropic SDK. The ideas apply to any framework and most AI providers.

It's for **web developers** comfortable with TypeScript, server routes, async code and basic testing, in any country.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

![A production AI request: browser sends input, the server authenticates and validates, calls the model with tools and context, validates and streams output, and logs usage safely.](/lesson-images/ai-webapp/request-flow.svg)

#### 1. What you'll be able to do by the end

- Design an AI feature's architecture and typed contracts.
- Stream responses robustly and design UX for slowness and failure.
- Give models tools that respect each user's permissions, and retrieve only allowed data.
- Handle errors, retries, rate limits, refusals and fallbacks; control cost and latency.
- Test with evals; defend against prompt injection, XSS and abuse.
- Observe usage without leaking personal data, and ship model and prompt changes safely.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. Comfortable with TypeScript, server routes, async code and testing |
| **Length** | About 14 hours: 5 weeks at about 3 hours a week |
| **Start date** | Rolling admissions: start whenever you like and go at your own pace |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including a capstone) and 6 module quizzes |
| **Final test** | 30 questions, 45 minutes, 70% to pass (at least 21 correct) |

#### How this course stays up to date

AI tools change every few weeks: new apps launch, features are renamed, prices move and some tools disappear. So this course is written in two layers:

- **Skills that last.** How to plan the work, give clear instructions, check the results, protect people's privacy and stay honest with the people you work for. These don't change when an app does, and they are what the quizzes and the final test are about.
- **Details that change.** Tool names, features, plan limits and rules. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When a tool or rule and a lesson disagree, the official page wins.**

The course never quotes prices for tools: they change too often. Follow the official link when you need one.

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**A running example.** You'll follow *Chen*, a made-up engineer at a travel startup in Taipei building an AI trip planner with bookings, and *Amaka*, a made-up freelancer in Enugu adding an AI support assistant to a client's online learning site.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | Production architecture; typed contracts | About 2 hours |
| **2. Streaming and UX** | Robust streaming; designing for latency and failure | About 2 hours |
| **3. Tools and data** | Tools with authorisation; permission-aware retrieval | About 2 hours |
| **4. Reliability and cost** | Errors, retries and fallbacks; cost and performance | About 2 hours |
| **5. Quality and security** | Evals and testing; security | About 2 hours |
| **6. Operating it** | Observability; shipping changes safely | About 2 hours |
| **7. Capstone and final test** | Production readiness review, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Modules 4 and 5 | 4 hours |
| **Week 4** | Module 6 and the capstone | 3 hours |
| **Week 5** | Revision and the final test | 1 to 2 hours |

#### Quizzes and the final test

**The starting quiz** is not graded. It shows you what you already know. Choose "I'm not sure" whenever you don't know an answer, rather than guessing.

**Module quizzes** come at the end of Modules 1 to 6. Each has **5 questions**, and you need **4 out of 5 (70%)** to pass. You'll see an explanation after each answer, and you can retake a quiz as often as you like.

**The final test** comes after Module 7: **30 questions in 45 minutes**, with a timer that submits automatically when time runs out. You can move between questions and flag any to come back to. You need **70%, which is at least 21 out of 30**, to pass. The test is about the lasting skills in the course, not about where a button is in one app.

#### What you need to do to pass

1. **Complete every lesson**, marking each reading lesson complete.
2. **Pass all six module quizzes** with at least 70%.
3. **Pass the final test** with at least 70%.

When every lesson is complete, your **certificate of completion** appears on your dashboard.

#### 5. What you'll need

- **Node.js** and a TypeScript web project (the examples use Next.js route handlers; any server works).
- **The Anthropic TypeScript SDK** and **zod**.
- **API access** for practice. Keep keys in server environment variables only.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**A note on code.** Examples are short and focused. SDK method names and options evolve; when something differs, the official SDK repository and docs are the source of truth.

**Golden rules for this whole course:** keys stay on the server; validate everything that crosses a boundary; the model never decides who may see what; treat model output as untrusted; measure before and after every change; and log usage, not personal data.

#### 6. Related ReactJav courses

- [Integrating AI into Your Website](/courses/integrating-ai-into-your-website): the course this builds on.
- [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals): evals in depth.
- [AI Security: Prompt Injection and Red Teaming](/courses/ai-security-prompt-injection-and-red-teaming): attacks and defences.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Production adds scale, slow networks, attacks, limits, bills, upgrades and incidents.
- TypeScript and the official Anthropic SDK; ideas apply broadly.
- For web developers comfortable with TypeScript, server routes, async and tests.
- Golden rules: keys on the server; validate boundaries; code decides access; output untrusted; measure; log usage not personal data.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Set up a TypeScript project with the SDK and zod.
- Put your API key in a server-only environment variable.
- Pick an AI feature to harden through the course.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_awt_00_01',
          section_id: 'sec_awt_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_pre_1',
              lesson_id: 'les_awt_00_01',
              question: 'Where should an AI API key live in a web app?',
              options: [
                'In local storage on each user’s device',
                'In a server-side environment variable only',
                'In a public environment variable for the frontend',
                'In the browser bundle so requests are faster',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_awt_pre_2',
              lesson_id: 'les_awt_00_01',
              question: 'Why validate a model’s structured output with a schema?',
              options: [
                'So the rest of the app can trust its shape',
                'So the model never needs a prompt again',
                'So the model answers in fewer words each time',
                'So the API key is hidden from the user',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_awt_pre_3',
              lesson_id: 'les_awt_00_01',
              question: 'Why stream AI responses to the browser?',
              options: [
                'Streaming lets the browser hold the API key',
                'Streaming removes the need for error handling',
                'Users see progress instead of waiting for the whole answer',
                'Streaming makes the model cheaper for every token it generates',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_awt_pre_4',
              lesson_id: 'les_awt_00_01',
              question: 'Who should decide whether a user may see a booking?',
              options: [
                'The model, based on how the user asks',
                'The browser, using hidden form fields',
                'Your server code, checking the signed-in user',
                'The user, by saying it is their booking',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_awt_pre_5',
              lesson_id: 'les_awt_00_01',
              question: 'What should happen when the API returns a rate limit error?',
              options: [
                'Retry with backoff, then show a friendly message',
                'Retry instantly in a tight loop forever',
                'Crash the server so it restarts fresh',
                'Show the raw error stack to the user',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_awt_pre_6',
              lesson_id: 'les_awt_00_01',
              question: 'How do you know a prompt change made things better?',
              options: [
                'Ask the model whether the new prompt is better',
                'Run evals on a fixed set of test cases before and after',
                'Ship it and wait for user complaints',
                'Try it once yourself and see if it feels better',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_awt_pre_7',
              lesson_id: 'les_awt_00_01',
              question: 'Why not insert model output as raw HTML?',
              options: [
                'Browsers cannot display HTML from APIs',
                'HTML makes responses too slow to load',
                'Raw HTML uses more tokens than text',
                'It can contain scripts that attack users (XSS)',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_awt_pre_8',
              lesson_id: 'les_awt_00_01',
              question: 'What should production logs of AI requests avoid storing?',
              options: [
                'Request IDs for tracing problems',
                'Response times for each call',
                'Token usage numbers for each request',
                'Personal data that isn’t needed',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_01',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_awt_01_01',
          section_id: 'sec_awt_01',
          title: '1.1 Production architecture',
          type: 'article',
          summary: 'Layers, one AI module, keys and environments, and choosing streaming, sync or background.',
          implementation_tip: 'All model calls behind one module.',
          content: `### Production architecture

A production AI feature is more than a model call. It's a small system with clear boundaries.

#### 1. The layers

- **Client:** collects input, shows streamed output, handles errors and cancellation.
- **API route:** authenticates the user, validates input, applies rate limits.
- **AI service module:** one place that builds prompts, calls the SDK, handles errors and validates output.
- **Tools and data:** functions the model can call, each checking permissions.
- **Observability:** logs, metrics and traces.

![Layers of a production AI feature: client, API route with auth and validation, AI service module, tools and data with permission checks, and observability.](/lesson-images/ai-webapp/arch-layers.svg)

#### 2. One AI module

Keep all model calls behind one module. Then model names, prompts, retries, timeouts and logging live in one place, and swapping or upgrading a model is a small change.

\`\`\`ts
// src/server/ai.ts
import Anthropic from "@anthropic-ai/sdk";

export const client = new Anthropic(); // reads credentials from the server environment
export const MODEL = process.env.AI_MODEL ?? "claude-opus-5-5";
\`\`\`

#### 3. Keys and environments

- Keys only in server environment variables; never in client bundles or public variables.
- Separate keys for development, staging and production, with spending limits.
- Rotate keys if exposed.

#### 4. Sync, streaming or background?

- **Streaming:** chat and long answers users watch.
- **Synchronous:** short structured results (classify, extract).
- **Background jobs:** long or bulk work; notify when done. Batch APIs can cut cost for non-urgent work.

![Comparison of streaming and background jobs: streaming suits chat and long answers users watch with immediate feedback; background jobs suit bulk or long tasks with queues, retries and notifications.](/lesson-images/ai-webapp/mode-compare.svg)

> **Changes often (last checked December 2026).** Model names, SDK features and recommended defaults change regularly. For the current details, see [the Claude documentation and the official TypeScript SDK repository](https://platform.claude.com/docs/en/).

#### 5. Chen's trip planner

Chen's first demo called the API from a React component with a key in a public variable. The production version has an API route with auth, an AI module, a tool layer for bookings, and logs. The key never leaves the server.

#### Your turn

1. Draw your feature's layers.
2. Move all model calls into one module.
3. Check no key appears in client code or public variables.
4. Decide which parts stream, which are synchronous and which are background jobs.

> **Free route:** Node.js, TypeScript and the SDK are free; practise with low usage limits.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)
- [Next.js documentation](https://nextjs.org/docs)`,
          lecture_notes: `#### Key points
- Layers: client, API route, AI module, tools and data, observability.
- One module for all model calls: model names, prompts, retries and logging in one place.
- Keys server-side only; separate per environment; spending limits; rotate if exposed.
- Choose streaming, synchronous or background per feature.

#### Words to know
- **API route:** a server endpoint the browser calls.
- **Environment variable:** configuration set outside the code.
- **Background job:** work done outside the request, often from a queue.
- **Staging:** a production-like environment for testing.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_awt_01_02',
          section_id: 'sec_awt_01',
          title: '1.2 Typed contracts and structured outputs',
          type: 'article',
          summary: 'Input validation, structured outputs with zod, business checks and missing results.',
          implementation_tip: 'Schemas guarantee shape, not truth.',
          content: `### Typed contracts and structured outputs

Every boundary in an AI app is a place where data can be wrong: user input, model output, tool input. TypeScript types help at compile time; runtime validation with a schema library like zod protects you when the program runs.

#### 1. Validate input

\`\`\`ts
import { z } from "zod";

const PlanRequest = z.object({
  city: z.string().min(1).max(80),
  days: z.number().int().min(1).max(14),
});

export async function POST(req: Request) {
  const parsed = PlanRequest.safeParse(await req.json());
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  // ... use parsed.data
}
\`\`\`

#### 2. Structured outputs

Instead of asking the model for JSON and hoping, use the API's **structured outputs**, which constrain the response to your schema. The SDK's zod helper turns a schema into the output format and parses the result.

\`\`\`ts
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

const Itinerary = z.object({
  city: z.string(),
  days: z.array(z.object({ day: z.number().int(), plan: z.string() })),
});

const response = await client.messages.parse({
  model: MODEL,
  max_tokens: 2048,
  messages: [{ role: "user", content: \`Plan \${days} days in \${city}.\` }],
  output_config: { format: zodOutputFormat(Itinerary) },
});
const itinerary = response.parsed_output; // typed as z.infer<typeof Itinerary>
\`\`\`

![Typed contracts at each boundary: validate user input, build the prompt, request structured output, parse with the schema, and use typed data in the app.](/lesson-images/ai-webapp/contract-flow.svg)

#### 3. Still check meaning

A schema guarantees shape, not truth. Check business rules in code: dates in range, prices from your database not the model, IDs that exist.

#### 4. Handle missing results

The result can still be missing, for example if the model refuses or hits the token limit. Check \`stop_reason\` and handle a missing parsed output with a clear fallback.

![A static validation report for a model’s itinerary output: shape valid, city matches the request, day count matches, a hotel price from the model flagged because prices must come from the database, and stop reason end_turn.](/lesson-images/ai-webapp/contract-screen.svg)

> **Changes often (last checked December 2026).** Structured output features, helper names and supported schema features change over time. For the current details, see [the Claude documentation on structured outputs and the zod docs](https://platform.claude.com/docs/en/).

#### 5. Amaka's support categories

Amaka's assistant classifies support messages into categories with structured output. Invalid categories used to break her dashboard; now the schema allows only her enum values, and code handles the rare missing result.

#### Your turn

1. Add zod validation to your API route input.
2. Convert one JSON-from-text prompt to structured output.
3. Add business-rule checks after parsing.
4. Handle refusals and missing results.

> **Free route:** zod and the SDK helpers are free and open source.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Zod documentation](https://zod.dev)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)`,
          lecture_notes: `#### Key points
- Validate every boundary at runtime: user input, model output, tool input.
- Use structured outputs with a zod schema instead of hoping for JSON.
- Schemas guarantee shape, not truth: check business rules in code.
- Check stop_reason; handle refusals and missing results.

#### Words to know
- **Schema:** a definition of data's shape and types.
- **Runtime validation:** checking data while the program runs.
- **Structured outputs:** responses constrained to a schema.
- **stop_reason:** why the model stopped generating.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_01_03',
          section_id: 'sec_awt_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of architecture and typed contracts.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_01',
              lesson_id: 'les_awt_01_03',
              question: 'Why keep all model calls in one module?',
              options: [
                'So the browser can call the model directly without going through the server',
                'So tests never need to run on AI code',
                'So every component can use its own API key',
                'Model names, prompts, retries and logging live in one place',
              ],
              position: 1,
            },
            {
              id: 'q_awt_02',
              lesson_id: 'les_awt_01_03',
              question: 'Which environment variable setup is safe for an API key?',
              options: [
                'A public variable that the browser bundle reads',
                'A server-only variable, never exposed to the client',
                'A query parameter in the page URL',
                'A value hard-coded in a React component',
              ],
              position: 2,
            },
            {
              id: 'q_awt_03',
              lesson_id: 'les_awt_01_03',
              question: 'What does structured output give you?',
              options: [
                'Responses that are always factually true',
                'Responses that cost nothing to generate',
                'Responses constrained to your schema',
                'Responses that skip authentication checks',
              ],
              position: 3,
            },
            {
              id: 'q_awt_04',
              lesson_id: 'les_awt_01_03',
              question: 'A parsed itinerary includes a hotel price. Where should prices come from?',
              options: [
                'Your database, checked in code',
                'The model’s guess, since the schema is valid',
                'A random number within a range',
                'The user’s input, without any checks',
              ],
              position: 4,
            },
            {
              id: 'q_awt_05',
              lesson_id: 'les_awt_01_03',
              question: 'Which work suits a background job?',
              options: [
                'Showing a loading spinner',
                'Validating a short form field',
                'A chat reply the user is watching',
                'Bulk processing that no user is waiting for',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_02',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 2: Streaming and UX',
      position: 3,
      lessons: [
        {
          id: 'les_awt_02_01',
          section_id: 'sec_awt_02',
          title: '2.1 Robust streaming',
          type: 'article',
          summary: 'Server streaming, cancellation, mid-stream errors, event formats and usage.',
          implementation_tip: 'Abort upstream when the user leaves.',
          content: `### Robust streaming

Streaming shows text as it's generated. In production, streams get interrupted, users navigate away, and errors happen half-way.

#### 1. Streaming from the server

\`\`\`ts
export async function POST(req: Request) {
  const { messages } = await validateChat(req); // your zod validation
  const stream = client.messages.stream({ model: MODEL, max_tokens: 1024, messages });
  const encoder = new TextEncoder();

  const body = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
    cancel() {
      stream.abort(); // user left: stop generating and stop paying
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
\`\`\`

![A robust stream: start the model stream, forward text deltas, handle errors mid-stream, abort when the client disconnects, and record final usage.](/lesson-images/ai-webapp/stream-flow.svg)

#### 2. Cancellation

When the user closes the tab or presses stop, abort the upstream request. Otherwise you keep generating (and paying for) text nobody sees.

#### 3. Errors mid-stream

A stream can fail after sending some text. Tell the client clearly (an error event or a final marker), keep what was shown, and offer "try again".

#### 4. Formats

Plain text streams are simple. For richer UIs, send events (for example server-sent events or newline-delimited JSON) with types like \`text\`, \`tool_status\`, \`error\` and \`done\`.

#### 5. Final usage

After the stream ends, the SDK can give you the final message with token usage. Record it for cost tracking.

![A static timeline of a streamed response: request at 0 ms, first token at 600 ms, text streaming, user presses stop at 4.2 s, server aborts the upstream request, and usage is logged.](/lesson-images/ai-webapp/stream-timeline.svg)

> **Changes often (last checked December 2026).** Streaming event types and SDK helpers evolve. For the current details, see [the Claude streaming documentation and MDN’s Streams API pages](https://platform.claude.com/docs/en/).

#### 6. Chen's abandoned streams

Chen's logs show 18% of streams continue after users leave the page. Adding abort on cancel cuts output token spend by 11%.

#### Your turn

1. Stream a response from your API route.
2. Abort the upstream call when the client disconnects.
3. Send a clear error signal if the stream fails mid-way.
4. Record final token usage.

> **Free route:** streaming uses built-in web APIs.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [MDN: Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)
- [MDN: Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)`,
          lecture_notes: `#### Key points
- Forward text deltas from the SDK stream to a web stream.
- Abort upstream on cancel to stop generating and paying.
- Signal mid-stream errors clearly; keep shown text; offer retry.
- Use typed events for rich UIs; record final usage.

#### Words to know
- **Delta:** a small piece of new output in a stream.
- **Abort:** cancelling an in-progress request.
- **Server-sent events:** a standard for streaming events over HTTP.
- **Time to first token:** delay before the first output appears.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_02_02',
          section_id: 'sec_awt_02',
          title: '2.2 UX for latency and failure',
          type: 'article',
          summary: 'Progress, control, honest errors, expectations and accessibility.',
          implementation_tip: 'A stop button must really stop.',
          content: `### UX for latency and failure

AI responses are slower and less predictable than most web requests. Good UX makes that feel acceptable and keeps users in control.

#### 1. Show progress

- Show text as it streams.
- For tool use or long steps, show status ("Checking flights…").
- Show a skeleton or typing indicator before the first token.

#### 2. Give control

- A **stop** button that really stops generation.
- **Retry** and **edit** after failures.
- Disable double-submits while a request runs.

![Six UX patterns for AI features: streamed text, status for steps, a stop button, retry and edit, clear errors, and accessible live regions.](/lesson-images/ai-webapp/ux-cards.svg)

#### 3. Honest errors

"Something went wrong" isn't enough. Say what happened in plain words and what the user can do: "The assistant is busy; try again in a minute." Never show stack traces or raw API errors.

#### 4. Set expectations

Tell users it's AI, that it can make mistakes, and where to get human help for important things. Show sources for factual answers where you can.

#### 5. Accessibility

Announce streamed updates politely for screen readers (an ARIA live region set to polite), keep focus stable, and make controls keyboard-accessible.

![A static example of a friendly failure: the user asks for a three-day Taipei plan, the assistant streams part of an answer, an error notice explains the connection dropped and offers try again, keeping the partial text.](/lesson-images/ai-webapp/error-chat.svg)

> **Changes often (last checked December 2026).** Accessibility guidance and AI UX patterns continue to evolve. For the current details, see [the W3C accessibility guidelines and your design system’s docs](https://www.w3.org/WAI/standards-guidelines/wcag/).

#### 6. Amaka's stop button

Amaka's first stop button only hid the text; generation continued. She wires it to abort the request, and adds a live region so screen reader users hear updates.

#### Your turn

1. Add status messages for slow steps.
2. Make the stop button abort the request.
3. Rewrite your error messages with next steps.
4. Test with a screen reader and keyboard.

> **Free route:** browser developer tools and built-in screen readers are free.

#### Official pages to bookmark

- [W3C: Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [MDN: Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)
- [Next.js documentation](https://nextjs.org/docs)`,
          lecture_notes: `#### Key points
- Show progress: streamed text, step status, indicators.
- Give control: real stop, retry, edit, no double-submits.
- Honest, plain error messages with next steps; no stack traces.
- Set expectations; show sources; make it accessible.

#### Words to know
- **Skeleton:** a placeholder layout while content loads.
- **Live region:** an area screen readers announce when it changes.
- **Double-submit:** sending the same request twice by accident.
- **Stack trace:** technical error details, not for users.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_02_03',
          section_id: 'sec_awt_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of streaming and AI UX.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_06',
              lesson_id: 'les_awt_02_03',
              question: 'What should happen when a user leaves during a stream?',
              options: [
                'Abort the upstream request to stop generating and paying',
                'Keep generating so the full answer is cached and ready for the next visit',
                'Restart the stream from the beginning',
                'Send the rest of the answer by email',
              ],
              position: 1,
            },
            {
              id: 'q_awt_07',
              lesson_id: 'les_awt_02_03',
              question: 'A stream fails half-way. What should the UI do?',
              options: [
                'Pretend the answer was complete',
                'Show the raw error stack to the user',
                'Delete everything and show a blank screen',
                'Keep the partial text, explain, and offer retry',
              ],
              position: 2,
            },
            {
              id: 'q_awt_08',
              lesson_id: 'les_awt_02_03',
              question: 'Which event types help a rich streaming UI?',
              options: [
                'Only one event sent after everything finishes',
                'Events containing the API key for debugging',
                'Text, tool status, error and done events',
                'Events that change the page colour randomly',
              ],
              position: 3,
            },
            {
              id: 'q_awt_09',
              lesson_id: 'les_awt_02_03',
              question: 'What should a stop button do?',
              options: [
                'Reload the entire web page',
                'Really stop generation on the server',
                'Log the user out of the app',
                'Only hide the text that is arriving',
              ],
              position: 4,
            },
            {
              id: 'q_awt_10',
              lesson_id: 'les_awt_02_03',
              question: 'How should streamed text be made accessible?',
              options: [
                'Use a polite live region and keyboard-accessible controls',
                'Disable screen readers while text streams, then turn them back on afterwards',
                'Use colour alone to show new text',
                'Announce every single character loudly',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_03',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 3: Tools and data',
      position: 4,
      lessons: [
        {
          id: 'les_awt_03_01',
          section_id: 'sec_awt_03',
          title: '3.1 Tool use with per-user authorisation',
          type: 'article',
          summary: 'User-bound tools, input validation, confirmations, minimal tools and loop limits.',
          implementation_tip: 'The model asks; code decides.',
          content: `### Tool use with per-user authorisation

Tools let the model fetch data or take actions: look up a booking, check availability, create a support ticket. The golden rule: **the model chooses what to ask for; your code decides what's allowed.**

#### 1. Tools bound to the user

Create tools per request, with the signed-in user's ID captured in code, not passed by the model.

\`\`\`ts
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";

function bookingTools(userId: string) {
  return [
    betaZodTool({
      name: "get_booking",
      description: "Get one of the signed-in user's bookings by its ID.",
      inputSchema: z.object({ bookingId: z.string().max(40) }),
      run: async ({ bookingId }) => {
        const booking = await bookings.findForUser(bookingId, userId); // checks ownership
        return booking ? JSON.stringify(booking) : "No booking with that ID for this user.";
      },
    }),
  ];
}

const finalMessage = await client.beta.messages.toolRunner({
  model: MODEL,
  max_tokens: 2048,
  tools: bookingTools(session.userId),
  messages: [{ role: "user", content: question }],
});
\`\`\`

![Safe tool use: the model requests a tool call, your code validates input, checks the signed-in user’s permission, runs the action, and returns only allowed data.](/lesson-images/ai-webapp/tool-flow.svg)

#### 2. Validate tool input

Tool inputs come from the model, which can be steered by user text. Validate them with schemas and limits just like user input.

#### 3. Actions need confirmation

Reading data is lower risk. For actions (cancel a booking, issue a refund, send an email), have the model **propose** and the user **confirm** in your UI before your code acts.

#### 4. Keep tools small

Give each request only the tools it needs. Fewer tools mean fewer mistakes and less to secure. Return only the fields needed.

#### 5. Loops and limits

Tool loops can run long. Set a maximum number of steps and a time limit; stop and explain if reached.

![Comparison of unsafe and safe tool design: unsafe trusts a user ID from the model, runs actions immediately, has every tool on every request and returns whole records; safe binds the user ID in code, confirms actions, gives minimal tools and returns minimal fields.](/lesson-images/ai-webapp/tool-compare.svg)

> **Changes often (last checked December 2026).** Tool use APIs and SDK helpers (such as tool runners) change; some are in beta. For the current details, see [the Claude tool use documentation and the TypeScript SDK repository](https://platform.claude.com/docs/en/).

#### 6. Chen's booking leak (caught in testing)

Chen's first tool took \`userId\` as an input from the model. A tester typed "show booking 1042 for user 7" and saw another user's booking. The fix: bind the user ID in code and check ownership in the database query.

#### Your turn

1. List your tools and what each can read or change.
2. Bind user identity in code, not tool input.
3. Add confirmation for any action tool.
4. Set step and time limits on tool loops.

> **Free route:** the SDK’s tool helpers are free and open source.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)
- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)`,
          lecture_notes: `#### Key points
- The model asks; your code decides what's allowed.
- Bind user identity in code; check ownership in queries.
- Validate tool input; confirm actions with the user.
- Minimal tools and fields; step and time limits on loops.

#### Words to know
- **Tool use:** the model requesting your functions be called.
- **Authorisation:** checking what a user is allowed to do.
- **Tool runner:** an SDK helper that runs the tool loop.
- **Confirmation step:** the user approving an action first.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_03_02',
          section_id: 'sec_awt_03',
          title: '3.2 Permission-aware retrieval',
          type: 'article',
          summary: 'Filtering before retrieval, tenancy, freshness, sources and untrusted text.',
          implementation_tip: 'Never ask the model to hide data.',
          content: `### Permission-aware retrieval

Retrieval (RAG) feeds relevant documents to the model. In a multi-user app, the most important question is: **which documents may this user see?**

#### 1. Filter before retrieval

Apply permissions in the search query itself: only search documents the user, their team or their organisation may access. Never retrieve everything and ask the model to hide what the user shouldn't see.

\`\`\`ts
const chunks = await search.query({
  text: question,
  filter: { tenantId: session.tenantId, visibleTo: session.userId }, // enforced by the database
  limit: 6,
});
\`\`\`

![Permission-aware retrieval as a funnel: all documents, filtered to the user’s organisation, filtered to documents the user may see, top matches for the question, and the few chunks sent to the model.](/lesson-images/ai-webapp/retrieval-funnel.svg)

#### 2. Tenancy

In software used by many organisations, every stored chunk needs a tenant ID, and every query must filter by it. Test this with two test tenants.

#### 3. Freshness and deletion

When a document is updated, deleted or its permissions change, update the index promptly. A deleted document that still appears in answers is a data leak.

#### 4. Cite sources

Return the sources used and show them. Users can check answers, and you can debug wrong ones.

#### 5. Retrieved text is untrusted

Documents can contain injected instructions. Tell the model that retrieved content is reference data, not instructions, and keep tools limited.

![A static retrieval check for a question: tenant filter applied, six chunks returned, all visible to the user, one chunk from a document deleted yesterday flagged, and sources shown to the user.](/lesson-images/ai-webapp/retrieval-screen.svg)

> **Changes often (last checked December 2026).** Vector databases and search tools add permission and filtering features over time. For the current details, see [your search tool’s documentation and the Claude documentation on retrieval](https://platform.claude.com/docs/en/).

#### 6. Amaka's course assistant

Amaka's assistant answers from course materials. Paid course content must reach only enrolled students, so every chunk carries a course ID and the query filters by the student's enrolments.

#### Your turn

1. Add permission filters to your retrieval queries.
2. Test with two users who should see different things.
3. Check deletions and permission changes reach the index.
4. Show sources with answers.

> **Free route:** many databases support vector search and filters on free tiers.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Filter by permission in the query, before the model sees anything.
- Every chunk carries a tenant; every query filters; test with two tenants.
- Keep the index fresh after updates, deletions and permission changes.
- Cite sources; treat retrieved text as untrusted.

#### Words to know
- **RAG:** retrieval-augmented generation; answering from fetched documents.
- **Tenant:** one customer organisation in shared software.
- **Chunk:** a small piece of a document stored for search.
- **Index:** the searchable store of chunks.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_03_03',
          section_id: 'sec_awt_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of tools and retrieval.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_11',
              lesson_id: 'les_awt_03_03',
              question: 'Where should the signed-in user’s ID for a tool come from?',
              options: [
                'A hidden field in the browser',
                'Your server code, from the session',
                'The model’s tool input, as it requested',
                'The user’s chat message text',
              ],
              position: 1,
            },
            {
              id: 'q_awt_12',
              lesson_id: 'les_awt_03_03',
              question: 'The model wants to cancel a booking. What should happen first?',
              options: [
                'The user confirms in the UI before code acts',
                'Nothing; models cannot request actions',
                'The code cancels it immediately',
                'The model cancels it twice to be sure',
              ],
              position: 2,
            },
            {
              id: 'q_awt_13',
              lesson_id: 'les_awt_03_03',
              question: 'Why limit the steps in a tool loop?',
              options: [
                'To make the model write longer answers',
                'Because tools can only be called once ever',
                'To stop long or stuck loops wasting time and money',
                'Because limits remove the need for validation',
              ],
              position: 3,
            },
            {
              id: 'q_awt_14',
              lesson_id: 'les_awt_03_03',
              question: 'How should retrieval respect permissions?',
              options: [
                'Retrieve everything and ask the model politely to hide any secret documents',
                'Check permissions only once a month',
                'Let users choose which permissions they have',
                'Filter in the search query before the model sees anything',
              ],
              position: 4,
            },
            {
              id: 'q_awt_15',
              lesson_id: 'les_awt_03_03',
              question: 'A deleted document still appears in answers. What is wrong?',
              options: [
                'The model has a very good memory',
                'The index wasn’t updated after deletion',
                'The document was never important',
                'The user’s browser cache is too large',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_04',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 4: Reliability and cost',
      position: 5,
      lessons: [
        {
          id: 'les_awt_04_01',
          section_id: 'sec_awt_04',
          title: '4.1 Errors, retries, rate limits and fallbacks',
          type: 'article',
          summary: 'Retries, timeouts, typed errors, rate limits, refusals and fallbacks.',
          implementation_tip: 'Expect every failure mode.',
          content: `### Errors, retries, rate limits and fallbacks

AI APIs fail in ways ordinary APIs rarely do: overloaded services, rate limits, long requests that time out, refusals. Production code expects all of them.

#### 1. Retries and timeouts

The SDK retries some failures automatically with backoff. Set retries and timeouts deliberately for each use:

\`\`\`ts
export const client = new Anthropic({ maxRetries: 3, timeout: 60_000 });
\`\`\`

#### 2. Catch typed errors

\`\`\`ts
try {
  const response = await client.messages.create({ model: MODEL, max_tokens: 1024, messages });
  // ...
} catch (err) {
  if (err instanceof Anthropic.RateLimitError) {
    return Response.json({ error: "The assistant is busy. Please try again shortly." }, { status: 429 });
  }
  if (err instanceof Anthropic.APIError) {
    log.error({ status: err.status }, "AI request failed"); // no user content in logs
    return Response.json({ error: "The assistant is unavailable right now." }, { status: 502 });
  }
  throw err;
}
\`\`\`

![Handling an AI request failure: the call fails, the SDK retries with backoff, typed errors are caught, a fallback or friendly message is returned, and the error is logged without user content.](/lesson-images/ai-webapp/error-flow.svg)

#### 3. Your own rate limits

Protect your budget and service with per-user and per-IP limits on your AI routes. Return 429 with a clear message.

#### 4. Refusals

A model may decline a request for safety reasons. The response arrives normally with \`stop_reason\` set to \`"refusal"\`. Check \`stop_reason\` before using the content, and show a respectful message.

#### 5. Fallbacks

For availability, you can fall back to another model when a request fails or is refused. Some APIs offer this server-side. For example, the Claude API has a beta option that routes a refused request to a suitable fallback model:

\`\`\`ts
const response = await client.beta.messages.create({
  model: MODEL,
  max_tokens: 1024,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  messages,
});
\`\`\`

Beta options change; check the docs before relying on one. Test fallbacks with your evals, because a different model may behave differently.

![A static error dashboard for a day: 0.4% rate limited and retried successfully, 0.1% overloaded and served by fallback, 0.05% refusals shown a respectful message, timeouts flagged at 0.3% because a long prompt exceeds the limit.](/lesson-images/ai-webapp/errors-screen.svg)

> **Changes often (last checked December 2026).** Error types, retry defaults, refusal handling and fallback options change between SDK and API versions. For the current details, see [the Claude documentation and the TypeScript SDK README](https://github.com/anthropics/anthropic-sdk-typescript).

#### 6. Chen's busy evening

During a holiday sale, Chen's planner hits rate limits. Retries with backoff absorb most; his own per-user limits stop one script from using a third of capacity; a friendly busy message covers the rest.

#### Your turn

1. Set retries and timeouts deliberately.
2. Catch typed errors and return friendly messages.
3. Add per-user rate limits.
4. Handle refusals and decide on a fallback strategy.

> **Free route:** error handling is code; test failures with mocks rather than paid calls.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)
- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)`,
          lecture_notes: `#### Key points
- Set retries and timeouts deliberately; the SDK retries some failures with backoff.
- Catch typed errors; return friendly messages; log without user content.
- Add your own per-user and per-IP rate limits.
- Check stop_reason for refusals; consider fallbacks and test them with evals.

#### Words to know
- **Backoff:** waiting longer between each retry.
- **Rate limit:** a cap on requests in a period.
- **Refusal:** the model declining a request.
- **Fallback:** an alternative used when the main path fails.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_04_02',
          section_id: 'sec_awt_04',
          title: '4.2 Cost and performance',
          type: 'article',
          summary: 'Measuring, caching, trimming, capping, effort, model choice, budgets and latency.',
          implementation_tip: 'Stable prefix first; check cache reads.',
          content: `### Cost and performance

AI costs scale with tokens. Latency depends on model, input size and output length. Small design choices make big differences.

#### 1. Measure first

Record input, output and cached tokens per request, and time to first token and total time. Group by feature.

#### 2. Levers, roughly in order

- **Prompt caching:** reuse a stable prefix (system prompt, tool definitions, long documents) across requests. Put stable content first and changing content last.
- **Trim input:** send only relevant history and documents.
- **Cap output:** set \`max_tokens\` to what the feature needs; ask for concise answers.
- **Effort and thinking settings:** lower effort for simple tasks where quality holds.
- **Model choice:** a smaller model for simple, high-volume tasks, if evals show quality holds.
- **Batch processing:** for non-urgent bulk work.
- **Cache results** in your app for repeated identical questions.

\`\`\`ts
const response = await client.messages.create({
  model: MODEL,
  max_tokens: 800,
  cache_control: { type: "ephemeral" }, // cache the stable prefix
  system: LONG_STABLE_SYSTEM_PROMPT,
  messages,
});
console.log(response.usage); // check cache_read_input_tokens is above zero on repeats
\`\`\`

![A bar chart of a made-up feature’s cost per 1,000 requests falling as levers are applied: baseline 100, with prompt caching 62, trimmed history 48, capped output 41.](/lesson-images/ai-webapp/cost-bars.svg)

#### 3. Budgets and alerts

Set spending limits per environment, alerts on unusual usage, and per-user quotas for expensive features.

#### 4. Latency

Stream long answers; keep prompts lean; run independent calls in parallel; precompute what you can.

#### 5. Quality guard

Every cost change risks quality. Run evals before and after.

![A static usage report for two identical-prefix requests: the first writes the cache, the second reads 9,800 cached tokens, and a third request with a timestamp in the system prompt flagged because it breaks caching.](/lesson-images/ai-webapp/cache-screen.svg)

> **Changes often (last checked December 2026).** Prices, models, caching rules and effort settings change often. For the current details, see [the Claude documentation on prompt caching and models](https://platform.claude.com/docs/en/).

#### 6. Amaka's support costs

Amaka's assistant resends a 10,000-token policy pack each message. Caching the stable prefix and trimming chat history to recent turns cuts cost by more than half, with evals unchanged.

#### Your turn

1. Log tokens and latency per feature.
2. Turn on prompt caching for a stable prefix and verify cache reads.
3. Trim history and cap output.
4. Rerun evals after each change.

> **Free route:** measure with your own logs; the levers are configuration, not paid tools.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)`,
          lecture_notes: `#### Key points
- Measure tokens and latency per feature first.
- Levers: caching, trimming input, capping output, effort, model choice, batch, app caching.
- Budgets, alerts and per-user quotas.
- Stream, keep prompts lean, parallelise; guard quality with evals.

#### Words to know
- **Prompt caching:** reusing a processed prompt prefix across requests.
- **max_tokens:** the cap on output tokens.
- **Quota:** a usage allowance for a user or team.
- **Cache invalidation:** something that stops a cache being reused.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_04_03',
          section_id: 'sec_awt_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of reliability and cost.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_16',
              lesson_id: 'les_awt_04_03',
              question: 'The API returns a rate limit error. What should your route do?',
              options: [
                'Retry with backoff, then return a friendly 429 message',
                'Retry immediately in a loop until it works',
                'Crash so the server restarts cleanly',
                'Return the raw error details to the browser',
              ],
              position: 1,
            },
            {
              id: 'q_awt_17',
              lesson_id: 'les_awt_04_03',
              question: 'How do you detect a refusal?',
              options: [
                'Wait for the request to throw an exception',
                'Ask the user whether the model refused',
                'Check stop_reason before using the content',
                'Count the words in the response text',
              ],
              position: 2,
            },
            {
              id: 'q_awt_18',
              lesson_id: 'les_awt_04_03',
              question: 'Why test fallbacks with evals?',
              options: [
                'Fallbacks are always identical to the main model',
                'Fallbacks cannot be used in production',
                'Evals make the fallback model cheaper',
                'A different model may behave differently',
              ],
              position: 3,
            },
            {
              id: 'q_awt_19',
              lesson_id: 'les_awt_04_03',
              question: 'Where should changing data go in a prompt to keep caching effective?',
              options: [
                'Repeated at the start and end',
                'After the stable prefix',
                'At the very top of the system prompt',
                'Inside every tool description',
              ],
              position: 4,
            },
            {
              id: 'q_awt_20',
              lesson_id: 'les_awt_04_03',
              question: 'What must you do after a cost-saving change?',
              options: [
                'Remove all logging to save money',
                'Double the max_tokens to compensate',
                'Nothing; cheaper is always better',
                'Rerun evals to check quality held',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_05',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 5: Quality and security',
      position: 6,
      lessons: [
        {
          id: 'les_awt_05_01',
          section_id: 'sec_awt_05',
          title: '5.1 Evals and testing',
          type: 'article',
          summary: 'Mocked unit tests, eval grading, real cases, running on every change and variance.',
          implementation_tip: 'Every bug becomes an eval case.',
          content: `### Evals and testing

AI output varies, so ordinary tests aren't enough. You need both normal tests for your code and **evals** for the model's behaviour.

#### 1. Unit tests for your code

Mock the SDK in unit tests: check your route validates input, handles each error type, enforces permissions and parses output. These run fast and cost nothing.

#### 2. Evals for behaviour

An eval is a fixed set of realistic inputs with a way to grade outputs:

- **Code checks:** schema valid, required fields present, no banned content, correct tool chosen.
- **Reference checks:** compare with expected answers where they exist.
- **Model-graded checks:** another model scores against a clear rubric; check a sample by hand.
- **Human review:** for subtle quality.

![The eval cycle: collect real cases, define grading, run the eval, compare with the baseline, and decide to ship or fix.](/lesson-images/ai-webapp/eval-cycle.svg)

#### 3. Build the set from reality

Start with 30–100 cases from real (anonymised) usage, including edge cases, attacks and past failures. Add every production bug as a new case.

#### 4. Run evals on every change

Prompt edits, model upgrades, tool changes and cost changes all run the eval. Run in CI for small sets; schedule larger ones.

#### 5. Watch variance

Outputs vary between runs. Run important cases more than once and compare pass rates, not single results.

![A static eval comparison between a baseline prompt and a new prompt: schema validity 100% to 100%, correct tool 94% to 97%, rubric score 4.1 to 4.3, injection cases passing 18 of 20 down to 15 of 20 flagged, and decision to fix before shipping.](/lesson-images/ai-webapp/eval-screen.svg)

> **Changes often (last checked December 2026).** Eval tools and recommended practices are evolving quickly. For the current details, see [the Claude documentation on testing and evaluation](https://platform.claude.com/docs/en/).

#### 6. Chen's upgrade test

Before a model upgrade, Chen runs 120 eval cases. Most improve, but date handling regresses on 6 cases. He adjusts the prompt, reruns, and ships when all categories match or beat the baseline.

#### Your turn

1. Mock the SDK and test your route's error handling.
2. Build a 30-case eval from real usage.
3. Define code checks and a rubric.
4. Run it on your current prompt as the baseline.

> **Free route:** unit tests with mocks are free; keep eval runs small while practising.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)`,
          lecture_notes: `#### Key points
- Unit tests with a mocked SDK for your code; evals for model behaviour.
- Grade with code checks, references, model-graded rubrics and human review.
- Build evals from real cases, edge cases, attacks and past bugs.
- Run on every change; watch variance and compare pass rates.

#### Words to know
- **Eval:** a test set and grading method for AI behaviour.
- **Mock:** a fake replacement used in tests.
- **Rubric:** criteria for scoring an answer.
- **Regression:** something that used to work getting worse.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_05_02',
          section_id: 'sec_awt_05',
          title: '5.2 Security',
          type: 'article',
          summary: 'Prompt injection, XSS from output, abuse, secrets and system prompts.',
          implementation_tip: 'Model output is untrusted.',
          content: `### Security

AI features add new attack surfaces to familiar web risks. Treat both the user's input and the model's output as untrusted.

#### 1. Prompt injection

Users, documents, web pages and tool results can contain instructions aimed at the model. Defences:

- Least-privilege tools; authorisation in code (Module 3).
- Mark untrusted content clearly as data in prompts.
- Confirmation for actions.
- Evals with injection cases.

#### 2. Output is untrusted (XSS)

Model output can contain HTML or scripts, sometimes because an attacker injected them. Render as text or sanitised Markdown; never insert raw output as HTML. Validate links before making them clickable.

\`\`\`tsx
// Safe: React escapes text by default
<p>{answer}</p>
// Unsafe: never do this with model output
// <div dangerouslySetInnerHTML={{ __html: answer }} />
\`\`\`

![Layers of AI app security: authentication and rate limits, input validation, least-privilege tools with authorisation, output encoding against XSS, secrets on the server, and monitoring for abuse.](/lesson-images/ai-webapp/security-layers.svg)

#### 3. Abuse

- Require sign-in for expensive features.
- Per-user rate limits and input size caps.
- Watch for scripted usage and people using your app as a free AI proxy.

#### 4. Secrets and data

- Keys on the server only; never in prompts.
- Don't send unnecessary personal data to the model.
- Follow data protection law for any personal data you do process.

#### 5. System prompts aren't secret

Assume users can extract your system prompt. Don't put secrets or security rules that only work if hidden in it.

![Comparison of unsafe and safe output handling: unsafe inserts raw HTML, trusts links, puts secrets in prompts and relies on hidden instructions; safe renders text or sanitised Markdown, validates links, keeps secrets server-side and enforces rules in code.](/lesson-images/ai-webapp/xss-compare.svg)

> **Changes often (last checked December 2026).** Attack techniques against AI apps and recommended defences evolve quickly. For the current details, see [the OWASP Top 10 for LLM applications and the OWASP XSS prevention cheat sheet](https://genai.owasp.org/llm-top-10/).

#### 6. Amaka's pen test

A client's security tester gets the assistant to output a script tag from a crafted support document. Because Amaka renders output as escaped text, nothing runs. The tester also extracts the system prompt, which contains nothing sensitive.

#### Your turn

1. Check every place model output is rendered.
2. Add injection cases to your eval.
3. Add rate limits and input caps.
4. Read your system prompt as if it were public.

> **Free route:** OWASP guidance is free; security testing uses your own app.

#### Official pages to bookmark

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [OWASP Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Defend against prompt injection with least privilege, code authorisation, data marking, confirmation and evals.
- Model output is untrusted: render as text or sanitised Markdown; validate links.
- Prevent abuse: sign-in, rate limits, input caps, monitoring.
- Keys on server; minimise personal data; assume system prompts can leak.

#### Words to know
- **XSS:** cross-site scripting; running attacker scripts in users' browsers.
- **Sanitise:** remove dangerous content from HTML.
- **Defence in depth:** several layers of protection.
- **AI proxy abuse:** using an app as free access to a model.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_05_03',
          section_id: 'sec_awt_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of evals and AI app security.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_21',
              lesson_id: 'les_awt_05_03',
              question: 'How should you test your API route’s error handling cheaply?',
              options: [
                'Ask users to report any errors they see',
                'Turn off error handling to see what happens',
                'Spend money on real calls until one fails',
                'Mock the SDK in unit tests',
              ],
              position: 1,
            },
            {
              id: 'q_awt_22',
              lesson_id: 'les_awt_05_03',
              question: 'What should every production bug become?',
              options: [
                'A longer system prompt only',
                'A reason to stop using evals',
                'A secret kept from the team',
                'A new case in your eval set',
              ],
              position: 2,
            },
            {
              id: 'q_awt_23',
              lesson_id: 'les_awt_05_03',
              question: 'Why run important eval cases more than once?',
              options: [
                'Outputs vary, so compare pass rates',
                'It makes the model learn the answers',
                'The first run never counts',
                'Evals only work on even attempts',
              ],
              position: 3,
            },
            {
              id: 'q_awt_24',
              lesson_id: 'les_awt_05_03',
              question: 'How should model output be shown in a web page?',
              options: [
                'Inserted directly as raw HTML',
                'As escaped text or sanitised Markdown',
                'Run as JavaScript to add features',
                'Hidden inside the page’s CSS',
              ],
              position: 4,
            },
            {
              id: 'q_awt_25',
              lesson_id: 'les_awt_05_03',
              question: 'What should you assume about your system prompt?',
              options: [
                'It can never be seen by anyone',
                'It replaces authorisation in code',
                'Users may be able to extract it',
                'It is the right place for secrets',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_06',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 6: Operating it',
      position: 7,
      lessons: [
        {
          id: 'les_awt_06_01',
          section_id: 'sec_awt_06',
          title: '6.1 Observability',
          type: 'article',
          summary: 'What to record, redaction, tracing, dashboards and user feedback.',
          implementation_tip: 'Log usage, not personal data.',
          content: `### Observability

When users report "the assistant gave a weird answer", you need to know what happened. Observability means recording enough to understand behaviour, without collecting data you shouldn't.

#### 1. What to record per request

- Request ID, feature, user or tenant ID (pseudonymous where possible).
- Model, prompt version, tool calls and their outcomes.
- Tokens (input, output, cached), latency (first token, total), stop reason.
- Errors, retries and fallbacks.

#### 2. What to avoid or redact

- Full prompts and answers containing personal data, unless needed, consented and protected.
- Secrets and tokens.
- Sensitive fields (health, payment details, government IDs).

Redact before logging, keep retention short, and restrict access.

![What to record for AI requests: request ID and feature, model and prompt version, tool calls, tokens and latency, stop reason and errors, and redacted samples for debugging.](/lesson-images/ai-webapp/observe-cards.svg)

#### 3. Tracing

Trace a request across your route, the model call, each tool call and the database. Standards such as OpenTelemetry help connect them.

#### 4. Dashboards and alerts

Watch error rates, latency, cost per feature, refusal rate and tool failure rate. Alert on sudden changes.

#### 5. User feedback

Thumbs up/down with an optional comment, tied to the request ID, is one of the best sources of eval cases.

![A static log entry for one AI request: request ID, feature trip-planner, prompt version v8, model, tokens and latency, two tool calls succeeded, and the user message stored as redacted.](/lesson-images/ai-webapp/log-screen.svg)

> **Changes often (last checked December 2026).** Observability tools and AI-specific tracing conventions are evolving. For the current details, see [the OpenTelemetry documentation and your logging tool’s docs](https://opentelemetry.io/docs/).

#### 6. Chen's weird answers

Users report odd hotel suggestions. Traces show a search tool timing out and the model answering without results. Chen makes the tool failure visible to the model and the user, and adds a case to the eval.

#### Your turn

1. Define your per-request log fields.
2. Add redaction for personal data.
3. Trace one request end to end.
4. Add feedback buttons tied to request IDs.

> **Free route:** OpenTelemetry is open source; many logging tools have free tiers.

#### Official pages to bookmark

- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Claude documentation](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Record IDs, model, prompt version, tools, tokens, latency, stop reason, errors.
- Redact personal data and secrets; short retention; restricted access.
- Trace across route, model, tools and database.
- Dashboards and alerts; feedback tied to request IDs.

#### Words to know
- **Observability:** understanding a system from its outputs.
- **Trace:** a record of one request across components.
- **Redaction:** removing sensitive data before storage.
- **Pseudonymous ID:** an identifier that isn't a name or email.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_06_02',
          section_id: 'sec_awt_06',
          title: '6.2 Shipping changes safely',
          type: 'article',
          summary: 'Versioned prompts, model upgrades, feature flags, rollback and deprecations.',
          implementation_tip: 'Always keep a way back.',
          content: `### Shipping changes safely

Prompts, models and tools change often. Each change can improve one thing and break another. Ship them like code, with checks and a way back.

#### 1. Version prompts

Keep prompts in the repository, with versions. Log the version with each request. Review prompt changes like code.

#### 2. Model upgrades

New models arrive regularly and old ones are retired. Keep the model ID in configuration, read the migration notes, run your evals, and roll out gradually. Check for API differences between models.

![A safe rollout: change the prompt or model, run evals, deploy behind a feature flag, roll out to a small share of users, watch metrics, then expand or roll back.](/lesson-images/ai-webapp/rollout-flow.svg)

#### 3. Feature flags and gradual rollout

Put new prompts, models and tools behind flags. Start with internal users, then a small percentage, while watching errors, cost, feedback and evals.

#### 4. Rollback

Keep the previous version ready. If metrics worsen, switch back in minutes, not hours.

#### 5. Deprecations

Track deprecation notices for models and SDK features. Plan migrations before retirement dates.

![A static rollout timeline for a model upgrade: evals pass on Monday, internal users Tuesday, 5% of users Wednesday, 50% Thursday after metrics hold, and 100% the next Monday with the old model kept for rollback.](/lesson-images/ai-webapp/rollout-timeline.svg)

> **Changes often (last checked December 2026).** Model release and retirement schedules change; SDKs publish migration notes. For the current details, see [the Claude documentation on models and deprecations](https://platform.claude.com/docs/en/).

#### 6. Amaka's prompt rollback

A new prompt version makes answers friendlier, but feedback shows more wrong policy answers. Because it's behind a flag, Amaka switches back in two minutes, adds the failing cases to the eval, and fixes the prompt.

#### Your turn

1. Move prompts into versioned files.
2. Put the model ID in configuration.
3. Add a feature flag for your next prompt change.
4. Write a rollback plan.

> **Free route:** feature flags can start as simple configuration values.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Anthropic TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Version prompts in the repo; log versions; review changes.
- Model ID in configuration; migration notes; evals; gradual rollout.
- Feature flags and staged rollout while watching metrics.
- Keep rollback ready; track deprecations.

#### Words to know
- **Feature flag:** a switch that turns behaviour on or off without deploying.
- **Gradual rollout:** releasing to more users in stages.
- **Rollback:** returning to a previous version.
- **Deprecation:** notice that something will be retired.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_06_03',
          section_id: 'sec_awt_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of observability and safe shipping.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_awt_26',
              lesson_id: 'les_awt_06_03',
              question: 'Which field is most useful in AI request logs?',
              options: [
                'The user’s full home address',
                'The prompt version used for the request',
                'The API key used for the call',
                'The user’s password hash',
              ],
              position: 1,
            },
            {
              id: 'q_awt_27',
              lesson_id: 'les_awt_06_03',
              question: 'What should happen to personal data before logging?',
              options: [
                'Store it forever for future training',
                'Share it with every team for debugging',
                'Send it to the model again for checking',
                'Redact it unless there is a clear, lawful need',
              ],
              position: 2,
            },
            {
              id: 'q_awt_28',
              lesson_id: 'les_awt_06_03',
              question: 'What does a trace show?',
              options: [
                'One request’s path across route, model, tools and database',
                'Every user’s browsing history',
                'The colour scheme of the UI',
                'The total revenue of the company, broken down by product and month',
              ],
              position: 3,
            },
            {
              id: 'q_awt_29',
              lesson_id: 'les_awt_06_03',
              question: 'Where should the model ID live?',
              options: [
                'In the user’s browser storage',
                'In a comment at the top of each file',
                'In configuration, so upgrades are small changes',
                'Hard-coded in dozens of components',
              ],
              position: 4,
            },
            {
              id: 'q_awt_30',
              lesson_id: 'les_awt_06_03',
              question: 'A new prompt worsens feedback after rollout. What should you do?',
              options: [
                'Delete the feedback buttons',
                'Roll it out to everyone faster',
                'Wait a month to see if it improves',
                'Roll back using the feature flag',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_awt_07',
      course_id: 'crs_ai_web_apps_ts_51',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_awt_07_01',
          section_id: 'sec_awt_07',
          title: '7.1 Capstone: production readiness review',
          type: 'article',
          summary: 'Prove one AI feature is ready across architecture, UX, access, reliability, quality and operations.',
          implementation_tip: 'Evidence, not assumptions.',
          content: `### Capstone: production readiness review

Take one AI feature and prove it's ready for real users.

![The capstone production readiness review: architecture and contracts, streaming and UX, tools and data, reliability and cost, evals and security, and observability and shipping.](/lesson-images/ai-webapp/capstone-plan.svg)

#### 1. Requirements

1. **Architecture diagram** with one AI module and server-only keys (Module 1).
2. **Contracts:** zod input validation and a structured output with business checks (Module 1).
3. **Streaming** with abort on cancel and mid-stream error handling (Module 2).
4. **UX:** status, stop, retry, clear errors and an accessible live region (Module 2).
5. **Tools:** user identity bound in code, confirmation for actions, step limits (Module 3).
6. **Retrieval:** permission filters tested with two users (Module 3).
7. **Reliability:** typed errors, rate limits, refusal handling and a fallback decision (Module 4).
8. **Cost:** a usage report with caching verified and one lever applied (Module 4).
9. **Quality and security:** a 30-case eval including injection cases, and output rendering checked (Module 5).
10. **Operations:** log fields with redaction, a feature flag and a rollback plan (Module 6).

> **Free route:** use mocks and small eval runs; free tiers of hosting and logging tools are enough.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Boundaries** | Keys server-side; validation everywhere |
| **Experience** | Fast feedback, control and accessibility |
| **Access** | Code enforces permissions; tested with two users |
| **Reliability** | Errors handled; limits; fallbacks tested |
| **Quality** | Evals with baselines; injection cases |
| **Operations** | Redacted logs; flags; rollback ready |

#### 3. Share it (optional)

Share your review checklist or eval rubric (no keys or user data) in the lesson's **Q&A** tab, and review another learner's work.

#### Your turn

Complete your review. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: architecture, contracts, streaming, UX, tools, retrieval, reliability, cost, quality and security, operations.
- Strong reviews show safe boundaries, good UX, enforced access, reliability, measured quality and safe operations.

#### Your checklist
- Architecture and contracts done.
- Streaming, UX, tools and retrieval checked.
- Reliability and cost measured.
- Evals, security, logs and rollout ready.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_awt_07_02',
          section_id: 'sec_awt_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, streaming and UX, tools and data, reliability and cost, quality and security, and operating it.](/lesson-images/ai-webapp/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** Layers with one AI module; server-only keys; streaming, sync or background. Validate every boundary; structured outputs with zod; schemas guarantee shape, not truth; check stop_reason.

**Module 2: Streaming and UX.** Forward deltas; abort on cancel; signal mid-stream errors; record usage. Progress, real stop, retry, honest errors, expectations, accessibility.

**Module 3: Tools and data.** The model asks; code decides; bind identity in code; validate tool input; confirm actions; limit loops. Filter retrieval by permission in the query; tenants; freshness; sources; untrusted text.

**Module 4: Reliability and cost.** Retries, timeouts, typed errors, own rate limits, refusals, tested fallbacks. Measure; caching with stable prefixes; trim; cap; effort; model choice; budgets; evals after changes.

**Module 5: Quality and security.** Mocked unit tests and evals from real cases; run on every change; variance. Injection defences; output as untrusted text; abuse controls; secrets; public system prompts.

**Module 6: Operating it.** Log versions, usage and outcomes; redact; trace; alert; feedback. Versioned prompts, configured models, flags, gradual rollout, rollback, deprecations.

#### 2. Ten questions to test yourself

1. Why keep model calls in one module?
2. What does a schema guarantee, and what doesn't it?
3. What should happen when a user leaves mid-stream?
4. Where does the user ID for a tool come from?
5. Where should retrieval permissions be enforced?
6. How do you handle a refusal?
7. How do you check prompt caching works?
8. What goes into an eval set?
9. How should model output be rendered?
10. How do you ship a model upgrade safely?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: server-side keys, validated boundaries, code-enforced access, untrusted output, measure with evals, redacted logs, gradual rollout.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** the Claude docs and SDK changelog, OWASP's LLM guidance and your framework's release notes.
- **Next steps at ReactJav:** [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals), [Deploying AI Apps to the Cloud (MLOps Basics)](/courses/deploying-ai-apps-to-the-cloud-mlops-basics) and [Advanced: Coding Agents and AI-Assisted Software Teams](/courses/advanced-coding-agents-for-software-teams).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, streaming and UX, tools and data, reliability and cost, quality and security, operations.
- Use the ten self-test questions to check readiness.

#### Final test facts
- 30 questions, 45 minutes, 70% (21 correct) to pass.
- You can flag questions and return to them before submitting.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
