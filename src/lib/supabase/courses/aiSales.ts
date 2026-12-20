import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Sales and Business Development. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_SALES_COURSE: Course = {
  id: 'crs_ai_sales_44',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Sales and Business Development',
  slug: 'ai-for-sales-and-business-development',
  description: 'Use AI to sell more effectively and more honestly. Research accounts and people from reliable sources, write outreach that is genuinely personal rather than spam, prepare for calls and practise objections, turn meetings into accurate notes and follow-ups, draft proposals, keep your pipeline data clean and forecast with care, and look after existing customers. Covers privacy and anti-spam rules, recording consent, honesty and AI disclosure, and how to measure results. For salespeople, founders, account managers and business developers in any country. No coding. Ends with a personal AI sales playbook and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Spend more time with customers and less on admin, while staying honest and compliant.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Account Research with AI',
    'Personalised Outreach',
    'Call Preparation and Role-Play',
    'Meeting Notes and Follow-Up',
    'Proposal Drafting',
    'CRM Data Quality',
    'Account Management',
    'Sales Compliance and Ethics',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-for-sales-and-business-development.svg',
  is_published: true,
  created_at: '2026-12-23T11:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_sales_44',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_asl_00',
      course_id: 'crs_ai_sales_44',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_asl_00_00',
          section_id: 'sec_asl_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Gather your product information and a few target accounts before Module 1.',
          content: `### Welcome to AI for Sales and Business Development

Salespeople often spend less than half their time actually talking to customers. The rest goes on research, writing, notes, updating records and internal reports. AI can take on much of that work, so you have more time for the conversations and relationships that close deals.

AI can also make sales worse: mass-produced "personalised" emails that everyone recognises, invented facts about prospects, careless use of customer data, and deceptive tactics. This course teaches you to use AI in a way that **buyers welcome**: accurate, relevant, respectful and honest.

It's for **salespeople, founders, account managers and business developers**, in any country, selling to businesses or consumers. No coding is needed.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

![Where AI helps across the sales cycle: research, outreach, call preparation, notes and follow-up, proposals, and account care, with a person leading every relationship.](/lesson-images/ai-sales/sales-cycle.svg)

#### 1. What you'll be able to do by the end

- Decide where AI helps in your sales work and what must stay human.
- Use customer and prospect data lawfully and safely.
- Research accounts accurately and write outreach that's genuinely relevant.
- Prepare for calls, practise objections and produce accurate notes and follow-ups.
- Draft proposals, keep pipeline data clean and forecast carefully.
- Look after existing customers and measure what AI changes.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. Some sales or business experience helpful; no coding |
| **Length** | About 14 hours: 4 weeks at about 3 hours a week |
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

**A running example.** You'll follow *Chidi*, an account executive at *SunHarvest Supplies*, a made-up distributor of solar equipment in Lagos selling to installers across West Africa. You'll also meet *Sofia*, founder of a made-up five-person software agency in Lisbon who does her own business development.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | Where AI helps in sales; data, privacy and the rules | About 2 hours |
| **2. Prospecting** | Researching accounts; outreach that isn't spam | About 2 hours |
| **3. Conversations** | Preparing for calls; notes and follow-up | About 2 hours |
| **4. Deals** | Proposals; objections and negotiation | About 2 hours |
| **5. Pipeline and customers** | CRM and forecasting; account management | About 2 hours |
| **6. Responsibility and results** | Honesty and disclosure; measuring and scaling | About 2 hours |
| **7. Capstone and final test** | Your AI sales playbook, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 4 hours |
| **Week 2** | Modules 3 and 4 | 4 hours |
| **Week 3** | Modules 5 and 6 | 4 hours |
| **Week 4** | The capstone, revision and the final test | 2 to 3 hours |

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

- **A computer or phone** and access to an AI assistant.
- **Your sales materials** (or made-up ones): product information, a few target accounts, past emails with personal data removed.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** never send AI writing you haven't read and checked; never invent facts about prospects or your product; follow privacy and anti-spam rules; only use approved tools for customer data; and be honest about who (and what) is communicating.

#### 6. Related ReactJav courses

- [AI for Marketing, SEO and Social Media](/courses/ai-for-marketing-seo-and-social-media): the marketing side of growth.
- [AI for Business and Small Business Owners](/courses/ai-for-business-and-small-business-owners): AI across a small business.
- [No-Code AI Automation (n8n, Zapier, Make)](/courses/no-code-ai-automation): automating sales admin.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- AI can take on research, writing, notes and admin so you spend more time with customers.
- Used badly, it produces spam, invented facts and privacy problems.
- For salespeople, founders and account managers in any country; no coding.
- Golden rules: read and check everything; no invented facts; privacy and anti-spam rules; approved tools; honesty.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Gather your product information and a few target accounts (real or made-up).
- Find out which AI tools your company approves for customer data.
- Note the three sales tasks that take most of your week.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_asl_00_01',
          section_id: 'sec_asl_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_pre_1',
              lesson_id: 'les_asl_00_01',
              question: 'Which sales task is AI usually best suited to?',
              options: [
                'Deciding a final price on a large contract alone',
                'Promising delivery dates without checking stock',
                'Building a trusting relationship with a buyer',
                'Drafting a first version of a follow-up email',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_asl_pre_2',
              lesson_id: 'les_asl_00_01',
              question: 'An AI tool says a prospect’s company “recently raised funding”. What should you do?',
              options: [
                'Check it in a reliable source before using it',
                'Ask the AI if it is sure, and trust its answer',
                'Mention it in your email because AI is usually right',
                'Add more detail to make the claim sound stronger',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_asl_pre_3',
              lesson_id: 'les_asl_00_01',
              question: 'What makes outreach feel personal rather than mass-produced?',
              options: [
                'Including the person’s first name three times',
                'A specific, accurate reason this person might care',
                'Using lots of compliments about their company',
                'Sending the same email to thousands of people',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_asl_pre_4',
              lesson_id: 'les_asl_00_01',
              question: 'Before recording a sales call, what is usually needed?',
              options: [
                'Permission from your own manager only',
                'A paid licence for the recording software',
                'Telling participants and getting consent where required',
                'Nothing, if the recording is only used internally by your own team',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_asl_pre_5',
              lesson_id: 'les_asl_00_01',
              question: 'Where should prices in an AI-drafted proposal come from?',
              options: [
                'The prospect’s budget, increased by ten percent',
                'A competitor’s website found by search',
                'Your official price list or quoting system',
                'Whatever figure the AI suggests as reasonable',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_asl_pre_6',
              lesson_id: 'les_asl_00_01',
              question: 'Why keep sales records (CRM data) accurate?',
              options: [
                'Forecasts, follow-ups and AI summaries all depend on them',
                'Because AI tools work best with more records',
                'Only because auditors ask to see them at the end of each financial year',
                'So the system looks busy to management',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_asl_pre_7',
              lesson_id: 'les_asl_00_01',
              question: 'Is it acceptable to send emails from a made-up AI “sales assistant” persona with a fake photo?',
              options: [
                'Yes, as long as the emails are polite and the products are real',
                'Yes, if the persona has a common name',
                'Only if the emails go to other countries',
                'No, it deceives buyers about who they are dealing with',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_asl_pre_8',
              lesson_id: 'les_asl_00_01',
              question: 'Which measure best shows AI is improving your sales work?',
              options: [
                'The number of prompts you wrote this month and how long each one was',
                'More qualified meetings or wins, not just more emails sent',
                'The total word count of your emails',
                'How many AI tools you have tried',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_01',
      course_id: 'crs_ai_sales_44',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_asl_01_01',
          section_id: 'sec_asl_01',
          title: '1.1 Where AI helps in sales',
          type: 'article',
          summary: 'Tasks AI can take on, what stays human, common mistakes and the working rule.',
          implementation_tip: 'AI drafts; you check, decide and send.',
          content: `### Where AI helps in sales

AI is strong at reading, summarising, drafting and organising. Sales is full of those tasks. But the heart of selling (understanding a customer, earning trust, judging what to offer, keeping promises) stays human.

#### 1. Tasks AI can take on

- **Research:** summarising a company's public information, news and needs.
- **Writing:** first drafts of emails, messages, proposals and follow-ups.
- **Preparation:** call briefs, question lists, objection practice.
- **Admin:** meeting notes, record updates, task lists.
- **Analysis:** spotting patterns in pipeline data and customer feedback.

![Comparison of what AI does well in sales and what stays human: AI researches, drafts, summarises and organises; people build trust, judge, negotiate and keep promises.](/lesson-images/ai-sales/ai-vs-human.svg)

#### 2. Where AI goes wrong in sales

- **Invented facts:** wrong job titles, fake news events, made-up product features.
- **Generic writing:** emails that sound like every other AI email.
- **Overpromising:** confident claims your product can't meet.
- **Data leaks:** customer details pasted into unapproved tools.
- **Tone mistakes** across cultures and languages.

#### 3. The working rule

AI drafts and organises; **you check, decide and send**. Anything factual (names, numbers, product capabilities, prices, dates) is checked against a reliable source.

![A bar chart of a made-up salesperson’s week before and after AI help: hours spent with customers rising from 12 to 18, while research, writing and admin hours fall.](/lesson-images/ai-sales/time-shift.svg)

> **Changes often (last checked December 2026).** AI features in sales software and email tools change every few months. For the current details, see [your sales software’s documentation and the Claude documentation](https://platform.claude.com/docs/en/).

#### 4. Chidi's week

Chidi tracks his week: 9 hours researching installers, 8 writing emails and quotes, 6 updating records. With AI help on research summaries, first drafts and call notes, he gets back about 6 hours for calls and site visits.

#### Your turn

1. Track one week of your sales activities by category.
2. Mark which tasks AI could help with and which stay human.
3. List three ways AI could hurt your sales if used carelessly.
4. Set your personal working rule for AI.

> **Free route:** a free AI assistant and a simple time log are enough.

#### Official pages to bookmark

- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)`,
          lecture_notes: `#### Key points
- AI helps with research, writing, preparation, admin and analysis.
- Trust, judgement, negotiation and promises stay human.
- Watch for invented facts, generic writing, overpromising, data leaks and tone mistakes.
- AI drafts; you check, decide and send.

#### Words to know
- **Account executive:** a salesperson responsible for winning deals.
- **Business development:** finding and building new opportunities.
- **First draft:** a starting version to edit.
- **Source of truth:** the official, reliable place for a fact.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_asl_01_02',
          section_id: 'sec_asl_01',
          title: '1.2 Data, privacy and the rules',
          type: 'article',
          summary: 'Personal data, anti-spam and marketing rules, approved tools and data sources.',
          implementation_tip: 'Follow the strictest rule that applies.',
          content: `### Data, privacy and the rules

Sales runs on information about people and companies. Privacy and anti-spam laws decide what you may collect, how you may contact people, and what tools may process their data.

#### 1. Personal data in sales

Names, work emails, phone numbers, notes about conversations and preferences are personal data. Data protection laws (like the GDPR in Europe, and similar laws in many countries) generally require:

- A **lawful basis** for using it (for business contacts this is often legitimate interests, with a balancing test).
- **Transparency:** telling people how you use their data.
- **Minimisation:** only what you need.
- **Rights:** people can object to direct marketing and ask for access or deletion.

#### 2. Anti-spam and direct marketing rules

Rules differ by country and by whether you contact businesses or consumers:

- Some require **prior consent** for marketing emails or messages (for example Canada's anti-spam law, and rules for consumers in the EU and UK).
- Others allow business emails but require **honest headers and subject lines, your address, and an easy opt-out** (for example the US CAN-SPAM Act).
- Calling and messaging rules (do-not-call lists, hours) also vary.

When contacting people in several countries, follow the strictest rule that applies.

![A compliance check before outreach: lawful basis, the country’s marketing rules, honest sender and subject, an easy opt-out, and respecting objections.](/lesson-images/ai-sales/compliance-check.svg)

#### 3. AI tools and customer data

- Use only **approved** AI tools for customer or prospect data; check contracts cover data protection and that data isn't used for training without agreement.
- Don't paste confidential deal terms or customer data into personal accounts.
- Remove or mask details when you don't need them.

#### 4. Buying lists and scraping

Bought lists often lack consent and contain errors. Scraping websites or social networks may breach their terms and privacy law. Prefer contacts who engage with you, introductions, events and well-sourced data with clear legal grounds.

![A static table of outreach rules by audience: EU and UK consumers need consent for marketing email; EU and UK business contacts may often be emailed with opt-out under conditions; US commercial email needs honest headers, address and opt-out; Canada generally needs consent.](/lesson-images/ai-sales/country-rules.svg)

> **Changes often (last checked December 2026).** Marketing and privacy rules change and differ by country and sector. For the current details, see [the US FTC’s CAN-SPAM guide, Canada’s anti-spam legislation site and your data protection authority](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).

#### 5. Sofia's clean-up

Sofia had bought a list of 2,000 "decision-makers". She stops using it, builds a smaller list from people who attended her talks, downloaded her guides or were introduced, records the basis for each, and adds a clear opt-out to every email.

#### Your turn

1. Find out which AI tools your organisation approves for customer data.
2. Note the marketing rules for your three main countries.
3. Check your email templates include honest headers and an opt-out.
4. Review where your prospect data comes from.

> **Free route:** official regulator guidance is free to read.

#### Official pages to bookmark

- [US FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [Canada’s anti-spam legislation](https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en)
- [UK ICO: direct marketing guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Sales data about people is personal data: lawful basis, transparency, minimisation, rights.
- Marketing rules vary: consent-based in some places, opt-out-based in others; follow the strictest that applies.
- Use approved AI tools for customer data; mask what you don't need.
- Avoid bought lists without clear grounds and scraping against terms or law.

#### Words to know
- **Lawful basis:** a legal reason to use personal data.
- **Legitimate interests:** a lawful basis requiring a balancing test.
- **Opt-out:** a way to stop receiving messages.
- **Direct marketing:** promotional messages sent to individuals.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_01_03',
          section_id: 'sec_asl_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of sales AI foundations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_01',
              lesson_id: 'les_asl_01_03',
              question: 'Which part of selling should stay firmly human?',
              options: [
                'Earning trust and making commitments',
                'Drafting a first version of an email',
                'Tidying notes into a clear list',
                'Summarising a long public report',
              ],
              position: 1,
            },
            {
              id: 'q_asl_02',
              lesson_id: 'les_asl_01_03',
              question: 'An AI draft says your product “integrates with every accounting system”. What should you do?',
              options: [
                'Ask the AI to make the claim sound stronger',
                'Check it against product documentation before sending',
                'Add “probably” and send it unchanged',
                'Send it, since confident claims win more deals than careful ones do',
              ],
              position: 2,
            },
            {
              id: 'q_asl_03',
              lesson_id: 'les_asl_01_03',
              question: 'You email prospects in several countries with different rules. Which approach is safest?',
              options: [
                'Follow only your own country’s rule',
                'Follow no rule, since emails are business',
                'Follow the most relaxed rule among them',
                'Follow the strictest rule that applies',
              ],
              position: 3,
            },
            {
              id: 'q_asl_04',
              lesson_id: 'les_asl_01_03',
              question: 'Where may you paste a customer’s contract details for AI help?',
              options: [
                'Only into AI tools your organisation has approved',
                'Any free AI tool with a good reputation',
                'Any tool, as long as you remove the logo',
                'A personal account, as long as you delete the conversation afterwards',
              ],
              position: 4,
            },
            {
              id: 'q_asl_05',
              lesson_id: 'les_asl_01_03',
              question: 'What must commercial emails include under rules like CAN-SPAM?',
              options: [
                'A photo of the sender and a company logo',
                'At least three links to your website',
                'Honest headers, your address and an easy opt-out',
                'A discount code valid for one week',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_02',
      course_id: 'crs_ai_sales_44',
      title: 'Module 2: Prospecting',
      position: 3,
      lessons: [
        {
          id: 'les_asl_02_01',
          section_id: 'sec_asl_02',
          title: '2.1 Researching accounts',
          type: 'article',
          summary: 'Ideal customer profiles, reliable sources, AI summaries with sources, and verification.',
          implementation_tip: 'Summarise sources; never invent.',
          content: `### Researching accounts

Good research makes every later step better: the right targets, relevant messages, smarter questions. AI speeds research up, but it also invents plausible details. Use it to **summarise sources you provide or can check**, not as a source itself.

#### 1. Define who you're looking for

Write your **ideal customer profile (ICP)**: industry, size, region, situations that create need (for example "installers expanding into commercial projects"), and signs of a poor fit. Ask AI to help you sharpen it from your best past customers.

#### 2. Gather from reliable sources

- The company's **website**, reports, job ads and press releases.
- **Official registers** and filings where available.
- **News** from reputable outlets.
- Your **own records**: past contacts, tickets, orders.

Then ask AI to summarise what you collected:

\`\`\`text
Here are notes and links I gathered about Akin Solar Installers (below).
Summarise: what they do, recent changes, likely priorities this year, and
questions I should ask. Only use the information below. If something isn't
covered, write "unknown". List which source each point came from.
[paste your notes and excerpts]
\`\`\`

![A research workflow: define the ideal customer, gather from reliable sources, have AI summarise only those sources with citations, verify key facts, and write an account brief.](/lesson-images/ai-sales/research-flow.svg)

#### 3. Verify before you use it

Check every fact you'll mention: names and titles (people change jobs), numbers, events and dates. If you can't verify it, don't use it.

#### 4. Research tools with AI built in

Some sales tools search the web and company databases for you. They save time but can still be outdated or wrong, and some data may come from sources with unclear legal grounds. Check their accuracy and their data practices.

![A static account brief: company, what they do, recent change, likely priorities, open questions, and a fact flagged as unverified that must be checked before use.](/lesson-images/ai-sales/account-brief.svg)

> **Changes often (last checked December 2026).** Sales intelligence tools and their data sources change often. For the current details, see [each tool’s documentation and data protection information](https://platform.claude.com/docs/en/).

#### 5. Chidi's research routine

Chidi spends 15 minutes per target installer: website, job ads, social posts, and SunHarvest's own order history. AI turns his notes into a one-page brief with sources. One AI suggestion that an installer "won a government contract" turns out to be a different company; he drops it.

#### Your turn

1. Write or update your ideal customer profile.
2. Research two accounts from reliable sources.
3. Use AI to summarise them with sources and unknowns marked.
4. Verify every fact you'd mention, and note what you dropped.

> **Free route:** company websites, public registers and a free AI assistant are enough.

#### Official pages to bookmark

- [Claude documentation: reducing hallucinations](https://platform.claude.com/docs/en/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Define an ideal customer profile first.
- Gather from reliable sources; let AI summarise only what you provide, with sources and unknowns.
- Verify every fact you'll mention; drop what you can't verify.
- Check AI-powered research tools for accuracy and lawful data.

#### Words to know
- **ICP:** ideal customer profile.
- **Account brief:** a short summary of a target company.
- **Verification:** checking a fact against a reliable source.
- **Hallucination:** an AI-invented detail presented as fact.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_02_02',
          section_id: 'sec_asl_02',
          title: '2.2 Outreach that isn’t spam',
          type: 'article',
          summary: 'Real personalisation, drafting and editing, sequences and platform rules.',
          implementation_tip: 'Specific, true and short.',
          content: `### Outreach that isn't spam

Buyers receive more AI-written outreach than ever, and most of it is ignored. What works is the opposite of volume: **a relevant reason, said briefly, to the right person**.

#### 1. What real personalisation means

Not "I loved your recent post!" but a specific, accurate connection between their situation and something useful you offer:

> "Your team is hiring commercial project managers, which usually means bigger rooftop jobs. Installers in that stage often struggle to get 50 kW inverters within a week; we keep them in stock in Lagos and Accra. Worth a 15-minute call next week?"

#### 2. Using AI to draft

Give AI your verified brief, your offer, your tone and a length limit:

\`\`\`text
Write a cold email under 90 words to Funmi, operations lead at Akin Solar.
Use only these facts: [verified brief]. Our relevant offer: [offer].
Tone: plain, respectful, no hype, no flattery. One clear question at the end.
Write three subject line options under 6 words.
\`\`\`

Then **edit it into your own voice**: remove generic phrases, check every fact, read it aloud.

![Comparison of generic AI outreach and real personalisation: generic flatters, talks about the seller, is long and pushes a demo; real names a specific situation, offers relevant help, is short and asks one easy question.](/lesson-images/ai-sales/generic-vs-real.svg)

#### 3. Sequences and volume

Follow up a small number of times, adding value each time (a useful case study, an answer to a likely question), and stop when people don't respond or ask you to. Mass-sending AI emails damages your domain's reputation, annoys buyers and may break the law.

#### 4. Messages on social networks

Follow each platform's rules on automation. Many forbid automated messaging and scraping. Write messages yourself, with AI help, rather than letting bots send them.

![A static email review: an AI draft with a flattering opening flagged for removal, an invented statistic flagged, a specific reason kept, and a clear question and opt-out line kept.](/lesson-images/ai-sales/email-review.svg)

> **Changes often (last checked December 2026).** Email provider sending rules and social network automation policies change regularly. For the current details, see [the US FTC’s CAN-SPAM guide and each platform’s terms](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).

#### 5. Sofia's results

Sofia replaces 200 generic AI emails a week with 25 researched ones she edits herself. Replies rise from 1% to 12%, and meetings from 1 to 4 a week.

#### Your turn

1. Write a researched outreach email with AI help, then edit it in your voice.
2. Remove every unverified fact and generic phrase.
3. Plan a three-step follow-up that adds value each time.
4. Check your messages meet the rules from Lesson 1.2.

> **Free route:** a free AI assistant and your normal email are enough.

#### Official pages to bookmark

- [US FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [UK ICO: direct marketing guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)
- [Canada’s anti-spam legislation](https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en)`,
          lecture_notes: `#### Key points
- Real personalisation is a specific, accurate reason the person might care.
- Give AI verified facts, offer, tone and length; then edit into your voice.
- Follow up a few times with added value; stop when asked.
- Mass AI sending harms reputation and may break rules; follow platform policies.

#### Words to know
- **Cold email:** a first message to someone you haven't contacted.
- **Sequence:** a planned series of follow-ups.
- **Sender reputation:** how email providers judge your messages.
- **Subject line:** the email's title in the inbox.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_02_03',
          section_id: 'sec_asl_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI for prospecting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_06',
              lesson_id: 'les_asl_02_03',
              question: 'How should AI be used in account research?',
              options: [
                'To summarise sources you gathered, with unknowns marked',
                'To create a profile photo for the prospect',
                'To guess details you could not find yourself',
                'As the main source of facts about a prospect and their company',
              ],
              position: 1,
            },
            {
              id: 'q_asl_07',
              lesson_id: 'les_asl_02_03',
              question: 'A person in your brief may have changed jobs. What should you do?',
              options: [
                'Ask the AI which title is more likely',
                'Send to both companies to be safe',
                'Use the old title, since it was correct when you last checked it',
                'Verify their current role before contacting them',
              ],
              position: 2,
            },
            {
              id: 'q_asl_08',
              lesson_id: 'les_asl_02_03',
              question: 'Which opening line is most likely to get a reply?',
              options: [
                '“I hope this email finds you very well today.”',
                '“We are the world’s leading provider of solutions.”',
                '“I was amazed by your company’s incredible growth!”',
                'A specific, true reason linked to their situation',
              ],
              position: 3,
            },
            {
              id: 'q_asl_09',
              lesson_id: 'les_asl_02_03',
              question: 'What should you do with an AI-drafted email before sending?',
              options: [
                'Send it immediately to save time',
                'Edit it into your voice and check every fact',
                'Add more statistics to sound expert',
                'Make it longer so it looks more thorough and well researched',
              ],
              position: 4,
            },
            {
              id: 'q_asl_10',
              lesson_id: 'les_asl_02_03',
              question: 'Why avoid sending large volumes of AI-written emails?',
              options: [
                'Buyers can only read one email per week',
                'Email systems cannot send more than ten a day',
                'It harms your reputation and may break the rules',
                'AI emails are always longer than allowed',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_03',
      course_id: 'crs_ai_sales_44',
      title: 'Module 3: Conversations',
      position: 4,
      lessons: [
        {
          id: 'les_asl_03_01',
          section_id: 'sec_asl_03',
          title: '3.1 Preparing for calls and meetings',
          type: 'article',
          summary: 'Call plans, discovery questions, AI role-play and cultural preparation.',
          implementation_tip: 'Listen more than you talk.',
          content: `### Preparing for calls and meetings

A well-prepared call feels like a conversation with someone who understands the buyer's world. AI helps you prepare faster and practise harder.

#### 1. A call brief

Ask AI to turn your account brief and past notes into a one-page call plan:

- Goal of the call and what a good outcome looks like.
- What you know (verified) and what you need to find out.
- Five open questions about their situation and priorities.
- Likely concerns and honest answers.
- Next step to propose.

![The call preparation cycle: review the account, set a goal, plan questions, practise objections with AI, and agree the next step to propose.](/lesson-images/ai-sales/call-prep.svg)

#### 2. Questions that matter

Good discovery questions are **open**, about **their** world, and lead to specifics: "How are you handling inverter delays on bigger jobs today?" AI can suggest questions; you choose the ones that fit the person and the moment.

#### 3. Role-play with AI

Ask AI to play the buyer, with a realistic personality and concerns, and practise:

\`\`\`text
Play Funmi, operations lead at a solar installer in Lagos. You are busy and
sceptical of new suppliers because one let you down last year. Ask hard
questions about delivery times and warranty. Keep replies short. After 8
exchanges, give me feedback: what I did well, where I talked too much, and
which concerns I didn't address.
\`\`\`

#### 4. Cultural and language preparation

Ask AI about business etiquette, meeting norms and language choices for the region, then confirm with colleagues or local contacts. Don't rely on stereotypes.

![A static one-page call plan: goal, known facts, unknowns to discover, three questions, a likely concern with an honest answer, and the next step to propose.](/lesson-images/ai-sales/call-plan.svg)

> **Changes often (last checked December 2026).** AI meeting preparation features in calendars and sales tools change often. For the current details, see [your tools’ documentation](https://platform.claude.com/docs/en/).

#### 5. Chidi's practice

Before a big distributor meeting in Accra, Chidi role-plays the buyer with AI three times. Feedback shows he talks about SunHarvest's warehouse before asking anything. In the real meeting he leads with questions, learns their main problem is warranty handling, and shapes his offer around it.

#### Your turn

1. Write a call plan for an upcoming (or made-up) meeting.
2. Draft ten questions with AI and pick your best five.
3. Role-play the call twice and note the feedback.
4. Check etiquette for the buyer's region with a real person if possible.

> **Free route:** a free AI assistant is enough for briefs and role-play.

#### Official pages to bookmark

- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Call plans: goal, known facts, unknowns, questions, concerns with honest answers, next step.
- Good questions are open and about the buyer's world.
- Role-play with AI as a realistic buyer and ask for feedback.
- Check cultural norms with real people; avoid stereotypes.

#### Words to know
- **Discovery:** learning the buyer's situation and needs.
- **Open question:** one that can't be answered yes or no.
- **Role-play:** practising a conversation with a stand-in.
- **Next step:** a specific, agreed action after a meeting.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_03_02',
          section_id: 'sec_asl_03',
          title: '3.2 Notes, summaries and follow-up',
          type: 'article',
          summary: 'Recording consent, accurate summaries, follow-up emails and record updates.',
          implementation_tip: 'Never record a commitment you didn’t make.',
          content: `### Notes, summaries and follow-up

After the call, AI can turn notes or recordings into accurate summaries, record updates and follow-up emails in minutes. Accuracy and consent are what matter most.

#### 1. Recording and consent

If you use a tool that records or transcribes calls, tell participants at the start and get consent where the law requires it. Rules vary: some places require all parties' consent. Respect people who say no; take notes instead. Check your company's policy and where recordings are stored.

#### 2. Accurate summaries

Ask AI for a structured summary from your notes or transcript, and **check it against what was actually said**:

- Their situation and needs in their words.
- Decisions and agreed next steps, with owners and dates.
- Open questions and concerns.
- Anything you promised.

AI summaries sometimes invent agreements or miss caveats. Never send or record commitments you didn't make.

![After the call: get consent if recording, summarise from notes or transcript, check accuracy, update the sales record, and send a follow-up the buyer can confirm.](/lesson-images/ai-sales/after-call.svg)

#### 3. Follow-up emails

Send a short follow-up the same day: thanks, their key points, agreed next steps, and anything you promised to send. Ask them to correct anything you got wrong; it builds trust.

#### 4. Updating records

Update the sales record (CRM) with the summary, stage, next step and date. Many tools can draft these updates; check them, especially deal amounts and dates.

![A static summary check: AI summary lines compared with the call, with need and next step correct, a discount the salesperson never offered flagged, and a missing concern added.](/lesson-images/ai-sales/summary-check.svg)

> **Changes often (last checked December 2026).** Call recording, transcription and CRM update features change frequently, and recording laws differ by place. For the current details, see [your tool’s documentation and your data protection authority](https://platform.claude.com/docs/en/).

#### 5. Sofia's catch

Sofia's AI summary says a client "approved the budget". The client actually said they'd "take it to the board". Her follow-up email states the correct next step, and the client thanks her for the clarity.

#### Your turn

1. Write a recording consent line for your calls.
2. Summarise a call (real with consent, or role-played) with AI and check every line.
3. Write the same-day follow-up email.
4. Update a sales record with stage, next step and date.

> **Free route:** your own notes and a free AI assistant are enough; recording tools are optional.

#### Official pages to bookmark

- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [UK ICO: guidance for organisations](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)
- [Claude documentation (summarisation guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Tell participants about recording; get consent where required; respect refusals.
- Check AI summaries against what was said; never record commitments you didn't make.
- Send a same-day follow-up and invite corrections.
- Update records with stage, next step and date; check amounts and dates.

#### Words to know
- **Transcript:** a written record of a conversation.
- **CRM:** customer relationship management system.
- **Deal stage:** where an opportunity is in the sales process.
- **Commitment:** something promised to the buyer.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_03_03',
          section_id: 'sec_asl_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI for sales conversations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_11',
              lesson_id: 'les_asl_03_03',
              question: 'What should a call plan include?',
              options: [
                'A goal, questions, likely concerns and a next step',
                'The prospect’s personal social media history',
                'A script to read without stopping or listening to the buyer',
                'A list of every product feature you sell',
              ],
              position: 1,
            },
            {
              id: 'q_asl_12',
              lesson_id: 'les_asl_03_03',
              question: 'How can AI role-play help you prepare?',
              options: [
                'By playing a realistic buyer and giving feedback',
                'By writing the buyer’s answers in advance',
                'By joining the real call and speaking to the buyer pretending to be you',
                'By deciding the price before the meeting',
              ],
              position: 2,
            },
            {
              id: 'q_asl_13',
              lesson_id: 'les_asl_03_03',
              question: 'Before recording a sales call, what should you do?',
              options: [
                'Ask your manager instead of the buyer',
                'Record quietly so the buyer acts naturally',
                'Tell participants and get consent where required',
                'Only tell the buyer if they ask directly',
              ],
              position: 3,
            },
            {
              id: 'q_asl_14',
              lesson_id: 'les_asl_03_03',
              question: 'An AI summary says you offered a discount you never offered. What should you do?',
              options: [
                'Keep it, since the buyer may like the offer',
                'Ask the AI whether you offered it',
                'Send it and explain it later if needed',
                'Remove it before saving or sending anything',
              ],
              position: 4,
            },
            {
              id: 'q_asl_15',
              lesson_id: 'les_asl_03_03',
              question: 'Why invite the buyer to correct your follow-up summary?',
              options: [
                'It makes the email longer and more formal',
                'It catches mistakes and builds trust',
                'It lets you avoid writing a summary',
                'It is required by every email provider',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_04',
      course_id: 'crs_ai_sales_44',
      title: 'Module 4: Deals',
      position: 5,
      lessons: [
        {
          id: 'les_asl_04_01',
          section_id: 'sec_asl_04',
          title: '4.1 Proposals and quotes',
          type: 'article',
          summary: 'Buyer-centred structure, drafting from approved sources, checks and libraries.',
          implementation_tip: 'Prices and terms from official systems.',
          content: `### Proposals and quotes

Proposals win or lose deals. AI can produce a polished first draft in minutes, tailored to the buyer's words. But every promise in a proposal is a commitment, so facts, prices and terms must come from reliable sources.

#### 1. A buyer-centred structure

1. **Their situation and goals**, in their words (from your notes).
2. **What you propose** and how it addresses each goal.
3. **Evidence:** relevant, real case studies or references.
4. **Plan and timeline.**
5. **Investment:** prices and terms from your official quote.
6. **Next steps.**

#### 2. Drafting with AI

\`\`\`text
Draft a proposal for Akin Solar using the structure below. Use only:
- Their goals (from my call notes): [paste]
- Our offer and product facts: [paste from official product sheet]
- One case study: [paste approved case study]
Don't include prices; I'll add them from our quote system.
Plain language, under 2 pages, no exaggeration.
\`\`\`

![Layers of a proposal and where each comes from: buyer goals from call notes, offer from product documents, evidence from approved case studies, prices from the quote system, and terms from approved legal templates.](/lesson-images/ai-sales/proposal-sources.svg)

#### 3. Check before sending

- Every **capability claim** matches product documentation.
- **Prices, discounts and dates** come from your systems and approvals.
- **Case studies and references** are real and approved for sharing.
- **Legal terms** use approved templates; changes go through the right people.
- No **confidential** information from other customers.

#### 4. Tailoring at scale

For many similar proposals, keep a library of approved building blocks (descriptions, case studies, standard terms) and let AI assemble and tailor them, rather than generating new claims each time.

![A static proposal check: buyer goals matched, delivery time claim checked against stock policy, a warranty claim of 10 years flagged because the official warranty is 5 years, prices from the quote system, and terms from template.](/lesson-images/ai-sales/proposal-check.svg)

> **Changes often (last checked December 2026).** Proposal and quoting software with AI features change frequently. For the current details, see [your tools’ documentation](https://platform.claude.com/docs/en/).

#### 5. Sofia's proposal library

Sofia builds a folder of approved blocks: service descriptions, three case studies with client permission, standard terms. AI tailors them to each client's notes. Proposals take an hour instead of a day, and nothing goes out she can't deliver.

#### Your turn

1. Gather approved building blocks for your proposals.
2. Draft a proposal with AI from notes and blocks (no prices).
3. Add prices and terms from official sources.
4. Run the five checks and fix anything wrong.

> **Free route:** a free AI assistant and your documents are enough.

#### Official pages to bookmark

- [Claude documentation (long document prompting)](https://platform.claude.com/docs/en/)
- [US FTC: endorsements and reviews guidance](https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Structure proposals around the buyer's goals, offer, evidence, plan, investment and next steps.
- AI drafts from your notes and approved sources; prices and terms come from official systems.
- Check capabilities, prices, case studies, terms and confidentiality before sending.
- Use a library of approved building blocks for scale.

#### Words to know
- **Proposal:** a written offer tailored to a buyer.
- **Quote:** an official price offer.
- **Case study:** a real example of results for a customer.
- **Building block:** approved reusable content.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_04_02',
          section_id: 'sec_asl_04',
          title: '4.2 Objections and negotiation',
          type: 'article',
          summary: 'Understanding objections, honest preparation, negotiation prep and ethics.',
          implementation_tip: 'Understand before answering.',
          content: `### Objections and negotiation

Objections are information: they show what a buyer worries about. Negotiation is finding an agreement that works for both sides. AI helps you prepare; honesty and judgement win.

#### 1. Understanding objections

Common objections: price, timing, risk of change, existing supplier, internal approval, product fit. Behind each is a real concern. Ask before answering: "What would need to be true for this to work for you?"

#### 2. Preparing with AI

Ask AI to list likely objections for this buyer and draft honest responses, then rewrite them in your words. Never prepare answers that mislead: if your product doesn't fit, say so.

![A cycle for handling objections: listen fully, ask what is behind it, acknowledge, respond honestly with evidence, and check whether it is resolved.](/lesson-images/ai-sales/objection-cycle.svg)

#### 3. Negotiation preparation

Use AI to help prepare, not to decide:

- Your **goals** and your **walk-away point**.
- The buyer's likely interests and constraints.
- **Options** that create value (delivery terms, payment terms, volume, support) beyond price.
- Your best alternative if there's no deal.

#### 4. Ethics

No false deadlines, fake competing offers, or pressure tactics that exploit people. These damage trust and may break consumer protection laws. AI should never be used to generate manipulative scripts.

![A static negotiation preparation sheet: our goal, walk-away point, buyer interests, value options beyond price, and a tactic flagged as unacceptable.](/lesson-images/ai-sales/negotiation-prep.svg)

> **Changes often (last checked December 2026).** AI coaching tools for sales calls and negotiation change often. For the current details, see [your tools’ documentation](https://platform.claude.com/docs/en/).

#### 5. Chidi's price objection

A distributor says SunHarvest is 6% more expensive. Instead of discounting, Chidi asks what failures cost them last year. Warranty delays cost far more than 6%. He offers a local warranty desk; they sign at full price.

#### Your turn

1. List your five most common objections and what's usually behind them.
2. Draft honest responses with AI, then rewrite them yourself.
3. Prepare a negotiation sheet for a real or made-up deal.
4. Role-play the negotiation with AI playing the buyer.

> **Free route:** a free AI assistant and a document are enough.

#### Official pages to bookmark

- [US FTC: business guidance on advertising and marketing](https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Objections reveal concerns; ask what's behind them before answering.
- Prepare honest responses with AI, in your own words.
- Negotiation prep: goals, walk-away point, buyer interests, value options, alternatives.
- No false deadlines, fake offers or manipulation.

#### Words to know
- **Objection:** a buyer's concern or reason not to proceed.
- **Walk-away point:** the least acceptable deal.
- **Value option:** something other than price that matters to the buyer.
- **Alternative:** what you do if there's no agreement.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_04_03',
          section_id: 'sec_asl_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI for deals.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_16',
              lesson_id: 'les_asl_04_03',
              question: 'Where should prices in a proposal come from?',
              options: [
                'The buyer’s budget plus a margin',
                'Your official quote system',
                'The AI’s estimate of a fair price',
                'A figure from a competitor’s website',
              ],
              position: 1,
            },
            {
              id: 'q_asl_17',
              lesson_id: 'les_asl_04_03',
              question: 'An AI draft promises a longer warranty than you offer. What should you do?',
              options: [
                'Leave it and fix it after signing',
                'Make it vaguer so no one notices',
                'Correct it to the official warranty',
                'Keep it to help win the deal',
              ],
              position: 2,
            },
            {
              id: 'q_asl_18',
              lesson_id: 'les_asl_04_03',
              question: 'What is a good first response to an objection?',
              options: [
                'Offer a discount immediately',
                'Repeat your main sales pitch',
                'Ask what’s behind it',
                'Move on to a different topic',
              ],
              position: 3,
            },
            {
              id: 'q_asl_19',
              lesson_id: 'les_asl_04_03',
              question: 'Which is a value option beyond price?',
              options: [
                'A made-up competing offer',
                'A fake deadline to add urgency',
                'A longer list of product features',
                'Better payment terms or local support',
              ],
              position: 4,
            },
            {
              id: 'q_asl_20',
              lesson_id: 'les_asl_04_03',
              question: 'Which negotiation tactic is unacceptable?',
              options: [
                'Inventing a competing offer to pressure the buyer',
                'Asking about the buyer’s priorities',
                'Knowing your walk-away point in advance of the meeting',
                'Offering options that suit both sides of the deal well',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_05',
      course_id: 'crs_ai_sales_44',
      title: 'Module 5: Pipeline and customers',
      position: 6,
      lessons: [
        {
          id: 'les_asl_05_01',
          section_id: 'sec_asl_05',
          title: '5.1 CRM data and forecasting',
          type: 'article',
          summary: 'Clean data habits, AI pipeline summaries, risk signals and careful forecasts.',
          implementation_tip: 'AI flags; spreadsheets calculate.',
          content: `### CRM data and forecasting

Your customer relationship management (CRM) system is only as useful as its data. AI can help keep records clean and spot risks, but forecasts still need human judgement.

#### 1. Clean data habits

- Update deals **after every meaningful interaction**: stage, next step, date, amount.
- Use AI to **draft** updates from notes and emails; you check them.
- Remove duplicates and outdated contacts regularly.
- Record only the personal data you need.

#### 2. AI summaries of the pipeline

AI can summarise your pipeline from an export: deals stuck in one stage, deals with no next step, deals closing this month with no recent contact.

\`\`\`text
Here is my pipeline export (CSV columns: deal, stage, amount, close_date,
last_activity, next_step). List deals with no next step, deals with no
activity in 21 days, and deals closing this month. Don't calculate totals;
I'll do those in the spreadsheet.
\`\`\`

![A sales pipeline funnel with made-up numbers: 120 leads, 48 qualified, 22 proposals, 9 negotiations, and 5 won.](/lesson-images/ai-sales/pipeline-funnel.svg)

#### 3. Deal risk signals

Common signals: no next step, close date pushed repeatedly, only one contact involved, no access to the decision-maker, buyer has gone quiet. AI can flag these; you decide what to do.

#### 4. Forecasting with care

Forecasts combine **data** (stage, history) and **judgement** (what you know about each deal). Use spreadsheets or your CRM's reports for the numbers. AI can explain trends or draft your forecast commentary, but don't let it calculate totals or invent probabilities.

![A static deal risk list: three deals flagged with reasons such as no next step, close date moved three times, and single contact, with a recommended action for each.](/lesson-images/ai-sales/deal-risks.svg)

> **Changes often (last checked December 2026).** AI features inside CRM systems are changing rapidly. For the current details, see [your CRM’s documentation and Google Sheets help for spreadsheet work](https://support.google.com/docs).

#### 5. Chidi's honest forecast

Chidi's CRM says he'll hit target. His AI pipeline review flags four "commit" deals with no activity in a month. He calls them: two have slipped to next quarter. His forecast is lower but accurate, and his manager plans accordingly.

#### Your turn

1. Update every open deal with stage, next step and date.
2. Export your pipeline and ask AI to flag risks (no totals).
3. Calculate totals in a spreadsheet.
4. Write a forecast with your judgement on each large deal.

> **Free route:** free spreadsheets and a free AI assistant are enough.

#### Official pages to bookmark

- [Google Sheets help](https://support.google.com/docs)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Claude documentation (working with data)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Update deals after every interaction; AI drafts, you check; minimise personal data.
- AI summaries flag stuck deals, missing next steps and stale contacts.
- Risk signals: no next step, slipping dates, single contact, no decision-maker, silence.
- Forecasts combine data and judgement; calculate totals in spreadsheets.

#### Words to know
- **Pipeline:** open deals at each stage.
- **Next step:** the agreed action that moves a deal forward.
- **Forecast:** expected sales in a period.
- **Single-threaded:** a deal relying on one contact.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_05_02',
          section_id: 'sec_asl_05',
          title: '5.2 Account management and renewals',
          type: 'article',
          summary: 'Account health, business reviews, honest growth and churn prevention.',
          implementation_tip: 'Help first, sell second.',
          content: `### Account management and renewals

Keeping and growing existing customers is usually easier and more valuable than finding new ones. AI helps you stay attentive to many accounts at once.

#### 1. Account health

Track signals such as usage or order patterns, support tickets, satisfaction scores, payment behaviour, contact changes and engagement. AI can summarise recent activity per account and suggest which need attention.

![The account care cycle: monitor health signals, review accounts, reach out with value, solve problems, and agree renewal or growth.](/lesson-images/ai-sales/account-care.svg)

#### 2. Business reviews

Before regular reviews with key customers, ask AI to draft a summary of the period: orders, issues and how they were resolved, outcomes achieved, and questions for the customer. Check every number against your systems.

#### 3. Growing accounts honestly

Recommend more only when it helps the customer: "Your installation volumes doubled; a regional stock agreement would cut your delivery times." AI can spot patterns; you judge fit.

#### 4. Preventing churn

When signals turn negative (falling orders, complaints, a key contact leaving), act early: call, listen, fix. AI can draft a check-in message, but the conversation is yours.

![A static account health board: four customers with order trend, open tickets and a status, with one account flagged at risk because orders fell 40% and the main contact left.](/lesson-images/ai-sales/health-board.svg)

> **Changes often (last checked December 2026).** Customer success and account management tools with AI features change frequently. For the current details, see [your tools’ documentation](https://platform.claude.com/docs/en/).

#### 5. Sofia's renewal save

AI flags that one client's support requests tripled after a staff change. Sofia calls, learns their new manager doesn't know how to use the system, and runs a free training session. The client renews and adds a new project.

#### Your turn

1. List health signals for your accounts.
2. Ask AI to summarise recent activity for five accounts and flag risks.
3. Prepare a business review summary for one customer.
4. Plan outreach for any at-risk account.

> **Free route:** a spreadsheet of account data and a free AI assistant are enough.

#### Official pages to bookmark

- [Google Sheets help](https://support.google.com/docs)
- [Claude documentation (summarisation guidance)](https://platform.claude.com/docs/en/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Track account health signals; AI summarises activity and flags attention.
- Prepare business reviews with AI drafts; check every number.
- Grow accounts only where it genuinely helps the customer.
- Act early on churn signals with real conversations.

#### Words to know
- **Account health:** signs a customer is satisfied and growing.
- **Churn:** customers leaving.
- **Business review:** a regular meeting reviewing results with a customer.
- **Upsell:** selling more to an existing customer.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_05_03',
          section_id: 'sec_asl_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of pipeline and account management.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_21',
              lesson_id: 'les_asl_05_03',
              question: 'What is the best use of AI with your pipeline export?',
              options: [
                'Calculating the quarter’s total forecast exactly, to the last cent',
                'Flagging deals with no next step or no recent activity',
                'Deleting deals that look unlikely to close',
                'Changing deal stages without your review',
              ],
              position: 1,
            },
            {
              id: 'q_asl_22',
              lesson_id: 'les_asl_05_03',
              question: 'A deal’s close date has moved three times. What does that signal?',
              options: [
                'The CRM system has a technical error',
                'The deal is certain to close very soon, so you can stop following up',
                'The deal may be at risk and needs re-qualifying',
                'The buyer wants a larger order size',
              ],
              position: 2,
            },
            {
              id: 'q_asl_23',
              lesson_id: 'les_asl_05_03',
              question: 'Where should forecast totals be calculated?',
              options: [
                'In a spreadsheet or the CRM’s reports',
                'In an email to your manager',
                'In your head during the meeting',
                'In the AI chat, from memory',
              ],
              position: 3,
            },
            {
              id: 'q_asl_24',
              lesson_id: 'les_asl_05_03',
              question: 'A key customer’s orders fall sharply and their contact leaves. What should you do?',
              options: [
                'Wait to see if orders recover by themselves',
                'Remove them from your account list',
                'Send an automated discount without asking',
                'Reach out early, listen and help',
              ],
              position: 4,
            },
            {
              id: 'q_asl_25',
              lesson_id: 'les_asl_05_03',
              question: 'When should you recommend more products to a customer?',
              options: [
                'At the end of every single conversation',
                'Only when your quarterly target is at risk',
                'When it genuinely helps them achieve their goals',
                'Whenever the AI suggests any extra product',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_06',
      course_id: 'crs_ai_sales_44',
      title: 'Module 6: Responsibility and results',
      position: 7,
      lessons: [
        {
          id: 'les_asl_06_01',
          section_id: 'sec_asl_06',
          title: '6.1 Honesty, ethics and disclosure',
          type: 'article',
          summary: 'Lines not to cross, AI disclosure, responsibility for claims and respecting people.',
          implementation_tip: 'Trust is the foundation.',
          content: `### Honesty, ethics and disclosure

Trust is the foundation of every sale. AI makes some dishonest tactics easy; resisting them protects your customers, your reputation and often keeps you on the right side of the law.

#### 1. Lines not to cross

- **Fake personas:** AI "sales reps" with invented names and photos.
- **Deepfakes:** synthetic video or voice of real people (including your CEO) without clear consent and disclosure.
- **Fabricated reviews, testimonials or case studies.** Many consumer protection authorities treat fake reviews as illegal.
- **Invented urgency** ("price rises tomorrow" when it doesn't).
- **Hidden automation** that pretends a person is personally writing when they aren't, in ways that would mislead.

![Five honesty lines for AI in sales: no fake personas, no deepfakes without consent and disclosure, no fabricated reviews, no invented urgency, and be clear about automated messages.](/lesson-images/ai-sales/honesty-lines.svg)

#### 2. Disclosure

When buyers interact with an AI system (a chat assistant on your website, an AI voice agent), tell them. Several laws, including the EU AI Act, require people to be informed when they interact with AI in many situations, and AI-generated content may need to be marked in some cases.

#### 3. Quality and accuracy of claims

Advertising and consumer protection laws apply to sales claims, whoever (or whatever) wrote them. You're responsible for accuracy.

#### 4. Respecting people

Respect opt-outs instantly; don't contact people in ways they've refused; avoid targeting vulnerable people with pressure; keep customer information confidential.

![A static website chat: the assistant introduces itself as an AI assistant, answers a stock question, and offers to connect the visitor with a named salesperson.](/lesson-images/ai-sales/disclosure-chat.svg)

> **Changes often (last checked December 2026).** Rules on AI disclosure, deepfakes and fake reviews are being added or updated in many countries. For the current details, see [the US FTC’s guidance on endorsements and reviews and the EU AI Act overview](https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews).

#### 5. Sofia's line

A tool offers to send videos with an AI clone of Sofia's face greeting each prospect by name. She decides any such video would be clearly labelled, and in the end prefers short real videos for her top 20 prospects.

#### Your turn

1. Write your personal honesty rules for AI in sales.
2. Check your website and messages for required AI disclosure.
3. Review your testimonials and case studies: all real and approved?
4. Check your opt-out process works quickly.

> **Free route:** regulator guidance is free to read.

#### Official pages to bookmark

- [US FTC: endorsements, influencers and reviews](https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews)
- [European Commission: AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Don't use fake personas, undisclosed deepfakes, fabricated reviews, false urgency or misleading hidden automation.
- Tell people when they interact with AI; some laws require it.
- You're responsible for the accuracy of AI-written claims.
- Respect opt-outs, refusals and vulnerable people; keep information confidential.

#### Words to know
- **Deepfake:** realistic synthetic media of a real person.
- **Disclosure:** telling people AI is involved.
- **Testimonial:** a customer's statement about your product.
- **Consumer protection:** laws against unfair or misleading practices.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_06_02',
          section_id: 'sec_asl_06',
          title: '6.2 Measuring and scaling your AI sales system',
          type: 'article',
          summary: 'Measures, baselines, playbooks, prompt libraries and training.',
          implementation_tip: 'Measure outcomes, not activity.',
          content: `### Measuring and scaling your AI sales system

Once AI is part of your sales work, measure what changes and turn what works into a playbook others can use.

#### 1. What to measure

- **Time:** hours with customers versus research, writing and admin.
- **Activity quality:** reply rates, meetings booked, show rates.
- **Outcomes:** pipeline created, win rate, deal size, sales cycle length, retention.
- **Quality checks:** errors caught in AI drafts, complaints, opt-out rates.

Compare with a baseline from before you changed your process.

![A bar chart of made-up monthly results before and after an AI sales playbook: meetings booked rising from 8 to 14 per month.](/lesson-images/ai-sales/results-bars.svg)

#### 2. A team playbook

Write down what works: approved prompts for research, outreach, call prep, summaries and proposals; checking steps; data rules; examples of good and bad outputs; and who to ask for help.

#### 3. A prompt library

Store tested prompts with their purpose, inputs, a good example output, and the date last reviewed. Update them as products and tools change.

#### 4. Training and coaching

Train colleagues on the playbook, the rules and the checks. Review AI-assisted work in coaching sessions, focusing on accuracy and customer relevance.

![A static playbook index: research, outreach, call preparation, summaries, proposals, data and compliance rules, each with an owner and last review date, one overdue.](/lesson-images/ai-sales/playbook-index.svg)

> **Changes often (last checked December 2026).** Sales AI tools, features and team practices evolve quickly. For the current details, see [your tools’ documentation](https://platform.claude.com/docs/en/).

#### 5. SunHarvest's results

After three months, SunHarvest's team spends 30% more time with customers, books more meetings and closes deals slightly faster. Opt-out rates fall because outreach is more relevant. The playbook becomes part of new-hire training.

#### Your turn

1. Choose five measures and record a baseline.
2. Draft your playbook's table of contents.
3. Save three tested prompts in a prompt library format.
4. Plan a training session for a colleague.

> **Free route:** a shared document and spreadsheet are enough.

#### Official pages to bookmark

- [Google Sheets help](https://support.google.com/docs)
- [Claude documentation (prompt library ideas)](https://platform.claude.com/docs/en/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Measure time, activity quality, outcomes and quality checks against a baseline.
- Write a team playbook with prompts, checks, data rules and examples.
- Keep a reviewed prompt library.
- Train and coach on accuracy and relevance.

#### Words to know
- **Baseline:** measurements before a change.
- **Win rate:** share of opportunities won.
- **Sales cycle:** time from first contact to close.
- **Playbook:** documented ways of working.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_06_03',
          section_id: 'sec_asl_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of responsible AI selling.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asl_26',
              lesson_id: 'les_asl_06_03',
              question: 'Which use of AI in sales is dishonest?',
              options: [
                'A clearly labelled AI chat assistant',
                'An AI summary of your own call notes',
                'An AI-drafted email you edited and sent',
                'An invented sales rep with a fake photo',
              ],
              position: 1,
            },
            {
              id: 'q_asl_27',
              lesson_id: 'les_asl_06_03',
              question: 'A website chat assistant is AI. What should visitors be told?',
              options: [
                'Nothing, so the chat feels more natural',
                'That it is a named member of staff',
                'That they are talking with an AI assistant',
                'Only if they ask three times',
              ],
              position: 2,
            },
            {
              id: 'q_asl_28',
              lesson_id: 'les_asl_06_03',
              question: 'Who is responsible for claims in an AI-written sales email?',
              options: [
                'Nobody, since software wrote it',
                'You and your company',
                'The AI tool’s provider alone',
                'The person who received the email',
              ],
              position: 3,
            },
            {
              id: 'q_asl_29',
              lesson_id: 'les_asl_06_03',
              question: 'Which measure shows AI is improving results, not just activity?',
              options: [
                'Total words in emails sent',
                'Win rate or retention compared with a baseline',
                'Number of AI prompts written this week',
                'Number of AI tools installed',
              ],
              position: 4,
            },
            {
              id: 'q_asl_30',
              lesson_id: 'les_asl_06_03',
              question: 'What should a prompt library entry include?',
              options: [
                'Purpose, inputs, a good example and review date',
                'The customer’s personal details',
                'Only the prompt’s title and colour',
                'The AI provider’s logo',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asl_07',
      course_id: 'crs_ai_sales_44',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_asl_07_01',
          section_id: 'sec_asl_07',
          title: '7.1 Capstone: your AI sales playbook',
          type: 'article',
          summary: 'Write a personal or team AI sales playbook covering every stage.',
          implementation_tip: 'Accurate, relevant, compliant and honest.',
          content: `### Capstone: your AI sales playbook

Bring the course together by writing a personal (or team) AI sales playbook you'll actually use.

![The capstone playbook: rules and data, research and outreach, calls and follow-up, proposals and negotiation, pipeline and accounts, and measurement.](/lesson-images/ai-sales/capstone-plan.svg)

#### 1. Requirements

1. **Time audit:** a week of activities and where AI helps (Module 1).
2. **Rules:** approved tools, data rules and outreach rules for your countries (Module 1).
3. **Research:** an ICP and two verified account briefs (Module 2).
4. **Outreach:** two edited emails and a three-step follow-up plan (Module 2).
5. **Call prep:** a call plan and role-play feedback (Module 3).
6. **Follow-up:** a checked summary, follow-up email and record update (Module 3).
7. **Proposal:** a drafted and checked proposal (no real prices needed) (Module 4).
8. **Objections and negotiation:** five objections with honest responses and a prep sheet (Module 4).
9. **Pipeline and accounts:** a risk review, honest forecast and account health plan (Module 5).
10. **Results and ethics:** honesty rules, measures with baseline, and a prompt library (Module 6).

> **Free route:** a free AI assistant, documents and a spreadsheet cover every requirement.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Accuracy** | Every fact verified; no invented claims |
| **Relevance** | Outreach and proposals centred on the buyer |
| **Compliance** | Privacy, anti-spam and recording rules followed |
| **Honesty** | No fake personas, reviews or pressure |
| **Discipline** | Clean data and realistic forecasts |
| **Results** | Measured against a baseline |

#### 3. Share it (optional)

Share an edited outreach email and your honesty rules (no personal data) in the lesson's **Q&A** tab, and review another learner's playbook.

#### Your turn

Write your playbook. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: time audit, rules, research, outreach, call prep, follow-up, proposal, objections, pipeline and accounts, results and ethics.
- Strong playbooks are accurate, buyer-centred, compliant, honest, disciplined and measured.

#### Your checklist
- Rules and research done.
- Outreach, call prep and follow-up written.
- Proposal and objections prepared.
- Pipeline, accounts and measures planned.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asl_07_02',
          section_id: 'sec_asl_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, prospecting, conversations, deals, pipeline and customers, and responsibility and results.](/lesson-images/ai-sales/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** AI researches, drafts, summarises and organises; trust, judgement and promises stay human; you check and send. Personal data rules; consent- or opt-out-based marketing rules; strictest rule; approved tools; no dodgy lists.

**Module 2: Prospecting.** ICP; reliable sources; AI summarises with sources and unknowns; verify. Specific, true, short outreach edited into your voice; value-adding follow-ups; no mass sending.

**Module 3: Conversations.** Call plans, open questions, AI role-play with feedback, cultural checks. Recording consent; checked summaries; no invented commitments; same-day follow-ups; record updates.

**Module 4: Deals.** Buyer-centred proposals from approved sources; prices and terms from official systems; five checks. Objections as information; honest responses; negotiation prep with value options; no manipulation.

**Module 5: Pipeline and customers.** Clean data; AI flags risks; spreadsheets for totals; honest forecasts. Account health; business reviews; honest growth; early churn action.

**Module 6: Responsibility and results.** No fake personas, deepfakes, fake reviews or false urgency; disclose AI; you own your claims. Measure against a baseline; playbooks; prompt libraries; training.

#### 2. Ten questions to test yourself

1. Which sales tasks should stay human?
2. What makes marketing rules differ between countries?
3. How should AI be used in account research?
4. What makes outreach genuinely personal?
5. What goes in a call plan?
6. What should you check in an AI call summary?
7. Where should proposal prices and terms come from?
8. How should you respond to an objection first?
9. Which pipeline signals suggest a deal is at risk?
10. Name three dishonest uses of AI in sales.

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: verify, be relevant, follow the rules, stay honest, use the right tool for numbers, measure outcomes.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** your CRM and email tools' release notes and regulators' marketing guidance.
- **Next steps at ReactJav:** [AI for Marketing, SEO and Social Media](/courses/ai-for-marketing-seo-and-social-media), [No-Code AI Automation (n8n, Zapier, Make)](/courses/no-code-ai-automation) and [AI for Customer Service and Support](/courses/ai-for-customer-service-and-support).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, prospecting, conversations, deals, pipeline and customers, responsibility.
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
