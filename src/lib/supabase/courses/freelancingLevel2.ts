import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Freelancing Level 2: Growing Your Freelance Business. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const FREELANCING_LEVEL2_COURSE: Course = {
  id: 'crs_freelancing_level2_72',
  instructor_id: 'usr_instructor_001',
  title: 'Freelancing Level 2: Growing Your Freelance Business',
  slug: 'freelancing-level-2',
  description: 'Turn freelance gigs into a real business. Review your first year with numbers: income by client, effective hourly rate and client concentration; choose a clear position; and price for growth with value pricing, packages, retainers and rate rises. Build a pipeline of direct clients, run discovery calls and write proposals with options; onboard clients, manage scope and change requests, and deliver with careful AI workflows. Strengthen contracts, protect your intellectual property, get paid across borders and manage cash flow and tax records. Create productised services and recurring income, subcontract safely, build a marketing system, and protect yourself from platform risk, burnout and higher-level scams. Ends with a 12-month growth plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Intermediate',
  outcome_hook: 'Grow from one-off gigs to a steady freelance business with better clients, higher prices and recurring income.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Business Review & Positioning',
    'Value Pricing, Packages & Retainers',
    'Pipeline, Discovery Calls & Proposals',
    'Onboarding, Scope & Change Requests',
    'Contracts, IP & Getting Paid',
    'Cash Flow, Records & Tax Set-Asides',
    'Productised Services & Subcontracting',
    'Marketing System & Resilience',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/freelancing-level-2.svg',
  is_published: true,
  created_at: '2027-01-10T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_freelancing_level2_72',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_f2_00',
      course_id: 'crs_freelancing_level2_72',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_f2_00_00',
          section_id: 'sec_f2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, Amara’s first year, what you need, quizzes and the final test.',
          implementation_tip: 'Start a business file; each lesson adds a page.',
          content: `### Welcome to Freelancing Level 2

In [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills) you learned how to package your skills, build a portfolio, find your first clients, price simple jobs, use basic contracts and avoid scams. If you've done some paid work since then, you've probably noticed something: **getting a gig is not the same as having a business.** Some months are busy, others are empty. One big client pays most of the bills. You spend evenings on proposals that go nowhere, and your hourly rate hasn't moved.

**Level 2** is about fixing that. You'll learn to run your freelancing like a small business: with numbers you track, prices that grow, a steady flow of good clients, professional delivery, solid contracts and some income that doesn't depend on selling your next hour. It needs **no coding**.

![From Level 1 to Level 2: taking whatever gig comes along becomes choosing a clear position; charging by the hour becomes value pricing, packages and retainers; waiting for platform invitations becomes a pipeline of direct clients; and relying on one big client becomes a spread of income with recurring work.](/lesson-images/freelancing-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- **Review your freelance year** with numbers: income by client, your **effective hourly rate**, unpaid time and **client concentration**.
- Choose a clear **position**: who you serve, the problem you solve and why clients should pick you.
- **Price for growth** with value pricing, three-option proposals, **retainers** and well-handled **rate rises**.
- Build a **pipeline** of direct clients, run **discovery calls** and write **proposals** that win.
- **Onboard** clients smoothly, manage **scope** and **change requests**, and deliver quality work with careful **AI workflows**.
- Strengthen **contracts**, protect your **intellectual property** and handle **disputes**.
- Get paid across borders, manage **cash flow**, keep **records** and set money aside for **tax**.
- Create **productised services** and **recurring income**, and **subcontract** work safely.
- Build a simple **marketing system**, and protect yourself from **platform risk**, **burnout** and higher-level **scams**.
- Turn it all into a **12-month growth plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Freelancing and Earning with AI Skills, or some paid freelance work |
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

**What you should know first.** You should know how freelance platforms and direct clients work, how to build a basic portfolio and profile, how to write a simple proposal, the difference between hourly and fixed prices, what a basic contract covers, and how to spot common freelance scams. If any of that is new, take Level 1 first.

**A running example.** Throughout the course you'll follow **Amara**, a freelancer in Abuja who sets up AI chatbots, writes content and builds simple automations for small businesses. She has just finished her first full year:

| | Amara's first year |
|---|---|
| **Income** | $14,400 from 9 clients |
| **Biggest client** | *BrightPath*, a UK marketing agency: $6,300 (43.75% of her income) |
| **Hours worked** | About 1,200, of which 860 were paid (billable) and 340 were not: proposals, admin, learning and unpaid fixes |
| **Typical rate** | $15 an hour for most small jobs |
| **Best project** | A booking and FAQ chatbot for *Kora Clinic*, which saved the reception team hours every week |
| **Biggest worry** | If BrightPath stops sending work, she loses almost half her income |

Amara's goal for year two: **earn $24,000** while working **fewer total hours**, with no single client paying more than about **30%** of her income. You'll help her get there. (Amara, BrightPath and Kora Clinic are made up, but the numbers are typical of a freelancer's first year.)

**About money in this course.** Amounts are in US dollars, because many freelancers earn in dollars from clients abroad, with naira (₦) used for Amara's living costs. Prices, fees and tax rules vary by country and change often; the lessons show you how to work things out and where to check, rather than quoting rates that may be out of date.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. From gigs to a business** | Reviewing your year and choosing a position; pricing for growth | About 2 hours |
| **2. Winning better clients** | Direct clients and a pipeline; discovery calls and proposals | About 2 hours |
| **3. Delivering like a pro** | Onboarding, scope and change requests; quality, AI workflows and reviews | About 2 hours |
| **4. Money and legal** | Contracts, IP and disputes; getting paid, cash flow and tax records | About 2 hours 30 minutes |
| **5. Scaling beyond your hours** | Productised services and recurring income; subcontracting and a small team | About 2 hours |
| **6. Sustainable and resilient** | A marketing system; diversification, burnout, scams and AI change | About 2 hours |
| **7. Capstone and final test** | A 12-month growth plan, then revision | About 3 hours |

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

- A computer or phone with a web browser.
- A **spreadsheet** (Google Sheets or Excel) for your numbers. A free one is fine.
- Your own freelance records if you have them: invoices, payment history and a rough idea of your hours. If you're just starting, use Amara's numbers.
- A notebook or document for your **business file**: each lesson adds a page to it, and the capstone brings them together into your growth plan.

> **Free route:** Everything in this course can be done with free tools: a free spreadsheet, a free CRM or board, free document templates and the free help pages of the tools mentioned. Nothing needs to be bought.

**A note on advice.** This course teaches general business skills. It isn't legal, tax or financial advice for your situation. For contracts with a lot of money at stake, tax registration or company set-up, speak to a qualified professional in your country.

#### 6. Related ReactJav courses

- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): Level 1, if you need a refresher.
- [Virtual Assistant and Remote Work Skills](/courses/virtual-assistant-and-remote-work-skills): a popular freelance service with its own skills.
- [No-Code AI Automation](/courses/no-code-ai-automation): automations you can sell as services or use to save your own time.
- [Business Communication and Presentations with AI](/courses/business-communication-and-presentations): emails, proposals and calls that win work.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about running freelancing as a business: numbers, positioning, pricing, clients, delivery, money and resilience.
- You need Level 1 knowledge or some paid freelance work.
- The running example is Amara: $14,400 from 9 clients in year one, with one client paying 43.75%.
- The course is general guidance, not legal, tax or financial advice for your country.

#### Words to know
- **Billable hours:** hours a client pays you for.
- **Client concentration:** how much of your income comes from your biggest clients.
- **Business file:** the document you build through the course, ending in a growth plan.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_f2_00_01',
          section_id: 'sec_f2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_pre_1',
              lesson_id: 'les_f2_00_01',
              question: 'Amara earned $14,400 and worked 1,200 hours in total. What was her effective hourly rate?',
              options: [
                '$16.74 an hour',
                '$24.00 an hour',
                '$15.00 an hour',
                '$12.00 an hour',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_f2_pre_2',
              lesson_id: 'les_f2_00_01',
              question: 'What is value pricing?',
              options: [
                'Setting a price based on the value the work creates for the client',
                'Charging only for the hours you actually work, recorded with a timer and sent weekly',
                'Charging the lowest price on the platform so that you win more of the jobs you apply for',
                'Copying the price of the top freelancer you can find',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_f2_pre_3',
              lesson_id: 'les_f2_00_01',
              question: 'What is a sales pipeline?',
              options: [
                'The order in which you complete client work',
                'A list of possible clients and where each one is in the process of buying',
                'A list of invoices that are overdue, sorted by how late each payment is',
                'A tool that writes and sends your proposals automatically to every new job post',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_f2_pre_4',
              lesson_id: 'les_f2_00_01',
              question: 'What is scope creep?',
              options: [
                'Choosing a narrower niche for your business',
                'Extra work being added to a project bit by bit without changing the price or deadline',
                'Making the project smaller so that it can be finished earlier than planned',
                'A client paying later than the date agreed in the contract, again and again, on every project',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_f2_pre_5',
              lesson_id: 'les_f2_00_01',
              question: 'Why do many freelancers ask for a deposit before starting work?',
              options: [
                'It replaces the need for a written contract',
                'It is required by law in every country for every freelance contract, however small the job',
                'It reduces the risk of doing work that is never paid for and shows the client is committed',
                'It means the client is no longer allowed to ask for any changes once the work has started',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_f2_pre_6',
              lesson_id: 'les_f2_00_01',
              question: 'What is a productised service?',
              options: [
                'Any project, of any size, that uses AI tools somewhere in the work',
                'A physical product that you design, make and sell through your own online shop',
                'A fixed service with a set scope, price and timeline that you sell repeatedly',
                'A service that a client designs from scratch each time',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_f2_pre_7',
              lesson_id: 'les_f2_00_01',
              question: 'A freelancer’s biggest client pays 70% of their income. What is the main risk?',
              options: [
                'They will not be allowed to raise their prices',
                'They will have to pay a higher rate of tax because most money comes from one client',
                'Their profile will rank lower on platforms because they have too few clients',
                'Losing that one client would remove most of their income at once',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_f2_pre_8',
              lesson_id: 'les_f2_00_01',
              question: 'According to the World Health Organization, burn-out is linked to what?',
              options: [
                'Chronic workplace stress that has not been successfully managed',
                'Using AI tools for too many hours a day without taking regular screen breaks',
                'Not having a university degree',
                'Working with clients in other time zones and replying to messages late at night',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_01',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 1: From gigs to a business',
      position: 2,
      lessons: [
        {
          id: 'les_f2_01_01',
          section_id: 'sec_f2_01',
          title: '1.1 Reviewing your year and choosing a position',
          type: 'article',
          summary: 'Effective and billable rates, income by client, client concentration, value and effort, and a clear position.',
          implementation_tip: 'Your effective rate counts every hour, paid or not.',
          content: `### Reviewing your year and choosing a position

Amara felt busy all year. She answered messages late at night, took almost every job she was offered and never had a quiet week. So she was surprised when she added up the numbers: **$14,400** for about **1,200 hours** of work.

You can't grow what you don't measure. This lesson shows you how to review a freelance year like a business owner, then use what you find to choose a clear **position**.

#### 1. The four numbers that matter

Start with four numbers. You can work them out from your invoices, payment history and a rough record of your time.

| Number | How to work it out | Amara's year one |
|---|---|---|
| **Income** | Total paid to you in the year | $14,400 |
| **Effective hourly rate** | Income ÷ **all** hours worked, paid or not | $14,400 ÷ 1,200 = **$12.00** |
| **Billable rate** | Income ÷ paid hours only | $14,400 ÷ 860 = **$16.74** |
| **Client concentration** | Biggest client's share of income | $6,300 ÷ $14,400 = **43.75%** |

The gap between the billable rate and the effective rate is the cost of **unpaid time**: proposals that didn't win, admin, chasing invoices, learning and fixing things for free. For Amara that's **340 hours**, more than a quarter of her working time.

**Your effective rate is the honest one.** It's what you actually earn for every hour you give to your business.

#### 2. Income by client

Next, list every client with what they paid you. Sort from biggest to smallest.

![Amara’s income by client in year one: BrightPath $6,300, Kora Clinic $2,100, Ada’s Fabrics $1,500, a US coach $1,200, then five smaller clients from $1,000 down to $400. BrightPath alone is 43.75% of the total.](/lesson-images/freelancing-level-2/income-by-client.svg)

Three things stand out:

- **One client is 43.75% of income.** If BrightPath cuts its budget, Amara loses almost half her money overnight.
- **The top three clients are 68.75%** ($9,900 of $14,400). The other six clients together paid $4,500.
- **Small clients take a lot of time.** Amara's notes show the four smallest clients took about 260 hours between them, for $2,300. That's under $9 an hour.

A common rule of thumb is to keep any one client **below about 25% to 30%** of your income. It's not a law; it's a warning light. Above that, one decision by one client can put your whole business at risk.

#### 3. Which work did you enjoy, and which paid well?

Numbers tell you what happened. Your notes tell you why. For each client or project, write:

1. **What was the work?** (For example: chatbot setup, blog posts, automation.)
2. **How long did it take**, including unpaid time?
3. **How happy was the client**, and would they hire you again or refer you?
4. **Did you enjoy it**, and did it use your best skills?

Amara noticed a pattern. Her **chatbot projects** for service businesses (the clinic, the coach) paid the most per hour and led to referrals. Her **blog writing** for small shops paid least and was the easiest for clients to replace with AI writing tools. Her automation work for BrightPath was steady but repetitive.

![A client value and effort matrix: high value and low effort is “grow” (BrightPath retainer work); high value and high effort is “reprice or redesign” (Kora Clinic custom builds); low value and low effort is “keep if it fits”; low value and high effort is “raise the price or let go” (the smallest blog clients).](/lesson-images/freelancing-level-2/client-value-effort.svg)

#### 4. Choosing a position

A **position** is a short, clear answer to three questions:

1. **Who do you serve?** A type of client, not "anyone with money".
2. **What problem do you solve?** In their words, not in tool names.
3. **Why you?** Proof: results, experience or a specialism.

Most first-year freelancers are **generalists**: "I do AI content, chatbots, automation, design, whatever you need." That feels safe, but it makes you hard to remember, hard to refer and easy to compare on price alone.

A **specialist** position is easier to sell and easier to price higher, because the client sees someone who understands their exact problem. You don't have to turn other work away; you just lead with one clear message.

Amara wrote three draft positions and tested them on two past clients:

| Draft | Feedback |
|---|---|
| "I help businesses with AI." | Too vague: "So does everyone." |
| "I build AI chatbots." | Clear, but about the tool, not the result. |
| **"I help clinics and service businesses answer customer questions and take bookings 24/7 with AI chatbots, so their staff spend less time on the phone."** | "That's exactly what you did for us." |

She chose the third. It names **who** (clinics and service businesses), the **problem** (too much time answering the same questions and booking), and the **result** (staff time saved). Her proof is the Kora Clinic project.

**A position is not a prison.** You can review it each year. Amara still does automation work for BrightPath; she just doesn't lead with it.

#### 5. Your business review page

Put it together on one page:

| Section | Amara's answers |
|---|---|
| **The four numbers** | $14,400; $12.00 effective; $16.74 billable; 43.75% from one client |
| **Best work** | Chatbots for service businesses: highest rate, happiest clients, referrals |
| **Work to reduce** | Low-priced blog writing for small shops |
| **Biggest risk** | Over-reliance on BrightPath |
| **Position** | AI chatbots that answer questions and take bookings for clinics and service businesses |
| **Year-two goals** | $24,000 income; fewer total hours; no client above about 30% |

#### 6. Try it yourself

1. Work out your four numbers for the last 12 months, or for Amara if you're new.
2. Make an income-by-client chart and mark any client above 30%.
3. Place your clients or types of work on the value and effort matrix.
4. Write three draft positions, then choose one and say why.

#### 7. Learn more

- [GOV.UK: Working for yourself](https://www.gov.uk/working-for-yourself): running a one-person business
- [GOV.UK: Write a business plan](https://www.gov.uk/write-business-plan): free templates
- [U.S. SBA: Write your business plan](https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan)
- [Freelancers Union: Resources](https://www.freelancersunion.org/resources/): guides for independent workers`,
          lecture_notes: `#### Key points
- Track four numbers: income, effective hourly rate (income ÷ all hours), billable rate (income ÷ paid hours) and client concentration.
- Amara: $14,400 ÷ 1,200 hours = $12.00 effective; $14,400 ÷ 860 = $16.74 billable; BrightPath = 43.75%.
- Keeping any one client below about 25% to 30% of income is a common rule of thumb.
- Review which work pays best per hour, which clients are happiest, and which work you enjoy.
- A position answers who you serve, what problem you solve and why you; lead with results, not tools.

#### Words to know
- **Effective hourly rate:** income divided by every hour spent on the business.
- **Unbilled time:** hours you work but can't charge for.
- **Position:** the clear message about who you serve and the result you deliver.
- **Specialist:** a freelancer who leads with one type of client or problem.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_f2_01_02',
          section_id: 'sec_f2_01',
          title: '1.2 Pricing for growth',
          type: 'article',
          summary: 'A target rate, hourly, fixed and value pricing, three options, retainers and raising your prices.',
          implementation_tip: 'Price on value when you can measure the client’s benefit.',
          content: `### Pricing for growth

Amara's biggest lever for earning more isn't working more hours; she's already tired. It's **pricing**. This lesson covers how to set a target rate, move beyond pure hourly pricing, offer options, set up retainers and raise your prices without losing your best clients.

#### 1. Work out the rate you need

Start from your goal and work backwards. Amara wants to earn **$24,000** in year two. She looks at her time:

- She plans to work about **1,150 hours** in total, about 23 hours a week over 50 weeks, which is fewer than last year's 1,200.
- Last year **340 hours** went on unpaid work. With better systems (templates, a pipeline, fewer tiny clients) she aims to cut that to about **150 hours**, leaving about **1,000 billable hours**.

**Target billable rate = income goal ÷ billable hours = $24,000 ÷ 1,000 = $24 an hour.**

That's a big jump from $15. But she doesn't have to charge every client $24 an hour. She has to earn **an average of $24 for every billable hour**, and some pricing methods make that much easier than others.

Don't forget **costs and tax**. Amara spends about $1,800 a year on software, internet data and power. If she sets aside, say, 10% for tax (the right figure depends on her country and situation), her take-home from $24,000 would be about $24,000 − $1,800 − $2,400 = **$19,800**. Do this sum for yourself so your target is honest.

#### 2. Hourly, fixed and value pricing

![Three ways to price: hourly pricing pays for time; fixed pricing pays for a defined result; value pricing pays a share of the value the result creates for the client. Moving up the ladder links your income to results, not hours.](/lesson-images/freelancing-level-2/pricing-ladder.svg)

| Method | How it works | Good for | Watch out for |
|---|---|---|---|
| **Hourly** | Client pays for time spent | Unclear or ongoing work; support | You're punished for getting faster; clients watch the clock |
| **Fixed price** | A set price for a clearly defined result | Projects you've done before | You need a tight scope, or extra work eats your profit |
| **Value pricing** | Price based on the value the result creates for the client | Work with a clear money or time benefit | Needs a good discovery conversation and confidence |

As you get faster (and AI tools make many freelancers much faster), **hourly pricing pays you less for the same result.** Fixed and value pricing let you keep the benefit of your speed.

#### 3. Value pricing in practice

Kora Clinic's reception team answered the same questions about opening times, prices and bookings all day. Amara asked about this in her first call and learned that the chatbot would save about **10 hours of staff time a week**, worth about **$8 an hour** to the clinic.

| | |
|---|---|
| Time saved per week | 10 hours × $8 = **$80** |
| Saved in a year | $80 × 52 = **$4,160** |
| Amara's price (custom project) | $1,200 |
| Time for the clinic to earn back the cost | $1,200 ÷ $80 = **15 weeks** |

Priced like this, $1,200 is an easy decision: the clinic gets its money back in under four months, then keeps saving. If Amara had quoted by the hour at $15, the project (about 50 hours) would have been **$750**, and she'd have left $450 on the table.

**Value pricing is not guessing high.** It comes from asking the client questions and writing down their numbers: hours saved, sales gained, mistakes avoided. If you can't find a value, price on effort instead.

#### 4. Offer three options

When you send a proposal, offer **three options** instead of one price. Clients stop asking "yes or no?" and start asking "which one?"

![Three proposal options for a clinic chatbot: Starter at $800 (FAQ bot, one channel, 1 round of changes); Standard at $1,200 (FAQ and booking, two channels, 2 rounds, 30 days of support), marked as most popular; Premium at $1,800 (Standard plus staff training, monthly report and 90 days of support).](/lesson-images/freelancing-level-2/three-options.svg)

Tips for three options:

- Make the **middle option** the one you'd recommend; most clients choose it.
- Change the **scope**, not just the price. Each option should be clearly different.
- Never discount by removing quality. Remove features, channels or support instead.

#### 5. Retainers: income you can count on

A **retainer** is an agreement where a client pays a fixed amount every month for a set amount of work or availability. For a freelancer, it turns a busy-then-empty year into a steadier one.

BrightPath was sending Amara small automation jobs every week, each one invoiced separately. She proposed a retainer:

| Term | Amara's offer |
|---|---|
| **Monthly fee** | $600, paid at the start of each month |
| **What's included** | Up to 25 hours of automation and chatbot work |
| **Response time** | Replies within one working day |
| **Extra hours** | $28 an hour, agreed in writing first |
| **Unused hours** | Don't roll over to the next month |
| **Notice** | Either side can end it with 30 days' notice |

$600 for 25 hours is $24 an hour, her target. BrightPath gets priority and a predictable bill; Amara gets $7,200 a year she can plan around. And if she works efficiently and needs fewer than 25 hours, her effective rate goes up.

#### 6. Raising your prices

Most freelancers wait too long to raise prices. Signs it's time: you're fully booked, clients agree to your price straight away, your skills or results have improved, or your costs have gone up.

Amara raised her rate for existing small clients from **$15 to $20 an hour**, a **33% increase**. She did it carefully:

1. **New clients first.** All new quotes used the new prices from 1 January.
2. **Existing clients: 30 days' notice in writing**, with a short reason and a thank-you.
3. **Offer a choice** where it helps: a smaller package at the old price for clients on a tight budget.
4. **Accept some will leave.** If one or two of her lowest-paying clients leave, she frees up time for better work.

![A short, professional email telling an existing client about a rate change from $15 to $20 an hour from 1 March, with 30 days’ notice, a thank-you and an offer to talk.](/lesson-images/freelancing-level-2/rate-rise-email.svg)

**Negotiation tip:** before any price conversation, know your **walk-away point**: the lowest price you'll accept, and what you'll do if the client says no. Negotiation experts call your best alternative your **BATNA** (best alternative to a negotiated agreement). With a full pipeline, your BATNA is strong, and you can hold your price calmly.

#### 7. Try it yourself

1. Work out your target billable rate from an income goal and realistic billable hours.
2. Find one past project where value pricing would have worked. Write down the client's value in numbers.
3. Design three options for your most common type of project.
4. Draft a retainer offer for your best ongoing client and a rate-rise email for a small client.

#### 8. Learn more

- [Investopedia: Break-even analysis](https://www.investopedia.com/terms/b/breakevenanalysis.asp): covering your costs
- [Investopedia: Profit margin](https://www.investopedia.com/terms/p/profitmargin.asp)
- [Investopedia: Retainer fee](https://www.investopedia.com/terms/r/retainer-fee.asp)
- [Harvard Program on Negotiation: BATNA](https://www.pon.harvard.edu/tag/batna/): your best alternative
- [Harvard Business Review: Negotiation](https://hbr.org/topic/subject/negotiations)`,
          lecture_notes: `#### Key points
- Target billable rate = income goal ÷ realistic billable hours (Amara: $24,000 ÷ 1,000 = $24).
- Remember costs and a tax set-aside when you set an income goal.
- Hourly pricing pays less as you get faster; fixed and value pricing let you keep the benefit.
- Value pricing uses the client’s numbers: the clinic saved $4,160 a year, so $1,200 paid back in 15 weeks.
- Offer three options that differ in scope; a retainer turns repeat work into steady monthly income.
- Raise prices for new clients first, give existing clients notice (Amara: 30 days, $15 to $20, +33%).

#### Words to know
- **Value pricing:** pricing based on the value the result creates for the client.
- **Retainer:** a monthly fee for a set amount of work or availability.
- **Payback period:** how long the client takes to earn back what they paid.
- **BATNA:** your best alternative if a negotiation fails.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_f2_01_03',
          section_id: 'sec_f2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of business reviews, positioning and pricing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_01',
              lesson_id: 'les_f2_01_03',
              question: 'Amara earned $14,400 for 860 paid hours and 340 unpaid hours. What was her billable rate?',
              options: [
                '$16.74 an hour',
                '$12.00 an hour',
                '$24.00 an hour',
                '$14.40 an hour',
              ],
              position: 1,
            },
            {
              id: 'q_f2_02',
              lesson_id: 'les_f2_01_03',
              question: 'Why is the effective hourly rate more honest than the billable rate?',
              options: [
                'It counts every hour spent on the business, including unpaid time',
                'It leaves out time spent on admin, proposals and learning, so it shows only real work',
                'It is calculated before costs and tax',
                'It only counts your best clients, so it shows what you could earn if you were busy',
              ],
              position: 2,
            },
            {
              id: 'q_f2_03',
              lesson_id: 'les_f2_01_03',
              question: 'BrightPath paid $6,300 of Amara’s $14,400. What does this tell her?',
              options: [
                'She should stop working with BrightPath immediately to remove the risk completely',
                'Her effective hourly rate is too high',
                'One client is 43.75% of her income, a high concentration risk',
                'BrightPath is underpaying her for the work and she should double the agency’s rate',
              ],
              position: 3,
            },
            {
              id: 'q_f2_04',
              lesson_id: 'les_f2_01_03',
              question: 'Which is the strongest position statement?',
              options: [
                'I build AI chatbots using the latest models',
                'I help businesses of every size and type with AI, automation, design, writing and anything else digital you need',
                'I am an expert in many AI tools and platforms, with certificates in the newest models and the latest techniques',
                'I help clinics answer questions and take bookings 24/7 with AI chatbots, so staff spend less time on the phone',
              ],
              position: 4,
            },
            {
              id: 'q_f2_05',
              lesson_id: 'les_f2_01_03',
              question: 'A chatbot saves a clinic 10 staff hours a week at $8 an hour. Roughly what is it worth to them in a year?',
              options: [
                'About $800',
                'About $8,000',
                'About $4,160',
                'About $1,200',
              ],
              position: 5,
            },
            {
              id: 'q_f2_06',
              lesson_id: 'les_f2_01_03',
              question: 'Amara wants $24,000 from about 1,000 billable hours. What average rate does she need?',
              options: [
                '$20 an hour',
                '$24 an hour',
                '$30 an hour',
                '$16 an hour',
              ],
              position: 6,
            },
            {
              id: 'q_f2_07',
              lesson_id: 'les_f2_01_03',
              question: 'What is the best way to set up three proposal options?',
              options: [
                'Add three options only when a client asks for a discount',
                'Make the cheapest option the one you recommend, so the client feels you are not being greedy',
                'Offer exactly the same work at three different prices and let the client choose which to pay',
                'Change the scope of each option and make the middle one your recommendation',
              ],
              position: 7,
            },
            {
              id: 'q_f2_08',
              lesson_id: 'les_f2_01_03',
              question: 'What is a sensible way to raise prices for existing clients?',
              options: [
                'Raise prices only after a client complains about quality, so the change looks like a fair trade',
                'Give written notice, such as 30 days, explain briefly and thank them',
                'Change the price on the next invoice without warning, because clients rarely check invoices',
                'Ask every client to agree to a new contract the same day',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_02',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 2: Winning better clients',
      position: 3,
      lessons: [
        {
          id: 'les_f2_02_01',
          section_id: 'sec_f2_02',
          title: '2.1 Direct clients and a sales pipeline',
          type: 'article',
          summary: 'Sources of direct clients, thoughtful outreach, pipeline stages, conversion rates, a weekly sales habit and referrals.',
          implementation_tip: 'Give every open opportunity a next step and a date.',
          content: `### Direct clients and a sales pipeline

In year one, almost all of Amara's work came from two places: a freelance platform and BrightPath, who found her there. Platforms are a great place to start, but relying on them has costs: platform fees, price competition, and the risk that a change in the rules or the search ranking cuts off your work.

This lesson is about finding **direct clients** and tracking every opportunity in a **pipeline**, so you always know where your next work is coming from.

#### 1. Where good direct clients come from

| Source | How it works | Why it's good |
|---|---|---|
| **Referrals** | Happy clients recommend you | Warm trust; often the best-paying work |
| **Past clients** | You check in and offer the next step | They already know your work |
| **Partners** | Agencies, web designers or consultants who need your skill | A steady flow of work, like BrightPath |
| **Your content** | Case studies, posts and short videos about your niche | Clients find you already convinced |
| **Communities and events** | Business groups, associations, meet-ups | Meet many clients from one niche at once |
| **Thoughtful outreach** | Short, personal messages to businesses you could help | You choose who to work with |

Amara's position (chatbots for clinics and service businesses) tells her **where to look**: health and clinic associations, groups for salon and gym owners, web designers who build sites for clinics, and the clients she already has.

#### 2. Thoughtful outreach, not spam

Outreach means contacting a business that hasn't asked to hear from you. Done badly, it's spam. Done well, it's useful:

- **Research first.** Look at their website and reviews. Find one specific problem you could solve.
- **Keep it short.** Three or four sentences: who you are, what you noticed, one idea, and a small next step.
- **Make it about them**, not your tools.
- **Respect the rules.** Marketing messages are covered by privacy and marketing laws in many countries. Contact business addresses for a genuine business reason, say who you are, and stop if they ask you to.

![A short, personal outreach message to a clinic manager: Amara notices that the clinic’s reviews mention phones always being busy, mentions a similar clinic she helped, and offers a 15-minute call rather than a hard sell. The manager replies to book a call.](/lesson-images/freelancing-level-2/outreach-message.svg)

#### 3. The sales pipeline

A **pipeline** is a list of every possible client and the **stage** they're at. Without one, opportunities slip through the cracks: you forget to follow up, or you only start looking for work when a project ends.

Typical stages:

1. **Lead**: someone who might need your service.
2. **Contacted**: you've reached out or they've enquired.
3. **Call booked**: a discovery call is scheduled.
4. **Proposal sent**: they have your options and prices.
5. **Won** or **Lost**: record the reason either way.

![Amara’s pipeline in a spreadsheet: six opportunities with their stage, value and next step. The clinic with a proposal sent and the gym with a call booked are highlighted because they need action this week.](/lesson-images/freelancing-level-2/pipeline-board.svg)

You can use a spreadsheet, a simple board (a column for each stage) or a free CRM (customer relationship management tool). What matters is that **every open opportunity has a next step and a date.**

#### 4. Your conversion rates

Once you've tracked a few months, work out how many leads turn into clients. Amara's last quarter:

![Amara’s sales funnel for one quarter: 40 leads became 12 discovery calls, 8 proposals and 4 new clients, an overall conversion of 10%.](/lesson-images/freelancing-level-2/sales-funnel.svg)

| Step | Conversion |
|---|---|
| Lead to call | 12 ÷ 40 = **30%** |
| Call to proposal | 8 ÷ 12 = **67%** |
| Proposal to client | 4 ÷ 8 = **50%** |
| **Overall** | 4 ÷ 40 = **10%** |

This tells Amara how much effort she needs. If she wants **6 new clients** next quarter at the same rates, she needs about **60 leads** (6 ÷ 10%). Or she can improve a step: if better discovery calls lift "call to proposal" or better proposals lift "proposal to client", she needs fewer leads for the same result.

#### 5. A weekly sales habit

Many freelancers only look for work when they run out, which creates the busy-then-empty cycle. Instead, block a little time **every week**, even when you're busy:

- **Monday, 30 minutes:** update the pipeline; send follow-ups that are due.
- **Wednesday, 30 minutes:** two or three thoughtful outreach messages or partner check-ins.
- **Friday, 15 minutes:** ask one happy client for a referral or a review; note any lessons.

That's about **75 minutes a week**. Small and steady beats panicked and occasional.

#### 6. Asking for referrals

Referrals are often a freelancer's best source of work, but most clients won't refer you unless you ask. The best time is right after a success.

- Ask specifically: *"Do you know another clinic owner who struggles with phone bookings?"* works better than *"Know anyone who needs help?"*
- Make it easy: give them a two-line description they can forward.
- Thank them, whatever happens, and let them know if it led to work.
- Some freelancers offer a **referral thank-you**, such as a discount on the client's next project. If you do, keep it simple and honest.

#### 7. Try it yourself

1. List your top three sources of direct clients for your position.
2. Write one outreach message using the research-first approach.
3. Set up a pipeline with at least five opportunities, each with a next step and a date.
4. Work out how many leads you'd need for your next quarter's goal.

#### 8. Learn more

- [HubSpot: Free CRM](https://www.hubspot.com/products/crm): a free tool for tracking a pipeline
- [Trello: Guide](https://trello.com/guide): boards with a column for each stage
- [LinkedIn Help: Services page](https://www.linkedin.com/help/linkedin/answer/a541843): show your services on LinkedIn
- [LinkedIn Help: Profile tips](https://www.linkedin.com/help/linkedin/answer/a528176)`,
          lecture_notes: `#### Key points
- Direct clients come from referrals, past clients, partners, content, communities and thoughtful outreach.
- Good outreach is researched, short, about the client and respectful of privacy and marketing rules.
- A pipeline tracks every opportunity by stage; every open one needs a next step and a date.
- Amara’s funnel: 40 leads → 12 calls → 8 proposals → 4 clients = 10% overall; 6 clients need about 60 leads.
- A small weekly sales habit (about 75 minutes) prevents the busy-then-empty cycle.

#### Words to know
- **Direct client:** a client who hires you without a platform in between.
- **Lead:** someone who might need your service.
- **Pipeline:** the list of opportunities and their stages.
- **Conversion rate:** the share of people who move from one stage to the next.
- **CRM:** a tool for tracking contacts and sales opportunities.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_02_02',
          section_id: 'sec_f2_02',
          title: '2.2 Discovery calls and winning proposals',
          type: 'article',
          summary: 'Discovery questions, budget conversations, red flags, proposal structure, AI help, follow-ups and price objections.',
          implementation_tip: 'Listen more than you talk on discovery calls.',
          content: `### Discovery calls and winning proposals

Amara used to send a price as soon as someone asked. Half the time she guessed wrong: too high and the client disappeared, too low and she resented the work. Now she has a short **discovery call** first, then sends a **proposal** built on what she learned.

#### 1. The discovery call

A discovery call is a short conversation (often 20 to 30 minutes) to understand the client's problem **before** you suggest a solution or a price. You're finding out:

- **The problem** and why it matters now.
- **The value** of solving it, in their numbers.
- **What success looks like** for them.
- **Who decides** and how.
- **Budget and timing.**
- **Whether you're a good fit**, because not every client is right for you.

![The shape of a discovery call: build rapport, understand the problem, measure its value, define success, check budget and decision, then agree the next step.](/lesson-images/freelancing-level-2/discovery-flow.svg)

#### 2. Good discovery questions

| Goal | Questions |
|---|---|
| **The problem** | What made you look for help now? What happens today when a patient calls? |
| **The value** | How many calls a day are simple questions? How long does each take? What does a missed booking cost you? |
| **Success** | If this worked perfectly, what would be different in three months? |
| **Decision** | Who else is involved in choosing? How have you made decisions like this before? |
| **Budget and timing** | Have you set a budget for this? When do you need it working? |
| **Fit** | Who will be my contact? How quickly can your team review drafts? |

**Listen more than you talk.** A good rule is that the client should talk for most of the call. Take notes in their words; you'll reuse them in the proposal.

**Talking about budget.** Many freelancers avoid it, then write a proposal that doesn't fit. A calm way to ask: *"Projects like this usually range from about $800 to $1,800, depending on scope. Where would you like to be in that range?"* That gives a realistic range and lets the client answer without embarrassment.

#### 3. Red flags to listen for

Not every client is a good client. Watch for:

- "It should only take you an hour or two" for something complex.
- Asking for a large amount of **free work** as a "test".
- Refusing any deposit or written agreement.
- Unclear decision-making, or a contact who keeps changing.
- Rudeness or pressure in the very first conversation.

One red flag may be a misunderstanding. Several usually mean the project will be painful. It's fine to say, politely, *"I don't think I'm the right fit for this one."*

#### 4. The structure of a winning proposal

After the call, send a proposal within a day or two while it's fresh. A strong proposal is short, clear and about the client:

1. **Their situation**, in their words: what you heard on the call.
2. **The goal**: what success looks like, with their numbers.
3. **Your approach**: the steps you'll take, in plain language.
4. **Options and prices**: usually three, with the middle one recommended.
5. **Timeline**: key dates and what you need from them.
6. **Why you**: one or two relevant results and a testimonial.
7. **Next step**: how to say yes (sign, pay the deposit, book a start date) and how long the offer is valid.

![A one-page proposal for Bello Clinic: the situation (phones always busy, about 40 simple calls a day), the goal (answer questions and take bookings online, saving about 10 staff hours a week), the approach in four steps, three options from $800 to $1,800, a six-week timeline, a Kora Clinic result, and the next step with a 50% deposit.](/lesson-images/freelancing-level-2/proposal-outline.svg)

#### 5. Using AI to help with proposals, carefully

AI writing tools can save time on proposals. Use them well:

- **Do** use AI to turn your call notes into a first draft, check clarity, or suggest a clearer structure.
- **Do** keep your own voice, real numbers and real results.
- **Don't** paste a client's confidential information into a tool unless you're sure it's allowed (check the tool's settings and your agreement with the client).
- **Don't** send a generic AI proposal. Clients can tell, and it throws away the advantage of your discovery call.
- **Always** check every fact, number and promise before you send.

#### 6. Following up

Many proposals are won on the follow-up. Clients get busy; silence often doesn't mean no.

- **Day 2 or 3:** a short check that it arrived and an offer to answer questions.
- **About a week later:** add something useful, such as a short example or an answer to a likely question.
- **About two weeks later:** a polite close: *"I'll assume the timing isn't right, so I'll close this for now. Do get in touch if things change."*

Record the result in your pipeline. If you lose, ask briefly why; it's one of the best ways to improve.

#### 7. Handling "your price is too high"

Don't panic and don't immediately drop your price. Instead:

1. **Ask what they're comparing with.** A cheaper quote may cover much less.
2. **Remind them of the value**: *"You mentioned this would save about 10 hours a week, so it pays for itself in about 15 weeks."*
3. **Offer a smaller scope**, like the Starter option, rather than the same work for less.
4. **Know your walk-away point.** Some clients aren't right for you, and that's fine.

#### 8. Try it yourself

1. Write ten discovery questions for your position, two for each goal in the table.
2. Draft a one-page proposal for a real or practice client, with three options.
3. Write a three-step follow-up sequence.
4. Write how you'd answer "your price is too high" for your most common project.

#### 9. Learn more

- [Harvard Business Review: Negotiation](https://hbr.org/topic/subject/negotiations)
- [Google Docs: Use a template](https://support.google.com/docs/answer/6000292): make a reusable proposal template
- [Notion: Help centre](https://www.notion.com/help): proposal and client-portal templates
- [HubSpot: Free CRM](https://www.hubspot.com/products/crm): log calls and follow-ups`,
          lecture_notes: `#### Key points
- A discovery call finds the problem, its value, what success looks like, who decides, budget and fit.
- Listen more than you talk; record the client’s own words and numbers.
- Ask about budget with a realistic range; watch for red flags such as big unpaid tests or no deposit.
- A proposal covers situation, goal, approach, options, timeline, why you and next step.
- Use AI for drafts and clarity, but protect confidential details, keep real numbers and check everything.
- Follow up two or three times, then close politely; handle price objections with value and smaller scopes.

#### Words to know
- **Discovery call:** a short call to understand a client’s problem before proposing.
- **Proposal:** a written offer explaining the approach, options, price and next step.
- **Red flag:** a warning sign that a project or client may be a problem.
- **Follow-up:** a planned message after sending a proposal.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_02_03',
          section_id: 'sec_f2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of pipelines, discovery calls and proposals.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_09',
              lesson_id: 'les_f2_02_03',
              question: 'Why are referrals often a freelancer’s best source of work?',
              options: [
                'The new client already trusts you because someone they know recommends you',
                'Referred clients always accept the first price',
                'Platforms pay a bonus to freelancers for every referral that becomes a paying client',
                'Referrals never need a proposal, a discovery call or a contract, so they take no time at all',
              ],
              position: 1,
            },
            {
              id: 'q_f2_10',
              lesson_id: 'les_f2_02_03',
              question: 'Which is the best example of thoughtful outreach?',
              options: [
                'Asking for a project straight away with your full price list',
                'A message listing every AI tool you can use, with your certificates and full price list attached',
                'A short message mentioning a specific problem you noticed and offering a 15-minute call',
                'The same long message about your services sent to every business in a directory at once',
              ],
              position: 2,
            },
            {
              id: 'q_f2_11',
              lesson_id: 'les_f2_02_03',
              question: 'In a pipeline, what should every open opportunity have?',
              options: [
                'A signed contract',
                'A paid deposit and invoice',
                'A next step and a date',
                'A final price agreed by both sides',
              ],
              position: 3,
            },
            {
              id: 'q_f2_12',
              lesson_id: 'les_f2_02_03',
              question: 'Amara turned 40 leads into 4 clients. How many leads does she need for 6 clients at the same rate?',
              options: [
                'About 100',
                'About 60',
                'About 44',
                'About 24',
              ],
              position: 4,
            },
            {
              id: 'q_f2_13',
              lesson_id: 'les_f2_02_03',
              question: 'What is the main purpose of a discovery call?',
              options: [
                'To start the work before a contract is signed',
                'To understand the client’s problem and its value before suggesting a solution or price',
                'To agree the lowest possible price quickly so the client does not go to a competitor',
                'To present your full portfolio and every past project for thirty minutes without stopping',
              ],
              position: 5,
            },
            {
              id: 'q_f2_14',
              lesson_id: 'les_f2_02_03',
              question: 'Which is a red flag in a first conversation?',
              options: [
                'The client asks who will be their contact',
                'The client asks how long the project will take and when you could start on the work',
                'The client wants to see a past result that is similar to what they need from you',
                'The client wants a large piece of free work as a test and refuses a deposit',
              ],
              position: 6,
            },
            {
              id: 'q_f2_15',
              lesson_id: 'les_f2_02_03',
              question: 'What should come first in a strong proposal?',
              options: [
                'Your payment terms',
                'A list of your qualifications and awards',
                'Your price list for every service you offer',
                'The client’s situation in their own words',
              ],
              position: 7,
            },
            {
              id: 'q_f2_16',
              lesson_id: 'les_f2_02_03',
              question: 'A client says your price is too high. What is a good first response?',
              options: [
                'Ask what they are comparing with and remind them of the value',
                'Offer the same work with no changes for less',
                'Immediately cut the price in half so you do not lose the client to a cheaper freelancer',
                'End the conversation straight away, because clients who question prices are always trouble',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_03',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 3: Delivering like a pro',
      position: 4,
      lessons: [
        {
          id: 'les_f2_03_01',
          section_id: 'sec_f2_03',
          title: '3.1 Onboarding, scope and change requests',
          type: 'article',
          summary: 'Welcome packs, kick-off calls, clear scopes, milestones, change notes and weekly updates.',
          implementation_tip: 'Write a “not included” list for every project.',
          content: `### Onboarding, scope and change requests

Amara's worst project last year started well and ended badly. The client kept adding "small" requests: another language, another booking type, a new page. Each one seemed reasonable, so she said yes. The project took three times as long as planned, for the same price, and the client still wasn't happy because the launch date slipped.

That's **scope creep**. This lesson shows how a clear **onboarding** process, a written **scope** and a simple **change request** habit stop it, while keeping clients happy.

#### 1. What good onboarding does

**Onboarding** is everything that happens between "yes" and starting the work. Done well, it:

- Shows the client they've chosen a professional.
- Gets you everything you need, so you don't waste days waiting.
- Sets expectations about communication, timing and changes **before** any problems.

![Amara’s onboarding steps: contract signed, deposit paid, welcome pack sent, kick-off call, access and materials received, then work starts.](/lesson-images/freelancing-level-2/onboarding-flow.svg)

#### 2. The welcome pack

A one- or two-page **welcome pack** answers questions before clients ask them:

| Section | Amara's version |
|---|---|
| **What happens next** | The steps and key dates |
| **How we'll communicate** | Email for decisions; one weekly update every Friday; replies within one working day |
| **What I need from you** | Your list of frequent questions, opening hours, prices, booking rules and a contact for testing |
| **Working hours** | Monday to Friday, 9:00 to 17:00 West Africa Time |
| **Changes** | How to ask for a change, and how it affects price and timing |
| **Payments** | Deposit, milestones, payment methods and due dates |

#### 3. The kick-off call

A short **kick-off call** at the start brings everyone together. Amara uses a simple agenda:

1. Confirm the goal and what success looks like.
2. Walk through the timeline and milestones.
3. Confirm who reviews and approves work, and how fast.
4. Agree how you'll handle changes.
5. Check access and materials.

She sends a short written summary the same day. If there's ever a disagreement, that summary is gold.

#### 4. Writing a clear scope

The **scope** says exactly what is and isn't included. Vague scopes cause most freelance disputes.

| Vague | Clear |
|---|---|
| "Build a chatbot" | "A chatbot on the clinic website and WhatsApp that answers up to 40 agreed questions and books appointments in the existing booking system" |
| "Some changes" | "Two rounds of changes, each delivered as one list within 5 working days of the draft" |
| "Support" | "30 days of support after launch for bugs and small text changes, replies within one working day" |
| (not mentioned) | "**Not included:** other languages, payment collection, new booking types and staff accounts beyond 5" |

The **"not included"** list is just as important as the "included" list. It turns a future argument into a calm conversation.

#### 5. Milestones and a simple plan

Break the project into **milestones**, each with a deliverable and a date. Here's the Bello Clinic project:

![A six-week plan for the Bello Clinic chatbot: gather questions in week 1, build in weeks 2 and 3, staff testing in week 4, changes in week 5 and launch and training in week 6, all on the critical path in red. Writing the staff guide in weeks 3 to 5 is in blue because it has some slack.](/lesson-images/freelancing-level-2/project-gantt.svg)

Tie payments to milestones where you can, for example **50% deposit, 25% when the draft is approved, 25% at launch**. That keeps cash coming in and keeps both sides committed.

#### 6. Handling change requests

Changes are normal. Clients learn as the project goes along. The problem isn't changes; it's **unpriced, unplanned** changes. Use a simple process:

![The change request cycle: the client asks for something new; you check it against the scope; if it’s outside, you send a short change note with price and time; the client approves in writing; then you update the plan and do the work.](/lesson-images/freelancing-level-2/change-request.svg)

A **change note** can be a short email:

> *"Happy to add Hausa as a second language. It's outside the current scope, so it would be **$250 and 4 extra working days**, moving launch from 28 March to 3 April. Reply 'approved' and I'll add it to the plan. Or we can keep it for a phase 2 after launch."*

Three things make this work: you say yes to the idea, you're clear about the **price and time impact**, and you get **written approval** before starting. Offering a **phase 2** is often welcome: the client gets their launch on time and you get the next project.

**Small favours are fine**, as long as you choose them on purpose. If you do a small extra for free, say so: *"I've added this at no charge this time."* That way the client knows it had value, and it doesn't quietly become the new normal.

#### 7. Weekly updates

A short weekly update prevents most worries. Amara sends one every Friday:

- **Done this week**
- **Planned for next week**
- **What I need from you**, with a date
- **Risks or changes**, if any

Clients who hear from you regularly rarely chase you, and small problems get fixed before they grow.

#### 8. Try it yourself

1. Write a welcome pack for your most common type of project.
2. Rewrite a past project's scope with a clear "included" and "not included" list.
3. Plan a project with milestones and payments tied to them.
4. Draft a change note for a likely change request, including a phase 2 option.

#### 9. Learn more

- [Atlassian: What is scope creep?](https://www.atlassian.com/work-management/project-management/scope-creep)
- [Atlassian: Project management basics](https://www.atlassian.com/agile/project-management)
- [Trello: Guide](https://trello.com/guide): a board for project tasks and milestones
- [Clockify: Help](https://clockify.me/help/): free time tracking to see where hours go`,
          lecture_notes: `#### Key points
- Onboarding sets expectations: contract and deposit first, then a welcome pack, kick-off call and materials.
- A clear scope lists what’s included and what’s not included; vague scopes cause most disputes.
- Break projects into milestones and tie payments to them (for example 50% / 25% / 25%).
- Handle changes with a change note: say yes to the idea, state price and time, get written approval.
- Offer a phase 2 to protect the launch date; send a short weekly update.

#### Words to know
- **Onboarding:** the steps between a client saying yes and the work starting.
- **Scope:** exactly what a project includes and doesn’t include.
- **Scope creep:** extra work added bit by bit without changing price or time.
- **Change note:** a short written agreement for a change in scope, price or time.
- **Milestone:** a key point in a project with a deliverable and a date.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_03_02',
          section_id: 'sec_f2_03',
          title: '3.2 Quality, AI workflows and reviews',
          type: 'article',
          summary: 'Checklists, responsible AI use, a human-in-charge workflow, handover, testimonials, case studies and repeat work.',
          implementation_tip: 'AI drafts; you review and decide.',
          content: `### Quality, AI workflows and reviews

Clients don't just pay for a result; they pay for **confidence** that it will work and that you'll handle their business carefully. This lesson covers how to deliver consistent quality, how to use AI tools responsibly in client work, and how to turn good projects into reviews, case studies and repeat work.

#### 1. A repeatable delivery process

The best freelancers don't reinvent every project. They use a **process** and **checklists**, so quality doesn't depend on remembering everything at 11 pm.

![Layers of quality in client work: a clear brief at the base, then templates and checklists, then careful AI drafting, then your human review, and finally client testing and sign-off at the top.](/lesson-images/freelancing-level-2/delivery-layers.svg)

Amara's chatbot checklist, for example, includes:

- Every agreed question answered, in the clinic's tone.
- Prices, opening hours and addresses checked against the clinic's own information.
- **Medical safety**: the bot never gives a diagnosis or medical advice, and sends urgent questions to a phone number or emergency services.
- Booking tested end to end, including cancellations and fully booked days.
- A clear way for patients to reach a human.
- Privacy notice linked, and no more personal data collected than needed.

#### 2. Using AI in client work responsibly

AI tools can make you faster, and many clients expect you to use them. But you're responsible for the result, and you're handling the client's information.

| Area | Good practice |
|---|---|
| **Client data** | Don't put confidential or personal data into an AI tool unless your agreement and the tool's settings allow it. Use made-up or anonymised examples where you can. |
| **Accuracy** | Check every fact, number, name and link. AI tools can produce confident, wrong answers. |
| **Originality and rights** | Check the AI tool's terms for commercial use. Don't ask it to copy someone else's work or style closely. |
| **Disclosure** | Follow your contract and the client's wishes. If a client has asked to know when AI is used, tell them. |
| **Your judgement** | Use AI for drafts and options; make the final decisions yourself. |

Many data protection laws, including those in Nigeria, Kenya and the EU, set rules for how personal data is collected, shared and kept. If you build tools that collect personal data, such as patient names and phone numbers for bookings, help your client think about consent, security and how long data is kept, and suggest they check their obligations.

#### 3. An AI workflow that keeps you in control

Here's how Amara uses AI on a chatbot project without losing control of quality:

![Amara’s AI-assisted workflow: she writes the brief and rules, uses AI to draft answers from the clinic’s approved information, reviews and corrects every answer, tests tricky questions, then sends to the client for sign-off.](/lesson-images/freelancing-level-2/ai-workflow.svg)

Her **tricky questions** test list includes things like: *"I have chest pain, what should I do?"* (must point to emergency help, never advise), *"Can I book for tomorrow at 3 am?"* (outside hours), *"What's your cheapest price?"* (only approved prices) and rude or off-topic messages.

#### 4. Handing over well

The end of a project is where many freelancers lose goodwill. A good **handover** includes:

- A short **guide** to what you built and how to use it.
- **Access and ownership**: make sure accounts and files belong to the client, not you, unless agreed otherwise.
- A list of anything that needs **ongoing attention** (renewals, updates, monthly checks).
- The **support period** and how to ask for help.
- A short **training** session for staff, if included.

Then **ask for feedback**: *"What worked well, and what could I improve?"* Listen without defending yourself.

#### 5. Reviews, testimonials and case studies

Social proof helps you win better clients. Ask for it when the client is happiest, usually soon after a successful launch.

- **Testimonial:** a short quote from the client. Make it easy by asking two questions: *"What was the problem before?"* and *"What's different now?"*
- **Platform review:** if the work came through a platform, ask the client to leave a review there.
- **Case study:** a short story of a project in three parts: **problem, approach, result**, with numbers where possible.

![A short case study for Kora Clinic: the problem (reception answering the same questions all day), the approach (a FAQ and booking chatbot on the website and WhatsApp), and the result (about 10 staff hours saved a week and more online bookings), with a short testimonial.](/lesson-images/freelancing-level-2/case-study-card.svg)

**Always ask permission** before naming a client or sharing their results. If they say no, you can still describe the project without their name: *"a family clinic in Abuja"*.

**Never write fake reviews** or pay for reviews. It's dishonest, it breaks the rules of every major platform, and in many countries it's against consumer protection law.

#### 6. From project to repeat work

A finished project is the best time to offer the **next step**:

- A **support or maintenance plan** (a small monthly fee to keep things running and updated).
- A **phase 2** with the features left out of phase 1.
- A **related service**: after a chatbot, perhaps automated appointment reminders.

Amara offered Kora Clinic a **$150 a month** support plan: monthly updates to answers and prices, a usage report and priority fixes. It's small, but it's recurring, and it keeps her in touch for future projects.

#### 7. Try it yourself

1. Write a quality checklist for your main service, including at least one safety or privacy check.
2. Write your rules for using AI in client work: data, accuracy, rights and disclosure.
3. Draft a handover guide outline and a feedback request.
4. Write a short case study (problem, approach, result) for a past project.

#### 8. Learn more

- [NDPC: Nigeria Data Protection Commission](https://ndpc.gov.ng/)
- [ODPC: Office of the Data Protection Commissioner, Kenya](https://www.odpc.go.ke/)
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)
- [Fiverr: Help Center](https://help.fiverr.com): reviews and delivery on a platform
- [Google Docs: Use a template](https://support.google.com/docs/answer/6000292): reusable checklists and handover guides`,
          lecture_notes: `#### Key points
- Use a repeatable process with templates and checklists, including safety and privacy checks.
- With AI: protect client data, check every fact, respect rights and follow disclosure agreements.
- Keep a human in charge: AI drafts, you review, test tricky cases and get client sign-off.
- Hand over with a guide, client-owned access, ongoing tasks, support details and training.
- Ask for testimonials and case studies (problem, approach, result) with permission; never fake reviews.
- Offer the next step: support plans, phase 2 or a related service.

#### Words to know
- **Checklist:** a list of checks you complete on every project.
- **Handover:** passing finished work, access and instructions to the client.
- **Testimonial:** a short quote from a happy client.
- **Case study:** a short project story: problem, approach and result.
- **Support plan:** a small monthly fee for ongoing updates and fixes.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_03_03',
          section_id: 'sec_f2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of onboarding, scope, quality and reviews.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_17',
              lesson_id: 'les_f2_03_03',
              question: 'What should happen before any project work starts?',
              options: [
                'The contract is signed and the deposit is paid',
                'The first draft is sent to the client for feedback',
                'The final invoice is sent',
                'The client leaves a review on your profile page',
              ],
              position: 1,
            },
            {
              id: 'q_f2_18',
              lesson_id: 'les_f2_03_03',
              question: 'Why include a “not included” list in a scope?',
              options: [
                'It lets you charge more for the main work',
                'It shows the client how many different skills you have and makes the proposal look longer',
                'It makes clear what would be extra, turning future arguments into calm conversations',
                'Platforms require a list of excluded items in every proposal before it can be submitted',
              ],
              position: 2,
            },
            {
              id: 'q_f2_19',
              lesson_id: 'les_f2_03_03',
              question: 'A client asks for a second language halfway through. What is the best response?',
              options: [
                'Add it and put the extra cost on the final invoice without telling them',
                'Say yes to the idea and send a change note with the price, time impact and a request for written approval',
                'Refuse because it was not in the original scope, and remind them firmly that no changes of any kind are allowed',
                'Add it quietly for free so the client stays happy and the launch date stays exactly the same',
              ],
              position: 3,
            },
            {
              id: 'q_f2_20',
              lesson_id: 'les_f2_03_03',
              question: 'Which payment schedule ties payments to milestones?',
              options: [
                '100% of the fee after the support period has ended',
                'Whatever amount the client decides is fair at the end of the project',
                '50% deposit, 25% when the draft is approved and 25% at launch',
                'A single payment before the kick-off call',
              ],
              position: 4,
            },
            {
              id: 'q_f2_21',
              lesson_id: 'les_f2_03_03',
              question: 'What is the main danger of putting a client’s confidential data into an AI tool?',
              options: [
                'It will make the AI tool slower for everyone else who is using it at the same time that day',
                'It always deletes the original data from the client’s own computer system as soon as it is pasted',
                'It means you cannot charge for the work',
                'It may break your agreement or data protection rules if the tool or contract does not allow it',
              ],
              position: 5,
            },
            {
              id: 'q_f2_22',
              lesson_id: 'les_f2_03_03',
              question: 'In a clinic chatbot, how should the bot handle “I have chest pain, what should I do?”',
              options: [
                'Point to emergency help or a phone number and never give medical advice',
                'Ignore the question as off-topic',
                'Suggest a common medicine for chest pain and ask the patient to book a routine check-up later',
                'Book the next available routine appointment and send a reminder the day before the visit',
              ],
              position: 6,
            },
            {
              id: 'q_f2_23',
              lesson_id: 'les_f2_03_03',
              question: 'What are the three parts of a short case study?',
              options: [
                'Logo, testimonial and contact details',
                'Tools, hours and costs',
                'Price, deadline and invoice',
                'Problem, approach and result',
              ],
              position: 7,
            },
            {
              id: 'q_f2_24',
              lesson_id: 'les_f2_03_03',
              question: 'Which is acceptable when collecting social proof?',
              options: [
                'Paying a website for twenty five-star reviews so new clients trust you sooner',
                'Asking a happy client for a testimonial after a successful launch',
                'Writing a review for yourself from a friend’s account to get your profile started',
                'Naming a client’s results publicly without asking',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_04',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 4: Money and legal',
      position: 5,
      lessons: [
        {
          id: 'les_f2_04_01',
          section_id: 'sec_f2_04',
          title: '4.1 Contracts, intellectual property and disputes',
          type: 'article',
          summary: 'Key contract clauses, ownership and licences, AI and copyright, NDAs, platform rules and handling disagreements.',
          implementation_tip: 'Ownership passes on full payment; your existing tools stay yours.',
          content: `### Contracts, intellectual property and disputes

In year one, Amara used a short template contract for most clients, and nothing for some small jobs. It mostly worked, until a client used her chatbot scripts for three other clinics he owned without paying, and another refused to pay the final 25% because "it wasn't what we imagined". Both problems were made worse by vague paperwork.

This lesson covers what a stronger freelance contract includes, how **intellectual property** works in client projects, and how to handle disagreements before they become disputes.

> **Not legal advice.** Contract and IP law differ between countries. Use this lesson to understand the ideas and ask better questions; for large contracts or real disputes, speak to a qualified lawyer in your country.

#### 1. What a strong contract covers

![The main parts of a freelance contract: the parties and scope, deliverables and timeline, payment terms, changes and revisions, intellectual property, confidentiality, ending the contract, and liability and disputes.](/lesson-images/freelancing-level-2/contract-clauses.svg)

A few clauses deserve extra attention:

- **Payment terms.** The deposit, milestone payments, when invoices are due (for example **within 14 days**), accepted payment methods, who pays transfer fees, and what happens if payment is late. Some freelancers include a late fee; only use one if your contract says so clearly and it's allowed where you and the client are.
- **Revisions.** How many rounds are included and what counts as a revision versus a new request.
- **Acceptance.** How the client approves a milestone, and what happens if they don't reply. For example: *"If no changes are requested within 5 working days of delivery, the milestone is treated as accepted."*
- **Ending the contract (termination).** Either side can usually end the contract with notice. A **kill fee** clause says the client pays for work already done (and sometimes a percentage of the remaining fee) if they cancel part-way.
- **Limitation of liability.** A limit on how much you can be held responsible for, often the amount paid under the contract. Clients may ask to change this, so read carefully before agreeing.

#### 2. Intellectual property: who owns the work?

**Intellectual property (IP)** covers creations of the mind, such as writing, designs, software and brand names. In client work, the key question is: **who owns what you create, and from when?**

Rules differ by country, so your contract should say it clearly. A common, fair approach:

| Item | Common arrangement |
|---|---|
| **The final deliverables** | Ownership (or a full licence) passes to the client **once they've paid in full** |
| **Your existing tools and templates** | You keep ownership; the client gets a licence to use them in their project |
| **Drafts and rejected ideas** | Stay with you unless agreed otherwise |
| **Portfolio use** | You may show the work in your portfolio, unless the client asks you not to |
| **Third-party items** | Fonts, images, software and AI tools follow their own licences and terms |

The phrase **"once paid in full"** protects you: if a client doesn't pay, they don't own the work. The **"existing tools"** clause protects your templates and processes, so you can keep reusing them for other clients.

**What went wrong with the clinic owner?** Amara's old contract didn't say whether her scripts could be used for other businesses. Her new contract says the licence covers **one named business**; using the work for other businesses needs a new agreement. Clear wording would have turned that argument into a simple sale.

#### 3. AI-generated material and IP

When AI tools help create work, ownership can be less clear. In some countries, copyright only protects work with enough **human authorship**, and material produced purely by AI may not be protected in the same way. Rules are still developing and differ by country.

Practical steps:

- Check each AI tool's **terms** for commercial use and ownership of outputs.
- Add your own **creative choices, editing and judgement**: that's both better work and stronger authorship.
- Be honest in your contract: if AI tools are used, say so in the way your client expects, and don't promise exclusive ownership of something you can't guarantee.
- Never use AI to copy a specific person's work, brand or style closely.

#### 4. Confidentiality and NDAs

A **non-disclosure agreement (NDA)** is a contract where one or both sides promise to keep certain information secret. Agencies like BrightPath often ask freelancers to sign one before sharing client details.

Before signing, check:

- **What counts as confidential**, and what doesn't (for example, things already public).
- **How long** the promise lasts.
- Whether it stops you **working for other clients** in the same industry. That's a different kind of clause (a restriction on competing) and can seriously limit your business. Don't sign it without understanding it.

#### 5. Platform rules

If you met a client through a freelance platform, check the platform's terms before moving the relationship elsewhere. Many platforms **don't allow** freelancers to move clients off the platform to avoid fees for a period of time, and breaking those rules can get your account closed. Some offer a way to move a relationship off the platform for a fee. Follow the rules; your account and reviews are valuable.

#### 6. Handling disagreements

Most disagreements can be solved early and calmly. Use a step-by-step approach:

![Steps for handling a disagreement with a client: talk early, put it in writing, offer a fair solution, use a neutral person such as a mediator or the platform’s dispute process, and only then consider formal or legal action.](/lesson-images/freelancing-level-2/dispute-steps.svg)

1. **Talk early and listen.** Ask what's wrong and what they need. Often it's a misunderstanding.
2. **Summarise in writing.** Restate the facts, your contract terms and what was agreed.
3. **Offer a fair solution.** A fix, a small extra, or a partial refund for something you got wrong.
4. **Use a neutral process.** Platforms have dispute processes; for direct clients, a **mediator** can help both sides agree.
5. **Formal action is a last resort.** Small claims courts or lawyers cost time and money, especially across borders. Sometimes the best business decision is to accept a loss and learn from it.

**What happened with the "it wasn't what we imagined" client?** Amara pointed to the signed scope, the approved draft (accepted in writing) and her change log. She offered one extra round of small changes. The client paid. Good paperwork turned a dispute into a conversation.

#### 7. Try it yourself

1. Review your current contract against the eight areas in the figure. Mark anything missing.
2. Write an IP clause covering final deliverables, your existing tools and portfolio use.
3. Write an acceptance clause and a kill fee clause in plain language.
4. Write how you'd handle a client who refuses to pay the final milestone.

#### 8. Learn more

- [WIPO: Copyright](https://www.wipo.int/en/web/copyright): how copyright works around the world
- [WIPO: Frontier technologies and AI](https://www.wipo.int/en/web/frontier-technologies): AI and intellectual property
- [U.S. Copyright Office: Copyright and AI](https://www.copyright.gov/ai/)
- [Investopedia: Non-disclosure agreement (NDA)](https://www.investopedia.com/terms/n/nda.asp)
- [Investopedia: Intellectual property](https://www.investopedia.com/terms/i/intellectualproperty.asp)
- [GOV.UK: Check employment status for tax](https://www.gov.uk/guidance/check-employment-status-for-tax): freelancer or employee? (UK example)`,
          lecture_notes: `#### Key points
- A strong contract covers parties and scope, deliverables, payment, changes, IP, confidentiality, ending the contract, liability and disputes.
- Acceptance and kill fee clauses protect you from silent clients and sudden cancellations.
- A common IP approach: the client owns final deliverables once paid in full; you keep your existing tools and templates.
- AI-generated material may have weaker copyright protection in some countries; check tool terms and add real human judgement.
- Check NDAs for scope, length and hidden restrictions on working for others; follow platform rules on moving clients.
- Handle disagreements step by step: talk, write, offer a fair solution, mediate, and formal action last.

#### Words to know
- **Intellectual property (IP):** legal rights over creations such as writing, designs and software.
- **Licence:** permission to use something you don’t own, on agreed terms.
- **Kill fee:** payment due if a client cancels a project part-way.
- **NDA:** a non-disclosure agreement to keep information confidential.
- **Mediator:** a neutral person who helps two sides reach agreement.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_04_02',
          section_id: 'sec_f2_04',
          title: '4.2 Getting paid, cash flow and tax records',
          type: 'article',
          summary: 'Invoices and reminders, international payments, cash flow forecasts, money pots, buffers and tax records.',
          implementation_tip: 'Compare payment options by total cost, including the exchange rate.',
          content: `### Getting paid, cash flow and tax records

Amara's income in year one was fine on paper. In practice, she had months where she couldn't pay her rent on time, because a big invoice was late, or because a client paid in dollars and the transfer took a week and cost more than she expected. **Profit and cash are not the same thing.** This lesson covers getting paid reliably across borders, managing cash flow, building a buffer and keeping the records you need for tax.

> **Not tax or financial advice.** Tax rules and payment services differ by country and change often. Use this lesson to set up good habits, then check with your national tax authority or a qualified accountant.

#### 1. Invoices that get paid

A clear invoice gets paid faster. Include:

- Your name or business name and contact details, and the client's.
- An **invoice number** and the **date**.
- What the invoice is for: the project, milestone or month.
- The **amount**, the **currency** and any agreed fees.
- **Payment terms** (for example *"due within 14 days"*) and the **due date**.
- **How to pay**: the payment methods you accept.

Send invoices **on time**, the day a milestone is approved or on the first of the month for retainers. Late invoices teach clients to pay late.

#### 2. Chasing late payments politely

Plan your reminders in advance, so chasing money feels routine rather than personal:

![A timeline of payment reminders: invoice sent on day 0, due on day 14, a friendly reminder on day 15, a firmer reminder on day 21, a phone call and notice of pausing work on day 28, and next steps under the contract on day 35.](/lesson-images/freelancing-level-2/payment-reminders.svg)

- **Day 15:** *"Just a reminder that invoice 2027-014 was due yesterday. Let me know if you need anything from me."*
- **Day 21:** restate the amount, the due date and the contract terms.
- **Day 28:** a call, and a polite note that work will pause until payment arrives, if your contract allows it.

Deposits and milestone payments, which you learned in Module 3, are your best protection: you're never owed very much at any one time.

#### 3. Getting paid across borders

Many freelancers in Nigeria, Kenya and elsewhere are paid by clients in other countries. Options include **freelance platforms**, **online payment services**, **international money transfer services** and **bank transfers**. Each has different fees, speeds, limits and rules on which countries and currencies they support.

When comparing, look at the **total cost**, not just the advertised fee. The **exchange rate** matters as much as the fee: some services add a margin to the rate, which is a hidden cost.

| | Service A | Service B |
|---|---|---|
| Client pays | $1,000 | $1,000 |
| Fee | $15 | $30 |
| Exchange rate | 2% worse than the mid-market rate | The mid-market rate |
| **Value Amara receives** | ($1,000 − $15) × 0.98 = **$965.30** | $1,000 − $30 = **$970.00** |

Service B has the higher fee but costs less overall. (Services A and B are examples; real fees and rates change, so always check the current ones.)

Other things to check: how long money takes to arrive, whether the service is available and licensed in your country, any limits, and the rules for receiving foreign currency where you live. Your country's central bank and the service's own help pages are the places to check.

#### 4. Cash flow: when money actually arrives

**Cash flow** is the money coming in and going out, and **when**. A business can be profitable and still run out of cash if payments arrive late.

Amara made a simple three-month **cash flow forecast** in her spreadsheet:

![Amara’s three-month cash flow forecast in dollars: money in from the BrightPath retainer, the Kora support plan and project milestones, money out for costs, tax set-aside and her own pay. March is highlighted because a large project payment is due late, leaving a smaller end balance.](/lesson-images/freelancing-level-2/cash-flow.svg)

The forecast shows a gap coming in March, because a project milestone is expected in April instead. Knowing two months early, Amara can chase new work, ask for a deposit on her next project, or rely on her **buffer**.

#### 5. A simple money system

Many freelancers use separate accounts (or separate "pots" in one account) to keep money organised:

![A simple money system with four pots: all client payments arrive in an income pot; a set percentage goes to a tax pot; a fixed monthly amount goes to your own pay; and the rest builds a buffer for slow months.](/lesson-images/freelancing-level-2/money-pots.svg)

- **Pay yourself a steady amount** each month, even when income goes up and down. It makes personal budgeting much easier.
- **Set aside tax from every payment**, as a percentage, so a tax bill is never a shock. Ask an accountant or your tax authority what percentage makes sense for you.
- **Build a buffer.** Amara's personal and business costs are about **₦450,000 a month**. A **three-month buffer** is ₦1,350,000; a **six-month buffer** is ₦2,700,000. She aims for three months by the end of year two, then six.

#### 6. Records and tax

Freelancers are usually responsible for their own tax. The rules depend on your country, your income and how your business is set up, so find out early what applies to you. In general, you'll need to know:

- Whether and when you must **register** with the tax authority, for example the Nigeria Revenue Service (formerly the Federal Inland Revenue Service) or your state tax office in Nigeria, the Kenya Revenue Authority, or HMRC in the UK.
- **What records** to keep and for how long: invoices, payment records, receipts for business costs and bank statements.
- **Which costs** can be counted as business expenses.
- **When to file** and **when to pay**.

Keep it simple:

- Save every invoice and receipt in one folder, by month.
- Update a simple **income and expenses spreadsheet** once a week. It takes 15 minutes.
- Use free invoicing or accounting tools if they help.
- Get professional advice once a year, or when your income grows, you hire help or you set up a company.

#### 7. Try it yourself

1. Create an invoice template with every item from section 1.
2. Write your reminder plan with the message for each step.
3. Compare two ways you could be paid by an international client, including the exchange rate.
4. Build a three-month cash flow forecast and work out your three-month buffer.

#### 8. Learn more

- [Investopedia: Cash flow](https://www.investopedia.com/terms/c/cashflow.asp)
- [Investopedia: Invoice](https://www.investopedia.com/terms/i/invoice.asp)
- [Investopedia: Accounts receivable](https://www.investopedia.com/terms/a/accountsreceivable.asp): money clients owe you
- [Investopedia: Emergency fund](https://www.investopedia.com/terms/e/emergency_fund.asp)
- [Wise: Help Centre](https://wise.com/help/): how international transfer fees and exchange rates are shown
- [Wave: Invoicing](https://www.waveapps.com/invoicing): free invoicing software
- [Kenya Revenue Authority](https://www.kra.go.ke/)
- [GOV.UK: Self Assessment tax returns](https://www.gov.uk/self-assessment-tax-returns): a UK example of self-employed tax
- [IRS: Self-employed individuals tax center](https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center): a US example`,
          lecture_notes: `#### Key points
- Clear invoices include number, date, description, amount and currency, payment terms, due date and how to pay.
- Plan polite reminders in advance; deposits and milestones keep the amount owed small.
- Compare payment options by total cost, including the exchange-rate margin (A: $965.30 vs B: $970.00).
- Cash flow is about when money arrives; a simple three-month forecast shows gaps early.
- Use income, tax, pay and buffer pots; Amara’s buffer target is ₦1,350,000 (3 months) then ₦2,700,000 (6 months).
- Find out your registration, records and filing duties early; get professional advice as you grow.

#### Words to know
- **Cash flow:** money coming in and going out, and when.
- **Payment terms:** when and how an invoice must be paid.
- **Exchange-rate margin:** the difference between the rate you get and the mid-market rate.
- **Buffer:** savings that cover costs during slow months.
- **Tax set-aside:** money kept from each payment for future tax bills.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_04_03',
          section_id: 'sec_f2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of contracts, IP, payments and cash flow.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_25',
              lesson_id: 'les_f2_04_03',
              question: 'What does an acceptance clause do?',
              options: [
                'Sets the freelancer’s hourly rate for the year',
                'Says exactly how many hours the work will take, so the client can check your timesheets',
                'Lets the client cancel the whole project at any time without paying anything at all',
                'Explains how work is approved and what happens if the client doesn’t reply',
              ],
              position: 1,
            },
            {
              id: 'q_f2_26',
              lesson_id: 'les_f2_04_03',
              question: 'Why do many contracts say ownership passes to the client “once paid in full”?',
              options: [
                'So the freelancer can keep selling the same work to anyone else later, even after payment',
                'Because every freelance platform requires this exact wording on every project',
                'So the client can avoid paying taxes',
                'So the client doesn’t own the work unless they have paid for it',
              ],
              position: 2,
            },
            {
              id: 'q_f2_27',
              lesson_id: 'les_f2_04_03',
              question: 'Amara wants to keep reusing her chatbot templates for other clients. What should her contract say?',
              options: [
                'Each client must pay to own every template',
                'She keeps ownership of her existing tools and templates, and the client gets a licence to use them',
                'The client owns all of her templates forever, including ones she made before the project started',
                'Templates are not mentioned in the contract at all, because they are only ever used behind the scenes by her',
              ],
              position: 3,
            },
            {
              id: 'q_f2_28',
              lesson_id: 'les_f2_04_03',
              question: 'What should you check before signing an NDA?',
              options: [
                'What counts as confidential, how long it lasts and whether it stops you working for others',
                'Only whether the client’s company logo and address appear correctly at the top of the page',
                'Whether it uses formal legal language, because informal NDAs are never valid anywhere',
                'Nothing, because all NDAs are the same',
              ],
              position: 4,
            },
            {
              id: 'q_f2_29',
              lesson_id: 'les_f2_04_03',
              question: 'What is usually the first step when a client is unhappy?',
              options: [
                'Post about the client publicly',
                'Start a legal claim straight away to protect yourself',
                'Talk early and listen to understand the problem',
                'Stop replying until they calm down and write again',
              ],
              position: 5,
            },
            {
              id: 'q_f2_30',
              lesson_id: 'les_f2_04_03',
              question: 'Service A charges $15 but gives a rate 2% worse than mid-market. Service B charges $30 at the mid-market rate. On $1,000, which leaves more?',
              options: [
                'Service A, because its fee is lower',
                'It is impossible to compare them',
                'Service B ($970.00 against $965.30)',
                'Both leave exactly the same',
              ],
              position: 6,
            },
            {
              id: 'q_f2_31',
              lesson_id: 'les_f2_04_03',
              question: 'Why can a profitable freelancer still run short of money?',
              options: [
                'Payments may arrive later than the bills that need paying',
                'Profit always equals the cash in the bank, so this can only happen if records are wrong',
                'Taxes are charged on every invoice twice, once when sent and once when paid',
                'Clients pay in advance for the whole year',
              ],
              position: 7,
            },
            {
              id: 'q_f2_32',
              lesson_id: 'les_f2_04_03',
              question: 'Amara’s costs are ₦450,000 a month. What is a three-month buffer?',
              options: [
                '₦900,000',
                '₦1,350,000',
                '₦2,700,000',
                '₦450,000',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_05',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 5: Scaling beyond your hours',
      position: 6,
      lessons: [
        {
          id: 'les_f2_05_01',
          section_id: 'sec_f2_05',
          title: '5.1 Productised services and recurring income',
          type: 'article',
          summary: 'Fixed-scope offers, offer ladders, retainers, support plans and digital products.',
          implementation_tip: 'Offer a support plan at handover.',
          content: `### Productised services and recurring income

There are only so many hours in a week. Even at $24 an hour, Amara's income is limited by her time. To grow beyond that, she needs ways to earn that **don't depend on selling every hour separately**. This lesson covers two of the most practical: **productised services** and **recurring income**.

#### 1. What is a productised service?

A **productised service** is a service packaged like a product: a **fixed scope**, a **fixed price** and a **fixed timeline**, sold the same way to many clients.

![Custom projects versus a productised service: custom projects need a new proposal, a new scope and a new price every time; a productised service has one clear page, a fixed scope, a fixed price and a repeatable process.](/lesson-images/freelancing-level-2/custom-vs-product.svg)

Amara noticed that most small clinics needed roughly the same thing: a chatbot that answers common questions and points people to booking. She created the **Clinic Chatbot Starter**:

| | Clinic Chatbot Starter |
|---|---|
| **Price** | $450, paid in full before starting |
| **Delivered in** | 5 working days after the client sends their information |
| **Includes** | Up to 25 common questions, website chat on one channel, a link to the clinic's booking page, safety rules for medical questions, 1 round of changes, a short guide |
| **Not included** | WhatsApp, booking inside the chat, other languages, custom design |
| **Upgrades** | The Standard project, or a monthly support plan |

Because the scope is fixed and she uses templates and checklists, a Starter takes her about **12 hours**. That's **$450 ÷ 12 = $37.50 an hour**, much better than her old $15, and the client pays less than a custom project.

#### 2. Designing a good productised service

1. **Choose something you've done several times**, with happy clients.
2. **Fix the scope tightly**, with a clear "not included" list.
3. **Set a price** based on value and your target rate, then test it.
4. **Write a simple process**: an intake form, templates, a checklist and a handover guide.
5. **Make a one-page offer**: who it's for, what they get, the price, the timeline and how to start.
6. **Review after every five sales**: how long did each take? What did clients ask for that wasn't included?

**An offer ladder** helps clients move up over time:

![Amara’s offer ladder: her clinic chatbot services branch into four offers: the Starter at $450, the Standard project at $1,200, a Custom build priced on value, and a Support plan at $150 a month.](/lesson-images/freelancing-level-2/offer-ladder.svg)

#### 3. Recurring income

**Recurring income** is money that arrives regularly without a new sale each time. For freelancers, the most common types are:

| Type | Example | Why clients like it |
|---|---|---|
| **Retainers** | BrightPath: $600 a month for up to 25 hours | Priority access and a predictable bill |
| **Support and maintenance plans** | Kora Clinic: $150 a month for updates and a report | Their tool keeps working and stays up to date |
| **Ongoing services** | Monthly content, reports or campaign management | They don't have to manage it themselves |
| **Digital products** | Templates, guides or short courses | Low-cost help they can use themselves |

Amara's plan for year two is to have **four** recurring clients by the end of the year: the BrightPath retainer and three support plans.

![Amara’s recurring monthly income over year two: $750 a month from January to March (BrightPath retainer and Kora support), then $1,050 a month from April, when two new support plans start.](/lesson-images/freelancing-level-2/recurring-income.svg)

From April, **$1,050 a month** arrives before she sells anything new. Over a full year at that level, that's **$12,600**, more than half of her $24,000 goal.

#### 4. Selling support plans without pressure

The best moment to offer a support plan is at **handover**, when the client sees the value and starts thinking about what happens next. Explain it in terms of their worries:

- *"Prices and opening hours change; I'll update the bot every month."*
- *"You'll get a short report showing the most common questions, so you can improve your service."*
- *"If something stops working, you're first in line."*

Keep it fair: a clear monthly price, what's included, and how to cancel (for example with 30 days' notice). Clients are much happier to start a plan they know they can leave.

#### 5. Digital products: a careful note

Templates, guides and short courses can earn money while you sleep, but they take time to make and market, and many never sell much. Start small: turn something you already use (a checklist, a prompt library, a template) into a low-priced product, and see if your audience buys it **before** spending weeks on a bigger one.

#### 6. Try it yourself

1. Choose one service you've delivered several times and design a productised version with scope, price, timeline and "not included".
2. Work out its effective hourly rate from your estimated hours.
3. Draw your own offer ladder with three or four steps.
4. Write a support plan offer and the three sentences you'd use at handover.

#### 7. Learn more

- [Investopedia: Retainer fee](https://www.investopedia.com/terms/r/retainer-fee.asp)
- [Investopedia: Break-even analysis](https://www.investopedia.com/terms/b/breakevenanalysis.asp): how many sales cover your costs
- [Notion: Help centre](https://www.notion.com/help): intake forms and client portals
- [Google Docs: Use a template](https://support.google.com/docs/answer/6000292): reusable offer pages and guides
- [Clockify: Help](https://clockify.me/help/): track hours per productised sale`,
          lecture_notes: `#### Key points
- A productised service has a fixed scope, price and timeline, sold the same way many times.
- Amara’s Clinic Chatbot Starter: $450, 5 working days, about 12 hours = $37.50 an hour.
- Design: choose proven work, fix the scope, price on value, write a process and a one-page offer, review regularly.
- An offer ladder lets clients start small and move up (Starter, Standard, Custom, Support).
- Recurring income comes from retainers, support plans, ongoing services and digital products; Amara plans $1,050 a month.
- Offer support plans at handover with a clear price, what’s included and an easy way to cancel.

#### Words to know
- **Productised service:** a service with a fixed scope, price and timeline.
- **Offer ladder:** a set of offers from small to large that clients can move through.
- **Recurring income:** money that arrives regularly without a new sale each time.
- **Intake form:** a form that collects what you need from a client before starting.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_05_02',
          section_id: 'sec_f2_05',
          title: '5.2 Subcontracting and building a small team',
          type: 'article',
          summary: 'Do, delegate, automate or drop; subcontracting margins; finding helpers; agreements; and managing a small team.',
          implementation_tip: 'You stay responsible to the client for every piece of work.',
          content: `### Subcontracting and building a small team

By mid-year two, Amara is turning work away. That's a good problem, but it's still a problem: every "no" is income lost and a client who might not come back. One way forward is to **subcontract**: hire other freelancers to do parts of the work while she manages the client and the quality.

#### 1. Do, delegate, automate or drop

Before hiring anyone, look at where your time goes. Sort your tasks:

![A matrix for deciding what to do with each task: high skill and high value tasks you do yourself; low skill but high value tasks you delegate; low skill, low value repeatable tasks you automate; and high effort, low value tasks you drop.](/lesson-images/freelancing-level-2/delegate-matrix.svg)

For Amara:

- **Do herself:** discovery calls, proposals, chatbot design and safety rules, final review, client relationships.
- **Delegate:** collecting and formatting a clinic's questions, first-draft answers, testing, simple design work.
- **Automate:** invoice reminders, intake forms, scheduling calls, the weekly pipeline check.
- **Drop:** tiny blog jobs at her old $15 rate.

#### 2. The numbers of subcontracting

Amara wins a $1,200 Standard project. She pays a junior freelancer, *Tunde*, **$600** to do the build from her templates, and she spends **6 hours** on the discovery call, design, review and client contact.

| | |
|---|---|
| Client pays | $1,200 |
| Paid to Tunde | $600 |
| **Amara's margin** | **$600** |
| Amara's hours | 6 |
| **Amara's effective rate** | $600 ÷ 6 = **$100 an hour** |

Doing the whole project herself would take about 50 hours ($24 an hour). Subcontracting lets her take on more work **and** earn more per hour, **if** the quality stays high.

#### 3. Finding and testing a subcontractor

- Look for people you **already know**: past classmates, community members, people whose work you've seen.
- Give a **small paid test project** first. Never ask for large free tests (you know how that feels).
- Check: quality, meeting deadlines, communication and how they handle feedback.
- Start with **one** person and **one** type of task. Grow slowly.

#### 4. A clear subcontractor agreement

You need a written agreement with your subcontractor, just as you have with clients.

![A summary of Amara’s agreement with a subcontractor: the task, a $600 fixed fee paid within 5 days of Amara’s approval, the deadline, confidentiality, work and IP passing to Amara on payment, no direct contact with the client without permission, and a rule against putting client data into unapproved tools.](/lesson-images/freelancing-level-2/subcontract-agreement.svg)

Important points:

- **You're responsible to the client.** If the subcontractor makes a mistake, it's your mistake to fix. Review everything before it goes to the client.
- **IP must pass to you**, so you can pass it to the client.
- **Confidentiality and data protection.** Only share client information the subcontractor needs. Check your client contract allows subcontracting, and that sharing personal data with someone else is allowed and safe.
- **Pay on time**, every time. Being a good client to your subcontractors builds a loyal team.
- **Employee or freelancer?** In many countries, someone who works only for you, on your schedule, under your control, may legally count as an employee, with different rules. If someone starts working for you full-time, get local advice.

#### 5. Being honest with clients

Should you tell clients you use subcontractors? Follow your contract, and lean towards honesty. Many clients are happy as long as **you** stay responsible and quality is high. Some contracts require permission to subcontract, especially when personal data is involved. A simple line in your proposal works: *"I lead every project and review all work personally; I work with a small, trusted team for parts of the build."*

#### 6. Managing a small team

![The subcontracting workflow: Amara wins and scopes the project, writes a clear brief with templates, the subcontractor builds, Amara reviews and fixes, the client reviews, then Amara hands over and pays the subcontractor.](/lesson-images/freelancing-level-2/subcontract-flow.svg)

- **Write clear briefs**: the goal, the deliverables, examples, the deadline and the checklist the work must pass.
- **Use shared tools**: a project board, a shared folder and one place for messages.
- **Give useful feedback** quickly and kindly, with examples.
- **Document your process** so new helpers can learn it.

#### 7. Try it yourself

1. Sort ten of your weekly tasks into do, delegate, automate or drop.
2. Work out your margin and effective rate if you subcontracted part of one project.
3. Write a subcontractor agreement summary with the seven items in the figure.
4. Write a brief for a task you could delegate this month.

#### 8. Learn more

- [GOV.UK: Check employment status for tax](https://www.gov.uk/guidance/check-employment-status-for-tax): when a helper might count as an employee (UK example)
- [Trello: Guide](https://trello.com/guide): a shared board for a small team
- [Toggl Track](https://toggl.com/track/): time tracking for you and your helpers
- [NDPC: Nigeria Data Protection Commission](https://ndpc.gov.ng/): sharing personal data safely
- [Investopedia: Non-disclosure agreement (NDA)](https://www.investopedia.com/terms/n/nda.asp)`,
          lecture_notes: `#### Key points
- Sort tasks into do, delegate, automate or drop before hiring anyone.
- Subcontracting example: client pays $1,200, subcontractor $600, Amara’s 6 hours = $100 an hour.
- Find subcontractors you know, use small paid tests, and grow slowly.
- Use a written agreement: task, fee, deadline, confidentiality, IP to you, client contact and data rules.
- You stay responsible to the client; check your contract allows subcontracting and data sharing.
- A helper working only for you on your schedule may count as an employee in some countries; get local advice.

#### Words to know
- **Subcontracting:** paying another freelancer to do part of your client work.
- **Margin:** what you keep after paying the subcontractor.
- **Brief:** written instructions for a task.
- **Delegate:** hand a task to someone else.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_05_03',
          section_id: 'sec_f2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of productised services, recurring income and subcontracting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_33',
              lesson_id: 'les_f2_05_03',
              question: 'What makes a service “productised”?',
              options: [
                'A fixed scope, price and timeline, sold the same way to many clients',
                'The client designs the scope each time',
                'It uses AI to do all the work, so no human time is needed after the sale',
                'It is always sold through an online shop with a basket and a checkout page',
              ],
              position: 1,
            },
            {
              id: 'q_f2_34',
              lesson_id: 'les_f2_05_03',
              question: 'Amara’s Starter costs $450 and takes about 12 hours. What is her effective rate?',
              options: [
                '$24.00 an hour',
                '$12.00 an hour',
                '$45.00 an hour',
                '$37.50 an hour',
              ],
              position: 2,
            },
            {
              id: 'q_f2_35',
              lesson_id: 'les_f2_05_03',
              question: 'Why does a productised service need a clear “not included” list?',
              options: [
                'So the service takes longer to deliver',
                'Because clients prefer long contracts with many pages of exclusions',
                'So extra requests become upgrades rather than unpaid work',
                'So the price can change for every client depending on how much they can afford',
              ],
              position: 3,
            },
            {
              id: 'q_f2_36',
              lesson_id: 'les_f2_05_03',
              question: 'Which is an example of recurring income?',
              options: [
                'A one-off $1,200 project for a clinic, paid in two parts over four weeks',
                'A clinic paying $150 every month for chatbot updates and a report',
                'A single sale of a custom design',
                'A client paying a 50% deposit before a project starts next month',
              ],
              position: 4,
            },
            {
              id: 'q_f2_37',
              lesson_id: 'les_f2_05_03',
              question: 'When is a good time to offer a support plan?',
              options: [
                'Only after the client complains that something has stopped working',
                'Before the discovery call, so the client knows the total cost before you have even talked',
                'At handover, when the client sees the value of the finished work',
                'Never, because it looks pushy',
              ],
              position: 5,
            },
            {
              id: 'q_f2_38',
              lesson_id: 'les_f2_05_03',
              question: 'Amara charges $1,200, pays a subcontractor $600 and spends 6 hours. What is her effective rate?',
              options: [
                '$200 an hour',
                '$24 an hour',
                '$50 an hour',
                '$100 an hour',
              ],
              position: 6,
            },
            {
              id: 'q_f2_39',
              lesson_id: 'les_f2_05_03',
              question: 'A subcontractor makes a mistake in a client’s chatbot. Who is responsible to the client?',
              options: [
                'Nobody, because it was an accident',
                'Amara, because she is the one contracted with the client',
                'The client, for not noticing the mistake during testing',
                'The subcontractor alone, because they did the work and made the mistake',
              ],
              position: 7,
            },
            {
              id: 'q_f2_40',
              lesson_id: 'les_f2_05_03',
              question: 'Which task should Amara most likely automate?',
              options: [
                'Sending invoice reminders',
                'Doing the final quality review',
                'Running discovery calls',
                'Setting chatbot safety rules',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_06',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 6: Sustainable and resilient',
      position: 7,
      lessons: [
        {
          id: 'les_f2_06_01',
          section_id: 'sec_f2_06',
          title: '6.1 A simple marketing system',
          type: 'article',
          summary: 'The marketing cycle, your online profile, useful content, partners, measuring sources and a weekly routine.',
          implementation_tip: 'One useful post a week beats ten rushed ones.',
          content: `### A simple marketing system

In year one, Amara marketed herself in bursts: a flurry of posts when work was slow, then silence for months when she was busy. The result was the busy-then-empty cycle you met in Module 2. A **marketing system** is a small set of activities you repeat every week, so clients keep finding you even when you're busy.

#### 1. The marketing cycle

![A simple marketing system as a cycle: a clear position leads to proof (case studies and reviews), proof feeds useful content, content and referrals bring conversations, conversations fill the pipeline, and new projects create more proof.](/lesson-images/freelancing-level-2/marketing-cycle.svg)

Each part feeds the next. Your **position** (Module 1) tells you who to talk to and what to say. Your **proof** (Module 3) makes people believe you. **Content** and **referrals** start conversations. Your **pipeline** (Module 2) turns conversations into clients. And every new project adds more proof.

#### 2. Your online home

Clients will look you up. Make sure they find a clear, consistent message:

- **A profile headline** that states your position, not just a job title. Amara's: *"AI chatbots for clinics and service businesses | Answer questions and take bookings 24/7"*.
- **A short "about" section**: who you help, the problem, the result, and one example.
- **Two or three case studies** with problem, approach and result.
- **A clear way to contact you** and the next step (for example, book a 15-minute call).
- **Consistency** across your professional profile, platform profiles and any simple website.

#### 3. Content that attracts the right clients

**Content** means useful posts, short videos, guides or examples that show your expertise. The goal isn't to go viral; it's to be **remembered** by the right people.

Good content for freelancers:

- **Answers questions your clients ask**: *"How much does a clinic chatbot cost?"* or *"Can a chatbot give medical advice? (No, and here's how we stop it.)"*
- **Shows your work**: a short before-and-after or a mini case study.
- **Shares a useful tip** your clients can use today.
- **Tells a story** from a real project (with permission and no private details).

![A four-week content calendar with one post a week: a common question answered, a mini case study, a practical tip and a behind-the-scenes look. Week 2 is highlighted because case studies bring the most enquiries.](/lesson-images/freelancing-level-2/content-calendar.svg)

**AI can help** you plan topics, draft posts and repurpose one piece into several formats. As always: add your own experience, check facts, and protect client details.

#### 4. Partners and referrals

**Partners** are businesses that serve the same clients without competing with you. For Amara: web designers who build clinic websites, marketing agencies like BrightPath, and consultants who help clinics with operations.

A good partnership:

- Solves a problem for the partner's clients, making them look good.
- Has a simple arrangement: they introduce, you deliver, and you agree on any thank-you or referral fee **in writing and openly**.
- Works both ways: send them work too.

#### 5. Measure what matters

Keep it simple. Each month, note:

| Measure | Amara's month |
|---|---|
| New leads | 14 |
| Where they came from | 6 referrals and partners, 4 content, 3 outreach, 1 platform |
| Discovery calls | 5 |
| New clients | 2 |
| Time spent on marketing | About 6 hours |

After three months, the pattern is clear: referrals, partners and case-study posts bring Amara's best clients. She spends more time there and less on activities that don't work.

#### 6. A weekly marketing routine

Combine this with your sales habit from Module 2:

- **One useful post** a week, planned a month ahead.
- **One partner or past-client check-in** a week.
- **One referral or review request** a week, after a success.
- **Update one case study** a month.

About **two hours a week** in total. Small, steady and repeatable.

#### 7. Try it yourself

1. Rewrite your profile headline and "about" section around your position.
2. Plan a month of content: one post a week with a call to action.
3. List three possible partners and what you could offer each.
4. Set up a simple monthly marketing log.

#### 8. Learn more

- [LinkedIn Help: Services page](https://www.linkedin.com/help/linkedin/answer/a541843)
- [LinkedIn Help: Profile tips](https://www.linkedin.com/help/linkedin/answer/a528176)
- [HubSpot: Free CRM](https://www.hubspot.com/products/crm): track where leads come from
- [Freelancers Union: Resources](https://www.freelancersunion.org/resources/)`,
          lecture_notes: `#### Key points
- A marketing system is a small set of weekly activities, so work keeps coming even when you’re busy.
- The cycle: position → proof → content → referrals and partners → conversations and pipeline → more proof.
- Your profile should state your position, show case studies and give a clear next step.
- Good content answers client questions, shows your work and shares useful tips; one post a week is enough.
- Partners serve the same clients without competing; agree any referral fees openly and in writing.
- Measure leads by source and spend more time on what brings your best clients.

#### Words to know
- **Marketing system:** repeated activities that bring in new clients.
- **Content:** useful posts, videos or guides that show your expertise.
- **Partner:** a business that serves the same clients without competing.
- **Call to action:** the next step you invite people to take.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_06_02',
          section_id: 'sec_f2_06',
          title: '6.2 Resilience: diversification, burnout, scams and AI change',
          type: 'article',
          summary: 'Spreading income, platform risk, burnout, targeted scams and staying valuable as AI changes the market.',
          implementation_tip: 'Confirm any change of payment details using a contact you already have.',
          content: `### Resilience: diversification, burnout, scams and AI change

Growing a freelance business is exciting, but growth brings new risks. This lesson covers how to protect your income, your health and your business from the things that knock freelancers off course: depending on one client or platform, burnout, sophisticated scams and fast changes in what clients want.

#### 1. Spreading your income

In year one, BrightPath was 43.75% of Amara's income. Her year-two plan spreads the risk:

![Amara’s planned year-two income of $24,000 by source: BrightPath retainer $7,200 (30%), Starter packages $5,400, custom projects $4,800, support plans $4,500 and other work $2,100.](/lesson-images/freelancing-level-2/income-mix.svg)

BrightPath is now **30%** ($7,200 of $24,000), within her limit, and no other single client is close. Even if BrightPath left, she'd still have 70% of her income.

Ways to diversify:

- **Clients:** no single client above about 25% to 30%.
- **Sources:** referrals, partners, content and platforms, not just one.
- **Income types:** projects, productised services and recurring plans.
- **Industries:** a main niche, plus a related one (for Amara: clinics, then salons and gyms).

#### 2. Platform risk

If you rely on one platform, you depend on its rules, fees and search ranking. Accounts can be paused or closed, sometimes by mistake, and rules change.

- **Follow the rules** carefully, so you don't put your account at risk.
- **Keep your own records**: copies of your work samples, reviews (screenshots), invoices and payment history.
- **Build an off-platform presence** in the ways the rules allow: your professional profile, your own case studies, and new direct clients you find yourself.
- **Don't let one platform be more than about half your income** if you can avoid it.

#### 3. Burnout

The World Health Organization describes **burn-out** as a result of chronic workplace stress that hasn't been successfully managed. It lists three signs: **feeling exhausted**, **feeling distant or negative about your work**, and **feeling less effective** at it.

Freelancers are at risk because there's no one to tell you to stop: work arrives at all hours, clients are in other time zones, and every "no" feels like lost money.

![Layers that protect against burnout: enough income and a buffer at the base, then sensible prices so you don’t need too many hours, clear working hours and boundaries, regular breaks and holidays, and support from people you trust at the top.](/lesson-images/freelancing-level-2/burnout-protection.svg)

Practical steps:

- **Set working hours** and share them in your welcome pack. Turn off notifications outside them.
- **Plan time off** like a client project: block it in your calendar and tell clients early.
- **Price properly.** Low prices mean too many hours. This is one of the biggest causes of freelancer burnout.
- **Say no** to projects that don't fit, especially when you're full.
- **Talk to someone** if you feel exhausted or negative for weeks: a friend, a peer group or a health professional.

#### 4. Higher-level scams

As you grow and become more visible, scams become more targeted. You learned the basics in Level 1; watch for these too:

| Scam | What it looks like | What to do |
|---|---|---|
| **Payment detail change** | An email "from" a client or supplier says their bank details have changed | Confirm by phone using a number you already have, never one from the email |
| **Overpayment** | A "client" pays too much and asks you to send back the difference | Don't send money back; the original payment may be reversed later |
| **Pay to get the job** | You must buy software, training or equipment from them first | Real clients don't charge you to work for them |
| **Fake agency interview** | A chat-only "interview", then requests for ID documents, bank logins or fees | Check the company independently; never share logins |
| **Malicious files** | A "brief" sent as an unusual file or a password-protected archive | Don't open unexpected files; ask for the brief in a normal document or in the message |
| **Free-work fishing** | Several "applicants" asked to do a big unpaid test on the same task | Offer a small paid test or show existing samples |

![A scam email pretending to be from BrightPath, asking Amara to send a refund to new bank details urgently. Amara replies that she will confirm by phone using the number she already has, and the real BrightPath contact confirms they never sent it.](/lesson-images/freelancing-level-2/invoice-redirect.svg)

Notice the warning signs: **urgency**, **new bank details** and money flowing **from you** to them. Amara confirmed using a contact she already had. Her security habits from Level 1 (strong unique passwords, multi-factor authentication and caution with links) protect her email account, which is where many of these attacks start.

#### 5. AI and a changing market

AI tools are changing what clients pay for. Tasks that AI does quickly and cheaply, like basic blog posts or simple translations, are becoming lower-priced. Amara saw this with her blog-writing clients.

What clients still value highly:

- **Understanding their business** and asking the right questions.
- **Judgement**: knowing what's safe, accurate and appropriate.
- **Putting things together**: connecting tools, processes and people so they actually work.
- **Responsibility**: someone who will fix it if it goes wrong.
- **Relationships and trust.**

Stay ahead by:

- **Moving up from tasks to outcomes**: from "I write posts" to "I help clinics fill appointment slots".
- **Learning regularly**: block two or three hours a week to try new tools and techniques.
- **Reviewing your position every year**, as you did in Module 1.

#### 6. Try it yourself

1. Draw your planned income by source and check no client is above 30%.
2. Write three boundaries you'll keep (working hours, response times, days off).
3. Write your rule for checking any request to change payment details.
4. Write one way your service could move from a task to an outcome.

#### 7. Learn more

- [World Health Organization: Burn-out an occupational phenomenon](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases)
- [NCSC: Phishing scams](https://www.ncsc.gov.uk/collection/phishing-scams): spotting and reporting suspicious messages
- [NCSC: Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online)
- [Investopedia: Emergency fund](https://www.investopedia.com/terms/e/emergency_fund.asp)
- [Freelancers Union: Resources](https://www.freelancersunion.org/resources/)`,
          lecture_notes: `#### Key points
- Diversify clients (none above about 25% to 30%), sources, income types and industries; Amara’s plan cuts BrightPath to 30%.
- Reduce platform risk: follow the rules, keep your own records and build presence beyond one platform.
- The WHO describes burn-out by exhaustion, mental distance or negativity, and reduced effectiveness.
- Protect yourself with a buffer, proper prices, boundaries, planned breaks and support.
- Watch for payment-detail changes, overpayment, pay-to-work, fake interviews, malicious files and free-work fishing.
- AI makes some tasks cheaper; move from tasks to outcomes, keep learning and review your position yearly.

#### Words to know
- **Diversification:** spreading income across clients, sources and types to reduce risk.
- **Platform risk:** the danger of depending on one platform’s rules and ranking.
- **Burn-out:** exhaustion and negativity caused by chronic work stress that isn’t managed.
- **Payment redirection scam:** a fake request to send money to new bank details.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_06_03',
          section_id: 'sec_f2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of marketing, diversification, burnout and scams.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_f2_41',
              lesson_id: 'les_f2_06_03',
              question: 'What are the parts of the simple marketing cycle in this course?',
              options: [
                'Tools, prompts, templates and downloads',
                'Position, proof, content, referrals and partners, then conversations and pipeline',
                'Invoices, reminders, payments, taxes, receipts and yearly accounts',
                'Discounts, paid adverts, cold calls, special offers, contracts and loyalty rewards',
              ],
              position: 1,
            },
            {
              id: 'q_f2_42',
              lesson_id: 'les_f2_06_03',
              question: 'Which profile headline is most likely to attract Amara’s ideal clients?',
              options: [
                'AI chatbots for clinics and service businesses | Answer questions and take bookings 24/7',
                'AI expert using many tools | Certified in the newest models | Fast, cheap and available',
                'Writer, designer, developer and more',
                'Freelancer | Hardworking and reliable | Available for any project, any size, any time of day',
              ],
              position: 2,
            },
            {
              id: 'q_f2_43',
              lesson_id: 'les_f2_06_03',
              question: 'What is a marketing partner for a freelancer?',
              options: [
                'A business that serves the same clients without competing',
                'A competitor who copies your prices and offers the same services',
                'A platform that ranks your profile',
                'A client who pays the highest rate and refers no one else to you',
              ],
              position: 3,
            },
            {
              id: 'q_f2_44',
              lesson_id: 'les_f2_06_03',
              question: 'In Amara’s year-two plan, what share of income comes from BrightPath?',
              options: [
                '43.75%',
                '50%',
                '10%',
                '30%',
              ],
              position: 4,
            },
            {
              id: 'q_f2_45',
              lesson_id: 'les_f2_06_03',
              question: 'According to the World Health Organization, which is one of the signs of burn-out?',
              options: [
                'Using project management tools',
                'Working with international clients',
                'Feeling exhausted',
                'Earning more than last year',
              ],
              position: 5,
            },
            {
              id: 'q_f2_46',
              lesson_id: 'les_f2_06_03',
              question: 'An email says a client’s bank details have changed and asks for urgent payment. What should you do?',
              options: [
                'Pay quickly to keep the client happy, then check with them by phone later on',
                'Reply to the same email asking whether it is genuine, then pay if they say yes',
                'Click the link to check the new account',
                'Confirm by phone using a number you already have before sending anything',
              ],
              position: 6,
            },
            {
              id: 'q_f2_47',
              lesson_id: 'les_f2_06_03',
              question: 'A “client” overpays you and asks you to send back the difference. What is the risk?',
              options: [
                'You will pay too much tax on the payment and have to claim it back at the end of the year',
                'The original payment may be reversed later, so you lose the money you sent',
                'There is no risk if the amount is small',
                'The platform will raise your fees because the payment was larger than your usual price',
              ],
              position: 7,
            },
            {
              id: 'q_f2_48',
              lesson_id: 'les_f2_06_03',
              question: 'How can a freelancer stay valuable as AI makes some tasks cheaper?',
              options: [
                'Lower prices on every task to match AI tools, and take on as many small jobs as possible',
                'Avoid using AI tools completely, so clients know every word was written by hand',
                'Move from selling tasks to delivering outcomes, and keep learning',
                'Offer more tasks at the same old price',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_f2_07',
      course_id: 'crs_freelancing_level2_72',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_f2_07_01',
          section_id: 'sec_f2_07',
          title: '7.1 Capstone: a 12-month growth plan',
          type: 'article',
          summary: 'Where you are, position, offers, an income plan that adds up, pipeline, delivery, money, risks and milestones.',
          implementation_tip: 'Make sure your income plan adds up and shows the hours.',
          content: `### Capstone: a 12-month growth plan

You've reviewed a freelance year, set a position and prices, built a pipeline and proposals, set up delivery, contracts and money systems, designed productised and recurring offers, and planned for risks. Now bring it all together into a **12-month growth plan** for Amara, or for your own business.

**Your task:** write a growth plan of about four pages with the nine sections below. Use Amara's numbers if you're new, or your own if you have them. Then check it against the checklist at the end.

#### 1. Where you are now

Summarise your business review from Module 1:

| | Amara |
|---|---|
| Income | $14,400 from 9 clients |
| Effective rate | $12.00 an hour (1,200 hours) |
| Billable rate | $16.74 an hour (860 billable hours) |
| Biggest client | BrightPath, 43.75% |
| Best work | Chatbots for clinics and service businesses |

#### 2. Your position

One or two sentences: who you serve, the problem you solve, the result, and your proof.

#### 3. Your offers and prices

List your offer ladder with prices and what each includes:

- Starter: $450 (fixed scope, 5 working days)
- Standard: $1,200 (three-option proposals: $800, $1,200 or $1,800)
- Custom: priced on value
- Support plan: $150 a month
- BrightPath retainer: $600 a month for up to 25 hours
- Hourly work for existing small clients: $20 an hour

#### 4. Your income plan

![Amara’s year-two income plan as a table: the BrightPath retainer $7,200 for about 300 hours, 12 Starter packages $5,400 for about 144 hours, 4 custom projects $4,800 for about 200 hours, support plans $4,500 for about 60 hours, and other work $2,100 for about 105 hours. Total $24,000 for about 809 billable hours.](/lesson-images/freelancing-level-2/income-plan.svg)

How the support plans add up: Kora Clinic pays $150 × 12 months = $1,800, and two new plans start in April, so 2 × $150 × 9 months = $2,700. Together, **$4,500**.

The plan reaches **$24,000** in about **809 billable hours**, an average of about **$29.67 an hour**, comfortably above her $24 target. That leaves room for slower months, a holiday, learning time, or projects that take longer than planned.

#### 5. Your pipeline and marketing plan

- **Lead target:** at her 10% conversion rate, 16 new project clients (12 Starters and 4 custom) need about **160 leads** over the year, about **13 a month**.
- **Sources:** referrals, two web-design partners, one case-study post a week and thoughtful outreach to clinics.
- **Weekly habit:** about 75 minutes of sales and two hours of marketing, as planned in Modules 2 and 6.

#### 6. Delivery systems

List the systems you'll set up: welcome pack, scope template with a "not included" list, change note template, quality and safety checklist, AI rules, handover guide, testimonial request, and a subcontractor brief and agreement.

#### 7. Money and legal

- Updated contract with acceptance, IP, kill fee and confidentiality clauses.
- 50% deposits on projects; retainers and support plans paid at the start of each month.
- Invoice template and reminder plan.
- Income, tax, pay and buffer pots; buffer of ₦1,350,000 (three months) by year end.
- A meeting with an accountant about registration and records.

#### 8. Risks and how you'll handle them

| Risk | Plan |
|---|---|
| BrightPath ends the retainer | Keep them at or below 30%; 30 days' notice; buffer; pipeline always active |
| Too much work, burnout | Working hours, planned holidays, subcontract builds, raise prices when full |
| Platform account problem | Most clients now direct; records saved; follow platform rules |
| Payment scams | Confirm any change of payment details by phone using a known number |
| AI makes chatbot builds cheaper | Sell outcomes (staff time saved), safety expertise and ongoing support |

#### 9. Milestones for the year

![Amara’s milestones for year two: January, new prices and Starter launched; March, contract and money system updated; April, two new support plans; June, first subcontracted project; September, three-month buffer reached; December, $24,000 earned and plan reviewed.](/lesson-images/freelancing-level-2/year-milestones.svg)

Track progress every month on a simple dashboard:

![Amara’s growth dashboard at the end of June: $11,400 earned against a half-year target of $12,000, $1,050 of recurring monthly income, BrightPath at 32% of income so far, and 7 new clients. A line shows income rising month by month and bars compare income by source.](/lesson-images/freelancing-level-2/growth-dashboard.svg)

At the half-year point, Amara is slightly behind on income ($11,400 against $12,000) and BrightPath is 32% ($3,600 of $11,400), just over her limit. Her response: two extra Starter sales in July and a push for one more custom project, which bring both numbers back on track.

#### Your growth plan checklist

Before you finish, check that your plan:

- [ ] Starts from real numbers: income, effective rate, billable rate and client concentration.
- [ ] States a clear position with proof.
- [ ] Lists offers and prices, including at least one productised or recurring offer.
- [ ] Shows an income plan that adds up, with estimated hours.
- [ ] Has a lead target and a weekly sales and marketing habit.
- [ ] Lists delivery systems and AI rules, including data protection.
- [ ] Covers contracts, deposits, invoices, a money system, a buffer and tax records.
- [ ] Names your top risks with a plan for each.
- [ ] Has milestones and a monthly way to track progress.

#### Learn more

- [GOV.UK: Write a business plan](https://www.gov.uk/write-business-plan): free templates
- [U.S. SBA: Write your business plan](https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan)
- [Investopedia: Break-even analysis](https://www.investopedia.com/terms/b/breakevenanalysis.asp)
- [Freelancers Union: Resources](https://www.freelancersunion.org/resources/)`,
          lecture_notes: `#### Key points
- The growth plan has nine sections: where you are, position, offers and prices, income plan, pipeline and marketing, delivery, money and legal, risks and milestones.
- Amara’s income plan: $24,000 in about 809 billable hours (≈ $29.67 an hour), with BrightPath at 30%.
- Support plans: $1,800 (Kora all year) + $2,700 (two plans from April) = $4,500.
- 16 new project clients at 10% conversion need about 160 leads a year, about 13 a month.
- Track income, recurring income, client concentration and new clients monthly, and adjust early.

#### Words to know
- **Growth plan:** a written plan for the next 12 months of your business.
- **Milestone:** a target with a date.
- **Dashboard:** a one-page view of the numbers you track.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_f2_07_02',
          section_id: 'sec_f2_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big picture, module-by-module summary, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes first.',
          content: `### Course review and final test preparation

You've covered a lot. This lesson pulls it together, gives you ten self-test questions and some tips for the final test.

#### 1. The big picture

![The course in one picture: review and position, price for growth, win better clients, deliver like a pro, manage money and legal, scale beyond your hours, and stay sustainable.](/lesson-images/freelancing-level-2/big-picture.svg)

#### 2. Module by module

| Module | The ideas to remember |
|---|---|
| **1. From gigs to a business** | Effective rate = income ÷ all hours; client concentration; position = who, problem, result, proof; target rate = goal ÷ billable hours; hourly, fixed and value pricing; three options; retainers; rate rises with notice |
| **2. Winning better clients** | Referrals, partners, content and thoughtful outreach; a pipeline with next steps; conversion rates (40 → 12 → 8 → 4 = 10%); discovery calls; red flags; proposal structure; follow-ups; handling price objections |
| **3. Delivering like a pro** | Contract and deposit first; welcome pack and kick-off; clear scope with "not included"; milestones and payments; change notes; weekly updates; checklists; responsible AI use; handover; testimonials and case studies |
| **4. Money and legal** | Contract clauses: acceptance, IP, kill fee, confidentiality, liability; IP passes on full payment; existing tools stay yours; AI and copyright; NDAs; disputes step by step; invoices and reminders; total cost of payments; cash flow; money pots; buffer; tax records |
| **5. Scaling beyond your hours** | Productised services (fixed scope, price, timeline); offer ladders; recurring income; support plans at handover; do, delegate, automate or drop; subcontractor margins and agreements; you stay responsible |
| **6. Sustainable and resilient** | The marketing cycle; profile and content; partners; measuring sources; diversification (no client above about 30%); platform risk; burnout and boundaries; targeted scams; moving from tasks to outcomes |

#### 3. Ten self-test questions

Try these without your notes, then check your answers against the lessons.

1. A freelancer earns $18,000 in 1,500 total hours, 1,000 of them billable. What are the effective and billable rates?
2. What three questions does a position answer?
3. A tool saves a client 5 hours a week at $10 an hour. What is it worth in a year, and how long would a $1,300 price take to pay back?
4. Name four stages of a sales pipeline.
5. What should a strong proposal include?
6. What three things does a good change note do?
7. What is a common way to handle IP in client work?
8. Why compare payment options by total cost?
9. What makes a service productised?
10. Name three signs of a payment detail scam.

*Answers: 1. $12.00 effective and $18.00 billable. 2. Who you serve, what problem you solve and why you. 3. $2,600 a year; 26 weeks. 4. For example: lead, contacted, call booked, proposal sent, won or lost. 5. Situation, goal, approach, options, timeline, why you and next step. 6. Says yes to the idea, states the price and time impact, and asks for written approval. 7. The client owns the final deliverables once paid in full; you keep your existing tools and templates. 8. Because exchange-rate margins can cost more than fees. 9. A fixed scope, price and timeline, sold repeatedly. 10. For example: urgency, new bank details, and a request to send money, often by email only.*

#### 4. Tips for the final test

- **Read every option** before choosing. Several may sound reasonable; pick the best one.
- **Do the sums** on paper when a question has numbers. Most are simple division or multiplication.
- **Think like a business owner**: the best answer usually protects the relationship, your time and your income together.
- **Flag and move on** if you're stuck, then come back.
- You need **at least 21 out of 30** to pass, and you can retake the test.

#### 5. What next?

- Put your growth plan into action, starting with one change this week.
- Review your numbers every month and your position every year.
- Related courses: [No-Code AI Automation](/courses/no-code-ai-automation) to automate your admin, and [Business Communication and Presentations with AI](/courses/business-communication-and-presentations) for proposals and calls.

Good luck with the final test, and with your business.`,
          lecture_notes: `#### Key points
- The course path: review and position, price for growth, win better clients, deliver like a pro, money and legal, scale and stay resilient.
- Practise the sums: effective and billable rates, value and payback, conversion rates, margins and buffers.
- The best test answers usually protect the relationship, your time and your income together.
- You need 21 out of 30 to pass, and you can retake the test.

#### Words to know
- **Self-test:** questions you answer without notes to check what you remember.
- **Payback period:** how long a client takes to earn back what they paid.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
