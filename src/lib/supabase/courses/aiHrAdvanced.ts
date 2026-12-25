import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced AI for HR and Recruitment: Workforce Strategy, Fair Hiring and People Analytics. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_HR_ADVANCED_COURSE: Course = {
  id: 'crs_ai_hr_advanced_79',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced AI for HR and Recruitment: Workforce Strategy, Fair Hiring and People Analytics',
  slug: 'advanced-ai-for-hr-and-recruitment',
  description: 'For HR managers, recruiters and people leaders ready to use AI across a whole organisation. Work out the cost of hiring and turnover and where AI really pays; plan skills for the future and choose between building and buying them; manage a recruitment funnel at scale; hire on skills with structured assessments; test hiring tools for adverse impact; follow employment and AI laws in several countries; run an AI HR help desk safely; grow internal mobility; analyse pay equity and turnover fairly; lead workforce change with consultation; and govern HR AI with a register and audits. Ends with a costed 12-month HR AI plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Advanced',
  outcome_hook: 'Lead AI across HR with fair hiring, sound people analytics and a costed plan.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'HR Economics & Business Cases',
    'Skills-Based Workforce Planning',
    'Recruitment Funnel Metrics',
    'Structured, Skills-Based Hiring',
    'Adverse Impact Testing',
    'AI HR Service Delivery',
    'Pay Equity & Turnover Analytics',
    'Workforce Change & HR AI Governance',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/advanced-ai-for-hr-and-recruitment.svg',
  is_published: true,
  created_at: '2027-01-17T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_hr_advanced_79',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_h3_00',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_h3_00_00',
          section_id: 'sec_h3_00',
          title: 'Course guide: Advanced AI for HR and Recruitment',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start your HR AI plan file now; each lesson adds a page.',
          content: `### Welcome to Advanced AI for HR and Recruitment

In [AI for HR and Recruitment](/courses/ai-for-hr-and-recruitment) you learned to use AI across the employee lifecycle: writing job adverts, sourcing, screening fairly, interviews, onboarding, learning, HR policies, basic people analytics, bias audits and privacy.

This **advanced** course is for using AI across **a whole organisation's people strategy**: knowing what hiring and turnover really cost, planning the skills you'll need, running recruitment at scale, testing tools for fairness with real numbers, following the law in several countries, analysing pay and turnover responsibly, leading change and governing it all.

![From the beginner course to the advanced course: writing a job advert becomes managing a recruitment funnel at scale; checking a tool for bias becomes adverse impact testing with numbers; answering HR questions becomes running an AI help desk with tiers; basic analytics becomes pay equity and turnover analysis.](/lesson-images/advanced-ai-for-hr-and-recruitment/basic-to-advanced.svg)

#### 1. What you'll be able to do by the end

- Work out what **hiring and turnover cost**, and where AI really pays.
- Build a **skills-based workforce plan** and decide whether to **build or buy** skills.
- Manage a **recruitment funnel** with conversion rates, time to hire and cost per hire.
- Hire on **skills**, with work samples and structured interviews.
- Test hiring tools for **adverse impact** using impact ratios.
- Follow **employment and AI laws** in several countries, including the EU AI Act.
- Run an **AI HR help desk** with tiers, accuracy checks and safe hand-offs.
- Grow **internal mobility** and use AI fairly in learning and performance.
- Analyse **pay equity** and **turnover** responsibly, at group level.
- Lead **workforce change** with consultation and reskilling.
- **Govern HR AI** with a register, vendor checks and a risk register.
- Bring it together in a **costed 12-month HR AI plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. AI for HR and Recruitment, or experience working in HR or recruitment |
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

**What you should know first.** You should know the basics of recruitment, onboarding, performance and HR policies, and have used an AI assistant at work. You should know that AI can be confidently wrong and can repeat unfair patterns. No coding is needed; every calculation is shown step by step.

**A running example.** In the beginner course you met **Priya**, HR manager at **Brightwell Logistics**. Two years later she's **Head of People**:

| | Then | Now |
|---|---|---|
| **Employees** | 300 | **650**, in Pune, Chennai, Dubai and Rotterdam |
| **HR team** | 4 people | **9 people** |
| **Hiring** | About 80 hires a year | About **180 hires a year** |
| **Turnover** | Not measured well | **22%** a year, highest on night shifts in the warehouses |

You'll also meet **Tomasz** again, the recruiter at a software company in Warsaw who hires across the EU. (Priya, Tomasz and their companies are made up. Money is in Indian rupees, ₹, written with international commas: ₹100,000 is ₹1 lakh.)

**Rules in this course.** Brightwell works in India, the United Arab Emirates and the Netherlands, so you'll meet India's data protection law, the UAE's data protection law and EU rules such as the GDPR and the EU AI Act. You'll also see examples from the UK and the United States. Laws change and differ by country, so always check the current rules and take legal advice for real decisions.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Strategy and skills** | HR economics and where AI pays; skills-based workforce planning | About 2 hours |
| **2. Hiring at scale** | The recruitment funnel; skills-based, structured hiring | About 2 hours |
| **3. Fairness and the law** | Adverse impact testing; employment and AI laws | About 2 hours |
| **4. Employee experience** | An AI HR help desk; learning, performance and internal moves | About 2 hours |
| **5. People analytics** | Pay equity; turnover and retention | About 2 hours |
| **6. Change and governance** | Leading workforce change; governing HR AI | About 2 hours |
| **7. Capstone and final test** | A 12-month HR AI plan, then revision | About 3 hours |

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
- Access to an AI assistant your organisation allows. A free plan is enough to follow along; **never paste employees' or candidates' personal data into an unapproved tool**.
- Ideally, numbers from a real organisation: headcount, hires, turnover, time to hire and costs.
- A document for your **HR AI plan file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** every lesson can be followed with a free AI assistant, a free spreadsheet and the free official guidance linked in each lesson.

#### 6. Related ReactJav courses

- [AI for HR and Recruitment](/courses/ai-for-hr-and-recruitment): the beginner course.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): impact assessments and AI rules in depth.
- [Advanced AI for Business](/courses/advanced-ai-for-business): business cases, scorecards and running AI projects.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): HR dashboards.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- This course uses AI across a whole organisation’s people strategy: costs, skills, hiring, fairness, law, help desks, mobility, pay, turnover, change and governance.
- You need the beginner course or HR or recruitment experience; no coding is needed.
- The running example is Priya, Head of People at Brightwell Logistics: 650 employees in India, the UAE and the Netherlands, 180 hires a year and 22% turnover.
- Money is in rupees with international commas (₹100,000 = ₹1 lakh). Laws differ by country; check current rules.

#### Words to know
- **Turnover:** the share of employees who leave in a year.
- **Head of People:** the leader responsible for HR across an organisation.
- **HR AI plan file:** the document you build through the course, ending in the capstone.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_h3_00_01',
          section_id: 'sec_h3_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_pre_1',
              lesson_id: 'les_h3_00_01',
              question: 'What is cost per hire?',
              options: [
                'The new employee’s first month of pay',
                'The fee that a single job board charges for one advert, before any other recruiting costs are added',
                'The cost of the laptop, phone and other equipment that is bought for each new starter on day one',
                'The total cost of recruiting divided by the number of people hired',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_h3_pre_2',
              lesson_id: 'les_h3_00_01',
              question: 'What does "build or buy" mean in workforce planning?',
              options: [
                'Choosing between writing your own HR software in-house or buying a ready-made system from a vendor',
                'Choosing between training current staff in a skill or hiring people who already have it',
                'Choosing between building an office or renting one',
                'Choosing between paying for new equipment with cash or with a bank loan spread over several years',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_h3_pre_3',
              lesson_id: 'les_h3_00_01',
              question: 'What is a recruitment funnel?',
              options: [
                'A chart that shows the salary range for every role in the company, from entry level up to senior managers',
                'The stages candidates pass through, from applying to accepting an offer, with numbers at each stage',
                'A list of job boards',
                'The yearly training plan that new recruiters follow during their first months in the HR team, step by step',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_h3_pre_4',
              lesson_id: 'les_h3_00_01',
              question: 'What is an impact ratio in hiring?',
              options: [
                'One group’s selection rate divided by the highest group’s selection rate',
                'The total cost of hiring someone compared with the yearly salary that the new employee is going to be paid',
                'The number of interviews per hire',
                'The share of all job offers that candidates accept, compared with the number of offers that the company sends out',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_h3_pre_5',
              lesson_id: 'les_h3_00_01',
              question: 'Under the EU AI Act, how is AI used to screen job applications treated?',
              options: [
                'As high-risk, with strict requirements',
                'As minimal risk, with no special rules beyond normal data protection law',
                'As banned in every case',
                'As allowed only for senior roles where a manager signs off first',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_h3_pre_6',
              lesson_id: 'les_h3_00_01',
              question: 'What should an AI HR help desk do with a complex payroll question?',
              options: [
                'Ask the employee to search online for an answer that matches the payroll rules in their country',
                'Ignore the question and wait for the employee to ask it again in a simpler way later',
                'Hand it to a person in the payroll or HR team',
                'Guess the answer',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_h3_pre_7',
              lesson_id: 'les_h3_00_01',
              question: 'What is the gender pay gap?',
              options: [
                'The difference between an employee’s base salary and the bonus they receive at the end of each financial year at work',
                'The pay difference between two named employees',
                'The difference between men’s and women’s average or median pay across an organisation',
                'The gap in days between the pay day for monthly staff and the pay day for weekly staff in the same organisation',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_h3_pre_8',
              lesson_id: 'les_h3_00_01',
              question: 'Why should HR be careful about scoring individual employees as likely to leave?',
              options: [
                'It is always perfectly accurate',
                'Employees always ask for it, so HR has to share every person’s score with them as soon as it has been worked out',
                'It takes far too long to calculate for a company with hundreds of employees spread across many different sites',
                'It can be unfair, intrusive and lead to decisions people never get to challenge',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_01',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 1: Strategy and skills',
      position: 2,
      lessons: [
        {
          id: 'les_h3_01_01',
          section_id: 'sec_h3_01',
          title: '1.1 HR economics and where AI pays',
          type: 'article',
          summary: 'Cost per hire, turnover cost and choosing HR AI projects.',
          implementation_tip: 'Ask which number moves and who could be treated unfairly.',
          content: `### HR economics and where AI pays

Priya's team is busy: 180 hires a year, hundreds of questions a month, reviews, policies and payroll queries. But before buying any AI tool, she needs to know **where the money and time go** and which problems are worth solving first.

#### 1. What hiring costs

Brightwell hires about **180** people a year. Adding up advertising, agency fees, recruiters' time, interviewers' time and checks, Priya works out:

- Total recruiting cost: about **₹10,800,000** a year.
- **Cost per hire** = ₹10,800,000 ÷ 180 = **₹60,000**.
- **Time to hire** (from approving a role to an offer accepted): **42 days** on average.

Every day a warehouse or driver role stays empty means overtime, agency staff or late deliveries.

#### 2. What turnover costs

Turnover is **22%**: about 650 × 0.22 = **143** people leave each year. Of the 180 hires, **143** just replace leavers; only **37** are for growth.

![Brightwell’s yearly turnover cost: 143 leavers out of 650 employees, 22%; average salary ₹600,000; estimated replacement cost 25% of salary, ₹150,000 each, covering recruiting, training and lost output; total about ₹21,450,000 a year.](/lesson-images/advanced-ai-for-hr-and-recruitment/turnover-cost.svg)

- Average salary: **₹600,000** a year.
- Priya estimates each replacement costs about **25%** of salary (recruiting, training, lost output and mistakes while new people learn): **₹150,000**.
- Turnover costs about 143 × ₹150,000 = **₹21,450,000** a year.

The 25% is an **estimate**, so Priya says so and shows how she worked it out. Even so, it shows that **keeping people** is worth about twice what Brightwell spends on recruiting.

**A small change is worth a lot.** If turnover fell from 22% to **19%**, about 650 × 0.19 ≈ **124** people would leave: **19 fewer**, saving about 19 × ₹150,000 = **₹2,850,000** a year.

#### 3. Where AI can pay in HR

![Where AI can pay in HR: faster hiring, through scheduling and screening support; better hires, through skills-based assessments; lower turnover, through better onboarding and insight into why people leave; staff time, through an HR help desk; internal moves, through matching skills to roles; fairer decisions, through bias testing and pay analysis.](/lesson-images/advanced-ai-for-hr-and-recruitment/levers.svg)

For each idea, Priya asks: **which number moves, by how much, and what's it worth?** And a second question that matters just as much in HR: **who could be treated unfairly, and how would we know?**

#### 4. An HR AI roadmap

1. **Foundations**: clean HR data (job titles, skills, reasons for leaving), approved tools and clear rules.
2. **Quick wins with low risk**: interview scheduling, an HR help desk for policy questions, drafting job adverts.
3. **Higher-risk uses, carefully**: anything that affects who gets hired, promoted or paid, with fairness tests, human decisions and legal checks.

#### 5. Try it yourself

1. Work out your organisation's cost per hire and time to hire.
2. Work out turnover, leavers a year and an estimated turnover cost, stating your assumptions.
3. Work out what a 3-point fall in turnover would be worth.
4. List five HR AI ideas with the number each would move and who could be treated unfairly.

#### 6. Learn more

- [CIPD: Recruitment factsheet](https://www.cipd.org/en/knowledge/factsheets/recruitment-factsheet/): recruitment methods and measures
- [CIPD: Workforce planning factsheet](https://www.cipd.org/en/knowledge/factsheets/workforce-planning-factsheet/)
- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide): checks before and after buying AI recruitment tools`,
          lecture_notes: `#### Key points
- Cost per hire = ₹10,800,000 ÷ 180 hires = ₹60,000; time to hire 42 days.
- Turnover 22%: 143 leavers; at an estimated ₹150,000 each (25% of ₹600,000), about ₹21,450,000 a year.
- 143 of 180 hires replace leavers; only 37 are for growth.
- Cutting turnover to 19% means about 19 fewer leavers, saving about ₹2,850,000 a year.
- For every HR AI idea ask which number moves and who could be treated unfairly; do foundations and low-risk uses before decisions about people.

#### Words to know
- **Cost per hire:** total recruiting cost ÷ number of hires.
- **Time to hire:** days from approving a role to an offer being accepted.
- **Replacement cost:** the estimated cost of replacing someone who leaves.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_h3_01_02',
          section_id: 'sec_h3_01',
          title: '1.2 Skills-based workforce planning',
          type: 'article',
          summary: 'Skills inventories, gaps, build or buy and fair reskilling.',
          implementation_tip: 'Build skills first where you can.',
          content: `### Skills-based workforce planning

Brightwell is bringing in route-planning software and warehouse robots. In 18 months, many jobs will need new skills. Priya's job is to make sure the right people with the right skills are ready, and that current staff get the chance to grow.

#### 1. From job titles to skills

Job titles hide what people can do. Priya builds a **skills inventory**: for each role, the skills it needs, and for each employee, the skills they have (from their own profiles, managers' input and training records). AI helps by:

- Suggesting skills from job descriptions and training records, for people to **confirm**.
- Grouping similar skills with different names ("route planning", "dispatch scheduling").
- Matching people to roles they could grow into.

People must **see and correct** their own skills profile. A skills inventory built behind employees' backs isn't accurate, and isn't fair.

#### 2. Supply and demand

![Data-literate dispatchers at Brightwell: 12 now, 40 needed in 18 months, a gap of 28.](/lesson-images/advanced-ai-for-hr-and-recruitment/skills-gap.svg)

For the new route-planning software, Brightwell needs **40** data-literate dispatchers in 18 months. It has **12**. The gap is **28**.

#### 3. Build or buy?

![Build or buy for 28 dispatcher roles: reskill 20 current employees at ₹45,000 each, ₹900,000; and hire 8 people with the skills: 8 × ₹60,000 cost per hire is ₹480,000, plus a salary premium of ₹120,000 each a year, ₹960,000, so ₹1,440,000 in the first year.](/lesson-images/advanced-ai-for-hr-and-recruitment/build-buy.svg)

- **Build**: reskill **20** current employees at about ₹45,000 each for training and time: **₹900,000**.
- **Buy**: hire **8** people who already have the skills: 8 × ₹60,000 cost per hire = ₹480,000, plus a salary premium of ₹120,000 each a year = ₹960,000. First year: **₹1,440,000**.

Reskilling 20 people costs less than hiring 8, and keeps experienced people who know Brightwell's customers and routes. Priya **builds** for 20 and **buys** for 8, where the skills are hardest to learn quickly.

#### 4. Who gets reskilled?

Selecting people for reskilling is itself a decision about careers, so it must be fair:

- Offer it **openly** to everyone in affected roles, not just people managers favour.
- Use clear criteria, such as interest and a short aptitude task, not an AI "potential" score.
- Check that people of different ages, genders and backgrounds are being offered and accepted at similar rates.

#### 5. Scenarios, not one forecast

AI can help model **scenarios**: what if robots arrive six months early, or turnover rises? Priya plans for a likely case and two others, and updates the plan every quarter.

#### 6. Try it yourself

1. Pick one role and list the skills it will need in two years.
2. Estimate supply and demand for one skill and work out the gap.
3. Compare the first-year cost of building and buying.
4. Write the criteria for choosing who's offered reskilling.

#### 7. Learn more

- [CIPD: Workforce planning factsheet](https://www.cipd.org/en/knowledge/factsheets/workforce-planning-factsheet/)
- [CIPD: Talent management factsheet](https://www.cipd.org/en/knowledge/factsheets/talent-factsheet/)
- [International Labour Organization (ILO)](https://www.ilo.org/): research on skills and the future of work`,
          lecture_notes: `#### Key points
- A skills inventory lists skills by role and by person; AI suggests, people confirm, and employees can see and correct their profile.
- Gap: 40 data-literate dispatchers needed, 12 now, gap 28.
- Build: reskill 20 × ₹45,000 = ₹900,000. Buy: 8 × ₹60,000 + 8 × ₹120,000 premium = ₹1,440,000 in year one.
- Priya builds for 20 and buys for 8; reskilling keeps experienced people.
- Choose people for reskilling openly with clear criteria, not AI “potential” scores, and check rates by group; plan scenarios and update quarterly.

#### Words to know
- **Skills inventory:** a record of the skills roles need and people have.
- **Build or buy:** reskilling current staff or hiring people who already have the skills.
- **Scenario:** a possible future you plan for, such as faster or slower change.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_01_03',
          section_id: 'sec_h3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_01',
              lesson_id: 'les_h3_01_03',
              question: 'Recruiting costs ₹10,800,000 a year for 180 hires. What is the cost per hire?',
              options: [
                '₹6,000',
                '₹54,000',
                '₹60,000',
                '₹75,000',
              ],
              position: 1,
            },
            {
              id: 'q_h3_02',
              lesson_id: 'les_h3_01_03',
              question: '650 employees and 22% turnover. About how many people leave each year?',
              options: [
                '143',
                '37',
                '122',
                '180',
              ],
              position: 2,
            },
            {
              id: 'q_h3_03',
              lesson_id: 'les_h3_01_03',
              question: 'Each replacement costs about ₹150,000. What do 19 fewer leavers save a year?',
              options: [
                '₹285,000',
                '₹15,000,000',
                '₹2,850,000',
                '₹1,900,000',
              ],
              position: 3,
            },
            {
              id: 'q_h3_04',
              lesson_id: 'les_h3_01_03',
              question: 'Why does Priya say how she worked out the 25% replacement cost?',
              options: [
                'Because it’s a legal requirement in every country',
                'Because it’s an estimate, and others should see the assumption',
                'Because it makes the final number larger, which helps her win a bigger budget from leaders',
                'Because it’s exactly right for every role, so nobody needs to question it or check it later',
              ],
              position: 4,
            },
            {
              id: 'q_h3_05',
              lesson_id: 'les_h3_01_03',
              question: 'Which HR AI use should come later and with extra checks?',
              options: [
                'Drafting a job advert that a recruiter reviews and edits before anything is posted',
                'Interview scheduling',
                'Answering employees’ questions about policies, using only the staff handbook as its source',
                'A tool that ranks candidates for who gets hired',
              ],
              position: 5,
            },
            {
              id: 'q_h3_06',
              lesson_id: 'les_h3_01_03',
              question: 'Brightwell needs 40 data-literate dispatchers and has 12. What is the gap?',
              options: [
                '12',
                '40',
                '52',
                '28',
              ],
              position: 6,
            },
            {
              id: 'q_h3_07',
              lesson_id: 'les_h3_01_03',
              question: 'Reskilling 20 people at ₹45,000 each costs how much?',
              options: [
                '₹900,000',
                '₹1,440,000',
                '₹450,000',
                '₹90,000',
              ],
              position: 7,
            },
            {
              id: 'q_h3_08',
              lesson_id: 'les_h3_01_03',
              question: 'How should Brightwell choose who is offered reskilling?',
              options: [
                'Let managers pick their favourite people',
                'Offer it openly to people in affected roles, using clear criteria, and check rates by group',
                'Use an AI “potential” score that employees can’t see, so that the choice stays quick and simple for everyone involved',
                'Choose only the youngest employees, because they have the most years of work ahead of them in the company to use new skills',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_02',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 2: Hiring at scale',
      position: 3,
      lessons: [
        {
          id: 'les_h3_02_01',
          section_id: 'sec_h3_02',
          title: '2.1 The recruitment funnel at scale',
          type: 'article',
          summary: 'Conversion rates, recruiter time, safe AI uses and measures.',
          implementation_tip: 'Speed sits next to quality and fairness.',
          content: `### The recruitment funnel at scale

At 180 hires a year, small improvements at each stage of recruitment add up to weeks saved and better hires. Priya maps the **recruitment funnel** to see where candidates drop out and where AI can help.

#### 1. The funnel in numbers

![Brightwell’s yearly recruitment funnel: 9,000 applications; 1,800 pass screening, 20%; 540 interviewed, 30% of those screened; 216 offers, 40% of those interviewed; 180 accepted, 83% of offers.](/lesson-images/advanced-ai-for-hr-and-recruitment/funnel.svg)

- **9,000** applications.
- **1,800** pass screening: 20%.
- **540** are interviewed: 30% of those screened.
- **216** get offers: 40% of those interviewed.
- **180** accept: about **83%** of offers.

That's about **50 applications per hire**. Each stage has a **conversion rate**, and a change at any stage changes everything after it.

#### 2. Where the time goes

- **Screening**: recruiters spend about 3 minutes reading each application: 9,000 × 3 = 27,000 minutes = **450 hours** a year.
- **Scheduling**: arranging 540 interviews takes about 20 minutes each by email: **180 hours**.
- **Waiting**: candidates wait an average of 9 days between stages; good candidates take other offers.

#### 3. Where AI helps, safely

- **Scheduling assistant**: candidates pick interview times from managers' calendars. Scheduling time falls from 180 hours to about **30**, saving **150 hours**, and waiting falls.
- **Application summaries**: AI pulls out the key facts from each application against the job's **must-have skills**, so the recruiter reads in half the time: 450 → 225 hours, saving **225 hours**. The **recruiter still decides** who moves on, and nobody is rejected by AI alone.
- **Candidate updates**: automatic, honest messages at each stage, so nobody is left waiting.
- **Job adverts**: AI drafts inclusive adverts that list only the skills truly needed.

Together that's about **375 recruiter hours** a year, and time to hire falls from **42** to about **30 days**.

#### 4. Measures that matter

| Measure | Why it matters |
|---|---|
| Time to hire | Empty roles cost money; good candidates go elsewhere |
| Cost per hire | Shows whether spending is efficient |
| Offer acceptance rate | Low rates suggest pay or process problems |
| Quality of hire | Did the people hired do well and stay? |
| Candidate experience | Surveys of both hired and rejected candidates |
| Fairness | Pass rates by group at each stage (Module 3) |

**Quality of hire** is the hardest and most important. Priya tracks **90-day retention** and managers' ratings at six months.

#### 5. Watch for false speed

A tool that rejects 80% of applications in seconds looks efficient. But if it's rejecting good people unfairly, it's fast at the wrong thing. Speed measures always sit next to **quality** and **fairness** measures.

#### 6. Try it yourself

1. Draw your funnel with numbers and conversion rates at each stage.
2. Work out recruiter hours spent on screening and scheduling.
3. Choose one AI use that saves time without letting AI reject anyone alone.
4. Pick four measures for your recruitment dashboard, including quality and fairness.

#### 7. Learn more

- [CIPD: Recruitment factsheet](https://www.cipd.org/en/knowledge/factsheets/recruitment-factsheet/)
- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide)
- [CIPD: Selection methods factsheet](https://www.cipd.org/en/knowledge/factsheets/selection-factsheet/)`,
          lecture_notes: `#### Key points
- Funnel: 9,000 applications → 1,800 screened in (20%) → 540 interviewed (30%) → 216 offers (40%) → 180 accepted (83%); about 50 applications per hire.
- Screening takes 9,000 × 3 minutes = 450 hours; scheduling 540 × 20 minutes = 180 hours.
- AI summaries save about 225 hours and scheduling about 150 hours: 375 hours a year; time to hire 42 → about 30 days.
- Recruiters decide who moves on; nobody is rejected by AI alone.
- Measure time, cost, acceptance, quality of hire (90-day retention), candidate experience and fairness together.

#### Words to know
- **Recruitment funnel:** the stages from application to accepted offer, with numbers at each.
- **Conversion rate:** the share of people who move from one stage to the next.
- **Quality of hire:** how well new hires perform and whether they stay.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_02_02',
          section_id: 'sec_h3_02',
          title: '2.2 Skills-based, structured hiring',
          type: 'article',
          summary: 'Skills not proxies, work samples, structured interviews and limits on AI.',
          implementation_tip: 'Same questions, same guide, separate scoring.',
          content: `### Skills-based, structured hiring

Brightwell used to ask for a university degree for warehouse supervisor roles, and interviewers asked whatever they liked. Some great supervisors were never considered, and decisions were hard to explain. Priya moves to **skills-based, structured hiring**, which tends to be fairer and better at predicting who will do well.

#### 1. Hire for skills, not proxies

A degree, a famous former employer or years of experience are **proxies**: rough signs that someone might have a skill. Priya asks: **what does someone need to be able to do in this job?** For warehouse supervisors:

- Plan a shift's work and staffing.
- Spot and fix safety problems.
- Coach and support a team.
- Use the warehouse system and read its reports.

The degree requirement goes. Applications from experienced warehouse staff without degrees rise sharply.

#### 2. Assess skills directly

![Ways to assess skills directly: a work sample, such as planning a shift from real data; a structured interview with the same questions and scoring guide for everyone; a situational judgement task about realistic dilemmas; and reference checks focused on the same skills.](/lesson-images/advanced-ai-for-hr-and-recruitment/methods.svg)

- **Work sample**: plan a shift from a real (anonymised) staffing list and order volume.
- **Structured interview**: every candidate is asked the **same questions**, scored against the **same guide**, by at least two interviewers who score separately before discussing.
- **Situational task**: "A forklift driver says the brakes feel soft, but the lorry must leave in 20 minutes. What do you do?"

#### 3. Where AI helps

- Drafting **interview questions** and **scoring guides** from the skills list, for HR and managers to check.
- Creating **realistic work samples** from anonymised data.
- **Summarising** interviewers' notes against the scoring guide, after each interviewer has scored on their own.

Where it doesn't belong:

- Scoring candidates from **video**, facial expressions or tone of voice. In the EU, AI that infers emotions in the workplace is banned (except for medical or safety reasons), and such tools have little evidence behind them anywhere.
- Making the **final decision**.

#### 4. Did it work?

![Results after moving to skills-based structured hiring for supervisors: 90-day retention rose from 78% to 88%, and managers’ average rating of new hires at six months rose from 3.4 to 4.1 out of 5.](/lesson-images/advanced-ai-for-hr-and-recruitment/quality.svg)

- **90-day retention** of new supervisors rises from **78%** to **88%**.
- Managers' average rating of new hires at six months rises from **3.4** to **4.1** out of 5.
- The share of supervisors hired from inside the company rises too.

Priya is careful: other things changed at the same time, such as better onboarding. But the direction is clear, and the process is easier to **explain** to candidates who aren't chosen.

#### 5. Accessibility and adjustments

Every candidate is asked whether they need **adjustments**, such as extra time, a different format or a quiet room. AI-based tests must work with screen readers and keyboards, and there must always be a **non-AI alternative** for anyone who needs one.

#### 6. Try it yourself

1. Rewrite one job's requirements as four or five skills, removing proxies.
2. Design a short work sample for that job.
3. Write three structured interview questions with a 1-to-4 scoring guide.
4. List what AI may and may not do in your hiring process.

#### 7. Learn more

- [CIPD: Selection methods factsheet](https://www.cipd.org/en/knowledge/factsheets/selection-factsheet/): evidence on interviews, work samples and tests
- [EU AI Act: Article 5, prohibited practices](https://artificialintelligenceact.eu/article/5/): including emotion recognition in the workplace
- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide)`,
          lecture_notes: `#### Key points
- Hire for skills, not proxies such as degrees or famous employers; Brightwell dropped the degree requirement for supervisors.
- Assess directly: work samples, structured interviews (same questions, same guide, separate scoring), situational tasks and focused references.
- AI drafts questions, guides and work samples and summarises notes after independent scoring; it doesn’t score faces or voices or make final decisions.
- In the EU, AI that infers emotions in the workplace is banned except for medical or safety reasons.
- Results: 90-day retention 78% → 88%; manager ratings 3.4 → 4.1 out of 5. Always offer adjustments and a non-AI alternative.

#### Words to know
- **Proxy:** a rough sign of a skill, such as a degree, rather than the skill itself.
- **Structured interview:** the same questions and scoring guide for every candidate.
- **Work sample:** a realistic task from the job, used to assess skills.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_02_03',
          section_id: 'sec_h3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_09',
              lesson_id: 'les_h3_02_03',
              question: '9,000 applications lead to 180 hires. About how many applications are there per hire?',
              options: [
                '20',
                '90',
                '50',
                '180',
              ],
              position: 1,
            },
            {
              id: 'q_h3_10',
              lesson_id: 'les_h3_02_03',
              question: '540 people are interviewed and 216 get offers. What is the conversion rate?',
              options: [
                '54%',
                '40%',
                '30%',
                '83%',
              ],
              position: 2,
            },
            {
              id: 'q_h3_11',
              lesson_id: 'les_h3_02_03',
              question: 'Recruiters spend 3 minutes on each of 9,000 applications. How many hours is that?',
              options: [
                '450 hours',
                '27 hours',
                '270 hours',
                '900 hours',
              ],
              position: 3,
            },
            {
              id: 'q_h3_12',
              lesson_id: 'les_h3_02_03',
              question: 'What does Priya’s AI application summary tool do?',
              options: [
                'Sends job offers straight to the top candidates on its list, so recruiters never have to read applications or interview anyone',
                'Ranks every candidate from best to worst using the photos attached to their CVs and their online profiles, then shares the list',
                'Rejects 80% of applications automatically',
                'Pulls out key facts against must-have skills so recruiters read faster; recruiters still decide',
              ],
              position: 4,
            },
            {
              id: 'q_h3_13',
              lesson_id: 'les_h3_02_03',
              question: 'Why is "quality of hire" tracked next to time to hire?',
              options: [
                'Because candidates ask for it',
                'Because it replaces all fairness measures, so HR no longer needs to compare results for different groups of people',
                'Because fast hiring is worthless if the wrong people are hired',
                'Because it’s easier to measure than time to hire, so it gives leaders quicker numbers to look at in reports',
              ],
              position: 5,
            },
            {
              id: 'q_h3_14',
              lesson_id: 'les_h3_02_03',
              question: 'Which is a skill rather than a proxy?',
              options: [
                'Having a university degree',
                'Having ten years’ experience in the same kind of job at other employers',
                'Having worked for several years at a famous company that many people recognise',
                'Planning a shift’s work and staffing',
              ],
              position: 6,
            },
            {
              id: 'q_h3_15',
              lesson_id: 'les_h3_02_03',
              question: 'What makes an interview "structured"?',
              options: [
                'Every candidate gets the same questions, scored against the same guide, by interviewers who score separately',
                'Each interviewer asks whatever questions they like and decides what a good answer looks like as the conversation goes along',
                'An AI tool watches the video call and scores each candidate’s facial expressions, tone of voice and eye contact for the panel',
                'The interview always lasts exactly one hour',
              ],
              position: 7,
            },
            {
              id: 'q_h3_16',
              lesson_id: 'les_h3_02_03',
              question: 'A vendor offers AI that scores candidates’ emotions from video. What applies in the EU?',
              options: [
                'It is allowed after the vendor completes a yearly bias audit and publishes a short summary of the results online',
                'Emotion recognition in the workplace is banned, except for medical or safety reasons',
                'It is encouraged for senior roles',
                'It is allowed in any workplace as long as candidates are told about it in the job advert before they apply',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_03',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 3: Fairness and the law',
      position: 4,
      lessons: [
        {
          id: 'les_h3_03_01',
          section_id: 'sec_h3_03',
          title: '3.1 Adverse impact testing',
          type: 'article',
          summary: 'Selection rates, impact ratios, proxies and routine testing.',
          implementation_tip: 'Test every stage, not just the AI step.',
          content: `### Adverse impact testing

Brightwell's AI screening tool helps recruiters sort applications for warehouse roles. It seems to work well. But Priya knows a tool can be **fast and wrong for one group**. So her team tests it the way regulators do: by comparing **selection rates** between groups.

#### 1. Selection rates and impact ratios

For each group, the **selection rate** is the share of applicants who pass a stage. The **impact ratio** compares each group's rate with the group that has the **highest** rate.

![Adverse impact test of the screening tool: men 300 of 1,200 passed, 25%; women 105 of 600 passed, 17.5%. The impact ratio is 17.5 divided by 25, which is 0.70, below the four-fifths guide of 0.80, so the result is flagged for investigation.](/lesson-images/advanced-ai-for-hr-and-recruitment/impact.svg)

- **Men**: 300 of 1,200 passed = **25%**.
- **Women**: 105 of 600 passed = **17.5%**.
- Impact ratio for women = 17.5% ÷ 25% = **0.70**.

#### 2. The four-fifths guide

In the United States, federal guidelines treat an impact ratio **below 0.80** (four-fifths) as a sign of possible **adverse impact** that needs looking into. It's a rule of thumb, not proof of discrimination, and other countries use different tests. But it's a widely used, simple first check. At **0.70**, Brightwell's tool is flagged.

**Small numbers need care.** With only a few applicants in a group, rates jump around by chance. Priya's team looks at the **numbers behind** each rate and, for small groups, combines several months of data before drawing conclusions.

#### 3. Finding the cause

The team digs into which applications the tool scored lower. They find it gives extra weight to **"continuous employment"**: applicants with gaps in their work history score lower. Many more women than men in the applicant pool had career breaks for caring, so the tool was **indirectly** disadvantaging women, even though it never looked at gender.

This is how bias usually works: not through an obvious rule, but through **proxies** that line up with a protected characteristic.

#### 4. Fix, then test again

![Women’s screening selection rate before and after removing the employment-gap factor: 17.5% before, an impact ratio of 0.70; 24% after, with men at 25%, an impact ratio of 0.96.](/lesson-images/advanced-ai-for-hr-and-recruitment/impact-after.svg)

The vendor removes the employment-gap factor and the team re-tests on new applications:

- Women: **144 of 600** = **24%**. Men stay at 25%.
- New impact ratio = 24 ÷ 25 = **0.96**, well above 0.80.

They also check **age groups**, **nationality** and **disability** where they have data, and the **combined** effect (such as older women), because a tool can be fair for each group separately but unfair for a combination.

#### 5. Make it routine

- Test **before** go-live, then **every quarter**, and whenever the tool or the job changes.
- Test **every stage**: screening, assessments, interviews and offers, not just the AI step.
- Keep records of every test, what was found and what was done.
- In **New York City**, employers using automated tools to screen candidates must have an independent **bias audit** each year, publish a summary of the results and tell candidates. Other places are bringing in similar rules.

#### 6. Try it yourself

1. Using made-up numbers, work out selection rates and impact ratios for two groups.
2. Decide whether the result is below 0.80 and how many people are behind each rate.
3. List three features of a hiring tool that could act as proxies for a protected characteristic.
4. Write your testing schedule: when, which stages and who reviews the results.

#### 7. Learn more

- [US federal Uniform Guidelines: information on impact (four-fifths rule)](https://www.law.cornell.edu/cfr/text/29/1607.4)
- [EEOC: Questions and answers on the Uniform Guidelines](https://www.eeoc.gov/laws/guidance/questions-and-answers-clarify-and-provide-common-interpretation-uniform-guidelines)
- [New York City: Automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page): bias audit and notice rules`,
          lecture_notes: `#### Key points
- Selection rate = passed ÷ applied; impact ratio = a group’s rate ÷ the highest group’s rate.
- Men 300 of 1,200 = 25%; women 105 of 600 = 17.5%; impact ratio 0.70, below the four-fifths (0.80) guide used in US federal guidelines.
- The four-fifths guide is a rule of thumb, not proof; check the numbers behind each rate and combine months for small groups.
- The cause was a proxy: penalising employment gaps disadvantaged women with caring breaks.
- After the fix, women 144 of 600 = 24%; ratio 0.96. Test every stage, before go-live and quarterly, including combined groups; New York City requires yearly independent bias audits of automated hiring tools.

#### Words to know
- **Selection rate:** the share of a group who pass a stage.
- **Impact ratio:** one group’s selection rate divided by the highest group’s rate.
- **Adverse impact:** a substantially lower selection rate for one group, which needs investigating.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_03_02',
          section_id: 'sec_h3_03',
          title: '3.2 Employment and AI laws across countries',
          type: 'article',
          summary: 'Data protection, the EU AI Act, workers’ voice and equality law.',
          implementation_tip: 'Know what to ask and when to get legal advice.',
          content: `### Employment and AI laws across countries

Brightwell employs people in India, the UAE and the Netherlands, and Tomasz hires across the EU. Each country has its own employment and data protection laws, and AI-specific rules are arriving fast. Priya doesn't need to be a lawyer, but she needs to know **what to ask** and **when to get legal advice**.

#### 1. A map of the rules

![Rules that apply to Brightwell’s HR AI: data protection, such as India’s Digital Personal Data Protection Act, the UAE data protection law and the GDPR in the Netherlands; AI rules, such as the EU AI Act; employment and equality law in each country; and workers’ voice, such as the Dutch works council.](/lesson-images/advanced-ai-for-hr-and-recruitment/rules-map.svg)

#### 2. Data protection

- **India**: the **Digital Personal Data Protection Act, 2023** sets rules for using people's personal data, including notice and consent, with its detailed rules being phased in.
- **UAE**: a federal data protection law applies, with separate rules in some free zones.
- **Netherlands (EU)**: the **GDPR** applies. **Article 22** gives people the right not to be subject to decisions based **solely** on automated processing that significantly affect them, with limited exceptions and safeguards such as the right to human review.

Everywhere: use only the data you need, tell candidates and employees clearly how AI is used, keep data secure and delete it when it's no longer needed.

#### 3. The EU AI Act and employment

The EU AI Act treats many HR uses of AI as **high-risk**, including AI used to:

- Place targeted job adverts, filter applications and **evaluate candidates**.
- Make decisions about **promotion**, **ending employment** or **allocating tasks** based on behaviour or personal traits.
- **Monitor and evaluate** employees' performance and behaviour.

Employers using high-risk AI must, among other things, use it according to the provider's instructions, assign **trained people** to oversee it, keep logs, and **inform workers' representatives and affected workers** before using it at work. The Act also **bans** AI that infers emotions in the workplace, except for medical or safety reasons. The high-risk rules are being phased in, so check the current dates.

#### 4. Workers' voice

In the Netherlands, a company's **works council** has the right to agree to (or reject) systems used to monitor staff attendance, behaviour or performance. Even where the law doesn't require it, **consulting employees** before introducing HR AI builds trust and catches problems early.

#### 5. Equality law

Every country Brightwell works in has rules against discrimination in hiring and work. Using an AI tool doesn't move responsibility to the vendor: **the employer is responsible** for discriminatory outcomes. That's why adverse impact testing (Lesson 3.1) matters.

#### 6. A legal checklist before any HR AI tool

1. Which **countries** and **laws** apply?
2. Is it **high-risk** under the EU AI Act, or similar rules elsewhere?
3. Does it make or strongly shape **decisions about people**? Is there real human review?
4. What **personal data** does it use, where is it stored and for how long?
5. Have **workers' representatives** been informed or consulted?
6. Has it been **tested for adverse impact**?
7. Have we taken **legal advice** for anything uncertain?

#### 7. Try it yourself

1. List the countries you hire or employ in and the main data protection law in each.
2. Classify three HR AI uses as high-risk or not under the EU AI Act.
3. Draft a notice telling candidates how AI is used in your hiring.
4. Plan how you'd inform or consult employees before introducing an HR AI tool.

#### 8. Learn more

- [EU AI Act: Annex III, high-risk AI systems (see point 4, employment)](https://artificialintelligenceact.eu/annex/3/)
- [EU AI Act: Article 26, obligations of deployers](https://artificialintelligenceact.eu/article/26/)
- [GDPR Article 22: Automated decision-making](https://gdpr-info.eu/art-22-gdpr/)
- [India: Data protection framework (MeitY)](https://www.meity.gov.in/data-protection-framework)
- [UAE: Data protection laws](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws)
- [Netherlands: Works councils](https://business.gov.nl/regulation/works-council/)`,
          lecture_notes: `#### Key points
- India’s DPDP Act 2023 (rules being phased in), the UAE’s federal data protection law and the EU GDPR all apply at Brightwell.
- GDPR Article 22: a right not to be subject to solely automated decisions with significant effects, with limited exceptions and safeguards such as human review.
- EU AI Act high-risk HR uses: targeted job ads, filtering and evaluating candidates, promotion, termination, task allocation and monitoring performance.
- Employers using high-risk AI must follow instructions, assign trained human oversight, keep logs and inform workers’ representatives and affected workers; emotion recognition at work is banned.
- Dutch works councils can agree to or reject staff monitoring systems; employers stay responsible for discrimination by tools they use.

#### Words to know
- **High-risk AI:** AI uses the EU AI Act subjects to strict requirements.
- **Works council:** an elected body of employees with rights to be informed, consulted or to agree on some decisions.
- **Solely automated decision:** a decision made by a system without meaningful human involvement.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_03_03',
          section_id: 'sec_h3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_17',
              lesson_id: 'les_h3_03_03',
              question: 'Men: 300 of 1,200 pass screening. What is their selection rate?',
              options: [
                '25%',
                '12%',
                '40%',
                '30%',
              ],
              position: 1,
            },
            {
              id: 'q_h3_18',
              lesson_id: 'les_h3_03_03',
              question: 'Women’s selection rate is 17.5% and men’s is 25%. What is the impact ratio for women?',
              options: [
                '0.80',
                '1.43',
                '0.75',
                '0.70',
              ],
              position: 2,
            },
            {
              id: 'q_h3_19',
              lesson_id: 'les_h3_03_03',
              question: 'What does an impact ratio below 0.80 mean under the four-fifths guide?',
              options: [
                'Proof that the employer has broken the law, so the hiring process must be stopped and fines will follow',
                'That the group is too small to test, so the result can be ignored until more people have applied',
                'That the tool is working perfectly',
                'Possible adverse impact that needs investigating',
              ],
              position: 3,
            },
            {
              id: 'q_h3_20',
              lesson_id: 'les_h3_03_03',
              question: 'The tool penalised gaps in employment history. Why did this disadvantage women?',
              options: [
                'More women in the applicant pool had career breaks for caring, so the gap acted as a proxy',
                'Women applied for different jobs',
                'The tool was switched off for women applicants by mistake, so their applications were never scored or read by anyone on the team',
                'The tool read every applicant’s gender directly from their name and title and then lowered the scores given to women on purpose',
              ],
              position: 4,
            },
            {
              id: 'q_h3_21',
              lesson_id: 'les_h3_03_03',
              question: 'After the fix, 144 of 600 women pass and men stay at 25%. What is the new impact ratio?',
              options: [
                '1.04',
                '0.96',
                '0.70',
                '0.80',
              ],
              position: 5,
            },
            {
              id: 'q_h3_22',
              lesson_id: 'les_h3_03_03',
              question: 'Which HR use of AI is high-risk under the EU AI Act?',
              options: [
                'Booking meeting rooms',
                'Translating the monthly staff newsletter into the languages spoken at every site',
                'Filtering job applications and evaluating candidates',
                'Spell-checking a new workplace policy before it is shared with all the employees',
              ],
              position: 6,
            },
            {
              id: 'q_h3_23',
              lesson_id: 'les_h3_03_03',
              question: 'What must employers using high-risk AI at work do before using it, under the EU AI Act?',
              options: [
                'Remove all human oversight so that the tool can work as quickly as possible without anyone slowing it down',
                'Inform workers’ representatives and affected workers',
                'Publish every employee’s salary on the company website so that people can compare their pay with colleagues',
                'Ask every candidate to pay a fee',
              ],
              position: 7,
            },
            {
              id: 'q_h3_24',
              lesson_id: 'les_h3_03_03',
              question: 'A vendor’s AI tool discriminates against older applicants. Who is responsible?',
              options: [
                'Only the vendor that built and sold the tool, because the employer did not write any of its code',
                'Nobody at all, because the decision was made by an AI system rather than by a person at the company',
                'The employer that uses the tool remains responsible for the outcome',
                'The applicants who applied',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_04',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 4: Employee experience',
      position: 5,
      lessons: [
        {
          id: 'les_h3_04_01',
          section_id: 'sec_h3_04',
          title: '4.1 An AI HR help desk',
          type: 'article',
          summary: 'Tiers, testing, limits, sensitive questions and languages.',
          implementation_tip: 'Route sensitive cases straight to people.',
          content: `### An AI HR help desk

Brightwell's 650 employees send about **520** HR questions a month: leave, payslips, policies, benefits, visas and more. Most have answers in the handbook. Priya's team spends hours on the same questions, while complex cases wait. An **AI HR help desk** can help, if it's accurate and knows when to hand over.

#### 1. Tiers of support

![Brightwell’s 520 monthly HR questions by tier: 286 answered by the AI help desk from approved policies, 55%; 200 handled by HR advisers, such as changes to personal details and leave disputes; 34 handled by specialists, such as payroll tax, visas, health and grievances.](/lesson-images/advanced-ai-for-hr-and-recruitment/tiers.svg)

- **Tier 0, AI help desk**: answers from **approved policies only**, such as "How many days of annual leave do I have left?" or "What's the policy on working from home?" About **286** a month (**55%**).
- **Tier 1, HR advisers**: questions needing judgement or changes to records. About **200**.
- **Tier 2, specialists**: payroll tax, visas, health, grievances and anything sensitive. About **34**.

At about 8 minutes each, the AI help desk saves about 286 × 8 = 2,288 minutes, or about **38 hours a month**.

#### 2. Test before launch

Priya's team writes **100 real questions** (with names removed) and checks the AI's answers against the policies:

- **94** correct.
- **4** incomplete (missing a step or a link).
- **2** wrong: both about **payroll tax** in different countries.

Fix: all payroll tax and visa questions go straight to specialists, and the 4 incomplete answers lead to clearer policy pages. The test set is re-run every time a policy changes.

#### 3. What it must never do

- Give **legal**, **tax**, **medical** or **immigration** advice beyond the published policy.
- Handle **grievances**, **harassment**, **whistleblowing** or **mental health crises**: these go immediately to a trained person, with a clear route shown on screen.
- Change pay, contracts or records on its own.
- Share one employee's information with another.

#### 4. Sensitive questions

If an employee writes something that suggests distress or danger, such as "I can't cope any more", the help desk responds kindly, gives the **employee assistance** and emergency contacts for their country, and alerts an HR specialist according to an agreed process. This is designed and tested with HR, wellbeing and legal colleagues **before** launch.

#### 5. Languages and access

Brightwell's employees speak Marathi, Tamil, Hindi, Arabic, Dutch, English and more. The help desk answers in several languages, but **key policy answers are checked** in each language by fluent staff before launch, as with any translation. Warehouse staff without desk computers can use it on their phones, and can always phone or visit HR instead.

#### 6. Tell people it's AI

Employees always know when they're talking to AI, can ask for a person at any time, and can see which policy each answer comes from.

#### 7. Try it yourself

1. List your 10 most common HR questions and sort them into tiers.
2. Write 20 test questions with the correct answers from your policies.
3. Write the list of topics that always go straight to a person.
4. Draft the message shown when someone asks for a person.

#### 8. Learn more

- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide): useful checks for any HR AI tool
- [European Data Protection Board](https://www.edpb.europa.eu/edpb_en): guidance on employee data
- [CIPD: Talent management factsheet](https://www.cipd.org/en/knowledge/factsheets/talent-factsheet/)`,
          lecture_notes: `#### Key points
- 520 HR questions a month: AI help desk 286 (55%) from approved policies; HR advisers 200; specialists 34.
- 286 × 8 minutes ≈ 2,288 minutes, about 38 hours a month saved.
- Test on 100 real questions: 94 correct, 4 incomplete, 2 wrong (payroll tax), so payroll tax and visas go to specialists; re-run when policies change.
- Never legal, tax, medical or immigration advice beyond policy; grievances, harassment, whistleblowing and crises go straight to trained people.
- Check answers in each language, offer phone and in-person routes, say it’s AI and show the policy source.

#### Words to know
- **Tier:** a level of support, from self-service to specialists.
- **Test set:** real questions with known correct answers, used to check the AI.
- **Employee assistance:** confidential support services for employees, such as counselling.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_04_02',
          section_id: 'sec_h3_04',
          title: '4.2 Learning, performance and internal moves',
          type: 'article',
          summary: 'Talent marketplaces, learning, performance rules and calibration.',
          implementation_tip: 'AI assists; people decide ratings.',
          content: `### Learning, performance and internal moves

Brightwell fills only **18%** of its vacancies with internal candidates. Good people leave because they can't see a next step. Priya wants AI to help employees **grow and move** inside the company, while keeping performance decisions **human and fair**.

#### 1. An internal talent marketplace

An **internal talent marketplace** shows employees open roles, projects and training that match their skills profile (Lesson 1.2), and shows managers internal people who could fit.

- AI **suggests** matches; employees **choose** whether to apply.
- Employees control their profiles and can say what they're interested in.
- Managers can't block someone from applying, though they agree on timing.

#### 2. What it's worth

![Internal hires at Brightwell: 32 of 180 roles, 18%, before the talent marketplace; 54 of 180, 30%, after. Each internal hire costs about ₹15,000 against ₹60,000 for an external hire, so 22 more internal hires save about ₹990,000 a year.](/lesson-images/advanced-ai-for-hr-and-recruitment/internal.svg)

- Internal fill rate rises from **18%** (32 of 180 roles) to **30%** (54 of 180): **22 more** internal hires.
- An internal hire costs about **₹15,000** (mostly interview time) against **₹60,000** externally: a saving of ₹45,000 each.
- 22 × ₹45,000 = **₹990,000** a year, before counting the value of people staying longer.

**Check fairness here too.** Priya checks who gets matched and who gets the roles, by gender, age and location. If night-shift workers never see matches because they never update their profiles, the marketplace needs a different approach for them, such as sessions on site.

#### 3. Personalised learning

AI suggests training based on each person's skills and goals, and creates short practice materials. The data-literate dispatcher programme (Lesson 1.2) uses AI to make practice exercises from real (anonymised) route data. Trainers still teach, check progress and adjust the course.

#### 4. Performance: AI assists, people decide

Performance reviews affect pay and careers, so the rules are strict:

- AI may help a manager **organise their notes** and **draft** a review, which the manager edits.
- AI may summarise **feedback** an employee has received, with their knowledge.
- AI must **not** give performance **ratings**, rank employees, or decide pay rises, promotions or dismissals.
- Productivity tracking tools that **monitor** employees' behaviour are high-risk under the EU AI Act and need works council agreement in the Netherlands; Brightwell doesn't use them to judge individuals.

#### 5. Calibration and bias checks

After reviews, managers meet to **calibrate**: compare ratings across teams so that a "4" means the same everywhere. HR checks rating distributions by gender, age, nationality and part-time status. Where one group is consistently rated lower, they look at **why** before ratings are final.

#### 6. Try it yourself

1. Work out your internal fill rate and what raising it by 10 points would save.
2. Write the rules for an internal talent marketplace: who sees what and who decides.
3. List what AI may and may not do in performance reviews.
4. Plan a calibration meeting and the fairness checks you'd run.

#### 7. Learn more

- [CIPD: Talent management factsheet](https://www.cipd.org/en/knowledge/factsheets/talent-factsheet/)
- [EU AI Act: Annex III, high-risk AI systems](https://artificialintelligenceact.eu/annex/3/): see point 4 on monitoring and evaluating workers
- [Netherlands: Works councils](https://business.gov.nl/regulation/works-council/)`,
          lecture_notes: `#### Key points
- An internal talent marketplace: AI suggests matches; employees choose and control their profiles; managers can’t block applications.
- Internal fill rate 18% (32 of 180) → 30% (54 of 180): 22 more internal hires × ₹45,000 saving = ₹990,000 a year.
- Check who gets matched and hired by group; reach staff such as night shifts in other ways.
- AI may organise notes and draft reviews; it must not rate, rank or decide pay, promotion or dismissal; monitoring tools are high-risk in the EU.
- Calibrate ratings across teams and check distributions by group before ratings are final.

#### Words to know
- **Internal fill rate:** the share of vacancies filled by current employees.
- **Talent marketplace:** a system that matches employees to internal roles, projects and training.
- **Calibration:** managers comparing ratings so the same standard is used everywhere.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_04_03',
          section_id: 'sec_h3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_25',
              lesson_id: 'les_h3_04_03',
              question: 'The AI help desk answers 286 of 520 questions a month. About what share is that?',
              options: [
                '45%',
                '55%',
                '65%',
                '29%',
              ],
              position: 1,
            },
            {
              id: 'q_h3_26',
              lesson_id: 'les_h3_04_03',
              question: '286 questions a month at 8 minutes each. About how many hours a month is saved?',
              options: [
                'About 286 hours',
                'About 38 hours',
                'About 23 hours',
                'About 8 hours',
              ],
              position: 2,
            },
            {
              id: 'q_h3_27',
              lesson_id: 'les_h3_04_03',
              question: 'The help desk got 2 of 100 test answers wrong, both about payroll tax. What should happen?',
              options: [
                'Remove the whole payroll policy from the handbook, so that the help desk has nothing about payroll tax to answer questions with',
                'Launch anyway, because 98% is good enough',
                'Ask employees to check every answer themselves against the payroll rules before they rely on anything the help desk tells them',
                'Send all payroll tax questions straight to specialists, and re-test when policies change',
              ],
              position: 3,
            },
            {
              id: 'q_h3_28',
              lesson_id: 'les_h3_04_03',
              question: 'An employee writes to the help desk about harassment by a manager. What should happen?',
              options: [
                'The AI suggests that the employee reads the harassment policy in the handbook and then closes the case as answered',
                'The AI investigates the complaint itself, reads the messages involved and decides whether the manager has broken the policy',
                'The AI tells the manager',
                'The case goes immediately to a trained person, with a clear route shown',
              ],
              position: 4,
            },
            {
              id: 'q_h3_29',
              lesson_id: 'les_h3_04_03',
              question: 'Internal hires rise from 32 to 54, saving ₹45,000 each. What is the yearly saving?',
              options: [
                '₹990,000',
                '₹1,440,000',
                '₹2,430,000',
                '₹450,000',
              ],
              position: 5,
            },
            {
              id: 'q_h3_30',
              lesson_id: 'les_h3_04_03',
              question: 'Night-shift workers rarely get matches in the talent marketplace. What should Priya do?',
              options: [
                'Accept it as their choice',
                'Remove night-shift roles from the marketplace altogether, so that the matching numbers for everyone else look much better in reports',
                'Find out why and reach them another way, such as on-site sessions to build profiles',
                'Ask the night-shift workers’ managers to apply for internal roles on their behalf, without asking the workers what they want',
              ],
              position: 6,
            },
            {
              id: 'q_h3_31',
              lesson_id: 'les_h3_04_03',
              question: 'Which use of AI in performance reviews is acceptable?',
              options: [
                'Ranking all the employees in a team from best to worst, so that the list can be used to choose people for redundancy',
                'Giving each employee their final performance rating for the year, which managers then pass on without changes',
                'Helping a manager organise notes and draft a review that the manager edits',
                'Deciding pay rises automatically',
              ],
              position: 7,
            },
            {
              id: 'q_h3_32',
              lesson_id: 'les_h3_04_03',
              question: 'What is calibration after performance reviews?',
              options: [
                'Managers comparing ratings so the same standard is used across teams',
                'Measuring employees’ height and weight',
                'Resetting the AI review tool each year so that it forgets last year’s ratings and starts again with a clean set of data',
                'Checking that every employee’s laptop and phone works properly before the new performance review cycle begins in the spring',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_05',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 5: People analytics',
      position: 6,
      lessons: [
        {
          id: 'les_h3_05_01',
          section_id: 'sec_h3_05',
          title: '5.1 Pay equity',
          type: 'article',
          summary: 'Pay gaps, equal pay, like-for-like analysis and transparency rules.',
          implementation_tip: 'Fairness doesn’t have to pay back.',
          content: `### Pay equity

Pay is where unfairness hurts most and is hardest to see. Brightwell's Rotterdam office will soon be covered by the **EU Pay Transparency Directive**, and Priya wants fair pay everywhere anyway. AI can speed up the analysis, but the **questions and decisions** are human.

#### 1. Two different measures

- The **gender pay gap** compares the average or median pay of **all** men and **all** women. It shows, for example, whether women are concentrated in lower-paid roles.
- **Equal pay** compares people doing the **same or equal-value work**. Paying someone less for equal work because of their gender is unlawful in many countries.

An organisation can pay equally for equal work and still have a pay gap, because of who is in which roles. Both matter, for different reasons.

#### 2. Brightwell's numbers

![Brightwell’s median hourly pay: men ₹420, women ₹378, a gender pay gap of 10%.](/lesson-images/advanced-ai-for-hr-and-recruitment/pay-gap.svg)

- Median hourly pay: men **₹420**, women **₹378**.
- Gender pay gap = (420 − 378) ÷ 420 = 42 ÷ 420 = **10%**.

Most of this comes from **who is in which roles**: more men in higher-paid driver and engineering roles, more women in lower-paid admin roles. That points to actions on **recruitment and progression** (Modules 2 and 4).

#### 3. Like-for-like comparison

Next, Priya's analyst compares pay **within the same role, level and location**, allowing for legitimate factors such as experience in the role. After that, women are still paid about **3% less** than men on average, with no clear reason. This **unexplained gap** needs action.

- **46** women are found to be paid below comparable men without a good reason.
- Raising their pay costs an average of **₹18,000** each a year: 46 × ₹18,000 = **₹828,000**.

Priya budgets for it in the plan (Module 7). Fairness and the law aren't optional extras that must "pay back".

#### 4. Where AI helps

- Cleaning and matching **job titles** across countries so roles can be compared.
- Drafting the **analysis** in a spreadsheet, with every formula checked by a person.
- Explaining results in **plain language** for managers and employees.

Where it doesn't belong: **setting** individual pay, or suggesting offers based on what a candidate earned before, which can carry past unfairness forward.

#### 5. Transparency rules

The **EU Pay Transparency Directive** requires, among other things, pay ranges for jobs to be shared with candidates, bans asking candidates about their **pay history**, gives workers rights to information about pay levels, and requires larger employers to report their gender pay gap. EU countries had to bring it into their own laws by **June 2026**, so check each country's current rules. The UK already requires employers with 250 or more employees to publish their gender pay gap.

#### 6. Try it yourself

1. Work out a gender pay gap from two median hourly rates.
2. List the legitimate factors you'd allow for in a like-for-like comparison.
3. Work out the cost of fixing an unexplained gap for a group of employees.
4. Check whether your job adverts include pay ranges and whether you ask about pay history.

#### 7. Learn more

- [EU Pay Transparency Directive (2023/970)](https://eur-lex.europa.eu/eli/dir/2023/970/oj)
- [UK government: Gender pay gap reporting](https://www.gov.uk/government/collections/gender-pay-gap-reporting)
- [CIPD: Reward factsheet](https://www.cipd.org/en/knowledge/factsheets/reward-factsheet/)`,
          lecture_notes: `#### Key points
- The gender pay gap compares all men and all women; equal pay compares people doing equal work. Both matter.
- Brightwell: median hourly pay men ₹420, women ₹378; gap = 42 ÷ 420 = 10%, mostly from who is in which roles.
- Like-for-like (same role, level, location, allowing legitimate factors): an unexplained 3% gap; 46 women × ₹18,000 = ₹828,000 to fix.
- AI cleans job titles, drafts analysis for checking and explains results; it doesn’t set pay or use pay history.
- The EU Pay Transparency Directive (into national law by June 2026): pay ranges for candidates, no pay-history questions, information rights and gap reporting; the UK requires gap reporting at 250+ employees.

#### Words to know
- **Gender pay gap:** the difference between men’s and women’s average or median pay across an organisation.
- **Equal pay:** equal pay for the same or equal-value work.
- **Unexplained gap:** a pay difference that legitimate factors don’t account for.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_05_02',
          section_id: 'sec_h3_05',
          title: '5.2 Turnover and retention',
          type: 'article',
          summary: 'Where and why people leave, fixing causes and avoiding individual scores.',
          implementation_tip: 'Analyse groups, not individuals.',
          content: `### Turnover and retention

Turnover costs Brightwell about ₹21,450,000 a year (Lesson 1.1). Vendors offer AI that predicts which **individual** employees will leave. Priya takes a different path: understand **why** people leave, at **group** level, and fix the causes.

#### 1. Where turnover is highest

![Yearly turnover at Brightwell: 22% across the company; 38% on warehouse night shifts; 15% in offices.](/lesson-images/advanced-ai-for-hr-and-recruitment/turnover.svg)

Turnover is **22%** overall, but **38%** on warehouse night shifts and **15%** in offices. Averages hide where the problem is.

#### 2. Why people leave

AI helps analyse hundreds of **exit interviews**, **stay interviews** and survey comments, grouping them into themes for people to check:

- **Shift patterns** and last-minute rota changes: **34%** of leavers mention them.
- **Pay** compared with nearby warehouses: **27%**.
- **Relationship with their manager**: **21%**.
- Other reasons: 18%.

The comments are anonymised first, and themes are checked by reading samples, because AI can miss sarcasm or group things wrongly.

#### 3. Fix the causes

For night shifts, Brightwell:

- Publishes rotas **four weeks** ahead and limits last-minute changes.
- Reviews night-shift pay against local rates.
- Trains night-shift supervisors in coaching and support.

A year later, night-shift turnover falls from **38%** to **29%**. Priya reports it honestly as "after the changes", since other things also changed.

#### 4. Why not individual "flight risk" scores?

Individual predictions sound useful, but they bring real problems:

- **Accuracy**: they're often wrong, and wrong guesses can harm careers.
- **Fairness**: they can pick up proxies, such as age or caring responsibilities.
- **Trust**: employees who discover they've been scored may feel watched, and some leave because of it.
- **Law**: using them to shape decisions about people may be high-risk under the EU AI Act and subject to GDPR rules on profiling.

Priya's rule: **analyse at group level**, share findings openly, and support **everyone** in a high-turnover group rather than singling people out. Managers have regular **stay conversations** with everyone, not just people an algorithm flagged.

#### 5. A retention dashboard

| Measure | Level |
|---|---|
| Turnover by team, shift and location | Group |
| Early turnover (leaving within 90 days) | Group |
| Reasons for leaving (themes) | Group |
| Survey scores on manager support and workload | Group (minimum group size of 10) |

A **minimum group size** stops anyone identifying individuals from small teams.

#### 6. Try it yourself

1. Break your turnover down by team, shift or location. Where is it highest?
2. Group the reasons for leaving into themes, checking samples by hand.
3. Choose two causes to fix and how you'd measure the effect.
4. Write your rule on individual predictions and explain it in two sentences.

#### 7. Learn more

- [CIPD: Talent management factsheet](https://www.cipd.org/en/knowledge/factsheets/talent-factsheet/)
- [GDPR Article 22: Automated decision-making](https://gdpr-info.eu/art-22-gdpr/): including profiling
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- Turnover is 22% overall, 38% on night shifts and 15% in offices; averages hide problems.
- Anonymised exit comments themed by AI and checked by people: shifts 34%, pay 27%, managers 21%, other 18%.
- Fixes (rotas four weeks ahead, pay review, supervisor coaching) came before night-shift turnover fell from 38% to 29%.
- Avoid individual flight-risk scores: accuracy, fairness, trust and legal problems; analyse at group level and support everyone.
- Use a minimum group size of 10 in dashboards so individuals can’t be identified.

#### Words to know
- **Exit interview:** a conversation with someone leaving about why they’re going.
- **Stay conversation:** a regular conversation about what keeps someone in their job.
- **Minimum group size:** the smallest group shown in reports, to protect privacy.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_05_03',
          section_id: 'sec_h3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_33',
              lesson_id: 'les_h3_05_03',
              question: 'Median hourly pay is ₹420 for men and ₹378 for women. What is the gender pay gap?',
              options: [
                '4.2%',
                '10%',
                '42%',
                '11%',
              ],
              position: 1,
            },
            {
              id: 'q_h3_34',
              lesson_id: 'les_h3_05_03',
              question: 'What is the difference between the gender pay gap and equal pay?',
              options: [
                'Equal pay only applies to managers and senior staff, while the pay gap covers everyone else who works for the organisation',
                'The gap compares all men and women; equal pay compares people doing equal work',
                'The gap only counts bonuses',
                'They are two names for exactly the same thing, so a company that reports one has automatically reported the other as well',
              ],
              position: 2,
            },
            {
              id: 'q_h3_35',
              lesson_id: 'les_h3_05_03',
              question: 'Fixing pay for 46 women at ₹18,000 each a year costs how much?',
              options: [
                '₹1,800,000',
                '₹82,800',
                '₹460,000',
                '₹828,000',
              ],
              position: 3,
            },
            {
              id: 'q_h3_36',
              lesson_id: 'les_h3_05_03',
              question: 'Under the EU Pay Transparency Directive, what may employers no longer ask candidates?',
              options: [
                'What skills they have gained in their previous roles and how they have used them at work',
                'Whether they need any adjustments for the interview, such as extra time or a quiet room to sit in',
                'When they could start',
                'How much they were paid in previous jobs',
              ],
              position: 4,
            },
            {
              id: 'q_h3_37',
              lesson_id: 'les_h3_05_03',
              question: 'Turnover is 22% overall and 38% on night shifts. What does this show?',
              options: [
                'The company average is wrong',
                'Office turnover must be even higher than the night-shift rate, because the overall average for the company sits between the two figures',
                'Averages can hide where the real problem is',
                'Night-shift workers are less loyal than people who work in offices, so the company should simply hire different people for nights',
              ],
              position: 5,
            },
            {
              id: 'q_h3_38',
              lesson_id: 'les_h3_05_03',
              question: 'Why are AI themes from exit comments checked by reading samples?',
              options: [
                'AI can miss sarcasm or group comments wrongly',
                'Because AI never reads comments',
                'Because the law bans HR teams from reading exit comments themselves unless an AI tool has looked at them first',
                'To find out exactly who wrote each comment, so that HR can contact the people who left and ask them more questions',
              ],
              position: 6,
            },
            {
              id: 'q_h3_39',
              lesson_id: 'les_h3_05_03',
              question: 'What is Priya’s rule on predicting which individuals will leave?',
              options: [
                'Analyse at group level and support everyone, rather than scoring individuals',
                'Score every employee on how likely they are to leave, then tell each person’s manager so they can watch them more closely',
                'Score people on how likely they are to leave and then cut the training given to anyone who looks likely to go soon',
                'Score only night-shift workers',
              ],
              position: 7,
            },
            {
              id: 'q_h3_40',
              lesson_id: 'les_h3_05_03',
              question: 'Why do retention dashboards use a minimum group size, such as 10?',
              options: [
                'To make turnover look lower',
                'So the charts look tidier and easier to read when leaders look at them in monthly meetings',
                'So individuals in small teams can’t be identified',
                'Because smaller teams don’t matter much to the overall turnover figures for the whole company',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_06',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 6: Change and governance',
      position: 7,
      lessons: [
        {
          id: 'les_h3_06_01',
          section_id: 'sec_h3_06',
          title: '6.1 Leading workforce change',
          type: 'article',
          summary: 'Honesty, impact mapping, consultation and support.',
          implementation_tip: 'Redeploy and reskill first.',
          content: `### Leading workforce change

Route-planning software and warehouse robots will change about **60** jobs at Brightwell over 18 months. How Priya leads this change will decide whether people trust the company, and whether the technology works at all.

#### 1. Be honest early

Rumours spread faster than facts. Brightwell's leaders explain **what's changing, why, when and what it means for people**, as early as they responsibly can. They commit publicly to:

- **Redeploying and reskilling** first, before any job losses are considered.
- **Consulting** employees and their representatives, as the law requires and beyond.
- Never using AI to **decide** who loses their job.

#### 2. Mapping the impact

![What happens to the 60 roles affected by automation at Brightwell: 45 people redeployed into changed or new roles after reskilling, 10 roles not refilled when people leave naturally, and 5 people who choose voluntary options with support.](/lesson-images/advanced-ai-for-hr-and-recruitment/change-impact.svg)

For each affected role, Priya's team asks: which tasks change, which disappear, what new tasks appear, and what skills are needed? AI helps by comparing job descriptions with the new systems' tasks, for managers and employees to check. The plan for the 60 roles:

- **45** people redeployed into changed or new roles after reskilling.
- **10** roles not refilled when people leave naturally (with 22% turnover, this happens quickly).
- **5** people who choose voluntary options, such as early retirement, with support.

#### 3. Consultation

Where job losses or big changes to work are possible, many countries require **consultation** with employees or their representatives before decisions are made. In the Netherlands, the **works council** must be asked for advice on major changes and must agree to some systems. Brightwell consults in all three countries, even where the law is lighter, because it improves the plan.

#### 4. Supporting people through change

- **Reskilling** with paid time to learn, practice on real tasks and coaching.
- **Trial periods** in new roles, with a way back if it doesn't work.
- **Support** for people who feel anxious, through managers and the employee assistance service.
- **Communication** in every language, through supervisors as well as emails.

#### 5. Measuring how it's going

| Measure | Target |
|---|---|
| Affected employees offered reskilling | 100% |
| Reskilled employees in new roles after 6 months | At least 80% |
| Turnover among affected teams | No higher than the company average |
| Employee survey: "I understand what's changing" | At least 75% agree |

#### 6. Try it yourself

1. List roles in your organisation that AI or automation may change, and how.
2. Write the leadership commitments you'd want to make public.
3. Check what consultation is required in each country where you employ people.
4. Choose four measures to track the change.

#### 7. Learn more

- [CIPD: Change management factsheet](https://www.cipd.org/en/knowledge/factsheets/change-management-factsheet/)
- [Acas: Redundancy](https://www.acas.org.uk/redundancy): UK guidance on consultation and fair process
- [Netherlands: Works councils](https://business.gov.nl/regulation/works-council/)`,
          lecture_notes: `#### Key points
- Be honest early about what’s changing, why and when; commit to redeploying and reskilling first, consulting, and never letting AI decide who loses their job.
- Of 60 affected roles: 45 redeployed after reskilling, 10 not refilled as people leave naturally, 5 voluntary options with support.
- Many countries require consultation before job losses or big changes; Dutch works councils give advice and must agree to some systems.
- Support people with paid learning time, trial periods with a way back, wellbeing support and communication in every language.
- Track offers of reskilling (100%), people in new roles (80%+), turnover and understanding (75%+).

#### Words to know
- **Redeployment:** moving someone to a different role within the organisation.
- **Consultation:** discussing proposals with employees or their representatives before deciding.
- **Natural attrition:** reducing roles by not replacing people who leave.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_06_02',
          section_id: 'sec_h3_06',
          title: '6.2 Governing HR AI',
          type: 'article',
          summary: 'Registers, vendor checks, risks, oversight and incidents.',
          implementation_tip: 'Every high-risk tool needs someone who can pause it.',
          content: `### Governing HR AI

Brightwell now uses several AI tools in HR. Without governance, nobody would know which tools touch which decisions, whether they've been tested, or what happens when something goes wrong. Priya sets up simple, firm **governance**.

#### 1. An HR AI register

Every HR AI tool goes on a register with:

- What it does and **which decisions** it affects.
- The **risk level** (for example, high-risk under the EU AI Act).
- Who **owns** it and who **oversees** it day to day.
- What **data** it uses, where it's stored and for how long.
- When it was last **tested** for accuracy and adverse impact, and the results.
- What **employees and candidates** have been told.

#### 2. Checking vendors

Before buying, Priya's team asks vendors:

- What evidence shows the tool **works** for jobs like ours?
- What **adverse impact testing** has been done, on which groups, and can we see it?
- Can we **test it ourselves** on our own data before and after go-live?
- Is candidates' or employees' data used to **train** the vendor's models? (It must not be, without clear agreement.)
- How will you support our **legal duties**, such as the EU AI Act's requirements and bias audits where required?
- What happens to our data if we **leave**?

#### 3. A risk register

![Brightwell’s top HR AI risks scored by likelihood times impact, each from 1 to 5: a hiring tool unfairly screens out a group, 3 times 5 equals 15; employee data leaked or misused, 2 times 5 equals 10; the help desk gives wrong policy advice, 3 times 3 equals 9; staff lose trust in HR AI, 3 times 3 equals 9.](/lesson-images/advanced-ai-for-hr-and-recruitment/risks.svg)

- **A hiring tool unfairly screens out a group**: 3 × 5 = **15**. Control: quarterly adverse impact tests, human decisions.
- **Employee data leaked or misused**: 2 × 5 = **10**. Control: approved tools, access controls, data agreements.
- **The help desk gives wrong policy advice**: 3 × 3 = **9**. Control: test set, specialist routing.
- **Staff lose trust in HR AI**: 3 × 3 = **9**. Control: consultation, openness, no individual flight-risk scores.

#### 4. Oversight in practice

- An **HR AI group** (Priya, a lawyer, IT security, a data analyst and two employee representatives) meets every quarter to review the register, test results and incidents.
- Every high-risk tool has a **named person** trained to oversee it, with authority to **pause** it.
- Candidates and employees can **ask questions**, request **human review** of decisions and **complain**.

#### 5. When things go wrong

If a test finds unfair results, or a tool behaves unexpectedly, the tool is **paused** for that use, affected people are reviewed fairly (for example, rejected candidates reconsidered), the cause is fixed and re-tested, and the incident is recorded. Where personal data is involved, data protection rules on reporting breaches apply.

#### 6. Try it yourself

1. Build a register entry for one HR AI tool you use or plan to use.
2. Write six questions for an HR AI vendor.
3. Build a risk register with four risks, scored and with controls.
4. Decide who could pause a tool, and how affected people would be treated.

#### 7. Learn more

- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide)
- [EU AI Act: Article 26, obligations of deployers](https://artificialintelligenceact.eu/article/26/)
- [New York City: Automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)`,
          lecture_notes: `#### Key points
- An HR AI register records each tool’s decisions, risk level, owner, data, tests and what people were told.
- Ask vendors for evidence, adverse impact tests, your own testing, no training on your data, support for legal duties and an exit plan.
- Risks (likelihood × impact): hiring tool screens out a group 15; data leak 10; wrong help desk advice 9; loss of trust 9.
- An HR AI group meets quarterly; each high-risk tool has a trained overseer who can pause it; people can ask, request human review and complain.
- When things go wrong: pause, review affected people fairly, fix, re-test and record.

#### Words to know
- **HR AI register:** a list of every HR AI tool, with its risks, tests and owners.
- **Human review:** a person reconsidering a decision, with the power to change it.
- **Pause:** stopping a tool for a use until a problem is fixed.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_06_03',
          section_id: 'sec_h3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_h3_41',
              lesson_id: 'les_h3_06_03',
              question: 'Of 60 affected roles, 45 people are redeployed and 10 roles aren’t refilled. How many people choose voluntary options?',
              options: [
                '5',
                '15',
                '10',
                '0',
              ],
              position: 1,
            },
            {
              id: 'q_h3_42',
              lesson_id: 'les_h3_06_03',
              question: 'What does Brightwell commit to before considering any job losses?',
              options: [
                'Using AI to rank who should leave',
                'Redeploying and reskilling first',
                'Cutting pay for everyone',
                'Hiring agency staff',
              ],
              position: 2,
            },
            {
              id: 'q_h3_43',
              lesson_id: 'les_h3_06_03',
              question: 'Why does Brightwell consult employees even where the law requires less?',
              options: [
                'Consultation builds trust and improves the plan',
                'To avoid paying for any training, because employees who are consulted are expected to teach themselves the new skills',
                'Because AI tools require it',
                'To delay the changes for as long as possible, so that the managers have more time to decide what they want to do next',
              ],
              position: 3,
            },
            {
              id: 'q_h3_44',
              lesson_id: 'les_h3_06_03',
              question: 'What should happen if someone tries a new role and it doesn’t work out?',
              options: [
                'They should stay in the new role anyway, because moving back would look bad for the reskilling programme',
                'They should be dismissed',
                'There should be a way back, agreed in advance as part of a trial period',
                'They should pay back the full cost of the training they received, taken from their next few months of pay',
              ],
              position: 4,
            },
            {
              id: 'q_h3_45',
              lesson_id: 'les_h3_06_03',
              question: 'What should an HR AI register record for each tool?',
              options: [
                'Only the price of the tool',
                'Its decisions, risk level, owner, data, test results and what people were told',
                'Only the names of the members of staff who like using the tool and want it to stay, so that their views can be shared',
                'Only the claims made in the vendor’s marketing materials about how accurate and fair the tool is for every kind of job',
              ],
              position: 5,
            },
            {
              id: 'q_h3_46',
              lesson_id: 'les_h3_06_03',
              question: 'A hiring tool has likelihood 3 and impact 5 for unfairly screening out a group. What is the score?',
              options: [
                '10',
                '8',
                '35',
                '15',
              ],
              position: 6,
            },
            {
              id: 'q_h3_47',
              lesson_id: 'les_h3_06_03',
              question: 'A quarterly test finds a hiring tool now has an impact ratio of 0.65 for one group. What should happen first?',
              options: [
                'Delete the test results',
                'Keep using the tool as normal until the next quarterly test, and see whether the result has improved by itself',
                'Ask the vendor to change the four-fifths guide so that a ratio of 0.65 counts as a passing result from now on',
                'Pause the tool for that use and review affected candidates fairly',
              ],
              position: 7,
            },
            {
              id: 'q_h3_48',
              lesson_id: 'les_h3_06_03',
              question: 'Which question should Priya ask an HR AI vendor?',
              options: [
                'What colour is the tool’s logo?',
                'Can you guarantee that no testing is ever needed once the tool has been switched on, so our team can save time and money?',
                'Can we test the tool ourselves on our own data before and after go-live?',
                'Which of your other customers have the most employees, and how many people do they each employ in total across all their sites?',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_h3_07',
      course_id: 'crs_ai_hr_advanced_79',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_h3_07_01',
          section_id: 'sec_h3_07',
          title: '7.1 Capstone: a 12-month HR AI plan',
          type: 'article',
          summary: 'Bring the course together in a costed, honest plan.',
          implementation_tip: 'Be honest about benefits and targets.',
          content: `### Capstone: a 12-month HR AI plan

In this capstone you bring the course together into a **costed 12-month HR AI plan**, the kind Priya presents to Brightwell's leadership. Use your own organisation if you can, or Brightwell.

#### 1. The shape of the plan

![Priya’s 12-month HR AI plan: economics and goals; skills and workforce planning; hiring at scale; fairness and the law; employee experience; pay and turnover analytics; change and governance.](/lesson-images/advanced-ai-for-hr-and-recruitment/plan-layers.svg)

#### 2. Sections to include

1. **Economics and goals** (Lesson 1.1): costs of hiring and turnover, and goals with numbers.
2. **Skills plan** (Lesson 1.2): gaps, build-or-buy decisions and fair selection for reskilling.
3. **Hiring** (Module 2): funnel measures, safe AI uses and skills-based assessment.
4. **Fairness and law** (Module 3): adverse impact testing and your legal checklist by country.
5. **Employee experience** (Module 4): help desk tiers and tests; internal mobility; performance rules.
6. **Analytics** (Module 5): pay equity actions and group-level turnover analysis.
7. **Change and governance** (Module 6): consultation, reskilling, the register and risks.
8. **Timeline, budget, benefits and measures.**

#### 3. Timeline

![Priya’s 12-month timeline: months 1 to 2, the HR AI register, legal checks and consultation; months 1 to 3, the help desk built and tested; months 2 to 4, scheduling and application summaries with adverse impact tests; months 3 to 12, reskilling dispatchers; months 4 to 6, the pay equity review and adjustments; months 5 to 12, the internal talent marketplace.](/lesson-images/advanced-ai-for-hr-and-recruitment/timeline.svg)

#### 4. Budget

![Priya’s 12-month HR AI budget: recruiting platform ₹1,800,000; HR help desk ₹960,000; independent bias audit ₹400,000; training 348 hours at ₹800, ₹278,400; reskilling 20 dispatchers ₹900,000; pay equity adjustments ₹828,000; subtotal ₹5,166,400; 10% contingency ₹516,640; total ₹5,683,040.](/lesson-images/advanced-ai-for-hr-and-recruitment/budget.svg)

- Recruiting platform: **₹1,800,000**. HR help desk: **₹960,000**. Independent bias audit: **₹400,000**.
- Training: HR team 9 × 12 hours + 60 managers × 4 hours = 108 + 240 = 348 hours × ₹800 = **₹278,400**.
- Reskilling: 20 × ₹45,000 = **₹900,000**. Pay equity adjustments: 46 × ₹18,000 = **₹828,000**.
- Subtotal **₹5,166,400**; contingency (10%) **₹516,640**; **total ₹5,683,040**.

#### 5. Benefits, honestly

| Benefit | How worked out | ₹ a year |
|---|---|---|
| Recruiter time | 375 hours × ₹800 | 300,000 |
| HR help desk time | 38 hours × 12 months × ₹800 | 364,800 |
| More internal hires | 22 × ₹45,000 | 990,000 |
| Lower turnover (target) | 19 fewer leavers × ₹150,000 | 2,850,000 |
| **Total** | | **4,504,800** |

In year one, benefits of about **₹4.5 million** are **less** than the **₹5.68 million** cost. Priya explains why that's acceptable:

- **₹828,000** is pay equity: it's about fairness and the law, not a return on investment.
- Without it, cost is ₹4,855,040 against ₹4,504,800: close to **break-even** in year one.
- Reskilling and set-up are mostly one-off, so **year two** should show a clear net benefit.
- The turnover saving is a **target**, so she'll report actual turnover each quarter.

Being honest like this earns more trust than inflated numbers.

#### 6. Measuring success

| Goal | Measure | When |
|---|---|---|
| Faster hiring | Time to hire (target 30 days) | Monthly |
| Fair hiring | Impact ratios at each stage (all at least 0.80) | Quarterly |
| Better hires | 90-day retention | Quarterly |
| Lower turnover | Turnover by group (target 19%) | Quarterly |
| Fair pay | Unexplained pay gap (target close to 0%) | Yearly |
| Trust | Employee survey on HR AI | Twice a year |

#### 7. Your task

Write your plan file, about four to six pages. Include goals, a timeline, a budget with contingency, honest benefits, your risk register and how you'll measure success. If you can, present it to a colleague and note their questions.

#### 8. Learn more

- [CIPD: Workforce planning factsheet](https://www.cipd.org/en/knowledge/factsheets/workforce-planning-factsheet/)
- [UK government: Responsible AI in recruitment guide](https://www.gov.uk/government/publications/responsible-ai-in-recruitment-guide)
- [EU AI Act: Annex III, high-risk AI systems](https://artificialintelligenceact.eu/annex/3/)`,
          lecture_notes: `#### Key points
- Seven layers, one per module, plus a timeline, budget, benefits and measures.
- Start with the register, legal checks and consultation; test the help desk and hiring tools before go-live.
- Budget: platform ₹1,800,000; help desk ₹960,000; audit ₹400,000; training ₹278,400; reskilling ₹900,000; pay equity ₹828,000; subtotal ₹5,166,400; contingency ₹516,640; total ₹5,683,040.
- Benefits ₹4,504,800 a year (recruiter time, help desk time, internal hires, turnover target); below cost in year one, close to break-even without pay equity, with year two expected to be positive.
- Measure time to hire, impact ratios, 90-day retention, turnover, unexplained pay gap and trust.

#### Words to know
- **Break-even:** when benefits equal costs.
- **One-off cost:** a cost paid once, such as set-up, rather than every year.
- **Target:** a planned result, reported against what actually happens.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_h3_07_02',
          section_id: 'sec_h3_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the calculations before the test.',
          content: `### Course review and next steps

You've covered how to lead AI across HR. Use this review before the final test.

![Course review map: strategy and skills (cost per hire, turnover cost, build or buy); hiring at scale (funnel, structured hiring); fairness and the law (impact ratios, EU AI Act, data protection); employee experience (help desk tiers, internal mobility, performance rules); people analytics (pay gap, unexplained gap, group-level turnover); change and governance (consultation, register, risks).](/lesson-images/advanced-ai-for-hr-and-recruitment/review-map.svg)

#### 1. The big ideas

1. **Know the numbers**: cost per hire, turnover cost and what a small change is worth.
2. **Plan skills, build first**: reskill current staff where you can, and choose people fairly.
3. **Speed with fairness**: AI saves recruiter time, but people decide and fairness is measured.
4. **Hire for skills**: work samples and structured interviews, not proxies or emotion scoring.
5. **Test for adverse impact**: impact ratios at every stage, before go-live and regularly.
6. **Know the law**: data protection, the EU AI Act and workers' voice in each country.
7. **Help, don't decide**: AI help desks route sensitive cases to people; AI doesn't rate or rank employees.
8. **Analyse groups, not individuals**: pay equity and turnover analysis, with privacy protected.
9. **Lead change with people**: be honest, consult, reskill and govern every tool.

#### 2. Key numbers to remember

| Topic | Number |
|---|---|
| Cost per hire | ₹10,800,000 ÷ 180 = ₹60,000 |
| Turnover cost | 143 × ₹150,000 = ₹21,450,000 |
| Build or buy | ₹900,000 against ₹1,440,000 |
| Funnel | 9,000 → 1,800 → 540 → 216 → 180 |
| Impact ratio | 17.5% ÷ 25% = 0.70 → after fix 0.96 |
| Help desk | 286 of 520 (55%); 94 of 100 correct |
| Internal hires | 18% → 30%; ₹990,000 saved |
| Pay gap | (420 − 378) ÷ 420 = 10% |
| Budget | ₹5,166,400 + ₹516,640 = ₹5,683,040 |

#### 3. Before the final test

- Re-read the **Notes** tab for each lesson.
- Practise the calculations: cost per hire, turnover, conversion rates, impact ratios, pay gaps, risk scores and budgets.
- Re-take any module quiz you found hard.

#### 4. What next?

- Start with **one** low-risk AI use and **one** fairness test, done well.
- Share your plan with legal, IT and employee representatives early.
- Explore [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) for deeper compliance skills, or [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio) to build your HR dashboard.

#### 5. Learn more

- [CIPD: Recruitment factsheet](https://www.cipd.org/en/knowledge/factsheets/recruitment-factsheet/)
- [EU AI Act: Annex III, high-risk AI systems](https://artificialintelligenceact.eu/annex/3/)`,
          lecture_notes: `#### Key points
- Know the numbers; plan skills and build first; speed with fairness; hire for skills; test for adverse impact; know the law; AI helps but doesn’t decide; analyse groups, not individuals; lead change with people.
- Revise: ₹60,000; ₹21,450,000; ₹900,000 vs ₹1,440,000; the funnel; 0.70 → 0.96; 55% and 94%; 18% → 30%; 10%; ₹5,683,040.
- Start with one low-risk use and one fairness test.

#### Words to know
- **Governance:** the rules, roles and checks that keep AI use safe and fair.
- **Low-risk use:** an AI use that doesn’t affect decisions about people.
- **Fairness test:** a check that outcomes don’t unfairly differ between groups.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
