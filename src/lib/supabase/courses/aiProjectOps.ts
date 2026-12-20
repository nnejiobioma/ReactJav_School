import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Project and Operations Management. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_PROJECT_OPS_COURSE: Course = {
  id: 'crs_ai_project_ops_48',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Project and Operations Management',
  slug: 'ai-for-project-and-operations-management',
  description: 'Use AI to plan, run and improve projects and day-to-day operations. Turn messy requests into clear scopes, draft plans and estimates you then check, run better meetings with accurate actions, write status reports people read, keep risk registers alive, map processes and write standard operating procedures, read operations data and forecasts carefully, automate routine work with human approval, and lead teams through change fairly. For project managers, operations managers, team leads, coordinators and small business owners in any industry and any country. No coding. Ends with a personal AI project and operations toolkit and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Spend less time on admin and reporting, and more on decisions and people.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Scoping and Planning with AI',
    'Estimating and Scheduling',
    'Meeting Notes and Actions',
    'Status Reporting',
    'Risk Management',
    'Process Mapping and SOPs',
    'Operations Data and Forecasting',
    'Responsible Automation',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-for-project-and-operations-management.svg',
  is_published: true,
  created_at: '2026-12-24T10:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_project_ops_48',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_apo_00',
      course_id: 'crs_ai_project_ops_48',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_apo_00_00',
          section_id: 'sec_apo_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Choose a project or operation to use as your example before Module 1.',
          content: `### Welcome to AI for Project and Operations Management

Project and operations managers spend much of their week writing: plans, minutes, status reports, risk logs, procedures, emails. They also make sense of data: schedules, budgets, stock, demand, performance. AI is good at both kinds of work, as long as someone checks it.

Used carelessly, AI produces plans nobody can deliver, estimates pulled from thin air, reports that hide problems, and automations that go wrong at scale. This course teaches you to use AI so that **projects and operations become more predictable and honest**, not just faster to document.

It's for **project managers, operations managers, team leads, coordinators and small business owners**, in any industry and any country. No coding is needed.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

![Where AI helps across project and operations work: scope and plan, run meetings, report status, manage risks, and improve processes, with the manager making the decisions.](/lesson-images/ai-ops/pm-flow.svg)

#### 1. What you'll be able to do by the end

- Decide where AI helps in your work and what stays with you.
- Turn requests into clear scopes, plans and checked estimates.
- Produce accurate meeting notes, actions and honest status reports.
- Keep risk registers useful and write clear procedures.
- Read operations data and forecasts carefully, using the right tools for numbers.
- Automate routine work with human approval, and lead teams through change fairly.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. Some project or operations experience helpful; no coding |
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

**A running example.** You'll follow *Mei*, a made-up project manager at a mid-sized construction firm in Singapore delivering a school extension, and *Kwame*, a made-up operations manager at a food distributor in Kumasi running warehouses and delivery routes.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | Where AI helps; data, tools and the rules | About 2 hours |
| **2. Planning** | Scoping and planning; estimating and scheduling | About 2 hours |
| **3. Running the work** | Meetings and actions; status reports and stakeholders | About 2 hours |
| **4. Risk and process** | Risks, issues and decisions; processes and procedures | About 2 hours |
| **5. Operations** | Operations data and forecasting; automating routine work | About 2 hours |
| **6. People and scale** | Teams and change; measuring and scaling | About 2 hours |
| **7. Capstone and final test** | Your AI toolkit, then revision | About 2 hours |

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

- **A computer** and access to an AI assistant.
- **A real or made-up project or operation** to use as your example.
- **A spreadsheet tool** (free options exist) for any numbers.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** you own every plan, estimate and report; check AI drafts against facts and the people doing the work; do calculations in spreadsheets or project tools; use approved tools for company data; and keep a person approving anything automated that affects customers, money or staff.

#### 6. Related ReactJav courses

- [AI for Productivity and Workflow Automation](/courses/ai-for-productivity-and-workflow-automation): personal productivity with AI.
- [No-Code AI Automation (n8n, Zapier, Make)](/courses/no-code-ai-automation): building automations.
- [Data Analysis with AI](/courses/data-analysis-with-ai): deeper data skills.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- AI helps with project and operations writing and data, if someone checks it.
- Careless use gives undeliverable plans, invented estimates and risky automations.
- For project and operations managers, leads and owners in any industry; no coding.
- Golden rules: you own outputs; check against facts and people; spreadsheets for numbers; approved tools; human approval for automation.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose a project or operation for your examples.
- Find out which AI tools your organisation approves.
- Open a spreadsheet tool you can use.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_apo_00_01',
          section_id: 'sec_apo_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_pre_1',
              lesson_id: 'les_apo_00_01',
              question: 'Which project task suits AI best?',
              options: [
                'Drafting meeting minutes from your notes for you to check',
                'Promising a client a finish date without checking',
                'Deciding which supplier wins the contract on its own',
                'Telling a team member they are being let go',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_apo_pre_2',
              lesson_id: 'les_apo_00_01',
              question: 'An AI tool estimates a task will take 3 days. What should you do?',
              options: [
                'Double it, because AI always underestimates work',
                'Ask the AI whether it is sure, then accept it',
                'Put it straight into the plan as a firm commitment',
                'Check it with the people doing the work and past data',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_apo_pre_3',
              lesson_id: 'les_apo_00_01',
              question: 'Where should a project budget be calculated?',
              options: [
                'In a spreadsheet or project tool',
                'In an email to the finance team',
                'In the AI chat, from figures you typed in earlier',
                'In your head during the steering meeting',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_apo_pre_4',
              lesson_id: 'les_apo_00_01',
              question: 'What makes a status report useful?',
              options: [
                'As much detail as possible on every task',
                'Honest progress, risks and decisions needed',
                'Green status on everything until the deadline',
                'Only good news, so leaders stay positive',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_apo_pre_5',
              lesson_id: 'les_apo_00_01',
              question: 'What is a risk register?',
              options: [
                'A record of past mistakes and who made them',
                'A register of insurance policies the firm holds',
                'A list of possible problems with owners and responses',
                'A list of staff who are likely to resign this year',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_apo_pre_6',
              lesson_id: 'les_apo_00_01',
              question: 'An automation will email customers about late deliveries. What should come first?',
              options: [
                'Letting the AI write any message it likes',
                'Turning off the option for customers to reply',
                'Switching it on for all customers at once',
                'Testing it and having a person approve the messages',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_apo_pre_7',
              lesson_id: 'les_apo_00_01',
              question: 'Is it acceptable to use AI to secretly score staff productivity from their keystrokes?',
              options: [
                'Only if the scores are shared with the whole team',
                'Generally no; it harms trust and may break laws',
                'Yes, because employers own all work equipment',
                'Yes, as long as managers find the data useful',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_apo_pre_8',
              lesson_id: 'les_apo_00_01',
              question: 'What shows AI is helping your projects?',
              options: [
                'The length of the project plan document',
                'The number of AI tools the team has tried',
                'Better delivery outcomes, not just more documents',
                'How many prompts each person writes',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_01',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_apo_01_01',
          section_id: 'sec_apo_01',
          title: '1.1 Where AI helps in projects and operations',
          type: 'article',
          summary: 'Tasks AI can take on, what stays with you, failure modes and the working rule.',
          implementation_tip: 'AI drafts; you decide.',
          content: `### Where AI helps in projects and operations

Projects deliver something new; operations keep things running. Both depend on clear plans, good information and decisions. AI helps with the information; you make the decisions.

#### 1. Tasks AI can take on

- **Writing:** charters, plans, minutes, reports, procedures, emails.
- **Summarising:** long threads, documents, feedback, incident reports.
- **Structuring:** turning notes into task lists, risk logs or process steps.
- **Explaining data:** describing trends in tables you've calculated.
- **Preparing:** agendas, questions for stakeholders, options to discuss.

#### 2. What stays with you

- **Commitments:** dates, budgets, scope.
- **Trade-offs and priorities.**
- **People decisions:** assignments, performance, hiring.
- **Escalations and judgement calls.**

![Comparison of what AI does and what the manager decides: AI drafts, summarises, structures and explains; the manager commits, prioritises, decides about people and escalates.](/lesson-images/ai-ops/ai-vs-manager.svg)

#### 3. Where AI goes wrong

- **Invented details:** tasks, dates or numbers that weren't in your notes.
- **Generic plans** that ignore your constraints.
- **Optimism:** neat schedules that leave no room for reality.
- **Maths errors** when calculating in chat.
- **Data leaks** when confidential plans go into unapproved tools.

#### 4. The working rule

AI drafts and organises; **you check, decide and communicate**. Facts are checked against sources; estimates against the people doing the work.

![A bar chart of a made-up project manager’s weekly hours on reporting and admin falling from 16 to 9 over three months of careful AI use.](/lesson-images/ai-ops/week-bars.svg)

> **Changes often (last checked December 2026).** Project and work management tools add AI features every few months. For the current details, see [your tools’ documentation and the Claude documentation](https://platform.claude.com/docs/en/).

#### 5. Mei's week

Mei logs her week: 6 hours on minutes and reports, 5 on emails, 4 updating plans. With AI drafting minutes and first versions of reports, she gets back about 5 hours, which she spends on site walks and with subcontractors.

#### Your turn

1. Log a week of your activities by category.
2. Mark what AI could draft and what stays with you.
3. List three ways AI could cause problems in your work.
4. Write your working rule.

> **Free route:** a free AI assistant and a time log are enough.

#### Official pages to bookmark

- [Project Management Institute (PMI)](https://www.pmi.org)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- AI helps with writing, summarising, structuring, explaining data and preparing.
- You own commitments, trade-offs, people decisions and escalations.
- Watch for invented details, generic plans, optimism, maths errors and data leaks.
- AI drafts; you check, decide and communicate.

#### Words to know
- **Project:** temporary work to create something new.
- **Operations:** ongoing work that keeps a business running.
- **Stakeholder:** anyone affected by or influencing the work.
- **Escalation:** raising an issue to someone with more authority.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_apo_01_02',
          section_id: 'sec_apo_01',
          title: '1.2 Data, tools and the rules',
          type: 'article',
          summary: 'Sensitive data, approved tools, minimising and AI standards.',
          implementation_tip: 'Roles, not names.',
          content: `### Data, tools and the rules

Project and operations information is often confidential: client contracts, budgets, bids, supplier prices, staff details. Before using AI with it, know what's allowed.

#### 1. What's sensitive

- **Commercial:** bids, prices, contracts, margins.
- **Personal:** staff names, performance, health, contact details.
- **Client:** their plans, data and confidential information.
- **Security:** site access, systems, incidents.

#### 2. Approved tools

Use tools your organisation approves for each kind of data. Business AI tools generally offer contracts on data use and retention; personal accounts may not. Check client contracts too: some restrict where their information can go.

![Layers of sensitivity for project information: public information, internal plans, commercial data, client confidential data, and personal data about staff.](/lesson-images/ai-ops/data-layers.svg)

#### 3. Minimise

Share what the task needs. Replace names with roles, remove prices if you only need wording help, use made-up numbers for practice.

#### 4. Rules on AI itself

Your organisation may have an AI policy. Standards such as ISO/IEC 42001 (AI management systems) and the NIST AI Risk Management Framework help organisations manage AI responsibly.

![A static check of which AI tool can be used for which project data: public marketing text in any tool, the internal plan in the company assistant, a client contract flagged as needing client approval, and staff appraisal notes flagged as not allowed.](/lesson-images/ai-ops/tool-check.svg)

> **Changes often (last checked December 2026).** Company AI policies and vendor data terms change. For the current details, see [ISO/IEC 42001 and the NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).

#### 5. Kwame's clean-up

Kwame finds supervisors pasting driver schedules with phone numbers into a free chatbot. He arranges access to an approved business tool, writes a one-page rule ("roles not names; no phone numbers"), and briefs the team.

#### Your turn

1. List the kinds of data in your work and their sensitivity.
2. Find your organisation's approved AI tools and policy.
3. Check one client contract for restrictions.
4. Practise minimising a real document (roles not names).

> **Free route:** policies and standards summaries are free to read.

#### Official pages to bookmark

- [ISO/IEC 42001: AI management systems](https://www.iso.org/standard/42001)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Sensitive data: commercial, personal, client, security.
- Use approved tools; check client contracts.
- Minimise: roles not names, remove unneeded numbers.
- Follow your AI policy; standards like ISO/IEC 42001 and NIST RMF help.

#### Words to know
- **Confidential information:** information not to be shared without permission.
- **Approved tool:** software your organisation allows for a purpose.
- **Minimisation:** sharing only what's needed.
- **AI management system:** an organisation's way of governing AI.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_01_03',
          section_id: 'sec_apo_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI foundations for project and operations work.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_01',
              lesson_id: 'les_apo_01_03',
              question: 'Which decision should stay with the project manager?',
              options: [
                'Committing to a finish date with the client',
                'Turning notes into a first draft task list',
                'Summarising a long email thread for the team',
                'Formatting the minutes from the last meeting',
              ],
              position: 1,
            },
            {
              id: 'q_apo_02',
              lesson_id: 'les_apo_01_03',
              question: 'What is a common AI failure in project plans?',
              options: [
                'Neat schedules that ignore real constraints',
                'Plans that are always far too cautious and slow',
                'Using too many colours in the timeline',
                'Refusing to produce any plan at all',
              ],
              position: 2,
            },
            {
              id: 'q_apo_03',
              lesson_id: 'les_apo_01_03',
              question: 'Where can a client’s confidential contract be pasted for AI help?',
              options: [
                'Anywhere, since contracts are signed already',
                'Only in approved tools, if the client’s terms allow',
                'A personal account, because it is your project',
                'Any free chatbot, if you delete the chat later',
              ],
              position: 3,
            },
            {
              id: 'q_apo_04',
              lesson_id: 'les_apo_01_03',
              question: 'How can you minimise data before using AI?',
              options: [
                'Add extra personal details so the AI understands',
                'Send it twice to make sure nothing is missed',
                'Replace names with roles and remove unneeded figures',
                'Paste the entire project folder for full context',
              ],
              position: 4,
            },
            {
              id: 'q_apo_05',
              lesson_id: 'les_apo_01_03',
              question: 'What does ISO/IEC 42001 cover?',
              options: [
                'Building safety rules for construction sites',
                'Food hygiene in warehouses and kitchens',
                'Accounting standards for small businesses',
                'Management systems for AI in organisations',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_02',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 2: Planning',
      position: 3,
      lessons: [
        {
          id: 'les_apo_02_01',
          section_id: 'sec_apo_02',
          title: '2.1 Scoping and planning',
          type: 'article',
          summary: 'Questions from requests, draft charters, work breakdown structures and delivery approaches.',
          implementation_tip: 'Mark gaps; never invent them.',
          content: `### Scoping and planning

Most project trouble starts with unclear scope. AI can turn a messy request into structured questions, a draft charter and a work breakdown, so you start conversations with something concrete.

#### 1. From request to questions

Paste the request (minimised) and ask AI for the questions you need answered: goals, deliverables, constraints, stakeholders, success measures, assumptions, exclusions.

#### 2. A draft charter

A project charter or brief covers: purpose, objectives, scope and exclusions, deliverables, key dates, budget range, stakeholders, risks and assumptions, and how decisions are made. AI drafts it from your notes; you fill gaps with the sponsor.

\`\`\`text
From my notes below, draft a one-page project charter with: purpose,
objectives, in scope, out of scope, deliverables, milestones, budget
range, stakeholders, assumptions and open questions. Mark anything not
in my notes as [TO CONFIRM]. Don't invent dates or numbers.
\`\`\`

![From request to plan: a messy request, questions for the sponsor, a draft charter, a work breakdown structure, and a plan agreed with the team.](/lesson-images/ai-ops/scope-flow.svg)

#### 3. Work breakdown structure

A work breakdown structure (WBS) splits deliverables into manageable pieces. AI is good at suggesting structures from similar projects; the team checks nothing is missing and nothing is invented.

#### 4. Agile or predictive?

Some work suits a fixed plan (predictive); some suits short cycles with changing priorities (agile); many projects mix both. AI can help draft backlogs and user stories as well as plans.

![A static draft project charter for a made-up school extension: purpose, in scope, out of scope, milestones marked to confirm, and an open question flagged about who approves design changes.](/lesson-images/ai-ops/charter-draft.svg)

> **Changes often (last checked December 2026).** Project frameworks and tools continue to evolve. For the current details, see [PMI resources and the Agile Manifesto](https://www.pmi.org).

#### 5. Mei's charter

Mei pastes the school's request email into her company's AI assistant. It produces 14 questions and a draft charter with gaps marked. In her first meeting with the school, she resolves most gaps, including an exclusion the school hadn't considered.

#### Your turn

1. Take a real or made-up request.
2. Ask AI for questions and a draft charter with gaps marked.
3. Draft a WBS and check it with someone who knows the work.
4. Decide whether the work is predictive, agile or mixed.

> **Free route:** a free AI assistant is enough.

#### Official pages to bookmark

- [Project Management Institute (PMI)](https://www.pmi.org)
- [Manifesto for Agile Software Development](https://agilemanifesto.org)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Turn requests into questions about goals, scope, constraints and success.
- Draft charters from notes with gaps marked, never invented.
- Build a WBS with AI, checked by people who know the work.
- Choose predictive, agile or mixed approaches.

#### Words to know
- **Project charter:** a document that authorises and outlines a project.
- **Scope:** what the project will and won't deliver.
- **Work breakdown structure:** deliverables split into smaller parts.
- **Backlog:** a prioritised list of work in agile.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_02_02',
          section_id: 'sec_apo_02',
          title: '2.2 Estimating and scheduling',
          type: 'article',
          summary: 'Three-point estimates, history, missing tasks, schedules in tools and contingency.',
          implementation_tip: 'People estimate; tools calculate.',
          content: `### Estimating and scheduling

Estimates are where AI can do the most damage: they look authoritative but aren't based on your team, site or history. Use AI to structure estimating, not to produce the numbers.

#### 1. Better estimating with AI

- **List assumptions** behind each estimate.
- **Three-point estimates:** optimistic, most likely, pessimistic, from the people doing the work.
- **Compare with history:** ask AI to summarise actuals from past projects you provide.
- **Find what's missing:** tasks often forgotten (approvals, testing, handover, training).

#### 2. Schedules

Scheduling depends on dependencies, resources and calendars. Use a scheduling tool or spreadsheet to calculate dates and the critical path. AI can suggest dependencies and explain the schedule, but shouldn't calculate it in chat.

![An estimating cycle: list tasks, gather three-point estimates from the team, compare with past actuals, add contingency, and review as work progresses.](/lesson-images/ai-ops/estimate-cycle.svg)

#### 3. Contingency

Add contingency for uncertainty, based on risks rather than a fixed percentage. AI can help list risks that affect each estimate.

#### 4. Schedule communication

AI can turn a schedule into a clear summary for stakeholders: key milestones, dependencies on them, and what could move dates.

![A static three-point estimate table for four tasks with optimistic, likely and pessimistic days from the site team, and one AI-suggested task flagged as missing from the team’s list: building inspection.](/lesson-images/ai-ops/three-point.svg)

> **Changes often (last checked December 2026).** Scheduling tools and their AI features change often. For the current details, see [your scheduling tool’s documentation and spreadsheet help pages](https://support.google.com/docs).

#### 5. Mei's estimates

An AI tool suggests 30 days for the structure. Mei's site lead says 25 likely but 35 if steel deliveries slip, as they did last year. Mei uses the team's three-point estimate, adds contingency for steel risk, and calculates dates in the scheduling tool.

#### Your turn

1. List tasks for a piece of work and ask AI what's commonly missed.
2. Gather three-point estimates from the people doing the work.
3. Calculate the schedule in a tool or spreadsheet.
4. Write a stakeholder summary with AI and check it.

> **Free route:** free spreadsheets can hold estimates and simple schedules.

#### Official pages to bookmark

- [Google Sheets help](https://support.google.com/docs)
- [Microsoft Excel help](https://support.microsoft.com/excel)
- [Project Management Institute (PMI)](https://www.pmi.org)`,
          lecture_notes: `#### Key points
- AI structures estimating; people who do the work provide numbers.
- Use three-point estimates, history and missing-task checks.
- Calculate schedules and critical paths in tools, not chat.
- Base contingency on risks; summarise schedules clearly.

#### Words to know
- **Three-point estimate:** optimistic, most likely and pessimistic values.
- **Dependency:** a task that relies on another.
- **Critical path:** the chain of tasks that sets the finish date.
- **Contingency:** time or money held for uncertainty.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_02_03',
          section_id: 'sec_apo_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI-assisted planning.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_06',
              lesson_id: 'les_apo_02_03',
              question: 'What should an AI-drafted charter do with information not in your notes?',
              options: [
                'Fill it in with typical values for similar projects',
                'Mark it as something to confirm',
                'Copy it from another client’s charter',
                'Leave it out without telling anyone at all',
              ],
              position: 1,
            },
            {
              id: 'q_apo_07',
              lesson_id: 'les_apo_02_03',
              question: 'Who should provide task estimates?',
              options: [
                'The client, because they are paying for it',
                'The AI tool, because it has seen many projects',
                'Whoever finishes the planning meeting first',
                'The people who will do the work, using past data',
              ],
              position: 2,
            },
            {
              id: 'q_apo_08',
              lesson_id: 'les_apo_02_03',
              question: 'What is a three-point estimate?',
              options: [
                'Three estimates averaged by the AI tool',
                'An estimate rounded to three decimal places',
                'Three people guessing the same number together',
                'Optimistic, most likely and pessimistic values',
              ],
              position: 3,
            },
            {
              id: 'q_apo_09',
              lesson_id: 'les_apo_02_03',
              question: 'Where should the critical path be calculated?',
              options: [
                'In a scheduling tool or spreadsheet',
                'On a whiteboard photo shared with the team',
                'In the AI chat window from your task list',
                'In the project charter’s introduction',
              ],
              position: 4,
            },
            {
              id: 'q_apo_10',
              lesson_id: 'les_apo_02_03',
              question: 'How should contingency be set?',
              options: [
                'Whatever the AI suggests as standard',
                'Always exactly ten percent of the budget',
                'Based on the risks that affect the work',
                'Never, because it makes estimates look weak',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_03',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 3: Running the work',
      position: 4,
      lessons: [
        {
          id: 'les_apo_03_01',
          section_id: 'sec_apo_03',
          title: '3.1 Meetings, notes and actions',
          type: 'article',
          summary: 'Agendas, recording consent, checked minutes and actions that happen.',
          implementation_tip: 'One owner, one outcome, one date.',
          content: `### Meetings, notes and actions

Meetings are where decisions are made and lost. AI can prepare agendas, take notes and turn discussions into clear actions, as long as the record is accurate and people consent.

#### 1. Before the meeting

Ask AI to draft an agenda from the goal, the attendees and open issues. Each item should have a purpose: decide, discuss or inform.

#### 2. During: recording and transcription

If you record or transcribe with AI, **tell attendees** and follow your organisation's rules and local law. Some people or topics (HR, legal, sensitive commercial) may not be appropriate to record.

#### 3. After: accurate minutes

AI summaries can misattribute who said what, invent agreements, or miss caveats. Check:

- **Decisions:** exactly what was decided, and by whom.
- **Actions:** what, who, by when.
- **Open questions** and disagreements, recorded fairly.

![A meeting workflow with AI: purpose-driven agenda, tell attendees about recording, AI drafts the summary, check decisions and actions, and send within a day.](/lesson-images/ai-ops/meeting-flow.svg)

#### 4. Actions that happen

Good actions have one owner, a clear outcome and a date. AI can convert summaries into an action list and draft follow-up reminders.

#### 5. Fewer meetings

AI summaries can replace some status meetings: share a written update and meet only for decisions and problems.

![A static check of AI meeting minutes: decision correct, action with owner and date correct, an action assigned to the wrong person flagged, a disagreement that the summary left out added back, and sent the same day.](/lesson-images/ai-ops/minutes-check.svg)

> **Changes often (last checked December 2026).** Meeting transcription and summary tools change frequently. For the current details, see [your meeting tool’s documentation and your organisation’s recording policy](https://platform.claude.com/docs/en/).

#### 6. Kwame's daily huddle

Kwame's warehouse huddle used to run 30 minutes. Now supervisors post updates in a shared form; AI summarises them before the huddle, which focuses on problems only and runs 12 minutes. Kwame checks the summary each morning.

#### Your turn

1. Draft an agenda with AI, marking each item decide, discuss or inform.
2. Check your organisation's recording rules.
3. Have AI summarise notes from a meeting; check decisions and actions.
4. Turn the summary into an action list with owners and dates.

> **Free route:** a free AI assistant and your own notes are enough.

#### Official pages to bookmark

- [Claude documentation (summarisation guidance)](https://platform.claude.com/docs/en/)
- [Project Management Institute (PMI)](https://www.pmi.org)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Agenda items with purposes: decide, discuss, inform.
- Tell attendees about recording; follow rules; avoid sensitive topics.
- Check decisions, actions, owners, dates and disagreements in AI summaries.
- Actions need one owner, an outcome and a date.

#### Words to know
- **Minutes:** the record of a meeting.
- **Action item:** a task agreed in a meeting.
- **Transcription:** converting speech into text.
- **Huddle:** a short, regular team meeting.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_03_02',
          section_id: 'sec_apo_03',
          title: '3.2 Status reports and stakeholders',
          type: 'article',
          summary: 'Useful reports, honest status, audiences and stakeholder plans.',
          implementation_tip: 'Bad news early and clear.',
          content: `### Status reports and stakeholders

Status reports exist so people can make decisions. AI can draft them in minutes from your plan and notes. The risk is polish without honesty: reports that look good while problems grow.

#### 1. What a good report contains

- **Overall status** with a clear reason.
- **Progress** against milestones.
- **Risks and issues**, with what's being done.
- **Decisions or help needed**, from whom, by when.
- **Next period's focus.**

#### 2. Honest status

"Watermelon" reporting (green outside, red inside) destroys trust. Ask AI to check your draft for vague language that hides problems, and make sure bad news is clear and early.

![Layers of a useful status report: overall status with reason, progress against milestones, risks and issues, decisions needed, and next focus.](/lesson-images/ai-ops/report-layers.svg)

#### 3. Different audiences

AI is good at rewriting one update for different readers: a one-paragraph summary for executives, a detailed version for the team, a plain-language note for customers. Check each says the same thing.

#### 4. Stakeholder mapping

AI can help list stakeholders, their interests and influence, and draft a communication plan. You validate it from experience.

![A static chat where a project manager asks AI to check a status report draft for vague language; the AI points out that “minor slippage” hides a two-week delay to the structure milestone.](/lesson-images/ai-ops/status-chat.svg)

> **Changes often (last checked December 2026).** Reporting tools with AI summaries are changing quickly. For the current details, see [your project tool’s documentation and PMI resources](https://www.pmi.org).

#### 5. Mei's red status

Mei's AI draft calls the project "amber, minor delays". Asked to check for vague language, it flags the delay. Mei reports red with a recovery plan and a decision needed on a second steel supplier. The sponsor approves it the same day.

#### Your turn

1. Draft a status report with AI from your plan and notes.
2. Ask AI to find vague language; fix it.
3. Rewrite it for two audiences and check consistency.
4. Map stakeholders and draft a communication plan.

> **Free route:** a free AI assistant is enough.

#### Official pages to bookmark

- [Project Management Institute (PMI)](https://www.pmi.org)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Reports: status with reason, progress, risks, decisions needed, next focus.
- Avoid "watermelon" reporting; bad news early and clear.
- Rewrite for audiences; keep the message consistent.
- Map stakeholders and plan communication.

#### Words to know
- **RAG status:** red, amber, green indicators.
- **Watermelon reporting:** green on the surface, red underneath.
- **Sponsor:** the person accountable for the project's success.
- **Communication plan:** who gets what information, when and how.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_03_03',
          section_id: 'sec_apo_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of meetings and reporting with AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_11',
              lesson_id: 'les_apo_03_03',
              question: 'An AI meeting summary assigns an action to the wrong person. What should you do?',
              options: [
                'Delete the action so nobody is confused',
                'Send it, because people will sort it out themselves',
                'Correct the owner before sending the minutes',
                'Ask the AI to decide who should own it',
              ],
              position: 1,
            },
            {
              id: 'q_apo_12',
              lesson_id: 'les_apo_03_03',
              question: 'Before recording a meeting with AI, what is needed?',
              options: [
                'Telling attendees and following recording rules',
                'A paid licence for each attendee',
                'Nothing, if the recording is only kept for a week',
                'Permission from the AI vendor’s support team',
              ],
              position: 2,
            },
            {
              id: 'q_apo_13',
              lesson_id: 'les_apo_03_03',
              question: 'What makes a good action item?',
              options: [
                'No date, so people are not pressured',
                'Several owners so the work is shared out',
                'A vague goal everyone can agree with',
                'One owner, a clear outcome and a date',
              ],
              position: 3,
            },
            {
              id: 'q_apo_14',
              lesson_id: 'les_apo_03_03',
              question: 'What is watermelon reporting?',
              options: [
                'A report formatted with red and green colours',
                'Green on the surface while problems grow underneath',
                'A report written by the finance team',
                'A report sent only during summer months',
              ],
              position: 4,
            },
            {
              id: 'q_apo_15',
              lesson_id: 'les_apo_03_03',
              question: 'How can AI help with one update for different audiences?',
              options: [
                'Leave out risks for senior leaders',
                'Give each audience different facts they prefer',
                'Send the longest version to everyone',
                'Rewrite it for each, keeping the same facts',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_04',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 4: Risk and process',
      position: 5,
      lessons: [
        {
          id: 'les_apo_04_01',
          section_id: 'sec_apo_04',
          title: '4.1 Risks, issues and decisions',
          type: 'article',
          summary: 'Pre-mortems, risk registers, issues, decision logs and weekly reviews.',
          implementation_tip: 'A short, honest register beats a long, stale one.',
          content: `### Risks, issues and decisions

A risk is something that might happen; an issue is something that has. Good managers spot risks early, keep a short, honest register, and record decisions so nobody argues later about what was agreed.

#### 1. Finding risks with AI

- **Pre-mortem:** ask AI to imagine the project failed and list possible reasons, then discuss with the team.
- **Checklists:** ask for common risks for this type of work (weather, suppliers, approvals, key people).
- **Scanning documents:** contracts, emails and minutes for hidden risks.

\`\`\`text
Imagine our school extension project finished 3 months late and over
budget. List 12 plausible reasons, grouped by cause. Base them on the
plan summary below; mark any that are generic rather than specific.
\`\`\`

#### 2. A useful risk register

Each risk: description (cause, event, effect), likelihood, impact, owner, response (avoid, reduce, transfer, accept), and next review date. AI can draft entries; owners agree them.

![A static risk matrix: steel delivery delay is likely and high impact; heavy rain is likely with medium impact; key engineer leaving is unlikely but high impact; minor design changes are unlikely and low impact.](/lesson-images/ai-ops/risk-matrix.svg)

#### 3. Issues and decisions

When a risk happens it becomes an issue: log it, assign it, act. Keep a **decision log**: what was decided, by whom, when, why, and alternatives considered. AI can draft entries from minutes.

#### 4. Keep it alive

Review the top risks weekly. Ask AI to compare this week's notes with the register and suggest new or changed risks.

![A static risk register entry for steel delivery delay: cause, likelihood high, impact high, owner, response to order early and line up a second supplier, and review date.](/lesson-images/ai-ops/register-entry.svg)

> **Changes often (last checked December 2026).** Risk management standards and tools are updated over time. For the current details, see [ISO 31000 on risk management](https://www.iso.org/iso-31000-risk-management.html).

#### 5. Kwame's pre-mortem

Before peak season, Kwame runs an AI-assisted pre-mortem with supervisors. A driver shortage, a cold room failure and late supplier payments top the list. They add backup drivers and a cold room maintenance check.

#### Your turn

1. Run an AI-assisted pre-mortem for your project or operation.
2. Write five register entries with owners and responses.
3. Start a decision log.
4. Schedule a weekly risk review.

> **Free route:** a free AI assistant and a spreadsheet register are enough.

#### Official pages to bookmark

- [ISO 31000: risk management](https://www.iso.org/iso-31000-risk-management.html)
- [Project Management Institute (PMI)](https://www.pmi.org)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Find risks with pre-mortems, checklists and document scanning.
- Register entries: cause, event, effect, likelihood, impact, owner, response, review date.
- Issues get logged and acted on; keep a decision log.
- Review top risks weekly.

#### Words to know
- **Risk:** an uncertain event that could affect objectives.
- **Issue:** a problem that has happened.
- **Pre-mortem:** imagining failure to find causes in advance.
- **Decision log:** a record of decisions and reasons.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_04_02',
          section_id: 'sec_apo_04',
          title: '4.2 Processes and procedures',
          type: 'article',
          summary: 'Capturing processes, maps, SOPs, checklists and versions.',
          implementation_tip: 'Test SOPs with the people who do the work.',
          content: `### Processes and procedures

Operations depend on repeatable processes. Many are undocumented, living in people's heads. AI can turn interviews and notes into process maps and standard operating procedures (SOPs) people can follow.

#### 1. Capturing a process

Interview the people who do the work, or record a walk-through (with consent). Ask AI to turn the notes into steps, roles, inputs, outputs and decision points.

#### 2. Process maps

AI can produce a step list or a simple diagram description you draw in a tool. Look for waste: waiting, rework, unnecessary handoffs, duplicate checks.

![A simplified order-to-delivery process: order received, stock checked, picked and packed, loaded on route, and delivered with proof.](/lesson-images/ai-ops/order-process.svg)

#### 3. Writing SOPs

A good SOP has: purpose, scope, roles, step-by-step instructions, safety warnings, quality checks, what to do when things go wrong, and a version and owner. AI drafts; the people who do the work test it.

#### 4. Checklists

Short checklists reduce errors in critical steps. AI can turn an SOP into a one-page checklist; test it on the floor.

#### 5. Keep them current

Version each SOP, review it regularly, and update it after incidents or changes.

![A static SOP review: purpose and scope present, steps tested on the floor, a safety warning about cold room doors flagged as missing, an owner and version, and a review date.](/lesson-images/ai-ops/sop-check.svg)

> **Changes often (last checked December 2026).** Process and documentation tools change; standards for quality management continue. For the current details, see [your quality system and the Claude documentation](https://platform.claude.com/docs/en/).

#### 6. Kwame's receiving process

Kwame interviews three receivers. AI turns notes into an SOP and a checklist. Testing shows a missing safety step about cold room doors. After the fix, receiving errors drop and new staff learn faster.

#### Your turn

1. Interview someone about a process (or use your own).
2. Ask AI to produce steps, roles and decision points.
3. Draft an SOP and test it with the people who do the work.
4. Make a one-page checklist.

> **Free route:** a free AI assistant and a document are enough.

#### Official pages to bookmark

- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [ISO 31000: risk management](https://www.iso.org/iso-31000-risk-management.html)
- [International Labour Organization (workplace safety)](https://www.ilo.org)`,
          lecture_notes: `#### Key points
- Capture processes from the people who do them; AI structures notes.
- Map processes and look for waste.
- SOPs: purpose, scope, roles, steps, safety, checks, exceptions, owner, version.
- Turn SOPs into tested checklists; review regularly.

#### Words to know
- **SOP:** standard operating procedure.
- **Process map:** a picture or list of process steps.
- **Handoff:** passing work between people or teams.
- **Rework:** doing work again because of errors.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_04_03',
          section_id: 'sec_apo_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of risk and process with AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_16',
              lesson_id: 'les_apo_04_03',
              question: 'What is a pre-mortem?',
              options: [
                'Reviewing a project after it has already finished',
                'Imagining the project failed and listing likely causes',
                'A health check for staff before a project starts',
                'Deleting old risks from the register',
              ],
              position: 1,
            },
            {
              id: 'q_apo_17',
              lesson_id: 'les_apo_04_03',
              question: 'What is the difference between a risk and an issue?',
              options: [
                'Risks are small problems; issues are large ones',
                'A risk might happen; an issue already has',
                'Risks belong to clients; issues belong to staff',
                'There is no difference between them at all',
              ],
              position: 2,
            },
            {
              id: 'q_apo_18',
              lesson_id: 'les_apo_04_03',
              question: 'What should a decision log record?',
              options: [
                'Only decisions the project manager agreed with',
                'The time each meeting started and finished',
                'What was decided, by whom, when and why',
                'Gossip about why people disagreed',
              ],
              position: 3,
            },
            {
              id: 'q_apo_19',
              lesson_id: 'les_apo_04_03',
              question: 'Who should test an AI-drafted SOP?',
              options: [
                'The people who do the work',
                'A manager from an unrelated department',
                'Nobody, if the AI was given good notes',
                'The AI tool that drafted it in the first place',
              ],
              position: 4,
            },
            {
              id: 'q_apo_20',
              lesson_id: 'les_apo_04_03',
              question: 'What should happen to SOPs after an incident?',
              options: [
                'Leave them alone so staff aren’t confused',
                'Only update the version number',
                'Delete them and start again from scratch',
                'Review and update them where needed',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_05',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 5: Operations',
      position: 6,
      lessons: [
        {
          id: 'les_apo_05_01',
          section_id: 'sec_apo_05',
          title: '5.1 Operations data and forecasting',
          type: 'article',
          summary: 'KPIs, AI with data, forecasting and checking numbers.',
          implementation_tip: 'AI explains; spreadsheets calculate.',
          content: `### Operations data and forecasting

Operations run on numbers: orders, stock, lead times, utilisation, on-time delivery, costs. AI can help you understand them, but calculations belong in spreadsheets, databases or planning tools.

#### 1. Key measures

Choose a small set of measures (KPIs) tied to goals: on-time delivery, order accuracy, cost per delivery, stock turns, utilisation, customer complaints. Define each clearly so everyone calculates it the same way.

#### 2. AI with data

- Ask AI to **write spreadsheet formulas** or explain them.
- Ask it to **describe trends** in a table you've calculated.
- Ask for **questions to investigate**: why did late deliveries rise in week 32?
- Use AI tools that run code on your data where approved, and check results.

![A bar chart of made-up on-time delivery rates over four quarters: 84, 86, 79 and 91 percent.](/lesson-images/ai-ops/ontime-bars.svg)

#### 3. Forecasting

Demand forecasting combines history, seasonality, known events and judgement. Spreadsheet forecasting functions and planning tools do the maths; AI helps explain methods and assumptions. Track forecast accuracy and adjust.

#### 4. Don't trust neat numbers

Check AI-produced numbers against the source data: totals, row counts, a few values by hand. Watch for averages that hide problems.

![A static operations KPI board: on-time delivery 91 percent, order accuracy 98.5 percent, cost per delivery steady, stock-outs up with a flag to investigate, and a note that numbers were calculated in the spreadsheet.](/lesson-images/ai-ops/kpi-board.svg)

> **Changes often (last checked December 2026).** Spreadsheet and planning tools add AI features frequently. For the current details, see [Google Sheets and Microsoft Excel help pages](https://support.google.com/docs).

#### 5. Kwame's stock-outs

Stock-outs rise. Kwame asks AI to suggest causes and the data to check. A spreadsheet pivot shows one supplier's lead time doubled. He adjusts reorder points and raises it with the supplier.

#### Your turn

1. Define five KPIs for your operation.
2. Ask AI to write formulas for one; test them.
3. Ask AI to describe a trend in a table you've calculated.
4. Check one AI-stated number against the data.

> **Free route:** free spreadsheets have forecasting and pivot features.

#### Official pages to bookmark

- [Google Sheets help](https://support.google.com/docs)
- [Microsoft Excel help](https://support.microsoft.com/excel)
- [Claude documentation (working with data)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Choose a few clearly defined KPIs tied to goals.
- AI writes formulas, describes trends and suggests questions; tools do maths.
- Forecasts combine history, seasonality, events and judgement; track accuracy.
- Check AI numbers against source data.

#### Words to know
- **KPI:** key performance indicator.
- **Lead time:** time from order to delivery.
- **Seasonality:** regular patterns by time of year.
- **Forecast accuracy:** how close forecasts are to actuals.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_05_02',
          section_id: 'sec_apo_05',
          title: '5.2 Automating routine work',
          type: 'article',
          summary: 'Good candidates, approval points, testing, limits and ownership.',
          implementation_tip: 'A person approves what affects customers, money or staff.',
          content: `### Automating routine work

Many routine tasks follow rules: send a reminder, update a tracker, route a request, generate a weekly report. Automation tools, some with AI steps, can do these. The more an automation affects customers, money or staff, the more human approval it needs.

#### 1. Good candidates

- **Frequent, rule-based and low-risk:** reminders, data copying, report generation.
- **AI steps** for reading and drafting: classify incoming requests, summarise forms, draft replies for approval.

#### 2. Human approval points

Put a person between AI and anything that:

- sends messages to customers or the public,
- spends or commits money,
- changes staff schedules or records,
- deletes data.

![An automation with a human approval step: a trigger, AI classifies the request, AI drafts a response, a person approves, and the system sends and logs it.](/lesson-images/ai-ops/automation-flow.svg)

#### 3. Testing and limits

Test with real examples (including odd ones), set limits (for example, at most 50 messages an hour), log every action, and have a simple way to switch it off.

#### 4. Ownership

Every automation needs a named owner, documentation and regular review. Unowned automations break quietly.

![A static automation register: weekly report automation with owner and low risk, delivery delay email with approval step, supplier invoice matching with approval, and one automation flagged because it has no owner.](/lesson-images/ai-ops/automation-register.svg)

> **Changes often (last checked December 2026).** Automation platforms and their AI features change frequently. For the current details, see [your automation tool’s documentation and ReactJav’s no-code automation course](https://platform.claude.com/docs/en/).

#### 5. Kwame's delay emails

Kwame automates late delivery emails: the system detects delays, AI drafts a polite message with the new time, and a dispatcher approves batches. Complaints fall because customers hear early, and no wrong message has gone out.

#### Your turn

1. List five routine tasks and rate their risk.
2. Design one automation with approval points.
3. Write test cases, including odd ones.
4. Start an automation register with owners.

> **Free route:** many automation tools have free plans; a document can hold the design.

#### Official pages to bookmark

- [Claude documentation (tool use and agents)](https://platform.claude.com/docs/en/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Automate frequent, rule-based, low-risk tasks; AI can classify and draft.
- Require human approval for customer messages, money, staff changes and deletions.
- Test with real and odd examples; set limits; log; have an off switch.
- Every automation needs an owner, documentation and review.

#### Words to know
- **Trigger:** the event that starts an automation.
- **Human in the loop:** a person approving steps.
- **Rate limit:** a maximum number of actions in a period.
- **Off switch:** a way to stop an automation quickly.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_05_03',
          section_id: 'sec_apo_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of operations data and automation.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_21',
              lesson_id: 'les_apo_05_03',
              question: 'Where should KPI calculations be done?',
              options: [
                'In your head during the weekly meeting',
                'In a spreadsheet, database or planning tool',
                'In the AI chat window from copied numbers',
                'In the commentary paragraph of the report',
              ],
              position: 1,
            },
            {
              id: 'q_apo_22',
              lesson_id: 'les_apo_05_03',
              question: 'An AI summary says stock-outs fell, but the table shows they rose. What should you trust?',
              options: [
                'Whichever number makes the team look better',
                'The calculated table, after checking it',
                'The AI summary, because it reads data carefully',
                'Neither; stop tracking stock-outs',
              ],
              position: 2,
            },
            {
              id: 'q_apo_23',
              lesson_id: 'les_apo_05_03',
              question: 'Which automation step needs a person’s approval?',
              options: [
                'Sending messages to customers',
                'Creating a weekly report for the team’s own use',
                'Sorting files into folders by name',
                'Copying a date from one internal sheet to another',
              ],
              position: 3,
            },
            {
              id: 'q_apo_24',
              lesson_id: 'les_apo_05_03',
              question: 'What should every automation have?',
              options: [
                'Access to every company system just in case',
                'As many steps as possible to look advanced',
                'A named owner, a log and an off switch',
                'No documentation, so it stays flexible',
              ],
              position: 4,
            },
            {
              id: 'q_apo_25',
              lesson_id: 'les_apo_05_03',
              question: 'How should a new automation be tested?',
              options: [
                'By asking the AI if the automation works',
                'Only with one perfect example',
                'By switching it on for all customers at once',
                'With real examples, including unusual ones',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_06',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 6: People and scale',
      position: 7,
      lessons: [
        {
          id: 'les_apo_06_01',
          section_id: 'sec_apo_06',
          title: '6.1 Teams, change and responsible use',
          type: 'article',
          summary: 'Leading change, fairness, avoiding surveillance and building skills.',
          implementation_tip: 'Do it with people, not to them.',
          content: `### Teams, change and responsible use

Introducing AI changes how people work. Done well, it removes drudgery and builds skills. Done badly, it creates fear, unfairness and surveillance.

#### 1. Leading change

- **Explain why:** what problem AI solves and what it won't do.
- **Involve people** in choosing and testing tools.
- **Train** everyone, not just enthusiasts.
- **Listen** to concerns and adjust.
- **Share results**, good and bad.

![A change cycle for introducing AI in a team: explain why, involve people, train everyone, listen and adjust, and share results.](/lesson-images/ai-ops/change-cycle.svg)

#### 2. Fairness

AI used in assigning work, scheduling or evaluating performance can be unfair or opaque. Keep people decisions with people, explain how tools are used, and check outcomes across groups.

#### 3. Not surveillance

Monitoring workers with AI (keystrokes, cameras, productivity scores) raises serious privacy, legal and trust issues. Many laws restrict it, and in some places workers must be consulted. Focus on outcomes and support, not surveillance.

#### 4. Skills

Help people build skills: prompting, checking, data literacy. Make sure juniors still learn the underlying work, not just how to ask AI.

![A static chat where a warehouse supervisor worries that AI will be used to watch staff, and the operations manager explains the tool drafts reports only, is not used for performance scores, and asks for the team’s input.](/lesson-images/ai-ops/change-chat.svg)

> **Changes often (last checked December 2026).** Workplace AI rules and guidance are developing in many countries. For the current details, see [the International Labour Organization and the OECD AI Principles](https://oecd.ai/en/ai-principles).

#### 5. Kwame's rollout

Kwame invites two supervisors to test AI shift reports and publishes a short note on what the tool is and isn't used for. Concerns drop, and the supervisors suggest improvements he wouldn't have thought of.

#### Your turn

1. Write a short "why and what not" note for an AI tool.
2. Plan who to involve in testing.
3. List people decisions that must stay with people.
4. Plan training for your team.

> **Free route:** a document is enough.

#### Official pages to bookmark

- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [International Labour Organization](https://www.ilo.org)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Lead change: explain, involve, train, listen, share results.
- Keep people decisions with people; check fairness.
- Avoid AI surveillance of workers; focus on outcomes and support.
- Build skills, including the underlying work.

#### Words to know
- **Change management:** helping people adopt new ways of working.
- **Workplace surveillance:** monitoring workers' activities.
- **Consultation:** asking workers' views before changes.
- **Data literacy:** the ability to understand and use data.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_06_02',
          section_id: 'sec_apo_06',
          title: '6.2 Measuring and scaling',
          type: 'article',
          summary: 'Measures, baselines, playbooks, prompt libraries and careful scaling.',
          implementation_tip: 'Measure outcomes, not activity.',
          content: `### Measuring and scaling

Once AI is part of your project and operations work, measure what changes and spread what works.

#### 1. What to measure

- **Time:** hours on admin and reporting.
- **Delivery:** milestones met, schedule and budget variance, on-time delivery.
- **Quality:** errors, rework, incidents.
- **People:** team experience, workload.
- **Risk:** issues caught early versus late.

Compare with a baseline from before.

![A bar chart of made-up average schedule slippage across projects before and after adopting careful AI practices: 6.5 weeks before, 4 weeks in year one, and 2.5 weeks in year two.](/lesson-images/ai-ops/variance-bars.svg)

#### 2. A team playbook

Document what works: prompts for charters, minutes, reports, risk pre-mortems and SOPs; checking steps; data rules; examples; owners.

#### 3. Templates and prompt libraries

Store tested prompts with purpose, inputs, a good example output and a review date.

#### 4. Scaling carefully

Expand from one team or project to more, with training and support. Keep reviewing measures; stop what doesn't work.

![A static playbook index: charter prompt, minutes prompt, status report check, risk pre-mortem, SOP drafting, and a data rules section flagged as due for review.](/lesson-images/ai-ops/playbook.svg)

> **Changes often (last checked December 2026).** Tools and practices for AI in project and operations work keep evolving. For the current details, see [PMI resources and your tools’ documentation](https://www.pmi.org).

#### 5. A year on

Mei's firm uses the playbook on six projects. Reporting time falls, and late surprises are rarer because risks and delays are reported earlier. Kwame's SOPs and automations have owners and review dates.

#### Your turn

1. Choose five measures and record a baseline.
2. Draft your playbook contents.
3. Save three tested prompts.
4. Plan how to scale to one more team.

> **Free route:** a shared document and spreadsheet are enough.

#### Official pages to bookmark

- [Project Management Institute (PMI)](https://www.pmi.org)
- [ISO/IEC 42001: AI management systems](https://www.iso.org/standard/42001)
- [Google Sheets help](https://support.google.com/docs)`,
          lecture_notes: `#### Key points
- Measure time, delivery, quality, people and risk against a baseline.
- Write a team playbook with prompts, checks, data rules and owners.
- Keep a reviewed prompt library.
- Scale carefully; stop what doesn't work.

#### Words to know
- **Baseline:** measurements before a change.
- **Variance:** difference between planned and actual.
- **Playbook:** documented ways of working.
- **PMO:** project management office.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_06_03',
          section_id: 'sec_apo_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of people, change and measurement.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apo_26',
              lesson_id: 'les_apo_06_03',
              question: 'What is a good first step when introducing AI to a team?',
              options: [
                'Announce targets for how much AI each person uses',
                'Start monitoring staff productivity with it',
                'Explain why and what it won’t be used for',
                'Install it on everyone’s computer without notice',
              ],
              position: 1,
            },
            {
              id: 'q_apo_27',
              lesson_id: 'les_apo_06_03',
              question: 'Which use of AI with workers raises serious concerns?',
              options: [
                'Suggesting agenda items for a team meeting',
                'Drafting a shift report from supervisors’ updates',
                'Summarising feedback from a team survey',
                'Scoring staff productivity from keystrokes and cameras',
              ],
              position: 2,
            },
            {
              id: 'q_apo_28',
              lesson_id: 'les_apo_06_03',
              question: 'Which decisions should stay with people?',
              options: [
                'Summarising a long email chain',
                'Assignments, performance and discipline',
                'Formatting the weekly report template',
                'Spell-checking a procedure document',
              ],
              position: 3,
            },
            {
              id: 'q_apo_29',
              lesson_id: 'les_apo_06_03',
              question: 'Which measure shows AI is improving delivery?',
              options: [
                'Schedule variance compared with a baseline',
                'Length of the project plan document',
                'Number of tools the team tried',
                'Number of AI prompts written each week',
              ],
              position: 4,
            },
            {
              id: 'q_apo_30',
              lesson_id: 'les_apo_06_03',
              question: 'What should a prompt library entry include?',
              options: [
                'Only the prompt’s title and author photo',
                'Purpose, inputs, a good example and a review date',
                'The AI vendor’s pricing page',
                'Client confidential details for context',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apo_07',
      course_id: 'crs_ai_project_ops_48',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_apo_07_01',
          section_id: 'sec_apo_07',
          title: '7.1 Capstone: your AI project and operations toolkit',
          type: 'article',
          summary: 'Build a toolkit covering rules, planning, meetings, reports, risks, processes, operations and people.',
          implementation_tip: 'Accurate, realistic, honest and fair.',
          content: `### Capstone: your AI project and operations toolkit

Bring the course together in a toolkit you'll actually use.

![The capstone toolkit: rules and data, planning, meetings and reports, risks and processes, operations and automation, and people and measures.](/lesson-images/ai-ops/capstone-plan.svg)

#### 1. Requirements

1. **Time audit** and working rule (Module 1).
2. **Data rules:** sensitivity list and approved tools (Module 1).
3. **Charter and WBS** for a real or made-up project, gaps marked (Module 2).
4. **Estimates:** three-point estimates from people and a schedule calculated in a tool (Module 2).
5. **Meeting:** agenda, checked minutes and action list (Module 3).
6. **Status report** checked for vague language, in two versions (Module 3).
7. **Risks:** pre-mortem, five register entries and a decision log (Module 4).
8. **Process:** an SOP and checklist tested with the people who do the work (Module 4).
9. **Operations:** five KPIs with formulas and one automation design with approval points (Module 5).
10. **People and measures:** a change note, baseline measures and a playbook outline (Module 6).

> **Free route:** a free AI assistant, a spreadsheet and documents cover every requirement.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Accuracy** | Facts and numbers checked against sources |
| **Realism** | Estimates from people; contingency for risks |
| **Honesty** | Clear status; bad news early |
| **Control** | Approvals on automations; owners everywhere |
| **Fairness** | People decisions with people; no surveillance |
| **Results** | Measured against a baseline |

#### 3. Share it (optional)

Share your status report check prompt or an SOP template (no confidential data) in the lesson's **Q&A** tab, and review another learner's toolkit.

#### Your turn

Build your toolkit. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: time audit, data rules, charter and WBS, estimates, meeting, status report, risks, process, operations, people and measures.
- Strong toolkits are accurate, realistic, honest, controlled, fair and measured.

#### Your checklist
- Rules, planning and estimates done.
- Meetings and reports checked.
- Risks, SOP and operations work done.
- Change note, measures and playbook drafted.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apo_07_02',
          section_id: 'sec_apo_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, planning, running the work, risk and process, operations, and people and scale.](/lesson-images/ai-ops/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** AI drafts, summarises, structures and explains; you own commitments, trade-offs and people decisions. Sensitive data, approved tools, minimising; AI management standards.

**Module 2: Planning.** Questions from requests; charters with gaps marked; WBS checked by the team. Estimates from people (three-point), history, missing tasks; schedules in tools; risk-based contingency.

**Module 3: Running the work.** Purposeful agendas; recording consent; checked decisions and actions. Honest status reports; no watermelon reporting; consistent versions for audiences.

**Module 4: Risk and process.** Pre-mortems; useful registers with owners; decision logs; weekly reviews. Process capture, maps, SOPs tested by workers, checklists, versions.

**Module 5: Operations.** Clear KPIs; AI for formulas and commentary; tools for maths; check numbers. Automation for routine tasks with approvals, testing, limits, logs, off switches and owners.

**Module 6: People and scale.** Lead change with people; fairness; no surveillance; skills. Measure against baselines; playbooks; prompt libraries; careful scaling.

#### 2. Ten questions to test yourself

1. Which project decisions must stay with you?
2. How should an AI-drafted charter handle missing information?
3. Who should provide estimates, and in what form?
4. Where should schedules and budgets be calculated?
5. What should you check in AI meeting minutes?
6. What is watermelon reporting?
7. What goes in a risk register entry?
8. Who should test an SOP?
9. Which automation steps need human approval?
10. Why avoid AI surveillance of workers?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: you own decisions, people estimate, tools calculate, honesty in reporting, approvals on automation, fairness to people.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** PMI resources, your tools' release notes and workplace AI guidance.
- **Next steps at ReactJav:** [No-Code AI Automation (n8n, Zapier, Make)](/courses/no-code-ai-automation), [Data Analysis with AI](/courses/data-analysis-with-ai) and [AI for Productivity and Workflow Automation](/courses/ai-for-productivity-and-workflow-automation).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, planning, running the work, risk and process, operations, people and scale.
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
