import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Project Management Basics: Agile and Scrum. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const PROJECT_MANAGEMENT_COURSE: Course = {
  id: 'crs_project_management_64',
  instructor_id: 'usr_instructor_001',
  title: 'Project Management Basics: Agile and Scrum',
  slug: 'project-management-basics',
  description: 'Learn to plan and deliver projects on time and on budget, and to run agile teams with Scrum and Kanban. Understand what a project is and the project life cycle; write a business case, SMART objectives and a project charter; map stakeholders; define scope with a work breakdown structure; build a schedule with dependencies, a Gantt chart and the critical path; plan a budget and roles with a RACI chart; manage risks; then learn agile values, Scrum roles, events and artifacts, user stories, story points, Kanban boards, burndown charts and velocity. Finish with status reports, change control, leading people, using AI tools sensibly and closing a project. Follows a Lagos shop launching its online store, and ends with a capstone project plan and a 30-question final test. No experience needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Plan a real project with a charter, schedule, budget and risk register, and run it with Scrum or Kanban.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Project Life Cycle',
    'Project Charters & SMART Objectives',
    'Stakeholder Management',
    'Scope & Work Breakdown Structures',
    'Gantt Charts & the Critical Path',
    'Budgets, Roles & RACI',
    'Risk Registers',
    'Agile & Scrum',
    'User Stories & Estimation',
    'Kanban, Burndown & Velocity',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/project-management-basics.svg',
  is_published: true,
  created_at: '2027-01-02T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_project_management_64',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_pmb_00',
      course_id: 'crs_project_management_64',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_pmb_00_00',
          section_id: 'sec_pmb_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Sunrise online shop example, quizzes and the final test.',
          implementation_tip: 'Pick a small real project to practise on as you go.',
          content: `### Welcome to Project Management Basics: Agile and Scrum

Every organisation runs projects: opening a new branch, launching a website, moving offices, running an event, building an app. Projects fail for the same few reasons again and again: unclear goals, a plan nobody follows, a budget that quietly runs out, risks nobody saw coming, and people who don't know who's doing what. **Project management** is the set of simple, practical habits that prevent those failures.

This course teaches those habits from zero, in two parts: **planning and controlling** a project (scope, schedule, budget and risk), and **agile** ways of working (**Scrum** and **Kanban**), which most technology teams now use. You don't need any experience or special software.

![The project life cycle: initiate the project, plan it, carry out the work, monitor and control progress throughout, then close it and capture lessons learned.](/lesson-images/project-management/life-cycle.svg)

#### 1. What you'll be able to do by the end

- Explain what a **project** is, the **project life cycle** and the **triple constraint** of scope, time and cost.
- Start a project well with a **business case**, **SMART objectives**, a **project charter** and a **stakeholder map**.
- Define **scope** with a **work breakdown structure**, and stop **scope creep**.
- Build a **schedule** with dependencies, a **Gantt chart** and the **critical path**.
- Plan a **budget** and roles with a **RACI chart**, and manage **risks** with a **risk register**.
- Explain **agile** values and choose between predictive, agile and hybrid approaches.
- Run **Scrum**: its roles, events and artifacts, with **user stories**, **story points** and a **Definition of Done**.
- Use **Kanban** boards, **WIP limits**, **burndown charts** and **velocity** to manage flow.
- Write clear **status reports**, handle **change requests**, lead people, use **AI tools** sensibly and **close** a project.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No experience needed |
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

**A running example.** If you've taken ReactJav's Excel or Digital Marketing courses, you've met **Sunrise Mobile Accessories**, a shop in Ikeja, Lagos, that sells phone cases, chargers, power banks and earbuds. The owner, **Mrs Bello**, wants to launch an **online shop with home delivery** in time for the busy season. She asks **Chidi**, her operations lead, to manage the project: 10 weeks, a budget of **₦2,400,000** and a small team of a freelance web developer (**Femi**), a designer (**Ada**), the marketing lead (**Zainab**) and the warehouse lead (**Musa**). You'll follow Chidi from the first idea to the launch, then into agile sprints that keep improving the shop.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Project foundations** | What a project is; starting a project well | About 1 hour 30 minutes |
| **2. Scope and schedule** | Scope and the WBS; schedules, Gantt charts and the critical path | About 2 hours |
| **3. Budget, people and risk** | Budgets, resources and RACI; managing risk | About 2 hours |
| **4. Agile and Scrum** | Agile values and approaches; how Scrum works | About 2 hours |
| **5. Agile in practice** | User stories and estimation; Kanban, burndown and velocity | About 2 hours |
| **6. Running and closing projects** | Communication and change control; people, tools, AI and closing | About 1 hour 30 minutes |
| **7. Capstone and final test** | A full project plan, then revision | About 3 hours |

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
- **A spreadsheet tool** (free Google Sheets or Excel) for schedules, budgets and registers.
- **Optional:** a free account on a task board tool such as **Trello**, **Asana** or **Jira**. Their free plans are enough for this course.
- **A small real project of your own** to practise on, if you have one: a family event, a club activity, a side business task or a work project.

> **Free route:** Everything in this course can be done with a free spreadsheet, a free task board and paper. You never need to buy anything.

#### 6. Related ReactJav courses

- [AI for Project and Operations Management](/courses/ai-for-project-and-operations-management): take these skills further with AI tools.
- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets): schedules, budgets and trackers.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): report project results visually.
- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): how software teams work together day to day.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Project management is a set of practical habits that stop projects failing.
- The course covers planning and control (scope, schedule, budget, risk) and agile ways of working (Scrum and Kanban).
- The running example is Chidi managing Sunrise Mobile Accessories’ 10-week, ₦2,400,000 online shop launch.
- A free spreadsheet and a free task board are all you need.

#### Words to know
- **Project:** temporary work to create a unique result.
- **Project manager:** the person responsible for leading the project to its goals.
- **Agile:** ways of working that deliver in small steps and adapt to feedback.
- **Scrum / Kanban:** two popular agile frameworks.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pmb_00_01',
          section_id: 'sec_pmb_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_pre_1',
              lesson_id: 'les_pmb_00_01',
              question: 'Which of these is a project?',
              options: [
                'Answering customer calls and WhatsApp messages every day',
                'Launching a new online shop by March',
                'Opening up',
                'Paying staff salaries each month',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_pre_2',
              lesson_id: 'les_pmb_00_01',
              question: 'What does a work breakdown structure do?',
              options: [
                'Splits the work into smaller deliverables',
                'Shows the company’s profit',
                'Lists every employee’s salary, job title and start date',
                'Logs complaints',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_pre_3',
              lesson_id: 'les_pmb_00_01',
              question: 'What is the critical path?',
              options: [
                'The most expensive task in the whole project budget',
                'A route',
                'The longest chain of dependent tasks',
                'The task the manager likes best',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_pre_4',
              lesson_id: 'les_pmb_00_01',
              question: 'What is a risk register?',
              options: [
                'A list of every invoice the project has paid, with dates and amounts',
                'Prices',
                'A list of possible problems and plans for them',
                'A record of staff holidays',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_pre_5',
              lesson_id: 'les_pmb_00_01',
              question: 'In Scrum, who decides the order of the Product Backlog?',
              options: [
                'Whoever shouts loudest',
                'The newest developer',
                'The customer’s accountant',
                'The Product Owner',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_pre_6',
              lesson_id: 'les_pmb_00_01',
              question: 'How long is the Daily Scrum?',
              options: [
                '2 hours',
                '15 minutes',
                'A whole day',
                'There is no limit',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_pmb_pre_7',
              lesson_id: 'les_pmb_00_01',
              question: 'What is a user story?',
              options: [
                'A list of bugs in the code',
                'A password hint',
                'A short novel written about the company’s most loyal customers',
                'A short description of a feature from the user’s view',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_pmb_pre_8',
              lesson_id: 'les_pmb_00_01',
              question: 'What does a WIP limit on a Kanban board control?',
              options: [
                'How many items can be in progress at once',
                'Board uptime',
                'How many customers can buy',
                'How much each worker is paid for every item they finish',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_01',
      course_id: 'crs_project_management_64',
      title: 'Module 1: Project foundations',
      position: 2,
      lessons: [
        {
          id: 'les_pmb_01_01',
          section_id: 'sec_pmb_01',
          title: '1.1 What a project is, and what project managers do',
          type: 'article',
          summary: 'Projects and operations, the triple constraint, the life cycle and the people involved.',
          implementation_tip: 'Make trade-offs visible so the sponsor can decide.',
          content: `### What a project is, and what project managers do

Mrs Bello's shop runs well day to day: staff open up, serve customers, restock shelves and close. That's **operations**: ongoing, repeating work. Launching an online shop is different. It has a start and an end, and it creates something new. That makes it a **project**.

#### 1. Projects versus operations

![Projects compared with operations: a project is temporary, unique, has a clear end and creates something new, such as launching an online shop; operations are ongoing, repeating work that keeps the business running, such as serving customers daily.](/lesson-images/project-management/project-vs-ops.svg)

A **project** is temporary work to create a unique product, service or result. Examples: building a website, running a conference, opening a branch, moving to new software, writing a course. When the project ends, its result is usually handed over to operations: once the online shop is live, taking online orders becomes everyday work.

#### 2. The triple constraint

Every project balances three things:

- **Scope:** what will be delivered.
- **Time:** when it will be delivered.
- **Cost:** how much it will cost (money and people's time).

![The triple constraint: scope, time and cost are linked, with quality in the middle. Adding scope needs more time or money; cutting the budget means less scope or more time; a tighter deadline needs more money or less scope.](/lesson-images/project-management/triple-constraint.svg)

They're linked. If Mrs Bello adds a mobile app to the scope, the project needs more time or more money. If the budget is cut, something must give: less scope or a later launch. If none of them can move, **quality** suffers. A project manager's job is to make these trade-offs **visible** so the sponsor can decide, rather than letting them happen by accident.

#### 3. The project life cycle

Most projects move through five stages:

1. **Initiate:** agree why the project is worth doing, its goals and who's involved.
2. **Plan:** work out the scope, schedule, budget, risks and communication.
3. **Execute:** do the work and produce the deliverables.
4. **Monitor and control:** throughout the project, compare progress with the plan and fix problems early.
5. **Close:** hand over the result, release the team and record lessons learned.

In **predictive** (or "waterfall") projects, most planning happens up front. In **agile** projects, the team plans, builds and reviews in short cycles (Module 4). Both still need goals, a budget and someone keeping track.

#### 4. What a project manager does

The project manager (PM) is responsible for leading the project to its goals. Day to day, that means:

- **Planning** with the team, not alone.
- **Communicating**: keeping the sponsor, team and stakeholders informed.
- **Removing obstacles** so people can work.
- **Tracking** progress, budget and risks, and raising problems early.
- **Making trade-offs visible** and getting decisions from the right people.

A good PM doesn't need to be the best developer, designer or marketer on the team. Chidi doesn't know how to build a website; his job is to make sure Femi has what he needs, when he needs it, and that everyone works towards the same goal.

#### 5. Key people

- **Sponsor:** the person who wants the project, funds it and makes the big decisions. Here, Mrs Bello.
- **Project manager:** leads the project day to day. Here, Chidi.
- **Team:** the people doing the work: Femi, Ada, Zainab and Musa.
- **Stakeholders:** anyone affected by or able to affect the project, such as staff, customers, the delivery company and the payment provider.

#### 6. Your turn

1. List three projects and three operations from your own work, studies or community.
2. For one project, write what its scope, time and cost are.
3. Think of a project you've seen go wrong. Which part of the triple constraint broke first?

#### 7. Learn more

- [GOV.UK Service Manual: agile delivery](https://www.gov.uk/service-manual/agile-delivery): how UK government plans and runs digital projects`,
          lecture_notes: `#### Key points
- A project is temporary and creates something unique; operations are ongoing and repeat.
- The triple constraint links scope, time and cost; squeezing them affects quality.
- The life cycle: initiate, plan, execute, monitor and control, close.
- Predictive projects plan up front; agile projects plan in short cycles.
- PMs plan with the team, communicate, remove obstacles, track progress and make trade-offs visible.

#### Words to know
- **Operations:** ongoing work that keeps a business running.
- **Triple constraint:** the link between scope, time and cost.
- **Sponsor:** the person who funds the project and makes major decisions.
- **Stakeholder:** anyone affected by or able to affect the project.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pmb_01_02',
          section_id: 'sec_pmb_01',
          title: '1.2 Starting a project well: the business case, objectives and charter',
          type: 'article',
          summary: 'Business cases, SMART objectives, project charters, stakeholder maps and kick-off meetings.',
          implementation_tip: 'Always write down what is out of scope.',
          content: `### Starting a project well: the business case, objectives and charter

Many failed projects were doomed in the first week: nobody agreed what "done" meant. Before planning a single task, Chidi makes sure everyone agrees **why** the project exists, **what success looks like** and **who's involved**.

#### 1. The business case

A **business case** explains why a project is worth the money and effort. It doesn't need to be long. Chidi's one-page version:

- **Problem:** customers increasingly ask to order on WhatsApp and Instagram, but staff take orders by hand, and some are lost. Competitors already deliver.
- **Proposed project:** an online shop with card and transfer payments and home delivery in Lagos.
- **Cost:** ₦2,400,000 over 10 weeks.
- **Expected benefit:** online sales of about ₦1,500,000 a month within six months, at a 40% margin, which is about ₦600,000 gross profit a month.
- **Payback:** ₦2,400,000 ÷ ₦600,000 = about **4 months** after reaching that level.
- **Options considered:** do nothing; sell only through social media; build the shop (recommended).

#### 2. SMART objectives

Vague goals like "go online" can't be measured. **SMART** objectives are **Specific, Measurable, Achievable, Relevant** and **Time-bound**.

![Turning a vague goal into a SMART objective: “go online” becomes “launch an online shop with card and transfer payments and Lagos home delivery, taking at least 100 orders in its first month, by 1 March, within 2.4 million naira.”](/lesson-images/project-management/smart.svg)

#### 3. The project charter

The **project charter** is a short document that officially starts the project and gives the PM authority to use resources. The sponsor signs it. Chidi's charter fits on two pages:

![Sunrise Mobile’s project charter: the purpose, SMART objectives, what is in and out of scope, the 10-week timeline with a 1 March launch, a budget of 2.4 million naira, key risks, the sponsor Mrs Bello and the project manager Chidi.](/lesson-images/project-management/charter.svg)

Notice the **out of scope** line. Writing down what you're *not* doing prevents arguments later.

#### 4. Stakeholders

Stakeholders are anyone affected by or able to affect the project. Chidi lists them, then maps them by **power** (how much they can affect the project) and **interest** (how much they care about it):

![A power and interest grid: Mrs Bello has high power and high interest, so manage closely; the payment provider has high power but low interest, so keep satisfied; shop staff and loyal customers have low power but high interest, so keep informed; the building landlord has low power and low interest, so monitor.](/lesson-images/project-management/stakeholder-grid.svg)

- **Manage closely:** involve them in decisions and talk often.
- **Keep satisfied:** meet their requirements without overloading them with detail (the payment provider needs the right documents on time).
- **Keep informed:** regular, simple updates (shop staff need to know how online orders will reach them).
- **Monitor:** check in occasionally.

#### 5. The kick-off meeting

Once the charter is signed, Chidi holds a **kick-off meeting** with the team and key stakeholders: the goals, scope, timeline, roles, how the team will communicate and the next steps. Everyone leaves knowing what the project is and what they're doing first.

#### 6. Your turn

1. Write a one-paragraph business case for a small project of your own.
2. Turn its goal into a SMART objective.
3. List five stakeholders and place them on a power and interest grid.

#### 7. Learn more

- [Asana: SMART goals with examples](https://asana.com/resources/smart-goals)`,
          lecture_notes: `#### Key points
- A business case explains why the project is worth it: problem, cost, benefits, options.
- SMART objectives are specific, measurable, achievable, relevant and time-bound.
- The charter officially starts the project; it lists purpose, objectives, scope (in and out), budget, timeline and roles.
- Map stakeholders by power and interest: manage closely, keep satisfied, keep informed, monitor.
- A kick-off meeting gets everyone aligned on goals, roles and next steps.

#### Words to know
- **Business case:** the reasons a project is worth doing.
- **SMART:** specific, measurable, achievable, relevant, time-bound.
- **Project charter:** the document that authorises the project.
- **Kick-off meeting:** the first meeting of the project team.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pmb_01_03',
          section_id: 'sec_pmb_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of projects, the life cycle and starting a project.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_01',
              lesson_id: 'les_pmb_01_03',
              question: 'Which is an example of operations rather than a project?',
              options: [
                'Building a new website for the shop',
                'A one-off event',
                'Opening a second branch in Abuja',
                'Restocking shelves every week',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_02',
              lesson_id: 'les_pmb_01_03',
              question: 'The sponsor adds a mobile app to the scope. What usually has to change?',
              options: [
                'Nothing at all',
                'More time or more money',
                'The number of stakeholders',
                'The company’s name',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_03',
              lesson_id: 'les_pmb_01_03',
              question: 'Which stage of the life cycle runs throughout the project?',
              options: [
                'Close',
                'Initiate',
                'The kick-off meeting with the whole team',
                'Monitor and control',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_04',
              lesson_id: 'les_pmb_01_03',
              question: 'What does a project charter do?',
              options: [
                'Replaces the budget',
                'Records the final lessons learned',
                'Officially starts the project and gives the PM authority',
                'Lists every customer’s delivery address and phone number for the launch team',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_05',
              lesson_id: 'les_pmb_01_03',
              question: 'Which objective is SMART?',
              options: [
                '100 online orders in the first month, live by 1 March',
                'Become much more famous on social media than our competitors this year',
                'Sell more soon',
                'Do better online',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_02',
      course_id: 'crs_project_management_64',
      title: 'Module 2: Scope and schedule',
      position: 3,
      lessons: [
        {
          id: 'les_pmb_02_01',
          section_id: 'sec_pmb_02',
          title: '2.1 Scope: deciding exactly what you’ll deliver',
          type: 'article',
          summary: 'Requirements, MoSCoW, work breakdown structures, acceptance criteria and scope creep.',
          implementation_tip: 'Every new request goes through change control.',
          content: `### Scope: deciding exactly what you'll deliver

"We need an online shop" can mean a simple page with a WhatsApp button or a full store with accounts, wish lists and loyalty points. **Scope** pins down exactly what will be delivered, so the team, the sponsor and the budget all agree.

#### 1. Requirements

Chidi talks to Mrs Bello, Zainab, Musa and a few customers to gather **requirements**: what the shop must do. He then sorts them with **MoSCoW**:

![MoSCoW prioritisation for the online shop. Must have: product pages, basket, card and transfer payment, Lagos delivery. Should have: order tracking by SMS. Could have: customer reviews. Won’t have this time: a mobile app and loyalty points.](/lesson-images/project-management/moscow.svg)

- **Must have:** without it, the project fails.
- **Should have:** important, but the launch still works without it.
- **Could have:** nice extras if time and money allow.
- **Won't have (this time):** agreed to be left out, for now.

#### 2. The work breakdown structure (WBS)

A **work breakdown structure** splits the whole project into smaller and smaller **deliverables** until each piece is small enough to estimate, assign and track. The lowest level pieces are called **work packages**.

![The work breakdown structure for the online shop: the project splits into five deliverables: project management, website, product content, payments and delivery, and launch. Each splits into work packages, such as design and build under website, and photos and descriptions under product content.](/lesson-images/project-management/wbs.svg)

Good WBS habits:

- Describe **deliverables** (nouns: "product photos"), not activities, at the upper levels.
- The **100% rule**: the pieces add up to all the work, with nothing missing and nothing extra.
- Stop splitting when a work package can be estimated and given to one owner, usually something taking from a few days to two weeks.

#### 3. Acceptance criteria

For each deliverable, agree how you'll know it's finished. "Product photos" is accepted when: 120 products, each with at least three photos on a white background, at least 1,000 pixels wide, approved by Mrs Bello. Clear acceptance criteria avoid the classic argument: "That's not what I meant."

#### 4. Scope creep

**Scope creep** is the slow growth of a project's scope without matching changes to time, budget or resources. It usually arrives as small, reasonable requests: "Can we just add a loyalty scheme?" "Can customers also pay on delivery?"

Each request might be a good idea. The problem is adding it **without** deciding what gives. The cure is **change control** (Module 6): write the request down, assess its effect on scope, time, cost and risk, and let the sponsor decide. Zainab's request for customer reviews stays in the "could have" list unless Mrs Bello agrees to extra time or money.

#### 5. Your turn

1. List ten requirements for a project of your own and sort them with MoSCoW.
2. Draw a WBS with three or four deliverables and two or three work packages under each.
3. Write acceptance criteria for one deliverable.

#### 6. Learn more

- [Asana: work breakdown structures](https://asana.com/resources/work-breakdown-structure)`,
          lecture_notes: `#### Key points
- Gather requirements, then prioritise them with MoSCoW: must, should, could, won’t (this time).
- A WBS splits the project into deliverables and then work packages small enough to estimate and assign.
- The 100% rule: the WBS covers all the work and nothing extra.
- Acceptance criteria define when a deliverable is finished.
- Scope creep is uncontrolled growth in scope; handle requests through change control.

#### Words to know
- **Scope:** exactly what the project will deliver.
- **Requirement:** something the result must do or have.
- **Work package:** the lowest level of the WBS, owned by one person.
- **Scope creep:** scope growing without matching time or money.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_02_02',
          section_id: 'sec_pmb_02',
          title: '2.2 Building a schedule: estimates, dependencies and the critical path',
          type: 'article',
          summary: 'Estimating, dependencies, the critical path, float, Gantt charts and milestones.',
          implementation_tip: 'Protect the critical path and don’t spend the buffer early.',
          content: `### Building a schedule: estimates, dependencies and the critical path

The WBS says *what*. The schedule says *when*. Chidi needs to know whether a 1 March launch is realistic, and which tasks can't be allowed to slip.

#### 1. Estimating

For each work package, Chidi asks the person who'll do the work how long it will take. People who do the work estimate better than managers guessing for them. Useful techniques:

- **Expert judgement:** ask experienced people.
- **Comparison:** "the last website build took three weeks".
- **Three-point estimates:** optimistic, most likely and pessimistic. A common formula is (optimistic + 4 × most likely + pessimistic) ÷ 6. Femi estimates the build at 2, 3 and 5 weeks: (2 + 12 + 5) ÷ 6 = **3.2 weeks**, so about 3 weeks with a little risk.

#### 2. Dependencies

Some tasks can't start until others finish. Femi can't build the site until Ada has designed it. Products can't be loaded until the site is built and the photos are ready. Chidi lists the tasks, durations and dependencies:

![The online shop task list with durations and dependencies: A plan and charter, 1 week; B design the site, 2 weeks after A; C product photos, 2 weeks after A; D build the site, 3 weeks after B; E set up the delivery partner, 2 weeks after A; F load products, 1 week after C and D; G test everything, 1 week after E and F; H launch, 1 week after G.](/lesson-images/project-management/tasks.svg)

#### 3. The critical path

The **critical path** is the longest chain of dependent tasks from start to finish. It sets the shortest possible project length. Chidi adds up each chain:

| Chain | Weeks |
|---|---|
| A → B → D → F → G → H | 1 + 2 + 3 + 1 + 1 + 1 = **9** |
| A → C → F → G → H | 1 + 2 + 1 + 1 + 1 = 6 |
| A → E → G → H | 1 + 2 + 1 + 1 = 5 |

The longest chain is **9 weeks**, so that's the critical path. With a 10-week deadline, the project has just **one week of buffer**. Any delay to a critical task, such as the design or the build, delays the launch, unless it's recovered somewhere else on the path.

Tasks off the critical path have **float** (or slack): time they can slip without delaying the project.

- **Product photos (C)** finish at the end of week 3, but loading products (F) can't start until the build finishes at the end of week 6. So photos have **3 weeks of float**.
- **The delivery partner (E)** finishes at the end of week 3, but testing (G) starts after week 7. So it has **4 weeks of float**.

#### 4. The Gantt chart

A **Gantt chart** shows tasks as bars along a timeline, so everyone can see what happens when.

![A Gantt chart for the online shop over 10 weeks: plan in week 1; design in weeks 2 and 3; build in weeks 4 to 6; load products in week 7; test in week 8; launch in week 9, all on the critical path in red. Photos in weeks 2 and 3 and the delivery partner in weeks 2 and 3 are in blue because they have float. Week 10 is buffer.](/lesson-images/project-management/gantt.svg)

#### 5. Milestones

**Milestones** are important points in time with zero duration, used to check progress: "charter signed" (end of week 1), "design approved" (end of week 3), "site built" (end of week 6), "testing passed" (end of week 8) and "shop live" (end of week 9). Reporting against milestones keeps updates short and clear.

#### 6. Tips for realistic schedules

- **Include everything**: reviews, approvals, holidays and the time people spend on their normal jobs.
- **Don't plan people at 100%**; meetings and interruptions are real.
- **Protect the critical path**: give critical tasks your most reliable people and watch them closely.
- **Keep a buffer**, and don't spend it early.

#### 7. Your turn

1. List six tasks for your own project, with durations and dependencies.
2. Find the critical path by adding up each chain.
3. Draw a simple Gantt chart in a spreadsheet, with one row per task and one column per week.

#### 8. Learn more

- [Asana: the critical path method](https://asana.com/resources/critical-path-method)
- [Asana: Gantt chart basics](https://asana.com/resources/gantt-chart-basics)`,
          lecture_notes: `#### Key points
- Ask the people doing the work to estimate; three-point estimates allow for uncertainty.
- Dependencies show which tasks must finish before others start.
- The critical path is the longest chain of dependent tasks; it sets the project length.
- Tasks off the critical path have float; a delay on the critical path delays the project.
- Gantt charts show tasks over time; milestones mark key checkpoints.
- Sunrise: critical path 9 weeks, deadline 10 weeks, so 1 week of buffer.

#### Words to know
- **Dependency:** a task that must wait for another.
- **Critical path:** the longest chain of dependent tasks.
- **Float (slack):** how long a task can slip without delaying the project.
- **Milestone:** a key checkpoint with no duration.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_02_03',
          section_id: 'sec_pmb_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of scope and scheduling.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_06',
              lesson_id: 'les_pmb_02_03',
              question: 'In MoSCoW, what does “Won’t have” mean?',
              options: [
                'Already finished',
                'Agreed to leave out this time',
                'The most important features of all',
                'Banned from the product forever',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_07',
              lesson_id: 'les_pmb_02_03',
              question: 'What is the 100% rule for a WBS?',
              options: [
                'Every task must take 100 hours',
                'Everyone must work 100% of their time on the project',
                'It covers all the work and nothing extra',
                'Spend the full budget',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_08',
              lesson_id: 'les_pmb_02_03',
              question: 'What is scope creep?',
              options: [
                'Scope growing without changes to time or money',
                'The team getting smaller',
                'A refund',
                'A task finishing earlier than planned, leaving the team with spare time',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_09',
              lesson_id: 'les_pmb_02_03',
              question: 'Chains take 9, 6 and 5 weeks. How long is the critical path?',
              options: [
                '20 weeks',
                '6 weeks',
                '5 weeks',
                '9 weeks',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_10',
              lesson_id: 'les_pmb_02_03',
              question: 'Photos finish in week 3 but aren’t needed until after week 6. What do they have?',
              options: [
                'Float of 3 weeks',
                'A budget overrun',
                'No float at all',
                'A critical dependency',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_11',
              lesson_id: 'les_pmb_02_03',
              question: 'A three-point estimate is 2, 3 and 5 weeks. What does the formula give?',
              options: [
                'About 5 weeks',
                'Exactly 2 weeks',
                'Exactly 10 weeks',
                'About 3.2 weeks',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_03',
      course_id: 'crs_project_management_64',
      title: 'Module 3: Budget, people and risk',
      position: 4,
      lessons: [
        {
          id: 'les_pmb_03_01',
          section_id: 'sec_pmb_03',
          title: '3.1 Budgets, resources and who does what',
          type: 'article',
          summary: 'Building and tracking a budget, contingency, resources and RACI charts.',
          implementation_tip: 'Report differences from the budget early, with causes.',
          content: `### Budgets, resources and who does what

Money and people are always limited. In this lesson, Chidi builds the budget, plans who works when, and makes sure every task has a clear owner.

#### 1. Building the budget

Chidi estimates the cost of each WBS deliverable, using quotes where possible:

![The online shop budget of 2.4 million naira: website design and build 1.2 million, product photos 250,000, delivery and payment setup 300,000, launch marketing 400,000, and a contingency reserve of 250,000.](/lesson-images/project-management/budget.svg)

| Item | Cost |
|---|---|
| Website design and build | ₦1,200,000 |
| Product photos | ₦250,000 |
| Delivery and payment setup | ₦300,000 |
| Launch marketing | ₦400,000 |
| **Contingency reserve** | ₦250,000 |
| **Total** | **₦2,400,000** |

The **contingency reserve** (about 10% here) is money set aside for risks that actually happen. It isn't spare money for extra features.

#### 2. Tracking spending

Each week, Chidi compares what was **planned to be spent by now** with what was **actually spent**. At the end of week 5:

| | Amount |
|---|---|
| Planned spending to date | ₦1,100,000 |
| Actual spending to date | ₦1,250,000 |
| Difference | ₦150,000 over (about 13.6%) |

₦150,000 ÷ ₦1,100,000 = 13.6% over. The cause: extra photo retakes after the first batch had poor lighting. Chidi reports it straight away, explains the cause and proposes covering it from contingency. Problems reported early can be fixed; problems hidden until the end can't.

#### 3. Resources

**Resources** are the people, equipment and materials the project needs. Chidi checks that people are available when the schedule needs them. Ada, the designer, is also running Sunrise's social media, so Chidi agrees with Mrs Bello that she'll spend three days a week on the project in weeks 2 and 3. Ignoring people's other work is one of the most common reasons schedules slip.

#### 4. The RACI chart

Confusion about who does what wastes time. A **RACI chart** shows, for each task, who is:

- **R – Responsible:** does the work.
- **A – Accountable:** owns the result and approves it. **Only one person** per task.
- **C – Consulted:** gives input before decisions (two-way).
- **I – Informed:** kept up to date (one-way).

![A RACI chart for four tasks. Design the site: Ada responsible, Chidi accountable, Zainab consulted, Mrs Bello informed. Build the site: Femi responsible, Chidi accountable, Ada consulted. Set up delivery: Musa responsible, Chidi accountable. Approve the launch: Mrs Bello accountable, Chidi responsible, the team informed.](/lesson-images/project-management/raci.svg)

Check a RACI chart for problems: no A on a row means nobody owns it; several As means confusion; someone with an R on everything is overloaded.

#### 5. Your turn

1. Build a simple budget for your project, with a contingency reserve of about 10%.
2. Make a RACI chart for four tasks and check every row has exactly one A.

#### 6. Learn more

- [Asana: RACI charts with examples](https://asana.com/resources/raci-chart)`,
          lecture_notes: `#### Key points
- Build the budget from the WBS using quotes; add a contingency reserve for risks.
- Compare planned and actual spending regularly, and report differences early with causes.
- Check people’s availability, including their other work.
- RACI: responsible, accountable (only one), consulted, informed.

#### Words to know
- **Contingency reserve:** money set aside for risks that happen.
- **Resource:** a person, piece of equipment or material the project needs.
- **RACI chart:** a table showing who is responsible, accountable, consulted and informed.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_03_02',
          section_id: 'sec_pmb_03',
          title: '3.2 Managing risk: planning for what might go wrong',
          type: 'article',
          summary: 'Risks and issues, risk workshops, probability and impact, responses, owners and opportunities.',
          implementation_tip: 'A risk owned by everyone is owned by no one.',
          content: `### Managing risk: planning for what might go wrong

Something always goes wrong in a project. Good project managers aren't surprised: they list what **might** go wrong, decide what to do about the biggest threats, and keep checking.

#### 1. Risks and issues

- A **risk** is something that **might** happen and would affect the project: "the developer might be delayed by another client".
- An **issue** is something that **has** happened: "the payment provider has rejected our application".

Risks can be managed before they happen. Issues need action now. When a risk happens, it becomes an issue.

#### 2. Identifying risks

Chidi runs a 30-minute risk workshop with the team. Good prompts: What went wrong on similar projects? What are we assuming? Who or what do we depend on? Write each risk as a cause and an effect: "Because Femi has another client, the build might take longer, delaying the launch."

#### 3. Assessing risks

Score each risk for **probability** (how likely, 1 to 5) and **impact** (how bad, 1 to 5). Multiply them to get a **risk score** out of 25.

![The online shop risk register with scores out of 25: developer delayed, probability 3, impact 4, score 12; delivery partner pulls out, 2 and 5, score 10; payment approval slow, 3 and 3, score 9; low launch traffic, 3 and 3, score 9; poor product photos, 2 and 2, score 4.](/lesson-images/project-management/risk-register.svg)

#### 4. Responding to risks

For each important risk, choose a response:

![Four ways to respond to a threat: avoid it by changing the plan; reduce it by lowering its probability or impact; transfer it to someone else, for example with a contract or insurance; or accept it and keep a contingency plan.](/lesson-images/project-management/risk-responses.svg)

Chidi's responses:

- **Developer delayed (12): reduce.** Agree weekly demos with Femi and a contract with dates; identify a backup developer.
- **Delivery partner pulls out (10): reduce and plan.** Get quotes from a second delivery company now, so there's a backup ready.
- **Payment approval slow (9): reduce.** Apply in week 1, not week 6, and prepare all documents in advance.
- **Low launch traffic (9): reduce.** Zainab plans launch posts, emails to existing customers and a small ad budget.
- **Poor product photos (4): accept.** Low score; retakes are possible within the schedule's float.

Every risk has an **owner** who watches it and acts. A risk owned by "everyone" is owned by no one.

#### 5. Keeping the register alive

A risk register written once and never opened is useless. Chidi reviews it in the weekly team meeting: new risks, changed scores, closed risks. In week 4, the payment provider asks for extra documents. Because the application went in early, there's still time. A risk that was managed early became a small issue instead of a delayed launch.

#### 6. Opportunities

Not all uncertainty is bad. **Opportunities** are possible events that would help, such as "a popular tech blogger may review the shop". Chidi notes it and Zainab plans to make it more likely by sending the blogger a sample.

#### 7. Your turn

1. List five risks for your project, written as cause and effect.
2. Score each for probability and impact, then multiply.
3. Choose a response and an owner for the top three.

#### 8. Learn more

- [Asana: how to create a risk register](https://asana.com/resources/risk-register)`,
          lecture_notes: `#### Key points
- A risk might happen; an issue has happened.
- Identify risks with the team, written as cause and effect.
- Score probability × impact (each 1–5) and focus on the highest scores.
- Responses: avoid, reduce, transfer, accept; every risk needs one owner.
- Review the register regularly; also look for opportunities.

#### Words to know
- **Risk:** an uncertain event that would affect the project.
- **Issue:** a problem that is happening now.
- **Risk register:** a list of risks with scores, responses and owners.
- **Risk owner:** the person who watches a risk and acts on it.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_03_03',
          section_id: 'sec_pmb_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of budgets, roles and risk.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_12',
              lesson_id: 'les_pmb_03_03',
              question: 'What is a contingency reserve for?',
              options: [
                'The manager’s bonus',
                'Risks that actually happen',
                'Extra features the team likes',
                'Paying for the kick-off party',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_13',
              lesson_id: 'les_pmb_03_03',
              question: 'Planned spending is ₦1,100,000 and actual is ₦1,250,000. What is the position?',
              options: [
                '₦150,000 over budget to date',
                '₦150,000 under budget to date',
                '₦1,250,000 over budget',
                'Exactly on budget',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_14',
              lesson_id: 'les_pmb_03_03',
              question: 'In a RACI chart, how many people should be Accountable for a task?',
              options: [
                'None',
                'Everyone on the team',
                'Exactly one',
                'At least three',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_15',
              lesson_id: 'les_pmb_03_03',
              question: 'What is the difference between a risk and an issue?',
              options: [
                'A risk might happen; an issue has happened',
                'Risks are always good news',
                'Issues are budget only',
                'They mean exactly the same thing and can be used interchangeably',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_16',
              lesson_id: 'les_pmb_03_03',
              question: 'A risk has probability 3 and impact 4. What is its score?',
              options: [
                '1',
                '7',
                '34',
                '12',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_17',
              lesson_id: 'les_pmb_03_03',
              question: 'Getting quotes from a second delivery company is which response?',
              options: [
                'Avoid',
                'Reduce',
                'Accept',
                'Ignore',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_04',
      course_id: 'crs_project_management_64',
      title: 'Module 4: Agile and Scrum',
      position: 5,
      lessons: [
        {
          id: 'les_pmb_04_01',
          section_id: 'sec_pmb_04',
          title: '4.1 Agile: a different way to run projects',
          type: 'article',
          summary: 'Predictive, agile and hybrid approaches, the Agile Manifesto and common misunderstandings.',
          implementation_tip: 'Choose the approach that fits the work.',
          content: `### Agile: a different way to run projects

The online shop launches on time. But Mrs Bello now wants to keep improving it: order tracking, reviews, a loyalty scheme, faster checkout. Nobody knows exactly which improvements customers will value most. For work like this, where needs change and learning matters, many teams use **agile** approaches.

#### 1. Predictive and agile

![Predictive compared with agile delivery. Predictive: plan everything up front, deliver once at the end, changes are controlled and costly, best when requirements are clear and stable. Agile: plan a little at a time, deliver working pieces every few weeks, welcome changes based on feedback, best when needs are uncertain.](/lesson-images/project-management/predictive-vs-agile.svg)

- **Predictive** (often called **waterfall**) works well when the requirements are clear and unlikely to change, and when changes late on are expensive: constructing a building, moving offices, running a regulated process.
- **Agile** works well when the requirements are uncertain, feedback is valuable and the product can be delivered in small working pieces: software, websites, marketing campaigns, new services.
- **Hybrid** approaches mix both. Sunrise's launch had a fixed deadline, budget and contracts (predictive), while the website itself was built and reviewed in short cycles (agile). Many real projects are hybrid.

Neither is "better". Choose the approach that fits the work.

#### 2. The Agile Manifesto

In 2001, seventeen software practitioners wrote the **Manifesto for Agile Software Development**. It has four values:

![The four values of the Agile Manifesto: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.](/lesson-images/project-management/manifesto.svg)

The manifesto adds: "while there is value in the items on the right, we value the items on the left more." Agile doesn't mean no plans or no documents; it means not letting them get in the way of delivering value. It also lists **twelve principles**, such as delivering working software frequently, welcoming changing requirements and reflecting regularly on how to become more effective.

#### 3. Iterative and incremental

Agile teams work **iteratively** (in repeated cycles of plan, build, review) and **incrementally** (adding working pieces each cycle). Instead of delivering the full shop after 10 weeks, an agile team might deliver:

1. A simple product catalogue with WhatsApp ordering.
2. Then a basket and card payments.
3. Then delivery booking.
4. Then order tracking.

Each piece is usable, so customers can give feedback early, and the most valuable features arrive first.

#### 4. Common misunderstandings

- **"Agile means no planning."** Agile teams plan constantly, just in smaller pieces.
- **"Agile means no deadlines."** Many agile teams work to fixed dates and budgets; they adjust scope instead.
- **"Agile is only for software."** Marketing, HR, schools and governments use agile ideas.
- **"We hold daily meetings, so we're agile."** Rituals without feedback, working results and improvement aren't agile.

#### 5. Your turn

1. For three projects you know, decide whether predictive, agile or hybrid would fit best, and why.
2. Pick one Agile Manifesto value and describe a time it would have helped a project you saw.

#### 6. Learn more

- [Manifesto for Agile Software Development](https://agilemanifesto.org/)
- [The twelve principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html)
- [GOV.UK: agile and government services](https://www.gov.uk/service-manual/agile-delivery/agile-government-services-introduction)`,
          lecture_notes: `#### Key points
- Predictive (waterfall) suits clear, stable requirements; agile suits uncertain needs and fast feedback; hybrid mixes both.
- The Agile Manifesto (2001) has four values and twelve principles.
- Agile values the left-hand items more, but still uses plans, documents, tools and contracts.
- Agile work is iterative (repeated cycles) and incremental (working pieces each cycle).
- Agile still involves planning and often fixed dates; scope is what flexes.

#### Words to know
- **Predictive / waterfall:** plan up front, deliver at the end.
- **Agile:** deliver in small working pieces and adapt to feedback.
- **Hybrid:** a mix of predictive and agile.
- **Increment:** a working piece of the product added in a cycle.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_04_02',
          section_id: 'sec_pmb_04',
          title: '4.2 How Scrum works',
          type: 'article',
          summary: 'The Scrum Team, the events and their timeboxes, the artifacts and the Definition of Done.',
          implementation_tip: 'The Scrum Master is a coach, not a boss.',
          content: `### How Scrum works

**Scrum** is the most widely used agile framework. It's deliberately simple: a small team, a few clear responsibilities, a regular rhythm of events and a handful of artifacts. The official description, the **Scrum Guide**, is free and short. This lesson follows its current version.

#### 1. The Scrum Team

A **Scrum Team** is small, typically **10 or fewer people**, with three accountabilities:

![The Scrum Team: the Product Owner, who maximises the value of the product and orders the Product Backlog; the Scrum Master, who helps the team use Scrum well and removes impediments; and the Developers, who create a usable increment every sprint.](/lesson-images/project-management/scrum-team.svg)

- **Product Owner:** responsible for maximising the value of the product. They manage the **Product Backlog**, deciding what's in it and its order. One person, not a committee. At Sunrise, Zainab takes this role because she knows the customers best.
- **Scrum Master:** helps the team understand and use Scrum, removes **impediments** (blockers) and helps the team improve. A coach, not a boss. Chidi takes this role.
- **Developers:** the people who create the work each sprint. In Scrum, "Developers" means everyone doing the work, not only programmers: Femi, Ada and Musa.

#### 2. The events

![The Scrum cycle: the Product Backlog feeds Sprint Planning, which creates the Sprint Backlog; the team works through a sprint of one month or less with a 15-minute Daily Scrum; the sprint ends with a Sprint Review of the increment and a Sprint Retrospective, then the next sprint begins.](/lesson-images/project-management/scrum-cycle.svg)

- **The Sprint:** a fixed-length cycle of **one month or less** (two weeks is common). A new sprint starts as soon as the last one ends. All the other events happen inside it.
- **Sprint Planning:** the team decides **why** this sprint is valuable (the **Sprint Goal**), **what** can be done and **how**. Timeboxed to a maximum of **eight hours** for a one-month sprint, usually shorter for shorter sprints.
- **Daily Scrum:** a **15-minute** event for the Developers to check progress towards the Sprint Goal and adjust the plan for the next day.
- **Sprint Review:** the team shows what they built to stakeholders and discusses what to do next. A working session, not just a presentation. Maximum **four hours** for a one-month sprint.
- **Sprint Retrospective:** the team discusses how they worked, what went well, what didn't and what to improve. Maximum **three hours** for a one-month sprint.

#### 3. The artifacts

Each artifact has a **commitment** that gives it focus:

| Artifact | What it is | Commitment |
|---|---|---|
| **Product Backlog** | The ordered list of everything that might improve the product | **Product Goal**: the long-term objective |
| **Sprint Backlog** | The Sprint Goal, the items chosen for the sprint and the plan to deliver them | **Sprint Goal**: the single objective for the sprint |
| **Increment** | A usable step towards the Product Goal | **Definition of Done**: the quality standard every increment meets |

Sunrise's Product Goal: *"Make the online shop the easiest way to buy phone accessories in Lagos."* Sprint 1's goal: *"Customers can track their order without calling us."*

#### 4. The Definition of Done

The **Definition of Done** is a shared checklist that every item must meet before it counts as finished. Sunrise's version: works on phones and laptops; tested by someone other than the builder; no known serious bugs; product text checked; live on the website. Without it, "done" means different things to different people, and unfinished work piles up.

#### 5. Scrum at Sunrise

After the launch, the team runs **two-week sprints**. Sprint Planning on Monday morning (about two hours), a 15-minute Daily Scrum at 9:30 each day, a Sprint Review with Mrs Bello and two shop staff on the second Friday, then a retrospective. The first retrospective finds that Musa was often pulled away to the warehouse; the team agrees to keep his project time to mornings.

#### 6. Your turn

1. Write a Product Goal and a Sprint Goal for a product you use or work on.
2. Write a five-point Definition of Done for that product.

#### 7. Learn more

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html): the official, free description of Scrum
- [Scrum.org: what is Scrum?](https://www.scrum.org/learning-series/what-is-scrum)
- [Atlassian: Scrum explained](https://www.atlassian.com/agile/scrum)
- [Atlassian: sprint retrospectives](https://www.atlassian.com/agile/scrum/retrospectives)`,
          lecture_notes: `#### Key points
- A Scrum Team is small (typically 10 or fewer): Product Owner, Scrum Master and Developers.
- The Product Owner orders the Product Backlog; the Scrum Master coaches and removes impediments; Developers build the increment.
- Events: the Sprint (one month or less), Sprint Planning, Daily Scrum (15 minutes), Sprint Review and Sprint Retrospective.
- Artifacts and commitments: Product Backlog (Product Goal), Sprint Backlog (Sprint Goal), Increment (Definition of Done).
- Timeboxes for a one-month sprint: planning 8 hours, review 4 hours, retrospective 3 hours at most.

#### Words to know
- **Sprint:** a fixed-length cycle of one month or less.
- **Product Backlog:** the ordered list of work for the product.
- **Impediment:** something blocking the team’s progress.
- **Definition of Done:** the quality checklist for finished work.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_04_03',
          section_id: 'sec_pmb_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of agile and Scrum.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_18',
              lesson_id: 'les_pmb_04_03',
              question: 'When does a predictive (waterfall) approach fit best?',
              options: [
                'When requirements are clear and stable',
                'When nobody knows what users want',
                'When feedback changes the plan weekly',
                'When the product can’t be planned at all',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_19',
              lesson_id: 'les_pmb_04_03',
              question: 'Which is one of the Agile Manifesto’s four values?',
              options: [
                'Tools over people',
                'Responding to change over following a plan',
                'Comprehensive documentation over working software',
                'Contracts over customer collaboration',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_20',
              lesson_id: 'les_pmb_04_03',
              question: 'Who orders the Product Backlog in Scrum?',
              options: [
                'The newest Developer',
                'The company’s accountant',
                'The Product Owner',
                'The Scrum Master',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_21',
              lesson_id: 'les_pmb_04_03',
              question: 'What is the Scrum Master’s main job?',
              options: [
                'Assigning tasks to each Developer every morning and checking their hours',
                'Writing all of the code',
                'Helping the team use Scrum and removing impediments',
                'Approving the budget',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_22',
              lesson_id: 'les_pmb_04_03',
              question: 'What is the maximum length of a sprint?',
              options: [
                'One year',
                'One month',
                'Six months',
                'One week',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_23',
              lesson_id: 'les_pmb_04_03',
              question: 'Which commitment belongs to the Increment?',
              options: [
                'The signed project charter and business case',
                'The Product Goal',
                'The Sprint Goal',
                'The Definition of Done',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_05',
      course_id: 'crs_project_management_64',
      title: 'Module 5: Agile in practice',
      position: 6,
      lessons: [
        {
          id: 'les_pmb_05_01',
          section_id: 'sec_pmb_05',
          title: '5.1 User stories, estimation and the backlog',
          type: 'article',
          summary: 'User stories, INVEST, acceptance criteria, story points, planning poker and ordering the backlog.',
          implementation_tip: 'The “so that” matters most.',
          content: `### User stories, estimation and the backlog

Sunrise's Product Backlog is full of ideas: order tracking, reviews, loyalty points, saved addresses, gift wrapping. To decide what to build and how much fits in a sprint, the team writes each idea as a **user story** and **estimates** it.

#### 1. User stories

A **user story** describes a feature from the point of view of the person who wants it:

> **As a** [type of user], **I want** [something], **so that** [benefit].

![A user story card: As a customer, I want to track my order, so that I know when to be home for the delivery. Acceptance criteria: given an order has been dispatched, when the customer opens the tracking link, then they see the rider’s estimated arrival time. Estimate: 5 points.](/lesson-images/project-management/user-story.svg)

The "so that" part matters most: it explains **why**, which helps the team find the simplest way to deliver the value.

Good stories follow the **INVEST** guideline: **Independent**, **Negotiable**, **Valuable**, **Estimable**, **Small** (fits in a sprint) and **Testable**. Big stories, called **epics**, are split into smaller ones: "loyalty scheme" becomes "earn points on orders", "see my points balance" and "spend points at checkout".

#### 2. Acceptance criteria

**Acceptance criteria** say exactly when a story is done. A common format is **Given, When, Then**: *Given* a situation, *when* something happens, *then* this is the result. They turn vague requests into testable promises.

#### 3. Estimating with story points

Many agile teams estimate **relative size** rather than hours, using **story points**. A 2-point story is about twice the effort, complexity and uncertainty of a 1-point story. Teams often use a sequence like **1, 2, 3, 5, 8, 13**; the growing gaps show that bigger work is less certain.

![Planning poker: each team member privately picks a card from 1, 2, 3, 5, 8 and 13 for the order tracking story, then all reveal at once. Femi shows 8, Ada 3, Musa 5. The highest and lowest explain their reasons, then the team votes again and agrees on 5.](/lesson-images/project-management/planning-poker.svg)

In **planning poker**, everyone reveals their estimate at once, so nobody just copies the most senior person. When estimates differ, the discussion is valuable: Femi chose 8 because the delivery company's system is hard to connect to; Ada chose 3 because she'd only thought about the screen. Now everyone understands the work better.

Story points are for the team's planning only. Comparing points between teams, or using them to judge individuals, makes people inflate their estimates and destroys their usefulness.

#### 4. Ordering the backlog

The Product Owner orders the backlog by **value**, **cost**, **risk** and **dependencies**, usually putting the most valuable, best-understood items at the top. Items near the top are small and detailed; items further down can stay rough. Regularly refining the backlog (adding detail, splitting and estimating) is called **backlog refinement**.

Zainab looks at customer messages: 40% of calls to the shop are "Where is my order?". Order tracking goes to the top.

#### 5. Your turn

1. Write three user stories for a product you use, in "As a, I want, so that" form.
2. Write Given, When, Then acceptance criteria for one of them.
3. Split an epic into three smaller stories.

#### 6. Learn more

- [Atlassian: user stories with examples](https://www.atlassian.com/agile/project-management/user-stories)
- [Atlassian: story points and estimation](https://www.atlassian.com/agile/project-management/estimation)`,
          lecture_notes: `#### Key points
- User stories: “As a…, I want…, so that…”; the “so that” explains the value.
- INVEST: independent, negotiable, valuable, estimable, small, testable; split epics into smaller stories.
- Acceptance criteria, often Given/When/Then, define when a story is done.
- Story points estimate relative size; planning poker avoids anchoring and starts useful discussion.
- Never use story points to compare teams or judge individuals.
- The Product Owner orders the backlog by value, cost, risk and dependencies.

#### Words to know
- **User story:** a short feature description from the user’s view.
- **Epic:** a large story that needs splitting.
- **Story point:** a unit of relative size for estimating.
- **Backlog refinement:** adding detail, splitting and estimating backlog items.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_05_02',
          section_id: 'sec_pmb_05',
          title: '5.2 Kanban, burndown charts and velocity',
          type: 'article',
          summary: 'Kanban boards, WIP limits, flow measures, burndown charts, velocity and tools.',
          implementation_tip: 'Stop starting, start finishing.',
          content: `### Kanban, burndown charts and velocity

Musa's warehouse team doesn't work in sprints: orders arrive all day, every day. For continuous work like this, **Kanban** is often a better fit. And for both Scrum and Kanban teams, a few simple charts show whether work is flowing.

#### 1. Kanban boards

**Kanban** focuses on visualising work and improving its **flow**. The Kanban Guide describes three practices: **defining and visualising the workflow**, **actively managing items in the workflow** and **improving the workflow**.

![The warehouse Kanban board with five columns: New orders (6), Picking (2 of a limit of 3), Packing (3 of a limit of 3, full), Out for delivery (4) and Delivered. Because Packing is at its limit, pickers help pack instead of starting new orders.](/lesson-images/project-management/kanban-board.svg)

#### 2. WIP limits

A **work in progress (WIP) limit** caps how many items can be in a column at once. When "Packing" reaches its limit of 3, nobody starts picking another order; instead, they help clear the packing backlog.

It feels slower, but it's faster overall: starting lots of work and finishing little creates queues, mistakes and delays. "Stop starting, start finishing" is a good Kanban motto. WIP limits also reveal **bottlenecks**: if packing is always full, the team needs a better packing process or more packing help.

#### 3. Measuring flow

- **Cycle time:** how long an item takes from starting work to finished. Musa measures order placed to delivered, averaging 1.5 days, and aims to cut it to 1 day.
- **Throughput:** how many items are finished per day or week.
- **Work in progress:** how many items are being worked on.

#### 4. Burndown charts

A **sprint burndown chart** shows how much work is left in the sprint, day by day, compared with an ideal straight line.

![A sprint burndown chart over 10 working days: the ideal line falls steadily from 20 points to 0. The actual line stays flat for the first day, falls slowly, stays flat on day 5 because of a blocker, then drops quickly to reach 0 on day 10.](/lesson-images/project-management/burndown.svg)

Read it like this:

- **Above the ideal line:** behind schedule. Discuss it at the Daily Scrum.
- **Flat sections:** nothing finished, often a blocker. On day 5, Femi was waiting for the delivery company's test account; Chidi chased it.
- **Big drops at the end** can mean work was finished in a rush, or that items were too big to finish one at a time.

#### 5. Velocity

**Velocity** is the number of story points a Scrum team completes per sprint. Sunrise's first three sprints:

![Velocity over three sprints: 18 points in sprint 1, 22 in sprint 2 and 20 in sprint 3, an average of 20 points per sprint.](/lesson-images/project-management/velocity.svg)

Average velocity = (18 + 22 + 20) ÷ 3 = **20 points**. The rest of the backlog for the loyalty scheme is estimated at **100 points**, so it should take about 100 ÷ 20 = **5 sprints**, or roughly **10 weeks** with two-week sprints. That's a forecast, not a promise, and it improves as the team learns.

Velocity is a planning tool for **one** team. Pushing a team to "increase velocity" usually just inflates the estimates.

#### 6. Tools

Boards can be physical (sticky notes on a wall) or digital. **Trello**, **Asana** and **Jira** all have free plans with boards, cards, due dates and checklists, and Jira adds burndown and velocity charts. A shared spreadsheet also works for small teams. Pick the simplest tool your team will actually keep up to date.

#### 7. Your turn

1. Draw a Kanban board for a process you know, with at least four columns and a WIP limit on the busiest one.
2. A team completed 15, 21 and 18 points in three sprints. What's its average velocity, and how many sprints would 72 points take?

#### 8. Learn more

- [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/2025.5/)
- [Atlassian: Kanban explained](https://www.atlassian.com/agile/kanban)
- [Atlassian: burndown charts](https://www.atlassian.com/agile/tutorials/burndown-charts)
- [Trello guides](https://trello.com/guide): a free board tool`,
          lecture_notes: `#### Key points
- Kanban suits continuous work; its practices are visualising the workflow, actively managing items and improving the workflow.
- WIP limits cap work in progress: stop starting, start finishing; they reveal bottlenecks.
- Measure cycle time, throughput and work in progress.
- Burndown charts show work left in a sprint against an ideal line; flat sections often mean blockers.
- Velocity is points completed per sprint; use the average to forecast, never to compare teams.
- Sunrise: velocity 20; 100 points ≈ 5 sprints ≈ 10 weeks.

#### Words to know
- **WIP limit:** the most items allowed in a workflow stage at once.
- **Cycle time:** how long an item takes from start to finish.
- **Burndown chart:** a chart of work remaining over time.
- **Velocity:** story points completed per sprint.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_05_03',
          section_id: 'sec_pmb_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of user stories, estimation and flow.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_24',
              lesson_id: 'les_pmb_05_03',
              question: 'What does the “so that” part of a user story explain?',
              options: [
                'Why the feature is valuable',
                'How many hours it takes',
                'Which developer will build the feature and when',
                'Which tool to use',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_25',
              lesson_id: 'les_pmb_05_03',
              question: 'Why does planning poker reveal estimates at the same time?',
              options: [
                'So people don’t just copy others',
                'So nobody needs to discuss',
                'So the meeting ends faster',
                'So the manager can pick the answer',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_26',
              lesson_id: 'les_pmb_05_03',
              question: 'What does a WIP limit help a team do?',
              options: [
                'Pay workers by the hour',
                'Start as many items as possible so everyone stays busy',
                'Hide bottlenecks',
                'Finish work before starting more',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_27',
              lesson_id: 'les_pmb_05_03',
              question: 'A burndown line stays flat for two days. What does it usually mean?',
              options: [
                'The chart is broken',
                'The sprint finished early and the team is waiting for the next one',
                'The team is ahead of plan',
                'Nothing was finished, often because of a blocker',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_28',
              lesson_id: 'les_pmb_05_03',
              question: 'Velocity was 18, 22 and 20 points. What is the average?',
              options: [
                '18 points',
                '60 points',
                '20 points',
                '22 points',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_29',
              lesson_id: 'les_pmb_05_03',
              question: 'With velocity 20, how many sprints might 100 points take?',
              options: [
                'About 100',
                'About 5',
                'About 2',
                'About 20',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_06',
      course_id: 'crs_project_management_64',
      title: 'Module 6: Running and closing projects',
      position: 7,
      lessons: [
        {
          id: 'les_pmb_06_01',
          section_id: 'sec_pmb_06',
          title: '6.1 Communication, status reports and change control',
          type: 'article',
          summary: 'Communication plans, RAG status reports, useful meetings and change control.',
          implementation_tip: 'Put decisions needed at the top of every report.',
          content: `### Communication, status reports and change control

Most project problems are really communication problems: a sponsor surprised by a delay, a team member who didn't know a decision changed, a stakeholder who felt ignored. In this lesson, Chidi sets up simple, regular communication and a fair way to handle changes.

#### 1. A communication plan

A **communication plan** says who needs what information, how often and how. Chidi's is a short table:

![Sunrise’s communication plan: the team has a 15-minute daily check-in and a weekly planning meeting; Mrs Bello receives a one-page status report every Friday and joins a monthly review; shop staff get a short WhatsApp update every two weeks; the delivery partner has a weekly call during setup.](/lesson-images/project-management/comms-plan.svg)

Match the message to the audience. Mrs Bello wants a one-page summary and decisions to make, not every technical detail. Shop staff want to know how online orders will reach them.

#### 2. Status reports

A good status report is short, honest and easy to scan. Many organisations use **RAG** status: **Red** (serious problem, needs help), **Amber** (some risk, being managed), **Green** (on track).

![A one-page status report for week 5: overall status amber; schedule green, design approved and build on track; budget amber, 150,000 naira over to date because of photo retakes, to be covered from contingency; risks amber, payment provider asked for more documents; decisions needed: approve using contingency; next week, finish the build.](/lesson-images/project-management/status-report.svg)

Tips:

- Put the **overall status and decisions needed at the top**.
- Be **honest**. "Watermelon" reports (green outside, red inside) destroy trust when the truth comes out.
- Report against **milestones**, not activity ("design approved", not "worked on design").
- Bring **solutions** with problems.

#### 3. Running useful meetings

Every meeting needs a **purpose**, an **agenda**, the **right people** and a **time limit**. End with clear **actions**: who will do what by when. Send short notes afterwards. If a meeting has no decisions or actions, ask whether it needed to happen.

#### 4. Change control

Changes are normal; uncontrolled changes are dangerous. In week 6, Mrs Bello asks for loyalty points at launch. Chidi uses a simple **change control** process:

![The change control process: someone requests a change; the PM records it in the change log; the team assesses its effect on scope, time, cost and risk; the sponsor approves, rejects or defers it; the plan is updated and everyone is told.](/lesson-images/project-management/change-control.svg)

Femi and Chidi assess the loyalty request: about **2 more weeks** and **₦350,000**, which would push the launch past the deadline and beyond the budget. Mrs Bello **defers** it to after launch, where it becomes an epic in the Product Backlog. Nobody had to say "no" emotionally; the facts made the decision easy.

In agile teams, change is handled differently but still deliberately: new ideas go into the Product Backlog, and the Product Owner orders them. The current sprint's goal is protected.

#### 5. Your turn

1. Write a communication plan for your project with at least three audiences.
2. Write a one-page RAG status report for an imaginary week.
3. Write a change request and assess its effect on scope, time, cost and risk.

#### 6. Learn more

- [GOV.UK Service Manual: agile delivery](https://www.gov.uk/service-manual/agile-delivery)`,
          lecture_notes: `#### Key points
- A communication plan says who needs what, how often and how.
- Status reports: overall RAG status and decisions first, honest, milestone-based, with solutions.
- Meetings need a purpose, agenda, right people, time limit and clear actions.
- Change control: request, record, assess (scope, time, cost, risk), sponsor decides, update and tell everyone.
- In agile teams, new ideas go into the Product Backlog and the sprint goal is protected.

#### Words to know
- **RAG status:** red, amber or green progress rating.
- **Change request:** a formal request to change scope, time or cost.
- **Change log:** a record of every change request and decision.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_06_02',
          section_id: 'sec_pmb_06',
          title: '6.2 Leading people, using AI tools and closing the project',
          type: 'article',
          summary: 'Leading without authority, AI in project management, closing, lessons learned and certifications.',
          implementation_tip: 'A project isn’t finished until it’s closed.',
          content: `### Leading people, using AI tools and closing the project

Plans don't deliver projects; people do. In this final teaching lesson, you'll look at the human side of project management, how to use AI tools sensibly, and how to close a project properly.

#### 1. Leading without being the boss

Project managers often lead people who don't report to them. Chidi can't order Femi, a freelancer, or Musa, who reports to Mrs Bello. He leads by:

- **Making goals clear** and connecting tasks to why they matter.
- **Listening**: asking what's blocking people, and acting on it.
- **Keeping promises**, so people trust him.
- **Recognising good work** in public, and discussing problems in private.
- **Handling conflict early**: when Ada and Femi disagree about the design, Chidi brings them together, focuses on the customer's needs and helps them agree.
- **Protecting the team** from constant interruptions and last-minute demands.

#### 2. AI tools in project management

AI assistants can save a project manager real time:

![Good and risky uses of AI in project management. Good: drafting a charter or status report from your notes, summarising meeting notes, brainstorming risks you might miss, turning notes into a task list. Risky: pasting confidential contracts or salaries into unapproved tools, trusting AI estimates without the team, sending AI reports without checking facts, letting AI make decisions.](/lesson-images/project-management/ai-pm.svg)

Rules for using AI well:

- **Check everything.** AI can invent figures, dates and facts that sound right.
- **Protect information.** Follow your organisation's rules about which tools can see contracts, budgets or personal data.
- **Keep people in charge.** AI can suggest risks or draft a schedule, but estimates come from the people doing the work, and decisions stay with the PM and sponsor.

#### 3. Closing the project

Closing is often skipped, and lessons are lost. Chidi's closing checklist:

![The project closing checklist: confirm acceptance with the sponsor; hand over to operations with training and documents; close contracts and pay final invoices; compare results with objectives; hold a lessons learned session; release the team and celebrate.](/lesson-images/project-management/closing.svg)

Sunrise's results:

| Objective | Target | Result |
|---|---|---|
| Launch date | By 1 March | Live on 1 March |
| Orders in the first month | At least 100 | **132** |
| Budget | ₦2,400,000 | **₦2,360,000** (₦40,000 unspent) |

The ₦150,000 overspend on photos was covered from the ₦250,000 contingency reserve, along with ₦60,000 for an extra round of testing, so ₦40,000 of contingency was left over.

#### 4. Lessons learned

In a one-hour session, the team lists what went well, what didn't and what to do differently. Sunrise's lessons:

- **Keep:** applying for the payment account in week 1 saved the launch.
- **Change:** agree photo standards and do a test shoot before the full shoot.
- **Change:** plan Ada's and Musa's time with their managers before the project starts.

Write lessons down where future projects will find them.

#### 5. Certifications and next steps

If you want a career in project management, recognised certifications can help:

- **PMI** (Project Management Institute) offers the **CAPM** for beginners and the **PMP** for experienced project managers. Each has eligibility requirements, so check PMI's website for the current details.
- **PRINCE2**, a widely used method in the UK, Europe and many other countries, has Foundation and Practitioner certifications.
- **Scrum.org** offers **Professional Scrum Master (PSM I)**, and **Scrum Alliance** offers **Certified ScrumMaster (CSM)**.

Experience matters as much as certificates. Manage small real projects, such as events, community activities or work tasks, and record your results.

#### 6. Your turn

1. Hold a short lessons learned review on a project you've finished: three things to keep, three to change.
2. Use an AI assistant to draft a status report from your own notes, then check and correct every fact.

#### 7. Learn more

- [Scrum.org: Professional Scrum Master I](https://www.scrum.org/assessments/professional-scrum-master-i-certification)
- [AXELOS: PRINCE2 project management](https://www.axelos.com/certifications/propath/prince2-project-management)`,
          lecture_notes: `#### Key points
- PMs often lead without authority: clear goals, listening, keeping promises, recognition, early conflict handling.
- AI can draft, summarise and brainstorm, but check facts, protect data and keep people in charge.
- Closing: acceptance, handover, contracts, results against objectives, lessons learned, release the team.
- Sunrise launched on 1 March with 132 orders in month one and ₦40,000 unspent.
- Certifications include PMI’s CAPM and PMP, PRINCE2, and Scrum Master certifications.

#### Words to know
- **Handover:** passing the result to the people who will run it.
- **Lessons learned:** what the team would keep or change next time.
- **Acceptance:** the sponsor’s confirmation that deliverables meet the agreed criteria.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_06_03',
          section_id: 'sec_pmb_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of communication, change, AI and closing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pmb_30',
              lesson_id: 'les_pmb_06_03',
              question: 'What does Amber mean in a RAG status report?',
              options: [
                'Nobody has started',
                'Some risk, being managed',
                'Everything is finished',
                'The project is cancelled',
              ],
              position: 1,
            },
            {
              id: 'q_pmb_31',
              lesson_id: 'les_pmb_06_03',
              question: 'What is a “watermelon” status report?',
              options: [
                'Too many charts',
                'A report about fruit sales at the shop',
                'Green on the outside, red inside',
                'A report that is only sent during the summer months',
              ],
              position: 2,
            },
            {
              id: 'q_pmb_32',
              lesson_id: 'les_pmb_06_03',
              question: 'What happens after a change request is assessed?',
              options: [
                'The newest member decides',
                'The sponsor decides',
                'It is deleted without discussion',
                'The team does it straight away',
              ],
              position: 3,
            },
            {
              id: 'q_pmb_33',
              lesson_id: 'les_pmb_06_03',
              question: 'Which use of AI in project management is sensible?',
              options: [
                'Letting an AI tool approve the budget and sign off the charter automatically',
                'Pasting contracts into any tool',
                'Drafting a status report from your notes, then checking it',
                'AI estimates only',
              ],
              position: 4,
            },
            {
              id: 'q_pmb_34',
              lesson_id: 'les_pmb_06_03',
              question: 'What is a lessons learned session for?',
              options: [
                'Recording what to keep and change next time',
                'Planning the office party',
                'Finding out exactly who to blame for each mistake the team made',
                'Setting prices',
              ],
              position: 5,
            },
            {
              id: 'q_pmb_35',
              lesson_id: 'les_pmb_06_03',
              question: 'Which organisation offers the PMP certification?',
              options: [
                'Trello',
                'Scrum Alliance',
                'The seventeen authors of the Agile Manifesto',
                'PMI (Project Management Institute)',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pmb_07',
      course_id: 'crs_project_management_64',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_pmb_07_01',
          section_id: 'sec_pmb_07',
          title: '7.1 Capstone: a complete project plan',
          type: 'article',
          summary: 'Produce an eight-part project plan pack for a real or realistic project.',
          implementation_tip: 'A sponsor should understand it in ten minutes.',
          content: `### Capstone: a complete project plan

In this capstone you'll produce a **project plan pack** for a real or realistic project. Choose something you could actually do: a community event, a small business launch, a website for a local organisation, a school project or a work task. If you can't think of one, plan Sunrise's next project: **opening a pick-up point in Lekki in eight weeks with a budget of ₦1,500,000**.

![The capstone project plan pack in eight parts: a one-page charter, a stakeholder map, a work breakdown structure, a schedule with the critical path, a budget with contingency, a RACI chart, a risk register, and an agile backlog with user stories.](/lesson-images/project-management/plan-pack.svg)

#### Part 1: Project charter (one page)

Purpose, SMART objectives, in scope and **out of scope**, budget, deadline, sponsor and project manager.

#### Part 2: Stakeholder map

At least six stakeholders on a power and interest grid, with one line on how you'll engage each group.

#### Part 3: Work breakdown structure

Three to five deliverables, each split into two to four work packages. Check the 100% rule.

#### Part 4: Schedule

A task list with durations and dependencies, the **critical path** worked out by adding up each chain, any float, a Gantt chart in a spreadsheet and four or five milestones. Show your buffer.

#### Part 5: Budget

Costs per deliverable, using quotes or realistic estimates, and a contingency reserve of about 10%. Show the total.

#### Part 6: RACI chart

At least five tasks, with exactly one **A** per row.

#### Part 7: Risk register

At least five risks written as cause and effect, scored for probability and impact, with a response and an owner for the top three.

#### Part 8: An agile backlog

Imagine the project continues with improvements after launch. Write a Product Goal, six user stories in "As a, I want, so that" form, acceptance criteria for two of them, story point estimates and a Definition of Done. Order the backlog and explain why the top item is first.

#### Check your work

![A capstone self-check: objectives are SMART; out of scope is written down; every work package has an owner; the critical path is correct and there is a buffer; there is a contingency reserve; every RACI row has one A; every top risk has an owner; user stories say so that.](/lesson-images/project-management/checklist.svg)

Keep the whole pack short and clear: a sponsor should understand it in ten minutes. If you're applying for project roles, a tidy plan pack for a real project you managed is good evidence of your skills. Remove any confidential or personal information first.`,
          lecture_notes: `#### Key points
- The plan pack has eight parts: charter, stakeholders, WBS, schedule, budget, RACI, risks and an agile backlog.
- Keep each part to one page or one table.
- Check SMART objectives, the critical path and buffer, contingency, one A per row, risk owners and “so that” in stories.
- A plan pack from a real project is useful evidence for job applications.

#### Words to know
- **Project plan:** the documents describing how the project will be delivered and controlled.
- **Buffer:** spare time kept between the planned finish and the deadline.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pmb_07_02',
          section_id: 'sec_pmb_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, numbers and rules, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than 5 out of 5.',
          content: `### Review and final test preparation

You've learned to start, plan, run and close projects, and to work in agile ways with Scrum and Kanban. This lesson pulls the key ideas together.

#### 1. The big picture

![Everything in the course: initiate with a business case, charter and stakeholder map; plan with a WBS, schedule, budget, RACI and risks; deliver with Scrum or Kanban; monitor with status reports, burndown and change control; close with handover and lessons learned.](/lesson-images/project-management/review.svg)

#### 2. Numbers and rules to remember

| Topic | Remember |
|---|---|
| Risk score | Probability × impact, each 1–5, out of 25 |
| Three-point estimate | (optimistic + 4 × most likely + pessimistic) ÷ 6 |
| Critical path | The longest chain of dependent tasks |
| RACI | Exactly one Accountable per task |
| Contingency | Often around 10% of the budget, for risks that happen |
| Scrum Team | Typically 10 or fewer people |
| Sprint | One month or less |
| Daily Scrum | 15 minutes |
| One-month sprint timeboxes | Planning 8 h, review 4 h, retrospective 3 h (maximum) |
| Velocity forecast | Remaining points ÷ average velocity = sprints needed |

#### 3. Common mistakes

- Starting work before agreeing objectives and scope.
- Forgetting to write down what's **out of scope**.
- Estimating for people instead of with them.
- Ignoring the critical path, or spending the buffer early.
- No one accountable, or several people accountable, for a task.
- A risk register written once and never reviewed.
- "Watermelon" status reports that hide problems.
- Saying yes to changes without assessing time, cost and risk.
- Using velocity or story points to compare teams or judge people.
- Skipping closure and lessons learned.

#### 4. How to prepare for the final test

1. Retake any module quiz where you scored less than 5 out of 5, and read the explanations.
2. Re-read the Key points and Words to know at the end of each lesson.
3. Practise: find a critical path, calculate a risk score and work out a velocity forecast.
4. The final test has **30 questions** in **45 minutes**. You need **70%** (21 correct) to pass and earn your certificate.

#### 5. Where to go next

- [AI for Project and Operations Management](/courses/ai-for-project-and-operations-management): use AI across planning, reporting and operations.
- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets) and [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): build trackers and project dashboards.
- The **AI-Powered Business Analyst** career path on ReactJav puts related courses in order.

Good luck in the final test!`,
          lecture_notes: `#### Key points
- Initiate, plan, deliver, monitor and close, with predictive, agile or hybrid approaches.
- Remember the formulas: risk score, three-point estimate and velocity forecast.
- Remember Scrum’s accountabilities, events, artifacts and timeboxes.
- Avoid the common mistakes: unclear scope, missing owners, stale risk registers, hidden problems and uncontrolled change.
- The final test: 30 questions, 45 minutes, 70% to pass.

#### Words to know
- **Timebox:** a fixed maximum length of time for an activity.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
