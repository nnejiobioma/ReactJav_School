import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced AI for Project and Operations Management: Portfolios, Delivery Control and Operational Excellence. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_PM_ADVANCED_COURSE: Course = {
  id: 'crs_ai_pm_advanced_82',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced AI for Project and Operations Management: Portfolios, Delivery Control and Operational Excellence',
  slug: 'advanced-ai-for-project-and-operations-management',
  description: 'For project and operations leads ready to run bigger work with AI and numbers. Choose projects with business cases, net present value and payback; set measurable benefits and OKRs; plan with critical paths and three-point estimates; mix plan-driven and agile delivery; control cost and schedule with earned value; quantify risk with expected value and simulation; find bottlenecks with Little’s law; cut errors with Lean, Six Sigma and control charts; check forecast accuracy; set safety stock and capacity; put AI agents into operations with people in control; and lead change. Ends with a costed operations plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Advanced',
  outcome_hook: 'Run bigger projects and smoother operations with AI and numbers you can defend.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Business Cases & Portfolio Choices',
    'Benefits & OKRs',
    'Critical Path & Three-Point Estimates',
    'Earned Value Management',
    'Quantified Risk & Simulation',
    'Flow, Bottlenecks & Lean Six Sigma',
    'Forecasting, Inventory & Capacity',
    'AI Agents in Operations & Change',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/advanced-ai-for-project-and-operations-management.svg',
  is_published: true,
  created_at: '2027-01-20T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_pm_advanced_82',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_p3_00',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_p3_00_00',
          section_id: 'sec_p3_00',
          title: 'Course guide: Advanced AI for Project and Operations Management',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start your operations plan file now; each lesson adds a page.',
          content: `### Welcome to Advanced AI for Project and Operations Management

In [AI for Project and Operations Management](/courses/ai-for-project-and-operations-management) you learned to use AI for everyday project and operations work: scoping, plans, meetings, status reports, risk registers, procedures, operations data and simple automation.

This **advanced** course is for **running bigger work with numbers you can defend**: choosing which projects to do, planning and controlling them, quantifying risk, making operations flow, forecasting and planning capacity, putting AI agents to work safely and leading people through change.

![From the beginner course to the advanced course: drafting plans with AI becomes critical paths with three-point estimates; status reports become earned value; risk registers become expected values and simulation; reading operations data becomes control charts, forecasts and safety stock.](/lesson-images/advanced-ai-for-project-and-operations-management/basic-to-advanced.svg)

#### 1. What you'll be able to do by the end

- Choose projects with **business cases**, **net present value** and **payback**, and set measurable **benefits** and **OKRs**.
- Plan with the **critical path** and **three-point estimates**, and mix plan-driven and **agile** delivery.
- Control cost and schedule with **earned value**.
- Quantify risk with **expected monetary value** and **simulation**.
- Find **bottlenecks** with Little's law and cut errors with **Lean**, **Six Sigma** and **control charts**.
- Measure **forecast accuracy** and set **safety stock** and **capacity**.
- Put **AI agents** into operations with people in control, and **lead change**.
- Bring it together in a **costed operations plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. AI for Project and Operations Management, or experience running projects or operations |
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

**What you should know first.** You should know how a project plan, a status report and a risk register work, and have used an AI assistant at work. You should know that AI can be confidently wrong, especially with numbers. No coding is needed; every calculation is shown step by step, and a spreadsheet is enough.

**A running example.** In the beginner course you met **Kwame**, an operations manager at a food distributor in Kumasi, Ghana. Two years later he's **Head of Operations** at the company, which we'll call **Kumasi Fresh Foods**:

| | Then | Now |
|---|---|---|
| **Role** | Operations manager | Head of Operations, leading projects too |
| **Sites** | One warehouse | A Kumasi warehouse and a Tamale depot, with an Accra cold store planned |
| **Fleet** | 25 vans | **40** delivery vans |
| **Revenue** | Smaller | About **GH₵ 85 million** a year |

(Kwame and Kumasi Fresh Foods are made up. Money is in Ghanaian cedis, GH₵.)

**Rules in this course.** Kumasi Fresh works in Ghana, so you'll meet Ghana's **Data Protection Act, 2012 (Act 843)**. You'll also see widely used guidance such as the UK government's Green Book for business cases. Rules and good practice differ by country; check the rules where you work.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Choosing the work** | Business cases and portfolio choices; benefits and OKRs | About 2 hours |
| **2. Planning complex work** | Critical path and three-point estimates; agile and hybrid delivery | About 2 hours |
| **3. Controlling delivery** | Earned value; quantified risk and simulation | About 2 hours |
| **4. Operational excellence** | Flow and bottlenecks; Lean, Six Sigma and control charts | About 2 hours |
| **5. Planning operations** | Forecast accuracy; inventory and capacity | About 2 hours |
| **6. Automation and change** | AI agents in operations; leading change and the PMO | About 2 hours |
| **7. Capstone and final test** | A costed operations plan, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 2 hours 30 minutes |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 2 hours |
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

- A computer with a web browser and a spreadsheet.
- An AI assistant your organisation allows. A free plan is enough to follow along; **never paste staff or customer personal data into an unapproved tool**.
- Ideally, real numbers from your work: project budgets, task estimates, order volumes, error counts and forecasts.
- A document for your **operations plan file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** every lesson can be followed with a free AI assistant, a free spreadsheet and the free official guidance linked in each lesson.

#### 6. Related ReactJav courses

- [AI for Project and Operations Management](/courses/ai-for-project-and-operations-management): the beginner course.
- [Project Management Basics: Agile and Scrum](/courses/project-management-basics): plans, Agile and Scrum.
- [Excel and Google Sheets Level 2](/courses/excel-and-google-sheets-level-2): the spreadsheet skills behind the calculations.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): operations dashboards.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- This course is about running bigger work with numbers you can defend: choosing projects, planning, controlling, quantifying risk, operations flow, forecasting, capacity, AI agents and change.
- You need the beginner course or project or operations experience; a spreadsheet is enough, and no coding is needed.
- The running example is Kwame, Head of Operations at Kumasi Fresh Foods: a Kumasi warehouse, a Tamale depot, 40 vans, about GH₵ 85 million a year and a planned Accra cold store.
- Ghana’s Data Protection Act, 2012 (Act 843) applies; check the rules where you work.

#### Words to know
- **Head of Operations:** the person responsible for warehouses, deliveries and the processes behind them.
- **Cold store:** a refrigerated warehouse for chilled and frozen food.
- **Operations plan file:** the document you build through the course, ending in the capstone.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_p3_00_01',
          section_id: 'sec_p3_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_pre_1',
              lesson_id: 'les_p3_00_01',
              question: 'What does net present value (NPV) tell you about a project?',
              options: [
                'The date the project will finish, worked out from the critical path and the size of the team',
                'Whether its future benefits, valued in today’s money, are worth more than its cost',
                'How popular the project is with staff and customers, measured with a survey before the project starts',
                'How many people work on it',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_p3_pre_2',
              lesson_id: 'les_p3_00_01',
              question: 'What is the critical path in a project schedule?',
              options: [
                'The longest chain of dependent tasks, which sets the earliest finish date',
                'The shortest route through the plan',
                'The tasks the project manager likes best, which are always done first whatever their dependencies are',
                'The list of the most expensive tasks in the project, sorted from the highest cost to the lowest',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_p3_pre_3',
              lesson_id: 'les_p3_00_01',
              question: 'In earned value management, what does a cost performance index below 1 mean?',
              options: [
                'The project is under budget and can safely spend more money',
                'The project has finished',
                'The work done has cost more than planned',
                'The project is ahead of schedule and the team can take a break',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_p3_pre_4',
              lesson_id: 'les_p3_00_01',
              question: 'What is expected monetary value for a risk?',
              options: [
                'Its probability multiplied by its cost if it happens',
                'The total project budget',
                'Its cost if it happens, ignoring how likely it is to happen at all',
                'The yearly cost of the software the team uses to keep its risk register',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_p3_pre_5',
              lesson_id: 'les_p3_00_01',
              question: 'What is a bottleneck in a process?',
              options: [
                'The first step in any process',
                'The slowest step, which limits how much the whole process can produce',
                'The fastest step in the process, which finishes its work well before the others',
                'A step that has been fully automated with AI, so that no person needs to check it any more',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_p3_pre_6',
              lesson_id: 'les_p3_00_01',
              question: 'What does a control chart help you see?',
              options: [
                'Who is responsible for each task in the project and when each of them is due to finish',
                'Which customers are the most profitable, ranked by the total value of the orders they placed last year',
                'The budget for next year',
                'Whether changes in a process are normal variation or a sign that something has changed',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_p3_pre_7',
              lesson_id: 'les_p3_00_01',
              question: 'What is safety stock?',
              options: [
                'Stock kept in a locked room so that only managers can take it out and give it to customers',
                'Stock that is never sold',
                'Stock that has been damaged in the warehouse and is waiting to be returned',
                'Extra stock held to cover uncertain demand and delivery times',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_p3_pre_8',
              lesson_id: 'les_p3_00_01',
              question: 'Should an AI agent approve large payments in operations without a person checking?',
              options: [
                'Yes, as long as the amounts are round numbers and the supplier has been paid at least once before',
                'Yes, if it saves time',
                'No; set approval limits and keep people in control of important decisions',
                'Yes, because AI agents never make mistakes once they have been set up correctly by the supplier',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_01',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 1: Choosing the work',
      position: 2,
      lessons: [
        {
          id: 'les_p3_01_01',
          section_id: 'sec_p3_01',
          title: '1.1 Business cases and portfolio choices',
          type: 'article',
          summary: 'Payback, net present value, value per cedi and strategy.',
          implementation_tip: 'Test what happens if benefits are lower.',
          content: `### Business cases and portfolio choices

Kumasi Fresh has **GH₵ 3,000,000** to invest this year. Three projects are competing for it, and together they cost GH₵ 3,600,000. Kwame has to recommend which to do, with numbers the owners can trust.

#### 1. The three candidates

![Three candidate projects: an Accra cold store costing GH₵ 2,400,000 with benefits of GH₵ 900,000 a year; route planning software costing GH₵ 300,000 with fuel and time savings of GH₵ 240,000 a year; and a warehouse management system upgrade costing GH₵ 900,000 with benefits of GH₵ 350,000 a year.](/lesson-images/advanced-ai-for-project-and-operations-management/projects.svg)

#### 2. Payback: simple, but limited

**Payback** = cost ÷ yearly benefit:

- Cold store: 2,400,000 ÷ 900,000 ≈ **2.7 years**.
- Route software: 300,000 ÷ 240,000 = **1.25 years**.
- Warehouse system: 900,000 ÷ 350,000 ≈ **2.6 years**.

Payback is easy to explain, but it ignores everything after the money comes back, and it treats a cedi in five years as worth the same as a cedi today.

#### 3. Net present value: money over time

Money later is worth less than money now, especially in Ghana, where borrowing is expensive. Kumasi Fresh uses a **discount rate of 20%** a year. Over five years, GH₵ 1 a year is worth about **GH₵ 2.99** today (the "annuity factor").

**Net present value (NPV)** = benefits in today's money − cost:

![Net present value over five years at 20%: route planning software GH₵ 417,747; Accra cold store GH₵ 291,551; warehouse system upgrade GH₵ 146,714.](/lesson-images/advanced-ai-for-project-and-operations-management/npv.svg)

| Project | Benefits today (× 2.99) | − Cost | **NPV** |
|---|---|---|---|
| Route software | GH₵ 717,747 | GH₵ 300,000 | **GH₵ 417,747** |
| Cold store | GH₵ 2,691,551 | GH₵ 2,400,000 | **GH₵ 291,551** |
| Warehouse system | GH₵ 1,046,714 | GH₵ 900,000 | **GH₵ 146,714** |

All three are worth doing (NPV above zero), but the **small** project creates the most value per cedi. Value per cedi (NPV ÷ cost) is 1.39 for route software, 0.12 for the cold store and 0.16 for the warehouse system.

#### 4. Strategy matters too

The cold store has a lower return per cedi, but it opens **a new market**: chilled and frozen food for Accra's supermarkets and hotels, which competitors are already chasing. The owners want that. So Kwame recommends:

- **Route software** (GH₵ 300,000): best value, quick payback.
- **Cold store** (GH₵ 2,400,000): strategic, positive NPV.
- Total GH₵ 2,700,000, leaving GH₵ 300,000 for risk contingency (Lesson 3.2). The **warehouse system** waits until next year.

#### 5. Where AI helps, and where it doesn't

- **Helps:** building the NPV spreadsheet, explaining it in plain words, and testing "what if" cases: what if cold store benefits are 30% lower? (NPV becomes about −GH₵ 516,000, so the case depends heavily on the benefit estimate.)
- **Doesn't:** inventing benefit numbers. Every benefit comes from Kumasi Fresh's data or signed customer interest, with assumptions written down.

#### 6. Try it yourself

1. List two or three projects competing for your budget.
2. Work out payback and NPV for each, with a discount rate your finance team agrees.
3. Test what happens if benefits are 30% lower.
4. Write a one-page recommendation that covers value **and** strategy.

#### 7. Learn more

- [UK government: The Green Book (appraisal and evaluation)](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government): how governments build business cases and discount future benefits
- [Investopedia: Net present value](https://www.investopedia.com/terms/n/npv.asp)
- [Investopedia: Payback period](https://www.investopedia.com/terms/p/paybackperiod.asp)
- [Bank of Ghana](https://www.bog.gov.gh/): interest rates that affect your discount rate`,
          lecture_notes: `#### Key points
- Budget GH₵ 3,000,000; three projects cost GH₵ 3,600,000.
- Payback = cost ÷ yearly benefit: cold store ≈ 2.7 years, route software 1.25 years, warehouse system ≈ 2.6 years. It ignores later benefits and the time value of money.
- At 20% over 5 years the annuity factor is about 2.99. NPV: route software GH₵ 417,747; cold store GH₵ 291,551; warehouse system GH₵ 146,714.
- Value per cedi (NPV ÷ cost): 1.39, 0.12 and 0.16. Strategy also matters: the cold store opens a new market.
- Recommendation: route software plus cold store (GH₵ 2,700,000), GH₵ 300,000 contingency. Test assumptions; never let AI invent benefits.

#### Words to know
- **Business case:** the reasons, costs, benefits and risks that justify a project.
- **Payback period:** how long until a project’s benefits repay its cost.
- **Discount rate:** the yearly rate used to turn future money into today’s value.
- **Net present value (NPV):** future benefits in today’s money minus the cost.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_p3_01_02',
          section_id: 'sec_p3_01',
          title: '1.2 Benefits and OKRs',
          type: 'article',
          summary: 'Benefit owners, objectives and key results, and tracking benefits.',
          implementation_tip: 'Record a baseline before you start.',
          content: `### Benefits and OKRs

A project isn't finished when the building opens. It's finished when the **benefits** arrive. Many projects deliver on time and then quietly fail to deliver what they promised, because nobody measured.

#### 1. Where the cold store's benefits come from

Kwame breaks the GH₵ 900,000 a year into pieces he can measure:

![Where the cold store’s GH₵ 900,000 a year of benefits come from: new chilled sales margin GH₵ 540,000 and less spoilage GH₵ 360,000.](/lesson-images/advanced-ai-for-project-and-operations-management/benefits.svg)

- **Less spoilage.** Kumasi Fresh moves about GH₵ 1,200,000 of chilled stock a month and loses **4%** (GH₵ 48,000) to spoilage. With proper cold storage it expects **1.5%** (GH₵ 18,000): a saving of GH₵ 30,000 a month, **GH₵ 360,000** a year.
- **New chilled sales.** About GH₵ 45,000 a month of extra margin from Accra supermarkets and hotels: **GH₵ 540,000** a year.

Each benefit has a **benefit owner**: the sales manager for new sales, and the warehouse manager for spoilage. They're responsible for making it happen and reporting it.

#### 2. OKRs: aims you can measure

**OKRs** (objectives and key results) turn the project into clear aims:

> **Objective:** Become Accra's most reliable supplier of chilled food.
>
> - **KR1:** On-time chilled deliveries from 85% to **95%**.
> - **KR2:** Chilled spoilage from 4% to **1.5%**.
> - **KR3:** Chilled sales of **GH₵ 600,000** a month by month 12.

Good key results are **numbers with a date**, not tasks ("install the fridges" is a task, not a result).

#### 3. Benefits realisation: tracking after go-live

![Benefits realisation steps: set a baseline before the project; agree a target and an owner; track monthly after go-live; compare with the business case; act if benefits fall short.](/lesson-images/advanced-ai-for-project-and-operations-management/benefit-track.svg)

1. **Baseline:** measure spoilage and on-time delivery **before** the project, so improvement can be proven.
2. **Target and owner** for each benefit.
3. **Track monthly** after go-live, from the warehouse and sales systems.
4. **Compare** with the business case.
5. **Act** if benefits fall short, for example retraining staff on cold-chain handling.

#### 4. Where AI helps

- Drafting OKRs from the business case. Then check that each key result is measurable and not a task.
- Pulling monthly numbers into a benefits report and flagging gaps.
- Spotting **double counting**: if the route software also claims to cut spoilage, the two projects mustn't both count the same saving.

#### 5. Try it yourself

1. Break one project's benefits into measurable pieces, each with an owner.
2. Write one objective with three key results.
3. Record a baseline for each before the project starts.
4. Plan a monthly benefits report for after go-live.

#### 6. Learn more

- [What Matters: What is an OKR?](https://www.whatmatters.com/faqs/okr-meaning-definition-example): objectives and key results explained
- [UK government: Project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard): includes benefits management
- [UK government: The Green Book](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government)`,
          lecture_notes: `#### Key points
- Cold store benefits: less spoilage (4% → 1.5% of GH₵ 1,200,000 a month = GH₵ 30,000 a month, GH₵ 360,000 a year) and new chilled margin (GH₵ 45,000 a month, GH₵ 540,000 a year): GH₵ 900,000 in total.
- Every benefit has an owner who is responsible for it.
- OKR: an objective plus key results that are numbers with dates, not tasks.
- Benefits realisation: baseline, target and owner, monthly tracking, compare with the case, act on gaps.
- Watch for double counting between projects.

#### Words to know
- **Benefit owner:** the person responsible for making a benefit happen and reporting it.
- **OKR:** an objective with measurable key results.
- **Baseline:** the measurement before a change, used to prove improvement.
- **Benefits realisation:** tracking and delivering a project’s benefits after it is delivered.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_01_03',
          section_id: 'sec_p3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_01',
              lesson_id: 'les_p3_01_03',
              question: 'A project costs GH₵ 600,000 and saves GH₵ 200,000 a year. What is its payback period?',
              options: [
                '2 years',
                '4 years',
                '3 years',
                '1.5 years',
              ],
              position: 1,
            },
            {
              id: 'q_p3_02',
              lesson_id: 'les_p3_01_03',
              question: 'What is a weakness of the payback period?',
              options: [
                'It only works for small projects that cost less than one million cedis in total',
                'It is too hard to calculate',
                'It needs special software that most small businesses cannot afford to buy',
                'It ignores benefits after payback and the time value of money',
              ],
              position: 2,
            },
            {
              id: 'q_p3_03',
              lesson_id: 'les_p3_01_03',
              question: 'At 20% over 5 years the annuity factor is about 2.99. Benefits are GH₵ 240,000 a year. What are they worth today?',
              options: [
                'GH₵ 240,000',
                'GH₵ 1,200,000',
                'About GH₵ 717,700',
                'About GH₵ 480,000',
              ],
              position: 3,
            },
            {
              id: 'q_p3_04',
              lesson_id: 'les_p3_01_03',
              question: 'Benefits are worth GH₵ 717,747 today and the cost is GH₵ 300,000. What is the NPV?',
              options: [
                'GH₵ 300,000',
                'GH₵ 1,017,747',
                'GH₵ 717,747',
                'GH₵ 417,747',
              ],
              position: 4,
            },
            {
              id: 'q_p3_05',
              lesson_id: 'les_p3_01_03',
              question: 'Why does Kwame still recommend the cold store despite its lower value per cedi?',
              options: [
                'Because it is the cheapest of the three projects and leaves the most money for the others',
                'It is strategic, opening a new market, and its NPV is still positive',
                'Because it has the fastest payback of the three projects, at well under two years',
                'Because AI chose it',
              ],
              position: 5,
            },
            {
              id: 'q_p3_06',
              lesson_id: 'les_p3_01_03',
              question: 'Chilled stock of GH₵ 1,200,000 a month loses 4%. How much is lost a month?',
              options: [
                'GH₵ 48,000',
                'GH₵ 4,800',
                'GH₵ 480,000',
                'GH₵ 18,000',
              ],
              position: 6,
            },
            {
              id: 'q_p3_07',
              lesson_id: 'les_p3_01_03',
              question: 'Which is a good key result?',
              options: [
                'Install the fridges',
                'Chilled spoilage from 4% to 1.5% by month 12',
                'Work hard on the cold store and make sure everyone knows it matters',
                'Have more meetings about chilled food with the sales and warehouse teams',
              ],
              position: 7,
            },
            {
              id: 'q_p3_08',
              lesson_id: 'les_p3_01_03',
              question: 'Why record a baseline before a project starts?',
              options: [
                'So improvement can be proven later',
                'Because the law requires every company to record one',
                'Because AI tools need a baseline before they can start working',
                'To make the project longer',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_02',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 2: Planning complex work',
      position: 3,
      lessons: [
        {
          id: 'les_p3_02_01',
          section_id: 'sec_p3_02',
          title: '2.1 Critical path and three-point estimates',
          type: 'article',
          summary: 'Dependencies, the critical path, float and PERT.',
          implementation_tip: 'Ask the people doing the work for three numbers.',
          content: `### Critical path and three-point estimates

The owners ask: **"When will the Accra cold store open?"** An AI assistant drafted a task list in seconds. Now Kwame needs a schedule he can defend, with an honest range.

#### 1. The tasks and their dependencies

![The critical path for the cold store: site preparation 3 weeks, building 10 weeks, refrigeration installation 6 weeks, commissioning 2 weeks and go-live 1 week, 22 weeks in total. The power upgrade and staff hiring run alongside and have spare time.](/lesson-images/advanced-ai-for-project-and-operations-management/network.svg)

| Task | Needs first | Most likely (weeks) |
|---|---|---|
| A. Site preparation | n/a | 3 |
| B. Building | A | 10 |
| C. Refrigeration installation | B | 6 |
| D. Power upgrade | A | 8 |
| E. Commissioning and testing | C and D | 2 |
| F. Hiring and training staff | A | 6 |
| G. Go-live | E and F | 1 |

#### 2. Finding the critical path

Add up each chain of tasks from start to finish:

- A → B → C → E → G: 3 + 10 + 6 + 2 + 1 = **22 weeks**.
- A → D → E → G: 3 + 8 + 2 + 1 = **14 weeks**.
- A → F → G: 3 + 6 + 1 = **10 weeks**.

The longest chain is the **critical path: 22 weeks**. A delay on any task on it delays the opening. The power upgrade has **8 weeks of float** (22 − 14): it can slip 8 weeks without delaying go-live.

#### 3. Three-point estimates

"Most likely" isn't enough. For each task Kwame asks the people doing it for three numbers: **optimistic**, **most likely** and **pessimistic**.

![Three-point estimates for critical tasks in weeks: building optimistic 8, most likely 10, pessimistic 16, expected 10.67; refrigeration 5, 6 and 12, expected 6.83; commissioning 1, 2 and 4, expected 2.17.](/lesson-images/advanced-ai-for-project-and-operations-management/pert.svg)

The **PERT formula**: expected = (optimistic + 4 × most likely + pessimistic) ÷ 6.

- Building: (8 + 40 + 16) ÷ 6 = **10.67 weeks**.
- Refrigeration: (5 + 24 + 12) ÷ 6 = **6.83 weeks**. The units are imported, and port delays can be long.

Using expected durations, the critical path becomes about **24 weeks**, not 22. Pessimistic estimates are usually further from "most likely" than optimistic ones: things go wrong more than they go right.

#### 4. Where AI helps

- Turning a scope into a task list and suggesting dependencies. **Check** with the people who'll do the work; AI often misses local steps such as utility company approvals.
- Calculating paths and float in a spreadsheet.
- Asking "what could make this take longer?" for each task.

**Never** accept AI's durations as facts. They're guesses unless they come from your data or experts.

#### 5. Try it yourself

1. List the tasks and dependencies for one project.
2. Find the critical path and the float on other tasks.
3. Get three-point estimates from the people doing the work.
4. Work out expected durations with the PERT formula.

#### 6. Learn more

- [APM: What is project management?](https://www.apm.org.uk/resources/what-is-project-management/)
- [UK government: Project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard)
- [Investopedia: Monte Carlo simulation](https://www.investopedia.com/terms/m/montecarlosimulation.asp): for ranges, covered in Lesson 3.2`,
          lecture_notes: `#### Key points
- Paths: A-B-C-E-G = 22 weeks (critical); A-D-E-G = 14; A-F-G = 10. Float on the power upgrade = 22 − 14 = 8 weeks.
- A delay on the critical path delays the finish; tasks with float can slip that much without delaying it.
- PERT: expected = (O + 4M + P) ÷ 6. Building (8 + 40 + 16) ÷ 6 = 10.67; refrigeration (5 + 24 + 12) ÷ 6 = 6.83.
- With expected durations the critical path is about 24 weeks.
- AI can draft tasks and dependencies; check with the people doing the work and never accept AI durations as facts.

#### Words to know
- **Dependency:** a task that can’t start until another finishes.
- **Critical path:** the longest chain of dependent tasks, which sets the earliest finish.
- **Float:** how long a task can slip without delaying the project.
- **Three-point estimate:** optimistic, most likely and pessimistic durations.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_02_02',
          section_id: 'sec_p3_02',
          title: '2.2 Agile, hybrid and dependencies',
          type: 'article',
          summary: 'Plan-driven and agile together, Kanban and dependency logs.',
          implementation_tip: 'Handovers are where big work fails.',
          content: `### Agile, hybrid and dependencies

The cold store building is concrete and steel: it needs a fixed plan. But the **warehouse software** and **staff training** for it will change as people learn. Kwame uses **both** approaches, a common mix called **hybrid** delivery.

#### 1. Plan-driven vs agile

![Plan-driven compared with agile: plan-driven suits work with clear, stable requirements and costly changes, such as construction and refrigeration; agile suits work where needs are uncertain and feedback is quick, such as software set-up, training and process changes.](/lesson-images/advanced-ai-for-project-and-operations-management/hybrid.svg)

- **Plan-driven** (sometimes called waterfall): the building, power and refrigeration follow the critical path from Lesson 2.1.
- **Agile:** the software set-up and training run in **two-week sprints**. Each sprint delivers something staff can try, such as the new receiving screen, and their feedback shapes the next sprint.

The two meet at **fixed points**: the software must be ready for commissioning in week 22.

#### 2. Kanban for operations improvement

For day-to-day improvement work, Kwame's team uses a **Kanban board**: To do → Doing → Done, with a **work-in-progress (WIP) limit** of 3 items in "Doing". Limiting WIP means finishing things before starting new ones, so work flows faster (Lesson 4.1 explains why).

#### 3. Managing dependencies between teams

Bigger work fails at the **handovers**:

- The power company must finish its upgrade before commissioning.
- The software supplier needs the receiving process agreed before configuring it.
- HR must hire cold-chain staff in time for training.

Kwame keeps a **dependency log**: what each team needs, from whom, by when, and what happens if it's late. He reviews it weekly.

#### 4. Where AI helps

- **Sprint support:** turning staff feedback into a prioritised list. The product owner still decides.
- **Dependency checks:** "List the outside parties this plan depends on and what each must deliver." Then confirm each one with that party.
- **Meeting summaries** of sprint reviews, checked by a person before they're shared.

#### 5. Try it yourself

1. Split one project into plan-driven parts and agile parts.
2. Set fixed points where they must meet.
3. Set up a Kanban board with a WIP limit for improvement work.
4. Start a dependency log with owners and dates.

#### 6. Learn more

- [Manifesto for Agile Software Development](https://agilemanifesto.org/)
- [The Scrum Guide](https://scrumguides.org/scrum-guide.html): sprints, roles and events
- [Atlassian: What is Kanban?](https://www.atlassian.com/agile/kanban)
- [Atlassian: Working with WIP limits](https://www.atlassian.com/agile/kanban/wip-limits)`,
          lecture_notes: `#### Key points
- Plan-driven suits clear, stable work where changes are costly (building, power, refrigeration); agile suits uncertain work with quick feedback (software set-up, training).
- Hybrid: both, meeting at fixed points (software ready for commissioning in week 22).
- Kanban with a WIP limit (3 in “Doing”) helps finish work before starting more.
- Dependency log: what each team needs, from whom, by when and the impact if late; review weekly.
- AI helps prioritise feedback, list dependencies and summarise meetings; people confirm and decide.

#### Words to know
- **Hybrid delivery:** combining plan-driven and agile approaches in one project.
- **Sprint:** a short, fixed period, often two weeks, that delivers usable work.
- **WIP limit:** the most items allowed in progress at once.
- **Dependency log:** a record of what each team needs from others, and by when.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_02_03',
          section_id: 'sec_p3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_09',
              lesson_id: 'les_p3_02_03',
              question: 'Paths through a plan take 22, 14 and 10 weeks. What is the critical path?',
              options: [
                'The 22-week path',
                'The 10-week path',
                'All three added together, 46 weeks',
                'The 14-week path',
              ],
              position: 1,
            },
            {
              id: 'q_p3_10',
              lesson_id: 'les_p3_02_03',
              question: 'A task is on a 14-week path and the critical path is 22 weeks. How much float does it have?',
              options: [
                '36 weeks',
                '22 weeks',
                '14 weeks',
                '8 weeks',
              ],
              position: 2,
            },
            {
              id: 'q_p3_11',
              lesson_id: 'les_p3_02_03',
              question: 'Using PERT, a task has estimates of 4, 6 and 14 weeks. What is the expected duration?',
              options: [
                '7 weeks',
                '24 weeks',
                '8 weeks',
                '6 weeks',
              ],
              position: 3,
            },
            {
              id: 'q_p3_12',
              lesson_id: 'les_p3_02_03',
              question: 'Why is the PERT expected duration often longer than the most likely estimate?',
              options: [
                'Because people always lie about their estimates to make their own work look easier',
                'Because AI tools change the numbers in the plan without telling anyone in the project team',
                'Pessimistic estimates are usually further away than optimistic ones',
                'Because PERT adds a week',
              ],
              position: 4,
            },
            {
              id: 'q_p3_13',
              lesson_id: 'les_p3_02_03',
              question: 'Which work suits a plan-driven approach?',
              options: [
                'Setting up new software screens',
                'Building a cold store',
                'Improving training from staff feedback',
                'Trying new ways of picking orders',
              ],
              position: 5,
            },
            {
              id: 'q_p3_14',
              lesson_id: 'les_p3_02_03',
              question: 'What does a work-in-progress limit do?',
              options: [
                'Stops all new requests from being accepted, permanently',
                'Limits how many people can join the team at any one time',
                'Sets the project budget',
                'Makes the team finish work before starting more',
              ],
              position: 6,
            },
            {
              id: 'q_p3_15',
              lesson_id: 'les_p3_02_03',
              question: 'What should a dependency log record?',
              options: [
                'Only the names and phone numbers of the people in each team working on the project',
                'The project’s total budget',
                'What each team needs, from whom, by when and the impact if late',
                'The colours used in the weekly status reports, so every team presents its work in the same way',
              ],
              position: 7,
            },
            {
              id: 'q_p3_16',
              lesson_id: 'les_p3_02_03',
              question: 'AI suggests task durations for a new project. How should Kwame treat them?',
              options: [
                'As exact facts',
                'As guesses to check with the people doing the work',
                'As legally binding dates that the contractors must meet or pay a penalty',
                'As the final plan, to be shared with the owners straight away',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_03',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 3: Controlling delivery',
      position: 4,
      lessons: [
        {
          id: 'les_p3_03_01',
          section_id: 'sec_p3_03',
          title: '3.1 Earned value: cost and schedule together',
          type: 'article',
          summary: 'Planned value, earned value, actual cost, CPI, SPI and EAC.',
          implementation_tip: 'Measure work done by completed milestones.',
          content: `### Earned value: cost and schedule together

Ten weeks into the cold store project, the finance report says Kumasi Fresh has spent **GH₵ 1,150,000** of the **GH₵ 2,400,000** budget. Is that good or bad? On its own, you can't tell. **Earned value** compares spending with **work actually done**.

#### 1. Three numbers

![Earned value at week 10: planned value GH₵ 1,200,000, earned value GH₵ 1,000,000, actual cost GH₵ 1,150,000.](/lesson-images/advanced-ai-for-project-and-operations-management/ev.svg)

- **Planned value (PV):** the budget for the work that **should** be done by now: **GH₵ 1,200,000**.
- **Earned value (EV):** the budget for the work **actually** done: **GH₵ 1,000,000**.
- **Actual cost (AC):** what that work **really** cost: **GH₵ 1,150,000**.

#### 2. Two indices

- **Cost performance index (CPI)** = EV ÷ AC = 1,000,000 ÷ 1,150,000 ≈ **0.87**. Each cedi spent is producing 87 pesewas of planned work: **over budget**.
- **Schedule performance index (SPI)** = EV ÷ PV = 1,000,000 ÷ 1,200,000 ≈ **0.83**. Work is getting done at 83% of the planned rate: **behind schedule**.

Above 1 is good; below 1 is a warning.

#### 3. Forecasting the finish

If costs keep running at the same rate:

![Forecast: budget GH₵ 2,400,000; estimate at completion GH₵ 2,760,000; a GH₵ 360,000 overrun.](/lesson-images/advanced-ai-for-project-and-operations-management/eac.svg)

- **Estimate at completion (EAC)** = BAC ÷ CPI = 2,400,000 ÷ 0.87 ≈ **GH₵ 2,760,000**.
- **Overrun:** about **GH₵ 360,000**, more than the GH₵ 300,000 contingency.

This is week 10 of about 24: early enough to act.

#### 4. Finding the cause

Kwame asks why. The building contractor's steel price rose when the cedi weakened, and rain delayed concrete work. Actions:

- Agree a **fixed price** for the remaining steel now.
- Bring forward indoor work during the rainy weeks.
- Report the forecast honestly to the owners, with options.

#### 5. Where AI helps

- Calculating EV metrics from the plan and the finance data each week. **Check** that "work done" is measured fairly, for example by completed milestones, not by people's guesses of "percent complete".
- Drafting the status report: numbers, causes and options in plain words.
- Spotting trends: CPI falling three weeks in a row.

#### 6. Try it yourself

1. For one project, work out PV, EV and AC at a recent date.
2. Calculate CPI, SPI and EAC.
3. Explain the cause of any variance.
4. Write two options to bring the project back on track.

#### 7. Learn more

- [APM: What is project management?](https://www.apm.org.uk/resources/what-is-project-management/)
- [UK government: Project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard): includes controlling cost and schedule
- [UK government: The Orange Book (risk management)](https://www.gov.uk/government/publications/orange-book)`,
          lecture_notes: `#### Key points
- PV = budget for work that should be done (GH₵ 1,200,000); EV = budget for work actually done (GH₵ 1,000,000); AC = what it cost (GH₵ 1,150,000).
- CPI = EV ÷ AC ≈ 0.87 (over budget); SPI = EV ÷ PV ≈ 0.83 (behind schedule). Below 1 is a warning.
- EAC = BAC ÷ CPI = 2,400,000 ÷ 0.87 ≈ GH₵ 2,760,000; overrun about GH₵ 360,000; estimate to complete GH₵ 1,610,000.
- Find causes (steel price, rain) and act early; report honestly with options.
- Measure work done by completed milestones, not guesses.

#### Words to know
- **Earned value:** the budget value of the work actually completed.
- **CPI (cost performance index):** earned value ÷ actual cost.
- **SPI (schedule performance index):** earned value ÷ planned value.
- **EAC (estimate at completion):** the forecast total cost of the project.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_03_02',
          section_id: 'sec_p3_03',
          title: '3.2 Quantified risk and simulation',
          type: 'article',
          summary: 'Expected monetary value, contingency and Monte Carlo dates.',
          implementation_tip: 'Report P50 and P80, not one date.',
          content: `### Quantified risk and simulation

The risk register lists risks as "high", "medium" or "low". That doesn't tell the owners **how much money** to hold back, or **how likely** the opening date is. Kwame puts numbers on risk.

#### 1. Expected monetary value

For each big risk: **probability × cost if it happens**.

![Expected monetary value of three cold store risks: imported equipment costs rise as the cedi weakens, 40% chance of GH₵ 250,000, expected GH₵ 100,000; refrigeration units delayed at the port, 30% chance of GH₵ 200,000, expected GH₵ 60,000; power upgrade delay, 20% chance of GH₵ 150,000, expected GH₵ 30,000; total GH₵ 190,000.](/lesson-images/advanced-ai-for-project-and-operations-management/emv.svg)

Total expected value: **GH₵ 190,000**. That's a sensible basis for **risk contingency**: money held back for risks, released only with approval. It also shows where to act: the currency risk is biggest, so Kwame agrees to buy the equipment in two early payments, locking in more of the price.

#### 2. Why a single date misleads

The critical path said 22 weeks; three-point estimates said about 24. But tasks **vary together**, and the finish waits for whichever path is slowest. A **Monte Carlo simulation** handles this: a spreadsheet or tool picks random durations for every task (within each task's optimistic-to-pessimistic range), works out the finish date, and repeats **20,000 times**.

![Simulation of the cold store finish date: only about 4% of runs finish within 22 weeks; half finish within about 26 weeks; 80% within about 28 weeks; 90% within about 29 weeks.](/lesson-images/advanced-ai-for-project-and-operations-management/simulation.svg)

Results:

- Only about **4%** of runs finish within the "most likely" 22 weeks.
- **50%** finish within about **26 weeks** (P50).
- **80%** finish within about **28 weeks** (P80).
- **90%** finish within about **29 weeks** (P90).

Kwame tells the owners: **"We plan for 26 weeks, and we're 80% confident of opening within 28."** That's honest, and it stops sales from promising supermarkets a date that's very unlikely.

#### 3. Where AI helps

- Setting up the simulation in a spreadsheet or writing a short script. **Check** the logic on a simple case first.
- Suggesting risks from similar projects. Then the team judges probabilities and costs from their own experience and data.
- Explaining P50 and P80 in plain words for non-specialists.

AI-generated probabilities are **guesses**. Where possible, base them on data: how often have port delays happened in the last two years?

#### 4. Try it yourself

1. Put a probability and a cost on your three biggest risks.
2. Add up the expected values to size a contingency.
3. Run a simple simulation of your schedule, even 1,000 runs in a spreadsheet.
4. Report P50 and P80 dates instead of one date.

#### 5. Learn more

- [Investopedia: Monte Carlo simulation](https://www.investopedia.com/terms/m/montecarlosimulation.asp)
- [Wikipedia: Monte Carlo method](https://en.wikipedia.org/wiki/Monte_Carlo_method)
- [UK government: The Orange Book (risk management)](https://www.gov.uk/government/publications/orange-book): risk management principles`,
          lecture_notes: `#### Key points
- Expected monetary value = probability × cost: 40% × 250,000 = 100,000; 30% × 200,000 = 60,000; 20% × 150,000 = 30,000; total GH₵ 190,000 for contingency.
- Act on the biggest expected risk first (currency: buy early in two payments).
- Monte Carlo: random durations within each range, 20,000 runs. About 4% finish within 22 weeks; P50 about 26; P80 about 28; P90 about 29.
- Report a planning date and a confidence range, not one date.
- AI can build simulations and suggest risks; base probabilities on data where possible.

#### Words to know
- **Expected monetary value:** probability × cost if a risk happens.
- **Risk contingency:** money held back for risks, released with approval.
- **Monte Carlo simulation:** running a model many times with random inputs to see the range of outcomes.
- **P80:** the value that 80% of simulated outcomes fall within.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_03_03',
          section_id: 'sec_p3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_17',
              lesson_id: 'les_p3_03_03',
              question: 'Planned value is GH₵ 500,000, earned value GH₵ 400,000 and actual cost GH₵ 500,000. What is the CPI?',
              options: [
                '0.9',
                '1.25',
                '0.8',
                '1.0',
              ],
              position: 1,
            },
            {
              id: 'q_p3_18',
              lesson_id: 'les_p3_03_03',
              question: 'Earned value is GH₵ 1,000,000 and planned value GH₵ 1,200,000. What does an SPI of about 0.83 mean?',
              options: [
                'The project is behind schedule',
                'The project is under budget',
                'The project is ahead of schedule',
                'The project is exactly on plan',
              ],
              position: 2,
            },
            {
              id: 'q_p3_19',
              lesson_id: 'les_p3_03_03',
              question: 'Budget is GH₵ 2,400,000 and CPI is 0.8. What is the estimate at completion?',
              options: [
                'GH₵ 1,920,000',
                'GH₵ 2,880,000',
                'GH₵ 2,400,000',
                'GH₵ 3,000,000',
              ],
              position: 3,
            },
            {
              id: 'q_p3_20',
              lesson_id: 'les_p3_03_03',
              question: 'Why measure work done by completed milestones?',
              options: [
                'Guesses of “percent complete” are often too optimistic',
                'Because milestones are cheaper',
                'Because AI tools cannot read percentages, so they need milestones instead of numbers',
                'Because the law requires milestones on every project worth more than a million cedis',
              ],
              position: 4,
            },
            {
              id: 'q_p3_21',
              lesson_id: 'les_p3_03_03',
              question: 'A risk has a 25% chance of costing GH₵ 400,000. What is its expected monetary value?',
              options: [
                'GH₵ 25,000',
                'GH₵ 400,000',
                'GH₵ 100,000',
                'GH₵ 160,000',
              ],
              position: 5,
            },
            {
              id: 'q_p3_22',
              lesson_id: 'les_p3_03_03',
              question: 'What is risk contingency for?',
              options: [
                'Money paid to the AI tool supplier each month for writing the risk register',
                'Money held back for risks, released with approval',
                'Money spent at the very start of the project, before any work begins',
                'Money for staff parties',
              ],
              position: 6,
            },
            {
              id: 'q_p3_23',
              lesson_id: 'les_p3_03_03',
              question: 'A simulation shows only 4% of runs finish within 22 weeks. What should Kwame tell the owners?',
              options: [
                'That the project cannot be planned at all, because simulations show the finish date could be almost anything',
                'That it will definitely open in 22 weeks, because that is what the critical path shows when you add it up',
                'Nothing until it finishes',
                'A planning date and a confidence range, such as 26 weeks with 80% confidence of 28',
              ],
              position: 7,
            },
            {
              id: 'q_p3_24',
              lesson_id: 'les_p3_03_03',
              question: 'What does P80 mean in a schedule simulation?',
              options: [
                'An 80% chance that the project will finish earlier than the most likely date',
                'The date that 80% of simulated outcomes finish within',
                'The date on which the project will be 80% complete, according to the plan',
                '80 weeks',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_04',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 4: Operational excellence',
      position: 5,
      lessons: [
        {
          id: 'les_p3_04_01',
          section_id: 'sec_p3_04',
          title: '4.1 Flow, bottlenecks and Little’s law',
          type: 'article',
          summary: 'Finding the bottleneck, lead time and limiting work in progress.',
          implementation_tip: 'Fix the slowest step first.',
          content: `### Flow, bottlenecks and Little's law

In December, orders pile up in the Kumasi warehouse every afternoon, and vans leave late. Supervisors want more pickers. Kwame checks the numbers first.

#### 1. Find the bottleneck

Each order goes through four steps. At the December peak, **200 orders an hour** arrive.

![Hourly capacity of each warehouse step against demand of 200 orders an hour: receiving 300, picking 220, packing 180, loading 250. Packing is the bottleneck.](/lesson-images/advanced-ai-for-project-and-operations-management/capacity.svg)

- **Packing** handles only **180** an hour. It's the **bottleneck**: the whole warehouse can't go faster than 180 an hour.
- Each peak hour, 200 − 180 = **20** more orders wait. Over an 8-hour peak, **160** orders build up.

More pickers wouldn't help at all: picking is already faster than packing. They'd just make the pile in front of packing bigger.

#### 2. Little's law

A simple, powerful rule connects three numbers:

> **Work in progress = throughput × lead time**, so **lead time = work in progress ÷ throughput**.

At 4 p.m., **600** orders are somewhere in the warehouse, and it completes **180** an hour:

- Lead time = 600 ÷ 180 ≈ **3.3 hours** from arrival to loading.

To cut lead time, you either **raise throughput** at the bottleneck or **reduce work in progress**. This is why WIP limits (Lesson 2.2) work.

#### 3. Fixing it

![Improving flow: add a packing station to raise packing to 225 an hour; picking at 220 becomes the new limit, above demand of 200; release orders to the floor in waves to keep work in progress near 400; lead time falls to about 2 hours.](/lesson-images/advanced-ai-for-project-and-operations-management/flow-fix.svg)

Kwame adds one packing station: packing rises to **225** an hour. Now **picking (220)** is the limit, but it's above demand (200), so orders no longer pile up. He also releases orders to the floor in **waves**, keeping about **400** in progress:

- New lead time = 400 ÷ 200 = **2 hours**.

Vans leave on time. Improving one bottleneck always reveals the next, so he keeps measuring.

#### 4. Where AI helps

- Analysing scanner timestamps to measure each step's real rate. **Check** a sample by watching the floor for an hour.
- Simulating "what if" changes before spending money.
- Spotting when the bottleneck moves, for example to loading in the rainy season.

#### 5. Try it yourself

1. Measure the hourly capacity of each step in one process.
2. Find the bottleneck and compare it with demand.
3. Use Little's law to work out lead time.
4. Suggest one change to the bottleneck and one to work in progress.

#### 6. Learn more

- [Wikipedia: Little’s law](https://en.wikipedia.org/wiki/Little%27s_law)
- [Atlassian: Working with WIP limits](https://www.atlassian.com/agile/kanban/wip-limits)
- [Atlassian: What is Kanban?](https://www.atlassian.com/agile/kanban)`,
          lecture_notes: `#### Key points
- Capacities: receiving 300, picking 220, packing 180, loading 250 an hour; demand 200. Packing is the bottleneck.
- 20 orders an hour build up; 160 over an 8-hour peak. Extra pickers wouldn’t help.
- Little’s law: lead time = work in progress ÷ throughput: 600 ÷ 180 ≈ 3.3 hours.
- Fix: packing to 225 (picking at 220 becomes the limit, above demand); waves keep WIP near 400; lead time 400 ÷ 200 = 2 hours.
- Improving one bottleneck reveals the next; keep measuring.

#### Words to know
- **Bottleneck:** the slowest step, which limits the whole process.
- **Throughput:** how many units a process completes per period.
- **Lead time:** how long one unit takes from start to finish.
- **Little’s law:** work in progress = throughput × lead time.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_04_02',
          section_id: 'sec_p3_04',
          title: '4.2 Lean, Six Sigma and control charts',
          type: 'article',
          summary: 'DMAIC, Pareto charts, savings and control limits.',
          implementation_tip: 'React to signals, not noise.',
          content: `### Lean, Six Sigma and control charts

Customers complain about wrong items. The warehouse picks about **40,000 order lines a week**, and **1.2%** are wrong: **480 mis-picks** a week. Each costs about **GH₵ 60** in re-delivery and credit, so GH₵ 28,800 a week.

#### 1. A structured approach: DMAIC

Kwame uses the Six Sigma steps **DMAIC**:

![The DMAIC steps: define the problem and target; measure the current error rate; analyse causes; improve with tested changes; control to keep the gains.](/lesson-images/advanced-ai-for-project-and-operations-management/dmaic.svg)

- **Define:** cut mis-picks from 1.2% to **0.5%** within three months.
- **Measure:** check how errors are recorded. Are all of them caught?
- **Analyse:** find the causes.
- **Improve:** test changes.
- **Control:** keep the gains.

#### 2. Analyse: a Pareto chart

![Causes of 480 weekly mis-picks: look-alike packaging 45%, wrong quantity 30%, wrong location label 15%, other 10%.](/lesson-images/advanced-ai-for-project-and-operations-management/pareto.svg)

Two causes make up **75%** of errors. Kwame focuses there:

- **Look-alike packaging** (for example 5 kg and 10 kg rice bags): colour-coded shelf labels and a **scan check** that blocks the wrong product.
- **Wrong quantity:** the handheld scanner asks pickers to confirm the count for multi-unit lines.

AI helps by grouping 2,000 error notes into causes, which Kwame then **checks** against a sample of 100, and by suggesting root causes to test (the "5 whys"). The causes are proven on the floor, not in the chat.

#### 3. Improve, then prove it

After a two-week trial, mis-picks fall to **0.5%**: 200 a week.

- Saving: (480 − 200) × GH₵ 60 = **GH₵ 16,800 a week**, about **GH₵ 873,600 a year**.

#### 4. Control: knowing when to react

Error rates bounce around every day. A **control chart** shows which changes are normal and which need action.

![A control chart for the daily mis-pick rate before the improvement: centre line 1.2%, upper control limit about 1.57%, lower control limit about 0.84%; most days fall between the limits, and one day at 1.7% is above the upper limit and needs investigation.](/lesson-images/advanced-ai-for-project-and-operations-management/control.svg)

With about **8,000 lines a day** and a 1.2% average, the limits are about **0.84%** and **1.57%**.

- A day at 1.3% or 1.0% is **normal variation**: don't react, or you'll make things worse.
- A day at **1.7%** is above the limit: **investigate**. (It turned out to be a new group of temporary staff without training.)

After the improvement, Kwame recalculates the limits around the new 0.5% average.

#### 5. Try it yourself

1. Define one quality problem with a target and a date.
2. Make a Pareto chart of its causes, and check AI's grouping against a sample.
3. Work out the cost of errors before and after a change.
4. Set up a control chart and agree when to investigate.

#### 6. Learn more

- [NIST/SEMATECH e-Handbook: What are control charts?](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)
- [Investopedia: Six Sigma](https://www.investopedia.com/terms/s/six-sigma.asp): including DMAIC
- [APM: What is project management?](https://www.apm.org.uk/resources/what-is-project-management/)`,
          lecture_notes: `#### Key points
- 40,000 lines × 1.2% = 480 mis-picks a week at GH₵ 60 = GH₵ 28,800.
- DMAIC: define, measure, analyse, improve, control. Target 0.5% in three months.
- Pareto: look-alike packaging 45%, wrong quantity 30% (together 75%), labels 15%, other 10%. Fixes: colour labels, scan checks, count confirmation.
- After: 200 a week; saving 280 × GH₵ 60 = GH₵ 16,800 a week, about GH₵ 873,600 a year.
- Control chart: centre 1.2%, limits about 0.84% and 1.57% (8,000 lines a day). React to points outside the limits, not normal variation.

#### Words to know
- **DMAIC:** define, measure, analyse, improve, control: a Six Sigma improvement method.
- **Pareto chart:** causes ranked by size, showing the few that matter most.
- **Control chart:** a chart with limits that separate normal variation from real change.
- **Root cause:** the underlying reason a problem happens.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_04_03',
          section_id: 'sec_p3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_25',
              lesson_id: 'les_p3_04_03',
              question: 'Steps can handle 300, 220, 180 and 250 orders an hour. What is the most the whole process can handle?',
              options: [
                '250 an hour',
                '950 an hour',
                '180 an hour',
                '220 an hour',
              ],
              position: 1,
            },
            {
              id: 'q_p3_26',
              lesson_id: 'les_p3_04_03',
              question: 'Demand is 200 an hour and the bottleneck handles 180. How many orders build up in 8 hours?',
              options: [
                '180',
                '160',
                '20',
                '1,600',
              ],
              position: 2,
            },
            {
              id: 'q_p3_27',
              lesson_id: 'les_p3_04_03',
              question: '600 orders are in progress and throughput is 200 an hour. What is the lead time?',
              options: [
                '6 hours',
                '1.5 hours',
                '2 hours',
                '3 hours',
              ],
              position: 3,
            },
            {
              id: 'q_p3_28',
              lesson_id: 'les_p3_04_03',
              question: 'Why would extra pickers not help when packing is the bottleneck?',
              options: [
                'Picking is already faster than packing, so orders would just wait at packing',
                'Because picking is the last step in the warehouse, so it cannot affect when the vans are able to leave',
                'Because AI does the picking',
                'Because pickers cannot carry the heavy items that most customers order in December each year',
              ],
              position: 4,
            },
            {
              id: 'q_p3_29',
              lesson_id: 'les_p3_04_03',
              question: '40,000 lines a week have a 1.2% error rate. How many errors is that?',
              options: [
                '48',
                '480',
                '120',
                '4,800',
              ],
              position: 5,
            },
            {
              id: 'q_p3_30',
              lesson_id: 'les_p3_04_03',
              question: 'What does a Pareto chart show?',
              options: [
                'The route each van takes, with the number of drops on each route marked',
                'The project budget, month by month, compared with the actual spending so far',
                'Who reports to whom',
                'Causes ranked by size, showing the few that matter most',
              ],
              position: 6,
            },
            {
              id: 'q_p3_31',
              lesson_id: 'les_p3_04_03',
              question: 'Control limits are 0.84% and 1.57%. One day’s error rate is 1.3%. What should Kwame do?',
              options: [
                'Treat it as normal variation and not react',
                'Stop the warehouse immediately until the cause has been found',
                'Remove the pickers on that shift and bring in a new team',
                'Recalculate the budget',
              ],
              position: 7,
            },
            {
              id: 'q_p3_32',
              lesson_id: 'les_p3_04_03',
              question: 'What does the C in DMAIC stand for?',
              options: [
                'Cost: cutting the budget',
                'Customers: asking for reviews',
                'Control: keeping the gains',
                'Computers: buying new ones',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_05',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 5: Planning operations',
      position: 6,
      lessons: [
        {
          id: 'les_p3_05_01',
          section_id: 'sec_p3_05',
          title: '5.1 Forecast accuracy',
          type: 'article',
          summary: 'MAPE, bias, backtests and human adjustments.',
          implementation_tip: 'Beat the simple benchmark before you buy.',
          content: `### Forecast accuracy

Kumasi Fresh's buyers order rice, oil and tinned goods weeks ahead from importers. Forecasts drive those orders. A supplier is selling an **AI forecasting tool**. Before buying, Kwame needs to know how good the current forecasts are.

#### 1. Measuring error: MAPE

Last month's forecast for 25 kg rice bags was **3,000** a week. What happened:

![Forecast of 3,000 rice bags a week against actual sales: week 1, 2,800; week 2, 3,100; week 3, 2,600; week 4, 3,500.](/lesson-images/advanced-ai-for-project-and-operations-management/forecast.svg)

| Week | Actual | Error | Error as % of actual |
|---|---|---|---|
| 1 | 2,800 | 200 | 7.1% |
| 2 | 3,100 | 100 | 3.2% |
| 3 | 2,600 | 400 | 15.4% |
| 4 | 3,500 | 500 | 14.3% |

**Mean absolute percentage error (MAPE)** = the average of the percentages ≈ **10%**.

#### 2. Bias: too high or too low?

Add up the errors **with their signs**: forecast minus actual is +200, −100, +400 and −500, which comes to **0**. This forecast has **no bias**: it's sometimes high, sometimes low. A forecast that's **always** 8% too high is more dangerous, because it quietly fills the warehouse with stock.

Kwame tracks **both**: MAPE for size of error, bias for direction.

#### 3. Testing the AI tool fairly

Kwame asks the supplier to forecast the **last 12 weeks** using only data available at the time (a "backtest"), and compares:

![Twelve-week backtest of forecast error (MAPE): a simple forecast using last week’s sales, 14%; the current forecast, 10%; the AI forecasting tool, 7%.](/lesson-images/advanced-ai-for-project-and-operations-management/backtest.svg)

- A **simple benchmark** (just use last week's sales): 14%.
- The **current** forecast: 10%.
- The **AI tool**: 7%.

The AI tool is better on this test. Kwame agrees a three-month **trial**, measuring MAPE and bias every week, before signing a longer contract.

#### 4. People still add knowledge

The AI tool doesn't know that a big supermarket is running a rice promotion next month, or that a school-feeding contract starts in term time. Buyers **adjust** forecasts for these, and Kwame records each adjustment and checks later whether it **improved** accuracy. If adjustments usually make things worse, the team stops making them.

Seasonal peaks also matter: **Christmas**, **Easter** and **Eid** all change demand for rice, oil and drinks.

#### 5. Try it yourself

1. Work out MAPE and bias for one product over four weeks.
2. Compare with a simple "last week's sales" benchmark.
3. Before buying a forecasting tool, ask for a backtest on your data.
4. Record manual adjustments and check whether they help.

#### 6. Learn more

- [NIST/SEMATECH e-Handbook: Introduction to time series analysis](https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc4.htm)
- [UK government: The Green Book](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government): how to treat uncertainty in estimates
- [Investopedia: Monte Carlo simulation](https://www.investopedia.com/terms/m/montecarlosimulation.asp)`,
          lecture_notes: `#### Key points
- Errors of 200, 100, 400 and 500 against actuals of 2,800, 3,100, 2,600 and 3,500: 7.1%, 3.2%, 15.4%, 14.3%; MAPE about 10%.
- Bias: signed errors +200, −100, +400, −500 sum to 0, so no bias. A forecast that’s always high quietly overstocks.
- Backtest over 12 weeks: last week’s sales 14%, current 10%, AI tool 7%. Trial before a long contract.
- People add knowledge (promotions, contracts, Christmas, Easter, Eid); record adjustments and check they help.

#### Words to know
- **MAPE:** the average error as a percentage of actual values.
- **Bias:** a forecast that is consistently too high or too low.
- **Backtest:** testing a forecasting method on past data, using only what was known at the time.
- **Benchmark:** a simple method to compare more complex ones against.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_05_02',
          section_id: 'sec_p3_05',
          title: '5.2 Inventory and capacity',
          type: 'article',
          summary: 'Safety stock, reorder points and delivery capacity.',
          implementation_tip: 'Higher service levels cost more stock.',
          content: `### Inventory and capacity

Running out of rice loses sales and customers. Holding too much ties up cash and warehouse space. And in December, there aren't enough vans. Kwame plans both stock and capacity with numbers.

#### 1. Safety stock and the reorder point

For 25 kg rice bags at the Kumasi warehouse:

- Average demand: **400 bags a day**.
- Supplier lead time: **10 days**.
- Daily demand varies with a standard deviation of **80 bags**.

**Safety stock** = z × daily standard deviation × √lead time. For a **95%** chance of not running out during a lead time, z ≈ 1.65:

- 1.65 × 80 × √10 ≈ 1.65 × 80 × 3.16 ≈ **417 bags**.

**Reorder point** = demand during the lead time + safety stock = 400 × 10 + 417 = **4,417 bags**. When stock falls to 4,417, the buyer orders.

![Reorder point for rice: 4,000 bags of expected demand during the 10-day lead time plus 417 bags of safety stock makes 4,417 bags.](/lesson-images/advanced-ai-for-project-and-operations-management/reorder.svg)

Raising the target to 99% (z ≈ 2.33) needs about **589** bags of safety stock, 172 more. Higher service levels cost more stock: an honest trade-off for the commercial team to decide.

#### 2. Delivery capacity in December

![December delivery capacity: 40 vans at 18 drops is 720 drops a day; with route software at 20 drops it is 800; adding a second shift for 3 vans gives 854; peak demand is 850 drops a day.](/lesson-images/advanced-ai-for-project-and-operations-management/vans.svg)

- Now: 40 vans × 18 drops = **720** a day. December peak: **850**.
- The **route software** project (Lesson 1.1) raises each van to about 20 drops: **800**.
- A **second shift** for 3 vans adds 3 × 18 = 54: **854**, just enough.
- Extra driver pay: 3 × GH₵ 400 × 20 peak days = **GH₵ 24,000**, far less than a third-party carrier's quote of GH₵ 350 per drop.

#### 3. Where AI helps

- Calculating safety stock and reorder points for hundreds of products at once. **Check** a few by hand and watch for products with unusual patterns.
- Flagging products whose demand pattern has changed, so their settings need review.
- Testing capacity scenarios: what if the rains slow deliveries by 10%?

#### 4. Try it yourself

1. Work out safety stock and a reorder point for one product.
2. Compare 95% and 99% service levels.
3. Compare delivery capacity with peak demand.
4. Cost two ways of closing a capacity gap.

#### 5. Learn more

- [Wikipedia: Safety stock](https://en.wikipedia.org/wiki/Safety_stock)
- [Wikipedia: Little’s law](https://en.wikipedia.org/wiki/Little%27s_law)
- [NIST/SEMATECH e-Handbook: Introduction to time series analysis](https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc4.htm)`,
          lecture_notes: `#### Key points
- Safety stock = z × daily standard deviation × √lead time = 1.65 × 80 × √10 ≈ 417 bags (95%).
- Reorder point = 400 × 10 + 417 = 4,417 bags. At 99% (z ≈ 2.33), safety stock ≈ 589, 172 more.
- Capacity: 40 × 18 = 720 drops; route software 40 × 20 = 800; plus 3 vans on a second shift (54) = 854 against a peak of 850.
- Extra driver pay 3 × GH₵ 400 × 20 = GH₵ 24,000, far cheaper than GH₵ 350 a drop from a carrier.
- AI can calculate settings at scale; check samples and unusual products.

#### Words to know
- **Safety stock:** extra stock to cover uncertain demand and lead times.
- **Reorder point:** the stock level that triggers a new order.
- **Service level:** the chance of not running out during a lead time.
- **Capacity:** the most work a resource can do in a period.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_05_03',
          section_id: 'sec_p3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_33',
              lesson_id: 'les_p3_05_03',
              question: 'Actual sales were 2,500 and the forecast was 3,000. What is the error as a percentage of actual?',
              options: [
                '16.7%',
                '20%',
                '25%',
                '5%',
              ],
              position: 1,
            },
            {
              id: 'q_p3_34',
              lesson_id: 'les_p3_05_03',
              question: 'Signed forecast errors over four weeks are +200, −100, +400 and −500. What is the bias?',
              options: [
                'Too low by 600, the sum of the negative errors',
                'Too high by 1,200, the total of all the errors',
                'Zero: the errors cancel out',
                'Too high by 200',
              ],
              position: 2,
            },
            {
              id: 'q_p3_35',
              lesson_id: 'les_p3_05_03',
              question: 'Why compare a forecasting tool with a simple benchmark such as last week’s sales?',
              options: [
                'Because forecasting tools are banned unless they are compared with a benchmark first',
                'Because simple benchmarks are always more accurate than any forecasting tool',
                'To check it adds real accuracy beyond the simplest method',
                'To make the tool run faster',
              ],
              position: 3,
            },
            {
              id: 'q_p3_36',
              lesson_id: 'les_p3_05_03',
              question: 'What is a backtest?',
              options: [
                'Testing a method on past data using only what was known at the time',
                'Testing a forecast by asking staff in the warehouse what they think will sell',
                'Going back to an old forecast and changing it so that it matches what really happened',
                'Testing a van’s camera',
              ],
              position: 4,
            },
            {
              id: 'q_p3_37',
              lesson_id: 'les_p3_05_03',
              question: 'Demand is 300 a day and the lead time is 5 days, with safety stock of 200. What is the reorder point?',
              options: [
                '1,700',
                '500',
                '2,000',
                '1,500',
              ],
              position: 5,
            },
            {
              id: 'q_p3_38',
              lesson_id: 'les_p3_05_03',
              question: 'What happens to safety stock if the service level rises from 95% to 99%?',
              options: [
                'It becomes zero',
                'It rises',
                'It stays the same',
                'It falls',
              ],
              position: 6,
            },
            {
              id: 'q_p3_39',
              lesson_id: 'les_p3_05_03',
              question: '40 vans make 20 drops each a day. What is the daily capacity?',
              options: [
                '720 drops',
                '2,000 drops',
                '60 drops',
                '800 drops',
              ],
              position: 7,
            },
            {
              id: 'q_p3_40',
              lesson_id: 'les_p3_05_03',
              question: '3 drivers work a second shift for 20 days at GH₵ 400 a shift. What is the extra pay?',
              options: [
                'GH₵ 1,200',
                'GH₵ 240,000',
                'GH₵ 8,000',
                'GH₵ 24,000',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_06',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 6: Automation and change',
      position: 7,
      lessons: [
        {
          id: 'les_p3_06_01',
          section_id: 'sec_p3_06',
          title: '6.1 AI agents in operations, with people in control',
          type: 'article',
          summary: 'Exceptions, approval limits, controls and data protection.',
          implementation_tip: 'The agent prepares; people approve.',
          content: `### AI agents in operations, with people in control

Kumasi Fresh's finance team checks **3,000** supplier invoices a month against purchase orders and delivery records. It's slow, repetitive work. An **AI agent** can do much of it, but invoices mean money, so control matters.

#### 1. The design: exceptions go to people

![How the invoice agent works: invoices arrive; the agent matches each one to the purchase order and delivery record; clean matches are prepared for approval; mismatches go to a person; a person approves payments.](/lesson-images/advanced-ai-for-project-and-operations-management/agent.svg)

- The agent **matches** each invoice to its order and delivery record.
- About **85%** match cleanly (2,550 a month) and are **prepared** for approval.
- About **15%** (450) don't match, for example a wrong price or a short delivery, and go to a person.
- The agent **never** approves payments. Payments over **GH₵ 5,000** need two people.

#### 2. The time saved

![Invoice checking hours a month: 300 before the agent; 70 after, made up of 60 hours on exceptions and 10 hours checking a sample of the agent’s matches.](/lesson-images/advanced-ai-for-project-and-operations-management/agent-hours.svg)

- **Before:** 3,000 × 6 minutes = 18,000 minutes = **300 hours** a month.
- **After:** 450 exceptions × 8 minutes = **60 hours**, plus checking a sample of 100 clean matches × 6 minutes = **10 hours**: **70 hours**.
- **Saved:** about **230 hours** a month. The finance team spends it on supplier problems and cash planning.

#### 3. Controls that keep it safe

- **Approval limits:** the agent prepares; people approve.
- **Sample checks:** 100 "clean" matches checked every month. In the first month, 2 of 100 were wrong (a supplier had changed its bank details), so a **bank-detail change** now always goes to a person and is confirmed by phone.
- **Audit log:** every action the agent takes is recorded.
- **A way to stop it:** finance can switch the agent off and return to manual checks.
- **Measures:** match accuracy, exception rate, time saved and errors found.

#### 4. Data protection

Invoices and delivery records include **personal data**, such as drivers' names and phone numbers. Under Ghana's **Data Protection Act, 2012 (Act 843)**, Kumasi Fresh must handle personal data lawfully, keep it secure, use it only for its purpose, and **register with the Data Protection Commission**. Kwame makes sure:

- The agent runs in an **approved** system with a proper contract, not a personal AI account.
- It sees only the data it needs.
- Data is kept only as long as needed.

The **NIST AI Risk Management Framework** is a useful free guide for thinking through AI risks: mapping, measuring and managing them.

#### 5. Try it yourself

1. Pick one repetitive operations task that an AI agent could help with.
2. Design it so exceptions go to people and people approve important decisions.
3. Work out the time saved, including checking time.
4. List the controls: limits, samples, audit log, an off switch and measures.

#### 6. Learn more

- [Data Protection Commission, Ghana](https://dpc.gov.gh/): Act 843 and registration
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [UK government: The Orange Book (risk management)](https://www.gov.uk/government/publications/orange-book)`,
          lecture_notes: `#### Key points
- 3,000 invoices a month: 85% clean matches (2,550) prepared; 15% (450) exceptions to people. The agent never approves payments; over GH₵ 5,000 needs two people.
- Before 3,000 × 6 min = 300 hours; after 450 × 8 min = 60 hours + 100 × 6 min = 10 hours = 70 hours; about 230 hours saved a month.
- Controls: approval limits, monthly sample checks (2 of 100 wrong led to a bank-detail rule), audit log, an off switch, measures.
- Ghana’s Data Protection Act, 2012 (Act 843): lawful, secure, purpose-limited use and registration with the Data Protection Commission.
- Use approved systems, minimum data and limited retention; the NIST AI RMF helps map, measure and manage AI risks.

#### Words to know
- **AI agent:** an AI system that carries out steps of a task, such as matching records, not just answering questions.
- **Exception:** a case that doesn’t fit the normal rules and needs a person.
- **Audit log:** a record of every action taken in a system.
- **Approval limit:** the most a person or system may approve alone.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_06_02',
          section_id: 'sec_p3_06',
          title: '6.2 Leading change and the PMO',
          type: 'article',
          summary: 'Stakeholders, adoption, champions, PMO and AI policy.',
          implementation_tip: 'Adoption is the real finish line.',
          content: `### Leading change and the PMO

New screens, new scan checks, a new forecasting tool and an AI agent: that's a lot of change for warehouse and finance staff. Projects succeed only if **people adopt** what's delivered.

#### 1. Who's affected and how much

![Stakeholder groups for the changes: warehouse pickers and packers, with high impact and needing training and a say in the design; finance clerks, with high impact and worried about their jobs; drivers, with medium impact from new routes; owners, with high influence and needing honest numbers.](/lesson-images/advanced-ai-for-project-and-operations-management/stakeholders.svg)

For each group, Kwame plans what changes for them, what they're worried about and how to involve them.

- **Finance clerks** worry that the invoice agent will replace them. Kwame is clear: no jobs are cut; the saved time goes to supplier problems and cash planning, with training to match. He keeps that promise.
- **Pickers** help design the scan checks. Two respected pickers act as **champions** on each shift.

#### 2. Measure adoption, not just delivery

![Share of receipts recorded on the new screens in the weeks after go-live: week 1, 55%; week 2, 72%; week 3, 86%; week 4, 96%, above the 95% target.](/lesson-images/advanced-ai-for-project-and-operations-management/adoption.svg)

Kwame's target is **95%** of receipts on the new screens within four weeks. In week 1 it was 55%: night shift was still using paper. Extra training and a champion on nights fixed it.

#### 3. A small PMO, helped by AI

As work grows, Kwame sets up a small **project management office (PMO)**: one coordinator who keeps the portfolio on track.

- **Portfolio dashboard:** cost, schedule, risks and benefits for each project, updated from the systems, not typed in.
- **Stage gates:** projects need approval to move from business case to delivery to go-live.
- **AI support:** drafting status reports from the data (status reporting time fell from 6 hours to 2 hours a week), searching lessons learned from past projects, and summarising meetings. A person checks everything before it's shared.
- **AI policy:** approved tools only, no personal data in unapproved tools, and human review of reports and decisions.

#### 4. Try it yourself

1. List the groups affected by one change, with their worries and how you'll involve them.
2. Set an adoption measure and target.
3. Choose champions.
4. Sketch a simple portfolio dashboard and stage gates.

#### 5. Learn more

- [UK government: Project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard): portfolio governance and stage gates
- [APM: What is project management?](https://www.apm.org.uk/resources/what-is-project-management/)
- [What Matters: What is an OKR?](https://www.whatmatters.com/faqs/okr-meaning-definition-example)`,
          lecture_notes: `#### Key points
- Plan for each group: what changes, their worries and how to involve them.
- Be honest about jobs and keep promises; use champions on each shift.
- Measure adoption: receipts on new screens 55% → 72% → 86% → 96% in four weeks, against a 95% target.
- A small PMO: dashboard from system data, stage gates, AI-drafted reports checked by a person (6 hours → 2 hours a week), and an AI policy.

#### Words to know
- **Adoption:** people actually using a new process or tool.
- **Champion:** a respected colleague who helps others with a change.
- **PMO (project management office):** a team that supports and oversees projects.
- **Stage gate:** an approval point before a project moves to its next stage.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_06_03',
          section_id: 'sec_p3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_p3_41',
              lesson_id: 'les_p3_06_03',
              question: 'An agent matches 85% of 3,000 invoices. How many go to a person?',
              options: [
                '450',
                '850',
                '300',
                '2,550',
              ],
              position: 1,
            },
            {
              id: 'q_p3_42',
              lesson_id: 'les_p3_06_03',
              question: '450 exceptions take 8 minutes each. How many hours is that?',
              options: [
                '45 hours',
                '60 hours',
                '36 hours',
                '360 hours',
              ],
              position: 2,
            },
            {
              id: 'q_p3_43',
              lesson_id: 'les_p3_06_03',
              question: 'Who should approve payments in Kwame’s design?',
              options: [
                'The supplier',
                'The AI agent alone, because it has already matched the invoice to the order',
                'People, with two people for payments over GH₵ 5,000',
                'Nobody, because payments are made automatically once an invoice has arrived',
              ],
              position: 3,
            },
            {
              id: 'q_p3_44',
              lesson_id: 'les_p3_06_03',
              question: 'Sample checks found a wrong match after a supplier changed its bank details. What control was added?',
              options: [
                'The agent was given more access, so it could check bank details with the supplier itself',
                'Sample checks were stopped',
                'All suppliers who changed their bank details were removed from the list of approved suppliers',
                'Bank-detail changes always go to a person and are confirmed by phone',
              ],
              position: 4,
            },
            {
              id: 'q_p3_45',
              lesson_id: 'les_p3_06_03',
              question: 'Under Ghana’s Data Protection Act, 2012 (Act 843), what must organisations that control personal data do?',
              options: [
                'Ask an AI tool for permission',
                'Publish all the personal data they hold online, so that people can check it for themselves',
                'Register with the Data Protection Commission and handle data lawfully and securely',
                'Keep all personal data forever, in case it is ever needed again for a future project or audit',
              ],
              position: 5,
            },
            {
              id: 'q_p3_46',
              lesson_id: 'les_p3_06_03',
              question: 'Why does Kwame measure adoption, not just delivery?',
              options: [
                'A project only succeeds if people actually use what it delivers',
                'Because delivery doesn’t matter',
                'Because the law requires every company to measure adoption monthly',
                'Because adoption figures are easier to make look good in a report',
              ],
              position: 6,
            },
            {
              id: 'q_p3_47',
              lesson_id: 'les_p3_06_03',
              question: 'What is a champion in a change?',
              options: [
                'The person who wins a prize for the best idea in the company each year',
                'A respected colleague who helps others with the change',
                'An outside consultant',
                'The AI tool that runs the change and tells staff what to do each day',
              ],
              position: 7,
            },
            {
              id: 'q_p3_48',
              lesson_id: 'les_p3_06_03',
              question: 'What is a stage gate?',
              options: [
                'A gate at the warehouse entrance where vans are checked before leaving',
                'The last day of a project',
                'A software login screen that staff must pass before using the new system',
                'An approval point before a project moves to its next stage',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_p3_07',
      course_id: 'crs_ai_pm_advanced_82',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_p3_07_01',
          section_id: 'sec_p3_07',
          title: '7.1 Capstone: a costed operations plan',
          type: 'article',
          summary: 'Bring the course together in a plan with a budget, targets and confidence.',
          implementation_tip: 'Targets, not promises.',
          content: `### Capstone: a costed operations plan

The owners ask Kwame for one document: **what will operations deliver next year, what will it cost, how sure are we, and how will we know it's working?** This capstone brings the course together.

#### 1. The budget

![The GH₵ 3,000,000 operations plan: Accra cold store GH₵ 2,400,000; route planning software GH₵ 300,000; risk contingency GH₵ 190,000; training and change GH₵ 60,000; AI and data tools GH₵ 50,000.](/lesson-images/advanced-ai-for-project-and-operations-management/budget.svg)

| Line | Budget | Basis |
|---|---|---|
| Accra cold store | GH₵ 2,400,000 | NPV GH₵ 291,551; strategic (Lesson 1.1) |
| Route planning software | GH₵ 300,000 | NPV GH₵ 417,747; payback 1.25 years |
| Risk contingency | GH₵ 190,000 | Expected value of key risks (Lesson 3.2) |
| Training and change | GH₵ 60,000 | Champions, shifts, finance retraining |
| AI and data tools | GH₵ 50,000 | Forecasting trial, invoice agent |
| **Total** | **GH₵ 3,000,000** | |

The earned value forecast in week 10 showed a possible GH₵ 360,000 overrun: more than the contingency. So Kwame also lists actions already taken (a fixed steel price, re-sequenced work) and asks the owners to approve a **GH₵ 200,000 reserve** they hold themselves, used only if needed.

#### 2. Targets

![Twelve-month targets: chilled deliveries on time from 85% to 95%; chilled spoilage from 4% to 1.5%; mis-picks from 1.2% to 0.5%; forecast error from 10% to 8%; invoice checking from 300 to 70 hours a month; cold store open within 28 weeks at 80% confidence.](/lesson-images/advanced-ai-for-project-and-operations-management/targets.svg)

#### 3. The plan

![The 12-month operations plan: route software in months 1 to 3; cold store build in months 1 to 7, opening around month 7; the mis-pick project in months 2 to 5; the invoice agent pilot in months 4 to 6; the forecasting trial in months 3 to 8; and a benefits review in months 10 to 12.](/lesson-images/advanced-ai-for-project-and-operations-management/plan.svg)

#### 4. How sure are we?

- **Schedule:** P50 about 26 weeks, P80 about 28 weeks for the cold store (Lesson 3.2). Sales will promise customers dates only after week 24, once commissioning is booked.
- **Cost:** contingency from expected values, plus the owners' reserve.
- **Benefits:** each has an owner and a baseline (Lesson 1.2), and they're reviewed in months 10 to 12.

#### 5. Monthly reporting

A one-page report: earned value (CPI, SPI, EAC), top risks with expected values, operations measures (lead time, mis-pick control chart, MAPE, invoice hours), adoption, and benefits against the case. AI drafts it from the systems; Kwame checks every figure before it goes to the owners.

#### 6. Your capstone

Write a 12-month plan for a real or example operation:

1. Two or three projects with payback and NPV.
2. Benefits with owners, baselines and OKRs.
3. A schedule with a critical path and a P80 date.
4. Risks with expected values and a contingency.
5. One operations improvement with a measurable target.
6. One AI use with people in control and data protection covered.
7. A costed budget that adds up, and a one-page monthly report.

#### 7. Learn more

- [UK government: Project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard)
- [UK government: The Green Book](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government)
- [UK government: The Orange Book (risk management)](https://www.gov.uk/government/publications/orange-book)`,
          lecture_notes: `#### Key points
- Budget GH₵ 3,000,000: cold store 2,400,000; route software 300,000; contingency 190,000; training and change 60,000; AI and data tools 50,000.
- A possible GH₵ 360,000 overrun exceeds contingency: actions taken plus an owners’ reserve of GH₵ 200,000.
- Targets: on-time chilled 85% → 95%; spoilage 4% → 1.5%; mis-picks 1.2% → 0.5%; MAPE 10% → 8%; invoices 300 → 70 hours; cold store within 28 weeks (P80).
- Confidence: P50 about 26 and P80 about 28 weeks; benefits with owners and baselines; a one-page monthly report checked by Kwame.

#### Words to know
- **Owners’ reserve:** money held by the owners for problems beyond the project’s contingency.
- **Target:** a measurable goal with a date.
- **Milestone:** a key point in a plan, such as the cold store opening.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_p3_07_02',
          section_id: 'sec_p3_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the calculations before the test.',
          content: `### Course review and next steps

You've covered a lot. Here's the course in one page, then what to do next.

![Course review: choosing the work; planning complex work; controlling delivery; operational excellence; planning operations; automation and change.](/lesson-images/advanced-ai-for-project-and-operations-management/review-map.svg)

#### 1. The big ideas

1. **Choose with value and strategy.** NPV and payback, plus strategic fit.
2. **Benefits are the point.** Owners, baselines and OKRs.
3. **Plan the longest chain.** The critical path and three-point estimates.
4. **Control with earned value.** Spending means nothing without work done.
5. **Put numbers on risk.** Expected values size contingency; simulation gives honest dates.
6. **Fix the bottleneck.** Little's law links work in progress, throughput and lead time.
7. **React to signals, not noise.** Pareto charts and control charts.
8. **Measure forecasts and plan buffers.** MAPE, bias, safety stock and capacity.
9. **Keep people in control of AI.** Exceptions to people, approval limits and data protection.
10. **Lead the change.** Adoption is the real finish line.

#### 2. Key numbers to remember

- NPV at 20% over 5 years (factor about 2.99): route software **GH₵ 417,747**; cold store **GH₵ 291,551**.
- Critical path **22 weeks**; PERT (8 + 40 + 16) ÷ 6 = **10.67**.
- Earned value: CPI ≈ **0.87**, SPI ≈ **0.83**, EAC ≈ **GH₵ 2,760,000**.
- Risk: expected value **GH₵ 190,000**; simulation P50 **26**, P80 **28** weeks; only **4%** within 22.
- Little's law: 600 ÷ 180 ≈ **3.3 hours**; after the fix, 400 ÷ 200 = **2 hours**.
- Mis-picks: **480 → 200** a week; control limits about **0.84%** and **1.57%**.
- Forecast: MAPE about **10%**, bias **0**.
- Safety stock ≈ **417**; reorder point **4,417**.
- Invoice agent: **300 → 70** hours a month.

#### 3. What to do next

- Finish your capstone plan and share it with your manager.
- Run **one** earned value check and **one** schedule simulation on a real project.
- Start a control chart for one operations measure.
- Related courses: [Project Management Basics: Agile and Scrum](/courses/project-management-basics), [Excel and Google Sheets Level 2](/courses/excel-and-google-sheets-level-2) and [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio).

When you're ready, take the **final test**: 30 questions, 45 minutes, 70% to pass.`,
          lecture_notes: `#### Key points
- Choose with value and strategy; deliver benefits; plan the critical path; control with earned value; quantify risk; fix bottlenecks; react to signals; measure forecasts; keep people in control of AI; lead change.
- Revise the key numbers before the final test.

#### Words to know
- **Portfolio:** all the projects an organisation is running or considering.
- **Operational excellence:** running day-to-day operations reliably, efficiently and with continuous improvement.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
