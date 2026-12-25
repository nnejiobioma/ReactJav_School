import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Virtual Assistant Level 2: Executive and Specialist Support. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const VA_LEVEL2_COURSE: Course = {
  id: 'crs_va_level2_73',
  instructor_id: 'usr_instructor_001',
  title: 'Virtual Assistant Level 2: Executive and Specialist Support',
  slug: 'virtual-assistant-level-2',
  description: 'Move from general virtual assistant to trusted executive and specialist support. Anticipate needs, run weekly priorities meetings and write decision-ready briefings; draft on an executive’s behalf with clear approval rules; run a busy inbox at scale with delegated access, labels, filters and templates; protect an executive’s calendar, schedule across time zones and clock changes, and prepare meeting packs and action logs. Plan travel and events with budgets, vendors and run sheets; run a customer support help desk with response targets; support bookkeeping with invoices, receipts and reconciliations; write SOPs, map processes and build no-code automations with careful AI use; package and report on your services; and protect access, data and payments. Ends with a 30-day operations plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Intermediate',
  outcome_hook: 'Give executives and small teams senior-level support: inbox, calendar, travel, events, help desk, bookkeeping admin and automation.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Executive Support & Managing Up',
    'Decision-Ready Briefings',
    'Inbox Management at Scale',
    'Calendar, Time Zones & Meeting Packs',
    'Travel & Event Coordination',
    'Help Desk & Customer Support',
    'Bookkeeping Admin & Reconciliation',
    'SOPs, Automation & Access Control',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/virtual-assistant-level-2.svg',
  is_published: true,
  created_at: '2027-01-11T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_va_level2_73',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_v2_00',
      course_id: 'crs_va_level2_73',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_v2_00_00',
          section_id: 'sec_v2_00',
          title: 'Course guide: Virtual Assistant Level 2',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start a document for your operations file now; each lesson adds a page.',
          content: `### Welcome to Virtual Assistant Level 2

In [Virtual Assistant and Remote Work Skills](/courses/virtual-assistant-and-remote-work-skills) you learned the core of the job: professional communication, managing an inbox and calendar, documents and spreadsheets, tasks and SOPs, time tracking and invoices, AI tools and keeping client data safe. That's enough to be a reliable VA.

**Level 2** is about becoming the assistant that busy people can't do without. You'll learn to **think ahead** for an executive, run a heavy inbox and calendar without dropping anything, plan travel and events, offer **specialist services** such as customer support and bookkeeping admin, build **systems and automations**, and protect access, data and money like a professional. It needs **no coding**.

![From Level 1 to Level 2: doing the tasks you’re given becomes anticipating what’s needed; sorting an inbox becomes running it with rules and templates; booking meetings becomes protecting an executive’s time across time zones; and general admin becomes specialist services, systems and automation.](/lesson-images/virtual-assistant-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Work as an **executive partner**: anticipate needs, run a weekly priorities meeting and write **decision-ready briefings**.
- **Draft on an executive's behalf** with clear approval rules, and use a **RACI** chart to agree who does what.
- Run a busy inbox **at scale** with delegated access, labels, filters, templates and a daily digest.
- Protect an executive's **calendar**, schedule across **time zones and clock changes**, and prepare **meeting packs** and **action logs**.
- Plan **travel** and **events** with itineraries, budgets, vendors and run sheets.
- Run a **help desk** for customer support with response targets and simple metrics.
- Support **bookkeeping** with invoices, receipts, payment approvals and **reconciliations**, within clear limits.
- Write **SOPs**, map processes and build **no-code automations**, using AI carefully.
- Package and report on your services, and protect **access, data and payments**.
- Bring it together in a **30-day operations plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Virtual Assistant and Remote Work Skills, or some paid VA work |
| **Length** | About 16 hours: 5 weeks at about 3 to 4 hours a week |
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

**What you should know first.** You should be comfortable with professional email, video calls and team chat; managing an inbox with labels or folders; scheduling across time zones; shared documents and permissions; spreadsheets and trackers; tasks, priorities and SOPs; time tracking and simple invoices; using AI tools safely; and spotting phishing. If any of that is new, take Level 1 first.

**A running example.** In Level 1 you followed **Amaka**, a VA in Enugu, Nigeria, as she started working for *Grace*, who runs **Bloom Events** in London. Eighteen months later, things have changed:

| | Then | Now |
|---|---|---|
| **Bloom Events** | Grace and one helper | Grace, 5 staff and about 40 events a year, including a new client in Dubai |
| **Amaka's role** | Inbox, calendar and enquiries | Grace's **executive assistant**: inbox, calendar, travel, events, supplier admin, bookkeeping support and automations |
| **Amaka's package** | Hourly | **£960 a month** for up to 60 hours (£16 an hour) |
| **Second client** | Occasional tasks for *Marcus*, a coach in New York | A **support desk** for Marcus's online course community: **$600 a month** for up to 40 hours |
| **Grace's inbox** | About 40 emails a day | About **160 emails a day** |

You'll work alongside Amaka through the course. (Amaka, Grace, Bloom Events and Marcus are made up.)

**Time zones in this course.** Enugu uses West Africa Time (UTC+1) all year. London uses GMT (UTC+0) in winter and BST (UTC+1) in summer. New York uses EST (UTC−5) in winter and EDT (UTC−4) in summer. Dubai uses UTC+4 all year. Clock-change dates in the lessons are for 2027 and were checked with a time zone database.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. From VA to executive partner** | Anticipating needs and briefings; communicating on an executive's behalf | About 2 hours |
| **2. Inbox and calendar at scale** | Running a busy inbox; calendars, time zones and meetings | About 2 hours |
| **3. Travel, events and projects** | Travel planning; events, vendors and budgets | About 2 hours |
| **4. Specialist services** | Customer support and help desks; bookkeeping admin | About 2 hours 30 minutes |
| **5. Systems and automation** | SOPs and process maps; no-code automation and AI | About 2 hours |
| **6. Running a senior VA service** | Packages, onboarding and reporting; access, data and trust | About 2 hours |
| **7. Capstone and final test** | A 30-day operations plan, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 2 hours 30 minutes |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 2 hours 30 minutes |
| **Week 4** | Modules 5 and 6 | 4 hours |
| **Week 5** | The capstone, revision and the final test | 3 hours |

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

- A computer with a web browser.
- A free email and calendar account (Gmail and Google Calendar, or Outlook) to practise settings. A practice account is better than a real client's.
- A free spreadsheet and a free board or task tool.
- Optional: a free account on a no-code automation tool, for Module 5.
- A notebook or document for your **operations file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** Everything in this course works with free tools: free email and calendar accounts, free spreadsheets and boards, the free plans of no-code tools, and the free help pages linked in each lesson.

**Practise safely.** Never test settings, rules or automations on a real client's account without their permission. Use a practice account, or ask the client first and agree what you'll change.

#### 6. Related ReactJav courses

- [Virtual Assistant and Remote Work Skills](/courses/virtual-assistant-and-remote-work-skills): Level 1, if you need a refresher.
- [Freelancing Level 2: Growing Your Freelance Business](/courses/freelancing-level-2): pricing, packages and growing your client base.
- [No-Code AI Automation](/courses/no-code-ai-automation): automations in more depth.
- [Excel and Google Sheets Level 2: Intermediate Skills](/courses/excel-and-google-sheets-level-2): stronger spreadsheet skills for trackers and reports.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about senior support: anticipating needs, running inbox and calendar at scale, travel and events, specialist services, systems and trust.
- You need Level 1 knowledge or some paid VA work.
- The running example is Amaka, now Grace’s executive assistant at Bloom Events, plus a support desk for Marcus.
- Practise settings and automations on a practice account, never a client’s account without permission.

#### Words to know
- **Executive assistant (EA):** an assistant who supports a senior person closely, managing their time, communication and priorities.
- **Operations file:** the document you build through the course, ending in a 30-day plan.
- **Specialist service:** a focused service such as customer support or bookkeeping admin.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_v2_00_01',
          section_id: 'sec_v2_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_pre_1',
              lesson_id: 'les_v2_00_01',
              question: 'What does “bottom line up front” mean in a briefing?',
              options: [
                'List every detail before giving a recommendation',
                'Put the total cost and any budget figures at the very bottom of the page',
                'Put the main point or decision needed in the first sentence',
                'Write the summary last and send it separately after the full report has gone',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_v2_pre_2',
              lesson_id: 'les_v2_00_01',
              question: 'In a RACI chart, what does the “A” stand for?',
              options: [
                'Assisted: anyone who helps with the work in any way, however small',
                'Available: people who could help if needed',
                'Accountable: the one person who owns the result',
                'Approved: a task that has already been checked and signed off by a manager',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_v2_pre_3',
              lesson_id: 'les_v2_00_01',
              question: 'What is delegated access to an email account?',
              options: [
                'Permission to read and send email for someone without knowing their password',
                'A second email address with the same name',
                'Forwarding every email automatically to your own personal account so you can read it there',
                'Sharing the account password in a secure, encrypted message so it can’t be intercepted',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_v2_pre_4',
              lesson_id: 'les_v2_00_01',
              question: 'From 14 to 27 March 2027, how many hours behind London is New York?',
              options: [
                '6 hours, because London moves its clocks forward two weeks before New York does',
                'They are on the same time',
                '5 hours, the same as it is all through the winter and all through the summer',
                '4 hours, because the US changes its clocks earlier than the UK',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_v2_pre_5',
              lesson_id: 'les_v2_00_01',
              question: 'Where should you check passport, visa and health entry rules for a trip?',
              options: [
                'Official sources such as the destination government, the airline or the IATA Travel Centre',
                'A social media group for travellers',
                'A travel blog that was very popular a few years ago and still ranks highly in search results',
                'Whatever the traveller remembers from a past trip to the same country, if it went smoothly',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_v2_pre_6',
              lesson_id: 'les_v2_00_01',
              question: 'What is a first response time in customer support?',
              options: [
                'The total time a customer spends reading the help pages before they write in',
                'How quickly the website loads for customers',
                'How long it takes, from start to finish, to fully solve the customer’s problem',
                'How long a customer waits for the first reply from a person',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_v2_pre_7',
              lesson_id: 'les_v2_00_01',
              question: 'What is a bank reconciliation?',
              options: [
                'Moving money between two of the business’s bank accounts so that both have enough to cover bills',
                'Checking that the business’s records match the bank statement and explaining any differences',
                'Asking the bank to lower its monthly fees by comparing them with the fees other banks charge',
                'Filing the business’s tax return',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_v2_pre_8',
              lesson_id: 'les_v2_00_01',
              question: 'An email from a supplier says their bank details have changed. What should a VA do?',
              options: [
                'Update the details in the payment system and pay the next invoice as normal',
                'Confirm by phone using a number already on file before any payment',
                'Forward it to the whole team for a vote',
                'Reply to the same email to ask the sender whether the change is genuine',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_01',
      course_id: 'crs_va_level2_73',
      title: 'Module 1: From VA to executive partner',
      position: 2,
      lessons: [
        {
          id: 'les_v2_01_01',
          section_id: 'sec_v2_01',
          title: '1.1 Thinking like an executive partner',
          type: 'article',
          summary: 'Decision limits, anticipating needs, the weekly priorities meeting and decision-ready briefings.',
          implementation_tip: 'Write your decision limits table first; it shapes everything else.',
          content: `### Thinking like an executive partner

In her first year, Amaka was a good VA: Grace sent her tasks, and Amaka did them well. But Grace still spent her evenings sorting emails, chasing suppliers and remembering things. Now Grace wants more: *"I need someone who sees what's coming before I do."*

That's the shift from **assistant** to **executive partner**. This lesson covers how to anticipate needs, run a weekly priorities meeting and write briefings that help an executive decide quickly.

#### 1. From doing tasks to owning outcomes

![Levels of support: doing the task you’re given, then doing it and reporting back, then suggesting the next step, then handling it within agreed limits and reporting, and finally anticipating needs before you’re asked.](/lesson-images/virtual-assistant-level-2/task-to-outcome.svg)

You don't jump to the top level on day one. Trust grows as you show good judgement. A practical way to agree where you are is to set **decision limits** with your executive:

| Decision | Amaka can... |
|---|---|
| Reply to routine supplier questions | **Decide and act**, then include it in the daily digest |
| Move an internal meeting within the same day | **Decide and act**, then tell Grace |
| Accept a new client meeting | **Suggest**, then wait for Grace's yes |
| Spend money up to £150 on agreed suppliers | **Decide and act**, with a receipt |
| Spend more than £150, or anything new | **Ask first** |
| Anything about pricing, contracts or staff | **Never** decide; pass to Grace |

Write the limits down and review them every few months. As trust grows, the limits grow too.

#### 2. Anticipating needs

Anticipating means asking, every day: *"What will Grace need next, and what could go wrong?"*

Examples from Amaka's week:

- Grace has a client meeting on Thursday, so on Wednesday Amaka sends a **one-page brief**: who's attending, the client's history, open questions and the last proposal.
- A big event is in three weeks, so Amaka checks that every supplier has **confirmed in writing**.
- Grace flies to Dubai next month, so Amaka checks Grace's passport has enough validity left **now**, not the week before.
- Grace's calendar has five back-to-back calls on Monday, so Amaka suggests moving one and adding a lunch break.

A simple tool helps: a **look-ahead** each Friday at the next two weeks of the calendar and the next three months of big dates.

#### 3. The weekly priorities meeting

A short weekly meeting (often 20 to 30 minutes) keeps an executive and assistant aligned. Amaka and Grace meet every Monday at 09:30 London time. Amaka sends the agenda on Friday:

1. **Top three priorities** for the week.
2. **Decisions needed** from Grace, each with a recommendation.
3. **Calendar check**: the week ahead and anything to move.
4. **Waiting on**: replies or approvals that are holding things up.
5. **Look-ahead**: travel, events and deadlines in the next month.

![An urgent and important matrix for Grace’s week: urgent and important items Amaka puts first (a supplier cancelled for Saturday’s event); important but not urgent items are scheduled (the Dubai trip plan); urgent but less important items are handled by Amaka or delegated (routine supplier questions); and items that are neither are dropped or archived (newsletters).](/lesson-images/virtual-assistant-level-2/priority-matrix.svg)

This is the **urgent and important matrix** (often called the Eisenhower matrix). Executives often spend too much time on urgent but less important work. A good assistant protects time for **important, not urgent** work, which is where business growth usually comes from.

#### 4. Decision-ready briefings

Executives are busy. When you need a decision, make it **easy to say yes or no**. Use **BLUF**: **bottom line up front**. The first sentence says what you need.

| Weak | Decision-ready |
|---|---|
| "Hi Grace, I've been looking into venues for the Okafor launch and there are a few options with different prices and some have parking and..." | "**Decision needed by Wednesday:** I recommend booking The Glasshouse for the Okafor launch (£4,500). It fits 60 guests, has parking, and is £600 under our venue budget. Two other options are below." |

A short briefing structure:

![A decision-ready briefing: the decision needed and deadline first, then the recommendation, the options compared, the risks, and what happens next if approved.](/lesson-images/virtual-assistant-level-2/briefing-structure.svg)

**Write in plain language.** Short sentences, everyday words, the important number in bold. If Grace can decide on her phone between meetings, you've done it right.

#### 5. Managing up

**Managing up** means helping your executive work well with you. It's not about being pushy; it's about being clear:

- **Learn their preferences**: how they like updates (a daily digest, voice notes, a message), when they're at their best, and what they hate.
- **Bring solutions, not just problems**: *"The caterer cancelled. I've found two replacements; I recommend Spice Route at the same price. OK to book?"*
- **Protect their time**, even from themselves: suggest saying no to low-value meetings.
- **Ask for feedback** regularly: *"What should I do more of, or less of?"*
- **Admit mistakes quickly**, with what you've done to fix them.

#### 6. Try it yourself

1. Write a decision limits table for an executive you support (or for Grace).
2. Draft a Friday agenda for a weekly priorities meeting.
3. Sort ten tasks from a real or practice week into the urgent and important matrix.
4. Rewrite a long message as a decision-ready briefing with BLUF.

#### 7. Learn more

- [Asana: The Eisenhower matrix](https://asana.com/resources/eisenhower-matrix): urgent and important
- [Digital.gov: Plain language guide](https://digital.gov/guides/plain-language): clear writing for busy readers
- [Mind Tools: SMART goals](https://www.mindtools.com/a4wo118/meetings): setting clear weekly priorities
- [Atlassian: Team playbook](https://www.atlassian.com/team-playbook/plays): meeting and planning formats`,
          lecture_notes: `#### Key points
- Executive partners move from doing tasks to owning outcomes and anticipating needs; trust grows one level at a time.
- Agree written decision limits: what you can decide, what you suggest, what you ask about, and what you never decide.
- Anticipate with a Friday look-ahead: two weeks of calendar and three months of big dates.
- Run a short weekly priorities meeting with an agenda: priorities, decisions, calendar, waiting on and look-ahead.
- Use the urgent and important matrix; protect time for important but not urgent work.
- Write decision-ready briefings with BLUF: decision and deadline first, then recommendation, options, risks and next step.

#### Words to know
- **Decision limits:** written rules about what an assistant can decide alone.
- **Look-ahead:** a regular review of upcoming dates and deadlines.
- **BLUF:** bottom line up front; the main point in the first sentence.
- **Managing up:** helping your executive work well with you.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_v2_01_02',
          section_id: 'sec_v2_01',
          title: '1.2 Communicating on an executive’s behalf',
          type: 'article',
          summary: 'Voice guides, approval rules, RACI charts and sensitive messages.',
          implementation_tip: 'When in doubt, sign as yourself.',
          content: `### Communicating on an executive's behalf

As Grace's executive assistant, Amaka writes many messages **for** Grace: replies to clients, notes to suppliers, even some posts. Done well, this saves Grace hours. Done badly, it damages relationships Grace has spent years building.

This lesson covers writing in an executive's voice, approval rules, who does what with a **RACI** chart, and handling difficult or sensitive messages.

#### 1. "From Grace" or "from Amaka"?

There are two ways to write on someone's behalf:

| | Signed as the assistant | Signed as the executive |
|---|---|---|
| **Example** | "Hi Tom, Grace has asked me to confirm..." – *Amaka, assistant to Grace* | "Hi Tom, thanks for this. Confirmed for Friday." – *Grace* |
| **Good for** | Scheduling, logistics, follow-ups, confirmations | Personal replies where Grace has agreed the content |
| **Risk** | Low | Higher: the reader believes Grace wrote it |

Agree with your executive **which messages** you'll send in their name, and **never** pretend to be them in ways they haven't agreed. When in doubt, sign as yourself.

#### 2. Learning an executive's voice

To write like Grace, Amaka built a short **voice guide** from Grace's past emails:

![Grace’s voice guide: warm but brief; uses first names; thanks people first; one clear request per email; British spelling; signs off “Best, Grace”; never uses exclamation marks in client emails.](/lesson-images/virtual-assistant-level-2/voice-guide.svg)

AI tools can help you match a voice: give the tool a few approved examples and the voice guide, and ask for a draft. But **always** read and edit the draft yourself, and follow the approval rules below. Don't paste confidential client details into an AI tool unless your agreement with your executive allows it.

#### 3. Approval rules

Agree what can be sent straight away and what needs approval first. Amaka and Grace use three levels:

| Level | Examples | Rule |
|---|---|---|
| **Green: send** | Meeting confirmations, routine supplier replies, thank-you notes | Amaka sends and logs it in the daily digest |
| **Amber: check** | New client replies, anything with a price, polite refusals | Amaka drafts; Grace approves with a quick "OK" |
| **Red: Grace only** | Complaints, contracts, staff matters, anything legal or emotional | Amaka flags it and may prepare notes; Grace writes or calls |

Put drafts that need approval in one place (for example, a "To approve" label or a shared document) so Grace can clear them in one go.

#### 4. Who does what: the RACI chart

As Bloom Events has grown, confusion about "who's doing that?" has caused missed tasks. A **RACI chart** fixes this by listing, for each task, who is:

- **R – Responsible:** does the work.
- **A – Accountable:** owns the result and makes the final decision. There should be **only one A** for each task.
- **C – Consulted:** gives input before the work is done.
- **I – Informed:** is told about progress or the result.

![A RACI chart for the Okafor launch event: Amaka is responsible for booking the venue and managing supplier confirmations, Grace is accountable for both; the event lead is consulted on the venue; Grace is responsible and accountable for the client contract, with Amaka informed; the event lead is responsible for the run sheet on the day.](/lesson-images/virtual-assistant-level-2/raci-chart.svg)

Share the chart with everyone involved. When someone asks "who's doing this?", the answer is already written down.

#### 5. Sensitive and difficult messages

Some messages need extra care:

- **Saying no for your executive.** Be polite, brief and clear, and offer an alternative if there is one: *"Grace isn't able to join the panel this year, but she'd be glad to be considered for next year's event."*
- **Complaints.** Acknowledge quickly, don't argue, and pass to your executive if the rules say so: *"Thank you for letting us know. I've shared this with Grace, who will call you by 3 pm tomorrow."*
- **Confidential information.** Share only what's needed, only with people who need it. Double-check the recipients before sending, especially with "reply all" and autocomplete.
- **Escalation.** Agree in advance what you escalate immediately: legal threats, safety issues, a major client unhappy, or anything that could appear in the news.

**If you make a mistake**, such as an email to the wrong person, tell your executive straight away, say what happened and what you've done, and agree the next step. Hiding it always makes it worse.

#### 6. Try it yourself

1. Build a voice guide for an executive you support (or for Grace) from three or four past emails.
2. Write green, amber and red approval rules for ten common types of message.
3. Make a RACI chart for a small project with at least four tasks and four people.
4. Draft a polite "no" on your executive's behalf, with an alternative.

#### 7. Learn more

- [Asana: RACI charts](https://asana.com/resources/raci-chart)
- [Atlassian: RACI chart](https://www.atlassian.com/work-management/project-management/raci-chart)
- [Digital.gov: Plain language guide](https://digital.gov/guides/plain-language)
- [Gmail Help: Delegate and collaborate on email](https://support.google.com/mail/answer/138350): sending as or on behalf of someone`,
          lecture_notes: `#### Key points
- Agree which messages you sign as yourself and which you send in your executive’s name; when in doubt, sign as yourself.
- Build a voice guide from past emails; AI can help draft, but you edit and follow approval rules.
- Use green (send), amber (check) and red (executive only) approval rules; keep drafts in one place.
- A RACI chart shows who is Responsible, Accountable (only one), Consulted and Informed for each task.
- Handle refusals, complaints and confidential information with care; agree what to escalate; admit mistakes quickly.

#### Words to know
- **Voice guide:** notes on how someone writes, so others can match their style.
- **Approval rules:** agreed rules about which messages need checking before they’re sent.
- **RACI:** Responsible, Accountable, Consulted, Informed.
- **Escalate:** pass an issue to someone more senior quickly.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_01_03',
          section_id: 'sec_v2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_01',
              lesson_id: 'les_v2_01_03',
              question: 'Why should an assistant and executive write down decision limits?',
              options: [
                'So the executive never has to make any decisions again and can leave everything to the assistant',
                'So the assistant knows what to decide alone, what to suggest and what to ask about',
                'Because employment law in every country requires a written list of an assistant’s decisions',
                'So the assistant can approve contracts and staff changes',
              ],
              position: 1,
            },
            {
              id: 'q_v2_02',
              lesson_id: 'les_v2_01_03',
              question: 'Which is the best example of anticipating an executive’s needs?',
              options: [
                'Checking a passport’s validity weeks before an overseas trip',
                'Booking every meeting request that arrives, so the executive never misses an opportunity',
                'Reading the executive’s personal messages to stay informed',
                'Waiting to be asked before booking a flight, so you never make a booking they didn’t want',
              ],
              position: 2,
            },
            {
              id: 'q_v2_03',
              lesson_id: 'les_v2_01_03',
              question: 'In the urgent and important matrix, where does planning next quarter’s events belong?',
              options: [
                'Urgent and important: do it first, before anything else',
                'Urgent, less important: delegate it to someone else',
                'Important but not urgent: schedule it',
                'Neither: drop it',
              ],
              position: 3,
            },
            {
              id: 'q_v2_04',
              lesson_id: 'les_v2_01_03',
              question: 'What does BLUF mean in a briefing?',
              options: [
                'Budget line under figures: putting the cost of each option underneath its numbers',
                'Brief, light, useful, friendly',
                'Background, list, update, finish: the four parts of a briefing in the order they should appear',
                'Bottom line up front: the decision or main point comes first',
              ],
              position: 4,
            },
            {
              id: 'q_v2_05',
              lesson_id: 'les_v2_01_03',
              question: 'Which message is decision-ready?',
              options: [
                'Decision needed by Wednesday: I recommend The Glasshouse at £4,500, £600 under budget. Options below.',
                'Here are twelve venues I found, with their websites. Let me know what you think of them all when you have a moment, and we can go from there.',
                'Can we talk about venues sometime this month?',
                'I have been looking at lots of venues over the past two weeks and there are many different things to think about before we choose one.',
              ],
              position: 5,
            },
            {
              id: 'q_v2_06',
              lesson_id: 'les_v2_01_03',
              question: 'When is it safest to sign a message as the assistant rather than as the executive?',
              options: [
                'Never; assistants should always write as the executive so that clients feel they have personal attention',
                'For scheduling, logistics and confirmations, or whenever you’re unsure',
                'Only when the message includes a price',
                'Only when writing complaints, so the executive is protected from any difficult conversations',
              ],
              position: 6,
            },
            {
              id: 'q_v2_07',
              lesson_id: 'les_v2_01_03',
              question: 'In a RACI chart, how many people should be Accountable for each task?',
              options: [
                'At least three',
                'None; it should be shared',
                'Exactly one',
                'Everyone on the team',
              ],
              position: 7,
            },
            {
              id: 'q_v2_08',
              lesson_id: 'les_v2_01_03',
              question: 'You accidentally email a client document to the wrong person. What should you do first?',
              options: [
                'Say nothing and hope it is not noticed, because reporting it would only worry your executive',
                'Delete the sent email from your own account and carry on with the rest of the day’s work',
                'Blame the email software in the daily digest',
                'Tell your executive straight away, explain what happened and what you’ve done',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_02',
      course_id: 'crs_va_level2_73',
      title: 'Module 2: Inbox and calendar at scale',
      position: 3,
      lessons: [
        {
          id: 'les_v2_02_01',
          section_id: 'sec_v2_02',
          title: '2.1 Running a busy inbox at scale',
          type: 'article',
          summary: 'Delegated access, labels, the four Ds, filters, templates and the daily digest.',
          implementation_tip: 'Test every new filter for a week before trusting it.',
          content: `### Running a busy inbox at scale

Grace's inbox now receives about **160 emails a day**. In Level 1, Amaka sorted Grace's inbox by hand. At this volume, she needs a **system**: delegated access, a clear set of labels, filters that sort automatically, templates for common replies and a short daily digest for Grace.

#### 1. Access the right way

Amaka never uses Grace's password. Instead, Grace has given her **delegated access**: Amaka can read, organise and send email for Grace from her own login, and Grace can remove the access at any time. Gmail, Outlook and most business email systems support this. Some systems label emails sent by a delegate as "sent by Amaka on behalf of Grace"; check how yours shows it and agree with your executive what's acceptable.

Benefits of delegated access:

- The executive keeps control of their password and multi-factor authentication.
- Access can be limited and removed instantly.
- There's a record of who did what.

#### 2. A simple label system

Too many labels or folders slow you down. Amaka uses five **action labels** plus a few reference ones:

![Amaka’s inbox label system: 1 Grace to act (needs Grace’s decision), 2 Amaka doing (Amaka is handling it), 3 Waiting (waiting for someone else’s reply), 4 To approve (drafts for Grace), 5 Read later (newsletters and reports), plus reference labels for clients, suppliers and finance.](/lesson-images/virtual-assistant-level-2/inbox-labels.svg)

The goal: Grace only needs to look at **"1 Grace to act"** and **"4 To approve"**. Everything else is handled, waiting or filed.

#### 3. The four Ds

For every email, Amaka makes one of four decisions, quickly:

| Decision | What it means | Example |
|---|---|---|
| **Delete** (or archive) | No action needed | Cold sales emails, notifications |
| **Do** | Handle it now if it takes two minutes or less | Confirm a meeting time |
| **Delegate** | Pass it to the right person, or to Grace if it's hers | A staff question to the event lead |
| **Defer** | Schedule it for later, with a label and a reminder | A supplier quote to compare on Thursday |

#### 4. Filters and rules

**Filters** (Gmail) or **rules** (Outlook) sort emails automatically as they arrive. Amaka's filters:

- Newsletters and marketing → **5 Read later**, skip the inbox.
- Booking notifications from the venue system → **Reference / Bookings**, mark as read.
- Invoices from suppliers → **Reference / Finance** and **2 Amaka doing**.
- Anything from Bloom's three biggest clients → star it and keep it in the inbox.

**Test every new filter** carefully: a filter that hides the wrong emails is worse than no filter. Check the filtered labels daily for the first week.

#### 5. Templates for common replies

About a quarter of Grace's emails need a similar reply: enquiries about availability, requests for brochures, supplier confirmations. Amaka keeps **templates** (saved replies) and personalises each one before sending.

![How Grace’s 160 daily emails are handled: about 96 (60%) are filtered, archived or filed automatically; about 40 (25%) are handled by Amaka using templates and her decision limits; and about 24 (15%) need Grace.](/lesson-images/virtual-assistant-level-2/inbox-funnel.svg)

With filters handling 60% and Amaka handling 25% with templates and her decision limits, only about **15%**, around **24 emails a day**, reach Grace. That's a big change from 160.

#### 6. The daily digest

Each afternoon, Amaka sends Grace a short **digest**:

![Amaka’s daily digest for Grace: three items that need a decision, four drafts to approve, what Amaka handled today, what she’s waiting on, and tomorrow’s first meeting.](/lesson-images/virtual-assistant-level-2/daily-digest.svg)

The digest means Grace can catch up in **five minutes** and trust that nothing is lost.

#### 7. Inbox security habits

- Watch for **phishing** and **fake invoices**, which often target assistants because they handle email and payments. Check sender addresses carefully.
- Never change payment details or send money because of an email alone (more in Module 6).
- Don't forward a client's email to your personal account.
- If something looks wrong, such as unusual forwarding rules or sign-in alerts, tell your executive at once.

#### 8. Try it yourself

1. Design a label or folder system with no more than five action labels.
2. Sort 20 emails from a practice inbox using the four Ds.
3. Write three filters or rules and describe how you'd test them.
4. Write a daily digest for a busy day.

#### 9. Learn more

- [Gmail Help: Delegate and collaborate on email](https://support.google.com/mail/answer/138350)
- [Microsoft Support: Let someone else manage your mail and calendar](https://support.microsoft.com/en-us/office/allow-someone-else-to-manage-your-mail-and-calendar-41c40c04-3bd1-4d22-963a-28eafec25926)
- [Gmail Help: Create rules to filter your emails](https://support.google.com/mail/answer/6579)
- [Gmail Help: Refine searches in Gmail](https://support.google.com/mail/answer/7190): search operators for finding emails fast
- [Microsoft Support: Manage email with rules in Outlook](https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook)`,
          lecture_notes: `#### Key points
- Use delegated access, not the executive’s password; it can be limited, recorded and removed.
- Keep a short label system: Grace to act, Amaka doing, Waiting, To approve, Read later, plus reference labels.
- Make one of four decisions per email: delete, do (two minutes or less), delegate or defer.
- Filters sort automatically; test them carefully. Templates speed up common replies, but personalise each one.
- In Amaka’s system, 60% is filtered, 25% handled by her, and about 24 of 160 daily emails reach Grace.
- Send a short daily digest: decide, approve, handled, waiting and tomorrow.

#### Words to know
- **Delegated access:** permission to manage someone’s email from your own login.
- **Filter or rule:** an automatic action on emails that match conditions.
- **Template:** a saved reply you personalise before sending.
- **Daily digest:** a short summary email for the executive.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_02_02',
          section_id: 'sec_v2_02',
          title: '2.2 Calendars, time zones and meetings',
          type: 'article',
          summary: 'Calendar rules, time zones and 2027 clock changes, meeting packs and action logs.',
          implementation_tip: 'Write meeting times in every person’s zone.',
          content: `### Calendars, time zones and meetings

An executive's calendar is their most valuable resource. Grace has client meetings in London, suppliers across the UK, a new client in Dubai and a partner in New York. Amaka works from Enugu. This lesson covers protecting an executive's time, scheduling across time zones and clock changes, and making meetings worth attending.

#### 1. Protect the calendar

A calendar full of back-to-back meetings leaves no time to think, travel or deal with problems. Amaka and Grace agreed some **calendar rules**:

- **Focus time:** two mornings a week blocked for planning and proposals. Many calendars let you mark focus time so meeting invitations are declined automatically.
- **Buffers:** 15 minutes between meetings, and travel time blocked for in-person meetings.
- **Meeting-free Friday afternoons**, except for emergencies.
- **A daily limit:** no more than four meetings a day.
- **Booking links** for routine calls, so people choose from times Amaka has already approved.

When someone asks for a meeting, Amaka asks: is a meeting needed, or would an email do? Does Grace need to attend, or could someone else? How long does it really need: 15 minutes, 30 or 60?

#### 2. Scheduling across time zones

Amaka checks every cross-border meeting in all the relevant time zones. In **winter**:

| Place | Offset from UTC | When it's 13:00 in London |
|---|---|---|
| London | UTC+0 (GMT) | 13:00 |
| Enugu and Lagos | UTC+1 (WAT) | 14:00 |
| New York | UTC−5 (EST) | 08:00 |
| Dubai | UTC+4 | 17:00 |

**Finding a slot for all four places** is tight: New York's morning is Dubai's late afternoon. The overlap for a call between London, New York, Dubai and Enugu is short, around London's early afternoon, so Amaka uses a meeting planner tool to check before suggesting times.

#### 3. Watch out for clock changes

Not every country changes its clocks, and those that do change on **different dates**. In 2027:

![Clock changes in 2027: New York moves to summer time on 14 March, London on 28 March; London returns to winter time on 31 October and New York on 7 November. Between those dates, New York is 4 hours behind London instead of 5. Nigeria and Dubai don’t change their clocks.](/lesson-images/virtual-assistant-level-2/clock-changes.svg)

What this means:

- From **14 to 27 March** and from **31 October to 6 November 2027**, New York is only **4 hours** behind London, not the usual 5. A weekly "13:00 London, 08:00 New York" call becomes 09:00 in New York.
- From **28 March**, London is on BST (UTC+1), the **same time as Enugu** until 31 October.
- **Nigeria and Dubai don't change their clocks**, so their difference from London changes twice a year.

For example, a call at **13:00 London time on Wednesday 17 March 2027** is **09:00 in New York**, **14:00 in Enugu** and **17:00 in Dubai**. One week earlier, on 10 March, the same London time was 08:00 in New York.

**Tip:** when you send an invitation, write the time in **each person's zone**, or rely on the calendar invitation, which adjusts automatically. Never write just "2 pm".

#### 4. Meeting packs

Before important meetings, Amaka prepares a short **meeting pack**:

![The contents of a meeting pack: the purpose and decisions needed, the agenda with times, who’s attending and their roles, background and past notes, documents to read, and logistics such as the link or address.](/lesson-images/virtual-assistant-level-2/meeting-pack.svg)

Send the pack the day before, and keep it short. A two-page pack that gets read is better than twenty pages that don't.

#### 5. Minutes and the action log

After a meeting, what matters most is **what was decided** and **who will do what by when**. Amaka keeps a running **action log**:

![Amaka’s action log after a client meeting: four actions, each with an owner, a due date and a status. The venue deposit is overdue and highlighted, and the menu tasting is due this week.](/lesson-images/virtual-assistant-level-2/action-log.svg)

Good minutes are short:

- **Date, attendees and purpose.**
- **Decisions made**, written clearly.
- **Actions**, each with an owner and due date.
- **Open questions** for next time.

Send them within 24 hours, then use the action log in the next weekly priorities meeting.

#### 6. Try it yourself

1. Write five calendar rules for an executive you support (or for Grace).
2. Find a 30-minute slot for London, New York, Dubai and Enugu on a date in late March 2027, then on a date in April.
3. Prepare a one-page meeting pack for a client meeting.
4. Turn a set of rough meeting notes into minutes and an action log.

#### 7. Learn more

- [Google Calendar Help: Use focus time](https://support.google.com/calendar/answer/11190973)
- [Google Calendar Help: Create an appointment schedule](https://support.google.com/calendar/answer/10729749): booking links
- [timeanddate.com: Meeting planner](https://www.timeanddate.com/worldclock/meeting.html): compare time zones
- [timeanddate.com: Daylight saving time around the world](https://www.timeanddate.com/time/dst/)
- [Google Meet Help: Start or schedule a meeting](https://support.google.com/meet/answer/9302870)`,
          lecture_notes: `#### Key points
- Protect the calendar with focus time, buffers, meeting-free periods, a daily limit and booking links.
- Ask whether a meeting is needed, who must attend and how long it really needs.
- Check every cross-border meeting in each zone; write times in each person’s zone or rely on the invitation.
- 2027 clock changes: New York 14 Mar and 7 Nov; London 28 Mar and 31 Oct. New York is 4 hours behind London from 14 to 27 Mar and 31 Oct to 6 Nov.
- Nigeria and Dubai don’t change clocks; London on BST is the same time as Enugu.
- Send short meeting packs the day before; record decisions and actions with owners and dates in an action log.

#### Words to know
- **Focus time:** blocked time for deep work, protected from meetings.
- **Buffer:** a gap between meetings for travel or catching up.
- **Meeting pack:** a short briefing sent before a meeting.
- **Action log:** a running list of actions with owners, due dates and status.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_02_03',
          section_id: 'sec_v2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_09',
              lesson_id: 'les_v2_02_03',
              question: 'Why is delegated access better than using an executive’s password?',
              options: [
                'It lets the assistant change the executive’s two-step verification settings whenever the executive is travelling',
                'It means nobody can see what the assistant sends',
                'It is faster to type than a password and saves the assistant a few seconds every time they sign in each morning',
                'The executive keeps control, access can be limited and removed, and there’s a record of who did what',
              ],
              position: 1,
            },
            {
              id: 'q_v2_10',
              lesson_id: 'les_v2_02_03',
              question: 'In the four Ds, what should you do with an email that takes less than two minutes to handle?',
              options: [
                'Delete it without reading',
                'Defer it until Friday',
                'Do it now',
                'Delegate it to the executive',
              ],
              position: 2,
            },
            {
              id: 'q_v2_11',
              lesson_id: 'les_v2_02_03',
              question: 'What is the main risk of a badly made email filter?',
              options: [
                'It can hide important emails without anyone noticing',
                'It makes the inbox load more slowly on phones and older computers',
                'It sends an automatic reply to every sender, including newsletters',
                'It deletes the executive’s calendar',
              ],
              position: 3,
            },
            {
              id: 'q_v2_12',
              lesson_id: 'les_v2_02_03',
              question: 'Grace receives 160 emails a day and 15% need her. About how many is that?',
              options: [
                'About 40',
                'About 15',
                'About 24',
                'About 96',
              ],
              position: 4,
            },
            {
              id: 'q_v2_13',
              lesson_id: 'les_v2_02_03',
              question: 'What is the purpose of a daily digest?',
              options: [
                'To list the assistant’s working hours and breaks for the day, so the executive can check their timesheet',
                'To replace the weekly priorities meeting',
                'To forward every single email the executive received that day, in full, so nothing at all is ever missed',
                'To let the executive catch up quickly on decisions, approvals, what was handled and what’s waiting',
              ],
              position: 5,
            },
            {
              id: 'q_v2_14',
              lesson_id: 'les_v2_02_03',
              question: 'On Wednesday 17 March 2027, a call is at 13:00 in London. What time is it in New York?',
              options: [
                '13:00',
                '09:00',
                '08:00',
                '10:00',
              ],
              position: 6,
            },
            {
              id: 'q_v2_15',
              lesson_id: 'les_v2_02_03',
              question: 'From 28 March to 31 October 2027, how does London time compare with Enugu?',
              options: [
                'They are the same, because London is on BST (UTC+1)',
                'Enugu changes its clocks too, so it stays one hour ahead',
                'London is one hour ahead',
                'London is two hours behind',
              ],
              position: 7,
            },
            {
              id: 'q_v2_16',
              lesson_id: 'les_v2_02_03',
              question: 'What is the most important part of meeting minutes?',
              options: [
                'A complete word-for-word record of everything that every person said during the meeting',
                'The decisions made and the actions, each with an owner and due date',
                'The weather on the day of the meeting',
                'The names of people who arrived late, so it can be raised at the next meeting',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_03',
      course_id: 'crs_va_level2_73',
      title: 'Module 3: Travel, events and projects',
      position: 4,
      lessons: [
        {
          id: 'les_v2_03_01',
          section_id: 'sec_v2_03',
          title: '3.1 Planning travel',
          type: 'article',
          summary: 'Traveller profiles, official entry checks, flight times in UTC and complete itineraries.',
          implementation_tip: 'Check documents two months before any international trip.',
          content: `### Planning travel

Grace is flying to **Dubai** in November to meet Bloom's new client, *Layla*, and visit two venues. It's her first business trip outside Europe, and she's asked Amaka to plan it. Travel planning is a core executive assistant skill: one missed detail can mean a missed flight, a wasted trip or a stressed executive.

#### 1. Start with the traveller's preferences

Keep a **traveller profile** for your executive. Agree it once, update it when things change, and store it securely, because it contains personal information.

| Preference | Grace |
|---|---|
| Flights | Direct where possible; aisle seat; no departures before 07:00 |
| Hotels | Quiet room, near meetings, with a desk and reliable Wi-Fi |
| Ground transport | Booked car from the airport after long flights |
| Documents | Passport details held securely; frequent flyer numbers |
| Diet and needs | Vegetarian; no other needs |
| Budget | Economy for flights under 8 hours; agreed hotel limit per night |

#### 2. Documents and entry rules: check official sources

Passport validity, visas, health requirements and customs rules depend on the traveller's **nationality**, the **destination** and sometimes the **route**. They also change. Never rely on memory, a blog or a friend's experience.

Check:

- The **destination government's** official website.
- The **airline**, which may refuse boarding if documents aren't right.
- The **IATA Travel Centre**, which many airlines use for document rules.
- Your executive's own government's travel advice, such as the UK government's **foreign travel advice**, for safety and entry information.

Amaka checks these for Grace **two months** before the trip, so there's time to renew a passport or apply for a visa if needed. She records what she checked and the date. A VA's job is to **find and share official information**, not to give immigration advice; if the situation is complicated, the traveller should contact the embassy or an expert.

#### 3. Building the itinerary

Flight times are always shown in **local time** at each airport, which can confuse travellers. Amaka works out the real flight time:

| | Local time | In UTC |
|---|---|---|
| Depart London | Tue 9 Nov 2027, 21:30 (GMT, UTC+0) | 21:30 |
| Arrive Dubai | Wed 10 Nov, 08:25 (UTC+4) | 04:25 |
| **Flight time** | | **6 hours 55 minutes** |
| Depart Dubai | Fri 12 Nov, 09:15 (UTC+4) | 05:15 |
| Arrive London | Fri 12 Nov, 13:00 (GMT) | 13:00 |
| **Flight time** | | **7 hours 45 minutes** |

When Grace lands in Dubai at 08:25, it's **05:25 in Enugu**, so Amaka schedules a message to arrive then and plans to be online by 07:00 her time in case of problems.

![Grace’s Dubai itinerary: an overnight flight on Tuesday 9 November, arriving Wednesday morning; a rest and a client lunch on Wednesday; venue visits on Thursday; and the flight home on Friday morning, landing in London at 13:00.](/lesson-images/virtual-assistant-level-2/trip-itinerary.svg)

A good itinerary is **one document** with everything Grace needs, available offline on her phone:

- Flights: times in local time, terminal, booking reference, seat and baggage allowance.
- Hotel: address (also in the local language or script if useful), check-in time, booking reference and phone number.
- Ground transport: driver name and number, pick-up point.
- Meetings: times, addresses, contacts and the meeting packs.
- Emergency contacts: Amaka, the hotel, the airline, travel insurance and the nearest embassy or consulate.
- **Time zone note**: Dubai is 4 hours ahead of London in November.

#### 4. Plan for problems

Things go wrong on trips. Plan for them:

- **Flight delays:** know the next available flight and the airline's rebooking options.
- **Lost luggage:** a change of clothes and medicines in hand luggage.
- **Lost documents:** scanned copies stored securely, and the embassy's details.
- **Health:** travel insurance details and any medicines needed.
- **Being online:** agree how Amaka will reach Grace, and when Amaka will be available.

#### 5. Expenses and after the trip

- Agree **budgets** and what can be claimed before booking.
- Ask the traveller to photograph **receipts** daily, or forward them to a shared folder.
- After the trip, complete the **expense report** within a week, and note what to change next time in the traveller profile.

#### 6. Try it yourself

1. Create a traveller profile for an executive (or for Grace).
2. List the official sources you'd check for a trip from your country to another, and what you'd check on each.
3. Work out the real flight time for a long-haul flight using UTC.
4. Build a one-page itinerary with emergency contacts and a time zone note.

#### 7. Learn more

- [IATA Travel Centre: passport, visa and health requirements](https://www.iata.org/en/services/compliance/timatic/travel-documentation/)
- [GOV.UK: Foreign travel advice](https://www.gov.uk/foreign-travel-advice): an example of official travel advice
- [timeanddate.com: Meeting planner](https://www.timeanddate.com/worldclock/meeting.html): checking local times
- [Google Docs Help: How to use Google Docs](https://support.google.com/docs/answer/7068618): build a shareable itinerary`,
          lecture_notes: `#### Key points
- Keep a secure traveller profile with preferences, documents, needs and budget.
- Check passports, visas and health rules on official sources (destination government, airline, IATA Travel Centre) about two months ahead; don’t give immigration advice.
- Work out real flight times in UTC: London 21:30 to Dubai 08:25 is 6 h 55 min; Dubai 09:15 to London 13:00 is 7 h 45 min.
- Put everything in one offline itinerary, including emergency contacts and a time zone note.
- Plan for delays, lost luggage, lost documents and health; agree budgets and collect receipts.

#### Words to know
- **Itinerary:** a document with all the details of a trip in order.
- **Traveller profile:** a record of someone’s travel preferences and documents.
- **UTC:** Coordinated Universal Time, used to compare times across zones.
- **Expense report:** a record of trip costs with receipts.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_03_02',
          section_id: 'sec_v2_03',
          title: '3.2 Events, vendors and budgets',
          type: 'article',
          summary: 'Event plans, budgets with contingency, vendor management and run sheets.',
          implementation_tip: 'Book the venue first: everything depends on it.',
          content: `### Events, vendors and budgets

Bloom Events plans about 40 events a year, and Amaka now coordinates the admin for many of them. In this lesson she supports the **Okafor launch**: a product launch party for 60 guests in London. You'll learn how to plan an event like a project, manage a budget, work with vendors and prepare a run sheet for the day.

#### 1. An event is a project

Every event has a goal, a date that can't move, a budget and many people to coordinate. Amaka plans it in phases:

![An eight-week plan for the Okafor launch: brief and budget in week 1; venue booked in weeks 1 and 2; suppliers booked in weeks 2 to 4; invitations in weeks 3 to 5; details and run sheet in weeks 5 to 7; and the event in week 8. Booking the venue, suppliers, details and the event are on the critical path in red; invitations have some slack.](/lesson-images/virtual-assistant-level-2/event-gantt.svg)

#### 2. The budget

Grace agreed a budget of **£12,000** with the client. Amaka tracks it in a spreadsheet:

![The Okafor launch budget: venue £4,500; catering for 60 guests at £60 each, £3,600; décor £1,200; sound and lighting £900; photographer £700; a 10% contingency of £1,090; total £11,990 against a £12,000 budget.](/lesson-images/virtual-assistant-level-2/event-budget.svg)

The items add up to **£10,900**. Amaka adds a **contingency** of 10% (£1,090) for surprises, giving **£11,990**, just under the £12,000 budget. Good budget habits:

- Track **budgeted**, **quoted**, **deposit paid** and **final invoice** amounts separately.
- Get every quote **in writing**, with what's included, payment dates and the cancellation policy.
- Don't spend the contingency without the event lead's or Grace's agreement.
- Update the budget whenever something changes, not at the end.

#### 3. Working with vendors

**Vendors** (suppliers) make or break an event. Amaka's checklist for each:

- **Compare at least two quotes** for big items, on the same scope.
- **Check reviews and references**, and that they can handle the date and size.
- **Confirm in writing**: date, times, what's included, price, deposit, balance due date, cancellation terms and contact on the day.
- **Insurance and safety**: venues and suppliers may need their own insurance and safety documents; check what the venue requires.
- **Pay safely**: only pay to bank details you've confirmed, and never change them because of an email (more in Module 6).

Keep a **vendor tracker** with contacts, contract status, payment dates and on-the-day phone numbers.

#### 4. Guests and invitations

For 60 guests, a simple RSVP form that feeds a spreadsheet works well: name, organisation, dietary needs and accessibility needs. Personal data rules apply: collect only what you need, keep it secure, use it only for the event and delete it when it's no longer needed, in line with the client's privacy policy.

#### 5. The run sheet

A **run sheet** is the minute-by-minute plan for the day, shared with everyone working.

![Part of the Okafor launch run sheet: suppliers arrive at 14:00, AV check at 16:00, staff briefing at 17:30, doors open at 18:30, welcome speech at 19:15, product reveal at 19:30, close at 22:00 and suppliers out by 23:00. Each row shows who is responsible.](/lesson-images/virtual-assistant-level-2/run-sheet.svg)

Amaka can't be at the venue in London, but she plays a vital role remotely: preparing the run sheet, confirming every supplier the day before, keeping the contact list and answering calls during the event.

#### 6. After the event

- Pay final invoices on time, matched against quotes.
- Send thank-you notes to suppliers and the client.
- Collect feedback and photos (with permission for any use).
- Write a short **lessons learned** note: what went well, what to change.

#### 7. Try it yourself

1. Plan a small event in phases with a Gantt chart.
2. Build an event budget with a 10% contingency and check it fits the total.
3. Write a vendor confirmation checklist.
4. Draft a run sheet for a two-hour event, with an owner for every line.

#### 8. Learn more

- [Atlassian: Project management basics](https://www.atlassian.com/agile/project-management)
- [Trello: Guide](https://trello.com/guide): boards for event tasks and vendors
- [Google Docs Help: Create a dropdown list](https://support.google.com/docs/answer/186103): status columns in your budget tracker
- [Asana: RACI charts](https://asana.com/resources/raci-chart): who does what on event day`,
          lecture_notes: `#### Key points
- Plan an event like a project in phases; the venue comes first because everything depends on it.
- Okafor budget: items total £10,900, plus 10% contingency (£1,090) = £11,990 against £12,000.
- Track budgeted, quoted, deposit and final amounts separately; get quotes in writing; don’t spend contingency without agreement.
- Compare vendor quotes, check references, confirm everything in writing and pay only to confirmed bank details.
- Collect only the guest data you need and protect it.
- A run sheet gives minute-by-minute timings with an owner for every line; finish with invoices, thanks and lessons learned.

#### Words to know
- **Vendor:** a supplier of goods or services for an event.
- **Contingency:** money set aside for unexpected costs.
- **Run sheet:** a detailed timetable for an event day.
- **RSVP:** a reply to an invitation saying whether someone will attend.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_03_03',
          section_id: 'sec_v2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_17',
              lesson_id: 'les_v2_03_03',
              question: 'Where should you check visa and passport rules for an executive’s trip?',
              options: [
                'A travel forum where people share their own recent experiences of entering the same country',
                'Official sources such as the destination government, the airline and the IATA Travel Centre',
                'The executive’s memory of a past trip to the same place, if there were no problems then',
                'A hotel booking website’s reviews',
              ],
              position: 1,
            },
            {
              id: 'q_v2_18',
              lesson_id: 'les_v2_03_03',
              question: 'Why does Amaka check documents about two months before the trip?',
              options: [
                'Because airlines only accept document checks made exactly two months before departure',
                'So she can cancel the trip if prices rise',
                'Because visas are always free if they are requested at least two months ahead',
                'So there is time to renew a passport or apply for a visa if needed',
              ],
              position: 2,
            },
            {
              id: 'q_v2_19',
              lesson_id: 'les_v2_03_03',
              question: 'Grace departs London at 21:30 GMT and lands in Dubai at 08:25 local time (UTC+4) the next day. How long is the flight?',
              options: [
                '11 hours',
                '10 hours 55 minutes',
                '6 hours 55 minutes',
                '4 hours 25 minutes',
              ],
              position: 3,
            },
            {
              id: 'q_v2_20',
              lesson_id: 'les_v2_03_03',
              question: 'What should a good itinerary include?',
              options: [
                'The assistant’s personal plans for the week, so the traveller knows when the assistant is free to help them',
                'Flights, hotel, transport, meetings, emergency contacts and a time zone note, available offline',
                'Only the flight numbers and departure times, because the traveller can look up everything else on the day',
                'Every email about the trip, pasted in full',
              ],
              position: 4,
            },
            {
              id: 'q_v2_21',
              lesson_id: 'les_v2_03_03',
              question: 'The Okafor event items total £10,900. What is a 10% contingency?',
              options: [
                '£109',
                '£1,200',
                '£1,090',
                '£10,900',
              ],
              position: 5,
            },
            {
              id: 'q_v2_22',
              lesson_id: 'les_v2_03_03',
              question: 'Why should you track quoted, deposit and final invoice amounts separately?',
              options: [
                'So you always know what has been agreed, paid and is still due',
                'So the contingency can be spent early',
                'So the event looks more expensive to the client and the budget can be increased',
                'Because vendors require businesses to keep three separate spreadsheets for every event',
              ],
              position: 6,
            },
            {
              id: 'q_v2_23',
              lesson_id: 'les_v2_03_03',
              question: 'What should a vendor confirmation include?',
              options: [
                'Date, times, what’s included, price, deposit, balance date, cancellation terms and a contact on the day',
                'The client’s guest list with phone numbers',
                'A promise to pay whatever the vendor asks for on the day, so they are never tempted to cancel at the last minute',
                'Only the vendor’s company name and website, because the details can be agreed by phone on the day of the event',
              ],
              position: 7,
            },
            {
              id: 'q_v2_24',
              lesson_id: 'les_v2_03_03',
              question: 'What is a run sheet?',
              options: [
                'The final invoice from the venue, showing every cost for the day of the event',
                'A record of how far each supplier travelled',
                'A list of the guests who did not reply to the invitation, so they can be chased',
                'A minute-by-minute plan for the event day with an owner for each item',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_04',
      course_id: 'crs_va_level2_73',
      title: 'Module 4: Specialist services',
      position: 5,
      lessons: [
        {
          id: 'les_v2_04_01',
          section_id: 'sec_v2_04',
          title: '4.1 Customer support and help desks',
          type: 'article',
          summary: 'Tickets, tags, priorities, SLAs, saved replies, escalation and support metrics.',
          implementation_tip: 'Fix the biggest cause of tickets, not just the tickets.',
          content: `### Customer support and help desks

Marcus, the coach in New York, has an online course community of about **1,200 members**. Members email with questions about logins, payments, course content and live calls. Marcus was answering them himself at night. Now Amaka runs his **support desk**: $600 a month for up to 40 hours.

Customer support is a valuable specialist service. This lesson covers help desk tools, tickets, response targets, saved replies and the numbers that show how well support is going.

#### 1. From inbox to help desk

When support emails go to a personal inbox, things get lost: two people answer the same email, or nobody does. A **help desk** tool (such as Freshdesk, Zendesk, Help Scout or a shared inbox) turns each message into a **ticket** with a status, an owner and a history.

![The life of a support ticket: a customer writes in; the ticket is created and tagged; it’s assigned and given a priority; the agent replies; it waits for the customer if needed; it’s solved; and finally closed, with feedback collected.](/lesson-images/virtual-assistant-level-2/ticket-lifecycle.svg)

Most help desks have a free plan or trial for small teams. Many work with email alone, so customers don't need to learn anything new.

#### 2. Tags and priorities

Amaka tags every ticket so patterns show up:

| Tag | Example | Usually |
|---|---|---|
| **Login** | "I can't sign in" | Quick fix with a saved reply |
| **Billing** | "I was charged twice" | Check the payment system; refunds follow Marcus's policy |
| **Content** | "Where is the week 3 worksheet?" | Point to the right page |
| **Live calls** | "What time is Thursday's call?" | Give the time in the member's time zone |
| **Feedback** | "I loved module 2" | Thank them and pass to Marcus |

And sets a **priority**:

- **Urgent:** a member can't access something they paid for, or a live call link is broken just before it starts.
- **High:** billing problems.
- **Normal:** most questions.
- **Low:** suggestions and feedback.

#### 3. Response targets (SLAs)

A **service level agreement (SLA)** is a promise about response times. Amaka and Marcus agreed:

| Priority | First response | Solved within |
|---|---|---|
| Urgent | 2 hours (during support hours) | Same day |
| High | 8 hours | 2 working days |
| Normal | 24 hours | 3 working days |

**Support hours** must be clear: Amaka covers **09:00 to 17:00 Enugu time, Monday to Friday**, which is 03:00 to 11:00 in New York in winter. Members see an auto-reply that says when to expect an answer. Marcus covers the urgent cases on weekends himself.

#### 4. Saved replies (macros)

About 60% of Marcus's tickets are the same ten questions. Amaka writes **saved replies** (often called **macros** or **canned responses**) for each one:

![A support conversation: a member says they can’t log in after changing their email; Amaka replies warmly with the exact steps to reset access; the member confirms it worked; Amaka closes the ticket with a link to the help page.](/lesson-images/virtual-assistant-level-2/support-chat.svg)

Good saved replies:

- Use the customer's **name** and answer their **exact** question.
- Give **numbered steps** for anything with more than one action.
- Are written in **plain language** and checked every month, because products change.
- Are always **read and personalised** before sending. A wrong canned answer is worse than a slow one.

Turn your best answers into a **help centre** (FAQ pages) so members can solve common problems themselves.

#### 5. Escalation and difficult customers

Some tickets need Marcus or another expert. Amaka's **escalation rules**:

- Refund requests outside the published policy.
- Anything about a member's safety, health or a legal threat.
- Complaints about Marcus personally, or public complaints on social media.
- Technical faults affecting many members.

For angry customers, a simple approach works: **acknowledge** the feeling, **apologise** for the experience (without blaming anyone), **act** with a clear next step and a time, and **follow up**. Never argue, and never promise what you can't deliver.

#### 6. Support metrics

Each Friday, Amaka sends Marcus a short report:

![A weekly support dashboard: 186 tickets this week; median first response 3.2 hours; 94% solved within target; customer satisfaction 4.7 out of 5; with a bar chart of tickets by tag showing login problems are the largest group.](/lesson-images/virtual-assistant-level-2/support-dashboard.svg)

| Metric | What it tells you |
|---|---|
| **Ticket volume** by tag | What members struggle with most |
| **First response time** | How long members wait for a person |
| **Resolution time** | How long problems take to fix |
| **Within target (%)** | How often SLAs are met |
| **Customer satisfaction (CSAT)** | A short rating after each ticket |

The most useful insight in this report: **64 of 186 tickets** (about 34%) were login problems. Amaka suggests a clearer login help page and a short video. Fixing the cause is better than answering the same question forever.

#### 7. Try it yourself

1. Write five tags and a priority rule for a business you know.
2. Write an SLA table with support hours in two time zones.
3. Write three saved replies for common questions.
4. Design a weekly support report with four metrics and one suggestion.

#### 8. Learn more

- [Freshdesk Support](https://support.freshdesk.com): an example help desk with a free plan and guides
- [Digital.gov: Plain language guide](https://digital.gov/guides/plain-language): clear support replies
- [Mailchimp Help](https://mailchimp.com/help/): an example of a well-organised help centre`,
          lecture_notes: `#### Key points
- A help desk turns messages into tickets with a status, owner and history, so nothing is lost or answered twice.
- Tag tickets to spot patterns, and set priorities: urgent, high, normal, low.
- SLAs set first response and resolution targets; make support hours clear in each time zone.
- Saved replies (macros) speed up common answers; personalise each one and review them monthly.
- Escalate refunds outside policy, safety or legal issues, public complaints and wide technical faults.
- Report volume by tag, first response, resolution, within target and CSAT; fix the biggest causes (Marcus: 64 of 186 tickets were logins).

#### Words to know
- **Ticket:** a support request tracked in a help desk.
- **SLA:** a service level agreement; a promise about response and resolution times.
- **Macro or saved reply:** a reusable answer to a common question.
- **CSAT:** customer satisfaction score, usually a short rating after a ticket.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_04_02',
          section_id: 'sec_v2_04',
          title: '4.2 Bookkeeping admin',
          type: 'article',
          summary: 'Limits, paying suppliers, getting paid, receipts and the monthly bank reconciliation.',
          implementation_tip: 'Never plug a gap in a reconciliation with a made-up entry.',
          content: `### Bookkeeping admin

Many small businesses need help keeping their money records tidy, and it's a common specialist service for experienced VAs. For Bloom Events, Amaka handles **bookkeeping admin**: supplier invoices, receipts, preparing payments for Grace to approve, chasing late client payments and a monthly bank reconciliation. Grace's **accountant** prepares the accounts and tax returns.

This lesson covers what bookkeeping admin includes, where its limits are, and how to do it accurately.

#### 1. Know your limits

![What a VA does and doesn’t do in bookkeeping: a VA records invoices and receipts, prepares payments for approval, chases late payments and reconciles the bank; the business owner approves payments; the accountant gives tax advice and prepares accounts and returns.](/lesson-images/virtual-assistant-level-2/bookkeeping-limits.svg)

Agree the limits in writing. If a question is about tax, VAT, payroll law or accounts, the answer is: *"That's one for your accountant."* Rules differ by country, and mistakes can cost a business money.

#### 2. Accounts payable: paying suppliers

**Accounts payable** means money the business owes. Amaka's process:

![The supplier payment process: the invoice arrives; it’s checked against the quote or order; it’s recorded with its due date; a payment is prepared; Grace approves; the payment is made; and the receipt is filed.](/lesson-images/virtual-assistant-level-2/payables-flow.svg)

**Checks for every invoice:**

- Does it match the **quote or order**: items, quantities and price?
- Is it from a **known supplier**, with the usual bank details?
- Is it a **duplicate** of one already paid?
- Is the **due date** recorded so it's paid on time, but not early?

Grace approves payments in a weekly batch, using her bank's two-step approval. Amaka can see the bank account but **can't send money** herself. This is called **separation of duties**: the person who prepares a payment isn't the person who approves it.

#### 3. Accounts receivable: getting paid

**Accounts receivable** is money owed **to** the business. Bloom's events are paid in two parts: a **50% deposit** when booked and the **balance 14 days before** the event. Amaka keeps a tracker and sends polite reminders:

| When | Reminder |
|---|---|
| 7 days before due | Friendly heads-up with the invoice attached |
| On the due date | "Just a reminder that this is due today" |
| 7 days late | Firmer note, copying Grace |
| 14 days late | Grace calls the client |

#### 4. Receipts and expenses

Every expense needs a **receipt**. Amaka uses one shared folder with a clear file name for each receipt: date, supplier and amount, for example *2027-03-12 Florist £1,200.pdf*. Many bookkeeping apps can read receipts from photos or emails. Amaka still **checks every one**, because automatic reading makes mistakes with dates and amounts.

#### 5. The monthly bank reconciliation

A **bank reconciliation** checks that the business's records match the bank statement, and explains any difference.

![March bank reconciliation for Bloom Events: the bank statement shows £18,430; add a client deposit of £2,400 recorded but not yet in the bank; subtract a supplier payment of £1,250 sent but not yet cleared; the adjusted bank balance of £19,580 matches the bookkeeping records of £19,580.](/lesson-images/virtual-assistant-level-2/reconciliation.svg)

The steps:

1. Start with the **bank statement** balance at the end of the month: **£18,430**.
2. **Add** money received and recorded but not yet showing in the bank: **£2,400**.
3. **Subtract** payments made but not yet cleared: **£1,250**.
4. The **adjusted balance** is £18,430 + £2,400 − £1,250 = **£19,580**.
5. Compare it with the **balance in the records**: £19,580. They match.

If they **don't** match, look for: a payment recorded twice, a bank fee not recorded, a typo (such as 1,520 instead of 1,250), or a transaction in the wrong month. Never "plug the gap" with a made-up entry. Report anything you can't explain to Grace or the accountant.

#### 6. Month-end checklist

- All invoices and receipts recorded and filed.
- Bank reconciliation done and matching.
- Overdue client payments listed, with next steps.
- Next month's supplier payments and due dates listed.
- Questions for the accountant gathered in one note.

#### 7. Try it yourself

1. Write a "who does what" table for bookkeeping in a business you support.
2. Draw the supplier payment process with an approval step.
3. Write four payment reminders, from friendly to firm.
4. Do a reconciliation: statement £9,800; deposit not yet in the bank £600; payment not yet cleared £450; records £9,950. Do they match? (Answer: £9,800 + £600 − £450 = £9,950, so yes.)

#### 8. Learn more

- [Investopedia: Bank reconciliation](https://www.investopedia.com/terms/b/bankreconciliation.asp)
- [Investopedia: Accounts payable](https://www.investopedia.com/terms/a/accountspayable.asp)
- [Google Docs Help: Create a dropdown list](https://support.google.com/docs/answer/186103): status columns in payment trackers`,
          lecture_notes: `#### Key points
- Bookkeeping admin covers invoices, receipts, payment preparation, chasing payments and reconciliation; tax and accounts belong to the accountant.
- Check every invoice against the quote, the supplier’s usual details, duplicates and the due date.
- Separation of duties: the VA prepares payments; the owner approves and sends them.
- Track client deposits and balances, and send reminders from friendly to firm.
- File receipts with clear names; check any automatically read receipts.
- Reconciliation: £18,430 + £2,400 − £1,250 = £19,580, matching the records. Never plug a gap with a made-up entry.

#### Words to know
- **Accounts payable:** money the business owes suppliers.
- **Accounts receivable:** money owed to the business.
- **Bank reconciliation:** matching the records with the bank statement and explaining differences.
- **Separation of duties:** different people prepare and approve a payment.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_04_03',
          section_id: 'sec_v2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_25',
              lesson_id: 'les_v2_04_03',
              question: 'What is the main benefit of a help desk over a shared personal inbox?',
              options: [
                'Each message becomes a ticket with an owner, a status and a history, so nothing is lost or answered twice',
                'It removes the need for any response targets',
                'It hides customer emails from the business owner, so they are not distracted by questions and complaints',
                'It answers every customer automatically without a person, so the business never needs support staff again',
              ],
              position: 1,
            },
            {
              id: 'q_v2_26',
              lesson_id: 'les_v2_04_03',
              question: 'What does an SLA set out?',
              options: [
                'Which customers are allowed to complain, and how often they may do so',
                'The list of products the business sells',
                'The price the business charges customers for each support ticket',
                'Agreed targets for first response and resolution times',
              ],
              position: 2,
            },
            {
              id: 'q_v2_27',
              lesson_id: 'les_v2_04_03',
              question: 'What should you always do before sending a saved reply?',
              options: [
                'Add every other saved reply to the same email, in case one of them happens to help',
                'Send it as fast as possible without reading it, because speed matters more than anything else',
                'Read it, check it answers the exact question and personalise it',
                'Change the customer’s name to “Sir or Madam”',
              ],
              position: 3,
            },
            {
              id: 'q_v2_28',
              lesson_id: 'les_v2_04_03',
              question: '64 of Marcus’s 186 weekly tickets were login problems. What is the best next step?',
              options: [
                'Remove the login page from the website',
                'Improve the login help page and instructions to reduce the cause',
                'Stop answering login tickets so that members learn to solve the problem by themselves',
                'Hire three more people to answer login tickets faster, without changing anything else',
              ],
              position: 4,
            },
            {
              id: 'q_v2_29',
              lesson_id: 'les_v2_04_03',
              question: 'Which question should a VA pass to the accountant?',
              options: [
                'Whether a cost can be claimed against tax',
                'Which folder a receipt should be saved in',
                'When a client’s balance is due',
                'Whether an invoice matches the supplier’s quote',
              ],
              position: 5,
            },
            {
              id: 'q_v2_30',
              lesson_id: 'les_v2_04_03',
              question: 'What is separation of duties in payments?',
              options: [
                'Paying suppliers from two different bank accounts in case one of the accounts is frozen',
                'Letting each staff member pay their own suppliers',
                'One person prepares a payment and a different person approves it',
                'Splitting every invoice into two smaller payments, so that each one needs less checking',
              ],
              position: 6,
            },
            {
              id: 'q_v2_31',
              lesson_id: 'les_v2_04_03',
              question: 'Statement £18,430; deposit not yet in bank £2,400; payment not yet cleared £1,250. What is the adjusted bank balance?',
              options: [
                '£18,430',
                '£17,280',
                '£22,080',
                '£19,580',
              ],
              position: 7,
            },
            {
              id: 'q_v2_32',
              lesson_id: 'les_v2_04_03',
              question: 'A reconciliation is £70 out and you can’t find why. What should you do?',
              options: [
                'Add a made-up £70 entry so the numbers match and the month can be closed on time',
                'Report it to the owner or accountant and keep looking for the cause',
                'Ignore it because the amount is small and probably won’t matter to the business',
                'Delete the month’s records and start again',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_05',
      course_id: 'crs_va_level2_73',
      title: 'Module 5: Systems and automation',
      position: 6,
      lessons: [
        {
          id: 'les_v2_05_01',
          section_id: 'sec_v2_05',
          title: '5.1 SOPs and process maps',
          type: 'article',
          summary: 'Choosing processes, writing good SOPs, mapping and improving processes, and an SOP library.',
          implementation_tip: 'Could a new assistant follow it without asking you? Then it’s done.',
          content: `### SOPs and process maps

As Amaka takes on more work, she can't keep everything in her head. If she's ill, or if Bloom Events hires a second assistant, someone else must be able to do the work the same way. That's what **standard operating procedures (SOPs)** are for. In Level 1 you wrote simple SOPs. Now you'll build an **SOP library**, map processes and improve them.

#### 1. Which processes need an SOP?

Write SOPs for tasks that are **repeated**, **important** or **easy to get wrong**:

- Daily: the inbox routine and the daily digest.
- Weekly: preparing the priorities meeting and approving payments.
- Monthly: the bank reconciliation and the support report.
- Per event: booking a venue, confirming suppliers and the run sheet.
- Per new client: onboarding and access.

Start with the five tasks that take the most time or cause the most problems.

#### 2. A good SOP

![An SOP template: title and purpose; who does it and how often; tools and access needed; numbered steps with screenshots; checks and common mistakes; and the owner and last review date.](/lesson-images/virtual-assistant-level-2/sop-template.svg)

Tips:

- Write **numbered steps** that start with a verb: *"Open the vendor tracker."*
- Add **screenshots** for anything on screen, with private data hidden.
- Include **checks** ("all rows show Confirmed") and **common mistakes**.
- Give every SOP an **owner** and a **review date**, because tools and processes change.

#### 3. Process maps

A **process map** is a diagram of the steps in a process, often with **swimlanes** showing who does each step. Mapping a process often reveals waiting, duplication and unnecessary steps.

Here's how new event enquiries worked at Bloom Events **before** Amaka improved them:

![The old enquiry process: an enquiry email arrives; Amaka reads it and copies details into a spreadsheet by hand; she writes a reply from scratch; she creates a task for Grace; Grace looks up availability; and Amaka sends availability, often a day later.](/lesson-images/virtual-assistant-level-2/enquiry-before.svg)

Problems found by mapping:

- Copying details by hand is slow and causes typos.
- Writing each reply from scratch takes time.
- Waiting for Grace to check dates delays the answer by up to a day.

#### 4. Improving the process

Amaka suggested three changes:

1. An **enquiry form** on the website that collects the date, guest numbers, budget and contact details, and adds them to a spreadsheet automatically.
2. A **template reply** sent automatically, thanking the customer and saying when to expect a proposal.
3. A **shared availability calendar**, so Amaka can check dates herself without waiting for Grace.

Grace agreed. The next lesson shows how Amaka automated it.

#### 5. Organising the SOP library

- Keep SOPs in **one place** (a shared drive folder, a wiki or a tool such as Notion), with a simple index.
- Use clear names: *"Events – Confirm suppliers"*, *"Finance – Monthly reconciliation"*.
- Link SOPs from the tasks that use them.
- Review each SOP at least **every six months**, or whenever a tool changes.

A good test: could a new assistant follow the SOP **without asking you anything**? If not, improve it.

#### 6. Try it yourself

1. List ten repeated tasks and choose the five that most need SOPs.
2. Write one complete SOP using the template.
3. Map a process you do now, with the person doing each step.
4. Find three problems in your map and suggest improvements.

#### 7. Learn more

- [Notion Help: Guides](https://www.notion.com/help/guides): building a wiki or SOP library
- [Atlassian: Team playbook](https://www.atlassian.com/team-playbook/plays): process and planning exercises
- [Google Docs Help: How to use Google Docs](https://support.google.com/docs/answer/7068618)
- [Trello: Guide](https://trello.com/guide): linking SOPs to tasks`,
          lecture_notes: `#### Key points
- Write SOPs for tasks that are repeated, important or easy to get wrong; start with the five that take most time or cause most problems.
- A good SOP has a purpose, who and when, tools, numbered verb-first steps, checks, an owner and a review date.
- Process maps show steps and who does them; they reveal waiting, duplication and manual copying.
- Bloom’s old enquiry process took about 10 minutes per enquiry and replies were slow; a form, template and shared calendar fixed it.
- Keep SOPs in one place with clear names, and review them at least every six months.

#### Words to know
- **SOP:** standard operating procedure; written steps for a task.
- **Process map:** a diagram of the steps in a process.
- **Swimlane:** a lane in a process map showing who does each step.
- **SOP library:** an organised collection of SOPs.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_05_02',
          section_id: 'sec_v2_05',
          title: '5.2 No-code automation and AI',
          type: 'article',
          summary: 'Triggers and actions, the enquiry automation, choosing what to automate, testing and AI guardrails.',
          implementation_tip: 'Test every automation with fake data first.',
          content: `### No-code automation and AI

**Automation** means letting software do repeatable steps for you. With **no-code tools** such as Zapier, Make or n8n, you connect apps (forms, spreadsheets, email, task tools) using simple "when this happens, do that" rules. Combined with careful use of AI, automation can save a VA hours every week and let them offer more value.

#### 1. Triggers and actions

Every automation has:

- A **trigger**: the event that starts it, such as *"a new form response arrives"*.
- One or more **actions**: what happens next, such as *"add a row to a spreadsheet"*.
- Sometimes **conditions** (filters): *"only if the budget is over £5,000"*.

#### 2. Amaka's enquiry automation

![The new enquiry automation: a website form is submitted; a row is added to the enquiries sheet; the customer gets an automatic thank-you email; a task is created for Amaka with the date and budget; and if the budget is over £10,000, Grace gets a message straight away.](/lesson-images/virtual-assistant-level-2/enquiry-automation.svg)

**The time saved.** Amaka used to spend about 10 minutes per enquiry. With the automation, it's about 4, so she saves about **6 minutes** each time. Bloom gets about **40 enquiries a week**:

- 6 minutes × 40 = **240 minutes**, or **4 hours a week**.
- Over 48 working weeks, that's **192 hours a year**.

Customers also get an instant reply instead of waiting up to a day. Amaka uses the saved time for higher-value work, such as preparing proposals.

#### 3. Choosing what to automate

Good candidates are tasks that are:

- **Frequent** (daily or weekly).
- **Rule-based**: the same steps every time.
- **Low-risk** if something goes wrong once.

Be careful with anything that **sends money**, **deletes data**, **emails many people** or **changes permissions**. Keep a person in the loop for those.

![A matrix for deciding what to automate: frequent and low-risk tasks are good to automate (adding form responses to a sheet); frequent but high-risk tasks are automated with a human check (preparing payments for approval); rare and low-risk tasks can use a template or checklist; and rare, high-risk tasks are kept manual (changing bank details).](/lesson-images/virtual-assistant-level-2/automate-or-not.svg)

#### 4. Testing and maintaining automations

- **Test with fake data first**, never with real customers or a client's live account.
- Turn on **error notifications**, so you know when an automation fails.
- **Document** each automation in the SOP library: what it does, which accounts it uses and who owns it.
- **Check monthly** that it still works, especially after a tool changes.
- Use the **client's accounts**, not your personal ones, so the business keeps its automations if you leave.

Free plans usually limit how many tasks run each month. Check the limits before building something important.

#### 5. AI with guardrails

AI tools can help a VA work faster: drafting replies, summarising long email threads, cleaning up meeting notes, suggesting spreadsheet formulas or sorting enquiries. But they also make mistakes, and they can expose client data if used carelessly.

![Guardrails for using AI as a VA: only use tools the client has approved; don’t paste confidential or personal data unless allowed; check every fact, number and name; a person approves anything sent to customers; and keep a note of where AI is used.](/lesson-images/virtual-assistant-level-2/ai-guardrails.svg)

Good uses for Amaka:

- **Summarise** a long supplier email thread into five bullet points for Grace.
- **Draft** a first reply in Grace's voice, using the voice guide, then edit it.
- **Turn** rough meeting notes into minutes and an action log, then check them against what was agreed.
- **Suggest** a spreadsheet formula, then test it on a few rows.

Not good uses: making decisions about money or people, giving legal or tax answers, or sending messages without review.

#### 6. Try it yourself

1. List five repeated tasks and place them on the "should you automate it?" matrix.
2. Design one automation with a trigger, a condition and two actions, and work out the time it saves each year.
3. Write a test plan with fake data for your automation.
4. Write AI guardrails for a client, in five lines.

#### 7. Learn more

- [Zapier: Learn](https://zapier.com/learn): guides to automation
- [n8n documentation](https://docs.n8n.io): an open-source automation tool
- [Google Docs Help: Create a form](https://support.google.com/docs/answer/87809)
- [Google Docs Help: Gemini in Google Sheets](https://support.google.com/docs/answer/6280499): AI help in spreadsheets`,
          lecture_notes: `#### Key points
- An automation has a trigger, actions and sometimes conditions; no-code tools connect apps without programming.
- Bloom’s enquiry automation saves about 6 minutes × 40 enquiries = 4 hours a week, or 192 hours over 48 weeks.
- Automate tasks that are frequent, rule-based and low-risk; keep a person in the loop for money, deletions, mass emails and permissions.
- Test with fake data, turn on error alerts, document automations, check them monthly and use the client’s accounts.
- AI guardrails: approved tools only, no confidential data unless allowed, check everything, a person approves what’s sent, note where AI is used.

#### Words to know
- **Trigger:** the event that starts an automation.
- **Action:** a step an automation performs.
- **Condition or filter:** a rule that decides whether an automation continues.
- **Guardrail:** a rule that keeps a tool’s use safe.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_05_03',
          section_id: 'sec_v2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_33',
              lesson_id: 'les_v2_05_03',
              question: 'Which task most needs an SOP?',
              options: [
                'A monthly reconciliation that is important and easy to get wrong',
                'Reading a newsletter once',
                'Choosing what to eat for lunch each day, because it happens so often and takes some thought',
                'A one-off task that will never happen again, so it is written down once for the record',
              ],
              position: 1,
            },
            {
              id: 'q_v2_34',
              lesson_id: 'les_v2_05_03',
              question: 'How should SOP steps be written?',
              options: [
                'Only as a long video with no written steps, because people prefer watching to reading',
                'As one long paragraph with no breaks, so the whole process can be read in one go',
                'In technical jargon so experts feel at home',
                'Numbered, starting with a verb, with screenshots where useful',
              ],
              position: 2,
            },
            {
              id: 'q_v2_35',
              lesson_id: 'les_v2_05_03',
              question: 'What is a good test of an SOP?',
              options: [
                'It has never been changed since it was written',
                'Only its author can understand it, which keeps the process confidential and secure',
                'A new assistant can follow it without asking you anything',
                'It is longer than ten pages, which shows that every possible detail has been included',
              ],
              position: 3,
            },
            {
              id: 'q_v2_36',
              lesson_id: 'les_v2_05_03',
              question: 'What does mapping a process often reveal?',
              options: [
                'The exact salary and bonus of everyone involved in the process, step by step',
                'Waiting, duplication and manual steps that could be improved',
                'Nothing useful for small businesses',
                'Which customers are most likely to complain about the business next month',
              ],
              position: 4,
            },
            {
              id: 'q_v2_37',
              lesson_id: 'les_v2_05_03',
              question: 'An automation saves 6 minutes per enquiry, with 40 enquiries a week. How much time is saved over 48 weeks?',
              options: [
                '192 hours',
                '96 hours',
                '240 hours',
                '40 hours',
              ],
              position: 5,
            },
            {
              id: 'q_v2_38',
              lesson_id: 'les_v2_05_03',
              question: 'Which task should you keep manual rather than automate?',
              options: [
                'Sending a thank-you email after an enquiry',
                'Adding form responses to a spreadsheet',
                'Creating a task from a new booking',
                'Changing a supplier’s bank details',
              ],
              position: 6,
            },
            {
              id: 'q_v2_39',
              lesson_id: 'les_v2_05_03',
              question: 'How should you test a new automation?',
              options: [
                'By switching it on straight away for all customers and watching closely to see what happens',
                'By asking customers to report any problems they notice after the automation goes live',
                'With fake data first, never on real customers or a client’s live account',
                'Testing isn’t needed if the tool is popular',
              ],
              position: 7,
            },
            {
              id: 'q_v2_40',
              lesson_id: 'les_v2_05_03',
              question: 'Which is a safe use of AI for a VA?',
              options: [
                'Pasting confidential client data into any free tool',
                'Summarising a long email thread, then checking the summary',
                'Sending AI replies to customers without reading them, to save time',
                'Deciding which staff member should be let go, based on their emails',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_06',
      course_id: 'crs_va_level2_73',
      title: 'Module 6: Running a senior VA service',
      position: 7,
      lessons: [
        {
          id: 'les_v2_06_01',
          section_id: 'sec_v2_06',
          title: '6.1 Packages, onboarding and reporting',
          type: 'article',
          summary: 'Packaging services, onboarding a new executive, monthly reports, reviews and offboarding.',
          implementation_tip: 'Report outcomes, not just hours.',
          content: `### Packages, onboarding and reporting

Amaka now works like a senior VA: she has two retainer clients, clear services and regular reports. This lesson covers how to **package** executive and specialist services, **onboard** a new executive smoothly and **report** your value so clients stay.

#### 1. Packaging your services

Clients find packages easier to understand and budget for than an hourly rate. Amaka's packages:

![Amaka’s packages: Executive Support at £960 a month for up to 60 hours, covering inbox, calendar, travel, events admin and bookkeeping admin; and a Support Desk at $600 a month for up to 40 hours, covering tickets, saved replies, the help centre and a weekly report.](/lesson-images/virtual-assistant-level-2/va-packages.svg)

Each package states:

- **What's included** and what isn't.
- **Hours**, and what happens if they run out (extra hours at an agreed rate, agreed in advance).
- **Working hours and response times**, in the client's time zone.
- **Payment terms**: for example, paid monthly in advance.
- **Notice period**: for example, 30 days to end the agreement.

A written **agreement** covers these, plus confidentiality and data protection. For pricing and contracts in more depth, see [Freelancing Level 2](/courses/freelancing-level-2).

#### 2. Onboarding a new executive

The first two weeks with a new executive set the tone. Amaka uses a checklist:

![The first two weeks with a new executive: day 1 kick-off call and preferences; days 2 and 3 access set-up with delegated accounts and a password manager; week 1 shadowing and decision limits; week 2 taking over the inbox and calendar; and day 14 a review.](/lesson-images/virtual-assistant-level-2/onboarding-timeline.svg)

**Kick-off questions** to ask:

- What are your top three goals for the next three months?
- What takes your time that you'd love to hand over?
- How do you like updates, and how often?
- Who are your most important contacts?
- What should I never do without asking?

**Access, the safe way:** ask for **delegated access** or individual accounts rather than shared passwords. Where a shared login can't be avoided, use a **password manager** with sharing, so you never see or send passwords in plain text. Keep a list of every system you can access; you'll need it when you leave.

#### 3. Reporting your value

A short **monthly report** reminds clients what they're paying for:

![Amaka’s March report for Grace: 56 of 60 hours used; 3,410 emails handled with 15% reaching Grace; 2 events supported; 23 supplier invoices processed; the enquiry automation saved about 16 hours; and next month’s focus is the Dubai trip.](/lesson-images/virtual-assistant-level-2/monthly-report.svg)

Include:

- **Hours used** against the package, by area.
- **Outcomes**, not just activity: "2 events delivered with every supplier confirmed", "automation saved about 16 hours".
- **Problems** and how they were solved.
- **Next month's focus**, and any suggestions.

The 16 hours come from the enquiry automation: about **4 hours a week** over the 4 weeks of March.

#### 4. Reviewing and growing the relationship

Every three months, Amaka asks Grace for a **review**: what's working, what isn't and what Grace would like to hand over next. Good reviews often lead to **more responsibility** and a **higher package**. Ask for a short testimonial when the client is happy.

#### 5. Offboarding

When an engagement ends, leave things tidy:

- Hand over **SOPs**, documents and any automations.
- **Remove your access** from every system on your list, and ask the client to confirm.
- Return or delete client data as your agreement says.
- Ask for feedback and, if appropriate, a reference.

#### 6. Try it yourself

1. Write one package with what's included, hours, working hours, payment terms and notice.
2. Write ten kick-off questions for a new executive.
3. Design a monthly report with four numbers and one chart.
4. Write an offboarding checklist.

#### 7. Learn more

- [Gmail Help: Delegate and collaborate on email](https://support.google.com/mail/answer/138350): safe access for onboarding
- [Google Account Help: 2-Step Verification](https://support.google.com/accounts/answer/185839)
- [Atlassian: Project management basics](https://www.atlassian.com/agile/project-management): planning the onboarding`,
          lecture_notes: `#### Key points
- Packages state what’s included, hours, extra hours, working hours, response times, payment terms and notice.
- Amaka’s packages: Executive Support £960 for 60 hours (£16/h); Support Desk $600 for 40 hours ($15/h).
- Onboard over two weeks: kick-off, safe access, shadowing and decision limits, take-over, then a review.
- Use delegated access or a password manager; keep a list of every system you can access.
- Monthly reports show hours, outcomes, problems and next month’s focus; the automation saved about 16 hours in March.
- Review quarterly; offboard by handing over SOPs and removing all access.

#### Words to know
- **Retainer:** a regular monthly arrangement for agreed work.
- **Onboarding:** setting up a new client relationship.
- **Offboarding:** ending one tidily, including removing access.
- **Password manager:** a tool that stores and shares passwords securely.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_06_02',
          section_id: 'sec_v2_06',
          title: '6.2 Access, data and trust',
          type: 'article',
          summary: 'Least privilege, data protection, business email compromise, incidents and confidentiality.',
          implementation_tip: 'Confirm every new payment by phone on a number you already have.',
          content: `### Access, data and trust

Executive assistants are trusted with email, calendars, documents, money and personal information. That makes them a **target**: scammers know that tricking an assistant can be easier than tricking an executive. This lesson covers protecting access, handling personal data properly, stopping payment fraud and keeping confidences.

#### 1. Least privilege

**Least privilege** means having only the access you need for your work, and no more. For Amaka:

| System | Amaka's access | Why |
|---|---|---|
| Grace's email and calendar | Delegated access | Needed daily |
| Bank account | View only | To reconcile; Grace approves payments |
| Accounting app | Add and edit bills | To record invoices |
| Website admin | None | Not part of her role |
| Staff records | None | Confidential; not needed |

Review access every few months and remove what's no longer needed. Turn on **two-step verification** on every account, and use a password manager for unique, strong passwords.

#### 2. Personal data and the law

Assistants handle personal data: names, emails, phone numbers, addresses, passport details, dietary and accessibility needs. Data protection laws apply in many countries, including Nigeria's **Data Protection Act 2023**, Kenya's **Data Protection Act 2019** and the EU and UK **GDPR**. The details differ, but common principles are:

- Collect only the data you **need**, for a **clear purpose**.
- Keep it **secure** and share it only with people who need it.
- Keep it **only as long as needed**, then delete it safely.
- Report any **data breach** (such as a lost laptop or an email to the wrong person) to your client straight away; they may have legal duties to act quickly.

Follow your client's policies, and ask them, or their adviser, if you're unsure what the law requires.

#### 3. Business email compromise and payment fraud

**Business email compromise (BEC)** is a scam where criminals pretend to be an executive, a supplier or a client to trick someone into paying money or sharing information. It's one of the most costly types of online fraud.

![A fake “urgent” message: someone pretending to be Grace says she’s in a meeting and needs £4,800 paid to a new supplier today, and asks Amaka not to call. Amaka replies that she’ll confirm by phone using Grace’s known number before any payment.](/lesson-images/virtual-assistant-level-2/bec-chat.svg)

**Warning signs:**

- **Urgency** and pressure: *"today", "within an hour", "the deal will fall through".*
- **Secrecy**: *"don't call", "keep this between us".*
- **New or changed bank details**, or a new supplier you've never paid.
- A sender address that's **slightly different** from the real one, or a reply-to address that doesn't match.
- Requests for **gift cards**, unusual payment methods or sensitive data.

**The rule that stops most BEC:** never make a new payment or change bank details because of an email or message alone. **Confirm by phone, using a number you already have on file**, not one in the message. Add this to your SOPs and agree it with every client, so they're never offended when you check.

#### 4. If something goes wrong

If you think you've clicked a bad link, shared a password or sent a payment by mistake:

1. **Tell your client immediately.** Speed matters most.
2. **Change passwords** and sign out of all sessions on affected accounts.
3. If money was sent, the client should **contact their bank at once**; banks can sometimes stop or recall a payment.
4. Report it as your client decides, for example to the national cyber security or fraud reporting service.
5. Afterwards, update the SOP so it doesn't happen again.

#### 5. Confidentiality and boundaries

- Don't discuss clients' business with anyone, including other clients, without permission.
- Don't post about clients on social media.
- Keep client files on the **client's** systems where possible, not your personal devices.
- Lock your screen and devices, and avoid public Wi-Fi without a VPN for client work.
- **Boundaries** protect you too: agreed working hours, response times and how to contact you urgently. Being always available leads to burnout and mistakes.

#### 6. Try it yourself

1. Write a least-privilege access table for a client.
2. List the personal data you handle and how you protect each type.
3. Write a payment verification rule for your SOPs.
4. Write a short plan for what to do in the first hour after a security mistake.

#### 7. Learn more

- [NCSC: Phishing attacks: defending your organisation](https://www.ncsc.gov.uk/guidance/phishing)
- [NCSC: Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online)
- [CISA: Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)
- [Nigeria Data Protection Commission](https://ndpc.gov.ng)
- [Office of the Data Protection Commissioner, Kenya](https://www.odpc.go.ke)
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- Least privilege: only the access you need; review it regularly; use two-step verification and a password manager.
- Data protection laws (Nigeria 2023, Kenya 2019, EU and UK GDPR) share principles: need, purpose, security, limited retention, prompt breach reporting.
- Business email compromise uses urgency, secrecy and changed bank details to trick assistants into paying.
- Never pay or change bank details from a message alone; confirm by phone on a number already on file.
- After a mistake: tell the client at once, change passwords, contact the bank quickly, report and update the SOP.
- Keep confidences, keep data on client systems and set healthy working boundaries.

#### Words to know
- **Least privilege:** having only the access needed for your role.
- **Business email compromise (BEC):** a scam impersonating someone trusted to steal money or data.
- **Data breach:** personal data lost, stolen or shared with the wrong people.
- **Two-step verification:** a second check, such as a code, when signing in.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_06_03',
          section_id: 'sec_v2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_v2_41',
              lesson_id: 'les_v2_06_03',
              question: 'What should a VA package state clearly?',
              options: [
                'What’s included, hours, extra hours, working hours, payment terms and notice period',
                'Only the monthly price, because clients find any other details confusing and off-putting',
                'The VA’s personal home address and family details, so the client can trust who they are hiring',
                'That the VA will be available at any hour',
              ],
              position: 1,
            },
            {
              id: 'q_v2_42',
              lesson_id: 'les_v2_06_03',
              question: 'Amaka’s Executive Support package is £960 a month for up to 60 hours. What is the hourly rate?',
              options: [
                '£12',
                '£20',
                '£18',
                '£16',
              ],
              position: 2,
            },
            {
              id: 'q_v2_43',
              lesson_id: 'les_v2_06_03',
              question: 'What is the safest way to get access to a new executive’s accounts?',
              options: [
                'Write the passwords on a sticky note next to your screen, so you never forget any of them',
                'Use one shared password for every system',
                'Ask them to email you all their passwords in one message, so you have everything in a single place',
                'Delegated access or individual accounts, with a password manager where sharing is unavoidable',
              ],
              position: 3,
            },
            {
              id: 'q_v2_44',
              lesson_id: 'les_v2_06_03',
              question: 'What makes a monthly report most persuasive?',
              options: [
                'Complaints about the client’s habits',
                'A long list of every single email opened and every file viewed during the month',
                'Outcomes such as time saved and events delivered, not just activity',
                'Only the total number of hours worked, with no other detail or explanation',
              ],
              position: 4,
            },
            {
              id: 'q_v2_45',
              lesson_id: 'les_v2_06_03',
              question: 'What does least privilege mean?',
              options: [
                'Having only the access you need for your work, and no more',
                'Never having any access at all',
                'Sharing one login among the whole team so access is easy to manage',
                'Having admin access to every system just in case it is ever needed',
              ],
              position: 5,
            },
            {
              id: 'q_v2_46',
              lesson_id: 'les_v2_06_03',
              question: 'Which is a warning sign of business email compromise?',
              options: [
                'A meeting invitation from a known colleague for the usual weekly call',
                'Urgent pressure to pay a new supplier and a request not to call',
                'A routine invoice from a regular supplier that matches the agreed quote',
                'A newsletter from a supplier you subscribe to',
              ],
              position: 6,
            },
            {
              id: 'q_v2_47',
              lesson_id: 'les_v2_06_03',
              question: 'An email says a supplier’s bank details have changed. What should you do?',
              options: [
                'Call the phone number given in the email',
                'Reply to the same email and ask the sender to confirm that it is genuine',
                'Confirm by phone using a number already on file before any payment',
                'Update the details in the system and pay the next invoice as normal',
              ],
              position: 7,
            },
            {
              id: 'q_v2_48',
              lesson_id: 'les_v2_06_03',
              question: 'You realise you’ve sent client data to the wrong person. What should you do first?',
              options: [
                'Wait to see if anyone notices',
                'Tell your client immediately',
                'Delete your sent folder',
                'Ask the recipient to keep quiet and say nothing',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_v2_07',
      course_id: 'crs_va_level2_73',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_v2_07_01',
          section_id: 'sec_v2_07',
          title: '7.1 Capstone: a 30-day operations plan',
          type: 'article',
          summary: 'Bring everything together in a plan for a growing business.',
          implementation_tip: 'Open with a decision-ready summary.',
          content: `### Capstone: a 30-day operations plan

It's time to bring everything together. Grace has just won **three new corporate clients**, and Bloom Events expects about **50% more events** in the next quarter. Grace asks Amaka for a **30-day operations plan** to keep everything running smoothly, and to show where Amaka can take on more.

Your task: write a 30-day operations plan for Bloom Events, or for a real business you support (with its permission, and with private details removed).

#### 1. What the plan should include

![The parts of the 30-day operations plan: goals and priorities; inbox and calendar system; travel and events; support and bookkeeping; SOPs and automations; access and security; reporting; and a week-by-week timeline.](/lesson-images/virtual-assistant-level-2/capstone-plan.svg)

#### 2. A week-by-week timeline

![A six-week Gantt chart for the plan: review and goals in week 1; inbox and calendar changes in weeks 1 and 2; SOPs in weeks 2 to 4; the automation in weeks 3 and 4; the access review in week 2; and the first monthly report and review in weeks 5 and 6.](/lesson-images/virtual-assistant-level-2/capstone-gantt.svg)

#### 3. Step by step

**Step 1: Goals and limits.** Write the top three goals for the next 30 days (for example, "every new client onboarded within a week") and update the decision limits table for the extra work.

**Step 2: Inbox and calendar.** With 50% more events, Grace's email will grow from about 160 to about **240 a day**. If 15% still reach Grace, that's about **36 a day**, up from 24. Plan new filters, templates and labels to bring that number back down, and calendar rules to protect Grace's focus time.

**Step 3: Events and travel.** List the next quarter's events with dates, budgets and vendor status. Add a 10% contingency to each budget. Note any travel and the official checks it needs.

**Step 4: Support and bookkeeping.** Describe the month-end routine (invoices, reminders, reconciliation) and how you'll handle extra supplier invoices. If Bloom needs a help desk for corporate clients, outline the tags, priorities and SLAs.

**Step 5: Systems.** Choose the five SOPs to write first and one automation to build, with the time it will save. For example, an automation that saves 5 minutes on each of 30 supplier confirmations a week saves 150 minutes, or **2.5 hours a week**.

**Step 6: Security.** Plan an access review using least privilege, and confirm the payment verification rule in writing with Grace.

**Step 7: Reporting.** Describe the monthly report: hours, outcomes, problems and next month's focus.

**Step 8: Capacity.** Your package is 60 hours a month. Estimate the hours the extra work needs. If it's more, suggest a larger package, or what to automate or drop, with numbers. For example, if the extra work needs 14 more hours a month, a 75-hour package at the same rate would be 75 × £16 = **£1,200**.

#### 4. Present it as a decision-ready briefing

Start the plan with a short **summary** using BLUF: *"Decision needed by Friday: approve this 30-day plan and a move to a 75-hour package (£1,200 a month) from next month."* Then the details.

#### 5. Check your plan

- [ ] Goals and decision limits are clear.
- [ ] Email numbers and calendar rules are worked out.
- [ ] Every event has a budget with contingency and vendor status.
- [ ] The month-end routine is written down.
- [ ] Five SOPs and one automation are chosen, with time saved.
- [ ] Access and payment rules are covered.
- [ ] A reporting plan and a capacity estimate are included.
- [ ] It opens with a decision-ready summary.

#### 6. Learn more

- [Atlassian: Project management basics](https://www.atlassian.com/agile/project-management): planning the 30 days
- [Trello: Guide](https://trello.com/guide): a board for the plan
- [Digital.gov: Plain language guide](https://digital.gov/guides/plain-language): writing the summary`,
          lecture_notes: `#### Key points
- The capstone is a 30-day operations plan for a growing business, opening with a decision-ready summary.
- Include goals and limits, inbox and calendar, events and travel, support and bookkeeping, SOPs and automation, security, reporting and a timeline.
- Work out the numbers: 240 emails × 15% = 36 reaching Grace; 5 minutes × 30 confirmations = 2.5 hours a week saved.
- Estimate capacity against the package: a 75-hour package at £16 = £1,200 a month.

#### Words to know
- **Operations plan:** a plan for running the day-to-day work of a business.
- **Capacity:** how much work can be done in the time available.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_v2_07_02',
          section_id: 'sec_v2_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the numbers and time zones before the test.',
          content: `### Course review and next steps

Well done. You've learned to give **executive and specialist support** at a senior level. This lesson reviews the key ideas before the final test and suggests what to do next.

#### 1. The big ideas

![A map of the course: executive partnership; inbox and calendar at scale; travel and events; specialist services in support and bookkeeping; systems and automation; and running a trusted senior VA service.](/lesson-images/virtual-assistant-level-2/review-map.svg)

#### 2. Quick review

| Module | Remember |
|---|---|
| **1. Executive partner** | Decision limits; Friday look-ahead; the urgent and important matrix; BLUF briefings; green, amber and red approvals; one Accountable person in a RACI |
| **2. Inbox and calendar** | Delegated access, never passwords; five action labels; the four Ds; tested filters; a daily digest; focus time and buffers; the 2027 clock changes (New York 4 hours behind London from 14 to 27 March and 31 October to 6 November) |
| **3. Travel and events** | Official sources for entry rules; flight times in UTC; one offline itinerary; budgets with 10% contingency; written vendor confirmations; run sheets |
| **4. Specialist services** | Tickets, tags, priorities and SLAs; personalised saved replies; fix the biggest causes; bookkeeping limits; separation of duties; reconciliation without plugging gaps |
| **5. Systems** | SOPs for repeated, important tasks; process maps; triggers and actions; automate frequent, low-risk tasks; test with fake data; AI guardrails |
| **6. Trusted service** | Clear packages; two-week onboarding; outcome-based reports; least privilege; confirm payments by phone on a known number; report breaches at once |

#### 3. Key numbers from the course

- Grace's inbox: 160 emails a day, 15% (about **24**) reaching Grace.
- Dubai flight: London 21:30 to Dubai 08:25 is **6 hours 55 minutes**.
- Okafor budget: £10,900 + 10% contingency £1,090 = **£11,990** against £12,000.
- Reconciliation: £18,430 + £2,400 − £1,250 = **£19,580**.
- Enquiry automation: 6 minutes × 40 a week = 4 hours a week, **192 hours** over 48 weeks.
- Executive Support: £960 for 60 hours = **£16 an hour**.

#### 4. Your next steps

- **Offer one specialist service** you enjoyed: help desk, events admin or bookkeeping admin. Build a small portfolio example for it.
- **Turn your capstone** into a sample document you can show prospective clients, with private details removed.
- **Keep learning**: [No-Code AI Automation](/courses/no-code-ai-automation) for deeper automation, [Excel and Google Sheets Level 2](/courses/excel-and-google-sheets-level-2) for trackers and reports, [Freelancing Level 2](/courses/freelancing-level-2) for pricing and growth, and [Business Communication and Presentations](/courses/business-communication-and-presentations) for briefings and meetings.
- **Check the tools**: email, calendar, help desk and automation tools change often, so check their help pages when you use a feature.

#### 5. The final test

The final test has **30 questions** across all seven modules. You'll need **70%** to pass and earn your certificate. Read each question carefully, especially those with numbers and time zones. Good luck!`,
          lecture_notes: `#### Key points
- Review the six big areas: executive partnership, inbox and calendar, travel and events, specialist services, systems, and trusted service.
- Remember the key numbers: 24 emails to Grace, 6 h 55 min flight, £11,990 budget, £19,580 reconciliation, 192 hours saved, £16 an hour.
- Next: offer one specialist service, turn the capstone into a portfolio sample and keep learning.

#### Words to know
- **Portfolio sample:** an example of your work you can show clients, with private details removed.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
