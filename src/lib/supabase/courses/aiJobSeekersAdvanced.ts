import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced AI for Job Seekers and Career Growth: Career Strategy, Proof of Skills and Negotiation. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_JOB_SEEKERS_ADVANCED_COURSE: Course = {
  id: 'crs_ai_job_seekers_advanced_80',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced AI for Job Seekers and Career Growth: Career Strategy, Proof of Skills and Negotiation',
  slug: 'advanced-ai-for-job-seekers-and-career-growth',
  description: 'For people ready to move up or change direction, not just apply for jobs. Run your job search like a pipeline with clear numbers; research a target role from real job adverts; turn transferable skills into a 12-week learning plan; prove your skills with portfolio projects and case studies; build a professional brand and get referrals; prepare for case studies, presentations and panel interviews; understand AI hiring tools and your rights as a candidate; spot job scams; compare offers fairly and negotiate with market data; plan your first 90 days; and build a case for promotion. Ends with a 12-month career growth plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Advanced',
  outcome_hook: 'Plan your next career move, prove your skills and negotiate with confidence.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Career Strategy & Role Research',
    'Job Search Pipeline Metrics',
    'Skills Gap Learning Plans',
    'Portfolio Projects & Case Studies',
    'Professional Brand & Referrals',
    'Advanced Interview Preparation',
    'Offer Comparison & Negotiation',
    'First 90 Days & Promotion Cases',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/advanced-ai-for-job-seekers-and-career-growth.svg',
  is_published: true,
  created_at: '2027-01-18T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_job_seekers_advanced_80',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_j3_00',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_j3_00_00',
          section_id: 'sec_j3_00',
          title: 'Course guide: Advanced AI for Job Seekers and Career Growth',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start your career plan file now; each lesson adds a page.',
          content: `### Welcome to Advanced AI for Job Seekers and Career Growth

In [AI for Job Seekers and Career Growth](/courses/ai-for-job-seekers-and-career-growth) you learned to use AI for the basics: a strong CV, tailored applications, cover letters, LinkedIn, interview practice and spotting scams.

This **advanced** course is for the next step: **moving up or changing direction**. You'll treat your job search like a project with numbers, prove new skills with real evidence, get referrals, prepare for harder interviews, compare and negotiate offers, and keep growing once you're hired.

![From the beginner course to the advanced course: sending applications becomes running a job search pipeline with numbers; listing skills becomes proving them with portfolio projects; practising common questions becomes preparing for case studies and panels; accepting an offer becomes comparing offers and negotiating with market data.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/basic-to-advanced.svg)

#### 1. What you'll be able to do by the end

- Run your job search as a **pipeline** with conversion rates and weekly targets.
- Research a target role from **real job adverts** and map your **transferable skills**.
- Turn a skills gap into a **12-week learning plan**.
- Prove your skills with **portfolio projects** and **case studies**.
- Build a **professional brand** and get **referrals** through networking.
- Prepare for **case studies, presentations and panel interviews**.
- Understand **AI hiring tools**, your **rights** as a candidate and how to **spot job scams**.
- **Compare offers** fairly and **negotiate** using market data.
- Plan your **first 90 days** and build a **case for promotion**.
- Bring it together in a **12-month career growth plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. AI for Job Seekers and Career Growth, or some experience of applying for jobs |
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

**What you should know first.** You should be able to write a CV, tailor an application and answer common interview questions, and you should have used an AI assistant. You should know that AI can be confidently wrong, so you always check its facts and never let it invent experience you don't have. No coding is needed.

**A running example.** You'll follow **Nadia**, a customer service team lead in **Nairobi**:

| | Today | Her goal |
|---|---|---|
| **Role** | Team lead, 12 agents, at a mobile phone retailer | **Customer experience (CX) operations analyst** |
| **Experience** | 8 years in customer service | Use her experience with data skills |
| **Pay** | KSh 180,000 a month | A clear step up, backed by market data |
| **Job search so far** | 120 applications in 8 weeks, 3 replies | A focused search that gets interviews |

(Nadia, her employers and all the figures in her story are made up for teaching. Money is in Kenyan shillings, written KSh, with international commas.)

**Rules in this course.** Hiring rules differ by country. You'll see examples from Kenya, the EU, the UK and the United States, such as data protection law, the EU AI Act and pay transparency rules. Always check the rules where you live and where the employer is.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Career strategy** | Your job search as a pipeline; choosing a direction with role research | About 2 hours |
| **2. Proof of skills** | A 12-week learning plan; portfolio projects and case studies | About 2 hours |
| **3. Being found** | Your professional brand; networking and referrals | About 2 hours |
| **4. Harder interviews** | Case studies, presentations and panels; AI hiring tools, your rights and scams | About 2 hours |
| **5. Offers and negotiation** | Comparing offers with market data; negotiating with confidence | About 2 hours |
| **6. Growing after you're hired** | The first 90 days; promotion cases and long-term growth | About 2 hours |
| **7. Capstone and final test** | A 12-month career growth plan, then revision | About 3 hours |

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
- An AI assistant. A free plan is enough. **Don't paste your ID numbers, bank details or your employer's confidential data into any AI tool.**
- Your current CV and LinkedIn profile, if you have one.
- A document for your **career plan file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** every lesson can be followed with a free AI assistant, a free spreadsheet and the free official guidance linked in each lesson.

#### 6. Related ReactJav courses

- [AI for Job Seekers and Career Growth](/courses/ai-for-job-seekers-and-career-growth): the beginner course.
- [Business Communication and Presentations](/courses/business-communication-and-presentations): emails, presentations and interview answers.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): if you're thinking about working for yourself.
- [Data Analysis with AI](/courses/data-analysis-with-ai): the data skills used in Nadia's target role.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- This course is for moving up or changing direction: pipeline numbers, proof of skills, referrals, harder interviews, negotiation and growth after you're hired.
- You need the beginner course or experience of applying for jobs; no coding is needed.
- The running example is Nadia, a customer service team lead in Nairobi on KSh 180,000 a month, aiming to become a CX operations analyst.
- Her first search: 120 applications in 8 weeks and only 3 replies. Hiring rules differ by country; check your own.

#### Words to know
- **CX (customer experience):** everything a customer goes through with a company, and the work of improving it.
- **Career plan file:** the document you build through the course, ending in the capstone.
- **Transferable skills:** skills from one job that are useful in another.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_j3_00_01',
          section_id: 'sec_j3_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_pre_1',
              lesson_id: 'les_j3_00_01',
              question: 'What is a conversion rate in a job search?',
              options: [
                'The time it takes a recruiter to reply',
                'The total number of jobs you apply for each week across every job site and careers page you use',
                'The salary increase you get when you change jobs, worked out as a share of what you earn in your current role',
                'The share of people or applications that move from one stage to the next, such as applications to interviews',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_j3_pre_2',
              lesson_id: 'les_j3_00_01',
              question: 'What are transferable skills?',
              options: [
                'Skills you can only use at the company where you learned them, because they depend on its own systems',
                'Skills that an AI tool has listed for you from your CV, whether or not you can show real examples of them',
                'Skills from one job or part of life that are useful in a different job',
                'Qualifications that expire after a year',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_j3_pre_3',
              lesson_id: 'les_j3_00_01',
              question: 'What makes a strong portfolio case study?',
              options: [
                'A real problem, what you did, a measurable result and what you’d do next',
                'A list of every tool and website you have ever heard of, with a short note on what each one does',
                'A copy of your employer’s confidential customer data, so that readers can check the results for themselves',
                'A long description with no numbers',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_j3_pre_4',
              lesson_id: 'les_j3_00_01',
              question: 'What is a referral?',
              options: [
                'Someone at the employer recommending you for a role',
                'A reference letter written by a teacher from your old school about your attitude to learning',
                'A job advert shared on social media',
                'An automatic reply from a careers website confirming that your application has been received',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_j3_pre_5',
              lesson_id: 'les_j3_00_01',
              question: 'What is a case study interview?',
              options: [
                'You answer only yes or no questions',
                'You work through a realistic problem and explain your thinking and recommendations',
                'You read your CV aloud to the panel from start to finish, so that they can follow along on their own copies',
                'You discuss a famous company’s history and the names of its founders in as much detail as possible',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_j3_pre_6',
              lesson_id: 'les_j3_00_01',
              question: 'A "recruiter" asks you to pay for training before you can start a job. What is this most likely to be?',
              options: [
                'A sign of a well-paid job',
                'A legal requirement in most countries',
                'A normal part of hiring',
                'A scam',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_j3_pre_7',
              lesson_id: 'les_j3_00_01',
              question: 'Why should you compare offers on more than the monthly pay?',
              options: [
                'Because monthly pay is never negotiable in any job, so the other parts of the offer are the only things you can discuss',
                'Because benefits are taxed at zero',
                'Benefits, costs you pay yourself, paid leave and growth can change what an offer is really worth',
                'Because employers in the same field always pay exactly the same amount, so looking at the pay alone tells you nothing useful',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_j3_pre_8',
              lesson_id: 'les_j3_00_01',
              question: 'What is a 30-60-90 day plan?',
              options: [
                'A list of 90 interview questions',
                'A plan for what you’ll learn, contribute and own in your first three months in a new job',
                'A plan to change jobs every 90 days so that your salary goes up quickly and you see many different companies',
                'A savings plan for your first three salary payments, setting aside 30, 60 and then 90 per cent of each one',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_01',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 1: Career strategy',
      position: 2,
      lessons: [
        {
          id: 'les_j3_01_01',
          section_id: 'sec_j3_01',
          title: '1.1 Your job search as a pipeline',
          type: 'article',
          summary: 'Stages, conversion rates, weekly targets and where AI helps.',
          implementation_tip: 'Measure each stage and fix where people drop out.',
          content: `### Your job search as a pipeline

Nadia spent 8 weeks sending **120 applications**, mostly by pasting the same AI-written CV into job sites. She got **3 replies** and no interviews. She's tired, and starting to think the problem is her.

It isn't. The problem is the **method**. In this lesson, Nadia starts treating her search the way a sales team treats customers: as a **pipeline** with stages, numbers and weekly targets.

#### 1. Measure what happened

![Nadia’s first search compared with her new plan: 120 mass applications at about 30 minutes each took 60 hours and got 3 recruiter screens, a 2.5% rate; 40 targeted applications at about 90 minutes each also take 60 hours, with a target of 10 screens, 25%.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/mass-vs-targeted.svg)

- **First search:** 120 applications × about 30 minutes = **60 hours**. Recruiter screens: 3 out of 120 = **2.5%**.
- **New plan:** 40 targeted applications × about 90 minutes = the **same 60 hours**, spent researching each employer, tailoring her evidence and finding someone to speak to.

The time is the same. What changes is where it goes.

#### 2. The pipeline and its conversion rates

A **conversion rate** is the share that moves from one stage to the next. Nadia sets targets for each stage based on her research and advice from people in her target field:

![Nadia’s job search pipeline targets over 8 weeks: 40 targeted applications; 10 recruiter screens, 25%; 5 interviews, 50% of screens; 3 final rounds, 60% of interviews; 2 offers, 67% of final rounds.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/pipeline.svg)

| Stage | Target | Conversion |
|---|---|---|
| Targeted applications | **40** (5 a week for 8 weeks) | |
| Recruiter screens | **10** | 10 ÷ 40 = **25%** |
| Interviews | **5** | 5 ÷ 10 = **50%** |
| Final rounds | **3** | 3 ÷ 5 = **60%** |
| Offers | **2** | 2 ÷ 3 ≈ **67%** |

Conversion rates tell her **where to fix things**:

- **Few screens?** Her CV or targeting is the problem: the wrong roles, or evidence that doesn't match.
- **Screens but no interviews?** Her story on the phone needs work.
- **Interviews but no offers?** Her interview preparation needs work.

#### 3. Weekly targets she controls

Nadia can't control who replies, so her weekly targets are things she **can** do:

- **5** targeted applications.
- **3** networking conversations (Module 3).
- **6 hours** of learning (Module 2).

She tracks everything in a spreadsheet: employer, role, date, contact, stage and next step. Every Friday she spends 15 minutes on a review: what moved, what's stuck, what to change.

#### 4. Where AI helps, and where it doesn't

**AI helps with:**

- Researching an employer: products, news, customers and challenges, from sources she then **checks**.
- Matching her evidence to a job advert: "Which of my achievements best match these five requirements?"
- Building her tracker and a weekly summary from it.

**AI doesn't replace:**

- **Choosing** which jobs fit her goal.
- **Her real evidence.** AI must never invent experience, numbers or qualifications.
- **Speaking to people.** Most of the jump from 2.5% to 25% comes from tailoring and referrals, not volume.

A good prompt: *"Here is a job advert and my achievements list. Which three achievements best match the advert, and what is missing? Don't add anything that isn't in my list."*

#### 5. Try it yourself

1. Count your applications, screens, interviews and offers from your last search, and work out each conversion rate.
2. Find the stage where most people drop out. What's the likely cause?
3. Set weekly targets you control for the next 8 weeks.
4. Build a simple tracker with a column for each stage and a "next step" column.

#### 6. Learn more

- [National Careers Service: Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice): preparing for each stage of the process
- [National Careers Service: How to write a CV](https://nationalcareers.service.gov.uk/careers-advice/cv-sections)
- [Coursera: Preparing for a career change](https://www.coursera.org/articles/career-change): a step-by-step guide to changing direction`,
          lecture_notes: `#### Key points
- Nadia’s first search: 120 applications × 30 minutes = 60 hours, 3 screens = 2.5%.
- New plan: 40 targeted applications × 90 minutes = the same 60 hours, aiming for 10 screens = 25%.
- Pipeline targets: 40 → 10 screens (25%) → 5 interviews (50%) → 3 final rounds (60%) → 2 offers (≈67%).
- Conversion rates show where to fix things: screens (CV and targeting), interviews (phone story) or offers (interview preparation).
- Set weekly targets you control: 5 applications, 3 conversations, 6 hours of learning. AI must never invent experience.

#### Words to know
- **Pipeline:** the stages from application to offer, with numbers at each stage.
- **Conversion rate:** the share that moves from one stage to the next.
- **Recruiter screen:** a first short call with a recruiter to check basic fit.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_j3_01_02',
          section_id: 'sec_j3_01',
          title: '1.2 Choosing a direction with role research',
          type: 'article',
          summary: 'Skills in real adverts, transferable skills and informational interviews.',
          implementation_tip: 'Check AI’s counts against a sample.',
          content: `### Choosing a direction with role research

Nadia knows she wants to work with customer data, but job titles vary: "CX analyst", "customer insights analyst", "operations analyst", "service performance analyst". Before she learns anything new, she finds out what employers **actually ask for**.

#### 1. Research 30 real job adverts

Nadia collects **30** job adverts for the role she wants, in Nairobi and from remote employers. She asks an AI assistant to list the skills in each advert and count how often each appears. Then she **checks the AI's work**: she reads 5 adverts herself and compares. The AI had missed "Excel" in two adverts that said "spreadsheets", so she fixes the counts.

![Share of 30 CX operations analyst job adverts asking for each skill: advanced Excel or spreadsheets 90%; customer metrics such as satisfaction scores and handle time 80%; SQL 70%; dashboards 60%; AI tools and automation 40%; Python 20%.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/skills-demand.svg)

| Skill | Adverts | Share |
|---|---|---|
| Advanced Excel or spreadsheets | 27 of 30 | **90%** |
| Customer metrics (satisfaction, handle time, repeat contacts) | 24 of 30 | **80%** |
| SQL | 21 of 30 | **70%** |
| Dashboards (Power BI, Data Studio or similar) | 18 of 30 | **60%** |
| AI tools and automation | 12 of 30 | **40%** |
| Python | 6 of 30 | **20%** |

This tells her what to learn first. **SQL** (70%) matters much more than **Python** (20%) for this role.

#### 2. Map your transferable skills

Nadia already has a lot that these employers want. She lists her experience, then asks AI to suggest which skills it shows, and keeps only the ones she can prove with an example:

![Nadia’s transferable skills from customer service: customer metrics, which she reports weekly; team leadership of 12 agents; coaching from call reviews; process improvement, such as reply templates; workforce scheduling of shifts; and customer insight into why people contact the company.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/transferable.svg)

Her **gap** is clear: advanced Excel (she has the basics), SQL and dashboards. Her **strength** is something many analysts lack: she understands customers and the people who serve them.

#### 3. Check the role with real people

Adverts don't tell you everything. Nadia arranges **informational interviews**: short, friendly conversations with people already doing the job, to learn rather than to ask for a job. She speaks to **6** people over three weeks and asks:

- "What does a normal week look like?"
- "Which skills do you use most? Which did you learn on the job?"
- "What would make someone from customer service stand out?"

Two of them say the same thing: **"Show us a dashboard you built from real-looking data."** That shapes her portfolio in Module 2.

#### 4. Sense-check the direction

Before committing, Nadia checks:

- **Demand:** are there enough jobs? She found 30 adverts in a month, so yes.
- **Pay:** does it beat her current KSh 180,000? Her research (Module 5) suggests it does.
- **Fit:** does she enjoy the work? She tries a small analysis of her own team's data and enjoys it.
- **AI risk:** which parts of the job might AI change? Routine reporting is likely to be automated; **explaining what the numbers mean and deciding what to do** is harder to automate. She plans to be strong at both.

#### 5. Try it yourself

1. Collect 20 to 30 job adverts for your target role and count the skills, using AI and checking 5 adverts yourself.
2. List your transferable skills, each with a real example.
3. Write down your top three gaps.
4. Arrange two informational interviews and prepare three questions.

#### 6. Learn more

- [O*NET OnLine: occupation details, skills and tasks](https://www.onetonline.org/): free information on what different jobs involve
- [Coursera: Informational interview questions](https://www.coursera.org/articles/informational-interview)
- [International Labour Organization: Skills and lifelong learning](https://www.ilo.org/topics-and-sectors/skills-and-lifelong-learning): how skills needs are changing`,
          lecture_notes: `#### Key points
- Research 30 real adverts: Excel 27/30 (90%), customer metrics 24/30 (80%), SQL 21/30 (70%), dashboards 18/30 (60%), AI tools 12/30 (40%), Python 6/30 (20%).
- Check AI’s counts by reading a sample yourself; it missed “spreadsheets” as Excel twice.
- Nadia’s transferable skills: customer metrics, leading 12 agents, coaching, process improvement, scheduling and customer insight. Gaps: advanced Excel, SQL, dashboards.
- Informational interviews with 6 people showed that a dashboard from realistic data would help her stand out.
- Sense-check demand, pay, fit and which parts of the job AI may change.

#### Words to know
- **Role research:** finding out what employers really ask for, using adverts and conversations.
- **Informational interview:** a short conversation with someone in a role, to learn about it rather than ask for a job.
- **Skills gap:** the difference between the skills a role needs and the skills you have now.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_01_03',
          section_id: 'sec_j3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_01',
              lesson_id: 'les_j3_01_03',
              question: 'Nadia sent 120 applications and got 3 recruiter screens. What was her screen rate?',
              options: [
                '3%',
                '0.4%',
                '2.5%',
                '25%',
              ],
              position: 1,
            },
            {
              id: 'q_j3_02',
              lesson_id: 'les_j3_01_03',
              question: '40 targeted applications at 90 minutes each. How many hours is that?',
              options: [
                '90 hours',
                '36 hours',
                '40 hours',
                '60 hours',
              ],
              position: 2,
            },
            {
              id: 'q_j3_03',
              lesson_id: 'les_j3_01_03',
              question: '10 recruiter screens lead to 5 interviews. What is the conversion rate?',
              options: [
                '50%',
                '200%',
                '25%',
                '10%',
              ],
              position: 3,
            },
            {
              id: 'q_j3_04',
              lesson_id: 'les_j3_01_03',
              question: 'Nadia gets many recruiter screens but few interviews. Where should she look first?',
              options: [
                'The salary she is asking for',
                'How she tells her story on the phone at the screening stage',
                'The number of applications she sends each week, which she should double straight away',
                'The colour, font and layout of her CV, which recruiters judge before reading anything else',
              ],
              position: 4,
            },
            {
              id: 'q_j3_05',
              lesson_id: 'les_j3_01_03',
              question: 'Which weekly target is fully in Nadia’s control?',
              options: [
                'Being replied to by every recruiter',
                'Sending 5 targeted applications',
                'Getting 3 interviews',
                'Receiving one offer',
              ],
              position: 5,
            },
            {
              id: 'q_j3_06',
              lesson_id: 'les_j3_01_03',
              question: 'SQL appeared in 21 of 30 adverts. What share is that?',
              options: [
                '70%',
                '63%',
                '21%',
                '60%',
              ],
              position: 6,
            },
            {
              id: 'q_j3_07',
              lesson_id: 'les_j3_01_03',
              question: 'Why did Nadia read 5 adverts herself after the AI counted skills?',
              options: [
                'Because the law requires it',
                'To copy the wording of the adverts straight into her CV, so that it matches every employer’s keywords',
                'Because AI tools can’t read job adverts at all, so every count they give is made up from nothing',
                'To check the AI’s counts, because it can miss or mislabel skills',
              ],
              position: 7,
            },
            {
              id: 'q_j3_08',
              lesson_id: 'les_j3_01_03',
              question: 'What is the main purpose of an informational interview?',
              options: [
                'To get a reference letter',
                'To ask the person directly for a job offer at their company before the role is advertised',
                'To learn what a role is really like from someone doing it',
                'To negotiate a salary for a future role with someone who works at the company you would like to join',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_02',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 2: Proof of skills',
      position: 3,
      lessons: [
        {
          id: 'les_j3_02_01',
          section_id: 'sec_j3_02',
          title: '2.1 A 12-week learning plan',
          type: 'article',
          summary: 'Hours by gap, habits that stick and AI as a tutor.',
          implementation_tip: 'Never miss two weeks in a row.',
          content: `### A 12-week learning plan

Nadia's research showed three gaps: **advanced Excel**, **SQL** and **dashboards**. She has a full-time job and a family, so she needs a plan that fits **6 hours a week**.

#### 1. Hours, not wishes

12 weeks × 6 hours = **72 hours**. Nadia shares them out by what employers ask for and how long each skill takes to learn:

![Nadia’s 72 learning hours: advanced Excel 18 hours; SQL 24 hours; dashboards 18 hours; a portfolio project 12 hours.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/hours.svg)

| Block | Weeks | Hours |
|---|---|---|
| Advanced Excel: lookups, pivot tables, cleaning data | 1 to 3 | 3 × 6 = **18** |
| SQL: selecting, filtering, grouping, joining | 4 to 7 | 4 × 6 = **24** |
| Dashboards: building a CX dashboard | 8 to 10 | 3 × 6 = **18** |
| Portfolio project: putting it together | 11 to 12 | 2 × 6 = **12** |
| **Total** | | **72** |

![Nadia’s 12-week learning plan: advanced Excel in weeks 1 to 3; SQL in weeks 4 to 7; dashboards in weeks 8 to 10; the portfolio project in weeks 11 and 12; networking conversations every week from week 1 to week 12.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/learning-plan.svg)

She keeps networking (Module 3) running alongside, because a job may come up before week 12.

#### 2. Learning that sticks

Nadia uses three habits that research on learning supports:

- **Practise, don't just watch.** Every hour includes doing: writing a formula, running a query, fixing an error.
- **Spread it out.** Six sessions of one hour work better than one six-hour Saturday.
- **Test yourself.** At the start of each session, she answers three questions on last week's topic without notes.

#### 3. AI as a tutor, not a shortcut

AI is very useful for learning, **if** it helps her think instead of doing the work for her:

| Good use | Shortcut that backfires |
|---|---|
| "Explain what GROUP BY does, with a small example." | "Write the query for my project." |
| "Here's my query and the error. Give me a hint, not the answer." | Pasting errors until the AI fixes everything |
| "Quiz me with 5 questions on pivot tables." | Never testing herself |
| "Check my explanation of this chart. What did I get wrong?" | Letting AI write all her explanations |

If she can't explain her own work in an interview, a portfolio built by AI will hurt her, not help.

**Check the AI's answers.** AI can give formulas or SQL that look right but give the wrong result. She always tests on a small example where she knows the answer.

#### 4. Choosing resources

Nadia picks **one main course** for each block and sticks with it, instead of jumping between many free videos. She uses ReactJav's [Excel and Google Sheets](/courses/excel-and-google-sheets), [SQL for Beginners](/courses/sql-for-beginners) and [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio), plus the tools' own free help pages.

#### 5. When life gets in the way

Some weeks she'll only manage 3 hours. Her rule: **never miss two weeks in a row**, and if she falls behind, she **moves the end date** rather than cramming. A plan that bends is better than one that breaks.

#### 6. Try it yourself

1. Work out your total learning hours: weeks × hours a week.
2. Share the hours across your top gaps, with the most time for the skill employers ask for most.
3. Draw your plan week by week, with a portfolio project at the end.
4. Write three "AI as a tutor" prompts you'll use.

#### 7. Learn more

- [International Labour Organization: Skills and lifelong learning](https://www.ilo.org/topics-and-sectors/skills-and-lifelong-learning)
- [O*NET OnLine: skills for different occupations](https://www.onetonline.org/): check which skills your target role uses
- [Coursera: Preparing for a career change](https://www.coursera.org/articles/career-change)`,
          lecture_notes: `#### Key points
- 12 weeks × 6 hours = 72 hours: Excel 18, SQL 24, dashboards 18, portfolio project 12.
- Give the most time to the skill employers ask for most and that takes longest to learn.
- Practise, spread sessions out and test yourself at the start of each session.
- Use AI as a tutor (explanations, hints, quizzes, feedback), not to do the work; test AI’s formulas and queries on examples you can check.
- Never miss two weeks in a row; move the end date rather than cram.

#### Words to know
- **Spaced practice:** spreading learning over many short sessions.
- **Self-testing:** answering questions without notes to strengthen memory.
- **Learning block:** a set of weeks focused on one skill.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_02_02',
          section_id: 'sec_j3_02',
          title: '2.2 Portfolio projects and case studies',
          type: 'article',
          summary: 'Three projects, safe data and a case study with numbers.',
          implementation_tip: 'Show what you built, honestly.',
          content: `### Portfolio projects and case studies

Two analysts told Nadia: *"Show us something you built."* A certificate says she studied; a **portfolio** shows she can do the work.

#### 1. Three projects, each with a purpose

![Nadia’s three portfolio projects: a CX dashboard showing ticket volume, handle time and satisfaction by week, built from made-up realistic data; an SQL analysis of which contact reasons take longest; and a case study of the reply templates she introduced at work.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/portfolio.svg)

1. **A CX dashboard**: ticket volume, handle time and customer satisfaction by week, with filters. This shows the skill 60% of adverts ask for.
2. **An SQL analysis**: which contact reasons take longest to solve, with three recommendations. This shows SQL (70% of adverts) and business thinking.
3. **A case study from her real job**: the reply templates she introduced (below). This shows she can improve things at work.

#### 2. Use data safely

Nadia **never** uses her employer's real customer data in public projects. Instead she:

- Builds **made-up data that looks realistic**: 10,000 tickets with dates, reasons and handle times. AI can help generate it, and she labels it clearly as made up.
- Uses **public datasets** where available.
- For her work case study, shares only **rounded results** her manager has agreed she can mention, with no customer details.

Sharing confidential data in a portfolio can break your contract and data protection law, and it tells employers you can't be trusted with theirs.

#### 3. Writing a strong case study

Her work case study follows a clear structure:

![The four parts of a case study: the problem, what you did, the measurable result, and what you would do next.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/case-study.svg)

- **Problem:** Her team of 12 handles about **12,000** contacts a month. Average handle time was **9 minutes**, and customers waited too long at busy times.
- **What she did:** She found the 10 most common questions, wrote clear reply templates (with AI drafting first versions that she and two agents checked), trained the team and reviewed results weekly.
- **Result:**

![Average handle time in Nadia’s team: 9 minutes before the reply templates and 7.5 minutes after.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/handle-time.svg)

  Handle time fell from **9** to **7.5** minutes: 1.5 minutes × 12,000 contacts = **18,000 minutes**, or **300 hours a month** of agent time freed for harder cases.
- **What she'd do next:** measure whether customers needed to contact the team again less often, not just whether calls were faster.

The last part matters: it shows she thinks about **quality**, not just speed.

#### 4. Presenting the portfolio

- A simple portfolio page (a free website, a shared folder or a GitHub profile) with one page per project.
- Each project: a picture of the result, the question it answers, the tools used and a short case study.
- Links in her CV and LinkedIn profile.
- She practises a **2-minute explanation** of each project, without notes.

#### 5. Be honest about AI

If AI helped (generating made-up data, drafting templates, checking SQL), she says so. Employers expect people to use AI; they want to know **she** understands the work and checked it.

#### 6. Try it yourself

1. Plan three portfolio projects that match the top skills in your target adverts.
2. Decide where each project's data will come from, safely.
3. Write one case study using problem, action, result and next step, with numbers.
4. Practise a 2-minute explanation of it.

#### 7. Learn more

- [GitHub Docs: Managing your profile README](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme): a simple way to show projects
- [National Careers Service: The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method): a structure that also works for case studies
- [National Careers Service: How to write a CV](https://nationalcareers.service.gov.uk/careers-advice/cv-sections)`,
          lecture_notes: `#### Key points
- Three projects: a CX dashboard, an SQL analysis with recommendations and a real work case study.
- Never put an employer’s real customer data in a portfolio; use made-up realistic data, public data or agreed rounded results.
- Case study structure: problem, what you did, result with numbers, what you’d do next.
- Handle time 9 → 7.5 minutes on 12,000 contacts a month: 18,000 minutes = 300 hours a month freed.
- Practise a 2-minute explanation of each project and be honest about how AI helped.

#### Words to know
- **Portfolio:** a collection of work that shows what you can do.
- **Handle time:** the average time spent dealing with one customer contact.
- **Made-up (synthetic) data:** realistic data created for practice, containing no real people.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_02_03',
          section_id: 'sec_j3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_09',
              lesson_id: 'les_j3_02_03',
              question: '12 weeks at 6 hours a week. How many learning hours is that?',
              options: [
                '84 hours',
                '60 hours',
                '72 hours',
                '18 hours',
              ],
              position: 1,
            },
            {
              id: 'q_j3_10',
              lesson_id: 'les_j3_02_03',
              question: 'Why does SQL get the most hours in Nadia’s plan?',
              options: [
                'Python is not allowed in CX roles',
                'Her current job already uses it every day, so she only needs a little revision to be ready for interviews with employers',
                'It is the easiest of her three gaps to learn quickly, so she can finish it early and move on to the harder ones',
                'It is asked for in many adverts and takes longer to learn than the other gaps',
              ],
              position: 2,
            },
            {
              id: 'q_j3_11',
              lesson_id: 'les_j3_02_03',
              question: 'Which is a good way to use AI while learning SQL?',
              options: [
                'Letting it write her interview answers',
                'Copying its answers without testing them on examples, since AI tools rarely make mistakes with SQL',
                'Asking for a hint about an error rather than the full answer',
                'Asking it to write every query for her portfolio project, so that the results are always correct',
              ],
              position: 3,
            },
            {
              id: 'q_j3_12',
              lesson_id: 'les_j3_02_03',
              question: 'Nadia misses a week of study. What does her rule say?',
              options: [
                'Never miss two weeks in a row, and move the end date rather than cram',
                'Skip the portfolio project',
                'Give up on the plan for now and start again next year, when she will have more free time for studying',
                'Study 12 hours the next week to catch up on everything she missed, even if it means very late nights',
              ],
              position: 4,
            },
            {
              id: 'q_j3_13',
              lesson_id: 'les_j3_02_03',
              question: 'Where should the data for Nadia’s public dashboard come from?',
              options: [
                'Made-up realistic data or a public dataset, clearly labelled',
                'Her employer’s real customer records, because real data makes the dashboard look more impressive',
                'Customers’ public social media accounts, collected automatically and saved into a spreadsheet for the project',
                'A competitor’s leaked files',
              ],
              position: 5,
            },
            {
              id: 'q_j3_14',
              lesson_id: 'les_j3_02_03',
              question: 'Handle time falls by 1.5 minutes on 12,000 contacts a month. How many hours are freed?',
              options: [
                '18,000 hours',
                '1,800 hours',
                '180 hours',
                '300 hours',
              ],
              position: 6,
            },
            {
              id: 'q_j3_15',
              lesson_id: 'les_j3_02_03',
              question: 'Why does Nadia’s case study include "what I’d do next"?',
              options: [
                'To hide the result',
                'It shows she thinks about quality and improvement, not just one result',
                'To make the case study longer, because recruiters tend to prefer long documents to short and focused ones',
                'Because employers always ask for exactly four parts in every case study, whatever the job or industry',
              ],
              position: 7,
            },
            {
              id: 'q_j3_16',
              lesson_id: 'les_j3_02_03',
              question: 'What should Nadia say if AI helped with a portfolio project?',
              options: [
                'Hide it completely, because employers always dislike AI and will reject any candidate who mentions it',
                'Say how it helped and show that she understands and checked the work',
                'Remove the project from her portfolio altogether, so that nobody can ask her about how it was made',
                'Say AI did everything',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_03',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 3: Being found',
      position: 4,
      lessons: [
        {
          id: 'les_j3_03_01',
          section_id: 'sec_j3_03',
          title: '3.1 Your professional brand',
          type: 'article',
          summary: 'A profile for your target role, Open to Work, posts and recommendations.',
          implementation_tip: 'Your ideas, your voice; AI edits.',
          content: `### Your professional brand

Recruiters search for people as well as reading applications. Nadia wants to be **found** for the right roles, and to look credible when someone checks her name.

#### 1. A profile that matches the target role

Nadia rewrites her LinkedIn profile for where she's going, not just where she's been:

| Part | Before | After |
|---|---|---|
| **Headline** | "Team Leader at a phone retailer" | "Customer service team lead moving into CX analytics: SQL, dashboards, customer metrics" |
| **About** | A list of duties | Three short paragraphs: what she does, a result with numbers, what she's looking for |
| **Experience** | Duties | Achievements, such as "Cut average handle time from 9 to 7.5 minutes for 12,000 contacts a month" |
| **Featured** | Empty | Her dashboard and case study |
| **Skills** | Generic | The skills from her role research, such as SQL and dashboards |

AI helps her draft each part. She then edits it so it **sounds like her** and contains **only true facts**.

#### 2. "Open to Work": choose who sees it

LinkedIn lets you tell people you're open to new jobs. You choose who sees it:

- **Recruiters only:** visible to people using LinkedIn Recruiter. LinkedIn tries to hide it from recruiters at your current company but says it **can't guarantee** complete privacy.
- **All LinkedIn members:** visible to everyone, including people at your current company, and can add a green **#OpenToWork** photo frame.

Nadia hasn't told her employer she's looking, so she chooses **recruiters only**.

#### 3. Show your thinking, regularly

Nadia posts **once a week for 12 weeks**: what she's learning, a chart from her practice data, a lesson from customer service. Short, useful and honest.

![Nadia’s LinkedIn profile views a month: about 40 before she updated her profile and started posting weekly, and about 260 after 12 weeks.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/profile-views.svg)

After 12 weeks, her profile views rose from about **40** to about **260** a month, and **3** recruiters messaged her first. (Your results will differ; consistency matters more than any single post.)

**AI and posts.** AI can help her plan topics and tidy her writing. But posts that are obviously AI-written, generic or exaggerated damage trust. Her rule: **her ideas, her examples, her voice**, with AI as an editor.

#### 4. Recommendations

Nadia asks two people for **LinkedIn recommendations**: her manager (who agreed she could start looking for a new role inside or outside the company) and a colleague from another department. She suggests what they could mention, such as the templates project, but lets them write in their own words.

#### 5. Check your digital footprint

She searches her own name and checks what employers would see: old public posts, photos, profiles she no longer uses. She tidies or deletes anything she wouldn't want an interviewer to read.

#### 6. Try it yourself

1. Rewrite your headline for your target role.
2. Turn three duties into achievements with numbers.
3. Decide who should see your "open to work" status.
4. Plan 12 weekly posts: a mix of learning, examples and lessons.

#### 7. Learn more

- [LinkedIn Help: Let recruiters know you’re open to work](https://www.linkedin.com/help/linkedin/answer/a507508): who can see your status
- [LinkedIn Help: Create a good profile](https://www.linkedin.com/help/linkedin/answer/a554351)
- [LinkedIn Help: Request a recommendation](https://www.linkedin.com/help/linkedin/answer/a541658)`,
          lecture_notes: `#### Key points
- Write your profile for your target role: headline, achievements with numbers, featured projects and the skills from your research.
- AI drafts; you make it true and in your own voice.
- LinkedIn “Open to Work”: recruiters only (LinkedIn can’t guarantee your current company won’t see) or all members (including your company, with a photo frame).
- Nadia posted weekly for 12 weeks: profile views about 40 → 260 a month, and 3 recruiters messaged her first.
- Ask for recommendations, suggest topics, and tidy your digital footprint.

#### Words to know
- **Professional brand:** what people see and think when they look you up for work.
- **Headline:** the line under your name on a professional profile.
- **Digital footprint:** everything about you that can be found online.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_03_02',
          section_id: 'sec_j3_03',
          title: '3.2 Networking and referrals',
          type: 'article',
          summary: 'Warm contacts, messages, referral requests and giving back.',
          implementation_tip: 'Ask for advice before asking for a referral.',
          content: `### Networking and referrals

Many jobs are filled faster, or only, through people who know someone. Nadia used to think networking meant asking strangers for jobs. Now she treats it as **building relationships** and **asking for advice**.

#### 1. Start with warm contacts

**Warm contacts** are people who already know you, or share something with you: former colleagues, classmates, people from a course or community. Nadia lists **25** warm contacts who work in or near CX analytics.

![Nadia’s networking over 8 weeks: 25 warm contacts messaged; 12 replied; 6 agreed to a call; 3 referred her for a role.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/referral-funnel.svg)

- She messages **25** people. **12** reply (48%). **6** agree to a 20-minute call. **3** later refer her for a role.

#### 2. A message people want to answer

Nadia's messages are short, specific and easy to say yes to:

> *"Hi Grace, we were on the same customer service course in 2021. I'm moving from team leadership into CX analytics and saw you're an analyst at a bank. Could I ask you three quick questions about the role in a 20-minute call next week? Happy to work around you."*

AI helps her draft and shorten messages. She personalises every one, because copy-paste messages are easy to spot and ignore.

#### 3. Asking for a referral, the right way

She never asks for a referral in the first message. After a good conversation, and only for a role that fits, she asks:

> *"I've applied for the CX analyst role on your team. Would you feel comfortable referring me? Here's my CV and a one-paragraph summary of why I fit, to make it easy."*

She makes saying **no** easy too, and thanks people either way.

#### 4. Why referrals matter

![Recruiter screen rates in Nadia’s search: 3 of 3 referred applications got a screen, 100%; 7 of 37 direct applications got a screen, about 19%.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/referral-rate.svg)

Of her 40 applications, **3** were referred and **37** were direct:

- Referred: **3 of 3** got a recruiter screen (100%).
- Direct: **7 of 37** got a screen (about 19%).
- Together: 3 + 7 = **10 screens**, her target from Module 1.

With so few referrals the exact rate means little, but the pattern is common: a referral gets your application **read by a person**.

#### 5. Give as well as take

Networking works both ways. Nadia shares job adverts with others, introduces people and offers help with customer service questions. Relationships last longer than one job search.

#### 6. Try it yourself

1. List 20 warm contacts in or near your target field.
2. Write a short, specific message asking for advice, and personalise it for three people.
3. Prepare three questions for a 20-minute call.
4. Write a referral request for a role that fits, with a one-paragraph summary.

#### 7. Learn more

- [Coursera: Informational interview questions](https://www.coursera.org/articles/informational-interview): what to ask in advice calls
- [LinkedIn Help: Create a good profile](https://www.linkedin.com/help/linkedin/answer/a554351): make sure people like what they find
- [National Careers Service: Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice)`,
          lecture_notes: `#### Key points
- Start with warm contacts: Nadia messaged 25, 12 replied (48%), 6 took a call, 3 referred her.
- Messages are short, specific and personalised, asking for advice, not a job.
- Ask for a referral only after a good conversation, for a role that fits, and make it easy to say yes or no.
- Referred: 3 of 3 got a screen; direct: 7 of 37 (about 19%); together 10 screens.
- Networking works both ways: give help as well as asking for it.

#### Words to know
- **Warm contact:** someone who already knows you or shares a connection with you.
- **Referral:** someone at the employer recommending you for a role.
- **Networking:** building professional relationships over time.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_03_03',
          section_id: 'sec_j3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_17',
              lesson_id: 'les_j3_03_03',
              question: 'What is the main aim of Nadia’s new LinkedIn headline?',
              options: [
                'To mention her current salary, so that recruiters only contact her about roles that pay more than she earns now',
                'To list every job she has ever had, in date order, so recruiters can see her full history at once',
                'To show where she’s going, with the skills her target role needs',
                'To ask recruiters for money',
              ],
              position: 1,
            },
            {
              id: 'q_j3_18',
              lesson_id: 'les_j3_03_03',
              question: 'Nadia hasn’t told her employer she’s looking. Which "Open to Work" setting fits best?',
              options: [
                'Posting publicly that she wants to leave her job, so that her manager and colleagues know before anyone else does',
                'Recruiters only, knowing LinkedIn can’t guarantee complete privacy',
                'All LinkedIn members, with the green photo frame, so that the largest number of people can see it straight away',
                'No profile at all',
              ],
              position: 2,
            },
            {
              id: 'q_j3_19',
              lesson_id: 'les_j3_03_03',
              question: 'What is Nadia’s rule for AI and LinkedIn posts?',
              options: [
                'Use AI to add achievements she hasn’t had, because nobody checks what people write on their profiles',
                'Copy posts from popular accounts',
                'Let AI write and post every day without checking, because posting often is all that matters',
                'Her ideas, her examples and her voice, with AI as an editor',
              ],
              position: 3,
            },
            {
              id: 'q_j3_20',
              lesson_id: 'les_j3_03_03',
              question: 'Profile views rose from 40 to 260 a month. What is the increase?',
              options: [
                '220 views a month',
                '40 views a month',
                '6.5 views a month',
                '300 views a month',
              ],
              position: 4,
            },
            {
              id: 'q_j3_21',
              lesson_id: 'les_j3_03_03',
              question: '25 contacts were messaged and 12 replied. What is the reply rate?',
              options: [
                '48%',
                '12%',
                '25%',
                '52%',
              ],
              position: 5,
            },
            {
              id: 'q_j3_22',
              lesson_id: 'les_j3_03_03',
              question: 'When should Nadia ask a contact for a referral?',
              options: [
                'Only after she has already accepted another offer, so that the contact knows she is in demand elsewhere',
                'Before checking whether the role fits her skills, so that she can apply to as many jobs as possible',
                'In the very first message',
                'After a good conversation, for a role that fits',
              ],
              position: 6,
            },
            {
              id: 'q_j3_23',
              lesson_id: 'les_j3_03_03',
              question: '7 of 37 direct applications got a screen. About what share is that?',
              options: [
                '7%',
                '25%',
                '19%',
                '37%',
              ],
              position: 7,
            },
            {
              id: 'q_j3_24',
              lesson_id: 'les_j3_03_03',
              question: 'Why does Nadia personalise every networking message?',
              options: [
                'Because AI tools can’t write networking messages at all, so she has no choice but to write them herself',
                'Copy-paste messages are easy to spot and often ignored',
                'Because the law in most countries requires every professional message to be written personally by the sender',
                'To make each message longer',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_04',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 4: Harder interviews',
      position: 5,
      lessons: [
        {
          id: 'les_j3_04_01',
          section_id: 'sec_j3_04',
          title: '4.1 Case studies, presentations and panels',
          type: 'article',
          summary: 'A story bank, case study steps and AI mock panels.',
          implementation_tip: 'State your assumptions out loud.',
          content: `### Case studies, presentations and panels

Nadia's new approach works: she reaches **5 interviews**. But the final rounds for analyst roles aren't just questions about her past. They test how she **thinks**.

#### 1. The interviews she faces

![Interview types Nadia meets: a competency interview about past examples; a case study with realistic data; a short presentation of recommendations; a panel of three interviewers; a take-home task with a time limit; and a final conversation with a senior leader.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/interview-types.svg)

At a Nairobi payments company, the final round is a **45-minute case study** followed by a **10-minute presentation** to a panel of three. At a remote employer abroad, it's a **video panel** and a **3-hour take-home task**.

#### 2. A story bank with numbers

Competency questions ("Tell me about a time when...") are easier with a prepared **story bank**. Nadia writes **6** stories, each in the **STAR** structure, each with a number:

![The STAR structure for interview answers: situation, task, action, result, with a number in the result where possible.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/star.svg)

| Story | Skills it shows | The number |
|---|---|---|
| Reply templates | Process improvement, data | Handle time 9 → 7.5 minutes |
| A furious customer | Calm, problem-solving | Kept a corporate account worth KSh 400,000 a year |
| New shift rota | Planning, leading change | Waiting time at peaks halved |
| A data mistake | Honesty, learning | Caught and fixed within a day |
| Coaching a struggling agent | Coaching | Quality score up from 62% to 85% |
| Disagreeing with a manager | Influence, respect | Pilot agreed, then adopted |

One story can answer many questions. She practises each in about **2 minutes**.

#### 3. Cracking a case study

In the case study, Nadia gets a week of data: **2,000 contacts** and their reasons. She follows a simple structure:

1. **Clarify the question.** "What does success look like: fewer contacts, faster replies or happier customers?"
2. **Structure.** Split contacts by reason and time taken.
3. **Analyse.** **38%** of contacts are "Where is my refund?", averaging **11 minutes** each.
4. **Recommend.** Send customers an automatic text when a refund is processed.
5. **Estimate the effect, with assumptions stated:**

![Nadia’s case study estimate: 2,000 contacts a week; 38% are refund questions, 760; if half are avoided, 380 fewer contacts; at 11 minutes each, 4,180 minutes, about 70 hours a week.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/refund-estimate.svg)

6. **Risks and next steps.** Texts could go to the wrong number; test with a small group first and measure repeat contacts.

The panel cares less about her exact numbers than about **clear thinking, stated assumptions and honest risks**.

#### 4. Practising with AI

AI makes a patient practice partner:

> *"Act as a panel of three interviewers for a CX operations analyst role at a payments company. Ask one question at a time, follow up on vague answers, and after each answer score me from 1 to 5 against clarity, evidence and result, with one way to improve."*

She also asks AI to **play a sceptical panel member** during her presentation practice, and records herself on video to check pace and filler words.

#### 5. Questions to ask them

At the end, she asks questions that show she's thinking about the job:

- "What would success look like in the first six months?"
- "Which customer problem would you most like this role to solve?"
- "How do analysts and customer service teams work together here?"

#### 6. Try it yourself

1. Write six STAR stories, each with a number.
2. Practise a case study: clarify, structure, analyse, recommend, estimate and name the risks.
3. Run a mock panel with an AI assistant and note your scores.
4. Prepare three questions to ask at the end.

#### 7. Learn more

- [National Careers Service: The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method)
- [Prospects: Assessment centres](https://www.prospects.ac.uk/careers-advice/interview-tips/assessment-centres): case studies, group tasks and presentations
- [The Muse: Using the STAR method](https://www.themuse.com/advice/star-interview-method): more examples of STAR answers`,
          lecture_notes: `#### Key points
- Senior interviews test thinking: case studies, presentations, panels, take-home tasks and leader conversations.
- Build a story bank of 6 STAR stories, each with a number, practised in about 2 minutes.
- Case study steps: clarify, structure, analyse, recommend, estimate with stated assumptions, name risks and next steps.
- Estimate: 2,000 contacts × 38% = 760 refund contacts; half avoided = 380; × 11 minutes = 4,180 minutes ≈ 70 hours a week.
- Practise with AI as a panel that scores you against a rubric, and prepare questions to ask.

#### Words to know
- **Story bank:** a set of prepared examples you can adapt to many questions.
- **Case study interview:** working through a realistic problem and explaining your thinking.
- **Panel interview:** an interview with several interviewers, usually scoring separately.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_04_02',
          section_id: 'sec_j3_04',
          title: '4.2 AI hiring tools, your rights and job scams',
          type: 'article',
          summary: 'Working with hiring tools, candidate rights, honesty and scams.',
          implementation_tip: 'Never pay to get a job.',
          content: `### AI hiring tools, your rights and job scams

Employers increasingly use AI in hiring: reading CVs, scheduling, one-way video interviews and online assessments. Scammers use AI too. Nadia learns how to work with these tools honestly, what her rights are and how to protect herself.

#### 1. How AI hiring tools work, from your side

- **Applicant tracking systems** read CVs and help recruiters search and sort them. Use a **simple layout**, standard headings and the words from the advert **where they're true**.
- **One-way video interviews:** you record answers to questions on screen. Treat them like a real interview: good light, quiet room, look at the camera.
- **Online assessments and chatbots:** tests, short tasks and scheduling bots.

**Don't game the system.** Hiding keywords in white text, or adding skills you don't have, is easy to detect and is dishonest. If it works, you'll be interviewed for a job you can't do.

#### 2. Your rights as a candidate

![Candidate rights when AI is used in hiring: data protection, such as the GDPR’s rules on solely automated decisions and Kenya’s Data Protection Act; AI rules, such as the EU AI Act, which treats AI in recruitment as high-risk, and New York City’s rules on automated hiring tools; and equality and disability law, such as the right to reasonable adjustments.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/rights.svg)

Rules differ by country, but common rights include:

- **Asking whether AI is used** and how it affects decisions.
- **Not being subject to decisions made only by a machine** that significantly affect you, with some exceptions, and asking for a **person to review** the decision. The GDPR's Article 22 sets this out for the EU and UK, and Kenya's Data Protection Act has a similar rule.
- **High-risk rules in the EU:** the EU AI Act lists AI used to filter applications and evaluate candidates as **high-risk**, with duties such as human oversight.
- **Notice in New York City:** employers using automated hiring tools need a yearly **bias audit**, must publish a summary and must tell candidates **at least 10 business days** before using the tool.
- **Reasonable adjustments:** if you have a disability, you can ask for an adjustment or an alternative to an AI assessment, such as extra time or a different format.

Nadia drafts a polite question with AI's help: *"Could you tell me whether any automated tools are used to assess applications, and whether a person reviews the results?"*

#### 3. Honesty: preparing with AI vs cheating with AI

- **Fine:** practising with AI, researching the company, improving your CV's wording.
- **Ask first:** using AI in a take-home task. Nadia asks; the employer says AI is allowed for drafting if she explains what she used it for.
- **Not fine:** having AI answer questions during a live interview or a test that doesn't allow it. That is misrepresenting yourself, and offers can be withdrawn when it's discovered.

#### 4. Spotting job scams

During her search, Nadia gets a WhatsApp message: *"Remote data entry, KSh 5,000 per day. Pay KSh 3,000 registration to start today."*

![Genuine job compared with a scam: a genuine employer never asks you to pay, while scammers ask for registration, training or equipment fees; genuine jobs have real interviews, while scams offer jobs with no interview; genuine recruiters use company email addresses, while scammers use personal accounts and messaging apps; genuine pay is realistic, while scam pay is far too high for easy work; genuine employers give you time, while scammers pressure you to act today.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/scam-signs.svg)

It shows several warning signs at once. Other scams to watch for:

- **Task scams:** you're "paid" for liking videos or rating products, then asked to deposit money to unlock earnings.
- **Fake recruiters** copying real companies' names and logos, sometimes using AI-generated video in "interviews".
- **Requests for ID or bank details** before any real offer.

**Check:** find the company's official website, look for the role on its careers page and contact the company directly using details you find yourself. **Report** scams to the job site and to the police or your national fraud reporting service, such as ReportFraud.ftc.gov in the US.

#### 5. Try it yourself

1. Check your CV works with a simple layout and standard headings.
2. Draft a polite question about AI use in an employer's hiring process.
3. Decide where you'd use AI to prepare, where you'd ask first and where you wouldn't use it.
4. Make a list of five scam warning signs to check against any unexpected offer.

#### 6. Learn more

- [GDPR Article 22: Automated individual decision-making](https://gdpr-info.eu/art-22-gdpr/)
- [New York City: Automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page): bias audits and notice to candidates
- [EU AI Act: Annex III high-risk uses](https://artificialintelligenceact.eu/annex/3/): employment is listed in point 4
- [UK government: Reasonable adjustments for disabled workers](https://www.gov.uk/reasonable-adjustments-for-disabled-workers)
- [ReportFraud.ftc.gov: report a scam (US)](https://www.reportfraud.ftc.gov/)
- [National Cyber Security Centre: Phishing scams](https://www.ncsc.gov.uk/collection/phishing-scams): how to spot and report suspicious messages`,
          lecture_notes: `#### Key points
- Work with AI hiring tools honestly: simple CV layout, true keywords, prepared video answers; never hide keywords or invent skills.
- Rights include asking whether AI is used, not being subject to solely automated decisions with significant effects (GDPR Article 22; Kenya’s Data Protection Act has a similar rule) and asking for human review.
- The EU AI Act treats AI for filtering and evaluating candidates as high-risk; New York City requires a yearly bias audit, a published summary and notice at least 10 business days before use.
- You can ask for reasonable adjustments or alternatives to AI assessments.
- Prepare with AI; ask before using it in take-home tasks; never use it secretly in live interviews or tests.
- Scam signs: paying to start, no interview, personal accounts, unrealistic pay, pressure. Check the company directly and report scams.

#### Words to know
- **Applicant tracking system:** software employers use to receive, store and sort applications.
- **One-way video interview:** recording answers to questions on screen, without a live interviewer.
- **Task scam:** a fake job that pays small amounts at first, then demands deposits.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_04_03',
          section_id: 'sec_j3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_25',
              lesson_id: 'les_j3_04_03',
              question: 'What should Nadia do first in a case study interview?',
              options: [
                'Talk about her CV and her previous jobs, so that the panel remembers who she is before she starts the task',
                'Start calculating straight away, so that she has as many numbers as possible before the time runs out',
                'Ask for the answer',
                'Clarify the question and what success looks like',
              ],
              position: 1,
            },
            {
              id: 'q_j3_26',
              lesson_id: 'les_j3_04_03',
              question: '2,000 contacts a week; 38% are refund questions. How many refund contacts is that?',
              options: [
                '1,240',
                '380',
                '238',
                '760',
              ],
              position: 2,
            },
            {
              id: 'q_j3_27',
              lesson_id: 'les_j3_04_03',
              question: '380 contacts avoided, at 11 minutes each. About how many hours a week are saved?',
              options: [
                'About 11 hours',
                'About 38 hours',
                'About 70 hours',
                'About 418 hours',
              ],
              position: 3,
            },
            {
              id: 'q_j3_28',
              lesson_id: 'les_j3_04_03',
              question: 'What does the STAR structure stand for?',
              options: [
                'Strengths, targets, aims, reasons',
                'Skills, training, ability, references',
                'Situation, task, action, result',
                'Start, talk, ask, repeat',
              ],
              position: 4,
            },
            {
              id: 'q_j3_29',
              lesson_id: 'les_j3_04_03',
              question: 'Why does the panel care about Nadia’s stated assumptions?',
              options: [
                'Because the panel already knows the exact answer and only wants to see whether her final number matches it perfectly',
                'They show clear, honest thinking, which matters more than exact numbers',
                'Because numbers are not allowed in case studies, so assumptions are the only thing she is allowed to talk about with the panel',
                'Because assumptions make answers longer',
              ],
              position: 5,
            },
            {
              id: 'q_j3_30',
              lesson_id: 'les_j3_04_03',
              question: 'Under GDPR Article 22, what can a candidate ask for when a decision is made only by a machine?',
              options: [
                'A person to review the decision, within the rule’s limits and exceptions',
                'An automatic job offer',
                'The employer’s full source code for the hiring tool, so that the candidate can run it on their own computer at home',
                'The names, CVs and contact details of every other candidate who applied for the same job at that employer',
              ],
              position: 6,
            },
            {
              id: 'q_j3_31',
              lesson_id: 'les_j3_04_03',
              question: 'Which use of AI in hiring is not acceptable without permission?',
              options: [
                'Having AI answer questions for you during a live interview',
                'Researching the company with AI',
                'Improving the wording of your CV with AI, while making sure every fact in it is true and can be checked',
                'Practising answers to common interview questions with an AI assistant before the day of the interview',
              ],
              position: 7,
            },
            {
              id: 'q_j3_32',
              lesson_id: 'les_j3_04_03',
              question: 'A message offers KSh 5,000 a day for data entry if you pay KSh 3,000 to register. What is it?',
              options: [
                'A normal remote job',
                'A scam, because genuine employers don’t charge you to start',
                'A good deal, as long as the registration fee is paid quickly before the places are all taken by others',
                'A legal requirement in Kenya, where every remote job has to collect a registration fee from new workers first',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_05',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 5: Offers and negotiation',
      position: 6,
      lessons: [
        {
          id: 'les_j3_05_01',
          section_id: 'sec_j3_05',
          title: '5.1 Comparing offers with market data',
          type: 'article',
          summary: 'Market ranges, contractor costs, exchange rates and like-for-like value.',
          implementation_tip: 'Compare after the costs you’d pay yourself.',
          content: `### Comparing offers with market data

Nadia's pipeline worked: **2 offers** from **3** final rounds. Now she has to decide, and she wants to know what each offer is **really worth**.

#### 1. Know the market first

Before comparing, Nadia finds the **market range** for CX operations analysts in Nairobi. She uses three salary websites and asks **4** people in similar roles (politely, in ranges). AI helps her organise what she found; she doesn't trust any single number from AI, because salary figures it gives can be out of date or made up.

Her research suggests a range of **KSh 220,000 to KSh 300,000** a month, with a middle (median) of about **KSh 260,000**. (These figures are part of Nadia's made-up story.)

#### 2. The two offers

![Nadia’s two offers: offer A, a permanent job at a Nairobi payments company, KSh 250,000 a month with health insurance, pension contributions and 21 days’ paid leave; offer B, remote contract work for a company abroad, US$2,400 a month, about KSh 312,000 at an example rate of KSh 130 to US$1, with no benefits or paid leave.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/offers.svg)

Offer B **looks** bigger: at an example exchange rate of KSh 130 to US$1, US$2,400 is 2,400 × 130 = **KSh 312,000** a month.

#### 3. Like for like

But as a **contractor**, Nadia would pay for things the employer pays for in offer A: health insurance, pension savings, her own equipment and internet, and every day off unpaid. She works through each cost and estimates they add up to about **25%** of offer B:

- 25% of KSh 312,000 = **KSh 78,000**.
- Offer B after those costs: 312,000 − 78,000 = **KSh 234,000** a month.

![Nadia’s offers compared like for like: offer A KSh 250,000 a month; offer B KSh 234,000 a month after the costs she would pay herself as a contractor.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/offer-value.svg)

Both offers are taxed, so she compares them **before tax** but **after the costs she'd pay herself**. Like for like, offer A is worth more.

#### 4. Other things that matter

- **Currency risk:** offer B is paid in dollars. If the shilling strengthened to KSh 120 to US$1, offer B would be 2,400 × 120 = KSh 288,000 before costs.
- **Rights and security:** employees usually have more legal protection than contractors, such as notice periods and sick pay. Rules differ by country, and calling someone a contractor doesn't always make them one in law.
- **Growth:** offer A has a team of analysts and a manager who coaches; offer B is working alone.
- **Pay compared with the market:** offer A's KSh 250,000 is **KSh 10,000 below** the median of KSh 260,000, so there's room to negotiate.

#### 5. Try it yourself

1. Find a market range for your target role from at least three sources and a few conversations.
2. List every cost and benefit in each offer, including leave, insurance and pension.
3. Convert any foreign currency at a stated example rate, and test a worse rate.
4. Compare offers like for like, then list what matters beyond pay.

#### 6. Learn more

- [UK government: Employment status](https://www.gov.uk/employment-status): the difference between employees, workers and the self-employed (UK example)
- [UK government: Working for yourself](https://www.gov.uk/working-for-yourself): what self-employed people handle themselves
- [O*NET OnLine: occupation information](https://www.onetonline.org/)`,
          lecture_notes: `#### Key points
- Find the market range from several sources and conversations; don’t trust a single salary figure from AI. Nadia’s range: KSh 220,000 to 300,000, median about 260,000.
- Offer A: KSh 250,000 as an employee with health insurance, pension and 21 days’ paid leave.
- Offer B: US$2,400 × KSh 130 = KSh 312,000; minus her estimated 25% costs as a contractor (KSh 78,000) = KSh 234,000.
- Compare like for like, before tax and after costs you’d pay yourself; test a worse exchange rate (at KSh 120: KSh 288,000 before costs).
- Weigh rights, security and growth; offer A is KSh 10,000 below the median, so there’s room to negotiate.

#### Words to know
- **Market range:** what employers typically pay for a role in a place.
- **Median:** the middle value when figures are sorted.
- **Contractor:** someone paid to do work who is not an employee, usually without employee benefits.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_05_02',
          section_id: 'sec_j3_05',
          title: '5.2 Negotiating with confidence',
          type: 'article',
          summary: 'Three numbers, the conversation, the whole package and pay transparency.',
          implementation_tip: 'Ask with reasons, then listen.',
          content: `### Negotiating with confidence

Nadia prefers offer A. She's nervous about negotiating, worried the offer might be withdrawn. In most professional hiring, a polite, well-reasoned request is **normal and expected**.

#### 1. Prepare three numbers

- **Target:** **KSh 280,000**, towards the top of the range, justified by her SQL skills, team leadership and customer knowledge.
- **Market middle:** KSh 260,000.
- **Walk-away point:** the lowest she'd accept. She'd still take offer A at **KSh 250,000**, so she negotiates calmly, knowing she won't lose anything she wants by asking politely.

#### 2. The conversation

![Nadia’s negotiation steps: thank them and show enthusiasm; make a clear request with reasons; listen and stay quiet; look at the whole package; and get the final offer in writing.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/negotiation.svg)

She phones the hiring manager:

> *"Thank you, I'm really excited about this role and the team. Based on my research, roles like this in Nairobi pay between KSh 220,000 and 300,000, and I bring SQL skills, team leadership and eight years of customer knowledge. Would you be able to offer KSh 280,000?"*

Then she **stops talking** and listens.

The manager says KSh 280,000 is above their budget, but offers **KSh 265,000**, a **training budget of KSh 60,000** a year and a **pay review after 6 months**.

#### 3. The whole package

| | Original offer | After negotiating |
|---|---|---|
| Monthly pay | KSh 250,000 | **KSh 265,000** |
| Pay for the year | 250,000 × 12 = KSh 3,000,000 | 265,000 × 12 = KSh 3,180,000 |
| Training budget | None | **KSh 60,000** |
| **First-year value** | **KSh 3,000,000** | **KSh 3,240,000** |

That's **KSh 240,000** more in the first year (8%), from one short, polite conversation. Compared with her current KSh 180,000 a month, KSh 265,000 is a rise of **KSh 85,000**, about **47%**.

If pay can't move, she could ask about **other parts of the package**: start date, training, remote days, job title or an earlier review.

#### 4. Be honest

- If she mentions offer B, she describes it **truthfully** and doesn't exaggerate it.
- She never invents a competing offer. Lies are easy to discover and can end an offer.
- She asks for the final offer **in writing** before resigning from her current job.

#### 5. Pay history and pay transparency

Some places limit what employers can ask. Under the **EU Pay Transparency Directive**, candidates have the right to information about the pay or pay range for a role, and employers **may not ask about pay history**. EU countries had to bring this into their own laws by June 2026.

In Kenya, Nadia isn't covered by that directive. If asked her current salary, she can answer with her **expectation** instead: *"Based on the market for this role, I'm looking for around KSh 280,000."*

#### 6. Practise with AI

> *"Play a hiring manager with a tight budget. I'll ask for KSh 280,000 for a CX analyst role offered at KSh 250,000. Push back realistically, then give me feedback on my tone and reasons."*

She practises three times, including a version where the manager says "That's our final offer".

#### 7. Try it yourself

1. Set your target, the market middle and your walk-away point.
2. Write your request with three reasons.
3. List three parts of the package you could ask about if pay can't move.
4. Role-play the conversation with an AI assistant at least twice.

#### 8. Learn more

- [EU Pay Transparency Directive 2023/970](https://eur-lex.europa.eu/eli/dir/2023/970/oj): pay ranges for candidates and no pay history questions
- [National Careers Service: Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice)
- [UK government: Employment status](https://www.gov.uk/employment-status)`,
          lecture_notes: `#### Key points
- Prepare a target (KSh 280,000), the market middle (260,000) and a walk-away point (250,000).
- Thank them, ask with reasons, then stop talking and listen; look at the whole package; get it in writing.
- Result: KSh 265,000 + KSh 60,000 training budget + a 6-month review. First-year value KSh 3,240,000 vs 3,000,000: KSh 240,000 more (8%).
- KSh 265,000 vs her current 180,000 is a rise of KSh 85,000, about 47%.
- Never invent a competing offer. The EU Pay Transparency Directive gives candidates pay range information and bans pay history questions; if asked elsewhere, give your expectation instead.

#### Words to know
- **Walk-away point:** the lowest offer you would accept.
- **Package:** everything in an offer, including pay, benefits, training and flexibility.
- **Pay transparency:** rules that make pay information visible to candidates and employees.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_05_03',
          section_id: 'sec_j3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_33',
              lesson_id: 'les_j3_05_03',
              question: 'US$2,400 a month at an example rate of KSh 130 to US$1. What is that in shillings?',
              options: [
                'KSh 240,000',
                'KSh 312,000',
                'KSh 302,400',
                'KSh 31,200',
              ],
              position: 1,
            },
            {
              id: 'q_j3_34',
              lesson_id: 'les_j3_05_03',
              question: 'Offer B is KSh 312,000 and Nadia’s contractor costs are 25% of it. What is it worth after costs?',
              options: [
                'KSh 234,000',
                'KSh 78,000',
                'KSh 250,000',
                'KSh 287,000',
              ],
              position: 2,
            },
            {
              id: 'q_j3_35',
              lesson_id: 'les_j3_05_03',
              question: 'Why shouldn’t Nadia rely on one salary figure from an AI assistant?',
              options: [
                'Because every role pays the same',
                'Because AI tools never mention salaries in any answer, even when people ask them directly about pay in a country',
                'It can be out of date or made up, so she checks several sources and real people',
                'Because salary data is illegal to share in most countries, so any figure an AI tool gives will have been made up',
              ],
              position: 3,
            },
            {
              id: 'q_j3_36',
              lesson_id: 'les_j3_05_03',
              question: 'Why test offer B at a worse exchange rate?',
              options: [
                'Pay in a foreign currency can lose value if exchange rates change',
                'Because the employer asked her to',
                'Because exchange rates never change, so testing a different rate shows that nothing could go wrong',
                'To make offer A look worse than it really is, so that she feels better about choosing the remote contract',
              ],
              position: 4,
            },
            {
              id: 'q_j3_37',
              lesson_id: 'les_j3_05_03',
              question: 'What is a walk-away point?',
              options: [
                'The highest salary in the market',
                'The first number the employer offers',
                'The day you leave your current job',
                'The lowest offer you would accept',
              ],
              position: 5,
            },
            {
              id: 'q_j3_38',
              lesson_id: 'les_j3_05_03',
              question: 'Pay rises from KSh 250,000 to 265,000 a month, plus a KSh 60,000 training budget. How much more is the first year worth?',
              options: [
                'KSh 180,000',
                'KSh 75,000',
                'KSh 15,000',
                'KSh 240,000',
              ],
              position: 6,
            },
            {
              id: 'q_j3_39',
              lesson_id: 'les_j3_05_03',
              question: 'What should Nadia do right after making her request?',
              options: [
                'Mention an invented offer',
                'Stop talking and listen',
                'Immediately lower her number',
                'Explain her request again three times',
              ],
              position: 7,
            },
            {
              id: 'q_j3_40',
              lesson_id: 'les_j3_05_03',
              question: 'Under the EU Pay Transparency Directive, what may employers not ask candidates?',
              options: [
                'When they could start work if they were offered the job after the final interview',
                'Whether they need any adjustments for the interview, such as extra time or a quiet room',
                'How much they were paid in previous jobs',
                'What skills they have',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_06',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 6: Growing after you’re hired',
      position: 7,
      lessons: [
        {
          id: 'les_j3_06_01',
          section_id: 'sec_j3_06',
          title: '6.1 Your first 90 days',
          type: 'article',
          summary: 'A 30-60-90 plan, AI policies, a wins log and relationships.',
          implementation_tip: 'Ask what success at 90 days looks like.',
          content: `### Your first 90 days

Nadia accepts offer A. Getting the job was the goal for months; now the real goal is to **do it well**. The first three months shape how her new manager and colleagues see her.

#### 1. A 30-60-90 day plan

![Nadia’s 30-60-90 day plan: days 1 to 30, learn: meet 15 people, learn the systems, data and how metrics are defined; days 31 to 60, contribute: build a first dashboard and automate the weekly report; days 61 to 90, own: run the weekly CX report and propose one improvement backed by data.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/plan-306090.svg)

- **Days 1 to 30, learn.** Meet **15** people: her team, customer service leads and finance. Learn the systems, where the data lives and **how each metric is defined** (does "handle time" include after-call work?).
- **Days 31 to 60, contribute.** Build her first dashboard and find a **quick win**: automating the weekly report, which took a colleague **4 hours** every week.
- **Days 61 to 90, own.** Run the weekly CX report herself and propose **one improvement** backed by data.

In her first week she asks her manager: **"What would make you say my first 90 days went really well?"** and writes the answer down.

#### 2. AI at a new employer: check the rules first

Before using any AI tool at work, Nadia reads the company's **AI policy**:

- Which tools are approved? (Her new employer allows one enterprise AI assistant, not personal accounts.)
- What data must never go into AI tools? (Customer names, card numbers and account details.)
- Does AI-assisted work need to be labelled or checked?

Using an unapproved tool with customer data could break data protection law and end her new job quickly.

#### 3. Keep a wins log

Every Friday, Nadia writes three lines: what she did, the result (with a number if possible) and who it helped. It takes 5 minutes, and it becomes the evidence for her **pay review at 6 months** and her promotion case later.

#### 4. Relationships matter as much as results

- Weekly one-to-ones with her manager, with a short list of updates and questions.
- Coffee with someone outside her team every two weeks.
- Asking for feedback early: "What's one thing I could do better?"

#### 5. Try it yourself

1. Draft a 30-60-90 day plan for your next role (or your current one).
2. Write the question you'll ask your manager about success at 90 days.
3. List what you'd check in a new employer's AI policy.
4. Start a wins log this week.

#### 6. Learn more

- [Coursera: How to write a 30-60-90 day plan](https://www.coursera.org/articles/30-60-90-day-plan): with a template
- [National Careers Service: Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice): questions that also help in your first weeks
- [International Labour Organization: Skills and lifelong learning](https://www.ilo.org/topics-and-sectors/skills-and-lifelong-learning)`,
          lecture_notes: `#### Key points
- 30-60-90 plan: learn (meet 15 people, systems, data and metric definitions), contribute (first dashboard, a quick win), own (weekly report, one improvement).
- Ask your manager what would make the first 90 days go really well, and write it down.
- Read the AI policy before using AI at work: approved tools, data that must never be entered and labelling rules.
- Keep a weekly wins log: what you did, the result and who it helped.
- Build relationships with regular one-to-ones, cross-team contacts and early feedback.

#### Words to know
- **30-60-90 day plan:** what you’ll learn, contribute and own in your first three months.
- **Quick win:** a useful improvement you can deliver early.
- **Wins log:** a short weekly record of your achievements and their results.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_06_02',
          section_id: 'sec_j3_06',
          title: '6.2 Promotion cases and long-term growth',
          type: 'article',
          summary: 'Impact with numbers, working at the next level and career paths.',
          implementation_tip: 'Your wins log is your evidence.',
          content: `### Promotion cases and long-term growth

Twelve months later, Nadia wants to become a **senior analyst**. Her manager says: "Make the case." Her wins log makes it much easier.

#### 1. Show impact with numbers

![Nadia’s impact in her first year: automating the weekly report saved 4 hours a week for 48 weeks, 192 hours; her dashboard showed 38% of contacts were refund questions; automatic refund texts cut monthly contacts by 15% of 20,000, 3,000 fewer a month; at an estimated KSh 120 per contact that is KSh 360,000 a month, about KSh 4,320,000 a year.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/impact.svg)

- **Weekly report automated:** 4 hours × 48 working weeks = **192 hours** a year freed.
- **Refund texts:** her dashboard showed refund questions were the biggest reason for contact. After automatic refund texts, monthly contacts fell by **15%** of 20,000 = **3,000** fewer a month.
- **Value:** at the finance team's estimate of KSh 120 per contact, 3,000 × 120 = **KSh 360,000** a month, about **KSh 4,320,000** a year.

She credits the team: the texts were built by the digital team, and customer service leads helped design them. Honest credit makes her case **more** believable.

#### 2. Show you already work at the next level

A promotion case isn't just "I worked hard". It shows she already does parts of the senior job:

- She **leads** a small project across teams (the refund texts).
- She **coaches** a new analyst.
- She **presents** to senior managers every month.

She asks her manager for the **senior analyst role description** and maps her evidence to each part, noting gaps honestly and how she'll close them.

#### 3. Paths, not ladders

![Nadia’s possible career paths: analyst, then senior analyst, then either CX insights lead managing a team, or principal analyst as a specialist.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/ladder.svg)

After senior analyst, she could become a **CX insights lead** (managing people) or a **principal analyst** (a deep specialist). Both are valid. She notices she enjoys coaching, but decides to try leading a project team before choosing.

#### 4. Keep growing as AI changes work

- **Repeat her role research every 6 months**: collect 20 adverts for the next role up and count the skills, as in Module 1.
- **Learn 2 hours a week**: about 2 × 52 = **104 hours** a year.
- **Learn to work alongside AI**: as AI writes more routine reports, she focuses on asking better questions, checking results and turning numbers into decisions people trust.

#### 5. Try it yourself

1. Turn three wins from your log into impact statements with numbers.
2. Get the role description for the next level and map your evidence to it.
3. Sketch two possible paths after your next role.
4. Put a 6-monthly role research reminder in your calendar.

#### 6. Learn more

- [O*NET OnLine: skills for related roles](https://www.onetonline.org/): compare the skills for the next role up
- [International Labour Organization: Skills and lifelong learning](https://www.ilo.org/topics-and-sectors/skills-and-lifelong-learning)
- [LinkedIn Help: Create a good profile](https://www.linkedin.com/help/linkedin/answer/a554351): keep your profile up to date as you grow`,
          lecture_notes: `#### Key points
- Impact with numbers: 4 hours × 48 weeks = 192 hours a year; 15% of 20,000 = 3,000 fewer contacts a month; × KSh 120 = KSh 360,000 a month, about KSh 4,320,000 a year.
- Credit the team honestly; it makes the case more believable.
- Show you already work at the next level and map evidence to the role description, naming gaps.
- Paths can lead to management (CX insights lead) or specialism (principal analyst).
- Repeat role research every 6 months, learn about 2 hours a week (104 a year) and focus on judgement AI can’t replace.

#### Words to know
- **Promotion case:** evidence that you’re ready for a more senior role.
- **Impact statement:** what you did and the measurable result.
- **Specialist path:** growing in expertise rather than managing people.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_06_03',
          section_id: 'sec_j3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j3_41',
              lesson_id: 'les_j3_06_03',
              question: 'What should Nadia focus on in her first 30 days?',
              options: [
                'Changing every process in the team straight away, so that her manager can see her impact from the start',
                'Asking for a promotion',
                'Rebuilding all the existing dashboards on her own, without asking anyone how or why they were first made',
                'Learning the people, systems, data and how metrics are defined',
              ],
              position: 1,
            },
            {
              id: 'q_j3_42',
              lesson_id: 'les_j3_06_03',
              question: 'Why does Nadia ask her manager what would make her first 90 days go well?',
              options: [
                'To avoid doing any work until she has been told exactly what to do by her manager each morning',
                'So she knows how success will be judged and can aim for it',
                'To negotiate her salary again, because new employees can usually ask for more money in their first week',
                'Because the law requires it',
              ],
              position: 2,
            },
            {
              id: 'q_j3_43',
              lesson_id: 'les_j3_06_03',
              question: 'Before using AI at her new job, what should Nadia check first?',
              options: [
                'The company’s AI policy: approved tools and data that must never be entered',
                'Whether her friends use AI',
                'Which AI tool is the most popular online this month, according to reviews on social media and news sites',
                'Nothing at all, because using AI is always allowed at work as long as it helps people finish tasks more quickly',
              ],
              position: 3,
            },
            {
              id: 'q_j3_44',
              lesson_id: 'les_j3_06_03',
              question: 'What is a wins log used for?',
              options: [
                'Saving AI prompts',
                'Recording achievements and results as evidence for reviews and promotion',
                'Listing the mistakes made by her colleagues each week, so that she can show her manager who is underperforming',
                'Tracking how long her lunch breaks are each day, so that she can prove she never takes more time than she should',
              ],
              position: 4,
            },
            {
              id: 'q_j3_45',
              lesson_id: 'les_j3_06_03',
              question: 'Automating a report saves 4 hours a week for 48 weeks. How many hours a year?',
              options: [
                '200 hours',
                '48 hours',
                '192 hours',
                '52 hours',
              ],
              position: 5,
            },
            {
              id: 'q_j3_46',
              lesson_id: 'les_j3_06_03',
              question: 'Contacts fall by 15% of 20,000 a month. How many fewer contacts is that?',
              options: [
                '3,000',
                '300',
                '1,500',
                '15,000',
              ],
              position: 6,
            },
            {
              id: 'q_j3_47',
              lesson_id: 'les_j3_06_03',
              question: 'Why does Nadia credit the digital team in her promotion case?',
              options: [
                'Because she did nothing',
                'To make the promotion document longer, because longer cases are more likely to be approved by managers',
                'To give the promotion to them instead, since they did most of the work on the refund texts themselves',
                'Honest credit makes her case more believable',
              ],
              position: 7,
            },
            {
              id: 'q_j3_48',
              lesson_id: 'les_j3_06_03',
              question: 'How often does Nadia plan to repeat her role research?',
              options: [
                'Only when she loses her job',
                'Once in her career',
                'Every 6 months',
                'Every day',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j3_07',
      course_id: 'crs_ai_job_seekers_advanced_80',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_j3_07_01',
          section_id: 'sec_j3_07',
          title: '7.1 Capstone: a 12-month career growth plan',
          type: 'article',
          summary: 'Bring the course together in an honest plan with numbers.',
          implementation_tip: 'Targets, not promises.',
          content: `### Capstone: a 12-month career growth plan

Over this course, Nadia built each part of a career plan. In this capstone, you'll bring **your own** plan together in one document. Use Nadia's as an example.

#### 1. The plan, layer by layer

![The layers of a 12-month career growth plan: goal and direction; pipeline and weekly targets; skills plan; portfolio; brand and network; interview preparation; offers and negotiation; first 90 days and growth.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/plan-layers.svg)

| Section | What to include | Nadia's example |
|---|---|---|
| **1. Goal and direction** | Target role and why, from role research | CX operations analyst; SQL in 70% of adverts |
| **2. Pipeline** | Stages, conversion targets, weekly actions | 40 → 10 → 5 → 3 → 2; 5 applications a week |
| **3. Skills plan** | Hours by gap, week by week | 72 hours: Excel 18, SQL 24, dashboards 18, project 12 |
| **4. Portfolio** | 3 projects, safe data, case study | Dashboard, SQL analysis, templates case study |
| **5. Brand and network** | Profile changes, posts, contacts | 12 weekly posts; 25 warm contacts |
| **6. Interviews** | Story bank, case practice, questions | 6 STAR stories; AI mock panels |
| **7. Offers** | Market range, like-for-like comparison, negotiation numbers | KSh 220,000 to 300,000; target 280,000 |
| **8. First 90 days and growth** | 30-60-90 plan, wins log, next role | Senior analyst case after 12 months |

#### 2. A timeline

![Nadia’s 12-month timeline: role research in month 1; learning in months 1 to 3; the portfolio in month 3; applications and networking in months 2 to 5; interviews in months 4 and 5; starting the new job in month 6; the first 90 days in months 6 to 8; and her pay review in month 12.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/timeline.svg)

#### 3. Time and money

- **Time:** about **6 hours a week** while searching, then about **2 hours a week** of learning once she starts the new job.
- **Money:** course fees, a better internet bundle for video interviews and transport to final rounds. She keeps the total small and uses free resources where she can.

#### 4. Make it honest

A good plan admits uncertainty:

- **Targets, not promises.** Conversion rates are goals; she'll adjust them after 4 weeks of real data.
- **Assumptions stated.** Her contractor costs (25%) and the market range are estimates.
- **A plan B.** If no offers come by month 5, she'll ask for feedback from interviewers, review her conversion rates and consider an internal move at her current employer.

#### 5. Your capstone

Write your own 12-month career growth plan with all eight sections, your numbers and a timeline. Then:

1. Ask an AI assistant to **review it as a sceptical career coach**: "What's unrealistic? What's missing? Where are my assumptions weakest?"
2. Share it with one person you trust in your target field and ask for honest feedback.
3. Put your weekly targets in your calendar.

#### 6. Learn more

- [Coursera: How to write a 30-60-90 day plan](https://www.coursera.org/articles/30-60-90-day-plan)
- [O*NET OnLine: occupation information](https://www.onetonline.org/)
- [National Careers Service: Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice)`,
          lecture_notes: `#### Key points
- A 12-month career plan has eight sections: goal, pipeline, skills plan, portfolio, brand and network, interviews, offers, and first 90 days and growth.
- Nadia’s numbers: SQL in 70% of adverts; pipeline 40 → 10 → 5 → 3 → 2; 72 learning hours; 25 warm contacts; target KSh 280,000.
- Time: about 6 hours a week while searching, then about 2 hours a week of learning.
- Be honest: targets not promises, stated assumptions and a plan B.
- Have AI review it as a sceptical coach, and ask a real person for feedback.

#### Words to know
- **Career growth plan:** a written plan for your next role and how you’ll grow in it.
- **Plan B:** what you’ll do if the main plan doesn’t work out.
- **Assumption:** something you treat as true for planning, which may turn out differently.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j3_07_02',
          section_id: 'sec_j3_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the calculations before the test.',
          content: `### Course review and next steps

You've covered a lot. Here's the course in one page, then what to do next.

![Course review: career strategy, with pipelines and role research; proof of skills, with a learning plan and portfolio; being found, with your brand and referrals; harder interviews, with case studies, rights and scams; offers and negotiation, with like-for-like comparison; and growing after you’re hired, with the first 90 days and promotion.](/lesson-images/advanced-ai-for-job-seekers-and-career-growth/review-map.svg)

#### 1. The big ideas

1. **Run your search like a pipeline.** Measure conversion rates and fix the stage where people drop out.
2. **Research before you learn.** Real adverts and real people tell you which skills matter.
3. **Prove, don't just claim.** Portfolio projects and case studies with numbers beat lists of skills.
4. **People open doors.** Warm contacts and referrals get your application read by a person.
5. **Prepare for how you think.** Case studies and panels test structure, assumptions and honesty.
6. **Know your rights and the scams.** Ask how AI is used; never pay to get a job.
7. **Compare like for like and ask.** Polite negotiation with market data is normal.
8. **Keep a wins log.** It turns your work into reviews and promotions.

#### 2. Key numbers to remember

- Screen rate: 3 ÷ 120 = **2.5%**; target 10 ÷ 40 = **25%**.
- Pipeline: **40 → 10 → 5 → 3 → 2**.
- Learning: 12 × 6 = **72 hours**.
- Handle time: 1.5 minutes × 12,000 = 18,000 minutes = **300 hours a month**.
- Referrals: 3 of 3 screened; direct 7 of 37 (about **19%**).
- Offer B: 2,400 × 130 = KSh 312,000, minus 25% = **KSh 234,000**.
- Negotiation: KSh 3,240,000 vs 3,000,000, **KSh 240,000** more in year one.
- Promotion case: 3,000 × KSh 120 = **KSh 360,000** a month.

#### 3. What to do next

- Finish your **career growth plan** and start this week's targets.
- Take the **final test**: 30 questions, 45 minutes, 70% to pass.
- Keep going with [Business Communication and Presentations](/courses/business-communication-and-presentations), [Data Analysis with AI](/courses/data-analysis-with-ai) or [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills).

Good luck. Your next move is closer than it was at the start of this course.`,
          lecture_notes: `#### Key points
- Big ideas: pipelines, research before learning, proof of skills, referrals, interview thinking, rights and scams, like-for-like offers and negotiation, and a wins log.
- Revise the key numbers: 2.5% vs 25%; 40 → 10 → 5 → 3 → 2; 72 hours; 300 hours; 19%; KSh 234,000; KSh 240,000; KSh 360,000.
- The final test has 30 questions, 45 minutes and a 70% pass mark.

#### Words to know
- **Conversion rate:** the share that moves from one stage to the next.
- **Like for like:** comparing offers after costs and benefits are taken into account.
- **Wins log:** a weekly record of achievements and results.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
