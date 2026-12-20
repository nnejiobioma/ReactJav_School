import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Business and Small-Business Owners. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_FOR_BUSINESS_COURSE: Course = {
  id: 'crs_ai_for_business_24',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Business and Small-Business Owners',
  slug: 'ai-for-business-and-small-business-owners',
  description: 'A practical, non-technical course for owners, managers and entrepreneurs who want AI to save time, win customers and run a tighter business, without wasting money or taking reckless risks. Learn where AI really helps a business, how to find and rank opportunities, choose tools, work out costs and returns, use AI in marketing, sales, customer service and operations, run a pilot, bring your team along, write a simple AI policy, and manage data protection, accuracy and reputation risks. Examples from businesses around the world; no coding needed. Ends with a capstone AI action plan for a real business and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Build a realistic AI action plan for your business, and roll it out safely with your team.',
  duration_weeks: 3,
  weekly_hours: '3 hrs/week',
  skills: [
    'Finding AI Opportunities',
    'Choosing AI Tools',
    'Costs, Benefits & ROI',
    'AI for Marketing & Sales',
    'AI Customer Service',
    'Running an AI Pilot',
    'AI Policy & Risk',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-for-business-and-small-business-owners.svg',
  is_published: true,
  created_at: '2026-12-20T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_for_business_24',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_abz_00',
      course_id: 'crs_ai_for_business_24',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_abz_00_00',
          section_id: 'sec_abz_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Choose one real business to think about throughout the course.',
          content: `### Welcome to AI for Business and Small-Business Owners

Every week brings a new AI product promising to transform your business. Some genuinely save hours and win customers. Others cost money, create risks or simply don't fit the way you work. This course helps you tell the difference and act with confidence.

It's written for owners, managers and entrepreneurs of small and growing organisations anywhere in the world: shops, studios, clinics, schools, agencies, restaurants, trades, charities and online businesses. You don't need any technical background.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

#### 1. What you'll be able to do by the end

- Explain in plain words what today's AI can and can't do for a business.
- Map your work, find where AI could help, and rank opportunities by value and effort.
- Choose tools sensibly, check their data terms, and estimate costs, benefits and return on investment.
- Use AI in marketing, sales, customer service and day-to-day operations, honestly and well.
- Run a small pilot, measure it, and bring your team along.
- Write a simple AI policy and manage the main risks: data protection, confidentiality, accuracy, bias, intellectual property and reputation.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No technical background needed |
| **Length** | About 8 hours: 3 weeks at about 3 hours a week |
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

**A running example.** You'll follow *Grace*, the made-up owner of a printing and branding shop in Nairobi, Kenya, with six staff. She serves walk-in customers, schools and small companies, and spends her evenings on quotes, invoices and social media. Along the way you'll also meet other businesses (a dental clinic in Lima, a bakery in Hanoi, an accountancy practice in Leeds) because the same ideas apply everywhere.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. What AI can do for a business** | Capabilities and limits; finding opportunities | About 1 hour 15 minutes |
| **2. Tools, costs and returns** | Choosing tools; costs, benefits and ROI | About 1 hour 15 minutes |
| **3. Marketing and sales** | Marketing content; sales and customer insight | About 1 hour 15 minutes |
| **4. Service and operations** | Customer service; operations and admin | About 1 hour 15 minutes |
| **5. Bringing your team along** | Pilots and change; a simple AI policy | About 1 hour 15 minutes |
| **6. Risk, law and trust** | Data protection and confidentiality; accuracy, bias, IP and reputation | About 1 hour 15 minutes |
| **7. Capstone and final test** | An AI action plan for a real business, then revision | About 1 hour 30 minutes |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3, 4 and 5 | 3 hours |
| **Week 3** | Module 6, the capstone, revision and the final test | 2 to 3 hours |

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

- **A computer or phone** with internet access.
- **A free account with at least one AI assistant.** Most have free plans.
- **A real business to think about:** your own, your employer's, or one you know well.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

#### 6. Related ReactJav courses

- [AI for Productivity and Workflow Automation](/courses/ai-for-productivity-and-workflow-automation): automate repetitive tasks.
- [AI Video and Content Creation](/courses/ai-video-and-content-creation): produce marketing videos and posts.
- [Data Analysis with AI](/courses/data-analysis-with-ai): turn your sales and customer data into decisions.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): go deeper on policy and compliance.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- For owners, managers and entrepreneurs anywhere; no technical background needed.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 8 hours in total.
- Lasting ideas in the lessons; tool and legal details in "Changes often" boxes with official links.
- Not legal, tax or financial advice: check official sources or a professional for decisions that matter.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose a real business to think about throughout the course.
- Work through Modules 1 to 6, doing each Your turn activity.
- Build your AI action plan in the capstone, then pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_abz_00_01',
          section_id: 'sec_abz_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_pre_1',
              lesson_id: 'les_abz_00_01',
              question: 'Where should a small business usually start with AI?',
              options: [
                'With a frequent, time-consuming task where mistakes are easy to catch',
                'With a high-risk task such as legal or medical decisions',
                'By replacing its most experienced staff member first',
                'With the most advanced AI product on the market, whatever the business does',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_abz_pre_2',
              lesson_id: 'les_abz_00_01',
              question: 'An AI tool saves 5 hours a week. What else do you need to judge whether it’s worth it?',
              options: [
                'Only how modern and attractive its design and interface look',
                'Only how many separate features it lists on its pricing page',
                'Its full cost, including setup, training and checking time',
                'Only whether your main competitors have already started using it',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_abz_pre_3',
              lesson_id: 'les_abz_00_01',
              question: 'A customer chatbot gives a customer wrong refund information. Who is usually responsible?',
              options: [
                'Nobody, because AI mistakes are nobody’s fault',
                'The customer, for trusting a chatbot',
                'The business that chose to use the chatbot',
                'The AI company that built the model, in every case',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_abz_pre_4',
              lesson_id: 'les_abz_00_01',
              question: 'Before pasting customer details into an AI tool, what should you check?',
              options: [
                'What the tool does with your data, and whether you’re allowed to share it',
                'Whether the tool answers quickly enough during the busiest hours of the day',
                'Whether the tool works properly on a phone as well as a laptop',
                'Whether the tool has a dark mode that is easier on staff’s eyes',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_abz_pre_5',
              lesson_id: 'les_abz_00_01',
              question: 'What is an AI pilot?',
              options: [
                'Buying a tool for the whole company at once',
                'A small, time-limited trial with clear measures of success',
                'A staff member who refuses to use AI',
                'An AI that flies drones for deliveries',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_abz_pre_6',
              lesson_id: 'les_abz_00_01',
              question: 'Why might staff resist a new AI tool?',
              options: [
                'Because staff always dislike any change at all',
                'Because training makes tools more expensive',
                'Because AI tools never work in small businesses',
                'They may worry about their jobs or not know how to use it well',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_abz_pre_7',
              lesson_id: 'les_abz_00_01',
              question: 'Is it acceptable to post AI-written fake customer reviews?',
              options: [
                'Yes, if you only post a few of them at quiet times of year',
                'No. Fake reviews mislead customers and are illegal in many countries',
                'Yes, if your competitors are already doing exactly the same thing',
                'Yes, as long as every review describes products you really sell',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_abz_pre_8',
              lesson_id: 'les_abz_00_01',
              question: 'What should a simple AI policy for a small team cover?',
              options: [
                'The exact AI model names and their prices for each of the next five years',
                'A list of which staff members are allowed to use the internet',
                'A ban on using any computers or phones at work for any purpose',
                'Which tools are allowed, what data can be used, and when work must be checked',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_01',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 1: What AI can do for a business',
      position: 2,
      lessons: [
        {
          id: 'les_abz_01_01',
          section_id: 'sec_abz_01',
          title: '1.1 What AI can and can’t do for a business',
          type: 'article',
          summary: 'The forms business AI takes, its strengths and weak spots, common myths, and the risk lens.',
          implementation_tip: 'Treat every AI output like a capable new employee’s draft.',
          content: `### What AI can and can't do for a business

You don't need to understand how AI is built to use it well in a business. You need a clear picture of what it's reliably good at today, where it fails, and what that means for the risks you take.

#### 1. What "AI" means in business today

Most business AI tools are built on **generative AI**: models trained on huge amounts of text, images or other data that can produce new content and follow instructions written in everyday language. They show up in three ways:

- **AI assistants** you chat with directly (general-purpose chatbots).
- **AI features inside software you already use**: email, documents, spreadsheets, accounting, design, customer service and point-of-sale systems.
- **Specialised AI products** for one job: phone answering, bookkeeping, scheduling, recruitment and so on.

Older kinds of AI (predicting demand, detecting fraud, recommending products) are also widely used, often inside other software.

#### 2. What AI is reliably good at

| Area | Typical uses |
|---|---|
| **Writing and editing** | Emails, quotes, proposals, social posts, product descriptions, job adverts |
| **Summarising** | Long documents, meeting notes, customer feedback, contracts (for understanding, not legal advice) |
| **Answering questions** | FAQs for customers, internal "how do we...?" questions from your own documents |
| **Analysing** | Spreadsheets, sales patterns, survey answers |
| **Creating visuals** | Social graphics, mock-ups, presentations |
| **Translating** | Customer messages, menus, websites (checked by a fluent speaker for important text) |
| **Brainstorming and planning** | Ideas, plans, checklists, role-play practice for sales calls |

#### 3. Where AI struggles

- **Accuracy:** AI can state wrong facts, prices or figures confidently. Anything customer-facing or financial needs checking.
- **Your specific context:** it doesn't know your prices, policies or customers unless you tell it or connect it to your information.
- **Judgment and relationships:** negotiating, handling an upset loyal customer, or deciding whom to hire need human judgment.
- **Up-to-date local knowledge:** rules, taxes and prices change; AI may be out of date unless it searches reliable sources.
- **Consistency:** the same request can give different answers.

#### 4. Myths to drop

- **"AI will run the business for me."** It helps people do their work faster and better; you still need people and judgment.
- **"It's only for big companies."** Many of the most useful tools are free or cheap, and small businesses can adopt them faster.
- **"If the AI said it, it's probably right."** Treat AI output like a draft from a capable but inexperienced new employee: helpful, and checked.

#### 5. The risk lens

For any use of AI, ask two questions:

1. **How bad is a mistake?** A clumsy social post is easy to fix. Wrong medical, legal, safety or price information can cause real harm.
2. **How easy is a mistake to catch?** A draft email you read before sending is easy. An automated reply sent at midnight is not.

Start where mistakes are **minor and easy to catch**, and add human checks wherever they aren't.

#### 6. Grace's first week

Grace uses a free AI assistant to draft three quotes from her notes (saving an hour), to rewrite her shop's website "About" page, and to summarise a 20-page school tender into a one-page checklist. She checks every price and deadline. One summary missed a delivery penalty clause, so she adds "always read the payment and penalty sections myself" to her rules.

#### Your turn

1. List ten tasks you or your team do every week.
2. Mark each: could AI help? (yes / partly / no).
3. For the "yes" and "partly" tasks, rate the risk: how bad is a mistake, and how easy is it to catch?
4. Try one low-risk task with a free AI assistant today and note the time saved and any errors.

#### Official pages to bookmark

- [OECD AI Principles](https://oecd.ai/en/ai-principles): internationally agreed principles for trustworthy AI
- [Microsoft Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index): research on how people use AI at work`,
          lecture_notes: `#### Key points
- Business AI appears as assistants, as features in existing software, and as specialised products.
- Reliable strengths: writing, summarising, answering from your documents, analysing, visuals, translating, brainstorming.
- Weak spots: accuracy, your specific context, judgment, up-to-date local knowledge, consistency.
- Treat AI output like a capable new employee's draft: useful, and checked.
- Risk lens: how bad is a mistake, and how easy is it to catch? Start where mistakes are minor and easy to catch.

#### Words to know
- **Generative AI:** AI that creates text, images and other content from instructions.
- **AI assistant:** a chat-based tool that follows everyday-language instructions.
- **Human in the loop:** a person reviews AI output before it takes effect.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_abz_01_02',
          section_id: 'sec_abz_01',
          title: '1.2 Finding and ranking AI opportunities',
          type: 'article',
          summary: 'Mapping processes, spotting good opportunities, asking staff, ranking ideas and writing opportunity statements.',
          implementation_tip: 'Start with your work, not with tools.',
          content: `### Finding and ranking AI opportunities

The businesses that benefit most from AI don't start with tools; they start with their own work. In this lesson you'll find where AI could save time, improve quality or win customers, and decide what to try first.

#### 1. Map how work gets done

Pick one important process and write its steps from start to finish. For Grace's print shop, "handling a school order":

1. Enquiry arrives (email, phone, walk-in, WhatsApp).
2. Clarify requirements.
3. Prepare a quote.
4. Customer approves; take a deposit.
5. Design and proof.
6. Print and finish.
7. Deliver and invoice.
8. Follow up for payment and repeat business.

For each step, note **who** does it, **how long** it takes, **how often** it happens and **what goes wrong**.

#### 2. Spot the signs of a good AI opportunity

- **Frequent and repetitive:** the same kind of email, quote or report many times a week.
- **Text- or information-heavy:** reading, writing, summarising, answering questions.
- **Slow or a bottleneck:** customers wait, or one person is always overloaded.
- **Error-prone:** things are missed or inconsistent.
- **Low risk, easy to check:** a person reviews it anyway.

Poor first candidates: rare tasks, tasks needing deep relationships or judgment, or high-stakes decisions about people's health, money, safety or legal rights.

#### 3. Ask the people who do the work

Your team knows where time is wasted. Ask: *"What's the most boring or frustrating part of your week?"* and *"What do customers keep asking that we answer again and again?"* People are also more likely to welcome AI that removes a task they dislike.

#### 4. Rank with an impact/effort grid

| | **Low effort** | **High effort** |
|---|---|---|
| **High impact** | **Quick wins:** do first | **Big projects:** plan carefully |
| **Low impact** | **Nice to have:** if time allows | **Avoid** |

**Impact** = time saved, revenue gained, errors reduced, customer experience improved. **Effort** = cost, setup, training, risk and change needed.

#### 5. Write opportunity statements

Turn each idea into a clear statement:

> **For** [who], **AI could** [do what], **so that** [benefit], **measured by** [number].

*"For the front-desk team, AI could draft quotes from order notes, so that customers get quotes the same day, measured by average time from enquiry to quote."*

#### 6. Using AI to brainstorm opportunities

\`\`\`text
I run a [type of business] with [number] staff in [country]. Our main
processes are: [list]. Our biggest frustrations are: [list]. Suggest 10
ways AI could help, each with the likely benefit, the risk if it goes wrong,
and how a person would check the output. Mark which are quick wins.
\`\`\`

Use the list to spark ideas, then apply your own knowledge of the business to rank them.

#### 7. Grace's shortlist

Grace's quick wins: drafting quotes, answering common WhatsApp questions (prices, opening hours, file formats), and summarising tenders. Her big project: connecting orders, invoices and payment reminders. She decides to avoid AI for final design approval, because customers want to talk to a person about their brand.

#### Your turn

1. Map one process in your chosen business, with who, how long, how often and what goes wrong.
2. Identify three to five possible AI opportunities and place them on the impact/effort grid.
3. Write opportunity statements for your top two.

#### Official pages to bookmark

- [OECD: generative AI for SMEs](https://www.oecd.org/en/topics/smes-and-entrepreneurship.html): research and policy on small businesses
- [AI for Productivity and Workflow Automation (ReactJav)](/courses/ai-for-productivity-and-workflow-automation)`,
          lecture_notes: `#### Key points
- Start with your work, not tools: map a process with who, how long, how often and what goes wrong.
- Good opportunities are frequent, information-heavy, slow or error-prone, and low risk.
- Ask the people who do the work where time is wasted.
- Rank ideas on an impact/effort grid; do quick wins first.
- Write opportunity statements: for whom, what AI does, the benefit, and how it's measured.

#### Words to know
- **Process map:** the steps of a piece of work from start to finish.
- **Bottleneck:** a step that slows everything else down.
- **Quick win:** a high-impact, low-effort improvement.
- **Opportunity statement:** a short description of an AI use, its benefit and its measure.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_01_03',
          section_id: 'sec_abz_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI capabilities and opportunities.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_01',
              lesson_id: 'les_abz_01_03',
              question: 'Which task is the best first candidate for AI in a small business?',
              options: [
                'Giving customers medical advice through a chatbot without any review',
                'Signing supplier contracts automatically on the owner’s behalf',
                'Deciding which employees should be let go next month based on their emails',
                'Drafting replies to common customer emails that staff review before sending',
              ],
              position: 1,
            },
            {
              id: 'q_abz_02',
              lesson_id: 'les_abz_01_03',
              question: 'How should you treat a document or reply drafted by AI?',
              options: [
                'As legal advice you can rely on fully',
                'Like a capable new employee’s draft: useful, but checked',
                'As final, since AI is trained on more information than people',
                'As unusable, because AI is always wrong',
              ],
              position: 2,
            },
            {
              id: 'q_abz_03',
              lesson_id: 'les_abz_01_03',
              question: 'What are the two questions in the risk lens?',
              options: [
                'How bad would a mistake be, and how easy is it to catch?',
                'How new is the tool, and how many features does it have?',
                'How fast is it, and how good does the interface look?',
                'How many competitors use it, and how famous is the company?',
              ],
              position: 3,
            },
            {
              id: 'q_abz_04',
              lesson_id: 'les_abz_01_03',
              question: 'On an impact/effort grid, which ideas should you usually do first?',
              options: [
                'High impact, high effort',
                'Low impact, low effort',
                'High effort, low impact',
                'High impact, low effort',
              ],
              position: 4,
            },
            {
              id: 'q_abz_05',
              lesson_id: 'les_abz_01_03',
              question: 'Why ask staff what frustrates them before choosing AI uses?',
              options: [
                'Because staff always know exactly which AI tool to buy for the business',
                'Because it guarantees nobody’s role will change',
                'They know where time is wasted, and are more likely to welcome the change',
                'Because it avoids the need to measure any results',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_02',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 2: Tools, costs and returns',
      position: 3,
      lessons: [
        {
          id: 'les_abz_02_01',
          section_id: 'sec_abz_02',
          title: '2.1 Choosing AI tools sensibly',
          type: 'article',
          summary: 'Starting with existing software, kinds of tool, questions to ask, free versus paid plans, and trials.',
          implementation_tip: 'Read a tool’s data terms before you read its feature list.',
          content: `### Choosing AI tools sensibly

There are thousands of AI tools, and new ones launch daily. You don't need the "best" one; you need one that fits your job, your budget and your data rules, from a provider you can trust.

#### 1. Start with what you already have

Before buying anything new, check the software you already pay for. Email, office suites, accounting, design, website, point-of-sale and customer-service platforms increasingly include AI features. Advantages: no new system to learn, your data stays where it already is, and costs may already be covered.

> **Changes often (last checked December 2026).** Which AI features are included in common business suites, and on which plans. For the current details, see [Google Workspace AI](https://workspace.google.com/solutions/ai/).

#### 2. Three kinds of tool

| Kind | Good for | Watch out for |
|---|---|---|
| **General AI assistants** | Writing, summarising, analysis, brainstorming across many tasks | Data terms differ between free, paid and business plans |
| **AI built into your software** | Tasks inside that software, using your existing data | Can be limited; may need a higher plan |
| **Specialist AI products** | One job done deeply (phone answering, bookkeeping, scheduling) | Another subscription, another login, another company holding your data |

#### 3. Questions to ask about any tool

1. **Does it solve our specific problem?** Test it on your real tasks, not the demo.
2. **What happens to our data?** Is it used to train the provider's models? Where is it stored? Can we delete it? Is there a business plan with stronger protections?
3. **Who is the provider?** How long have they existed? Do they publish security and privacy information? Is there support in your time zone and language?
4. **What does it really cost?** Per user, per month, usage limits, extra charges, annual commitments.
5. **Does it connect to what we use?** Email, calendar, files, accounting, website.
6. **Can we leave easily?** Can we export our data if we switch?
7. **Does it meet our legal duties?** For example, data protection rules for personal data, or sector rules in health, finance or education.

#### 4. Free vs paid plans

Free plans are excellent for learning and light use, but often:

- Have **usage limits** that run out during busy periods.
- May use your conversations to **improve the provider's models** unless you opt out.
- Lack **admin controls** (managing staff accounts, removing access when someone leaves).

Business plans usually add data protections, admin controls and support. For any work involving customer or confidential data, read the plan's data terms carefully.

#### 5. Try before you commit

- Use **free trials** with real (non-sensitive) tasks.
- **Compare two tools** on the same five tasks and score them.
- Involve the **people who'll use it**.
- Prefer **monthly** plans until you're sure.

#### 6. Grace chooses

Grace already pays for an office suite whose business plan includes an AI assistant with data protections. She tests it against a free general assistant on five real tasks (two quotes, a tender summary, a social post and a customer reply). The built-in assistant is slightly less creative but keeps documents in her existing account and gives her admin control. She chooses it, and keeps the free assistant for brainstorming with no customer data.

#### Your turn

1. List the software your chosen business already uses and check which AI features it includes.
2. Pick one opportunity from lesson 1.2 and find two possible tools for it.
3. Score both against the seven questions above, using each provider's official privacy or data page.

#### Official pages to bookmark

- [Google Workspace AI](https://workspace.google.com/solutions/ai/): an example of AI inside an office suite
- [Microsoft 365 Copilot](https://www.microsoft.com/en-us/microsoft-365/copilot): another example
- [UK NCSC: small business guide](https://www.ncsc.gov.uk/collection/small-business-guide): cyber security basics for any small business`,
          lecture_notes: `#### Key points
- Check AI features in software you already use before buying new tools.
- Three kinds: general assistants, AI built into your software, specialist products.
- Ask: does it solve our problem, what happens to our data, who is the provider, true cost, connections, exit, legal duties.
- Free plans: limits, possible training on your data, no admin controls. Business plans add protections.
- Trial with real tasks, compare two tools, involve users, prefer monthly plans at first.

#### Words to know
- **Data terms:** a provider's rules about storing, using and deleting your data.
- **Admin controls:** settings for managing staff accounts and access.
- **Vendor lock-in:** difficulty leaving a provider because your data or processes depend on it.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_02_02',
          section_id: 'sec_abz_02',
          title: '2.2 Costs, benefits and return on investment',
          type: 'article',
          summary: 'Counting real benefits and costs, a simple ROI calculation, using saved time, and baselines.',
          implementation_tip: 'Always include checking time in your estimates.',
          content: `### Costs, benefits and return on investment

"Is it worth it?" is the question every owner should ask. You don't need complex finance: a simple, honest estimate, checked after a trial, is enough to make good decisions.

#### 1. Count the real benefits

- **Time saved:** hours per week × the value of an hour. Value it at what the person costs you, or what else they could do with the time (serving customers, selling).
- **Revenue gained:** faster quotes winning more jobs, more enquiries answered, better marketing.
- **Errors avoided:** fewer mistakes, refunds and complaints.
- **Customer experience:** faster replies, out-of-hours answers, clearer information.

Not every benefit has a precise number. That's fine, but say so honestly.

#### 2. Count the real costs

- **Subscriptions and usage fees.**
- **Setup:** time to configure, connect systems and write instructions.
- **Training:** time for staff to learn and practise.
- **Checking:** time spent reviewing AI output. This is often forgotten, and it's real.
- **Risk:** the cost if something goes wrong (a wrong price, a data incident).
- **Switching:** cost of moving away later.

#### 3. A simple ROI calculation

> **Monthly benefit** − **monthly cost** = **monthly net gain**
> **ROI** = net gain ÷ cost × 100%
> **Payback period** = one-off setup cost ÷ monthly net gain

**Example (in any currency):** an assistant costs 30 per user per month for 2 users = 60. It saves each user 4 hours a week, but they spend 1 hour checking, so 3 hours net × 2 users × 4 weeks = 24 hours a month. At 15 per hour, that's 360 of time. Net gain = 360 − 60 = 300 a month. Setup took 10 hours (150), so payback is about half a month.

Simple estimates like this make decisions clearer. Be conservative: halve your hoped-for time savings at first, and check them in a pilot.

#### 4. Time saved only counts if it's used

If AI saves two hours a day but those hours disappear into more email, the business gains little. Decide in advance what the time is for: more sales calls, faster service, training, or finishing earlier.

#### 5. Measure before and after

Before starting, record a **baseline**: how long quotes take now, how many enquiries go unanswered, how many errors happen. Then measure the same things during the pilot. Without a baseline, you're guessing.

#### 6. Using AI to help with the numbers

\`\`\`text
Help me estimate the return on investment for using an AI assistant to
draft quotes. Current situation: [numbers]. Tool cost: [numbers]. List the
benefits and costs I might be missing, then calculate monthly net gain,
ROI and payback period, showing your working.
\`\`\`

Check the arithmetic yourself; AI can make calculation mistakes.

#### 7. Grace's numbers

Before: quotes take 25 minutes on average and about 30 a week, and 20% of enquiries wait more than a day. With AI drafting, quotes take 10 minutes including checking. That saves about 7.5 hours a week. Grace decides one staff member will use that time to follow up with schools that didn't reply, which she can measure in new orders.

#### Your turn

1. For your top opportunity, list the benefits and costs, including checking time.
2. Do the simple ROI and payback calculation with conservative numbers.
3. Write down the baseline measures you'd record before a trial.

#### Official pages to bookmark

- [Data Analysis with AI (ReactJav)](/courses/data-analysis-with-ai): measuring baselines and results
- [Investopedia: return on investment](https://www.investopedia.com/terms/r/returnoninvestment.asp): a plain explanation of ROI`,
          lecture_notes: `#### Key points
- Benefits: time saved (valued properly), revenue, errors avoided, customer experience.
- Costs: subscriptions, setup, training, checking time, risk, switching.
- Net gain = benefit − cost; ROI = net gain ÷ cost × 100%; payback = setup cost ÷ monthly net gain.
- Be conservative; time saved only counts if it's used for something valuable.
- Record a baseline before a trial, and measure the same things after.

#### Words to know
- **ROI (return on investment):** net gain as a percentage of cost.
- **Payback period:** how long until savings cover the setup cost.
- **Baseline:** a measurement taken before a change, for comparison.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_02_03',
          section_id: 'sec_abz_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of choosing tools and estimating returns.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_06',
              lesson_id: 'les_abz_02_03',
              question: 'Before buying a new AI tool, what should a business check first?',
              options: [
                'Which tool has the largest number of features listed',
                'Which tool is advertised most often on social media this month',
                'Whether software it already pays for includes suitable AI features',
                'Whether the tool’s logo matches the business’s brand colours',
              ],
              position: 1,
            },
            {
              id: 'q_abz_07',
              lesson_id: 'les_abz_02_03',
              question: 'Which question matters most before putting customer data into an AI tool?',
              options: [
                'Whether the provider is popular with famous companies',
                'What the provider does with the data, and whether the plan protects it',
                'Whether the tool has a mobile app',
                'Whether the tool can produce answers in under one second',
              ],
              position: 2,
            },
            {
              id: 'q_abz_08',
              lesson_id: 'les_abz_02_03',
              question: 'Which cost is most often forgotten when estimating AI savings?',
              options: [
                'The price of printing the tool’s manual',
                'The time staff spend checking AI output',
                'The cost of the office internet router',
                'The cost of electricity to charge laptops',
              ],
              position: 3,
            },
            {
              id: 'q_abz_09',
              lesson_id: 'les_abz_02_03',
              question: 'A tool saves 20 hours a month worth 300 and costs 100 a month. What is the monthly net gain?',
              options: [
                '300',
                '100',
                '400',
                '200',
              ],
              position: 4,
            },
            {
              id: 'q_abz_10',
              lesson_id: 'les_abz_02_03',
              question: 'Why record a baseline before an AI pilot?',
              options: [
                'So you can compare results and know whether it really helped',
                'To make the pilot take longer',
                'So staff know the AI is watching them',
                'Because providers require a baseline before you can open an account',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_03',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 3: Marketing and sales',
      position: 4,
      lessons: [
        {
          id: 'les_abz_03_01',
          section_id: 'sec_abz_03',
          title: '3.1 Marketing content with AI, honestly',
          type: 'article',
          summary: 'Brand voice guides, what AI can produce, good prompts, local visibility and honesty rules.',
          implementation_tip: 'Write the brand voice guide first; reuse it every time.',
          content: `### Marketing content with AI, honestly

Marketing is where most small businesses start with AI, because it's frequent, time-consuming and easy to check. Done well, AI helps you show up consistently. Done badly, it produces bland content that sounds like everyone else's, or worse, misleads customers.

#### 1. Write a brand voice guide first

Before generating anything, write a short guide AI can follow every time:

- **Who we are:** one paragraph about the business and what makes it different.
- **Who we serve:** your main customer types and what they care about.
- **How we sound:** three words (for Grace: "friendly, practical, proud of quality") and a few phrases you do and don't use.
- **Facts to get right:** prices, opening hours, locations, services, guarantees.
- **Rules:** spelling (British or American English), local language, words to avoid, claims you never make.

Paste it at the start of marketing requests, or save it in your assistant's project or custom-instructions feature.

#### 2. What AI can help produce

- Social media posts and captions, in batches for a month.
- Email newsletters and promotions.
- Website text, product and service descriptions.
- Adverts in several versions to test.
- Ideas for campaigns tied to seasons and local events.
- Images and graphics (see the AI Video and Content Creation course).
- Translations into the languages your customers speak, checked by a fluent speaker.

#### 3. A good marketing prompt

\`\`\`text
[Paste brand voice guide]
Write 8 social media posts for September for our print shop. Theme:
back-to-school orders for schools and parents. Mix: 3 tips, 2 customer
stories (leave placeholders for real names, I'll get permission), 2 offers,
1 behind-the-scenes. Each under 60 words with one call to action.
Don't invent prices, awards or statistics.
\`\`\`

#### 4. Make it yours

AI drafts tend to sound generic. Add what only you have: real photos, real customer stories (with permission), your opinions, local references, and the owner's or team's personality. Customers buy from people they trust.

#### 5. Get found locally

- **Online business profiles** (on maps and search engines) are often the first thing local customers see. Keep hours, photos and services current; AI can help draft descriptions and replies to reviews.
- **Reviews:** ask happy customers to leave honest reviews, and reply to all reviews professionally. AI can draft replies; you personalise them, especially for complaints.
- **Search-friendly website text:** describe clearly what you do and where, using the words customers actually search for.

> **Changes often (last checked December 2026).** How business profiles, posts and review replies work on each platform. For the current details, see [Google Business Profile](https://www.google.com/business/).

#### 6. Honesty rules that apply everywhere

- **No fake reviews or testimonials.** Writing or buying fake reviews, including AI-generated ones, misleads customers and is illegal in many countries; platforms remove them and may penalise you.
- **No invented claims.** "Award-winning", "best in town", "eco-friendly" or "clinically proven" must be true and provable.
- **Real people need permission** before their name, photo or story is used.
- **Label realistic AI images** where platforms or laws require, and don't show products as better than they are.

> **Changes often (last checked December 2026).** Rules on fake reviews and advertising claims differ by country and are being tightened in several. For the current details, see [the US FTC’s rule banning fake reviews](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials).

#### 7. Grace's month of posts

Grace writes a one-page voice guide, then batches a month of posts in an hour. She replaces two generic "customer stories" with real ones from a school and a café owner who agreed to be featured, adds her own photos, and fixes one post that invented a "10% student discount" she doesn't offer.

#### Your turn

1. Write a one-page brand voice guide for your chosen business.
2. Use it to generate a week of social posts, with the "don't invent" instruction.
3. Edit them: add one real story or photo idea, and remove anything untrue or generic.

#### Official pages to bookmark

- [Google Business Profile](https://www.google.com/business/)
- [Meta Business Help Centre](https://www.facebook.com/business/help)
- [FTC: fake reviews rule (US)](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)
- [AI Video and Content Creation (ReactJav)](/courses/ai-video-and-content-creation): make videos and graphics`,
          lecture_notes: `#### Key points
- Write a brand voice guide (who we are, who we serve, how we sound, facts, rules) and reuse it in every request.
- AI can batch posts, emails, website text, ad versions, campaign ideas, images and translations.
- Tell AI not to invent prices, awards or statistics; add real stories and photos to stand out.
- Keep business profiles current and reply to every review; personalise complaint replies.
- No fake reviews, no invented claims, permission for real people, label realistic AI images where required.

#### Words to know
- **Brand voice:** the consistent personality and style of a business's communication.
- **Call to action:** what you ask the reader to do next.
- **Testimonial:** a customer's statement about your business, used in marketing.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_03_02',
          section_id: 'sec_abz_03',
          title: '3.2 Sales and customer insight with AI',
          type: 'article',
          summary: 'Faster proposals, consistent follow-ups, sales role-play, customer insight and respectful personalisation.',
          implementation_tip: 'Ask AI to flag gaps in [brackets] instead of guessing.',
          content: `### Sales and customer insight with AI

AI can help you win and keep customers: faster, better proposals; consistent follow-ups; and a clearer picture of what customers want, drawn from information you already have.

#### 1. Faster quotes and proposals

Create a **template** with your standard sections, terms and prices (kept in a document you control). Then ask AI to draft each quote or proposal from your notes:

\`\`\`text
Using our proposal template below and these notes from a call with
St Mary's School, draft a proposal for 600 exercise books and 40 banners.
Use only prices from the price list provided. Highlight anything you're
unsure about in [brackets] for me to check.
\`\`\`

The "[brackets]" instruction is useful: it makes the assistant flag gaps instead of guessing. Always check prices, quantities, dates and terms before sending.

#### 2. Following up consistently

Many small businesses lose sales simply by not following up. AI can:

- Draft polite follow-up emails or messages for quotes that haven't been answered.
- Suggest a follow-up schedule (for example after 3 days and 10 days).
- Draft thank-you and "how did it go?" messages after delivery, inviting honest reviews or repeat orders.

A simple **customer list or CRM** (customer relationship management system) helps you track who needs a follow-up. Free and low-cost CRMs exist, and many include AI features. Even a well-organised spreadsheet works.

> **Changes often (last checked December 2026).** Free CRM options and their AI features. For the current details, see [HubSpot’s free CRM](https://www.hubspot.com/products/crm).

#### 3. Practising sales conversations

AI is a patient role-play partner. Ask it to play a sceptical customer, a price-focused buyer, or someone with a complaint, and practise your responses. Ask for feedback afterwards. This is excellent for training new staff.

#### 4. Understanding customers from your own data

You probably already have valuable information: reviews, emails, survey answers, sales records and common questions. AI can help you:

- **Summarise feedback:** *"Here are 80 reviews (names removed). Group the comments into themes, count each, and quote two examples per theme."*
- **Spot patterns in sales:** which products sell together, which customers haven't ordered recently.
- **Find common questions** to answer on your website or in a FAQ.

Remove names and contact details before uploading customer information unless your tool and plan are approved for it (Module 6), and check summaries against the original data.

#### 5. Personalisation, without being creepy

Using customers' purchase history to send relevant offers can be helpful. But customers dislike feeling watched, and data protection laws in many countries require a lawful reason and transparency for using personal data in marketing. Keep it relevant, respectful and easy to opt out of.

#### 6. Grace wins more school orders

Grace builds a proposal template and price list. Drafting a proposal now takes ten minutes. Every Friday, her assistant lists quotes with no reply after a week, and staff send a short personal follow-up. AI analysis of last year's reviews shows "fast turnaround" is what customers praise most, so she makes it the headline of her school marketing.

#### Your turn

1. Create a simple quote or proposal template for your chosen business.
2. Ask AI to draft one from sample notes, with the [brackets] instruction, and check it.
3. Collect at least 20 reviews or comments (remove names), ask AI to group them into themes, and check one theme against the originals.

#### Official pages to bookmark

- [HubSpot free CRM](https://www.hubspot.com/products/crm): an example of a free CRM
- [UK ICO: direct marketing guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/): an example of national rules on marketing and personal data`,
          lecture_notes: `#### Key points
- Templates plus AI drafting make quotes and proposals fast; ask AI to flag gaps in [brackets]; check prices and terms.
- Consistent follow-ups win sales; a simple CRM or spreadsheet tracks them.
- AI role-play helps staff practise sales conversations.
- Analyse reviews, emails and sales for themes and patterns, with personal details removed; check summaries against originals.
- Personalise respectfully and lawfully, with easy opt-outs.

#### Words to know
- **CRM:** a system for tracking customers, contacts and sales.
- **Proposal:** a document describing what you'll provide and at what price.
- **Opt out:** a customer's choice to stop receiving marketing.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_03_03',
          section_id: 'sec_abz_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in marketing and sales.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_11',
              lesson_id: 'les_abz_03_03',
              question: 'What should a brand voice guide include?',
              options: [
                'Who you are, who you serve, how you sound, key facts and rules',
                'A list of every AI tool on the market with their prices',
                'Only your logo and favourite colours',
                'Your competitors’ passwords and customer lists',
              ],
              position: 1,
            },
            {
              id: 'q_abz_12',
              lesson_id: 'les_abz_03_03',
              question: 'An AI post claims your shop is “award-winning”, but it has won no awards. What should you do?',
              options: [
                'Keep it and add a question mark',
                'Keep it but put it in smaller text',
                'Remove the claim, because marketing claims must be true',
                'Keep it, since customers rarely check awards',
              ],
              position: 2,
            },
            {
              id: 'q_abz_13',
              lesson_id: 'les_abz_03_03',
              question: 'Is it acceptable to generate positive reviews with AI and post them as customer reviews?',
              options: [
                'Yes, if every review is about a real product you sell',
                'Yes, if you post fewer than ten of them',
                'Yes, if you also reply to them politely',
                'No. Fake reviews mislead customers and are illegal in many countries',
              ],
              position: 3,
            },
            {
              id: 'q_abz_14',
              lesson_id: 'les_abz_03_03',
              question: 'Why ask AI to put uncertain details in [brackets] when drafting a quote?',
              options: [
                'Because brackets make the quote legally binding',
                'So it flags gaps for you to check instead of guessing',
                'Because customers prefer quotes with brackets in them',
                'Because it makes the AI answer faster',
              ],
              position: 4,
            },
            {
              id: 'q_abz_15',
              lesson_id: 'les_abz_03_03',
              question: 'Before uploading customer reviews to an AI tool for analysis, what should you usually do?',
              options: [
                'Remove names and contact details unless the tool is approved for them',
                'Translate every review into English first',
                'Add customers’ phone numbers so the AI can contact them',
                'Delete all negative reviews',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_04',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 4: Service and operations',
      position: 5,
      lessons: [
        {
          id: 'les_abz_04_01',
          section_id: 'sec_abz_04',
          title: '4.1 Customer service with AI',
          type: 'article',
          summary: 'Levels of customer service AI, knowledge bases, handover design, accountability, messaging apps and monitoring.',
          implementation_tip: 'Make reaching a person easy, always.',
          content: `### Customer service with AI

Customers expect quick answers, often outside working hours and on messaging apps. AI can answer routine questions instantly and help staff reply faster to everything else. It can also frustrate customers and create legal problems if it's set up carelessly.

#### 1. Three levels of AI in customer service

| Level | How it works | Risk |
|---|---|---|
| **1. AI helps staff** | Staff use AI to draft replies, summarise long messages, translate | Low: a person checks every reply |
| **2. AI answers routine questions** | A chatbot answers FAQs from your approved information, and hands over to staff for anything else | Medium: needs careful setup and monitoring |
| **3. AI takes actions** | AI changes bookings, issues refunds or updates accounts | Higher: needs strict limits, logs and human approval for important actions |

Most small businesses should start at level 1, then move to level 2 for well-defined questions.

#### 2. Build your knowledge base first

A chatbot is only as good as the information it's given. Before switching one on, write a clear **knowledge base**:

- Opening hours, locations, contact details.
- Products, services and prices (or where to find current prices).
- Policies: delivery, returns, refunds, guarantees, privacy.
- Answers to your 20–30 most common questions.
- **What the bot must not do:** promise refunds, give legal, medical or financial advice, discuss other customers, or make up information it doesn't have.

Keep it updated. Out-of-date information is the commonest cause of bad answers.

#### 3. Design for a good handover

- **Say it's AI.** Customers should know when they're talking to a bot. Some laws, including the EU AI Act, require this for many chatbots.
- **Make reaching a person easy:** "Type 'staff' to talk to the team" or a clear button, plus your hours.
- **Hand over automatically** when the customer is upset, the question isn't covered, or something important (money, safety, complaints) is involved.
- **Pass the conversation history** to staff so customers don't repeat themselves.

#### 4. You're responsible for what your bot says

In a widely reported case in Canada in 2024, an airline's website chatbot told a customer he could claim a bereavement discount after travelling, which contradicted the airline's actual policy. A tribunal ruled that the airline was responsible for the information on its website, including the chatbot's answers, and ordered it to compensate the customer. The lasting lesson for every business: **customers can rely on what your AI tells them, and you're accountable for it.**

#### 5. Messaging apps

In many countries, customers prefer messaging apps over email or phone. Business versions of messaging apps offer quick replies, away messages, catalogues and labels; some allow automated or AI replies through approved partners. Follow each platform's business and messaging policies, and get customers' permission before sending marketing messages.

> **Changes often (last checked December 2026).** Business messaging features, automation options and policies. For the current details, see [WhatsApp Business](https://business.whatsapp.com).

#### 6. Monitor and improve

- **Read a sample of conversations every week.** Where did the bot get it wrong or hand over?
- **Track:** questions answered without staff, handover rate, customer satisfaction, complaints.
- **Update the knowledge base** with every new question that comes up.

#### 7. Grace's WhatsApp helper

Grace starts at level 1: staff use AI to draft replies to long messages and translate Swahili or English as needed. After a month, she sets up automatic answers for her ten most common questions (hours, file formats, turnaround times), clearly labelled as automated, with "reply STAFF to talk to us". Anything about prices for large orders, complaints or payments goes to a person.

#### Your turn

1. List the 20 most common customer questions for your chosen business and write approved answers.
2. Write five rules for what an AI assistant must never do or say for your business.
3. Design the handover: when does a person take over, and how does the customer reach them?

#### Official pages to bookmark

- [WhatsApp Business](https://business.whatsapp.com): an example of business messaging
- [CBC News: airline held liable for its chatbot’s answer](https://www.cbc.ca/news/canada/british-columbia/air-canada-chatbot-lawsuit-1.7116416): the 2024 Canadian case
- [EU AI Act, Article 50: transparency obligations](https://artificialintelligenceact.eu/article/50/)`,
          lecture_notes: `#### Key points
- Three levels: AI helps staff; AI answers routine questions with handover; AI takes actions. Start low.
- Build and maintain a knowledge base, including what the bot must never do.
- Say it's AI, make reaching a person easy, hand over automatically for upset customers, money, safety and complaints.
- You're accountable for what your chatbot tells customers (the 2024 Canadian airline case).
- Follow messaging platforms' business policies and get permission for marketing messages.
- Review conversations weekly and update the knowledge base.

#### Words to know
- **Knowledge base:** the approved information an AI assistant answers from.
- **Handover / escalation:** passing a conversation from AI to a person.
- **Chatbot:** software that converses with customers automatically.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_04_02',
          section_id: 'sec_abz_04',
          title: '4.2 Operations and admin with AI',
          type: 'article',
          summary: 'Documents and SOPs, scheduling, stock, finance with care, hiring risks and simple automation.',
          implementation_tip: 'Verify any change to bank details through a separate, known channel.',
          content: `### Operations and admin with AI

Behind every business is a pile of admin: documents, schedules, stock, invoices, records and procedures. AI can lighten much of it, as long as you keep a person responsible for anything involving money, legal duties or safety.

#### 1. Documents and procedures

- **Standard operating procedures (SOPs):** describe a task out loud or in rough notes, and ask AI to turn it into a clear step-by-step guide. Staff review and improve it. Great for training and consistency.
- **Templates:** letters, contracts outlines (to discuss with a lawyer), job descriptions, onboarding checklists.
- **Summaries:** long supplier contracts, regulations or tender documents, to help you find what to read carefully. Never rely on a summary alone for legal decisions.
- **Meeting notes:** many tools transcribe and summarise meetings; tell participants and follow your local rules on recording.

#### 2. Scheduling and planning

AI can draft staff rotas from availability and rules you provide, suggest delivery routes, plan projects into tasks and deadlines, and prepare checklists for busy seasons. You check fairness, legal working-hour limits and practicality.

#### 3. Stock and purchasing

With your sales and stock data, AI can help spot fast- and slow-moving items, suggest reorder points, and draft purchase orders. Many inventory and point-of-sale systems now include forecasting features. Check suggestions against your own knowledge (a big school order next month won't show in last month's data).

#### 4. Finance and bookkeeping: extra care

AI features in accounting software can categorise transactions, read receipts, draft invoices and send payment reminders. Useful, but:

- **A person must review** categorisations, invoices and anything sent to tax authorities.
- **AI is not a tax adviser.** Tax rules differ by country and change often; check official sources or an accountant.
- **Watch for fraud:** criminals use AI to write convincing fake invoices and impersonate suppliers or bosses, sometimes with cloned voices. Always verify changes to bank details by calling a known number.

#### 5. Hiring and HR: high risk

AI can help write job adverts and interview questions. Be very careful using AI to **screen or rank candidates** or make decisions about staff. These tools can be unfair to some groups, and many laws treat AI used in employment decisions as high-risk. A person should make every hiring and HR decision, and candidates should be treated consistently and fairly.

#### 6. Connecting tools with automation

Automation tools can connect apps: when a form is submitted, create a task; when an invoice is paid, send a thank-you. Some include AI steps (summarise, classify, draft). Start with simple automations you understand, test them carefully, and review AI steps regularly.

> **Changes often (last checked December 2026).** Automation tools, their AI features and free allowances. For the current details, see [Zapier](https://zapier.com).

#### 7. Grace's back office

Grace records herself explaining how to set up the large-format printer, and AI turns it into a one-page SOP with a safety checklist that staff improve. Her accounting software suggests transaction categories; her bookkeeper reviews them monthly. When an email arrives "from a paper supplier" with new bank details, Grace calls the supplier's usual number and discovers it's a scam.

#### Your turn

1. Choose one task in your business and turn rough notes into an SOP with AI; ask someone who does the task to review it.
2. List admin tasks involving money, legal duties or safety, and note who must review AI's work on each.
3. Write a one-line rule for verifying any change to supplier or staff bank details.

#### Official pages to bookmark

- [Zapier](https://zapier.com): an example of an automation tool
- [UK NCSC: small business guide](https://www.ncsc.gov.uk/collection/small-business-guide): protecting against scams and fraud
- [FBI IC3: business email compromise](https://www.ic3.gov/PSA/2024/PSA240911): how invoice and impersonation scams work`,
          lecture_notes: `#### Key points
- AI turns rough notes into SOPs, templates and summaries; summaries never replace reading legal terms.
- AI can draft rotas, plans and purchase orders; you check fairness, legal limits and practicality.
- Finance: a person reviews categorisations, invoices and tax submissions; AI is not a tax adviser.
- Beware AI-powered fraud: verify bank-detail changes by calling a known number.
- Hiring and HR decisions are high-risk: a person decides; check AI tools for unfairness.
- Start with simple, tested automations and review AI steps.

#### Words to know
- **SOP (standard operating procedure):** written step-by-step instructions for a task.
- **Reorder point:** the stock level at which you buy more.
- **Business email compromise:** a scam where criminals impersonate suppliers or bosses to redirect payments.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_04_03',
          section_id: 'sec_abz_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in customer service and operations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_16',
              lesson_id: 'les_abz_04_03',
              question: 'Which customer service setup is the safest first step for a small business?',
              options: [
                'Staff use AI to draft replies, and a person checks each one before sending',
                'An AI that answers legal questions for customers',
                'A chatbot that can issue refunds automatically without any limits',
                'A bot that pretends to be a named human employee',
              ],
              position: 1,
            },
            {
              id: 'q_abz_17',
              lesson_id: 'les_abz_04_03',
              question: 'What did the 2024 Canadian airline chatbot case show?',
              options: [
                'Businesses can be held responsible for what their chatbot tells customers',
                'AI companies must pay for all chatbot mistakes',
                'Chatbots are separate legal persons responsible for their own answers',
                'Customers can never rely on information from a website',
              ],
              position: 2,
            },
            {
              id: 'q_abz_18',
              lesson_id: 'les_abz_04_03',
              question: 'When should a customer service chatbot hand over to a person?',
              options: [
                'Only when the customer has asked more than ten questions in a single conversation',
                'When the customer is upset, the question isn’t covered, or money or safety is involved',
                'Only outside normal working hours when the shop is closed',
                'Never, because handovers make the bot look weak to customers',
              ],
              position: 3,
            },
            {
              id: 'q_abz_19',
              lesson_id: 'les_abz_04_03',
              question: 'An email from a supplier asks you to pay invoices to a new bank account. What should you do?',
              options: [
                'Reply to the same email asking whether it is genuine, then pay if they say yes',
                'Ask an AI tool whether the email looks real and follow its advice',
                'Pay it, because the email uses the supplier’s usual logo and signature',
                'Verify the change by calling the supplier on a number you already know',
              ],
              position: 4,
            },
            {
              id: 'q_abz_20',
              lesson_id: 'les_abz_04_03',
              question: 'Why should a person make hiring decisions even if AI helps with screening?',
              options: [
                'Because AI tools are not allowed to read job adverts or descriptions',
                'Because candidates generally prefer longer, slower recruitment processes',
                'AI screening can be unfair to some groups and many laws treat it as high-risk',
                'Because AI tools are unable to read CVs in any common document format',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_05',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 5: Bringing your team along',
      position: 6,
      lessons: [
        {
          id: 'les_abz_05_01',
          section_id: 'sec_abz_05',
          title: '5.1 Running a pilot and bringing your team along',
          type: 'article',
          summary: 'Designing pilots, choosing people, practical training, addressing fears, and deciding what next.',
          implementation_tip: 'Include one constructive sceptic in every pilot.',
          content: `### Running a pilot and bringing your team along

Many AI projects fail not because the technology doesn't work, but because nobody uses it, or people use it badly. A small, well-run pilot and honest communication make the difference.

#### 1. Design a pilot

A **pilot** is a small, time-limited trial. Write it on one page:

- **Goal:** the opportunity statement from lesson 1.2.
- **Scope:** who takes part, which tasks, which tool, for how long (often four to eight weeks).
- **Baseline and measures:** what you'll compare (time, errors, customer response, staff satisfaction).
- **Rules:** what data can and can't be used, and what must be checked by a person.
- **Decision date:** when you'll decide to stop, change or expand.

#### 2. Choose the right people

Start with a few **willing** people, ideally including one sceptic, whose questions improve the pilot. Pick an **AI champion**: someone enthusiastic and respected who helps colleagues and collects feedback.

#### 3. Train for the job, not the tool

Short, practical training works best:

- Show real examples from your business: a good prompt for your quotes, a checked output, a mistake caught.
- Teach the **checking habits** that matter for that task.
- Share a **prompt library**: tested prompts for common jobs, kept in a shared document.
- Make it safe to ask "silly" questions and to report mistakes.

#### 4. Address fears honestly

People often worry AI will replace them, judge them, or make them look slow. Be honest about your plans:

- Explain **why** you're using AI (for example, to cut evening admin, or to answer customers faster).
- Explain what will happen to the **time saved**.
- Involve staff in choosing tasks and in writing the rules.
- Recognise people who find good uses.

If roles will genuinely change, say so early and plan support such as retraining. Trust lost through surprises is hard to win back.

#### 5. Measure and decide

At the decision date, compare results with the baseline and ask the team:

- Did it save time or improve quality, after checking time?
- What went wrong, and how was it caught?
- Would they keep using it?

Then decide: **stop** (that's a valid, useful outcome), **adjust** and try again, or **expand** carefully to more people or tasks.

#### 6. Grace's pilot

Grace pilots AI quote drafting with two staff for six weeks, with her most sceptical employee as one of them. Baseline: 25 minutes per quote. After six weeks: 11 minutes, including checking, with two pricing errors caught by the checklist. The sceptic suggests a better template, which cuts errors further. Grace expands to the whole front desk and uses the saved time for school follow-ups.

#### Your turn

1. Write a one-page pilot plan for your top opportunity.
2. Name who would take part, who would be the champion, and one likely concern with how you'd address it.
3. Draft three entries for a prompt library for that task.

#### Official pages to bookmark

- [Microsoft Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index): research on AI adoption at work
- [AI Ethics, Safety and Responsible Use (ReactJav)](/courses/ai-ethics-safety-and-responsible-use): the human side of AI`,
          lecture_notes: `#### Key points
- A pilot is small and time-limited: goal, scope, baseline and measures, rules, decision date.
- Start with willing people plus a sceptic; appoint an AI champion.
- Train with real examples, checking habits and a shared prompt library; make it safe to report mistakes.
- Address fears honestly: why, what happens to time saved, involvement, early notice of role changes.
- At the decision date: stop, adjust or expand, based on results and feedback.

#### Words to know
- **Pilot:** a small, time-limited trial with clear measures.
- **AI champion:** a respected staff member who supports colleagues and gathers feedback.
- **Prompt library:** a shared collection of tested prompts for common tasks.
- **Change management:** helping people adopt new ways of working.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_05_02',
          section_id: 'sec_abz_05',
          title: '5.2 A simple AI policy for your team',
          type: 'article',
          summary: 'What a small-business AI policy covers, a traffic-light approach, drafting with AI and making it real.',
          implementation_tip: 'Keep the policy to one page your team will actually read.',
          content: `### A simple AI policy for your team

Your staff are probably already using AI tools, possibly on personal accounts and with company information. A short, clear policy protects your customers, your business and your staff, and makes good use easier.

#### 1. What a small-business AI policy covers

Keep it to one or two pages, in plain language:

1. **Purpose:** why the business uses AI and the principles it follows (honesty, privacy, quality, fairness).
2. **Approved tools:** which tools and accounts may be used for work, and how to request a new one. Prefer business accounts the company controls.
3. **Data rules:** what may never be entered (passwords, payment card details, personal data except in approved tools, confidential client information, trade secrets), and what may be used freely (public information, your own drafts).
4. **Checking:** what must always be reviewed by a person before use (anything sent to customers, published, financial, legal or safety-related).
5. **Honesty and disclosure:** when to tell customers that AI was used (for example chatbots), and a ban on fake reviews or misleading content.
6. **Prohibited uses:** decisions about hiring, firing or discipline without human review; impersonating real people; anything illegal or discriminatory.
7. **Responsibility:** the person using AI is responsible for the result. Who to ask for help, and how to report mistakes or incidents.
8. **Review date:** when the policy will be updated (at least yearly).

#### 2. A traffic-light approach

Many teams find a simple traffic-light list easier than long rules:

| Green: go ahead | Amber: approved tools and checking only | Red: never |
|---|---|---|
| Brainstorming, drafting with public info, rewriting your own text, learning | Customer emails, marketing content, summarising client documents, analysing sales data | Passwords and card numbers, health or ID data in unapproved tools, final legal or tax decisions, fake reviews, impersonation |

#### 3. Drafting it with AI

\`\`\`text
Draft a one-page AI acceptable-use policy for a [type of business] with
[number] staff in [country]. Use plain language and these sections:
purpose, approved tools, data rules, checking, honesty, prohibited uses,
responsibility, review date. Include a green/amber/red table of examples
specific to our work: [examples].
\`\`\`

Then edit it for your business, and check any legal points against official sources for your country (Module 6). In regulated sectors (health, finance, education, law), check your regulator's guidance too.

#### 4. Make it real

- **Talk it through** with staff; don't just email it.
- **Put it where people work:** a pinned message, a poster, the shared drive.
- **Give examples** from your own business.
- **Update it** when tools or laws change, and when mistakes reveal a gap.

#### 5. Grace's policy

Grace's policy fits on one page. Green: drafting posts and quotes without customer names, brainstorming. Amber: customer replies and tender summaries, only in the company's business AI account, always checked. Red: customer ID documents, payment details, staff performance decisions, and fake reviews. Every new staff member reads it on day one.

#### Your turn

1. Draft a one-page AI policy for your chosen business with the eight sections.
2. Create a green, amber and red list with at least three examples each.
3. Identify one rule that applies specifically because of your sector or country, and find the official source.

#### Official pages to bookmark

- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): a free framework many organisations use
- [AI Governance, Risk and Data Protection (ReactJav)](/courses/ai-governance-risk-and-data-protection): policy and compliance in depth`,
          lecture_notes: `#### Key points
- Staff may already use AI; a short policy protects customers, the business and staff.
- Cover: purpose, approved tools, data rules, checking, honesty and disclosure, prohibited uses, responsibility, review date.
- A green/amber/red list makes rules easy to follow.
- Draft with AI, edit for your business, check legal points and sector rules.
- Talk it through, display it, give examples, update it.

#### Words to know
- **Acceptable-use policy:** rules for how staff may use a tool or system.
- **Approved tool:** a tool the business has checked and allows for work.
- **Confidential information:** information the business must keep private.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_05_03',
          section_id: 'sec_abz_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of pilots, people and policy.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_21',
              lesson_id: 'les_abz_05_03',
              question: 'What should a pilot plan include?',
              options: [
                'The tool’s full source code and the names of its developers',
                'A list of competitors who use AI',
                'A promise that the pilot will be expanded',
                'A goal, scope, baseline measures, rules and a decision date',
              ],
              position: 1,
            },
            {
              id: 'q_abz_22',
              lesson_id: 'les_abz_05_03',
              question: 'Why include a sceptic in an AI pilot?',
              options: [
                'Because sceptics learn tools faster than others',
                'So they can be replaced if they complain',
                'Their questions help find problems and improve the pilot',
                'So that the pilot is guaranteed to fail and can be stopped',
              ],
              position: 2,
            },
            {
              id: 'q_abz_23',
              lesson_id: 'les_abz_05_03',
              question: 'A pilot shows no real time saving after checking. What is a sensible decision?',
              options: [
                'Blame the staff for not working faster',
                'Expand it to everyone anyway because AI is the future',
                'Hide the results and continue quietly',
                'Stop or adjust it; stopping is a valid, useful outcome',
              ],
              position: 3,
            },
            {
              id: 'q_abz_24',
              lesson_id: 'les_abz_05_03',
              question: 'Which item belongs in the “red: never” list of an AI policy?',
              options: [
                'Brainstorming names for a new product',
                'Entering customers’ payment card details into an AI tool',
                'Learning how a spreadsheet formula works',
                'Rewriting your own draft email more clearly',
              ],
              position: 4,
            },
            {
              id: 'q_abz_25',
              lesson_id: 'les_abz_05_03',
              question: 'Who is responsible for work produced with AI under a good policy?',
              options: [
                'The person who uses AI and submits the work',
                'Only the company that built the AI model',
                'The AI tool, because it wrote the content',
                'Nobody, because AI work has no author',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_06',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 6: Risk, law and trust',
      position: 7,
      lessons: [
        {
          id: 'les_abz_06_01',
          section_id: 'sec_abz_06',
          title: '6.1 Data protection and confidentiality',
          type: 'article',
          summary: 'Shared principles of data protection laws, using AI with personal data, confidentiality, security and incidents.',
          implementation_tip: 'Remove personal details before using AI unless the task truly needs them.',
          content: `### Data protection and confidentiality

AI tools are hungry for information, and businesses hold a lot of it about customers, staff and partners. Handling that information carefully is a legal duty in most countries and the foundation of customer trust.

#### 1. The principles found in most data protection laws

More than 130 countries have data protection or privacy laws, such as the GDPR in the European Union, the UK GDPR, Brazil's LGPD, India's Digital Personal Data Protection Act, Kenya's Data Protection Act, the Nigeria Data Protection Act, and state laws in the United States. Details differ, but most share these principles:

- **Lawful, fair and transparent:** have a valid reason to use personal data and tell people how you use it (usually in a privacy notice).
- **Purpose limitation:** use data only for the purposes you collected it for.
- **Data minimisation:** collect and use only what you need.
- **Accuracy:** keep it correct and up to date.
- **Storage limitation:** don't keep it longer than necessary.
- **Security:** protect it against loss, theft and misuse.
- **Accountability:** be able to show you follow the rules.
- **People's rights:** to access, correct and often delete their data, and in some places to object to automated decisions.

> **Changes often (last checked December 2026).** Which laws apply to your business depends on where you operate and where your customers are. For the current details, see [UNCTAD’s worldwide data protection legislation map](https://unctad.org/page/data-protection-and-privacy-legislation-worldwide).

#### 2. What this means when using AI

- **Check the provider's data terms** (lesson 2.1): is your data used for training, where is it stored, who can access it, how long is it kept? Business plans often offer stronger commitments.
- **Use only the personal data you need.** Remove names, contact details and ID numbers when they aren't required for the task.
- **Be extra careful with sensitive data:** health, financial, children's data, ID documents, biometrics, religious or political views, and similar categories. Many laws require stronger protections.
- **Update your privacy notice** if you use AI with customers' data in new ways, such as a chatbot or personalised marketing.
- **Transfers abroad:** many AI providers store data in other countries. Some laws restrict this or require safeguards; check what applies to you.
- **Contracts with providers:** for business use, providers often offer a data processing agreement (DPA). Read it, or ask an adviser to.

#### 3. Confidentiality: not just personal data

Client documents, contracts, pricing, plans and trade secrets may be confidential under contracts or professional rules even if they contain no personal data. Before putting them into any AI tool, ask: **would the client or partner be comfortable with this?** If unsure, don't, or ask them.

#### 4. Security basics for AI accounts

- Use **business accounts** controlled by the company, not personal ones.
- Turn on **two-step verification**.
- **Remove access** promptly when staff leave.
- Be careful with **connectors** that give AI access to email, files or calendars: grant only what's needed.
- Be wary of **AI browser extensions** and unknown apps that ask for broad access.

#### 5. If something goes wrong

If personal data is lost, leaked or shared with the wrong tool, act quickly: contain it, assess the risk to people, and check whether your law requires you to notify a regulator or the people affected (often within a short deadline, such as 72 hours under the GDPR). Keep a simple record of incidents and what you learned.

#### 6. Grace's data clean-up

Grace finds staff have been pasting customer phone numbers and school pupil names into a free personal AI account to draft messages. She moves everyone to the company's business account, adds "no pupil names" to the policy's red list, updates the website privacy notice to mention AI-assisted replies, and turns on two-step verification for all accounts.

#### Your turn

1. List the types of personal and confidential data your chosen business holds.
2. For your top AI opportunity, decide which data is truly needed and how to remove the rest.
3. Find your country's data protection law and regulator (use the UNCTAD map) and note one rule that applies to you.

#### Official pages to bookmark

- [UNCTAD: data protection legislation worldwide](https://unctad.org/page/data-protection-and-privacy-legislation-worldwide)
- [UK ICO: guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/): clear guidance from one regulator
- [European Commission: data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- Most countries' data protection laws share principles: lawful and transparent, purpose limitation, minimisation, accuracy, storage limitation, security, accountability and people's rights.
- With AI: check provider terms, use only needed data, protect sensitive data, update privacy notices, check transfers abroad and data processing agreements.
- Confidential business information needs protection even without personal data.
- Security: business accounts, two-step verification, prompt access removal, limited connectors, careful with extensions.
- Incidents: contain, assess, check notification duties and deadlines, record lessons.

#### Words to know
- **Data protection law:** rules about handling personal data.
- **Privacy notice:** a statement telling people how their data is used.
- **Data processing agreement (DPA):** a contract setting out how a provider handles your data.
- **Sensitive (special category) data:** personal data needing extra protection, such as health data.
- **Data breach:** loss, leak or unauthorised access to personal data.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_06_02',
          section_id: 'sec_abz_06',
          title: '6.2 Accuracy, bias, intellectual property and reputation',
          type: 'article',
          summary: 'Checking accuracy, fairness, IP questions, protecting reputation, and a simple risk register.',
          implementation_tip: 'Give every AI use in your business an owner.',
          content: `### Accuracy, bias, intellectual property and reputation

Beyond data protection, four risks catch businesses out: AI getting facts wrong, AI treating people unfairly, uncertainty about who owns AI content, and damage to your reputation. Each has simple, lasting safeguards.

#### 1. Accuracy: check what matters

AI can state wrong prices, dates, legal points or product details confidently. Safeguards:

- **Give AI your approved information** (price lists, policies) rather than letting it guess.
- **Check anything customer-facing, financial, legal or safety-related** before it goes out.
- **Use AI that cites sources** for research, and read the sources.
- **Keep humans responsible.** As the Canadian chatbot case showed (lesson 4.1), "the AI said it" is not a defence.

Consumer protection laws in most countries forbid misleading customers, whether the misleading statement came from a person, a brochure or an AI tool.

#### 2. Bias and fairness

AI learns from data that reflects society's inequalities, so it can produce unfair results: job adverts that discourage some groups, screening that ranks candidates unfairly, images that stereotype, or customer service that works worse in some languages or accents. Safeguards:

- Keep **people in charge of decisions about people** (hiring, pay, credit, discipline, access to services).
- **Test** AI outputs across different groups and languages your customers use.
- **Review language** in adverts and marketing for stereotypes.
- Follow **anti-discrimination laws**, which apply whether or not AI was involved.

#### 3. Intellectual property

- **Using others' work:** don't ask AI to copy competitors' content, brands or designs, or reproduce copyrighted text, music or images you don't have rights to.
- **Owning AI output:** in several countries, content created entirely by AI may not be protected by copyright, while human creative contributions can be. Add real human work to important assets like logos and key marketing, and check each tool's terms on commercial use.
- **Trademarks:** check that names and logos you create, with or without AI, don't clash with existing trademarks in your markets.
- **Confidential inputs:** don't put clients' confidential designs or documents into tools that may use them for training.

#### 4. Reputation

Customers increasingly notice careless AI use: generic posts, wrong answers, fake-looking images, chatbots that won't let them reach a person. Protect trust by:

- Being **open** about AI where it matters to customers.
- Keeping a **human voice** in your communication.
- **Responding quickly** and honestly when AI makes a mistake: correct it, apologise, fix the cause.

#### 5. A simple risk register

List your AI uses in a table: **use, what could go wrong, how likely, how serious, safeguards, owner**. Review it every few months. It takes an hour and focuses attention where it matters.

| Use | Risk | Safeguard | Owner |
|---|---|---|---|
| Quote drafting | Wrong price sent | Price list provided; checklist before sending | Front desk lead |
| WhatsApp FAQ replies | Out-of-date answer | Weekly review; monthly knowledge-base update | Grace |
| Social posts | Invented claim | "Don't invent" rule; owner approves | Marketing assistant |

#### 6. Grace's register

Grace's risk register has six rows. Reviewing it, she realises nobody owns the chatbot's knowledge base, so outdated holiday hours were being given to customers. She assigns an owner and a monthly reminder.

#### Your turn

1. Create a risk register with at least four AI uses for your chosen business.
2. For one use involving decisions about people, describe how you'd check for unfairness.
3. Check the terms of one AI image or text tool you use: may outputs be used commercially?

#### Official pages to bookmark

- [US FTC: keep your AI claims in check](https://www.ftc.gov/business-guidance/blog/2023/02/keep-your-ai-claims-check): avoid misleading claims about AI
- [US Copyright Office: copyright and AI](https://www.copyright.gov/ai/)
- [WIPO: AI and intellectual property](https://www.wipo.int/about-ip/en/frontier_technologies/): international perspective
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Accuracy: give AI approved information, check what matters, read sources, keep humans responsible. Consumer law forbids misleading customers whatever the source.
- Bias: people decide about people; test across groups and languages; review language; anti-discrimination law applies.
- IP: don't copy others' work; fully AI-made content may not be protected in some countries; check tool terms and trademarks; protect confidential inputs.
- Reputation: be open, keep a human voice, correct mistakes quickly.
- Keep a simple risk register with owners, and review it regularly.

#### Words to know
- **Consumer protection law:** rules that protect customers from unfair or misleading practices.
- **Bias:** systematic unfairness towards some people or groups.
- **Trademark:** a protected name, logo or sign identifying a business.
- **Risk register:** a list of risks, their safeguards and owners.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_06_03',
          section_id: 'sec_abz_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of data protection and AI risks.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_abz_26',
              lesson_id: 'les_abz_06_03',
              question: 'Which principle appears in most data protection laws around the world?',
              options: [
                'Data secrecy: never tell customers how data is used',
                'Data maximisation: collect everything in case it is useful later',
                'Data ownership: businesses own all customer data forever',
                'Data minimisation: use only the personal data you need',
              ],
              position: 1,
            },
            {
              id: 'q_abz_27',
              lesson_id: 'les_abz_06_03',
              question: 'A client’s design files contain no personal data. Can staff paste them into any AI tool?',
              options: [
                'Not necessarily; they may be confidential under the client relationship',
                'Yes, because only personal data is ever protected by any rule or contract',
                'Yes, as long as the AI tool they use is free of charge',
                'Yes, as long as each of the files is smaller than 10 MB',
              ],
              position: 2,
            },
            {
              id: 'q_abz_28',
              lesson_id: 'les_abz_06_03',
              question: 'Personal data was accidentally entered into an unapproved AI tool. What should happen first?',
              options: [
                'Ignore it, since AI tools never keep information that users enter',
                'Delete the staff member’s account and say nothing',
                'Contain it, assess the risk, and check whether you must notify anyone',
                'Post an apology on social media before investigating',
              ],
              position: 3,
            },
            {
              id: 'q_abz_29',
              lesson_id: 'les_abz_06_03',
              question: 'Why keep people in charge of decisions about hiring or credit, even with AI help?',
              options: [
                'AI can be unfair to some groups, and these decisions seriously affect people',
                'Because AI tools are unable to process numbers or text about applicants',
                'Because people never make biased or inconsistent decisions themselves',
                'Because laws everywhere forbid computers in HR and finance departments',
              ],
              position: 4,
            },
            {
              id: 'q_abz_30',
              lesson_id: 'les_abz_06_03',
              question: 'What is a risk register?',
              options: [
                'A record of every prompt staff have typed',
                'A list of AI uses with what could go wrong, safeguards and owners',
                'A register of customers who complained',
                'A government list of banned AI products in your country',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_abz_07',
      course_id: 'crs_ai_for_business_24',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_abz_07_01',
          section_id: 'sec_abz_07',
          title: '7.1 Capstone: an AI action plan for a real business',
          type: 'article',
          summary: 'A practical action plan: opportunities, tools, ROI, pilot, people, policy, risks and reflection.',
          implementation_tip: 'Be specific about where you will not use AI, and why.',
          content: `### Capstone: an AI action plan for a real business

Bring the whole course together in a practical plan you could start using on Monday. Use your own business, your employer's (sharing nothing confidential), or a business you know well.

#### 1. What to produce

Create a short document (four to six pages is plenty) with these sections:

1. **Business snapshot:** what the business does, its customers, team size, and main goals for the next year.
2. **Process map and opportunities:** one mapped process, and five to eight AI opportunities placed on an impact/effort grid, with opportunity statements for the top three (Module 1).
3. **Tool choice:** for your top opportunity, two options compared on the seven questions, with a recommendation (lesson 2.1).
4. **ROI estimate:** benefits, costs including checking time, net gain and payback, with conservative assumptions stated (lesson 2.2).
5. **Pilot plan:** goal, scope, people and champion, baseline and measures, rules, decision date (lesson 5.1).
6. **People plan:** how you'll explain the change, train staff and address one likely concern (lesson 5.1).
7. **AI policy:** one page with a green/amber/red list (lesson 5.2).
8. **Risk register:** at least five rows including data protection, accuracy, and one fairness or reputation risk (Module 6).
9. **Reflection** (150–250 words): what surprised you, what you'll do first, and what you won't use AI for, and why.

> **Free route:** all of this can be done with a free AI assistant and a free document or spreadsheet app. Use AI to draft sections, then edit them with your knowledge of the business.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Opportunities** | Based on real process steps; ranked sensibly; clear statements and measures |
| **Tools** | Fit the task; data terms checked; realistic about limits |
| **Numbers** | Conservative; include checking and setup time; baseline defined |
| **Pilot** | Small, time-limited, measurable, with rules and a decision date |
| **People** | Honest communication; practical training; concerns addressed |
| **Policy** | Short, clear, specific to the business |
| **Risk** | Main risks identified, with safeguards and owners |
| **Judgment** | Clear about where AI should not be used |

#### 3. Share it (optional)

Share a summary (never confidential details) in the lesson's **Q&A** tab, and give one strength and one suggestion to another learner.

#### Your turn

Complete the action plan using the sections above. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- An action plan with nine sections: snapshot, opportunities, tool choice, ROI, pilot, people plan, policy, risk register, reflection.
- Use real process steps and conservative numbers.
- Be clear about where AI should not be used.

#### Your checklist
- Map a process and rank opportunities.
- Compare tools and estimate ROI.
- Plan the pilot and the people side.
- Write the policy and risk register.
- Reflect and decide your first step.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_abz_07_02',
          section_id: 'sec_abz_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: What AI can do.** Assistants, built-in features and specialist products. Strong at writing, summarising, answering from your documents, analysis, visuals, translation and brainstorming; weak at accuracy, context, judgment and up-to-date local rules. Treat output like a capable new employee's draft. Risk lens: how bad is a mistake, how easy to catch? Map processes, ask staff, rank on impact/effort, write opportunity statements.

**Module 2: Tools, costs and returns.** Check existing software first. Ask about the problem fit, data terms, provider, true cost, connections, exit and legal duties. Free plans have limits and weaker data terms. Count all costs including checking time. Net gain, ROI, payback. Record a baseline.

**Module 3: Marketing and sales.** Brand voice guide; "don't invent" instructions; add real stories. Keep profiles current; reply to reviews. No fake reviews or invented claims. Templates for quotes with [brackets] for gaps; consistent follow-up; analyse feedback with personal details removed.

**Module 4: Service and operations.** Three levels of customer service AI; start with AI helping staff. Knowledge base and must-not rules; say it's AI; easy handover. You're accountable for your chatbot. SOPs and summaries; finance reviewed by people; verify bank-detail changes; people decide about people.

**Module 5: People.** Small pilots with a decision date; willing people plus a sceptic; a champion; practical training; honest communication. A one-page policy with green/amber/red examples.

**Module 6: Risk, law and trust.** Shared data protection principles worldwide; check provider terms; minimise and protect sensitive data; act fast on incidents. Confidentiality beyond personal data. Accuracy checks, fairness, IP, reputation. A risk register with owners.

#### 2. Ten questions to test yourself

1. What makes a good first AI opportunity?
2. What are the two questions in the risk lens?
3. Name four questions to ask about any AI tool.
4. Which cost is most often forgotten?
5. How do you calculate payback period?
6. Why are fake reviews a problem even if AI wrote them?
7. Name the three levels of AI in customer service.
8. What should a pilot plan include?
9. What are the eight sections of a simple AI policy?
10. Name four principles of data protection law.

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think about principles: start small, check what matters, protect data, be honest with customers, keep people responsible.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Review your action plan** after your first pilot and update it.
- **Follow your regulator and industry body** for rule changes affecting AI in your sector.
- **Next steps at ReactJav:** [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) for compliance in depth, [Data Analysis with AI](/courses/data-analysis-with-ai) to measure results, and [AI for Productivity and Workflow Automation](/courses/ai-for-productivity-and-workflow-automation) to automate tasks.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: capabilities and opportunities; tools and ROI; marketing and sales; service and operations; people and policy; risk, law and trust.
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
