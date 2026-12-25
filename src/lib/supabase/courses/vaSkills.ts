import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Virtual Assistant and Remote Work Skills. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const VA_SKILLS_COURSE: Course = {
  id: 'crs_virtual_assistant_55',
  instructor_id: 'usr_instructor_001',
  title: 'Virtual Assistant and Remote Work Skills',
  slug: 'virtual-assistant-and-remote-work-skills',
  description: 'Learn the practical skills to work as a virtual assistant (VA) for businesses anywhere in the world. Set up a reliable remote workspace; write clear, professional emails and updates; run video calls and team chat; manage a client’s inbox with labels, filters and triage; schedule meetings across time zones without mistakes; organise documents and shared folders; keep accurate spreadsheets and trackers; manage tasks, priorities and written procedures; track time and prepare invoices; use AI tools to work faster while checking everything; and protect client data and spot scams. Ends with a capstone week for a realistic client and a 30-question final test. No experience needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Work confidently as a virtual assistant for clients anywhere, using the tools and habits they expect.',
  duration_weeks: 4,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Professional Email & Writing',
    'Inbox & Calendar Management',
    'Scheduling Across Time Zones',
    'Documents & Shared Folders',
    'Spreadsheets & Trackers',
    'Task Management & SOPs',
    'Time Tracking & Invoicing',
    'AI Tools for Admin Work',
    'Data Protection & Scam Awareness',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/virtual-assistant-and-remote-work-skills.svg',
  is_published: true,
  created_at: '2026-12-25T18:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_virtual_assistant_55',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_vas_00',
      course_id: 'crs_virtual_assistant_55',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_vas_00_00',
          section_id: 'sec_vas_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set up a free Google or Microsoft account for practice before Module 1.',
          content: `### Welcome to Virtual Assistant and Remote Work Skills

Businesses everywhere need help with emails, calendars, documents, customers and a hundred small tasks that take up their day. A **virtual assistant (VA)** does that work remotely, often for clients in other cities or countries, from a laptop and an internet connection. It's one of the most accessible ways into remote work, and the skills (clear communication, organisation and reliability) are useful in almost any job.

This course teaches the practical skills clients expect from day one, the tools you'll use, and the habits that make a VA trusted with more work and better pay.

![Six kinds of work a virtual assistant does: inbox and email, calendar and scheduling, documents and files, customer support, research and data, and social media and admin.](/lesson-images/virtual-assistant/va-tasks.svg)

#### 1. What you'll be able to do by the end

- Explain what VAs do, how they work with clients, and set up a reliable remote workspace.
- Write clear, professional emails, messages and progress reports.
- Run video calls and use team chat well, including across time zones.
- Manage a client's inbox with labels, filters and a simple triage routine.
- Schedule meetings across time zones without mistakes, including when clocks change.
- Organise documents and shared folders, and share files with the right permissions.
- Keep accurate spreadsheets and trackers.
- Manage tasks and priorities, and write procedures others can follow.
- Track your time and prepare a clear invoice.
- Use AI tools to work faster while checking their output and protecting client information.
- Protect client data and recognise the scams that target remote workers.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No experience needed |
| **Length** | About 13 hours: 4 weeks at about 3 to 4 hours a week |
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

**A running example.** You'll follow *Amaka*, a made-up VA working from Enugu, Nigeria. Her first client is *Grace*, who runs **Bloom Events**, a small event-planning business in London. Later a second client, a coach in New York, joins. Each module adds a skill Amaka uses for her clients, and in the capstone you'll handle a realistic week of work yourself.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. The VA role** | What VAs do and how they work; your remote workspace and security basics | About 1 hour 15 minutes |
| **2. Communication** | Professional email and writing; calls, video meetings and team chat | About 1 hour 30 minutes |
| **3. Inbox and calendar** | Managing a client's inbox; scheduling across time zones | About 1 hour 45 minutes |
| **4. Documents and data** | Documents and shared folders; spreadsheets, trackers and data entry | About 1 hour 30 minutes |
| **5. Getting organised** | Tasks, priorities and SOPs; time tracking and invoices | About 1 hour 30 minutes |
| **6. AI and security** | AI tools for VA work; protecting data and avoiding scams | About 1 hour 30 minutes |
| **7. Capstone and final test** | A week as a VA for Bloom Events, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours 15 minutes |
| **Week 3** | Modules 5 and 6 | 3 hours |
| **Week 4** | The capstone, revision and the final test | 3 to 4 hours |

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

- **A computer** (laptop or desktop) with a modern browser. You can learn some of this on a phone, but VA work itself needs a computer.
- **A free Google account** (Gmail, Calendar, Drive, Docs and Sheets) to practise. Everything also works with Microsoft's free Outlook and Office for the web; differences are pointed out where they matter.
- **About 3 to 4 hours a week.** Practise each skill in your own account as you go.

> **Free route:** every tool in this course has a free version, and you can practise everything with a free Google or Microsoft account.

**Practise on your own accounts, never a real client's.** Make a practice inbox and calendar, send yourself test emails, and invite yourself to test meetings. You'll make your mistakes where they can't cost anyone anything.

#### 6. Related ReactJav courses

- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets): the spreadsheet skills clients ask for most.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): how the businesses you'll support use AI.
- [No-Code AI Automation](/courses/no-code-ai-automation): automate repetitive VA tasks.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): finding clients, pricing and running your own freelance business.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- A virtual assistant does admin, communication and organisation work remotely for businesses.
- The course covers communication, inbox and calendar, documents and data, organisation, AI and security.
- Practise with free Google or Microsoft accounts, never on a real client’s accounts.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Virtual assistant (VA):** a person who supports a business remotely with admin and organisation tasks.
- **Client:** the person or business you work for.
- **Remote work:** working from somewhere other than the employer’s office, usually online.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_vas_00_01',
          section_id: 'sec_vas_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_pre_1',
              lesson_id: 'les_vas_00_01',
              question: 'What does a virtual assistant mainly do?',
              options: [
                'Write software for big tech companies only',
                'Sell products door to door',
                'Repair computers at the client’s office',
                'Remote admin and organisation work, such as email, scheduling and documents',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_vas_pre_2',
              lesson_id: 'les_vas_00_01',
              question: 'A client in London asks for a call at 10:00 their time in January. What time is that in Lagos?',
              options: [
                '11:00',
                '16:00',
                '10:00',
                '09:00',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_vas_pre_3',
              lesson_id: 'les_vas_00_01',
              question: 'What is the main job of an email subject line?',
              options: [
                'Showing your company logo',
                'Listing everyone you copied in',
                'Telling the reader what the email is about and what is needed',
                'Greeting the reader politely',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_vas_pre_4',
              lesson_id: 'les_vas_00_01',
              question: 'What does a Gmail filter or Outlook rule do?',
              options: [
                'Translates emails into English',
                'Blocks every email from outside your country',
                'Automatically sorts or labels emails that match conditions you set',
                'Deletes old emails every night',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_vas_pre_5',
              lesson_id: 'les_vas_00_01',
              question: 'What is an SOP?',
              options: [
                'A written, step-by-step procedure for a task',
                'A video-calling app',
                'A spreadsheet formula',
                'A type of invoice',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_vas_pre_6',
              lesson_id: 'les_vas_00_01',
              question: 'A client shares a folder of contracts. What permission should you give a new freelancer who only needs to read them?',
              options: [
                'Editor',
                'Full admin access',
                'Owner',
                'Viewer',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_vas_pre_7',
              lesson_id: 'les_vas_00_01',
              question: 'Before pasting a client’s document into a public AI chatbot, what should you do?',
              options: [
                'Nothing, because AI tools never store anything',
                'Check the client allows it and remove personal or confidential details',
                'Paste it twice to get a better answer',
                'Add your password so the AI can check it',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_vas_pre_8',
              lesson_id: 'les_vas_00_01',
              question: 'A “client” sends a cheque for more than your fee and asks you to send back the difference. What is this?',
              options: [
                'A tax refund',
                'A common overpayment scam',
                'A normal way to pay a VA',
                'A bonus for good work',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_01',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 1: The VA role',
      position: 2,
      lessons: [
        {
          id: 'les_vas_01_01',
          section_id: 'sec_vas_01',
          title: '1.1 What virtual assistants do and how they work',
          type: 'article',
          summary: 'The tasks VAs do, employed and freelance work, what clients value, onboarding and working hours.',
          implementation_tip: 'Write down what you agree with each new client.',
          content: `### What virtual assistants do and how they work

Amaka has been organising her church's events and her family's business admin for years. When a friend asked her to manage the emails and bookings for a small London events company, she realised that's a job: virtual assistant. This lesson explains what VAs do, the ways they work with clients, and what makes a VA someone clients keep.

#### 1. What VAs do

VA work varies, but most of it falls into a few groups:

| Area | Typical tasks |
|---|---|
| **Inbox and email** | Sorting emails, drafting replies, following up, unsubscribing from clutter |
| **Calendar** | Booking and moving meetings, sending invites and reminders, handling time zones |
| **Documents** | Typing, formatting, proofreading, organising shared folders |
| **Customer support** | Answering enquiries, taking bookings, handling simple complaints |
| **Research and data** | Finding suppliers or venues, comparing prices, updating spreadsheets and contact lists |
| **Admin and finance support** | Preparing invoices, chasing payments, filing receipts, booking travel |
| **Social media and content** | Scheduling posts, replying to comments, simple graphics |

Many VAs start as **general VAs** doing a mix of these, then become **specialists** in one area, such as customer support, bookkeeping support, social media or executive support for a busy director. Specialists can usually charge more because their skills are deeper.

#### 2. How VAs work with clients

| | Employed remote assistant | Freelance VA |
|---|---|---|
| **Who you work for** | One employer | Several clients |
| **How you're paid** | A salary | Per hour, per task, or a monthly retainer |
| **Tools and rules** | The employer's | Often your own, plus each client's |
| **Finding work** | Apply for jobs | Find and keep your own clients |
| **Security** | More stable | More flexible, less predictable |

Some VAs work through **agencies** that find clients and take a share of the fee. A **retainer** is a fixed monthly fee for a set number of hours or tasks, which gives both sides predictability.

![Comparing two ways to work: an employed remote assistant has one employer, a salary and more stability; a freelance VA has several clients, is paid per hour or retainer, and is more flexible.](/lesson-images/virtual-assistant/work-models.svg)

Finding clients, pricing and contracts are covered in depth in [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills). This course focuses on doing the work well.

#### 3. What clients actually want

When clients describe a great VA, they rarely mention software. They say:

- **Reliable:** does what they said, when they said, without reminders.
- **Clear:** easy to understand, tells the client what they need to know without long messages.
- **Proactive:** spots problems early ("the venue's deposit is due Friday and we haven't paid") and suggests solutions.
- **Careful:** checks names, dates, amounts and time zones; one wrong date can cost a client a lot.
- **Trustworthy:** keeps information private and handles money and accounts honestly.

Software can be learned in an afternoon. These habits are what the rest of this course builds.

#### 4. Starting with a new client: onboarding

The first week with a client sets the tone. Agree these things early and write them down:

1. **Tasks and priorities:** what you'll do, and what matters most.
2. **Hours and response times:** when you work and how quickly you'll reply (for example, within 2 working hours).
3. **Communication:** which channel for what (email for formal things, chat for quick questions), and how the client wants updates.
4. **Access:** which accounts you'll use, and how access is given safely (Module 1, lesson 2).
5. **Decision limits:** what you can decide alone, and what needs the client's approval. For example, "book anything under £100; ask me before spending more".
6. **Confidentiality:** what you must keep private, and whether there's a written agreement (sometimes called an NDA, a non-disclosure agreement).

![Onboarding a new client in six steps: agree tasks and priorities, hours and response times, communication channels, safe access, decision limits, and confidentiality.](/lesson-images/virtual-assistant/onboarding.svg)

#### 5. Working hours across the world

Clients may be hours ahead or behind you. Agree **overlap hours**, when you're both working, for calls and urgent questions, and do focused work outside them. Be honest about your hours: promising to be available 24 hours a day leads to burnout and mistakes.

#### A real example

In her first call with Grace, Amaka agrees: she'll manage the Bloom Events inbox and calendar, answer client enquiries within 2 working hours, work 09:00 to 15:00 Lagos time on weekdays, send a short daily update by email, and ask before spending more than £100. Writing it down means neither of them has to guess.

#### Your turn

1. List the VA tasks from section 1 you could do today, and the ones you'd need to learn.
2. Write five onboarding questions you would ask a new client.
3. Pick one specialist area that interests you, and note why.

#### Further reading

- [Freelancing and Earning with AI Skills (ReactJav course)](/courses/freelancing-and-earning-with-ai-skills): finding clients, pricing and contracts
- [AI for Business and Small-Business Owners (ReactJav course)](/courses/ai-for-business-and-small-business-owners): how your clients use AI`,
          lecture_notes: `#### Key points
- VAs handle inbox, calendar, documents, customer support, research, admin and social media tasks.
- VAs can be employed remotely or work freelance for several clients, sometimes through agencies or on retainers.
- Clients value reliability, clarity, proactivity, care and trustworthiness most.
- At onboarding, agree tasks, hours, communication, access, decision limits and confidentiality in writing.
- Agree overlap hours with clients in other time zones.

#### Words to know
- **Retainer:** a fixed monthly fee for a set amount of work.
- **Onboarding:** the process of starting work with a new client.
- **Decision limit:** what you may decide or spend without asking.
- **NDA:** a non-disclosure agreement, a written promise to keep information private.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_vas_01_02',
          section_id: 'sec_vas_01',
          title: '1.2 Your remote workspace and security basics',
          type: 'article',
          summary: 'Equipment, power and internet backups, separating work and personal, and four security habits.',
          implementation_tip: 'Turn on two-step verification on your email first.',
          content: `### Your remote workspace and security basics

A client can't see you working, so they judge you on what they *can* see: you reply on time, your calls are clear, and nothing goes missing. That depends on a reliable setup. This lesson covers your equipment, power and internet, and the security habits that protect you and your clients.

#### 1. Equipment

| Item | Why it matters |
|---|---|
| **Laptop or desktop** | Most VA tools need a full computer. A laptop works through power cuts on battery. |
| **Headset with a microphone** | Clear audio matters more than video quality on calls. |
| **Webcam** | Built-in is fine; good light in front of you (not behind) matters more. |
| **A second screen** (optional) | Makes comparing documents and working in two apps much easier. |
| **A quiet space** | Background noise is the most common complaint about remote calls. |

You don't need the newest equipment. You need equipment that works every day.

#### 2. Power and internet: have a backup

Clients in other countries expect you to be available during agreed hours, whatever the local power or network situation. Plan for it:

- **Power:** a charged laptop, a power bank for your phone and router, and if you can, a small inverter or UPS (uninterruptible power supply) so a short cut doesn't drop your call.
- **Internet:** a main connection plus a backup, such as mobile data from a different network that you can share from your phone (a hotspot).
- **A plan for long outages:** know where you can work instead, and tell the client quickly if you'll be unavailable: "Power is out in my area; I'm switching to my backup and will reply within the hour."

![A reliable remote setup: a laptop and headset, a main internet connection with mobile data as backup, power backup with a power bank or inverter, and a plan for long outages.](/lesson-images/virtual-assistant/workspace-setup.svg)

#### 3. Separate work from personal

- Use a **separate browser profile** for work (Chrome and Edge both offer profiles), so client accounts don't mix with your personal ones.
- Keep client files in the **client's shared folders** or a clearly named work folder, not your downloads.
- Use a professional email address and display name, and a simple, clear profile photo.

#### 4. Security basics every VA needs

You'll have access to clients' emails, calendars, files and sometimes money. Criminals know this, so VAs are a target. Four habits protect you:

**1. A password manager.** Use a different, strong password for every account, stored in a password manager such as Bitwarden, 1Password or the one built into your browser. Then you only need to remember one strong master password.

**2. Two-step verification (2SV).** Also called two-factor or multi-factor authentication (2FA or MFA). After your password, you confirm it's you with a code from an app or a security key. It stops most account takeovers even when a password is stolen. Turn it on for your email first, because your email can reset every other password.

**3. Shared access, not shared passwords.** Wherever possible, the client should give you **your own access**: Gmail delegation, calendar sharing, a team member account in their tools. Then they can see what you do and remove your access when the work ends, without changing their password. If a client must share a password, ask them to share it through a password manager's sharing feature, never in a chat message or email.

**4. Updates and screen locks.** Install updates for your computer, browser and apps promptly, and lock your screen when you step away (Windows key + L, or Ctrl + Cmd + Q on a Mac).

![Four security habits: a password manager for unique passwords, two-step verification on every account, your own delegated access instead of shared passwords, and updates with a screen lock.](/lesson-images/virtual-assistant/security-basics.svg)

#### A real example

Before starting with Bloom Events, Amaka turns on two-step verification on her email, sets up a password manager and a separate work browser profile. Grace gives her **delegated access** to the Bloom Events inbox instead of the password, so Grace can see exactly what's sent on her behalf and remove access in one click if she ever needs to.

#### Your turn

1. Turn on two-step verification on your main email account.
2. Install a password manager and save five accounts in it.
3. Create a separate browser profile for work.
4. Write your plan for a four-hour power cut during working hours.

#### Official pages

- [Google: turn on 2-Step Verification](https://support.google.com/accounts/answer/185839)
- [CISA: more than a password (multi-factor authentication)](https://www.cisa.gov/audiences/individuals-and-families/mfa)
- [NCSC: top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online): the UK’s National Cyber Security Centre
- [Gmail: delegate and collaborate on email](https://support.google.com/mail/answer/138350)`,
          lecture_notes: `#### Key points
- Reliable equipment matters more than new equipment; audio quality is key on calls.
- Have backups for power and internet, and tell clients early when there’s a problem.
- Keep work and personal accounts separate, for example with a work browser profile.
- Use a password manager and two-step verification, starting with your email.
- Ask for your own delegated access instead of the client’s password; never share passwords by chat or email.

#### Words to know
- **Password manager:** an app that creates and stores strong, unique passwords.
- **Two-step verification (2SV/2FA/MFA):** a second check after your password, such as a code from an app.
- **Delegated access:** permission to use part of someone’s account with your own login.
- **Hotspot:** sharing your phone’s mobile data with your computer.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_vas_01_03',
          section_id: 'sec_vas_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of the VA role and your workspace.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_01',
              lesson_id: 'les_vas_01_03',
              question: 'Which quality do clients value most in a VA?',
              options: [
                'Being online and replying 24 hours a day',
                'Writing long, very detailed messages about every task',
                'Knowing every software tool currently on the market',
                'Doing what was agreed, on time, without reminders',
              ],
              position: 1,
            },
            {
              id: 'q_vas_02',
              lesson_id: 'les_vas_01_03',
              question: 'What is a retainer?',
              options: [
                'A deposit the VA pays to the client before starting',
                'A fixed monthly fee for a set amount of work',
                'A fee paid only when a project fails to finish',
                'A tax charged on all remote work done for clients abroad',
              ],
              position: 2,
            },
            {
              id: 'q_vas_03',
              lesson_id: 'les_vas_01_03',
              question: 'A client offers to send you their email password by WhatsApp. What should you suggest?',
              options: [
                'Sending it by text message instead of WhatsApp',
                'Using the same password for both of your accounts',
                'Giving you your own delegated access instead',
                'Writing it on paper and sending you a photo of it',
              ],
              position: 3,
            },
            {
              id: 'q_vas_04',
              lesson_id: 'les_vas_01_03',
              question: 'Which account should you protect with two-step verification first?',
              options: [
                'An old forum account',
                'Your email, because it can reset your other passwords',
                'A shopping account you rarely use',
                'Your music streaming account',
              ],
              position: 4,
            },
            {
              id: 'q_vas_05',
              lesson_id: 'les_vas_01_03',
              question: 'During onboarding, why agree a decision limit such as “ask me before spending over £100”?',
              options: [
                'To know what you can decide alone and what needs approval',
                'To limit how many emails you can send in a working day',
                'So the client has a good reason to delay paying you',
                'Because VAs are never allowed to spend any of the client’s money',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_02',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 2: Communication',
      position: 3,
      lessons: [
        {
          id: 'les_vas_02_01',
          section_id: 'sec_vas_02',
          title: '2.1 Professional email and writing',
          type: 'article',
          summary: 'Subject lines, a five-part email structure, tone, templates, writing on someone’s behalf and checking before sending.',
          implementation_tip: 'Put the action and deadline in the subject line.',
          content: `### Professional email and writing

Most of a VA's work is written: emails to clients' customers and suppliers, updates to the client, notes and summaries. Busy people read quickly, often on a phone. Writing that's clear, short and polite gets things done; writing that's vague or long gets ignored. This lesson gives you a structure you can use for almost any message.

#### 1. Subject lines that work

The subject line tells the reader what the email is about and what's needed, before they open it:

| Weak | Strong |
|---|---|
| Hello | Quote request: 80-guest dinner on 6 March |
| Question | Please confirm by Friday: catering numbers for the Adeyemi wedding |
| Update | Weekly update, 11 to 15 January: 3 bookings, 1 issue |
| Meeting | Call options for Thursday 14 January (London times) |

Put the **action and deadline** in the subject when there is one.

#### 2. A structure for any email

1. **Greeting:** "Dear Mr Okafor" for a first formal contact; "Hi Grace" once you know someone.
2. **The point, first:** what you need or what's happened, in the first sentence or two.
3. **Details:** only what the reader needs, in short paragraphs or a list.
4. **The action:** exactly what you need from them, and by when.
5. **Sign-off:** "Kind regards" or "Best wishes", your name, role and business.

![The structure of a clear email: a subject line with the action, a greeting, the point first, only the needed details, a clear action with a deadline, and a sign-off.](/lesson-images/virtual-assistant/email-structure.svg)

**Before and after.** A vague email:

> Hi, just checking in about the thing next month, let me know what you think about the numbers when you get a chance, thanks.

A clear one:

> **Subject: Please confirm by Friday 15 January: guest numbers for 6 March**
>
> Hi Tunde,
>
> Could you confirm the final guest numbers for the dinner on Saturday 6 March by **Friday 15 January**? The venue needs them to finalise catering.
>
> We currently have 80 guests, including 6 vegetarian and 2 halal meals. If anything has changed, just reply with the new numbers.
>
> Kind regards,
> Amaka Eze
> Assistant to Grace Bello, Bloom Events

The second is barely longer, but the reader knows exactly what to do and by when.

#### 3. Tone: polite, clear and confident

- **Be polite but not over-apologetic.** "Sorry to bother you, I hope it's okay to ask, if you have time..." wastes the reader's time and sounds unsure. "Could you confirm... by Friday?" is polite and clear.
- **Use plain words.** "Use" not "utilise"; "help" not "facilitate"; "about" not "with regard to".
- **Prefer short sentences** and the active voice: "We received your payment" rather than "Your payment has been received by us".
- **Match the client's style** when writing on their behalf. Ask for examples of emails they like.
- **Be careful with humour and slang** across cultures, and avoid all capitals, which reads as shouting.

#### 4. Templates for repeated messages

Many messages repeat: booking confirmations, payment reminders, replies to common questions. Save them as **templates** (Gmail and Outlook both have built-in templates) with blanks to fill in:

> Hi [Name],
>
> Thank you for booking [service] for [date]. Here is a summary:
> - Date and time: [date, time and time zone]
> - Location: [venue]
> - Balance due: [amount] by [date]
>
> Please reply if anything needs changing.

**Always personalise and check templates before sending.** The most embarrassing VA mistake is sending "Hi [Name]" or the wrong customer's details. Read every templated email once, slowly, before you click Send.

#### 5. Writing on someone else's behalf

When you send emails as the client, or from a shared inbox:

- **Agree the rules:** which emails you can send yourself, which need approval, and how to sign (your own name "on behalf of", or the client's name).
- **Never promise what you can't deliver:** discounts, deadlines or refunds need the client's decision unless they've said otherwise.
- **Keep a record:** copy (CC) the client where agreed, or file sent emails so they can see what was said.

#### 6. Checking before you send

A quick routine catches most mistakes:

1. Is the **recipient** right? (Autocomplete often picks the wrong "Tunde".)
2. Are **names, dates, times, time zones and amounts** right?
3. Is the **attachment** actually attached?
4. Would it make sense to someone reading it quickly on a phone?
5. Should anyone else be copied? Should anyone *not* be (especially with "Reply all")?

Use **BCC** (blind copy) when emailing many customers at once, so they don't see each other's addresses; showing customers' email addresses to each other can be a data protection breach.

#### A real example

A customer emails Bloom Events asking for "prices for a party". Amaka replies using a template with the three packages, asks two questions to recommend the right one (number of guests and date), checks the attachment is there, and sends within an hour. The customer books the next day.

#### Your turn

1. Rewrite this subject line: "Hi". The email asks a supplier to send an invoice by Monday.
2. Write a clear email asking a venue to confirm availability for 50 guests on a date of your choice.
3. Create a template for a payment reminder in your email account.
4. Find one email you've sent recently and improve it using the five-part structure.

#### Official pages

- [Digital.gov: plain language guides](https://digital.gov/guides/plain-language): clear writing from the US government
- [Gmail: refine searches (find past emails fast)](https://support.google.com/mail/answer/7190)`,
          lecture_notes: `#### Key points
- Subject lines state the topic and any action and deadline.
- Structure: greeting, the point first, only the needed details, the action and deadline, sign-off.
- Be polite but direct; use plain words, short sentences and the active voice.
- Use templates for repeated messages, but personalise and check every one.
- Before sending, check recipients, names, dates, time zones, amounts and attachments; use BCC for group emails to customers.

#### Words to know
- **CC / BCC:** copy / blind copy; BCC hides recipients from each other.
- **Template:** a saved message with blanks to fill in.
- **Active voice:** “We received your payment” rather than “Your payment was received”.
- **Plain language:** writing your reader understands the first time.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_02_02',
          section_id: 'sec_vas_02',
          title: '2.2 Calls, video meetings and team chat',
          type: 'article',
          summary: 'Video calls, call summaries, chat etiquette, WhatsApp for business, status updates, time zones and async work.',
          implementation_tip: 'Send a short summary after every call.',
          content: `### Calls, video meetings and team chat

Remote teams talk through video calls, chat apps and short written updates. Done well, these keep everyone in step without endless meetings. This lesson covers running and joining calls, using chat tools, giving updates that clients love, and working across time zones.

#### 1. Video calls that go well

**Before the call:**

- Test your **audio and camera** five minutes early, and have your backup internet ready.
- Know the **purpose**: what decision or information the call is for. If you're organising it, send a short **agenda**.
- Have documents open and ready to share.

**During the call:**

- Use a **headset**, and **mute** when you're not speaking.
- Sit with light in front of you and a tidy or blurred background.
- Take **notes** of decisions and actions as you go.
- If the connection drops, rejoin quickly or send a chat message: "My connection dropped; rejoining now."

**After the call:** send a short **summary** within a few hours: what was decided, who does what, and by when. This is one of the most valued things a VA does, because it stops "I thought you were doing that".

![An example email after a call: three decisions, three actions with owners and dates, and the next meeting.](/lesson-images/virtual-assistant/call-summary.svg)

#### 2. Team chat: Slack, Microsoft Teams and WhatsApp

Chat is for quick questions and coordination. A few habits make it work:

- **Use the right channel or group.** Tools like Slack and Teams organise chat into **channels** by topic or project, so the right people see each message.
- **Write the whole question in one message.** Not "Hi" ... (wait) ... "Are you there?" ... (wait) ... "Quick question". Say hello and ask in one go: "Hi Grace, the florist can do 10:00 or 14:00 on Friday. Which do you prefer?"
- **Use threads** to keep replies together.
- **Respect working hours.** Many tools let you schedule a message to send in the recipient's morning.
- **Move important decisions to email** or the project tool, where they're easier to find later.

**WhatsApp for business.** Many clients and their customers, especially in Africa, prefer WhatsApp. Agree whether you'll use a separate work number (WhatsApp Business is free and offers quick replies and labels), keep conversations professional, and don't share customers' numbers in groups.

#### 3. Status updates: the habit that builds trust

When nobody can see you working, regular updates show your progress and catch problems early. A short end-of-day or weekly update:

> **Daily update, Tuesday 12 January**
>
> **Done:** replied to 14 enquiries; booked 2 venue viewings; sent 3 invoices.
> **In progress:** comparing 3 caterers for the Okafor wedding (summary tomorrow).
> **Needs you:** please approve the florist's quote (£450) by Thursday.
> **Tomorrow:** follow up unpaid invoices; schedule social posts.

Keep it short and scannable. The **"Needs you"** section is the most important: it puts decisions in front of the client.

![A daily update in four parts: done, in progress, needs you, and tomorrow, with the needs you section highlighted as the most important.](/lesson-images/virtual-assistant/daily-update.svg)

#### 4. Working across time zones

Your clients may be anywhere. Three habits prevent mistakes:

1. **Always write the time zone:** "10:00 London time (11:00 Lagos)" rather than "10am".
2. **Use the client's time zone** in messages to them, with yours in brackets if helpful.
3. **Use a world clock** on your phone or computer showing each client's city.

You'll learn exact conversions, and the daylight-saving trap, in Module 3.

#### 5. Asynchronous work: less waiting, fewer meetings

**Asynchronous** (async) communication means people reply when they're working, not instantly. It's how remote teams across time zones get work done. Make async work by writing messages that can be acted on without a reply: include the context, the options and your recommendation.

> Not async-friendly: "Can we talk about the caterer?"
>
> Async-friendly: "Two caterers can do 6 March: Taste of Lagos (£2,900, includes staff) and Mama's Kitchen (£2,400, staff extra about £300). I recommend Taste of Lagos for the included staff. Shall I book it?"

The second can be answered with one word, even from a different time zone.

#### A real example

Grace is in London and her new client, a coach called Marcus, is in New York. Amaka sends Grace's daily update at the end of her own day, 15:00 Lagos time (14:00 in London in winter), and schedules messages to Marcus for his morning. When she needs a decision, she writes the options and her recommendation, so a reply never waits for a call.

#### Your turn

1. Schedule a test video call with yourself or a friend, and practise sharing your screen and muting.
2. Write a call summary for an imaginary planning call, with decisions and actions.
3. Write tomorrow's daily update for your own work or studies in the four-part format.
4. Rewrite "Can we chat about the venue?" as an async-friendly message.

#### Official pages

- [Google Meet: start or schedule a video meeting](https://support.google.com/meet/answer/9302870)
- [Slack: what is a channel?](https://slack.com/help/articles/360017938993-What-is-a-channel)`,
          lecture_notes: `#### Key points
- Test audio before calls, mute when not speaking, take notes, and send a summary of decisions and actions afterwards.
- In chat, ask the whole question in one message, use the right channel and threads, and respect working hours.
- Regular updates (done, in progress, needs you, tomorrow) build trust and catch problems early.
- Always write the time zone with any time.
- Async-friendly messages include context, options and a recommendation, so they can be answered without a call.

#### Words to know
- **Agenda:** the list of topics for a meeting.
- **Channel:** a topic-based group conversation in tools like Slack or Teams.
- **Asynchronous (async):** communication where people reply when they’re working, not instantly.
- **Status update:** a short report of progress, blockers and next steps.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_02_03',
          section_id: 'sec_vas_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of professional communication.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_06',
              lesson_id: 'les_vas_02_03',
              question: 'Which subject line is best for an email asking a supplier for an invoice by Monday?',
              options: [
                'Hello from Bloom Events, hope you are well this week',
                'Following up on a few different things we talked about',
                'Invoice? Quick question about something from last month',
                'Please send the invoice for the 6 March event by Monday',
              ],
              position: 1,
            },
            {
              id: 'q_vas_07',
              lesson_id: 'les_vas_02_03',
              question: 'Where should the main point of an email go?',
              options: [
                'In the first sentence or two',
                'In an attachment only',
                'At the very end, after the details',
                'In the signature',
              ],
              position: 2,
            },
            {
              id: 'q_vas_08',
              lesson_id: 'les_vas_02_03',
              question: 'You’re emailing 40 customers about a change of venue. How should you add their addresses?',
              options: [
                'In the subject line, separated by commas',
                'In the To field, so everyone feels included in the news',
                'In CC, so customers can reply to each other directly',
                'In BCC, so they can’t see each other’s addresses',
              ],
              position: 3,
            },
            {
              id: 'q_vas_09',
              lesson_id: 'les_vas_02_03',
              question: 'What is the most important part of a daily update for the client?',
              options: [
                'Your detailed plans for the whole of next month',
                'The decisions or approvals they need to give',
                'A complete list of every email you opened today',
                'How many hours you were online, to the minute',
              ],
              position: 4,
            },
            {
              id: 'q_vas_10',
              lesson_id: 'les_vas_02_03',
              question: 'Which message works best asynchronously?',
              options: [
                '“Need to discuss the flowers, call me when you can.”',
                '“Hi, are you free? I have something to ask you about.”',
                '“Florist A (£450) or B (£380)? I suggest A for reviews. Book it?”',
                '“Can we talk about the florists at some point today, if you have time?”',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_03',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 3: Inbox and calendar',
      position: 4,
      lessons: [
        {
          id: 'les_vas_03_01',
          section_id: 'sec_vas_03',
          title: '3.1 Managing a client’s inbox',
          type: 'article',
          summary: 'Delegated access, labels and folders, filters and rules, triage with the four Ds, urgent emails and follow-ups.',
          implementation_tip: 'Process the inbox at set times rather than all day.',
          content: `### Managing a client's inbox

For many clients, the inbox is the most stressful part of the day: hundreds of emails, some urgent, most not. Taking it over well is often the first thing a VA does, and the thing clients notice most. This lesson covers safe access, organising with labels or folders, automatic filters, and a daily triage routine.

#### 1. Getting access safely

As you saw in Module 1, ask for **delegated access** rather than the client's password:

- **Gmail:** the client adds you as a **delegate** in Settings, *Accounts*. You can read, send and delete their mail from your own account, and emails you send show "sent by" your address.
- **Outlook / Microsoft 365:** the client gives you **delegate** or **"Send on behalf"** permission for their mailbox.
- **Shared inboxes:** a business may give the team a shared address such as *hello@* or *bookings@*.

Agree what you'll do: read and sort only, draft replies for approval, or reply directly.

#### 2. Organising: labels or folders

- **Gmail uses labels.** One email can have several labels (for example *Clients* and *Invoices*), and labels can be nested.
- **Outlook uses folders** (an email is in one folder) and **categories** (coloured tags, like labels).

A simple structure that works for most small businesses:

| Label or folder | What goes in it |
|---|---|
| **1 Action** | Needs a reply or task from you or the client |
| **2 Waiting** | You've replied and are waiting for someone else |
| **3 Reference** | Useful to keep, no action (receipts, confirmations) |
| **Clients / [name]** | Everything for a particular client or event |
| **Finance** | Invoices, payments, receipts |

The numbers keep the most-used labels at the top. Keep it simple: a system with forty labels doesn't get used.

#### 3. Filters and rules: let the inbox sort itself

A **filter** (Gmail) or **rule** (Outlook) acts on emails that match conditions you set: label them, skip the inbox, mark as read, forward them or star them.

Useful filters for a client:

- Emails **from** the accounting software or bank go to *Finance*.
- Newsletters (emails containing **"unsubscribe"**) skip the inbox and get a *Newsletters* label to read weekly.
- Emails from the client's **top three customers** are starred.
- Emails with **"invoice"** in the subject go to *Finance*.

In Gmail: search for the emails you want (for example \`from:accounts@supplier.com\`), click the filter icon in the search bar, then choose what to do. Gmail can apply the filter to matching emails already in the inbox too.

![How a filter works: a new email arrives, Gmail checks it against your conditions, such as from the bank, and applies the action, such as label Finance and skip the inbox.](/lesson-images/virtual-assistant/filter-flow.svg)

**Test every filter.** A filter that's too broad can hide important emails (for example, "skip inbox" for anything containing "unsubscribe" will also catch some customer emails with that word in a footer). Check the filtered label daily for the first week.

#### 4. A daily triage routine: the four Ds

Rather than reading emails as they arrive all day, process the inbox at set times (for example, 9:00, 12:00 and 15:00) using the **four Ds**:

1. **Delete** (or archive): no action needed. Most emails.
2. **Do:** if it takes less than about two minutes, do it now (reply, confirm, forward).
3. **Delegate:** someone else needs to act. Forward it with a clear note, or put it in the client's *Needs you* list, and label it *Waiting*.
4. **Defer:** it takes longer. Label it *Action*, add it to your task list with a deadline, or **snooze** it until the day you'll deal with it.

The goal is an inbox with only new, unprocessed emails in it, often called **inbox zero**. It doesn't mean no emails exist; it means every email has been looked at and has a place.

![The four Ds of email triage: delete or archive what needs no action, do anything under two minutes, delegate what someone else must handle, and defer longer tasks with a label, task or snooze.](/lesson-images/virtual-assistant/four-ds.svg)

#### 5. Urgent, important and suspicious emails

Agree with the client what counts as **urgent** and how to alert them (for example, a WhatsApp message for anything from a top customer or about a payment problem). Everything else goes in the daily update.

Watch for **suspicious emails**: unexpected requests to pay, change bank details, open attachments or sign in. You'll learn to spot these in Module 6. The rule for now: never act on a payment or bank-detail change from an email alone; check with the client by phone or another channel.

#### 6. Following up

Emails labelled *Waiting* need following up. Check the label every day or two. A polite follow-up after a few working days is normal:

> Hi Tunde, just following up on my email of Monday about the guest numbers for 6 March. Could you confirm them by Friday so the venue can finalise catering? Thank you.

#### A real example

On her first day, Amaka finds 1,140 unread emails in the Bloom Events inbox. She doesn't read them one by one. She sets up filters for newsletters, the bank and the booking system, which clears 700. She archives everything older than three months that's already been dealt with, then triages the remaining 90 with the four Ds. By the end of the week, the inbox holds only that day's emails, and Grace gets a short list of the six that need her.

#### Your turn

1. In your own email, create the labels or folders *1 Action*, *2 Waiting* and *3 Reference*.
2. Create a filter that labels newsletters and skips the inbox. Test it for a week.
3. Process your inbox once with the four Ds, timing yourself.
4. Write a polite follow-up for an email that hasn't been answered in four days.

#### Official pages

- [Gmail: create rules to filter your emails](https://support.google.com/mail/answer/6579)
- [Gmail: create and manage labels](https://support.google.com/mail/answer/118708)
- [Outlook: manage email with rules](https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook)
- [Gmail: delegate and collaborate on email](https://support.google.com/mail/answer/138350)
- [Google Workspace: snooze email until later](https://support.google.com/a/users/answer/9308663)`,
          lecture_notes: `#### Key points
- Use delegated access or a shared inbox, and agree whether you sort, draft or reply.
- Keep labels or folders simple: Action, Waiting, Reference, plus clients and finance.
- Filters (Gmail) and rules (Outlook) sort email automatically; test them so nothing important is hidden.
- Triage at set times with the four Ds: delete, do, delegate, defer.
- Agree what is urgent, follow up on Waiting emails, and never act on payment or bank changes from email alone.

#### Words to know
- **Label / folder:** a way to group emails; Gmail emails can have several labels, Outlook emails sit in one folder.
- **Filter / rule:** an automatic action on emails that match conditions.
- **Triage:** quickly deciding what to do with each item.
- **Inbox zero:** an inbox where every email has been processed.
- **Snooze:** hide an email until a chosen date and time.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_03_02',
          section_id: 'sec_vas_03',
          title: '3.2 Calendars and scheduling across time zones',
          type: 'article',
          summary: 'Calendar access and invites, UTC offsets, the daylight-saving trap, letting the calendar do the maths and booking pages.',
          implementation_tip: 'Always write the day, date and time zone with any time.',
          content: `### Calendars and scheduling across time zones

Booking meetings sounds simple until a client in London, a customer in New York and you in Lagos all have different clocks, and two of them change their clocks on different dates. Getting a time wrong means missed calls and embarrassed clients. This lesson makes you reliable at scheduling.

#### 1. Calendar access and invites

- The client **shares their calendar** with you with permission to **make changes**, or makes you a delegate. Then you can create and move events on their behalf.
- When you create an event, add the **guests** so they get an invitation, the **video link** (Google Calendar adds a Meet link with one click; Outlook adds Teams), and a clear **title and description**: who, what, any documents.
- Good titles say who and what: *Grace / Tunde: wedding menu review* is better than *Meeting*.

#### 2. How time zones work

Time zones are described as an offset from **UTC** (Coordinated Universal Time):

| City | Time zone in January (winter) | In July (summer) |
|---|---|---|
| **Lagos** | UTC+1 (no clock changes) | UTC+1 |
| **Nairobi** | UTC+3 (no clock changes) | UTC+3 |
| **Dubai** | UTC+4 (no clock changes) | UTC+4 |
| **London** | UTC+0 (GMT) | UTC+1 (BST, British Summer Time) |
| **New York** | UTC−5 (EST) | UTC−4 (EDT) |

To convert, compare the offsets. In January, Lagos (UTC+1) is 1 hour ahead of London (UTC+0) and 6 hours ahead of New York (UTC−5). So 10:00 in London is 11:00 in Lagos and 05:00 in New York.

![A table of one meeting time in January: 10:00 in London is 11:00 in Lagos, 13:00 in Nairobi, 14:00 in Dubai and 05:00 in New York.](/lesson-images/virtual-assistant/timezones-jan.svg)

#### 3. The daylight-saving trap

Many countries in Europe and North America move their clocks **forward an hour in spring** and **back in autumn** (daylight saving time). Most African countries, including Nigeria, Kenya, Ghana and South Africa, don't. So the gap between you and your clients **changes during the year**:

- **London:** in summer (BST, UTC+1) London has the **same time as Lagos**; in winter (GMT, UTC+0) Lagos is 1 hour ahead.
- **New York:** in summer (EDT) Lagos is **5 hours** ahead; in winter (EST) it's **6 hours** ahead.

And they don't change on the same day. In 2027, the US moves its clocks forward on **14 March**, but the UK on **28 March**. For those two weeks, New York is only 4 hours behind London instead of 5. A call fixed at 10:00 New York time, normally 15:00 in London, is at 14:00 London time during those weeks. Clocks go back on **31 October** in the UK and **7 November** in the US, creating another mismatch week.

![Daylight saving in 2027: the gap between New York and London is normally 5 hours, but it is 4 hours between 14 and 28 March and between 31 October and 7 November, because the two countries change their clocks on different dates.](/lesson-images/virtual-assistant/dst-gap.svg)

**You don't need to memorise dates.** You need the habit of letting software do the maths and always checking around March, October and November.

#### 4. Let the calendar do the maths

- **Set your own time zone correctly** in your calendar settings (Lagos, for example).
- **Create events in the time zone of the person who chose the time.** Google Calendar and Outlook let you set an event's time zone; everyone then sees it in their own local time.
- **Show a second time zone** (Google Calendar settings, *Time zone*, "display secondary time zone") so your client's time appears beside yours.
- **Check with a meeting planner** such as timeanddate.com's Meeting Planner for meetings across three or more cities.

#### 5. Proposing times clearly

When you offer meeting times, write them in the **other person's time zone**, with the date and day, and include yours if helpful:

> Could you do one of these times next week (all New York time)?
> - Tuesday 12 January, 10:00 (16:00 Lagos)
> - Wednesday 13 January, 11:30 (17:30 Lagos)
> - Thursday 14 January, 09:00 (15:00 Lagos)

Always include the **day and date**, not just "Tuesday": dates prevent mix-ups about which Tuesday. Watch for times that fall on **another day**: 16:30 in New York on Thursday is 22:30 in Lagos, and 00:30 on **Friday** in Nairobi.

#### 6. Booking pages

Instead of emailing back and forth, many clients use a **booking page**: Google Calendar's *appointment schedules*, Calendly or Microsoft Bookings. You set the available hours and meeting length, and people pick a free slot, which appears in the calendar automatically, in their own time zone. As a VA you may set these up and keep them current.

#### 7. Good calendar habits

- **Buffers:** leave 10 to 15 minutes between meetings for notes and breaks.
- **Focus time:** block time in the client's calendar for work, not just meetings.
- **Reminders and confirmations:** confirm important meetings the day before, especially with new contacts.
- **Colour coding:** for example, client meetings in green, internal in blue, personal in grey.
- **Never double-book.** Check all the client's calendars, including personal ones they've shared, before accepting a time.

#### A real example

Marcus (New York) wants a call with Grace (London) "Tuesday at 10am my time" in mid-March 2027. Amaka checks: normally that's 15:00 in London, but on 16 March the US has changed its clocks and the UK hasn't yet, so it's **14:00 in London** (and 15:00 in Lagos). She creates the event in New York time so both calendars show the correct local time, and mentions the clock change in the invitation.

#### Your turn

1. Add a secondary time zone (London or New York) to your calendar.
2. Convert 15:00 Lagos time on a weekday in January to London, New York and Dubai time. Then do the same for a day in July.
3. Write an email proposing three meeting times to someone in New York, in their time zone, with your time in brackets.
4. Create a test booking page in Google Calendar or a free booking tool.

#### Official pages

- [Google Calendar: use Calendar in different time zones](https://support.google.com/calendar/answer/37064)
- [Google Calendar: create an appointment schedule](https://support.google.com/calendar/answer/10729749)
- [Google Calendar: share your calendar](https://support.google.com/calendar/answer/37082)
- [Google Calendar: invite people to an event](https://support.google.com/calendar/answer/37161)
- [timeanddate.com: Meeting Planner](https://www.timeanddate.com/worldclock/meeting.html): compare times in several cities
- [timeanddate.com: daylight saving time around the world](https://www.timeanddate.com/time/dst/)`,
          lecture_notes: `#### Key points
- Use shared or delegated calendar access; give events clear titles, guests and a video link.
- Time zones are offsets from UTC; compare offsets to convert.
- Lagos, Nairobi and Dubai don’t change clocks; London and New York do, on different dates, so gaps change during the year.
- Create events in the chooser’s time zone, show a second time zone and use a meeting planner.
- Propose times in the other person’s time zone with day and date; watch for times that fall on another day.

#### Words to know
- **UTC:** Coordinated Universal Time, the reference for time zones.
- **Offset:** how many hours a time zone is ahead of or behind UTC.
- **Daylight saving time:** moving clocks forward in spring and back in autumn.
- **Booking page:** a page where people pick a free slot in your calendar.
- **Buffer:** a gap between meetings.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_03_03',
          section_id: 'sec_vas_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of inbox and calendar management.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_11',
              lesson_id: 'les_vas_03_03',
              question: 'What is the safest way for a VA to work in a client’s Gmail?',
              options: [
                'As a delegate, using the VA’s own account',
                'By sharing one password between the whole team',
                'By logging in with the client’s password',
                'By forwarding all email to the VA’s personal address',
              ],
              position: 1,
            },
            {
              id: 'q_vas_12',
              lesson_id: 'les_vas_03_03',
              question: 'Using the four Ds, what should you do with an email you can answer in one minute?',
              options: [
                'Delete it',
                'Delegate it to the client',
                'Do it now',
                'Defer it to next week',
              ],
              position: 2,
            },
            {
              id: 'q_vas_13',
              lesson_id: 'les_vas_03_03',
              question: 'It is a Tuesday in January. What time in Lagos is 10:00 in New York?',
              options: [
                '15:00',
                '11:00',
                '04:00',
                '16:00',
              ],
              position: 3,
            },
            {
              id: 'q_vas_14',
              lesson_id: 'les_vas_03_03',
              question: 'In July, 15:00 in London is what time in Lagos?',
              options: [
                '14:00',
                '15:00',
                '20:00',
                '16:00',
              ],
              position: 4,
            },
            {
              id: 'q_vas_15',
              lesson_id: 'les_vas_03_03',
              question: 'Why should you check meeting times carefully in mid-March and early November?',
              options: [
                'The US and UK change their clocks on different dates',
                'Nigeria changes its clocks in March and November',
                'Calendar apps stop working properly during those weeks',
                'Video calls are not allowed during public holidays abroad',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_04',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 4: Documents and data',
      position: 5,
      lessons: [
        {
          id: 'les_vas_04_01',
          section_id: 'sec_vas_04',
          title: '4.1 Documents, shared folders and permissions',
          type: 'article',
          summary: 'Cloud documents, folder structures, file names, permission levels, safe sharing and scanning.',
          implementation_tip: 'Share private files with named people, never “anyone with the link”.',
          content: `### Documents, shared folders and permissions

Clients will ask you to write, format, find and share documents every day. When files are well organised, anyone can find the latest version in seconds. When they're not, people waste hours, send the wrong version to a customer, or share private files by accident. This lesson covers documents, folder structures, naming, and sharing safely.

#### 1. Cloud documents: Google Docs and Microsoft 365

Most clients use **Google Workspace** (Docs, Sheets, Slides, Drive) or **Microsoft 365** (Word, Excel, PowerPoint, OneDrive and SharePoint). Both:

- **Save automatically** as you type.
- Let several people **edit at once**, with **comments** and **suggestions** (Google's *Suggesting* mode, Word's *Track Changes*) so others can review edits before accepting them.
- Keep a **version history**, so you can see who changed what and restore an earlier version.

Learn a few things that make documents look professional:

- Use **heading styles** (Heading 1, Heading 2), not just bold text. They create a clickable outline and table of contents.
- Use **bulleted and numbered lists** for steps and options.
- Keep fonts and spacing consistent; use the client's **template** if they have one.
- **Export to PDF** for anything final you send outside the business, such as quotes and invoices, so it can't be edited by accident and looks the same everywhere.

#### 2. A folder structure people can follow

Agree a structure with the client and stick to it. A simple one for an events business:

\`\`\`text
Bloom Events/
  01 Admin/          (contracts, policies, insurance)
  02 Finance/        (invoices, receipts, by year and month)
  03 Clients/
     2027-03-06 Okafor wedding/
     2027-04-17 Adeyemi birthday/
  04 Suppliers/      (venues, caterers, florists)
  05 Marketing/      (photos, social posts, brochures)
  99 Archive/
\`\`\`

Numbers keep folders in a sensible order; *Archive* keeps old work out of the way without deleting it.

![A shared folder structure for an events business: numbered folders for admin, finance, clients, suppliers, marketing and archive, with client folders named by date and client.](/lesson-images/virtual-assistant/folder-structure.svg)

#### 3. File names that make sense

A good file name tells you what's inside without opening it. A reliable pattern is **date, client or project, document type, version**:

| Poor | Good |
|---|---|
| final FINAL v2 (1).docx | 2027-03-06 Okafor wedding quote v3.pdf |
| invoice.pdf | 2027-01-14 INV-0042 Okafor deposit.pdf |
| Scan_001.jpg | 2027-01-12 Receipt florist £450.jpg |

- Put dates as **year-month-day** (2027-01-14), so files sort in date order.
- Avoid "final"; it's never final. Use version numbers, or rely on version history in cloud documents.

#### 4. Sharing and permissions

Cloud files can be shared with specific people or with anyone who has the link. The main permission levels:

| Permission | Can do |
|---|---|
| **Viewer** | Read and download (unless blocked) |
| **Commenter** | Read and add comments or suggestions |
| **Editor** | Change, share (unless restricted) and delete content |
| **Owner** | Everything, including deleting the file and changing who owns it |

**Give the least access needed.** A customer reviewing a quote needs *Viewer* or *Commenter*, not *Editor*. A freelancer who only reads contracts needs *Viewer*.

![Four permission levels from least to most access: viewer can read, commenter can read and comment, editor can change content, and owner can do everything. Give the least access needed.](/lesson-images/virtual-assistant/permissions.svg)

**Be careful with "Anyone with the link".** Anyone who gets the link, from a forwarded email for example, can open the file. Use it only for things that are fine to be public, such as a brochure. For contracts, invoices and anything with personal information, share with **named people** only.

**Review access regularly.** When a project ends or a freelancer leaves, remove their access. Both Google Drive and OneDrive show who has access to each file and folder.

#### 5. Scanning and PDFs

Clients will send photos of receipts and paper forms. Your phone can scan documents into clean PDFs: the **Google Drive** app has a *Scan* option, and the iPhone *Notes* and *Files* apps can scan documents too. Name scans properly straight away and file them in the right folder.

#### A real example

Grace's files are spread across her laptop, three email accounts and a WhatsApp chat. Amaka sets up a shared drive with the numbered structure, moves everything into it with proper names, removes "anyone with the link" sharing from the client contracts, and writes a one-page guide to where things go. Two weeks later Grace finds a supplier contract in ten seconds during a call.

#### Your turn

1. Create the numbered folder structure above (or one for an imaginary business) in Google Drive or OneDrive.
2. Rename five of your own files using the date-client-type-version pattern.
3. Share a test document with a friend as *Commenter*, then change it to *Viewer*, then remove access.
4. Turn on *Suggesting* mode (or *Track Changes*) and suggest an edit to a document.

#### Official pages

- [Google Drive: share and manage access to files and folders](https://support.google.com/drive/answer/7166529)
- [Google Docs: how to use Google Docs](https://support.google.com/docs/answer/7068618)
- [Google Docs: find what changed in a file (version history)](https://support.google.com/docs/answer/190843)`,
          lecture_notes: `#### Key points
- Google Workspace and Microsoft 365 save automatically and support comments, suggestions and version history.
- Use heading styles and lists, follow the client’s template, and export final documents to PDF.
- Agree a simple, numbered folder structure and name files as date, client or project, type and version.
- Permissions: viewer, commenter, editor, owner; give the least access needed.
- Avoid “anyone with the link” for private files, and remove access when work ends.

#### Words to know
- **Version history:** a record of every change, with the option to restore earlier versions.
- **Suggesting mode / Track Changes:** edits shown for others to accept or reject.
- **Permission:** what someone can do with a shared file.
- **Shared drive:** a drive owned by a team rather than one person.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_04_02',
          section_id: 'sec_vas_04',
          title: '4.2 Spreadsheets, trackers and data entry',
          type: 'article',
          summary: 'Common VA trackers, accurate data entry, drop-down lists, checking your work, useful formulas and CRMs.',
          implementation_tip: 'Read back what you typed against the source.',
          content: `### Spreadsheets, trackers and data entry

Clients run their businesses on spreadsheets: contact lists, bookings, invoices, stock, leads. VAs keep these up to date, and accuracy is everything: one wrong phone number or amount can lose a customer or money. This lesson covers trackers VAs build and use, accurate data entry, and keeping data tidy.

#### 1. Trackers VAs use every day

| Tracker | Typical columns |
|---|---|
| **Enquiries and leads** | Date, name, contact, event date, guests, source, status, next step |
| **Bookings** | Booking ID, client, event date, venue, total, deposit paid, balance due |
| **Invoices and payments** | Invoice number, client, date, amount, due date, paid date, status |
| **Tasks** | Task, owner, due date, priority, status |
| **Contacts and suppliers** | Name, company, role, phone, email, notes |

One row per item, one column per piece of information, and a single header row: the "tidy data" rule from the [Excel and Google Sheets course](/courses/excel-and-google-sheets).

![An enquiry tracker in a spreadsheet with columns for date, name, event date, guests, status and next step; a status cell is selected and a drop-down list keeps statuses consistent.](/lesson-images/virtual-assistant/enquiry-tracker.svg)

#### 2. Accurate data entry

- **Type each thing in its own column.** "Tunde Okafor 0803..." in one cell is hard to sort or search; split name and phone.
- **Use consistent formats:** dates as 2027-01-14, phone numbers with the country code (+234 803 123 4567), amounts as plain numbers with the currency in the header ("Total (£)").
- **Use drop-down lists** for columns with fixed choices (status, source, priority). In Google Sheets this is *Data*, *Data validation*; in Excel, *Data*, *Data Validation*. It stops "booked", "Booked " and "BOOKED" becoming three different statuses.
- **Don't delete history.** Mark old leads *Lost* rather than deleting the row, so the client can see the whole picture.

#### 3. Check your work

Accuracy comes from checking, not from hoping:

1. **Read back** what you typed against the source: names, numbers, dates and amounts.
2. **Spot-check totals:** does the total of the invoices match the client's accounting figure?
3. **Sort and scan** a column (for example by date) to catch typos such as 2072 instead of 2027.
4. **Look for duplicates:** the same customer entered twice.
5. **Ask when something looks wrong.** "The receipt says £450 but the quote said £405; which is right?" saves an argument later.

![Five checks for accurate data: read back against the source, spot-check totals, sort and scan for odd values, look for duplicates, and ask when something looks wrong.](/lesson-images/virtual-assistant/data-check.svg)

#### 4. Formulas VAs use most

You don't need to be a spreadsheet expert, but a few formulas save hours. The [Excel and Google Sheets course](/courses/excel-and-google-sheets) teaches them in depth:

| Formula | Example use |
|---|---|
| \`SUM\` | Total of this month's invoices |
| \`COUNTIF\` | How many enquiries are *Booked* |
| \`SUMIF\` | Total unpaid by client |
| \`IF\` | Show *Overdue* when the due date has passed and it isn't paid |
| \`XLOOKUP\` / \`VLOOKUP\` | Bring a supplier's phone number into another sheet |
| Filters and sorting | Show only this week's events |

#### 5. CRMs: trackers that grow up

As a business grows, a spreadsheet of contacts often becomes a **CRM** (customer relationship management) tool, such as HubSpot's free CRM, Zoho CRM or the CRM built into a booking system. The ideas are the same: one record per contact, consistent fields, a status, and a history of every email and call. If a client uses one, learn its basics in the first week.

#### A real example

Grace's enquiries live in her inbox and memory. Amaka builds an enquiry tracker with a status drop-down and a *Next step* column, fills it from the last two months of emails, and adds a \`COUNTIF\` summary at the top. In the weekly update she now reports "12 new enquiries, 4 quoted, 2 booked", and spots three quotes nobody followed up.

#### Your turn

1. Build an enquiry tracker with the columns above and five made-up rows.
2. Add a drop-down list for *Status* with New, Quoted, Booked and Lost.
3. Add a \`COUNTIF\` that counts *Booked* enquiries.
4. Deliberately type one wrong date and one duplicate, then find them with sorting.

#### Official pages

- [Google Sheets: create a drop-down list](https://support.google.com/docs/answer/186103)
- [Excel and Google Sheets: Zero to Pro (ReactJav course)](/courses/excel-and-google-sheets): formulas, lookups and pivot tables in depth`,
          lecture_notes: `#### Key points
- VAs keep trackers for enquiries, bookings, invoices, tasks and contacts: one row per item, one header row.
- Enter one thing per column, in consistent formats, and use drop-down lists for fixed choices.
- Check your work: read back, spot-check totals, sort and scan, remove duplicates, and ask when unsure.
- A few formulas (SUM, COUNTIF, SUMIF, IF, lookups) save hours.
- A CRM is a more powerful tracker for contacts and their history.

#### Words to know
- **Tracker:** a spreadsheet or list that records the status of items over time.
- **Data validation (drop-down list):** limiting a cell to allowed values.
- **Duplicate:** the same record entered more than once.
- **CRM:** customer relationship management software.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_04_03',
          section_id: 'sec_vas_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of documents and data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_16',
              lesson_id: 'les_vas_04_03',
              question: 'Which file name is best?',
              options: [
                'Scan_0042_from_phone_camera.pdf',
                'invoice final FINAL version (2).pdf',
                '2027-01-14 INV-0042 Okafor deposit.pdf',
                'okafor stuff new.pdf',
              ],
              position: 1,
            },
            {
              id: 'q_vas_17',
              lesson_id: 'les_vas_04_03',
              question: 'A customer needs to review a quote and leave comments. Which permission should you give?',
              options: [
                'Commenter',
                'Owner',
                'Editor',
                'Anyone with the link can edit',
              ],
              position: 2,
            },
            {
              id: 'q_vas_18',
              lesson_id: 'les_vas_04_03',
              question: 'Why write dates as 2027-01-14 in file names and trackers?',
              options: [
                'Computers cannot read other date formats',
                'It makes the file smaller',
                'They sort correctly in date order',
                'It is required by law',
              ],
              position: 3,
            },
            {
              id: 'q_vas_19',
              lesson_id: 'les_vas_04_03',
              question: 'What is the main benefit of a drop-down list for a Status column?',
              options: [
                'It makes the whole spreadsheet load much faster',
                'Consistent values that can be counted and filtered',
                'It hides the column from everyone else who opens it',
                'It emails the customer whenever the status changes',
              ],
              position: 4,
            },
            {
              id: 'q_vas_20',
              lesson_id: 'les_vas_04_03',
              question: 'You notice a receipt for £450 but the quote said £405. What should you do?',
              options: [
                'Enter £405, because quotes are always right',
                'Leave the amount blank and say nothing about it',
                'Enter the average of the two amounts',
                'Ask which amount is correct',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_05',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 5: Getting organised',
      position: 6,
      lessons: [
        {
          id: 'les_vas_05_01',
          section_id: 'sec_vas_05',
          title: '5.1 Tasks, priorities and SOPs',
          type: 'article',
          summary: 'One trusted task list, the Eisenhower matrix, task tools, planning your week and writing SOPs.',
          implementation_tip: 'When priorities clash, ask the client which comes first.',
          content: `### Tasks, priorities and SOPs

A VA juggles requests from emails, chats and calls, often for several clients. Without a system, things get forgotten, and one forgotten task can undo months of trust. This lesson covers capturing tasks, prioritising, project tools, and writing **SOPs** so work is done the same way every time.

#### 1. Capture everything in one place

Rule one: **every task goes in one trusted list**, not your memory, sticky notes and five chat threads. When a request arrives in an email or a call, add it to your list straight away with:

- **What** exactly needs doing ("Send Okafor deposit invoice", not "Okafor").
- **When** it's due.
- **Who** asked, and any link to the email or file.

#### 2. Prioritise: urgent versus important

When everything feels urgent, use the **Eisenhower matrix**, which sorts tasks by two questions: is it **urgent** (needs doing soon)? Is it **important** (matters to the client's goals)?

![The Eisenhower matrix: urgent and important tasks you do first; important but not urgent tasks you schedule; urgent but not important tasks you delegate or do quickly; and neither, which you drop or batch.](/lesson-images/virtual-assistant/eisenhower.svg)

- **Urgent and important:** do first. A venue deposit due today.
- **Important, not urgent:** schedule time for it. This is where the real value is: improving processes, chasing late payments before they become problems.
- **Urgent, not important:** do quickly, batch, or hand to someone else.
- **Neither:** drop it, or batch it for a quiet moment.

When two clients both want something "today" and you can't do both, **ask rather than guess**: "I can finish the invoices or the venue research today. Which would you like first?"

#### 3. Task and project tools

Many clients use a task tool, and you should use one for yourself:

| Tool | Good for |
|---|---|
| **Trello** | Simple boards with cards moving across columns (*To do*, *Doing*, *Done*) |
| **Asana** | Team projects with owners, due dates and timelines |
| **Notion** | Notes, documents and task lists in one place |
| **Microsoft To Do / Planner, Google Tasks** | Simple lists inside the tools clients already use |

The common idea is a **board** or list where each task has an owner, a due date and a status. Free plans are enough for most VAs.

![A simple task board with three columns, to do, doing and done, and task cards moving from left to right.](/lesson-images/virtual-assistant/task-board.svg)

#### 4. Plan your day and week

- **At the start of the week:** review every client's tasks and deadlines, and block time for the important ones.
- **At the start of the day:** pick your top three tasks.
- **Batch similar work:** answer all emails at set times, do all invoicing on Fridays.
- **Leave space** for urgent requests; a plan with every minute filled breaks by 10 a.m.

#### 5. SOPs: write it down once, do it right every time

An **SOP** (standard operating procedure) is a written, step-by-step guide to a repeated task: sending a booking confirmation, onboarding a new customer, paying a supplier. SOPs:

- Make your work **consistent** and less likely to have mistakes.
- Make you **easier to cover** when you're ill or on holiday.
- Make it possible to **train others**, which is how VAs grow into managers or agencies.
- Show the client you're **organised and professional**.

A good SOP is short and specific:

> **SOP: New booking confirmation**
>
> **When:** a customer pays their deposit.
> **Steps:**
> 1. Check the payment in the bank feed matches the invoice.
> 2. Update the booking tracker: *Status* to *Booked*, deposit date.
> 3. Send the "Booking confirmed" email template, attaching the PDF summary.
> 4. Create the event in the Bloom Events calendar, with the customer as guest.
> 5. Create the client folder: *03 Clients / [event date] [name] [event]*.
> **Check:** tracker, email, calendar and folder all show the booking.
> **Owner:** Amaka. **Last updated:** 12 January 2027.

Screenshots or a short screen recording (Loom and similar tools have free plans) make SOPs even easier to follow.

#### A real example

Requests from Grace arrive by email, WhatsApp and calls. Amaka puts them all on a Trello board, reviews it every morning, and asks Grace when two urgent tasks clash. After doing the booking process three times, she writes an SOP for it. When she takes a week off, a colleague follows the SOP and nothing is missed.

#### Your turn

1. Set up a free Trello board (or another tool) with *To do*, *Doing* and *Done*, and add ten tasks from your week.
2. Sort the tasks into the four boxes of the Eisenhower matrix.
3. Write an SOP for a task you do often, such as paying a bill or preparing for a class.
4. Ask a friend to follow your SOP without help, and improve it where they got stuck.

#### Official pages

- [Trello: getting started guide](https://trello.com/guide)
- [Asana: the Eisenhower matrix](https://asana.com/resources/eisenhower-matrix)
- [Notion: guides and tutorials](https://www.notion.com/help/guides)`,
          lecture_notes: `#### Key points
- Capture every task in one trusted list, with what, when and who.
- Use the Eisenhower matrix: do urgent and important tasks first, schedule important ones, delegate or batch the rest.
- When clients’ priorities clash, ask which comes first rather than guessing.
- Task tools such as Trello, Asana and Notion give each task an owner, a due date and a status.
- SOPs are short, step-by-step guides that make work consistent and easy to hand over.

#### Words to know
- **Eisenhower matrix:** sorting tasks by urgency and importance.
- **Board:** a view of tasks as cards in columns such as To do, Doing and Done.
- **Batching:** doing similar tasks together.
- **SOP:** standard operating procedure, a written step-by-step guide.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_05_02',
          section_id: 'sec_vas_05',
          title: '5.2 Time tracking, invoices and simple bookkeeping support',
          type: 'article',
          summary: 'Tracking time, writing clear invoices, international payments, chasing late payments and organising clients’ records.',
          implementation_tip: 'Check the maths and the client’s name before sending an invoice.',
          content: `### Time tracking, invoices and simple bookkeeping support

Whether you're paid by the hour or a monthly retainer, you need to know where your time goes, and clients need clear, accurate invoices. Many VAs also help clients with their own invoices and receipts. This lesson covers time tracking, writing invoices, chasing payments and keeping financial records tidy.

#### 1. Track your time

Even on a fixed retainer, tracking time shows you:

- Whether a client is getting more work than you agreed.
- Which tasks take longest, so you can improve or automate them.
- What to charge for similar work in future.

Free tools such as **Clockify** or **Toggl Track** let you start and stop a timer for each client and task, then produce a report. Be honest and precise: track actual working time, not time you were "online".

![A bar chart of hours tracked in one week: Bloom Events 18 hours, Marcus coaching 7 hours, and admin and learning 3 hours.](/lesson-images/virtual-assistant/hours-by-client.svg)

#### 2. Write a clear invoice

An invoice should leave no questions. Include:

| Part | Example |
|---|---|
| **Your details** | Name or business name, address, email |
| **Client details** | Business name and contact |
| **Invoice number** | INV-0042 (numbers in order, never reused) |
| **Dates** | Invoice date and **due date** (for example, 14 days later) |
| **What it's for** | "VA services, 1 to 31 January 2027: 72 hours at £10.00" |
| **Total and currency** | £720.00 (GBP) |
| **How to pay** | The payment method agreed with the client |

![A sample invoice with the invoice number, invoice and due dates, a line for VA services for January with 72 hours at 10 pounds, the total of 720 pounds, and how to pay.](/lesson-images/virtual-assistant/invoice.svg)

**Check the maths** (72 × £10.00 = £720.00) and the client's name before sending. Free invoicing tools (Wave, Zoho Invoice and others) or a good template in Docs or Word work well; export to PDF and name it properly.

#### 3. Getting paid internationally

Agree the **currency** and **payment method** before you start. International clients pay remote workers through freelance platforms, international money-transfer services or bank transfers. Each has different fees and rules, which change, so check the current fees and your country's rules for receiving foreign payments before you choose. A few safe habits:

- Get payment terms **in writing** (rate, currency, due date, method).
- Keep a record of every payment received.
- **Never** pay a client or "platform" money to receive your own payment, and be wary of anyone who wants to pay you in unusual ways (Module 6 covers scams).
- Set money aside for tax and get local advice on what you owe; rules differ by country.

#### 4. Chasing late payments politely

Payments are often late because someone forgot. A friendly reminder the day after the due date usually works:

> Hi Grace, a quick reminder that invoice INV-0042 for £720.00 was due yesterday, 15 February. I've attached it again for convenience. Please let me know if you need anything from me. Thank you!

If it's still unpaid a week later, follow up again more directly, and agree in your contract what happens with long-overdue payments (for example, pausing work).

#### 5. Bookkeeping support for clients

Many clients want help with their own paperwork. Typical tasks:

- Creating and sending **their invoices** to their customers, and tracking who has paid.
- **Collecting receipts**, scanning them and filing them by month.
- Keeping an **expenses sheet**: date, supplier, what for, amount, category, receipt file name.
- Preparing a **monthly summary** for the client's accountant.

Know your limits: VAs organise records; **accountants** give tax advice and prepare official accounts. Never guess about tax; refer questions to the client's accountant.

#### A real example

Amaka tracks her time in Clockify: 72 hours for Bloom Events in January. She sends invoice INV-0042 on 1 February with a 14-day due date, using a template that matches her contract. For Grace, she now files every receipt in *02 Finance / 2027 / 01 January* with a clear name and keeps an expenses sheet, which halves the time Grace's accountant needs at year end.

#### Your turn

1. Install a free time tracker and track your work or study for three days.
2. Create an invoice template with all the parts in section 2.
3. Write a polite first reminder for an invoice that's two days overdue.
4. Make an expenses sheet with the columns in section 5 and add five made-up receipts.

#### Official pages

- [Clockify: help center](https://clockify.me/help/): a free time tracker
- [Freelancing and Earning with AI Skills (ReactJav course)](/courses/freelancing-and-earning-with-ai-skills): pricing, contracts and payments in depth`,
          lecture_notes: `#### Key points
- Track your time honestly to see where it goes, price work and spot extra work beyond your agreement.
- Invoices need your and the client’s details, a unique number, dates, what it’s for, the total and currency, and how to pay.
- Agree currency, method and terms in writing; check current fees and local rules for receiving foreign payments.
- Chase late payments politely the day after they’re due.
- Organise clients’ invoices, receipts and expenses, but leave tax advice to accountants.

#### Words to know
- **Invoice:** a request for payment listing what was supplied.
- **Due date:** when payment must be made.
- **Payment terms:** the agreed rules for paying, such as within 14 days.
- **Bookkeeping:** keeping records of money coming in and going out.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_05_03',
          section_id: 'sec_vas_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of tasks, SOPs and invoicing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_21',
              lesson_id: 'les_vas_05_03',
              question: 'Where should a new request from a client’s WhatsApp message go?',
              options: [
                'Into your one task list, with what, when and who',
                'A quick “ok” reply, with no note made anywhere',
                'On a sticky note stuck to the edge of your screen',
                'Nowhere: you will remember it later on in the day',
              ],
              position: 1,
            },
            {
              id: 'q_vas_22',
              lesson_id: 'les_vas_05_03',
              question: 'In the Eisenhower matrix, what should you do with important but not urgent tasks?',
              options: [
                'Ignore them until they become urgent',
                'Schedule time for them',
                'Delete them',
                'Do them before urgent and important tasks',
              ],
              position: 2,
            },
            {
              id: 'q_vas_23',
              lesson_id: 'les_vas_05_03',
              question: 'What is the main purpose of an SOP?',
              options: [
                'To replace your written contract with the client completely',
                'To make a repeated task consistent and easy to hand over',
                'To prove you worked a set number of hours each week',
                'To send all of the client’s invoices automatically',
              ],
              position: 3,
            },
            {
              id: 'q_vas_24',
              lesson_id: 'les_vas_05_03',
              question: 'Which detail must every invoice include?',
              options: [
                'Your home address only',
                'A list of other clients you work for',
                'Your password for the payment platform',
                'A unique invoice number and a due date',
              ],
              position: 4,
            },
            {
              id: 'q_vas_25',
              lesson_id: 'les_vas_05_03',
              question: 'A client asks whether they can claim a laptop against tax. What should you do?',
              options: [
                'Refuse to keep their receipts',
                'Guess, based on what a friend said',
                'Suggest they ask their accountant',
                'Tell them every purchase is tax-free',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_06',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 6: AI and security',
      position: 7,
      lessons: [
        {
          id: 'les_vas_06_01',
          section_id: 'sec_vas_06',
          title: '6.1 AI tools for virtual assistants',
          type: 'article',
          summary: 'Where AI helps, writing good prompts, checking output, protecting client information and being honest about AI.',
          implementation_tip: 'Check every fact, number and date in AI output before sending.',
          content: `### AI tools for virtual assistants

AI assistants such as ChatGPT, Claude, Gemini and Microsoft Copilot can draft emails, summarise long threads, turn notes into documents and help with research in seconds. Used well, they let a VA do more for each client. Used carelessly, they produce confident mistakes and can leak client information. This lesson shows how to use them well.

#### 1. Where AI helps VAs most

| Task | Example prompt |
|---|---|
| **Drafting emails** | "Draft a polite reply declining a booking for 14 February because we're fully booked; offer 21 February instead. Keep it under 100 words." |
| **Summarising** | "Summarise this email thread in five bullet points with any decisions and deadlines." |
| **Rewriting** | "Make this message clearer and more professional, keeping the same facts." |
| **Meeting notes** | "Turn these rough notes into a summary with decisions and actions with owners and dates." |
| **Research starting points** | "List questions to ask when comparing wedding caterers." |
| **Spreadsheet help** | "Write a Google Sheets formula to count rows where column E says Booked." |
| **Templates and SOPs** | "Draft an SOP for sending a booking confirmation, based on these steps." |

Many tools you'll use already include AI: Gmail and Google Docs (Gemini), Outlook and Word (Copilot), and meeting tools that create summaries. Check what the client's plan includes and allows.

#### 2. Write good prompts

Better prompts give better results. Include:

1. **Role and audience:** "You're helping a London events company reply to a customer."
2. **The task:** what you want, exactly.
3. **The facts:** dates, prices and names the AI must use (it can't know them otherwise).
4. **The format:** length, tone, bullet points, British or American spelling.

> Weak: "Write an email about the booking."
>
> Better: "Write a friendly, professional email from Bloom Events to Mr Okafor confirming his wedding dinner on Saturday 6 March 2027 at The Grove for 120 guests. The deposit of £3,000 is received; the balance of £9,000 is due by 6 February. Under 120 words, British spelling."

#### 3. Check everything

AI tools make mistakes, sometimes inventing facts, prices, policies or dates that sound right. **You are responsible for anything you send.** Before using AI output:

- **Check every fact, number, date, name and time zone** against your sources.
- **Read it as the recipient would:** is the tone right for this client and culture?
- **Verify research** with official or reliable sources; AI can be out of date or simply wrong.
- **Test formulas** on figures you can check by hand.
- **Make it sound like the client.** Edit generic phrasing.

![A safe AI workflow for VAs: remove private details, give clear instructions and the facts, let the AI draft, check every fact, number and date, and then edit and send yourself.](/lesson-images/virtual-assistant/ai-workflow.svg)

#### 4. Protect client information

What you paste into an AI tool may be stored, reviewed or used to improve the tool, depending on the product, the plan and its settings. Before using AI on client work:

- **Ask the client** whether they allow it, and which tools. Some businesses have rules or contracts that forbid it.
- **Use the client's approved tool** where possible (for example, a business plan that doesn't use data for training).
- **Remove or replace personal and confidential details:** names, phone numbers, addresses, bank details, health information, contract terms. "Customer A, wedding for 120 guests in March" usually works just as well.
- **Never paste passwords, card numbers or ID documents** into any AI tool.

![Good and bad uses of AI for a VA: good uses include drafting, summarising and rewriting with private details removed and every fact checked; bad uses include pasting client data without permission, sending output unchecked, and sharing passwords.](/lesson-images/virtual-assistant/ai-do-dont.svg)

#### 5. Be honest about AI

- **Don't pretend AI work is entirely yours** if the client has asked; agree openly how you use it.
- **Don't let AI make decisions** that belong to the client, such as refunds or prices.
- **Keep your skills sharp.** AI makes a good VA faster; it doesn't replace judgement, relationships and care, which are what clients pay for.

Repetitive tasks can be automated further with no-code tools that connect apps (for example, a new booking form creating a tracker row and a calendar event). That's covered in [No-Code AI Automation](/courses/no-code-ai-automation).

#### A real example

Grace forwards a 40-message email thread about a corporate event and asks, "What did we agree?" Amaka replaces the client's name and contact details, asks an AI tool for a summary of decisions and deadlines, then checks each point against the original emails. The AI had the date of the site visit wrong; Amaka corrects it and sends Grace a five-line summary that's accurate.

#### Your turn

1. Ask an AI assistant to draft a booking confirmation using the "better" prompt pattern. Check every detail.
2. Ask it to summarise a long email of your own in five bullet points, then compare with the original.
3. Rewrite a real client-style request with all personal details replaced, ready to use with AI.
4. Write a one-paragraph "how I use AI" note you could share with a client.

#### Further reading

- [AI for Business and Small-Business Owners (ReactJav course)](/courses/ai-for-business-and-small-business-owners): how businesses use AI safely
- [No-Code AI Automation (ReactJav course)](/courses/no-code-ai-automation): automate repetitive VA tasks`,
          lecture_notes: `#### Key points
- AI helps VAs draft, summarise, rewrite, take notes, start research and write formulas.
- Good prompts give the role, audience, task, the facts and the format.
- Check every fact, number, date, name and time zone in AI output; you are responsible for what you send.
- Ask the client before using AI, prefer approved tools, and remove personal and confidential details.
- Never paste passwords, card numbers or ID documents into AI tools, and don’t let AI make the client’s decisions.

#### Words to know
- **Prompt:** the instructions you give an AI tool.
- **Hallucination:** when an AI states something false as if it were true.
- **Confidential information:** information the client expects you to keep private.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_06_02',
          section_id: 'sec_vas_06',
          title: '6.2 Protecting client data and avoiding scams',
          type: 'article',
          summary: 'Data protection laws and habits, phishing, scams that target remote workers, and what to do if something goes wrong.',
          implementation_tip: 'Confirm payment and bank-detail requests by phone.',
          content: `### Protecting client data and avoiding scams

VAs see a lot: customers' names and phone numbers, contracts, bank details, sometimes health or family information. Keeping it safe is part of the job and, in many countries, the law. Remote workers are also targets for scams, from fake job offers to fake invoices. This lesson covers data protection basics and the scams to watch for.

#### 1. Data protection laws, in brief

Many countries have laws about how **personal data** (information about an identifiable person) is collected, used and protected:

- **Nigeria:** the Nigeria Data Protection Act 2023, overseen by the Nigeria Data Protection Commission (NDPC).
- **Kenya:** the Data Protection Act 2019, overseen by the Office of the Data Protection Commissioner (ODPC).
- **UK and EU:** the UK GDPR and the EU's General Data Protection Regulation (GDPR).

Many other countries have similar laws. When you work for a client, the rules that apply often depend on where the client and their customers are, not only where you are. You don't need to be a lawyer, but you should follow the common principles: collect only what's needed, use it only for the agreed purpose, keep it secure, don't keep it longer than needed, and report problems quickly. If you're unsure, ask the client how they want data handled.

#### 2. Everyday habits that protect data

- **Share personal data only with people who need it**, and through the client's systems, not personal WhatsApp or email.
- **Use BCC** for group emails to customers.
- **Don't download client files** to personal devices unless agreed, and delete local copies when done.
- **Lock your screen**, and don't work on client data on public computers.
- **Report mistakes immediately.** If you email something to the wrong person, tell the client straight away. Quick reporting limits the damage, and in some cases the client has a legal duty to report breaches quickly.
- **At the end of a contract,** return or delete client data as agreed, and make sure your access is removed.

![Six habits that protect client data: share only with people who need it, use BCC for groups, keep files in client systems, lock your screen, report mistakes immediately, and remove access when the work ends.](/lesson-images/virtual-assistant/data-habits.svg)

#### 3. Phishing: fake messages that steal access

**Phishing** emails and messages pretend to be from someone you trust (a bank, Google, a supplier, even your client) to get you to click a link, open an attachment, enter a password or send money. Warning signs:

- **Urgency or pressure:** "Your account will be closed today", "Pay this now, I'm in a meeting".
- **A sender address that's slightly wrong:** *grace@bloom-events.co* instead of *grace@bloomevents.co.uk*, or a free email address for a business.
- **Unexpected attachments or links**, especially sign-in pages. Hover over a link to see where it really goes.
- **Requests to change bank details** or buy gift cards.
- **Requests to keep it secret** or bypass the normal process.

**The rule:** never act on a request for money, bank-detail changes or passwords from a single message. **Check through a different channel** you already trust: call the client on their known number, or message them on the usual chat. A real client will never mind you checking.

![A phishing email pretending to be the client: a slightly wrong sender address, urgent pressure, a request to pay a new supplier account today, and a request to keep it quiet, each marked as a warning sign.](/lesson-images/virtual-assistant/phishing-email.svg)

#### 4. Scams that target remote workers

| Scam | How it works | Warning sign |
|---|---|---|
| **Fake job offer** | A "job" that asks you to pay for training, equipment or a registration fee | Real employers don't charge you to work |
| **Overpayment** | A "client" sends a cheque or payment for more than your fee and asks you to send back the difference; the original payment later bounces or is reversed | Being asked to send money back |
| **Money mule** | You're asked to receive money into your account and forward it, for a fee | Moving money for someone else is often a crime |
| **Fake invoice** | An invoice from a "supplier" for work that wasn't done, or with new bank details | Check against your records and confirm by phone |
| **Account takeover** | A fake sign-in page steals your password | Turn on two-step verification; type addresses yourself |

If something seems too good to be true (high pay for very little work, no interview, payment in advance), it usually is. Report scams to the platform or service involved, and to the authorities in your country.

#### 5. If something goes wrong

1. **Stop:** don't click, reply or pay further.
2. **Secure accounts:** change passwords (from a different, safe device if needed) and check two-step verification is on.
3. **Tell the client immediately**, with what happened and when.
4. **Contact the bank or payment provider** straight away if money was sent; speed matters.
5. **Report it** to the relevant platform and authorities.

Honest, fast reporting is what clients remember, not the mistake.

#### A real example

On a Friday afternoon, an email "from Grace" asks Amaka to pay £4,800 to a caterer's new bank account urgently and not to call because Grace is in meetings. The address is one letter different. Amaka doesn't pay; she calls Grace's usual number. Grace never sent it. Amaka reports the email, blocks the sender and adds a line to the payment SOP: "Always confirm new bank details by phone."

#### Your turn

1. Find a phishing email in your own spam folder, if there is one, and list its warning signs (don't click anything).
2. Write a short "payment safety" step for an SOP.
3. Check which apps and people have access to your own Google or Microsoft account, and remove any you don't recognise.
4. Write what you would do, step by step, if you emailed a customer list to the wrong person.

#### Official pages

- [NCSC: phishing scams](https://www.ncsc.gov.uk/collection/phishing-scams): the UK’s National Cyber Security Centre
- [CISA: recognise and report phishing](https://www.cisa.gov/audiences/individuals-and-families/recognize-and-report-phishing)
- [Nigeria Data Protection Commission (NDPC)](https://ndpc.gov.ng/)
- [Office of the Data Protection Commissioner, Kenya (ODPC)](https://www.odpc.go.ke/)
- [European Commission: data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- Personal data is protected by laws such as Nigeria’s Data Protection Act 2023, Kenya’s Data Protection Act 2019 and the UK and EU GDPR.
- Collect and share only what’s needed, keep data in client systems, use BCC, lock your screen and report mistakes at once.
- Phishing uses urgency, wrong addresses, links and requests for money or bank changes; check through another channel.
- Scams that target remote workers include fake jobs, overpayments, money mules and fake invoices.
- If something goes wrong: stop, secure accounts, tell the client, contact the bank and report it.

#### Words to know
- **Personal data:** information about an identifiable person.
- **Data breach:** personal data lost, stolen or shared with the wrong people.
- **Phishing:** fake messages designed to steal access or money.
- **Money mule:** someone who moves money for criminals, often unknowingly.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_06_03',
          section_id: 'sec_vas_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI tools, data protection and scams.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_vas_26',
              lesson_id: 'les_vas_06_03',
              question: 'Which is the best AI prompt for drafting a booking confirmation?',
              options: [
                '“Write an email about the booking for me, please.”',
                '“Booking email please, make it really good.”',
                'One with the facts, audience, length and tone',
                'The full contract and bank details, with no instructions at all',
              ],
              position: 1,
            },
            {
              id: 'q_vas_27',
              lesson_id: 'les_vas_06_03',
              question: 'An AI summary of an email thread gives a meeting date. What should you do before sending it to the client?',
              options: [
                'Check the date against the original emails',
                'Ask the AI whether it is sure about the date',
                'Send it: AI summaries are always accurate',
                'Change the date to next Monday just to be safe',
              ],
              position: 2,
            },
            {
              id: 'q_vas_28',
              lesson_id: 'les_vas_06_03',
              question: 'An email from your client’s address asks you to pay a new bank account urgently and not to call. What should you do?',
              options: [
                'Forward it to all of the client’s customers as a warning',
                'Reply to the same email asking whether it is real',
                'Pay quickly, because the client is busy in meetings today',
                'Not pay, and call the client on their known number',
              ],
              position: 3,
            },
            {
              id: 'q_vas_29',
              lesson_id: 'les_vas_06_03',
              question: 'A job offer asks you to pay a registration fee before you start. What is this most likely to be?',
              options: [
                'A scam',
                'A tax payment',
                'A normal part of hiring',
                'A security deposit you will get back',
              ],
              position: 4,
            },
            {
              id: 'q_vas_30',
              lesson_id: 'les_vas_06_03',
              question: 'You email a customer list to the wrong person by mistake. What should you do first?',
              options: [
                'Delete the sent email so there is no record',
                'Tell the client immediately what happened',
                'Say nothing and hope it is not noticed',
                'Wait until the end of the month to mention it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_vas_07',
      course_id: 'crs_virtual_assistant_55',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_vas_07_01',
          section_id: 'sec_vas_07',
          title: '7.1 Capstone: a week as Bloom Events’ virtual assistant',
          type: 'article',
          summary: 'Triage an inbox, schedule across time zones, update a tracker, write an SOP, prepare an invoice and send a weekly update.',
          implementation_tip: 'Check every time zone answer with a meeting planner.',
          content: `### Capstone: a week as Bloom Events' virtual assistant

Time to put it all together. In this capstone you'll handle a realistic week for Bloom Events: triage an inbox, schedule meetings across time zones, update a tracker, write an SOP, prepare an invoice and send a weekly update. Work in your own practice accounts.

![The capstone in six parts: triage ten emails, schedule three meetings across time zones, update the enquiry tracker, write an SOP, prepare an invoice, and send the weekly update.](/lesson-images/virtual-assistant/capstone-steps.svg)

**The situation.** It's Monday 11 January 2027. You work 09:00 to 15:00 Lagos time. Grace (London) wants a daily update and asks before anything over £100 is spent. Her new client Marcus is in New York.

#### Part 1: Triage the inbox

Decide what to do with each email using the four Ds (delete or archive, do, delegate, defer). Write one line for each: the D, and the action.

1. Newsletter from a wedding magazine.
2. A customer asks the price of the "Gold package"; it's on the price list.
3. The florist sends a quote for £450 for the Okafor wedding.
4. Bank notification: payment of £3,000 received with reference "Okafor deposit".
5. A customer complains their quote hasn't arrived after a week.
6. An email "from Grace" at an unfamiliar address asks you to buy £300 of gift cards urgently.
7. A venue asks for final guest numbers for 6 March by Friday.
8. A software company offers a free trial.
9. Tunde Okafor asks to move his menu tasting to next week.
10. A supplier invoice for £220 that matches an agreed order.

#### Part 2: Schedule across time zones

Write each time in the other people's local times, and check yourself with a meeting planner:

1. Grace wants a call with you on **Tuesday 12 January at 10:00 London time**. What time is it in Lagos?
2. Marcus wants a call with Grace on **Tuesday 12 January at 10:00 New York time**. What time is it in London and in Lagos?
3. Marcus proposes **Thursday 14 January at 16:30 New York time** for a call with a supplier in Nairobi. What's the time and day in Nairobi? Is it a sensible time?
4. Bonus: Marcus wants a regular **Tuesday 10:00 New York** call with Grace. What will it be in London on **Tuesday 16 March 2027**, and why is that different?

Then propose three times for Marcus and Grace next week, written in New York time with London times in brackets, all within both of their 09:00 to 17:00 working days.

#### Part 3: Update the tracker

Build (or update) the enquiry tracker from Module 4 with these rows: the Okafor wedding (now *Booked*, deposit received), the Gold package enquiry (*Quoted*), and the complaining customer (*Quoted*, follow-up overdue). Add a \`COUNTIF\` that counts *Booked* rows.

#### Part 4: Write an SOP

Write an SOP for **"Recording a customer deposit"**, using the format in Module 5, with at least five steps and a final check. Include a payment-safety step.

#### Part 5: Prepare an invoice

You worked **72 hours** for Bloom Events in January at **£10.00 an hour**. Prepare invoice **INV-0042**, dated **1 February 2027**, due in **14 days**, with every part listed in Module 5.

#### Part 6: Send the weekly update

Write Grace's weekly update for the week, using the four parts (done, in progress, needs you, next week). Include the decisions she needs to make.

#### Check your answers

![Answers to check: 10:00 London is 11:00 Lagos; 10:00 New York is 15:00 London and 16:00 Lagos; 16:30 New York on Thursday is 00:30 on Friday in Nairobi; on 16 March 10:00 New York is 14:00 London; the invoice total is 720 pounds, due 15 February.](/lesson-images/virtual-assistant/capstone-answers.svg)

**Triage (one good answer; yours may differ slightly):**

1. Delete or archive (or let a newsletter filter handle it).
2. **Do:** reply with the Gold package details from the price list template.
3. **Delegate:** it's over £100, so add it to Grace's *Needs you* list for approval; label *Waiting*.
4. **Do:** record the deposit in the tracker and send the booking confirmation (following your SOP).
5. **Do now and escalate:** apologise, send the quote today, and tell Grace in the update. Find out why it was missed.
6. **Suspected scam:** don't buy anything. Check with Grace on her known number; report the email.
7. **Defer and delegate:** ask Tunde for final numbers (with a deadline before Friday), label *Waiting*, add a task to reply to the venue by Friday.
8. Delete or archive.
9. **Do:** check the calendar and offer two or three times next week; update the event when agreed.
10. **Do:** it matches an agreed order, so record it for payment in line with Grace's process (and still check the bank details match previous invoices).

**Scheduling:** See the answer card above. For proposed times: a Tuesday at 10:00 New York (15:00 London) works; anything after 12:00 New York is after 17:00 in London, so keep New York times between 09:00 and 12:00.

**Invoice:** INV-0042, dated 1 February 2027, due 15 February 2027, "VA services, 1 to 31 January 2027: 72 hours at £10.00", total **£720.00 (GBP)**, with your details, Grace's business details and how to pay.

#### Share your work

This capstone makes a good **portfolio piece**. Remove anything that looks like real personal data, then save your SOP, tracker (as a screenshot or PDF), invoice template and weekly update in a folder you can show potential clients. Showing how you work is far more convincing than saying you're organised.`,
          lecture_notes: `#### Key points
- The capstone combines triage, time zones, trackers, SOPs, invoices and updates.
- Approvals over the agreed limit go to the client’s Needs you list.
- Suspicious payment requests are checked by phone and never acted on from email alone.
- Always check time zone conversions, especially times that cross midnight and dates near clock changes.
- Your capstone work can become portfolio pieces for clients.

#### Words to know
- **Portfolio:** examples of your work that show potential clients how you work.
- **Escalate:** pass an issue to someone with more authority, such as the client.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_vas_07_02',
          section_id: 'sec_vas_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've learned the skills clients expect from a professional virtual assistant. This lesson sums up the big ideas from every module and gives you ten questions to test yourself before the final test.

![The course in six steps: the VA role and workspace, communication, inbox and calendar, documents and data, organisation and money, and AI and security.](/lesson-images/virtual-assistant/course-map.svg)

#### The big ideas

**Module 1: The VA role.** VAs handle inbox, calendar, documents, customers, research and admin. Clients value reliability, clarity, proactivity, care and trust. Agree tasks, hours, channels, access, decision limits and confidentiality at onboarding. Back up power and internet. Use a password manager, two-step verification and delegated access, never shared passwords by chat.

**Module 2: Communication.** Subject lines with the action and deadline. The point first, only the details needed, a clear action. Plain, polite, direct language. Check templates before sending; BCC for groups. Send call summaries with decisions and actions. Daily updates: done, in progress, needs you, tomorrow. Always write the time zone. Async messages include options and a recommendation.

**Module 3: Inbox and calendar.** Delegated access. Simple labels: Action, Waiting, Reference. Filters and rules sort automatically; test them. Triage with the four Ds: delete, do, delegate, defer. Time zones are offsets from UTC; Lagos is UTC+1 all year, London UTC+0 in winter and UTC+1 in summer, New York UTC−5 in winter and UTC−4 in summer. The US and UK change clocks on different dates. Propose times in the other person's zone, with day and date.

**Module 4: Documents and data.** Numbered folders, file names with year-month-day dates. Viewer, commenter, editor, owner: the least access needed; avoid "anyone with the link" for private files. Trackers with one row per item, consistent formats and drop-down lists. Check your data: read back, totals, sort, duplicates, ask.

**Module 5: Getting organised.** One trusted task list. The Eisenhower matrix: do, schedule, delegate, drop. Ask when priorities clash. SOPs make work consistent and easy to hand over. Track time honestly. Invoices need a unique number, dates, details, total, currency and how to pay. Chase late payments politely; leave tax advice to accountants.

**Module 6: AI and security.** AI drafts, summarises and rewrites; give it the facts and check everything it produces. Ask the client before using AI and remove personal details. Follow data protection principles. Spot phishing: urgency, wrong addresses, links, payment requests. Confirm payment and bank changes through another channel. Know the remote-work scams: fake jobs, overpayments, money mules, fake invoices.

#### Ten questions to test yourself

1. Name five things to agree when onboarding a new client.
2. Why ask for delegated access instead of a client's password?
3. What are the five parts of a clear email?
4. What are the four parts of a daily update, and which matters most?
5. What are the four Ds of email triage?
6. In January, what time is 10:00 London in Lagos, and 10:00 New York in Lagos?
7. Why can the US–UK time difference change for a few weeks each year?
8. What permission would you give someone who only needs to read a contract?
9. What's an SOP, and why write one?
10. What do you do when an email asks you to change a supplier's bank details?

**Answers:**

1. Tasks and priorities, hours and response times, communication channels, access, decision limits, confidentiality.
2. It's safer, the client can see what you do, and access can be removed without changing their password.
3. Greeting, the point first, only the needed details, the action and deadline, the sign-off.
4. Done, in progress, needs you, tomorrow; *needs you* matters most.
5. Delete (or archive), do, delegate, defer.
6. 11:00 in Lagos; 16:00 in Lagos.
7. The two countries start and end daylight saving time on different dates.
8. Viewer.
9. A written, step-by-step procedure; it makes work consistent, reduces mistakes and makes it easy to hand over.
10. Don't act on it from email; confirm with the client or supplier on a known phone number first.

#### Final test tips

- **30 questions, 45 minutes, 70% to pass** (at least 21 correct).
- For time zone questions, **write down the offsets** first, then count the hours.
- Many questions describe a situation and ask what a professional VA should do. Think about **reliability, clarity, client approval and data safety**.
- Flag questions you're unsure of and come back to them.

#### What next?

- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets) to become the client's spreadsheet expert.
- [No-Code AI Automation](/courses/no-code-ai-automation) to automate repetitive tasks.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills) to find clients, price your work and run your business.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Review the big ideas from each module and answer the ten self-test questions without notes.
- For time zone questions, write down the offsets first.
- In situation questions, choose reliability, clarity, client approval and data safety.
- The final test has 30 questions in 45 minutes; 70% (21 correct) passes.

#### Words to know
- **Offset:** the hours a time zone is ahead of or behind UTC.
- **Escalate:** pass an issue to the client or someone with authority.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
