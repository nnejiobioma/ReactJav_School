import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Business Communication and Presentations with AI. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const BUSINESS_COMMUNICATION_COURSE: Course = {
  id: 'crs_business_communication_65',
  instructor_id: 'usr_instructor_001',
  title: 'Business Communication and Presentations with AI',
  slug: 'business-communication-and-presentations',
  description: 'Communicate clearly and confidently at work, and use AI tools to help without losing your own voice. Learn to know your audience and purpose, lead with your main point and write in plain language; use AI as a writing assistant safely; write clear emails and messages, handle complaints and say no politely; structure reports, proposals and one-page summaries; run better meetings and calls; listen actively and give feedback; plan, design and deliver presentations people remember; handle questions; tell stories with data; and present yourself well with an elevator pitch, a LinkedIn profile and STAR interview answers. Follows a Lagos marketing lead pitching a new delivery hub, and ends with a capstone pitch and a 30-question final test. No experience needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Write clear emails and reports, and plan, design and deliver a persuasive 5-minute pitch.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Audience & Purpose',
    'Plain Language',
    'Writing with AI Assistants',
    'Professional Emails & Messages',
    'Reports & One-Page Summaries',
    'Meetings & Active Listening',
    'Feedback with SBI',
    'Presentation Planning & Slide Design',
    'Delivery & Q&A',
    'Elevator Pitch, LinkedIn & STAR Interviews',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/business-communication-and-presentations.svg',
  is_published: true,
  created_at: '2027-01-03T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_business_communication_65',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_bcm_00',
      course_id: 'crs_business_communication_65',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_bcm_00_00',
          section_id: 'sec_bcm_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Sunrise Mobile example, quizzes and the final test.',
          implementation_tip: 'Pick a real message or presentation to improve as you go.',
          content: `### Welcome to Business Communication and Presentations with AI

Good ideas fail every day because they're explained badly: an email nobody understands, a report that buries the main point on page six, a presentation that loses the room in the first minute. Clear communication is one of the skills employers ask for most, in every job and every industry, and it's a skill anyone can learn.

This course teaches practical habits for **writing**, **speaking**, **meetings** and **presentations**, and shows how to use **AI tools** such as chat assistants and slide designers to work faster, without sending anything you haven't checked or losing your own voice.

![The communication cycle: know your audience, decide your purpose and main message, draft it, check and improve it, deliver it, then listen to the response and adjust.](/lesson-images/business-communication/comm-cycle.svg)

#### 1. What you'll be able to do by the end

- Plan any message around its **audience**, **purpose** and **main point**.
- Write in **plain language** and lead with the **bottom line**.
- Use **AI assistants** to draft, shorten and check your writing, safely and honestly.
- Write clear **emails** and **messages**, handle **complaints** and **say no** politely.
- Structure **reports**, **proposals** and **one-page summaries** that busy people read.
- Run better **meetings** and **calls**, **listen actively** and give useful **feedback**.
- **Plan**, **design** and **deliver** presentations, and handle **questions** calmly.
- Tell **stories with data**, and present yourself well with an **elevator pitch**, a **LinkedIn profile** and **STAR** interview answers.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No experience needed |
| **Length** | About 13 hours: 4 weeks at about 3 hours a week |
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

**A running example.** If you've taken other ReactJav business courses, you've met **Sunrise Mobile Accessories**, a phone accessories shop in Ikeja, Lagos, now selling online too. **Zainab**, the marketing lead, has a big quarter ahead: chasing a late supplier delivery, replying to an angry customer, reporting quarterly online sales to the owner, **Mrs Bello**, and finally **pitching a ₦6,000,000 delivery hub in Abuja** to Mrs Bello and a bank manager. You'll follow her through every email, report, meeting and slide.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | Clear communication; AI as a writing assistant | About 1 hour 30 minutes |
| **2. Writing at work** | Emails and messages; reports and summaries | About 2 hours |
| **3. Meetings and conversations** | Meetings and calls; listening and feedback | About 1 hour 30 minutes |
| **4. Planning presentations** | Structure and story; designing slides | About 2 hours |
| **5. Delivering presentations** | Delivery and nerves; questions and online talks | About 1 hour 30 minutes |
| **6. Persuasion and professional presence** | Stories with data; pitch, profile and interviews | About 1 hour 30 minutes |
| **7. Capstone and final test** | A full pitch package, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours |
| **Week 3** | Modules 5 and 6 | 3 hours |
| **Week 4** | The capstone, revision and the final test | 3 hours |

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

- **A computer or phone** with a web browser.
- **A free email account** and a **free presentation tool**: Google Slides, PowerPoint for the web, or any other.
- **Optional:** a free AI assistant (for example ChatGPT, Claude, Gemini or Microsoft Copilot) to try the AI exercises. Follow your employer's rules about which tools you may use for work.
- **A phone** to record yourself practising, which is the fastest way to improve as a speaker.

> **Free route:** Everything in this course can be done with free tools: a free email account, free Google Slides or PowerPoint for the web, and the free plan of an AI assistant. You never need to buy anything.

#### 6. Related ReactJav courses

- [Virtual Assistant and Remote Work Skills](/courses/virtual-assistant-and-remote-work-skills): communicating with clients remotely.
- [Project Management Basics: Agile and Scrum](/courses/project-management-basics): status reports, meetings and stakeholders.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): turning data into clear visuals.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): proposals and client communication.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Clear communication is learnable and valued in every job.
- Plan every message around audience, purpose and main point; then draft, check, deliver and listen.
- AI tools can help you draft and improve, but you check everything and keep your own voice.
- The running example is Zainab at Sunrise Mobile, ending with a ₦6,000,000 pitch for an Abuja delivery hub.

#### Words to know
- **Audience:** the people your message is for.
- **Purpose:** what you want your audience to know, feel or do.
- **Main point:** the one thing they must remember.
- **AI assistant:** a chat tool that can draft and edit text.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bcm_00_01',
          section_id: 'sec_bcm_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_pre_1',
              lesson_id: 'les_bcm_00_01',
              question: 'What should you decide first when planning a message?',
              options: [
                'Who it is for and what you want them to do',
                'Which emoji to add',
                'How long it can be',
                'Which font, colours and layout will look most professional',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_pre_2',
              lesson_id: 'les_bcm_00_01',
              question: 'Where should the main point of a work email usually go?',
              options: [
                'In the signature',
                'At the start',
                'In the attachment only',
                'At the very end, after all the background and explanation',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_pre_3',
              lesson_id: 'les_bcm_00_01',
              question: 'An AI assistant drafts an email for you. What must you do?',
              options: [
                'Send it straight away, because AI tools never make mistakes',
                'Delete the subject',
                'Check facts and tone before sending',
                'Add more exclamation marks',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_pre_4',
              lesson_id: 'les_bcm_00_01',
              question: 'In a report, what is an executive summary?',
              options: [
                'The logo page',
                'A list of every employee who worked on the report, with their job titles',
                'A short overview of the key points at the start',
                'A signature block',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_pre_5',
              lesson_id: 'les_bcm_00_01',
              question: 'What is active listening?',
              options: [
                'Listening to music at work',
                'Taking calls',
                'Waiting quietly for your turn to speak while planning what you’ll say next',
                'Paying full attention and checking you understood',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_pre_6',
              lesson_id: 'les_bcm_00_01',
              question: 'How many main ideas should one slide usually have?',
              options: [
                'As many as you can fit on the slide in small text',
                'Five',
                'Ten',
                'One',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_bcm_pre_7',
              lesson_id: 'les_bcm_00_01',
              question: 'What is the best way to reduce presentation nerves?',
              options: [
                'Skip preparation',
                'Rehearse out loud several times',
                'Read every word from the slides so you can’t forget anything',
                'Avoid looking up',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_bcm_pre_8',
              lesson_id: 'les_bcm_00_01',
              question: 'What does the STAR method help you do?',
              options: [
                'Answer interview questions with clear examples',
                'Design a company logo that stands out from its competitors',
                'Write computer code',
                'Calculate taxes',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_01',
      course_id: 'crs_business_communication_65',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_bcm_01_01',
          section_id: 'sec_bcm_01',
          title: '1.1 Communicating clearly at work',
          type: 'article',
          summary: 'Audience, purpose and main point; bottom line up front; plain language; tone; choosing the channel.',
          implementation_tip: 'If you can’t say your main point in one sentence, you’re not ready to write.',
          content: `### Communicating clearly at work

Zainab's first task of the quarter is a message to Mrs Bello about a supplier problem. Her first draft starts with the history of the supplier relationship. Mrs Bello reads two lines, gets interrupted, and never sees the request at the bottom. In this lesson you'll learn the habits that stop that happening.

#### 1. Audience, purpose, main point

Before writing or speaking, answer three questions:

![Three questions before any message: who is my audience and what do they already know; what is my purpose, what should they know, feel or do; and what is my main point, the one sentence they must remember.](/lesson-images/business-communication/three-questions.svg)

- **Audience:** Mrs Bello is busy, knows the supplier well and cares about stock for the busy season.
- **Purpose:** get her approval to order from a second supplier.
- **Main point:** "Our power bank delivery is two weeks late; I recommend a ₦900,000 backup order from Kano Gadgets so we don't run out."
- **Channel:** a short email, followed by a quick call if she has questions.

If you can't write your main point in one or two sentences, you're not ready to write the message yet.

#### 2. Lead with the bottom line

Busy readers skim. Put the most important information first: the request, decision or conclusion. Many organisations call this **BLUF**, "bottom line up front", a habit borrowed from military writing.

![The same email written two ways. Buried: it starts with the history of the supplier, explains the shipping problem and only asks for approval in the last line. Bottom line up front: it starts with the decision needed, then gives the reason and the details.](/lesson-images/business-communication/bluf.svg)

#### 3. Plain language

**Plain language** is writing your audience can understand the first time they read it. Governments in many countries require it for public documents because it saves time and prevents mistakes. Plain language isn't childish; it's respectful of the reader's time.

- **Short sentences:** aim for an average of 15 to 20 words. One idea per sentence.
- **Everyday words:** "use" not "utilise", "help" not "facilitate", "start" not "commence".
- **Active voice:** "We will deliver your order on Friday", not "Your order will be delivered by us on Friday".
- **Specific details:** "by 5 pm Friday" not "soon"; "₦900,000" not "a significant amount".
- **Explain jargon** or remove it. Your reader may not know what "SKU" or "ROAS" means.
- **Use headings, short paragraphs and lists** for anything longer than a few lines. People scan screens; they rarely read every word.

#### 4. Tone

Tone is how your message feels. Aim for **clear, polite and confident**. Avoid writing in capital letters (it reads as shouting), too many exclamation marks, sarcasm, and passive-aggressive phrases like "As I said in my last email". Read your message as if you were the receiver on a bad day.

Remember that people from different cultures and backgrounds read tone differently. In a mixed team, be a little more polite and explicit than you might be with close colleagues.

#### 5. Choosing the channel

- **Email:** decisions, records, details, anything people need to refer back to.
- **Chat (WhatsApp, Teams, Slack):** quick questions and updates, not long discussions or sensitive matters.
- **Phone or video call:** complex, urgent or sensitive topics, and anything that might be misread.
- **Face to face:** bad news, feedback, difficult conversations and building relationships.

#### 6. Your turn

1. Take a recent message you sent. Write its audience, purpose and main point.
2. Rewrite its first two sentences so the main point comes first.
3. Replace three formal words with plain ones.

#### 7. Learn more

- [Digital.gov: plain language guide series](https://digital.gov/guides/plain-language)
- [GOV.UK: writing to GOV.UK standards, tone of voice](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/)
- [Harvard Business Review: how to write email with military precision](https://hbr.org/2016/11/how-to-write-email-with-military-precision)
- [Nielsen Norman Group: how users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/)`,
          lecture_notes: `#### Key points
- Plan every message: audience, purpose, main point and channel.
- Lead with the bottom line: the request, decision or conclusion first.
- Plain language: short sentences, everyday words, active voice, specific details, no unexplained jargon.
- Aim for a clear, polite and confident tone; read your message as the receiver.
- Choose the channel to fit the message: email, chat, call or face to face.

#### Words to know
- **BLUF:** bottom line up front.
- **Plain language:** writing your audience understands the first time.
- **Active voice:** the person doing the action comes first (“We will deliver”).
- **Tone:** how a message feels to the reader.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bcm_01_02',
          section_id: 'sec_bcm_01',
          title: '1.2 Using AI as a writing assistant',
          type: 'article',
          summary: 'What AI is good and bad at, a prompt recipe, checking drafts, privacy and honesty.',
          implementation_tip: 'Give the AI the facts; never let it guess them.',
          content: `### Using AI as a writing assistant

Zainab uses an AI assistant every day. It saves her time on first drafts, summaries and rewording. But last month a colleague sent an AI-written reply to a customer that promised a refund policy Sunrise doesn't have. In this lesson you'll learn to use AI tools well, and safely.

#### 1. What AI writing tools are good at

![Good and risky uses of AI for writing. Good: a first draft from your notes, shortening or simplifying text, adjusting tone, checking grammar, summarising a long document you are allowed to share. Risky: sending without reading, trusting facts, figures or policies it states, pasting confidential or personal data into unapproved tools, pretending AI work is entirely your own where honesty matters.](/lesson-images/business-communication/ai-good-risky.svg)

AI assistants are good with **language**: drafting, rewording, shortening, translating, changing tone, and spotting unclear sentences. They are **unreliable with facts**: they can invent figures, dates, quotes, policies and sources that sound completely convincing. You're responsible for everything you send.

#### 2. A simple prompt recipe

Better instructions give better drafts. A useful recipe:

![A prompt recipe in five parts: the role or context, the task, the audience, the key facts to include, and the format and tone wanted.](/lesson-images/business-communication/prompt-recipe.svg)

Zainab's prompt:

> I'm the marketing lead at a phone accessories shop in Lagos. Write a short, polite email to our supplier, Shenzhen Power Co., asking for a firm delivery date for our order of 200 power banks (order #SP-4471), which was due on 3 May and hasn't arrived. Say we need them by 24 May for a sales campaign, and ask them to reply by Friday. Keep it under 120 words, friendly but firm, with a clear subject line.

Notice she gives **all the facts**: names, order number, dates, quantities. Don't ask AI to fill in details it can't know.

#### 3. Check, then edit

Every AI draft needs a human check:

1. **Facts:** names, numbers, dates, prices, policies and promises. Delete anything you can't confirm.
2. **Tone:** is it right for this person and this situation? AI drafts can sound overly formal, gushing or generic.
3. **Voice:** does it sound like you? Remove phrases you'd never say.
4. **Length:** AI often writes too much. Cut it.
5. **Sensitive points:** apologies, legal wording, commitments and bad news deserve extra care.

#### 4. Privacy and confidentiality

What you type into an AI tool may be stored, and with some services it may be used to improve their models, depending on the tool, your settings and your organisation's agreement with the provider. So:

- **Follow your employer's rules** about which AI tools are approved for work.
- **Don't paste** customers' personal details, passwords, contracts, salary information or unreleased financial results into tools you're not authorised to use.
- **Remove names and identifying details** when you can.

#### 5. Honesty

In most everyday work, using AI to help draft an email is fine, just as using a spell checker is. But some situations need openness: school or job applications that ask for your own work, published articles, legal or medical advice, and anything where people would reasonably expect a human wrote it. When in doubt, follow the rules of your school, employer or publisher, and be honest about how you used AI.

#### 6. Your turn

1. Write a prompt using the five-part recipe for an email you need to send.
2. Compare the AI draft with what you would have written. Fix the facts, tone and length.
3. List three kinds of information you would never paste into an unapproved AI tool.

#### 7. Learn more

- [Digital.gov: plain language guide series](https://digital.gov/guides/plain-language): useful for checking AI drafts`,
          lecture_notes: `#### Key points
- AI is good at language (drafting, shortening, tone) and unreliable with facts.
- Prompt recipe: context, task, audience, facts and format/tone; give it the facts.
- Always check facts, tone, voice, length and sensitive points before sending.
- Follow your employer’s rules on approved tools; don’t paste confidential or personal data.
- Be honest about AI use where people expect your own work.

#### Words to know
- **Prompt:** the instructions you give an AI tool.
- **Hallucination:** confident but false information produced by AI.
- **Confidential information:** data that must not be shared outside approved people or tools.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bcm_01_03',
          section_id: 'sec_bcm_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of clear communication and AI writing tools.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_01',
              lesson_id: 'les_bcm_01_03',
              question: 'What is BLUF?',
              options: [
                'A British standard for laying out formal business letters',
                'Putting the bottom line up front',
                'A legal disclaimer',
                'A formal greeting',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_02',
              lesson_id: 'les_bcm_01_03',
              question: 'Which is written in plain language?',
              options: [
                '“We will deliver your order on Friday.”',
                '“Facilitation of delivery is anticipated.”',
                '“Delivery shall be effectuated forthwith.”',
                '“Utilisation of couriers will commence.”',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_03',
              lesson_id: 'les_bcm_01_03',
              question: 'Which channel suits giving difficult feedback?',
              options: [
                'A text message',
                'An email to the whole team',
                'Face to face or a call',
                'A group chat',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_04',
              lesson_id: 'les_bcm_01_03',
              question: 'What are AI writing assistants least reliable at?',
              options: [
                'Shortening text',
                'Changing tone',
                'Rewording long sentences so they are shorter and clearer',
                'Facts, figures and policies',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_05',
              lesson_id: 'les_bcm_01_03',
              question: 'In the prompt recipe, why include the key facts yourself?',
              options: [
                'So the AI doesn’t guess them',
                'To make the prompt longer',
                'So the email has more words',
                'Because AI dislikes short prompts',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_02',
      course_id: 'crs_business_communication_65',
      title: 'Module 2: Writing at work',
      position: 3,
      lessons: [
        {
          id: 'les_bcm_02_01',
          section_id: 'sec_bcm_02',
          title: '2.1 Emails and messages that get results',
          type: 'article',
          summary: 'Subject lines, structure, complaints, saying no politely and chat etiquette.',
          implementation_tip: 'If you’re angry, save it as a draft and wait.',
          content: `### Emails and messages that get results

Zainab sends and receives about 60 emails and messages a day. The ones that get quick, helpful replies have the same features: a clear subject, the point first, and an obvious next step.

#### 1. The anatomy of a good email

![A well-structured email: a specific subject line with the action and deadline; a greeting; the main point or request in the first sentence; brief context; a clear next step with a date; and a short sign-off with contact details.](/lesson-images/business-communication/email-anatomy.svg)

- **Subject line:** specific, with the topic and any action or deadline. "Order #SP-4471: please confirm delivery date by Friday" beats "Follow up".
- **First sentence:** the point or request.
- **Body:** only the context needed, in short paragraphs. Use numbered lists for several questions so people can answer each one.
- **Next step:** who does what by when.
- **Sign-off:** your name, role and a contact number.

#### 2. Before you press send

- Is the **right person** in "To"? Is "Cc" really needed? Use "Bcc" for large external lists so you don't share everyone's address.
- Is the **attachment** attached?
- Would you be comfortable if this email were **forwarded** to anyone?
- If you're angry, **wait**. Save it as a draft and reread it later.

#### 3. Replying to a complaint

A customer writes: "I ordered earbuds 10 days ago and they still haven't come. This is the worst service ever!!!" Zainab's reply follows a simple pattern:

![A good reply to an angry customer: thank them and acknowledge the problem, apologise sincerely, explain briefly what happened, say exactly what you will do and when, and offer a direct contact.](/lesson-images/business-communication/complaint-reply.svg)

1. **Acknowledge** the problem and thank them for telling you.
2. **Apologise** sincerely, without excuses or blame.
3. **Explain** briefly what happened, if it helps.
4. **Act:** say exactly what you'll do and when.
5. **Follow up:** offer a direct contact, and check it was resolved.

Never argue in writing, and never promise what you can't deliver.

#### 4. Saying no politely

Sometimes the answer is no. A clear, kind no is better than a vague maybe. A useful structure: **thank, explain briefly, say no clearly, offer an alternative**.

> Thank you for thinking of us for the trade fair stand. Unfortunately we can't take part this year because our team is fully committed to the Abuja launch in June. We'd love to be considered for next year's fair; could you add us to the early list?

#### 5. Chat and instant messages

- Write **one complete message**, not five fragments ("Hi" … "Are you there?" … "Quick question").
- Keep work chats **professional**; screenshots last forever.
- Respect **working hours** and time zones; schedule messages if your tool allows it.
- Move **long or sensitive** discussions to a call.

#### 6. Your turn

1. Rewrite the subject line and first sentence of three recent emails.
2. Write a reply to a complaint using the five steps.
3. Write a polite no with an alternative.

#### 7. Learn more

- [Harvard Business Review: how to write email with military precision](https://hbr.org/2016/11/how-to-write-email-with-military-precision)
- [Digital.gov: plain language guide series](https://digital.gov/guides/plain-language)`,
          lecture_notes: `#### Key points
- Good emails have a specific subject, the point first, short context, a clear next step and a full sign-off.
- Check recipients, attachments and tone before sending; wait if you’re angry.
- Complaints: acknowledge, apologise, explain briefly, act, follow up.
- Saying no: thank, explain briefly, say no clearly, offer an alternative.
- Chat: one complete message, professional, respect working hours, move sensitive topics to a call.

#### Words to know
- **Cc / Bcc:** copies to others; Bcc hides recipients’ addresses from each other.
- **Subject line:** the email’s title, shown in the inbox.
- **Call to action:** the specific next step you want the reader to take.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_02_02',
          section_id: 'sec_bcm_02',
          title: '2.2 Reports, proposals and one-page summaries',
          type: 'article',
          summary: 'Executive summaries, the pyramid principle, numbers with context, memos and proposals.',
          implementation_tip: 'Write the summary last, put it first.',
          content: `### Reports, proposals and one-page summaries

At the end of the quarter, Mrs Bello asks Zainab for a report on online sales. She's busy, so she'll read the first half page carefully and skim the rest. Zainab writes it so the first half page is all she needs.

#### 1. Start with the answer

Most work reports follow this order:

![The structure of a business report: an executive summary with the key findings and recommendation; background; findings with evidence; options; a recommendation with costs and next steps; and appendices with detailed data.](/lesson-images/business-communication/report-structure.svg)

The **executive summary** comes first, even though you write it last. It should make sense on its own: the purpose, the key findings, the recommendation and what you need from the reader.

#### 2. The pyramid principle

Organise ideas from the top down: the **main point** first, then the **key arguments** that support it, then the **evidence** for each. Readers get the conclusion immediately and can go deeper only where they want to.

![The pyramid principle for Zainab’s recommendation: the main point is to open an Abuja delivery hub; it is supported by three arguments: demand from Abuja is already high, the numbers work, and the risks can be managed; each has evidence beneath it.](/lesson-images/business-communication/pyramid.svg)

#### 3. Numbers with meaning

Zainab's quarterly figures:

![Online orders in the second quarter: 180 in April, 240 in May and 300 in June, a 67 percent rise from April to June.](/lesson-images/business-communication/q2-orders.svg)

Raw numbers don't speak for themselves. Give them **context**:

- **Compare:** "June's 300 orders were 67% more than April's 180."
- **Explain why it matters:** "At our average order of ₦20,000, the quarter brought in ₦14,400,000 online."
- **Show the trend, not every number:** one clear chart beats a table of 50 figures.
- **Be honest about uncertainty:** "Early figures suggest…" rather than over-claiming.

Check the maths: 180 + 240 + 300 = 720 orders; 720 × ₦20,000 = ₦14,400,000; (300 − 180) ÷ 180 = 0.67, so 67%.

#### 4. One-page summaries and memos

Often a one-page summary or memo is more useful than a long report. A clear one-page structure:

- **Purpose:** one sentence on why you're writing.
- **Key points:** three to five bullet points.
- **Recommendation or decision needed.**
- **Next steps:** who, what, when.

#### 5. Proposals

A proposal asks for something: money, time, approval. It should answer the reader's questions in the order they'll ask them: What's the problem or opportunity? What do you propose? What will it cost and what will we get? What are the risks? What do you need from me, and by when?

#### 6. Using AI for reports

AI can help you outline a report, turn rough notes into paragraphs, shorten an executive summary or suggest clearer chart titles. But **calculate the numbers yourself** or in a spreadsheet, and check every figure the AI writes; AI tools often get arithmetic and percentages wrong, while sounding sure.

#### 7. Your turn

1. Write an executive summary (under 120 words) for a report you know about.
2. Turn three numbers from your work into sentences with context.
3. Draft a one-page memo with purpose, key points, recommendation and next steps.

#### 8. Learn more

- [Purdue OWL: writing memos](https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/memos/index.html)
- [Nielsen Norman Group: how users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/)`,
          lecture_notes: `#### Key points
- Put the executive summary first; it should stand alone.
- Pyramid principle: main point, then supporting arguments, then evidence.
- Give numbers context: comparisons, meaning and trends; check your maths.
- One-page summaries: purpose, key points, recommendation, next steps.
- Proposals answer the reader’s questions in order; calculate figures yourself, not with AI.

#### Words to know
- **Executive summary:** a short overview of the key points and recommendation.
- **Pyramid principle:** organising ideas from the main point down to evidence.
- **Memo:** a short internal document with a clear purpose.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_02_03',
          section_id: 'sec_bcm_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of emails, reports and summaries.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_06',
              lesson_id: 'les_bcm_02_03',
              question: 'Which subject line is best?',
              options: [
                'Order #SP-4471: please confirm delivery date by Friday',
                'Hello',
                'Important!!!',
                'Following up on my previous email about the order from last month',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_07',
              lesson_id: 'les_bcm_02_03',
              question: 'What is the first step in replying to a complaint?',
              options: [
                'Acknowledge the problem',
                'Offer a discount immediately',
                'Defend the courier',
                'Explain the company’s policy',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_08',
              lesson_id: 'les_bcm_02_03',
              question: 'When should you use Bcc?',
              options: [
                'Never',
                'For large external lists, to hide addresses',
                'To send faster',
                'For your manager on every single email you send, just in case',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_09',
              lesson_id: 'les_bcm_02_03',
              question: 'Where does the executive summary go?',
              options: [
                'In the appendix',
                'At the very end',
                'On a separate email',
                'At the start',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_10',
              lesson_id: 'les_bcm_02_03',
              question: 'Orders rose from 180 to 300. What is the percentage increase?',
              options: [
                '40%',
                '120%',
                '67%',
                '60%',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_11',
              lesson_id: 'les_bcm_02_03',
              question: 'What does the pyramid principle put at the top?',
              options: [
                'The background history',
                'The main point',
                'The appendix',
                'The detailed evidence',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_03',
      course_id: 'crs_business_communication_65',
      title: 'Module 3: Meetings and conversations',
      position: 4,
      lessons: [
        {
          id: 'les_bcm_03_01',
          section_id: 'sec_bcm_03',
          title: '3.1 Meetings and calls that are worth the time',
          type: 'article',
          summary: 'When to meet, agendas, facilitation, actions, notes and video calls.',
          implementation_tip: 'Every action needs an owner and a date.',
          content: `### Meetings and calls that are worth the time

Zainab counts her meetings one week: 11 hours. Several had no agenda, ran over time and ended without anyone knowing what to do next. In this lesson you'll learn to run meetings that are short and useful, and to take part well in other people's.

#### 1. Do we need a meeting?

Before booking a meeting, ask whether an email, a shared document or a quick message would do. Meetings are best for **discussion, decisions, problem-solving and relationships**, not for reading out information.

#### 2. Planning a meeting

![A useful meeting in five steps: define the purpose and outcome; invite only the people needed; send an agenda in advance; run the meeting to time with a facilitator; and finish with decisions and actions, each with an owner and a date, then send short notes.](/lesson-images/business-communication/meeting-flow.svg)

- **Purpose and outcome:** "Decide which courier to use for Abuja" is an outcome; "Discuss couriers" isn't.
- **People:** only those who need to contribute or decide.
- **Agenda:** topics, who leads each one and how long it gets. Send it with any reading in advance.
- **Time:** start and finish on time. Shorter meetings (25 or 50 minutes) leave breathing space between calls.

#### 3. Running the meeting

As the **facilitator**:

- Restate the purpose at the start.
- Keep to the agenda; park unrelated topics in a "parking lot" for later.
- Invite quieter people to speak: "Musa, you work with couriers every day. What do you think?"
- Summarise decisions as you go.
- End with **actions**: who will do what by when.

Send short **notes** within a day: decisions, actions (owner and date) and anything parked. AI meeting tools can draft notes from a recording, but only record with everyone's agreement, and check the notes for accuracy before sending.

#### 4. Video and phone calls

![Tips for video calls: test your sound and connection before the call; face a window or lamp so your face is lit; mute when not speaking in large calls; look at the camera when making key points; and use the chat or raise-hand feature to join in.](/lesson-images/business-communication/video-calls.svg)

- With people in **different time zones**, rotate meeting times so the same people aren't always on early or late.
- On **audio-only** calls, say your name before speaking in group calls, and summarise more often, because people can't see reactions.
- If the **connection is poor**, turn off video and follow up in writing.

#### 5. Being a good participant

Read the agenda, arrive on time, prepare your input, stay focused (no side emails), speak concisely, and do your actions.

#### 6. Your turn

1. Write an agenda for a 30-minute meeting with a clear outcome.
2. After your next meeting, write notes with decisions and actions (owner and date).

#### 7. Learn more

- [Toastmasters: public speaking tips](https://www.toastmasters.org/resources/public-speaking-tips): also useful for speaking up in meetings`,
          lecture_notes: `#### Key points
- Meet only for discussion, decisions, problem-solving and relationships.
- Plan: a clear outcome, the right people, an agenda in advance, a fixed time.
- Facilitate: restate the purpose, keep to time, include quieter people, summarise, end with actions.
- Send notes with decisions and actions (owner and date); record only with consent.
- Video calls: test tech, good light, mute in big calls, rotate times across time zones.

#### Words to know
- **Agenda:** the list of topics and timings for a meeting.
- **Facilitator:** the person who runs the meeting.
- **Action item:** a task agreed in a meeting, with an owner and a date.
- **Parking lot:** a list of off-topic items to deal with later.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_03_02',
          section_id: 'sec_bcm_03',
          title: '3.2 Listening, feedback and difficult conversations',
          type: 'article',
          summary: 'Active listening, SBI feedback, receiving feedback and difficult conversations.',
          implementation_tip: 'Describe behaviour, not character.',
          content: `### Listening, feedback and difficult conversations

Communication isn't only talking and writing. Some of the most valuable work skills are **listening** properly, giving **feedback** that helps, and handling **difficult conversations** calmly.

#### 1. Active listening

Most people listen while planning what to say next. **Active listening** means giving full attention and checking you've understood.

![Four active listening habits: give full attention with phone away; ask open questions such as what happened next; paraphrase, so what you are saying is…; and summarise feelings and facts before responding.](/lesson-images/business-communication/active-listening.svg)

When Musa, the warehouse lead, complains about the new courier, Zainab doesn't jump to defend her choice. She asks, "What's been happening?", listens, then paraphrases: "So the riders are arriving after 4 pm, and orders are missing the same-day cut-off?" Musa feels heard, and Zainab learns the real problem.

#### 2. Giving feedback with SBI

Vague feedback ("Good job!" or "That was bad") doesn't help anyone improve. The **Situation–Behaviour–Impact (SBI)** model, developed by the Center for Creative Leadership, keeps feedback specific and fair:

![The Situation, Behaviour, Impact feedback model: describe the situation, such as in Tuesday’s planning meeting; the specific behaviour you observed, such as you shared the courier delay figures; and the impact it had, such as it helped us choose a better courier quickly.](/lesson-images/business-communication/sbi.svg)

- **Situation:** when and where.
- **Behaviour:** what the person actually did or said, something you could see or hear, not a judgement like "you were lazy".
- **Impact:** the effect it had on you, the team or the customer.

Use it for praise as well as for problems. For problems, follow up by asking about their view, for example "What was happening from your side?", because there may be a reason you don't know about.

#### 3. Receiving feedback

Listen without interrupting, ask questions to understand, thank the person, and decide what to do with it. You don't have to agree with everything, but defending yourself straight away stops people telling you the truth.

#### 4. Difficult conversations

Some conversations are hard: a late payment, a mistake, a disagreement with a manager. Useful habits:

1. **Prepare:** know the facts and the outcome you want.
2. **Choose the right channel:** face to face or a call, not email or chat.
3. **Start with the shared goal:** "We both want orders to reach customers on time."
4. **Describe facts, not character:** use SBI.
5. **Listen** to their side before proposing solutions.
6. **Agree next steps** and follow up in writing.

#### 5. Your turn

1. In your next conversation, paraphrase what the other person said before responding.
2. Write one piece of positive feedback and one piece of improvement feedback using SBI.
3. Plan a difficult conversation using the six steps.

#### 6. Learn more

- [Center for Creative Leadership: the SBI feedback model](https://www.ccl.org/articles/leading-effectively-articles/sbi-feedback-model-a-quick-win-to-improve-talent-conversations-development/)
- [Center for Creative Leadership: using SBI to ask about intent](https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/)`,
          lecture_notes: `#### Key points
- Active listening: attend, ask open questions, paraphrase, summarise.
- SBI feedback: situation, behaviour (observable), impact; then ask for their view.
- Receive feedback by listening, asking, thanking and deciding what to do.
- Difficult conversations: prepare, right channel, shared goal, facts not character, listen, agree next steps.

#### Words to know
- **Active listening:** full attention plus checking understanding.
- **Paraphrase:** repeating someone’s point in your own words.
- **SBI:** situation, behaviour, impact.
- **Open question:** a question that can’t be answered with yes or no.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_03_03',
          section_id: 'sec_bcm_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of meetings, listening and feedback.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_12',
              lesson_id: 'les_bcm_03_03',
              question: 'Which is a clear meeting outcome?',
              options: [
                'Have a general discussion about couriers and see where it goes',
                'Catch up',
                'Decide which courier to use for Abuja',
                'Talk about stuff',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_13',
              lesson_id: 'les_bcm_03_03',
              question: 'What should every action from a meeting have?',
              options: [
                'A separate meeting',
                'A colour code',
                'A budget of ₦1 million',
                'An owner and a date',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_14',
              lesson_id: 'les_bcm_03_03',
              question: 'Before recording a meeting for AI notes, what must you do?',
              options: [
                'Hide the recorder so people speak naturally and honestly',
                'Record only the manager',
                'Get everyone’s agreement',
                'Delete the agenda',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_15',
              lesson_id: 'les_bcm_03_03',
              question: 'Which is paraphrasing?',
              options: [
                '“Let me tell you what I think.”',
                '“So the riders are arriving after 4 pm?”',
                '“That’s not my fault; the courier company chose the times.”',
                '“Okay. Anyway…”',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_16',
              lesson_id: 'les_bcm_03_03',
              question: 'In SBI, what should Behaviour describe?',
              options: [
                'What the person actually did or said',
                'What you think of their character, attitude and personality overall',
                'Their salary',
                'Their job title',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_17',
              lesson_id: 'les_bcm_03_03',
              question: 'What should you do first when receiving feedback?',
              options: [
                'Leave the room',
                'Listen without interrupting',
                'Change the subject',
                'Defend yourself immediately',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_04',
      course_id: 'crs_business_communication_65',
      title: 'Module 4: Planning presentations',
      position: 5,
      lessons: [
        {
          id: 'les_bcm_04_01',
          section_id: 'sec_bcm_04',
          title: '4.1 Planning a presentation: structure and story',
          type: 'article',
          summary: 'Audience and main point, a five-part structure, stories, timing and outlining.',
          implementation_tip: 'Outline one headline sentence per slide before designing.',
          content: `### Planning a presentation: structure and story

Mrs Bello has given Zainab **five minutes** at next month's meeting with the bank manager, Mr Okafor, to pitch the Abuja delivery hub. Zainab's first instinct is to open PowerPoint. Instead, she starts with a pen and paper, because the most common reason presentations fail is that nobody planned the message before designing the slides.

#### 1. Start with the audience, again

The three questions from Module 1 still apply:

- **Audience:** Mrs Bello knows the business; Mr Okafor knows lending and risk, not phone accessories. Both want to know whether the money will come back.
- **Purpose:** get agreement in principle for a ₦6,000,000 loan and owner approval for a three-month pilot.
- **Main point:** "An Abuja hub will cut delivery from 4 days to 1, grow Abuja sales, and pay for itself in about 9 months."

Write the main point at the top of your notes. Every slide must support it; anything that doesn't gets cut.

#### 2. A simple structure that works

![A five-part structure for a short persuasive talk: a hook that grabs attention; the problem or opportunity; your solution; the evidence and benefits; and a clear ask or call to action, followed by questions.](/lesson-images/business-communication/talk-structure.svg)

1. **Hook (about 30 seconds):** a striking fact, a short story or a question. "Last month, one in five of our orders came from Abuja, and every one of them took four days to arrive."
2. **Problem or opportunity:** why this matters now.
3. **Solution:** what you propose, in plain words.
4. **Evidence and benefits:** numbers, examples and what the audience gets.
5. **The ask:** exactly what you want them to decide or do, and by when.

A useful rule: **tell them the main point at the start, support it in the middle, and repeat it at the end.** Listeners can't scroll back the way readers can, so repetition helps them.

#### 3. Stories make ideas stick

People remember stories better than lists of facts. A simple story has a **person**, a **problem** and a **change**. Zainab uses a real (anonymised) customer:

> "Amina runs a phone repair shop in Wuse. She orders chargers from us every week. Last month her order took four days, so she bought from a competitor instead. With an Abuja hub, Amina gets her order the next day, and we keep her business."

One short story with a real face makes the numbers that follow feel real.

#### 4. Plan the time

At a natural speaking pace of roughly 130 to 150 words a minute, a **five-minute talk is only about 650 to 750 words**. That means **three or four key points at most**. Plan the time for each part:

![A time plan for a five-minute pitch: hook 30 seconds, problem 1 minute, solution 1 minute, evidence 1 minute 30 seconds, ask and close 1 minute.](/lesson-images/business-communication/time-plan.svg)

#### 5. Outline before slides

Write your outline as **one sentence per slide**, the headline you want the audience to remember. Read the headlines in order: they should tell the whole story on their own. Only then open your slide tool.

AI assistants can help here: ask one to suggest three possible hooks, to turn your notes into a five-part outline, or to list the questions a sceptical bank manager might ask. Then choose and rewrite in your own words.

#### 6. Your turn

1. Choose a topic and write the audience, purpose and main point.
2. Write a hook, then outline the talk in five headline sentences.
3. Time each part for a five-minute version.

#### 7. Learn more

- [Duarte: presentation and storytelling resources](https://www.duarte.com/resources/)
- [Toastmasters: public speaking tips](https://www.toastmasters.org/resources/public-speaking-tips)`,
          lecture_notes: `#### Key points
- Plan the message (audience, purpose, main point) before designing slides.
- Structure: hook, problem or opportunity, solution, evidence and benefits, the ask.
- State the main point at the start, support it, repeat it at the end.
- Stories (person, problem, change) make facts memorable.
- Five minutes ≈ 650–750 words: three or four key points at most. Outline one headline sentence per slide.

#### Words to know
- **Hook:** an opening that grabs attention.
- **Call to action / the ask:** what you want the audience to do.
- **Outline:** the planned order of points, before slides.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_04_02',
          section_id: 'sec_bcm_04',
          title: '4.2 Designing slides people can read',
          type: 'article',
          summary: 'Headline titles, one idea per slide, design basics, accessibility and AI slide tools.',
          implementation_tip: 'If you have to shrink the text, you have too much.',
          content: `### Designing slides people can read

Zainab's first draft has 14 slides, each packed with bullet points in small text. When she tries it on a colleague, he reads the slides instead of listening to her, and finishes reading before she finishes talking. Slides should **support** the speaker, not replace them.

#### 1. One idea per slide

![A crowded slide compared with a clear one. Crowded: a vague title, eight bullet points in small text and a complicated table. Clear: a headline stating the message, abuja delivery takes 4 days, the hub makes it 1; one simple chart; large text.](/lesson-images/business-communication/slide-before-after.svg)

- **Headline titles:** write the message as the title. "Abuja orders take 4 days; the hub makes it 1" tells the audience what to think. "Logistics" doesn't.
- **One idea per slide.** If you have two ideas, use two slides; slides are free.
- **Few words:** keep the detail in your speaker notes, not on the slide.
- **Big text:** a popular guideline is nothing smaller than about 24 points for body text and around 30 points or more for titles in a room. If you have to shrink the text to fit, you have too much.

#### 2. Visual design basics

![Four slide design basics: contrast, dark text on a light background or the reverse; alignment, line things up on an invisible grid; repetition, the same fonts, colours and positions on every slide; and space, leave empty space around items.](/lesson-images/business-communication/design-basics.svg)

- Use **one or two fonts** and a small set of colours, ideally your organisation's brand colours.
- Use **high-quality images** you have the right to use: your own photos, your company's library, or free stock sites with clear licences.
- **Charts:** one message per chart, labels on the chart itself, and the key bar or line highlighted in a strong colour while the rest stay grey.

#### 3. Accessible slides

Accessible slides work for everyone, including people with low vision, colour blindness or who use screen readers when you share the file afterwards:

- **Good contrast** between text and background.
- **Don't rely on colour alone**: label lines and bars, and use patterns or words as well.
- Add **alt text** to images and charts (a short description of what they show).
- Give every slide a **unique title**, and use the tool's built-in layouts so the reading order is correct.
- Use **built-in accessibility checkers**: PowerPoint and Google Slides both offer tools to find problems.

#### 4. AI slide tools

Modern presentation tools include AI features. For example, **PowerPoint Designer** suggests professional layouts for the content on a slide, and AI assistants built into PowerPoint, Google Slides and dedicated slide apps can draft a deck from an outline or a document.

![Using AI slide tools well: give it your outline and key numbers; let it suggest layouts and a first draft; then edit every slide for accuracy, cut extra words, check images and data, and make it match your brand.](/lesson-images/business-communication/ai-slides.svg)

They're good at **layouts and first drafts**. But check carefully: AI-generated decks often include too much text, generic images, invented figures and claims you didn't make. Each slide still needs your headline, your numbers and your judgement.

#### 5. Your turn

1. Rewrite three slide titles as headlines that state the message.
2. Take one crowded slide and split it into two or three clear ones.
3. Run your tool's accessibility checker on a deck and fix what it finds.

#### 6. Learn more

- [Microsoft Support: create professional slide layouts with Designer](https://support.microsoft.com/en-us/powerpoint/create-professional-slide-layouts-with-designer)
- [Microsoft Support: make your PowerPoint presentations accessible](https://support.microsoft.com/en-us/accessibility/powerpoint/make-your-powerpoint-presentations-accessible-to-people-with-disabilities)
- [WebAIM: PowerPoint accessibility](https://webaim.org/techniques/powerpoint/)`,
          lecture_notes: `#### Key points
- Slides support the speaker; keep detail in speaker notes.
- Use headline titles, one idea per slide, few words, big text.
- Design basics: contrast, alignment, repetition, space; one or two fonts.
- Accessibility: contrast, don’t rely on colour alone, alt text, unique titles, built-in checkers.
- AI slide tools draft layouts; you check facts, cut words and match your brand.

#### Words to know
- **Headline title:** a slide title that states the message.
- **Speaker notes:** private notes under each slide for the presenter.
- **Alt text:** a written description of an image for screen readers.
- **Contrast:** the difference in brightness between text and background.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_04_03',
          section_id: 'sec_bcm_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of planning and designing presentations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_18',
              lesson_id: 'les_bcm_04_03',
              question: 'What should you do before opening your slide tool?',
              options: [
                'Choose an animated background and a set of slide transitions',
                'Find many images',
                'Pick five fonts',
                'Plan the audience, purpose and main point',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_19',
              lesson_id: 'les_bcm_04_03',
              question: 'Roughly how many words fit in a five-minute talk?',
              options: [
                '5,000',
                '650 to 750',
                '2,000 to 3,000',
                '100 to 150',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_20',
              lesson_id: 'les_bcm_04_03',
              question: 'Which is the best slide title?',
              options: [
                '“Abuja orders take 4 days; the hub makes it 1”',
                '“Slide 4”',
                '“Some thoughts on delivery, logistics and the Abuja situation”',
                '“Logistics”',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_21',
              lesson_id: 'les_bcm_04_03',
              question: 'What is alt text?',
              options: [
                'An alternative font used when the main one isn’t installed',
                'A backup slide',
                'A spelling checker',
                'A written description of an image',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_22',
              lesson_id: 'les_bcm_04_03',
              question: 'What should you check in an AI-drafted deck?',
              options: [
                'Nothing, because AI-generated slides are always accurate',
                'Only the background colour',
                'Facts, figures and extra text',
                'Slide numbers',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_23',
              lesson_id: 'les_bcm_04_03',
              question: 'Where should the main point appear in a talk?',
              options: [
                'At the start and again at the end',
                'Only in the handout',
                'Nowhere',
                'Only on the very last slide, so the audience stays curious throughout',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_05',
      course_id: 'crs_business_communication_65',
      title: 'Module 5: Delivering presentations',
      position: 6,
      lessons: [
        {
          id: 'les_bcm_05_01',
          section_id: 'sec_bcm_05',
          title: '5.1 Delivering with confidence',
          type: 'article',
          summary: 'Rehearsal, AI rehearsal tools, voice and body, and managing nerves.',
          implementation_tip: 'Practise the opening until it’s automatic.',
          content: `### Delivering with confidence

Zainab knows her content. But the night before a practice run, she can't sleep: her heart races just thinking about standing in front of Mr Okafor. Feeling nervous before speaking is extremely common, even among experienced speakers. The goal isn't to remove nerves, but to manage them so they don't get in the way.

#### 1. Rehearse out loud

The single most effective way to speak better is to **practise out loud**, several times, standing up, with a timer. Reading your notes silently isn't the same.

![A rehearsal cycle: practise out loud with a timer; record yourself on video; watch it back and note one or two things to improve; get feedback from a colleague or a tool; then practise again.](/lesson-images/business-communication/rehearsal-cycle.svg)

- **Record yourself** on your phone. It's uncomfortable at first, but it shows you exactly what the audience sees.
- **Practise the opening** until you could say it half asleep. A confident first 30 seconds settles nerves.
- **Don't memorise word for word**; memorise the **structure** and the key phrases. If you forget an exact sentence, you can still carry on.

#### 2. AI rehearsal tools

Some tools give automatic feedback on practice runs. **PowerPoint's Speaker Coach**, for example, listens as you rehearse and reports on your **pace**, **pitch**, **filler words** such as "um" and "basically", informal speech, and whether you're simply **reading the slide text** aloud. Use tools like this as a helpful mirror, alongside feedback from real people.

#### 3. Voice and body

![Delivery habits: speak a little slower than normal and pause after key points; vary your voice; stand steady with an open posture; look at people, one at a time; and use natural gestures.](/lesson-images/business-communication/delivery-tips.svg)

- **Pause** after important points. Silence feels long to you but natural to the audience, and it replaces "um".
- **Eye contact:** look at one person for a sentence, then another. In a small meeting, include everyone, not just the most senior person.
- **Posture:** stand or sit upright, feet steady, hands free to gesture.
- **Notes:** short keyword cards or speaker notes are fine. Glance, then look up and speak.

#### 4. Managing nerves

- **Prepare thoroughly.** Most nerves come from uncertainty.
- **Arrive early.** Check the room, the screen and the clicker, or test your video call link.
- **Breathe slowly** before you start: in for about four counts, out for about six.
- **Reframe the feeling:** a racing heart is your body getting ready to perform. Many speakers call it excitement rather than fear.
- **Focus on the audience**, not on yourself: you're there to help them make a good decision.

#### 5. Your turn

1. Rehearse a two-minute talk out loud three times with a timer.
2. Record one run and note two things to improve.
3. If you have PowerPoint, try Speaker Coach and compare its report with your own notes.

#### 6. Learn more

- [Microsoft Support: rehearse your slide show with Speaker Coach](https://support.microsoft.com/en-us/powerpoint/rehearse-your-slide-show-with-speaker-coach)
- [Toastmasters: public speaking tips](https://www.toastmasters.org/resources/public-speaking-tips)`,
          lecture_notes: `#### Key points
- Nerves are normal; manage them rather than trying to remove them.
- Rehearse out loud, with a timer, and record yourself; memorise the structure, not every word.
- AI rehearsal tools (such as Speaker Coach) give feedback on pace, filler words and reading slides.
- Delivery: slow down, pause, vary your voice, make eye contact, stand steady.
- Calm nerves: prepare, arrive early, breathe slowly, focus on the audience.

#### Words to know
- **Filler words:** “um”, “uh”, “like”, “basically” used while thinking.
- **Pace:** how fast you speak.
- **Speaker Coach:** PowerPoint’s rehearsal feedback tool.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_05_02',
          section_id: 'sec_bcm_05',
          title: '5.2 Handling questions and presenting online',
          type: 'article',
          summary: 'Preparing for questions, answering well, difficult questions and online presentations.',
          implementation_tip: 'Direct answer first, then the reason.',
          content: `### Handling questions and presenting online

The questions after a presentation are often where the decision is really made. Mr Okafor will almost certainly ask hard ones. And Zainab's first meeting with him will be on a video call.

#### 1. Prepare for questions

List the ten questions you'd least like to be asked, and prepare short answers. Zainab's list includes: "What if Abuja sales don't grow?", "Why not use a courier company instead?" and "How will you repay if the pilot fails?" She puts extra detail on **backup slides** after her final slide, ready if needed.

An AI assistant can help here: describe your proposal and audience, and ask it to play a sceptical bank manager and list tough questions. Prepare your own answers with real figures.

#### 2. Answering well

![Four steps to answer a question: listen to the whole question; pause and, if useful, repeat or rephrase it; answer briefly, starting with the direct answer; then check whether you answered it.](/lesson-images/business-communication/answer-steps.svg)

- **Listen to the whole question** without interrupting.
- **Repeat or rephrase** it if the room is large or the question is unclear. This also gives you a moment to think.
- **Answer directly first**, then give a reason: "Yes. The pilot is designed so we can stop after three months with most of the equipment reusable."
- **Keep it short**, then check: "Does that answer your question?"

#### 3. Difficult questions

![Handling difficult questions. If you don’t know: say so and promise to follow up by a date. If it is hostile: stay calm, acknowledge the concern and answer the underlying question. If it is off topic: offer to discuss it afterwards. If someone dominates: thank them and invite other questions.](/lesson-images/business-communication/tough-questions.svg)

- **You don't know:** don't guess. "That's a good question. I don't have the exact figure, so I'll check and send it to you by Friday." Then do it.
- **Hostile or sceptical:** stay calm and polite, acknowledge the concern ("That's a fair worry"), and answer the real question underneath.
- **Off topic:** "That's important, but it's outside today's proposal. Can we talk about it afterwards?"
- **One person dominating:** thank them, and invite others: "Let's hear from someone else as well."

#### 4. Presenting online

Online presentations bring extra challenges: you can't see reactions clearly and attention drifts faster.

- **Set up:** camera at eye level, face lit from the front, plain background or a tidy room, and a headset or good microphone.
- **Test everything** beforehand: screen sharing, the right window, notifications switched off.
- **Look at the camera** for key points, not at your own face on screen.
- **Engage more often:** ask a question, use the chat or a quick poll every few minutes.
- **Share the slides** afterwards, together with a short written summary and the next steps.

If the technology fails, stay calm, explain briefly, and keep going with your main points; your structure matters more than your slides.

#### 5. Your turn

1. Write the five hardest questions about a proposal of yours, and a two-sentence answer to each.
2. Practise answering them out loud, direct answer first.
3. Do a test call: check camera height, light, sound and screen sharing.

#### 6. Learn more

- [Toastmasters: public speaking tips](https://www.toastmasters.org/resources/public-speaking-tips)
- [Google Slides Help](https://support.google.com/docs/answer/2763168)`,
          lecture_notes: `#### Key points
- Prepare answers to the hardest questions; keep backup slides.
- Answer: listen fully, pause and rephrase, direct answer first, keep it short, check.
- Don’t know? Say so and follow up by a date. Hostile? Stay calm and answer the concern.
- Online: camera at eye level, good light and sound, test sharing, look at the camera, engage often.
- Send slides, a summary and next steps afterwards.

#### Words to know
- **Backup slides:** extra slides after the end, used only if needed.
- **Q&A:** question-and-answer session.
- **Screen sharing:** showing your screen to others in a video call.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_05_03',
          section_id: 'sec_bcm_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of delivery, questions and online presenting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_24',
              lesson_id: 'les_bcm_05_03',
              question: 'What is the most effective way to improve delivery?',
              options: [
                'Read your notes silently once the night before the presentation',
                'Memorise slide titles',
                'Add more slides',
                'Rehearse out loud several times',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_25',
              lesson_id: 'les_bcm_05_03',
              question: 'What does PowerPoint’s Speaker Coach give feedback on?',
              options: [
                'How well your clothes and background suit the audience',
                'The room temperature',
                'Pace, filler words and reading slide text',
                'The audience’s mood',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_26',
              lesson_id: 'les_bcm_05_03',
              question: 'What can replace filler words like “um”?',
              options: [
                'Adding jokes',
                'A short pause',
                'Speaking faster',
                'Reading the slides',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_27',
              lesson_id: 'les_bcm_05_03',
              question: 'Someone asks a question you can’t answer. What should you do?',
              options: [
                'Say so and promise to follow up by a date',
                'Ignore it',
                'Guess confidently, because admitting you don’t know looks weak to the audience',
                'Change the subject',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_28',
              lesson_id: 'les_bcm_05_03',
              question: 'How should you start an answer?',
              options: [
                'With a new slide',
                'With an apology',
                'With the direct answer',
                'With the full background history of the project',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_29',
              lesson_id: 'les_bcm_05_03',
              question: 'Where should you look for key points in an online presentation?',
              options: [
                'At your keyboard',
                'At the camera',
                'At the chat only',
                'At your own video',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_06',
      course_id: 'crs_business_communication_65',
      title: 'Module 6: Persuasion and professional presence',
      position: 7,
      lessons: [
        {
          id: 'les_bcm_06_01',
          section_id: 'sec_bcm_06',
          title: '6.1 Telling stories with data and persuading honestly',
          type: 'article',
          summary: 'From data to message, honest charts, credibility, logic and emotion, and objections.',
          implementation_tip: 'Show your working so the audience can check it.',
          content: `### Telling stories with data and persuading honestly

Mr Okafor is a numbers person. Zainab knows that a table of 40 figures won't persuade him; three clear numbers, well explained, might. This lesson brings together data, story and persuasion.

#### 1. From data to message

![Turning data into a story: start with a question, such as where are we losing customers; find the insight in the data, abuja orders take four days; choose one clear chart; write a headline that states the insight; and say what to do about it.](/lesson-images/business-communication/data-story.svg)

Zainab's three key numbers:

![Average delivery time by city: Lagos 1 day, Port Harcourt 3 days, Abuja 4 days. Abuja is highlighted as the problem.](/lesson-images/business-communication/delivery-days.svg)

- **Abuja's share:** about **160 of the 720** online orders in the quarter came from Abuja, roughly **22%**.
- **The delay:** Abuja orders take **4 days**, against **1 day** in Lagos.
- **The payback:** the hub costs **₦6,000,000**; Zainab's estimate is **about ₦700,000 extra profit a month**, so it pays for itself in about **9 months** (₦6,000,000 ÷ ₦700,000 ≈ 8.6).

Notice she shows her working. Persuasive numbers are numbers the audience can check.

#### 2. Honest charts

- **Start bar charts at zero.** Cutting the axis makes small differences look huge.
- **Compare like with like:** same time periods, same units.
- **Show uncertainty:** "Our estimate is ₦700,000 a month; in a cautious case it's ₦450,000, which still pays back in about 13 months."
- **Don't cherry-pick:** mention the weak points too. Audiences trust speakers who show both sides.

#### 3. The three appeals

An old and still useful idea is that persuasion draws on three kinds of appeal:

![The three appeals of persuasion: credibility, why the audience should trust you, such as your experience and honesty about risks; logic, the evidence and reasoning; and emotion, why it matters to people, such as a customer story.](/lesson-images/business-communication/appeals.svg)

- **Credibility:** Zainab mentions her two years running Sunrise's online sales and admits the risks openly.
- **Logic:** the delivery figures, the order share and the payback calculation.
- **Emotion:** Amina's story, and the pride of growing a Lagos business nationally.

Persuasion must stay **honest**. Exaggerated claims, hidden costs or invented testimonials might win one meeting but destroy trust, and in many countries misleading business claims break consumer or financial laws.

#### 4. Handling objections

Address the biggest objection **before** someone raises it: "You might be wondering what happens if demand doesn't grow. That's why we're proposing a three-month pilot first, with a clear point to stop." This shows you've thought it through.

#### 5. Your turn

1. Pick three numbers that matter for a proposal of yours, and write one sentence of context for each.
2. Draw one honest chart with a headline title.
3. Write one sentence for each appeal: credibility, logic and emotion.

#### 6. Learn more

- [Duarte: presentation and data storytelling resources](https://www.duarte.com/resources/)
- [Nielsen Norman Group: how users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/)`,
          lecture_notes: `#### Key points
- Data to message: question, insight, one clear chart, headline, action.
- Use a few key numbers and show your working.
- Honest charts: bars start at zero, compare like with like, show uncertainty, don’t cherry-pick.
- Persuade with credibility, logic and emotion, always honestly.
- Address the biggest objection before it is raised.

#### Words to know
- **Insight:** a useful finding that suggests action.
- **Cherry-picking:** showing only the data that supports your view.
- **Objection:** a reason someone may disagree.
- **Payback period:** how long until an investment earns back its cost.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_06_02',
          section_id: 'sec_bcm_06',
          title: '6.2 Your professional presence: pitch, profile and interviews',
          type: 'article',
          summary: 'Elevator pitches, LinkedIn profiles and STAR interview answers.',
          implementation_tip: 'Use “I”, not “we”, for the action in STAR answers.',
          content: `### Your professional presence: pitch, profile and interviews

Communication skills help you get hired and promoted, not only do the job. In this lesson you'll prepare three tools you'll use for years: an **elevator pitch**, a strong **LinkedIn profile** and **STAR** answers for interviews.

#### 1. The elevator pitch

An elevator pitch is a short introduction (about 30 seconds, roughly 60 to 80 words) that you can give at a networking event, an interview or a chance meeting.

![An elevator pitch in four parts: who you are; what you do or offer; a proof point, a specific result; and what you are looking for, ending with a question or next step.](/lesson-images/business-communication/elevator-pitch.svg)

Zainab's:

> "I'm Zainab Yusuf, marketing lead at Sunrise Mobile Accessories in Lagos. I help small retailers sell online. Since we launched our online shop, I've grown online orders by 67% in three months, mostly through WhatsApp and Instagram. I'm now looking at expanding delivery to Abuja, so I'd love to hear how other businesses have handled logistics there. Have you worked with delivery partners in Abuja?"

Practise it out loud until it sounds natural, not memorised.

#### 2. A professional LinkedIn profile

![A strong LinkedIn profile: a clear, friendly photo; a headline that says what you do and for whom; an About section with your story and results; experience with achievements and numbers; skills; and recommendations.](/lesson-images/business-communication/linkedin-profile.svg)

- **Headline:** more than your job title; say what you do and for whom.
- **About:** three short paragraphs in the first person: what you do, what you're good at with examples, and what you're looking for.
- **Experience:** achievements, not duties. "Grew online orders 67% in a quarter" beats "Responsible for online sales".
- **Keep it honest and current.** AI can help you draft a headline or About section, but every claim must be true.
- Check your **privacy settings** and don't post confidential company information.

#### 3. STAR answers for interviews

Many interviews include questions such as "Tell me about a time you handled a difficult customer." These are called **competency-based** or **behavioural** questions. The **STAR** method gives your answer a clear shape:

![The STAR method for interview answers: Situation, set the scene briefly; Task, what you had to achieve; Action, what you personally did, the longest part; Result, the outcome, ideally with numbers.](/lesson-images/business-communication/star.svg)

- **Situation:** "A customer emailed us, very angry, because her order was 10 days late."
- **Task:** "I needed to solve her problem and keep her as a customer."
- **Action:** "I apologised, found the courier had missed her area, sent a replacement by express the same day and refunded her delivery fee."
- **Result:** "She received it the next afternoon, left a five-star review and has ordered four more times since."

Use **"I"**, not "we", for the action, because the interviewer wants to know what *you* did. Prepare five or six stories that you can adapt: a problem you solved, a time you worked in a team, a mistake you learned from, a time you led something, and a time you handled pressure.

#### 4. Your turn

1. Write and time your elevator pitch.
2. Rewrite your LinkedIn headline and one experience entry with an achievement and a number.
3. Write two STAR stories.

#### 5. Learn more

- [LinkedIn Help: profile tips](https://www.linkedin.com/help/linkedin/answer/a554351)
- [Prospects: competency-based interviews and STAR](https://www.prospects.ac.uk/careers-advice/interview-tips/competency-based-interviews/)`,
          lecture_notes: `#### Key points
- Elevator pitch: who you are, what you do, a proof point, what you’re looking for; about 30 seconds.
- LinkedIn: a clear headline, an About section with results, achievements with numbers; keep it honest.
- STAR: situation, task, action (the longest part, using “I”), result with numbers; some add reflection.
- Prepare five or six adaptable stories before interviews.

#### Words to know
- **Elevator pitch:** a 30-second introduction.
- **Competency-based question:** “Tell me about a time when…”.
- **STAR:** situation, task, action, result.
- **Proof point:** a specific result that backs up a claim.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_06_03',
          section_id: 'sec_bcm_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of data stories, persuasion and professional presence.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bcm_30',
              lesson_id: 'les_bcm_06_03',
              question: 'Why should bar charts usually start at zero?',
              options: [
                'To save space',
                'Because spreadsheet software won’t let you change the axis',
                'To add colour',
                'So differences aren’t exaggerated',
              ],
              position: 1,
            },
            {
              id: 'q_bcm_31',
              lesson_id: 'les_bcm_06_03',
              question: 'The hub costs ₦6,000,000 and earns ₦700,000 a month. Payback is about:',
              options: [
                '4 months',
                '6 years',
                '9 months',
                '20 months',
              ],
              position: 2,
            },
            {
              id: 'q_bcm_32',
              lesson_id: 'les_bcm_06_03',
              question: 'What is cherry-picking?',
              options: [
                'Choosing a template',
                'Showing only data that supports your view',
                'Choosing the most attractive fonts and colours for every slide',
                'Picking a meeting date',
              ],
              position: 3,
            },
            {
              id: 'q_bcm_33',
              lesson_id: 'les_bcm_06_03',
              question: 'Which appeal uses evidence and reasoning?',
              options: [
                'Logic',
                'Emotion',
                'Credibility',
                'Repetition',
              ],
              position: 4,
            },
            {
              id: 'q_bcm_34',
              lesson_id: 'les_bcm_06_03',
              question: 'In a STAR answer, which part should be longest?',
              options: [
                'Situation',
                'Action',
                'The introduction',
                'Task',
              ],
              position: 5,
            },
            {
              id: 'q_bcm_35',
              lesson_id: 'les_bcm_06_03',
              question: 'Which LinkedIn experience entry is strongest?',
              options: [
                '“Grew online orders 67% in a quarter”',
                '“Responsible for online sales, social media and customer messages”',
                '“Worked hard”',
                '“Did marketing things”',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bcm_07',
      course_id: 'crs_business_communication_65',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_bcm_07_01',
          section_id: 'sec_bcm_07',
          title: '7.1 Capstone: your pitch package',
          type: 'article',
          summary: 'Produce a six-part pitch package: planning sheet, summary, email, deck, rehearsal video and Q&A sheet.',
          implementation_tip: 'Check the listener remembers the main point you planned.',
          content: `### Capstone: your pitch package

It's time to bring everything together. In this capstone you'll produce a complete **pitch package** for a proposal, as Zainab does for the Abuja hub. Choose a real proposal from your work, studies or community, or use Zainab's scenario with the figures from this course.

#### 1. What to produce

![The six parts of the capstone pitch package: a planning sheet with audience, purpose and main point; a one-page summary; an email inviting the decision-makers; a deck of 6 to 8 slides with speaker notes; a recorded 5-minute rehearsal; and a list of the 5 hardest questions with answers.](/lesson-images/business-communication/pitch-package.svg)

1. **Planning sheet:** audience (who, what they know, what they care about), purpose, main point in one sentence, and channel.
2. **One-page summary:** purpose, three to five key points, recommendation and ask, next steps.
3. **Invitation email** to the decision-makers: specific subject line, the request first, the date and time, what you'll send in advance.
4. **Slide deck:** 6 to 8 slides with headline titles, one idea each, at least one honest chart, accessible design, and speaker notes.
5. **Rehearsal video:** a 5-minute run, recorded on your phone. Watch it and note two improvements.
6. **Q&A sheet:** the five hardest questions and a short, direct answer to each.

#### 2. Zainab's scenario (if you need one)

- Sunrise Mobile Accessories, Ikeja, Lagos. Online orders: 180, 240 and 300 in April, May and June (720 in total; average order ₦20,000).
- About 22% of online orders come from Abuja; average delivery there takes 4 days, against 1 day in Lagos.
- Proposal: a small Abuja delivery hub costing ₦6,000,000, with a three-month pilot first.
- Estimated extra profit: ₦700,000 a month (cautious case ₦450,000), so payback in about 9 months (cautious case about 13).
- Audience: Mrs Bello, the owner, and Mr Okafor, a bank manager.

#### 3. Using AI in the capstone

You may use an AI assistant to brainstorm hooks, tighten your summary, suggest slide layouts or generate practice questions. Note in your planning sheet **where** you used it, check every fact and number yourself, and make sure the final words sound like you.

#### 4. Checklist before you finish

![A final checklist: main point clear in one sentence; bottom line first in the summary and email; headline titles and one idea per slide; numbers checked and charts honest; accessible slides; rehearsed to time; hard questions prepared.](/lesson-images/business-communication/capstone-check.svg)

#### 5. Get feedback

Show your package to a colleague, friend or mentor. Ask them to give feedback using **SBI** from Module 3, and to tell you the main point they remember. If it isn't the main point you planned, revise.

#### 6. Learn more

- [Microsoft Support: rehearse your slide show with Speaker Coach](https://support.microsoft.com/en-us/powerpoint/rehearse-your-slide-show-with-speaker-coach)
- [Microsoft Support: make your PowerPoint presentations accessible](https://support.microsoft.com/en-us/accessibility/powerpoint/make-your-powerpoint-presentations-accessible-to-people-with-disabilities)
- [Digital.gov: plain language guide series](https://digital.gov/guides/plain-language)`,
          lecture_notes: `#### Key points
- The pitch package: planning sheet, one-page summary, invitation email, 6–8 slide deck with notes, 5-minute rehearsal video, Q&A sheet.
- Use your own proposal or Zainab’s Abuja hub scenario.
- Note where you used AI and check every fact yourself.
- Use the checklist and get SBI feedback; check the listener remembers your main point.

#### Words to know
- **Pitch:** a short persuasive presentation asking for a decision.
- **Capstone:** a final project that combines the whole course.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bcm_07_02',
          section_id: 'sec_bcm_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, key ideas, course numbers, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

You've covered a lot. This lesson pulls the main ideas together before the final test.

#### 1. The big picture

![The course in one picture: plan the message with audience, purpose and main point; write clearly with plain language and the bottom line first; connect in meetings and conversations by listening and giving feedback; present with structure, clear slides and practised delivery; and persuade honestly with data and stories.](/lesson-images/business-communication/big-picture.svg)

#### 2. Key ideas to remember

| Topic | Remember |
|---|---|
| Planning | Audience, purpose, main point, channel |
| Writing | Bottom line up front; plain language; specific details |
| AI | Good with language, unreliable with facts; protect confidential data |
| Emails | Specific subject, point first, clear next step |
| Complaints | Acknowledge, apologise, explain, act, follow up |
| Reports | Executive summary first; pyramid principle; numbers with context |
| Meetings | Clear outcome, agenda, actions with owner and date |
| Feedback | SBI: situation, behaviour, impact |
| Presentations | Hook, problem, solution, evidence, ask; main point at start and end |
| Slides | Headline titles, one idea per slide, big text, accessible |
| Delivery | Rehearse out loud, pause, eye contact, manage nerves |
| Questions | Direct answer first; if you don't know, follow up by a date |
| Data | Few key numbers, honest charts, show your working |
| Career | Elevator pitch, LinkedIn achievements, STAR answers |

#### 3. Numbers from the course

- A five-minute talk is about **650 to 750 words** at 130 to 150 words a minute.
- Zainab's orders: **180 → 300**, a **67%** rise; **720** in the quarter; **₦14,400,000** at ₦20,000 average.
- The hub: **₦6,000,000**, payback about **9 months** at ₦700,000 a month.
- An elevator pitch is about **30 seconds** (60 to 80 words).

#### 4. Common mistakes to avoid

- Burying the main point at the end.
- Sending AI drafts without checking facts and tone.
- Slides full of text that the speaker reads aloud.
- Feedback about character ("you're careless") instead of behaviour.
- Guessing an answer instead of promising to follow up.
- Charts that don't start at zero, or that hide bad news.

#### 5. Preparing for the final test

- The test has **30 questions** and takes **45 minutes**; you need **70% to pass**.
- Retake any module quiz where you scored less than full marks.
- Reread the key points at the end of each lesson.

Good luck, and keep practising: every email, meeting and presentation is a chance to get better.`,
          lecture_notes: `#### Key points
- Plan, write, listen, present, persuade; AI helps, you check.
- Review the summary table and the course numbers.
- Avoid common mistakes: buried points, unchecked AI, text-heavy slides, vague feedback, guessing, misleading charts.
- Final test: 30 questions, 45 minutes, 70% to pass.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
