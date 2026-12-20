import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for HR and Recruitment. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_HR_RECRUITMENT_COURSE: Course = {
  id: 'crs_ai_hr_recruitment_38',
  instructor_id: 'usr_instructor_001',
  title: 'AI for HR and Recruitment',
  slug: 'ai-for-hr-and-recruitment',
  description: 'Use AI across hiring and the employee lifecycle, fairly and lawfully. Write inclusive job adverts, source and screen candidates with structured criteria, run better interviews, support onboarding and learning, draft policies and analyse people data, while keeping people in charge of decisions about people. Covers discrimination and bias testing, the strict rules on AI in employment in places such as the EU and New York City, privacy, workplace monitoring and consulting staff. For HR professionals, recruiters, managers and small-business owners in any country. Free routes throughout. Ends with an HR AI plan and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Use AI to hire and support people better, with fairness checks and humans making the decisions.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Inclusive Job Adverts',
    'Structured, Fair Screening',
    'Structured Interviews',
    'Onboarding and HR Help Desks',
    'Learning and Feedback with AI',
    'People Analytics Basics',
    'Bias Audits and Fairness Testing',
    'Employee Privacy and Consultation',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-for-hr-and-recruitment.svg',
  is_published: true,
  created_at: '2026-12-22T10:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_hr_recruitment_38',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_ahr_00',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_ahr_00_00',
          section_id: 'sec_ahr_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Prepare made-up job descriptions and CVs before Module 1.',
          content: `### Welcome to AI for HR and Recruitment

HR teams handle huge amounts of text and routine work: job adverts, hundreds of applications, interview notes, onboarding checklists, policy questions, review forms and surveys. **AI can take much of that load**, giving HR people more time for the human parts of the job.

But decisions about people's jobs are among the most sensitive uses of AI. Biased screening tools have rejected qualified people; unclear AI decisions have left candidates without explanations; workplace monitoring has damaged trust. Several places now regulate AI in employment strictly. This course teaches you to use AI in HR **so that it is fair, lawful and transparent, and people make the decisions about people**.

It's for **HR professionals, recruiters, hiring managers, people-operations teams and small-business owners**, in any country.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

![The employee lifecycle where AI can help: attract, select, onboard, develop, support and leave, with people deciding at every stage.](/lesson-images/ai-hr/lifecycle.svg)

#### 1. What you'll be able to do by the end

- Map where AI fits across hiring and employment, and which uses are high-risk.
- Write accurate, inclusive job adverts and outreach with AI help.
- Screen and interview with structured, job-related criteria and AI assistance, not AI decisions.
- Support onboarding, HR questions, learning and feedback with AI.
- Draft policies and analyse people data responsibly.
- Test AI tools for bias, protect employee privacy and involve staff.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No technical background needed |
| **Length** | About 12 hours: 4 weeks at about 3 hours a week |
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

**About the tools.** HR systems, applicant tracking systems and general AI assistants (such as Claude) offer AI features. The ideas in this course work with any of them; you can practise with a free AI assistant and made-up data.

**A running example.** You'll follow *Priya*, HR manager at *Brightwell Logistics*, a made-up 300-person logistics company based in Pune, India, with offices in Dubai and Rotterdam. You'll also meet *Tomasz*, an in-house recruiter at a made-up software company in Warsaw that hires across the EU.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | AI across the lifecycle; rules, risks and principles | About 1 hour 30 minutes |
| **2. Attracting candidates** | Job adverts; sourcing and outreach | About 2 hours |
| **3. Selecting fairly** | Screening applications; interviews and assessments | About 2 hours |
| **4. Supporting employees** | Onboarding and HR help; learning and feedback | About 2 hours |
| **5. Policies and analytics** | Policies and communications; people analytics | About 1 hour 30 minutes |
| **6. Responsible HR AI** | Bias audits; privacy, monitoring and workers' voice | About 1 hour 30 minutes |
| **7. Capstone and final test** | An HR AI plan, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 to 4 hours |
| **Week 2** | Modules 3 and 4 | 4 hours |
| **Week 3** | Modules 5 and 6 | 3 hours |
| **Week 4** | The capstone, revision and the final test | 2 hours |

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

- **A computer or tablet** with internet access.
- **A free AI assistant** account for practice.
- **Made-up or anonymised examples**: job descriptions, CVs and policies (never real candidates' data in unapproved tools).
- **A spreadsheet** for criteria, scoring and simple analysis.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** never put real candidates' or employees' personal data into tools your organisation hasn't approved; never let AI make a hiring, firing, pay or promotion decision on its own; and always be able to explain how a decision about a person was made.

#### 6. Related ReactJav courses

- [AI for Job Seekers and Career Growth](/courses/ai-for-job-seekers-and-career-growth): the candidate's side of AI in hiring.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): deeper governance and compliance.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): AI across a small business.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- For HR professionals, recruiters, managers and business owners in any country; no technical background needed.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 12 hours in total.
- Employment is a high-risk area for AI; several places regulate it strictly.
- Golden rules: approved tools only; no AI-only decisions about people; always explainable.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Create a free AI assistant account.
- Prepare made-up job descriptions and CVs for practice.
- Work through Modules 1 to 6, then write your HR AI plan and pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ahr_00_01',
          section_id: 'sec_ahr_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_pre_1',
              lesson_id: 'les_ahr_00_01',
              question: 'Why is AI in hiring treated as high-risk in places such as the EU?',
              options: [
                'Because job adverts must be printed on paper',
                'It affects people’s access to work and can discriminate',
                'Because recruiters dislike all forms of technology',
                'Because hiring software is always very expensive to buy',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_pre_2',
              lesson_id: 'les_ahr_00_01',
              question: 'Which job advert phrase may discourage some qualified applicants?',
              options: [
                '“Salary range and benefits listed below for this role”',
                '“Experience planning delivery routes for regional depots”',
                '“Young, energetic digital native wanted”',
                '“Hybrid working, two office days each week in Pune”',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_pre_3',
              lesson_id: 'les_ahr_00_01',
              question: 'What is the safest role for AI when screening CVs?',
              options: [
                'Guessing personality from candidates’ profile photos',
                'Ranking candidates by how similar they are to past hires',
                'Rejecting applicants automatically without any human review',
                'Helping people apply clear, job-related criteria',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_pre_4',
              lesson_id: 'les_ahr_00_01',
              question: 'What is a structured interview?',
              options: [
                'An interview where candidates pick their own questions',
                'The same job-related questions and scoring for every candidate',
                'A friendly chat with no plan that changes for each person',
                'An interview run entirely by an AI avatar with no humans',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_pre_5',
              lesson_id: 'les_ahr_00_01',
              question: 'An HR policy chatbot is asked about leave in Dubai. What should it use?',
              options: [
                'Whatever leave rules are most common around the world',
                'The Rotterdam policy, because it is the longest one',
                'The approved policy for the Dubai office',
                'Its own general knowledge of labour law in the region',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_ahr_pre_6',
              lesson_id: 'les_ahr_00_01',
              question: 'Why be careful with people analytics on very small teams?',
              options: [
                'Analytics are only allowed for teams over 1,000 people',
                'Spreadsheets cannot calculate averages for small groups',
                'Small teams never produce any useful information',
                'Results can identify individuals',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_ahr_pre_7',
              lesson_id: 'les_ahr_00_01',
              question: 'What does a bias audit of a screening tool check?',
              options: [
                'Whether outcomes differ unfairly between groups',
                'Whether recruiters enjoy using the tool every day',
                'Whether the tool’s interface uses attractive colours',
                'Whether the vendor’s office is close to yours',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_ahr_pre_8',
              lesson_id: 'les_ahr_00_01',
              question: 'Before introducing AI monitoring of staff, what is good practice?',
              options: [
                'Consult staff and be transparent about what is monitored',
                'Monitor everything possible in case it is useful later',
                'Install it quietly so behaviour does not change at all',
                'Let each manager decide privately what to track',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_01',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_ahr_01_01',
          section_id: 'sec_ahr_01',
          title: '1.1 AI across the employee lifecycle',
          type: 'article',
          summary: 'Where AI is used in HR, why employment is high-risk, key rules and assisting rather than deciding.',
          implementation_tip: 'The closer AI gets to deciding, the stronger the controls.',
          content: `### AI across the employee lifecycle

AI now appears in almost every HR task, from the first job advert to the exit interview. Some uses are low-risk helpers; others shape decisions about people's livelihoods. Knowing the difference is the foundation of this course.

#### 1. Where AI is used

| Stage | Common AI uses | Risk level |
|---|---|---|
| **Attract** | Drafting adverts, outreach messages, careers-site chat | Lower |
| **Select** | Screening, ranking, assessments, interview scheduling and notes | **High** |
| **Onboard** | Checklists, welcome packs, policy Q&A | Lower |
| **Develop** | Learning recommendations, feedback drafts, skills maps | Medium |
| **Support** | HR help desks, translations, policy drafting | Lower to medium |
| **Decide** | Promotions, pay, performance ratings, dismissals | **High** |

![Risk rises with influence over decisions: drafting text is lower risk, recommending is medium, and ranking, scoring or deciding about people is high risk.](/lesson-images/ai-hr/risk-layers.svg)

#### 2. Why employment is high-risk

Decisions about hiring, pay and dismissal affect income, careers and dignity. AI can repeat and scale historic discrimination (for example, a tool trained on past hires that were mostly men may learn to prefer men). Candidates often can't see or challenge automated decisions. For these reasons:

- The **EU AI Act** classifies AI used for recruitment, selection, promotion, task allocation, monitoring and termination as **high-risk**, with strict obligations for providers and employers using it.
- **New York City** requires independent **bias audits** and notices for automated employment decision tools used on candidates and employees in the city.
- **Data protection laws** in many countries restrict solely automated decisions with significant effects.
- **Anti-discrimination laws** almost everywhere apply to decisions whether or not AI was involved.

#### 3. Assist, don't decide

The safest pattern: AI **prepares** (drafts, summarises, organises, checks consistency) and **people decide**, using clear, job-related criteria, with records of how decisions were made.

![Comparison: AI assisting a recruiter by summarising applications against criteria and flagging gaps, versus AI deciding by auto-rejecting and ranking candidates without explanation.](/lesson-images/ai-hr/assist-vs-decide.svg)

> **Changes often (last checked December 2026).** Rules on AI in employment are being introduced and updated in many countries and cities. For the current details, see [the European Commission’s AI Act overview and your local employment regulator](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 4. Priya's inventory

Priya lists every AI feature in use at Brightwell. She finds four she didn't know about: the applicant tracking system ranks candidates by "match score"; a video tool offers "engagement analysis"; the learning platform recommends courses; and managers use a free chatbot to draft performance reviews. She marks the first two as high-risk and pauses the video analysis until it can be reviewed.

#### Your turn

1. List AI features used in HR at your organisation (or a made-up one), including features inside existing systems.
2. Place each on the risk layers.
3. Mark any use where AI ranks, scores or decides about people.
4. Note which rules might apply in each country where you hire.

> **Free route:** a spreadsheet inventory and the official pages are enough.

#### Official pages to bookmark

- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [New York City: automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- AI appears at every lifecycle stage; risk rises the closer AI gets to deciding about people.
- Employment AI is high-risk: it can scale discrimination and is hard to challenge.
- The EU AI Act treats employment AI as high-risk; New York City requires bias audits; data protection and anti-discrimination laws apply widely.
- Pattern: AI prepares, people decide with job-related criteria and records.

#### Words to know
- **Applicant tracking system (ATS):** software that manages job applications.
- **High-risk AI:** AI whose use can significantly affect people's rights or opportunities.
- **Automated employment decision tool:** software that substantially helps make hiring or promotion decisions.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ahr_01_02',
          section_id: 'sec_ahr_01',
          title: '1.2 Rules, risks and principles for HR AI',
          type: 'article',
          summary: 'Five risks, proxies and indirect discrimination, principles, risk registers and who to involve.',
          implementation_tip: 'Look for proxies in every rule.',
          content: `### Rules, risks and principles for HR AI

Before using AI in HR, you need a shared understanding of what can go wrong and the principles your organisation will follow. This lesson gives you a practical framework.

#### 1. Five main risks

![Five main risks of AI in HR: discrimination, opacity, privacy intrusion, inaccuracy and loss of trust.](/lesson-images/ai-hr/five-risks.svg)

#### 2. Discrimination can be indirect

AI doesn't need to see a person's gender, age or ethnicity to discriminate. **Proxies** can stand in for them: postcodes, school names, career gaps (often linked to caring responsibilities), hobbies, writing style or even typing speed. Under most anti-discrimination laws, a neutral-looking rule that disadvantages a protected group without good job-related reason can still be unlawful.

#### 3. Principles to adopt

Many international frameworks, such as the OECD AI Principles, share common ideas. For HR, a practical set is:

1. **Job-related:** criteria come from the real requirements of the role.
2. **Human decision:** a trained person makes and owns each decision about a person.
3. **Transparent:** candidates and staff know when and how AI is used.
4. **Tested:** tools are checked for accuracy and fairness before and during use.
5. **Minimal data:** only the data needed, kept only as long as needed.
6. **Challengeable:** people can ask for an explanation and a human review.

#### 4. A simple risk register

![A static risk register entry for an applicant ranking feature: purpose, data used, risks, controls, owner and review date, with bias audit flagged as not yet done.](/lesson-images/ai-hr/risk-register.svg)

For each AI use, record its purpose, data, risks, controls, owner and review date. This also helps meet legal duties such as impact assessments under data protection laws and obligations under the EU AI Act.

#### 5. Who needs to be involved

HR, legal or compliance, data protection, IT security, managers and, where they exist, **employee representatives** (trade unions or works councils). In some countries, consultation with works councils is legally required before introducing systems that monitor or evaluate staff.

> **Changes often (last checked December 2026).** Frameworks and laws on AI and employment continue to develop. For the current details, see [the OECD AI Principles and your national data protection regulator](https://oecd.ai/en/ai-principles).

#### 6. Tomasz's proxy check

Tomasz's company considered screening out CVs with "gaps over 12 months". Asked to check, Tomasz notes that gaps often reflect parental leave, illness or caring, which links to sex, disability and age. The rule is dropped; candidates are instead invited to explain gaps if they wish.

#### Your turn

1. For one AI use from Lesson 1.1, list how each of the five risks could appear.
2. Find two possible proxies in a made-up screening rule.
3. Write your organisation's six principles in your own words.
4. Complete a risk register entry for one AI use.

> **Free route:** a document or spreadsheet is enough for the register.

#### Official pages to bookmark

- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [ICO: automated decision-making and profiling](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/)`,
          lecture_notes: `#### Key points
- Five risks: discrimination, opacity, privacy, inaccuracy, trust.
- Proxies such as postcodes, gaps or schools can cause indirect discrimination.
- Principles: job-related, human decision, transparent, tested, minimal data, challengeable.
- Keep a risk register: purpose, data, risks, controls, owner, review date.
- Involve legal, data protection, IT, managers and employee representatives.

#### Words to know
- **Proxy:** a feature that indirectly reveals a protected characteristic.
- **Indirect discrimination:** a neutral rule that disadvantages a protected group without good reason.
- **Works council:** an elected body representing employees, common in parts of Europe.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_01_03',
          section_id: 'sec_ahr_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of HR AI foundations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_01',
              lesson_id: 'les_ahr_01_03',
              question: 'Which HR use of AI is highest risk?',
              options: [
                'Translating a published policy into another language',
                'Formatting an onboarding checklist into a table',
                'Ranking candidates for rejection',
                'Drafting a friendly welcome email for new starters',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_02',
              lesson_id: 'les_ahr_01_03',
              question: 'How does the EU AI Act treat AI used in recruitment?',
              options: [
                'As minimal risk with no rules for anyone to follow',
                'As banned completely in all EU member states',
                'As high-risk, with strict obligations',
                'As a matter only for the software vendor to handle',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_03',
              lesson_id: 'les_ahr_01_03',
              question: 'Which could be a proxy for a protected characteristic?',
              options: [
                'A forklift licence required for the role',
                'A long career gap',
                'Experience with the warehouse software listed in the job',
                'Fluency in the language the job is done in',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_04',
              lesson_id: 'les_ahr_01_03',
              question: 'What is the safest pattern for AI in HR decisions?',
              options: [
                'AI decides, and people only handle any complaints later',
                'People decide without records so AI is not blamed',
                'AI and people vote, and the majority wins each time',
                'AI prepares, people decide and record why',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_05',
              lesson_id: 'les_ahr_01_03',
              question: 'What belongs in an HR AI risk register?',
              options: [
                'Purpose, data, risks, controls, owner and review date',
                'A list of staff who dislike the new technology',
                'Only the vendor’s marketing claims about accuracy',
                'The price paid and the date of the invoice only',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_02',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 2: Attracting candidates',
      position: 3,
      lessons: [
        {
          id: 'les_ahr_02_01',
          section_id: 'sec_ahr_02',
          title: '2.1 Job adverts with AI',
          type: 'article',
          summary: 'Role facts, advert prompts, inclusive language, pay transparency and checking drafts.',
          implementation_tip: 'Only real requirements, never invented ones.',
          content: `### Job adverts with AI

A job advert is often a candidate's first contact with your organisation. AI can draft adverts quickly, but it can also copy biased language, invent requirements or promise things you don't offer. Use it to write **accurate, inclusive and clear** adverts.

#### 1. Start from the real job

Give the AI the facts, not just a job title:

- The **purpose** of the role and its main tasks.
- **Must-have** requirements (truly essential) and **nice-to-haves**.
- Location, working pattern, pay range and benefits.
- Team, reporting line and how success is measured.

Without these, AI fills gaps with generic or invented content ("rockstar", "fast-paced", "10 years' experience").

#### 2. A prompt for adverts

\`\`\`text
Write a job advert for the role below for candidates in [country].
Use plain, inclusive language. Avoid gender-coded words, age-coded phrases and jargon.
List no more than five must-have requirements, using only those I give you.
Include the pay range, location, working pattern and how to ask for adjustments.
Don't add requirements, benefits or claims that aren't in my notes.

Role notes:
[paste your notes]
\`\`\`

#### 3. Inclusive language

![Comparison of exclusive and inclusive advert wording: “digital native” becomes “confident using our routing software”; “ninja” becomes “experienced planner”; “10+ years” becomes the actual skills needed.](/lesson-images/ai-hr/advert-language.svg)

- Avoid age-coded phrases ("young", "recent graduate" unless it is a graduate scheme, "digital native").
- Watch gender-coded words; balance or replace them.
- Limit requirements to what's truly needed: long lists discourage people who meet most but not all.
- State how to request **adjustments** for disability, and that you welcome applicants from all backgrounds.
- Write for the reading level of your candidates, and translate where you hire in several languages.

#### 4. Pay and accuracy

Many places now require or encourage **pay transparency** in adverts. For example, an EU directive on pay transparency requires employers to give candidates information about starting pay or its range. Check the rules where you hire, and never let AI invent pay, benefits or conditions.

![A static advert review screen: title, pay range, location, must-haves, adjustments statement, and a flagged phrase “young and dynamic” for revision.](/lesson-images/ai-hr/advert-review.svg)

> **Changes often (last checked December 2026).** Pay transparency and advertising rules are changing in many countries. For the current details, see [the EU Pay Transparency Directive (official text) and your local employment authority](https://eur-lex.europa.eu/eli/dir/2023/970/oj).

#### 5. Priya's planner advert

Priya asks AI to draft a transport planner advert from her notes. The draft adds "MBA preferred" and "must thrive under pressure in a fast-paced environment". Neither came from her notes. She removes them, adds the pay range and an adjustments statement, and asks a Rotterdam colleague to check the Dutch version.

#### Your turn

1. Write role notes for a real or made-up job.
2. Use the prompt to draft an advert, then remove anything not in your notes.
3. Check for age- and gender-coded language and excess requirements.
4. Add pay, location, working pattern and an adjustments statement.

> **Free route:** a free AI assistant and your role notes are enough.

#### Official pages to bookmark

- [EU Pay Transparency Directive (official text)](https://eur-lex.europa.eu/eli/dir/2023/970/oj)
- [CIPD (people profession body)](https://www.cipd.org)
- [International Labour Organization](https://www.ilo.org)`,
          lecture_notes: `#### Key points
- Give AI the real job facts; otherwise it invents generic or excessive requirements.
- Prompt for plain, inclusive language and no added claims.
- Avoid age- and gender-coded language; limit must-haves; offer adjustments; translate where needed.
- Include pay information where required or expected; never let AI invent conditions.

#### Words to know
- **Must-have requirement:** essential to do the job from day one.
- **Coded language:** words that signal a preferred age, gender or background.
- **Reasonable adjustment:** a change that removes barriers for a disabled candidate or employee.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_02_02',
          section_id: 'sec_ahr_02',
          title: '2.2 Sourcing and outreach',
          type: 'article',
          summary: 'Widening the pool, responsible searching, honest outreach, avoiding similarity and candidate experience.',
          implementation_tip: 'Search by skills, not similarity.',
          content: `### Sourcing and outreach

Sourcing means finding potential candidates who haven't applied, then contacting them. AI can help search, summarise profiles and personalise messages. It also raises questions of privacy, accuracy and fairness.

#### 1. Widen the pool first

Before searching for individuals, ask where suitable people are and whether your usual channels reach them: different job boards, community groups, universities and colleges, returner programmes, disability employment services, and networks for under-represented groups. AI can help brainstorm channels for your role and country.

![A sourcing funnel: wide outreach through varied channels, a pool of interested people, a fair review against criteria, and conversations with shortlisted candidates.](/lesson-images/ai-hr/sourcing-funnel.svg)

#### 2. Searching responsibly

- Use **public, professional** information relevant to the job.
- Don't scrape personal social media or collect data people wouldn't expect a recruiter to use.
- Follow the terms of the platforms you use.
- In many countries, data protection law means you must tell people where you got their details when you first contact them, and let them opt out.

#### 3. Personalised outreach

AI can draft a message tailored to a person's public experience. Check every fact (AI often misreads profiles), keep it short, and be honest about the role.

![A static outreach message mockup: personalised opening based on the person’s public experience, honest role summary with pay range, where their details came from, and an easy opt-out.](/lesson-images/ai-hr/outreach-message.svg)

#### 4. Avoid narrowing by similarity

Tools that find "candidates like our best employees" can replicate the backgrounds of current staff. Search by **skills and experience required**, not similarity to existing people.

#### 5. Candidate experience

AI can also help with scheduling, reminders, status updates and answering questions about the process. Keep candidates informed: silence is the most common complaint about hiring.

> **Changes often (last checked December 2026).** Sourcing platforms’ rules and data protection guidance on recruitment change over time. For the current details, see [the official GDPR text (Article 14 covers informing people when data wasn’t collected from them)](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

#### 6. Tomasz's outreach rules

Tomasz writes rules for his team: search by skills, not by similarity; one personalised message and one follow-up at most; always say where details came from; record opt-outs. Response rates actually rise, and complaints drop to zero.

#### Your turn

1. List eight channels to reach a varied pool for a role.
2. Write sourcing rules covering data sources, notices and opt-outs.
3. Draft three outreach messages with AI and check every fact.
4. Plan automatic status updates for candidates.

> **Free route:** a free AI assistant and public channel research are enough.

#### Official pages to bookmark

- [General Data Protection Regulation (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [International Labour Organization](https://www.ilo.org)
- [CIPD (people profession body)](https://www.cipd.org)`,
          lecture_notes: `#### Key points
- Widen the pool with varied channels before searching individuals.
- Use public, professional, relevant data; follow platform terms; tell people where you got their details.
- Check AI-personalised messages for accuracy; be honest; offer opt-out.
- Search by skills, not similarity to current staff.
- Keep candidates informed throughout.

#### Words to know
- **Sourcing:** finding and contacting potential candidates.
- **Opt-out:** a person's choice not to be contacted again.
- **Candidate experience:** how candidates feel about your hiring process.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_02_03',
          section_id: 'sec_ahr_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of attracting candidates.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_06',
              lesson_id: 'les_ahr_02_03',
              question: 'Why give AI detailed role notes when drafting an advert?',
              options: [
                'Role notes are needed only for legal sign-off later',
                'Without them it invents generic or extra requirements',
                'Detailed notes make the advert appear longer online',
                'AI tools refuse to write anything without a full page',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_07',
              lesson_id: 'les_ahr_02_03',
              question: 'Which phrase is age-coded?',
              options: [
                '“Digital native”',
                '“Experience planning routes across several depots”',
                '“Able to communicate clearly with drivers and clients”',
                '“Confident using our routing and planning software”',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_08',
              lesson_id: 'les_ahr_02_03',
              question: 'What should you do if AI adds “MBA preferred” that wasn’t in your notes?',
              options: [
                'Keep it, since AI knows what good candidates usually have',
                'Move it into the pay section of the advert',
                'Make it a firm must-have to reduce the number of applicants',
                'Remove it',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_09',
              lesson_id: 'les_ahr_02_03',
              question: 'When contacting someone found online, what is good practice?',
              options: [
                'Contact their personal social accounts to be friendly',
                'Send weekly messages until they finally reply to you',
                'Say where you found their details and offer an opt-out',
                'Hide how you found them so the message feels warmer',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_10',
              lesson_id: 'les_ahr_02_03',
              question: 'Why avoid searching for “candidates like our best employees”?',
              options: [
                'It is the slowest possible way to search for people',
                'It can copy the backgrounds of current staff',
                'Best employees never want new colleagues to join',
                'It always finds too many candidates for the team to read',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_03',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 3: Selecting fairly',
      position: 4,
      lessons: [
        {
          id: 'les_ahr_03_01',
          section_id: 'sec_ahr_03',
          title: '3.1 Screening applications fairly',
          type: 'article',
          summary: 'Job-related criteria, AI as evidence finder, dangers, candidates using AI and checking outcomes.',
          implementation_tip: 'AI finds evidence; people decide.',
          content: `### Screening applications fairly

Screening is where AI is most tempting and most risky. Hundreds of applications arrive; AI could sort them in seconds. This lesson shows how to use AI to apply **your** criteria consistently, without handing it the decision.

#### 1. Decide the criteria first

Write a short list of **job-related criteria** from the advert's must-haves, each with what "meets" looks like. For example: "Experience planning routes for at least two depots: meets if the CV or answers describe planning across multiple sites."

![A fair screening flow: set criteria, AI summarises each application against them with evidence, a recruiter reviews every application, decisions are recorded, and outcomes are checked by group.](/lesson-images/ai-hr/screening-flow.svg)

#### 2. AI as an evidence finder

Instead of asking AI "Is this a good candidate?", ask it to **find evidence** for each criterion and quote it:

\`\`\`text
For each criterion below, quote the parts of the application that show evidence for it.
If there is no evidence, write "No evidence found". Don't score or rank the candidate.
Ignore name, age, gender, nationality, photos, address and anything not related to the criteria.
\`\`\`

The recruiter then reads the evidence (and the application) and decides.

![A static screening summary: each criterion with quoted evidence or “no evidence found”, and the recruiter’s own decision and reason at the bottom.](/lesson-images/ai-hr/evidence-summary.svg)

#### 3. Dangers to avoid

- **Auto-rejection** without human review.
- **"Match scores"** that nobody can explain, especially from tools trained on past hiring decisions.
- **Knock-out questions** that exclude people unnecessarily (for example, a rigid degree requirement).
- **Penalising** non-standard CVs: career changers, returners, people from other countries with different formats.
- **Detecting AI-written applications:** detection tools are unreliable and can unfairly flag non-native writers.

#### 4. Candidates using AI

Many candidates use AI to write CVs and cover letters. That's usually fine, and similar to using a friend's help. Focus on **verifiable evidence** and test skills later in the process, rather than trying to detect AI writing.

#### 5. Check outcomes

Track pass rates at each stage by group, where you lawfully collect diversity data (usually voluntary and kept separate from decisions). Large differences need investigation (Module 6).

> **Changes often (last checked December 2026).** Rules on automated screening, notices to candidates and bias audits are developing quickly. For the current details, see [New York City’s guidance on automated employment decision tools and your local regulator](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page).

#### 6. Tomasz's screening change

Tomasz's applicant tracking system showed a match score. He hides it at first review, uses evidence summaries instead, and reviews every application. Over three months, more career changers reach interview, and the hiring managers rate the shortlists as better.

#### Your turn

1. Write four job-related criteria with what "meets" looks like.
2. Use the evidence prompt on three made-up applications.
3. Make your own decision for each and record the reason.
4. Plan how you would track pass rates by group lawfully.

> **Free route:** use made-up applications and a free AI assistant; never real candidates’ data in unapproved tools.

#### Official pages to bookmark

- [New York City: automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [ICO: automated decision-making and profiling](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/)`,
          lecture_notes: `#### Key points
- Set job-related criteria first, with what "meets" looks like.
- Use AI to find and quote evidence, not to score or rank; people review every application.
- Avoid auto-rejection, unexplained match scores, unnecessary knock-outs, penalising non-standard CVs and AI-writing detection.
- Focus on verifiable evidence; check outcomes by group.

#### Words to know
- **Screening:** deciding which applications move forward.
- **Knock-out question:** an application question that automatically excludes some answers.
- **Pass rate:** share of candidates moving from one stage to the next.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_03_02',
          section_id: 'sec_ahr_03',
          title: '3.2 Interviews and assessments',
          type: 'article',
          summary: 'Structured interviews, scoring guides, AI note-taking, what to avoid and work samples.',
          implementation_tip: 'Same questions, same scoring, for everyone.',
          content: `### Interviews and assessments

Interviews are where hiring decisions are mostly made, and where bias often creeps in. AI can help design better interviews and take notes, but it should not judge candidates' faces, voices or emotions.

#### 1. Structured interviews

Research consistently shows **structured interviews** predict job performance better and are fairer than unstructured chats. Structure means: the same job-related questions for every candidate, a scoring guide for each question, and independent scoring by each interviewer before discussion.

![The structured interview cycle: job analysis, question bank, scoring guide, independent scoring, and calibrated discussion.](/lesson-images/ai-hr/structured-interview.svg)

AI can help **draft** question banks and scoring guides from the job description. People must check that questions are relevant, clear and free of bias.

#### 2. A scoring guide example

![A static scoring guide for one interview question about handling a delayed delivery, with descriptions of weak, adequate and strong answers.](/lesson-images/ai-hr/scoring-guide.svg)

#### 3. AI note-taking

AI transcription and summaries can free interviewers to listen. Rules:

- **Tell candidates** and get consent where required; offer an alternative.
- Check summaries against your own notes before scoring.
- Store recordings securely, for a set period, then delete.

#### 4. What to avoid

- **Emotion or facial analysis:** scientifically weak and potentially discriminatory. The EU AI Act **prohibits** AI emotion recognition in the workplace (with narrow medical and safety exceptions).
- **Voice or accent scoring**, which disadvantages people with accents or speech differences.
- **Unvalidated games or personality tests** claiming to predict performance.

#### 5. Skills assessments and candidates' AI use

Work-sample tasks (a realistic task from the job) are often fair and predictive. Decide and state whether candidates may use AI in a task, as they might on the job. Offer adjustments for disabled candidates.

> **Changes often (last checked December 2026).** Rules on emotion recognition, recording and assessments are developing in many places. For the current details, see [the European Commission’s AI Act overview (prohibited practices)](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 6. Priya's interview kit

Priya asks AI to draft eight questions and scoring guides for the planner role, then edits them with the hiring manager, removing one question about "culture fit" that couldn't be scored fairly. Interviewers score independently before discussing. Disagreements now prompt useful conversations about evidence rather than impressions.

#### Your turn

1. Draft five structured questions with AI for a role; edit them for relevance and fairness.
2. Write a scoring guide for each.
3. Write a candidate notice for AI note-taking.
4. Design one work-sample task and decide the rule on AI use.

> **Free route:** a free AI assistant and a document are enough to build a full interview kit.

#### Official pages to bookmark

- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [CIPD (people profession body)](https://www.cipd.org)
- [General Data Protection Regulation (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Structured interviews: same job-related questions, scoring guides, independent scoring.
- AI can draft questions and guides; people check relevance and fairness.
- AI note-taking needs notice, consent where required, checking and secure retention.
- Avoid emotion analysis (prohibited at work in the EU), voice scoring and unvalidated tests.
- Work samples are fair and predictive; state the AI rule; offer adjustments.

#### Words to know
- **Structured interview:** standard questions and scoring for every candidate.
- **Work sample:** a realistic task from the job used to assess skills.
- **Emotion recognition:** AI that claims to infer feelings from faces or voices.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_03_03',
          section_id: 'sec_ahr_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of fair selection.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_11',
              lesson_id: 'les_ahr_03_03',
              question: 'What should AI do when screening applications?',
              options: [
                'Quote evidence for each criterion',
                'Give each candidate a single overall score for ranking',
                'Guess each candidate’s personality from writing style',
                'Reject anyone below a match score automatically',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_12',
              lesson_id: 'les_ahr_03_03',
              question: 'Why avoid tools that detect AI-written applications?',
              options: [
                'They only work on applications written in English',
                'They are unreliable and can unfairly flag some writers',
                'Candidates are never allowed to use AI in any country',
                'They are always slower than reading every CV by hand',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_13',
              lesson_id: 'les_ahr_03_03',
              question: 'What makes an interview structured?',
              options: [
                'A relaxed conversation that follows the candidate’s interests',
                'Questions chosen on the day based on first impressions',
                'An interview where only the hiring manager asks questions',
                'Same questions and scoring guide for every candidate',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_14',
              lesson_id: 'les_ahr_03_03',
              question: 'What does the EU AI Act say about emotion recognition at work?',
              options: [
                'It is required for all video interviews in the EU',
                'It is allowed if the vendor says it is accurate',
                'It is prohibited, apart from narrow medical or safety uses',
                'It is encouraged as a fair way to assess candidates',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_15',
              lesson_id: 'les_ahr_03_03',
              question: 'An interview is recorded for AI notes. What is needed?',
              options: [
                'Keep recordings forever in case they are useful later',
                'Share recordings with all staff for training purposes',
                'Tell candidates, get consent where required and offer an alternative',
                'Nothing, because recordings are always allowed everywhere',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_04',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 4: Supporting employees',
      position: 5,
      lessons: [
        {
          id: 'les_ahr_04_01',
          section_id: 'sec_ahr_04',
          title: '4.1 Onboarding and the HR help desk',
          type: 'article',
          summary: 'AI-drafted onboarding plans, grounded country-aware assistants, privacy and access.',
          implementation_tip: 'Sensitive cases always go to a person.',
          content: `### Onboarding and the HR help desk

New starters have many questions, and HR teams answer the same ones again and again. AI can prepare tailored onboarding plans and answer policy questions instantly, if it is grounded in your **actual** policies for the **right** country.

#### 1. Onboarding plans

Give AI the role, team, location and start date, plus your standard onboarding checklist. It can draft a personalised first-month plan: accounts and equipment, introductions, training, first tasks and check-ins. The manager reviews and adjusts it.

![A static onboarding timeline for a new transport planner: before day one, day one, week one, week two and day thirty check-in.](/lesson-images/ai-hr/onboarding-timeline.svg)

#### 2. An HR policy assistant

An internal chatbot can answer questions like "How many days of annual leave do I have?" or "How do I claim travel expenses?" Design rules (similar to customer support):

- **Grounded** only in approved, current policies (Module 2 of most AI courses: retrieval from your documents).
- **Country-aware:** Brightwell's Pune, Dubai and Rotterdam staff have different laws, holidays and benefits.
- **Says when unsure** and hands over to HR.
- **Doesn't handle** sensitive cases: grievances, harassment, health, disciplinary matters, immigration status. These go straight to a person, confidentially.

![A static chat with an HR policy assistant: an employee asks about parental leave, the assistant answers from the Rotterdam policy with a link, and offers a confidential conversation with HR for personal circumstances.](/lesson-images/ai-hr/policy-bot.svg)

#### 3. Privacy in HR questions

Employees may share personal information in questions. Decide who can see chatbot conversations, how long they're kept, and tell staff clearly. Avoid using HR chat logs for other purposes (such as performance management).

#### 4. Accessibility and languages

Offer the assistant in the languages your staff use, make it accessible, and keep other ways to reach HR. Frontline workers without desks may need mobile or messaging access.

> **Changes often (last checked December 2026).** HR platforms’ AI assistants and onboarding features change often; employment laws differ by country and change. For the current details, see [the ILO’s resources on labour standards and your national labour authority](https://www.ilo.org).

#### 5. Priya's three-country assistant

Priya's first attempt mixed up holiday entitlements between India, the UAE and the Netherlands. She separates policies by location, tags each document with country and date, and makes the assistant ask where the employee is based when it isn't known. A legal check of 40 test questions finds no errors before launch.

#### Your turn

1. Draft an onboarding plan for a role with AI, then edit it as the manager would.
2. List 20 common HR questions and which policy answers each.
3. Write the assistant's scope, including topics that always go to a person.
4. Write a privacy notice for staff about the assistant.

> **Free route:** a free AI assistant with sample policies pasted in works for testing.

#### Official pages to bookmark

- [International Labour Organization](https://www.ilo.org)
- [CIPD (people profession body)](https://www.cipd.org)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)`,
          lecture_notes: `#### Key points
- AI drafts personalised onboarding plans; managers review.
- HR assistants: grounded, country-aware, say when unsure, never handle sensitive cases.
- Decide who sees HR chat logs and keep them for HR help only.
- Offer languages, accessibility and alternative routes to HR.

#### Words to know
- **Onboarding:** helping a new employee settle in and become effective.
- **Grievance:** a formal complaint by an employee.
- **Frontline worker:** an employee who works away from a desk.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_04_02',
          section_id: 'sec_ahr_04',
          title: '4.2 Learning, performance and feedback',
          type: 'article',
          summary: 'Skills maps, learning paths, role-play, behavioural feedback and decisions that stay with people.',
          implementation_tip: 'Specific behaviour, not labels.',
          content: `### Learning, performance and feedback

AI can personalise learning, help managers write clearer feedback and map skills across an organisation. It should support development conversations, not replace managers' judgment about people's performance.

#### 1. Learning with AI

- **Skills maps:** AI can help draft the skills each role needs and compare them with what people say they have.
- **Learning paths:** recommendations from your course library, matched to goals.
- **Practice:** AI role-play for difficult conversations, customer scenarios or language practice.
- **Content:** drafting quizzes, summaries and job aids (checked by experts).

![A personal learning loop: identify a skill gap, choose learning, practise with AI role-play, apply on the job, and get feedback from a manager.](/lesson-images/ai-hr/learning-loop.svg)

#### 2. Better feedback, written by people

Managers often struggle to write specific, balanced feedback. AI can help them **structure their own observations**, not invent them:

\`\`\`text
Help me write feedback from my notes below. Keep every example I give, and add none.
Use specific, behaviour-based language. Balance strengths and one or two areas to develop.
Avoid personality labels (e.g. "aggressive", "not a team player") and comments about age,
health, family or other personal characteristics.

My notes:
[paste]
\`\`\`

![Comparison of vague and specific feedback: “great attitude” becomes “stayed late to re-plan routes during the port strike”; “needs to communicate better” becomes “send drivers route changes before 7:00”.](/lesson-images/ai-hr/feedback-compare.svg)

#### 3. Where AI should not decide

Don't let AI **rate performance**, decide pay rises, promotions or dismissals, or rank employees from productivity data. These are high-risk under laws such as the EU AI Act, and AI can easily reflect unfair patterns (for example, penalising part-time workers or people on leave).

#### 4. Watch for bias in language

Research has found that feedback for women and men, or for people of different backgrounds, often uses different words for the same behaviour. AI tools can help **check** feedback for such patterns, as long as people make the final changes.

> **Changes often (last checked December 2026).** Learning platforms’ AI features and rules on AI in performance management are evolving. For the current details, see [the European Commission’s AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 5. Tomasz's role-play

Tomasz uses AI role-play to practise telling candidates they weren't selected: the AI plays a disappointed candidate. After five practice runs, his real calls are shorter, kinder and clearer about next steps.

#### Your turn

1. Draft a skills map for one role with AI; check it with someone in that role.
2. Use the feedback prompt on your own notes about a made-up employee.
3. Rewrite three vague comments as specific behavioural feedback.
4. List the performance decisions in your organisation that must stay with people.

> **Free route:** a free AI assistant is enough for role-play, skills maps and feedback drafting.

#### Official pages to bookmark

- [CIPD (people profession body)](https://www.cipd.org)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- AI supports learning: skills maps, learning paths, role-play practice, checked content.
- AI helps managers structure their own observations into specific, behavioural feedback.
- AI shouldn't rate performance or decide pay, promotion or dismissal.
- Check feedback language for bias patterns; people make final changes.

#### Words to know
- **Skills map:** a list of skills each role needs.
- **Behavioural feedback:** feedback about specific actions and their effects.
- **Role-play:** practising a conversation with someone (or AI) playing a part.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_04_03',
          section_id: 'sec_ahr_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of supporting employees.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_16',
              lesson_id: 'les_ahr_04_03',
              question: 'What should an HR assistant do when it doesn’t know an employee’s location?',
              options: [
                'Guess the location from the employee’s name',
                'Combine the most generous rules from every country',
                'Ask where they are based before answering',
                'Use the policy of the head office for everyone',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_17',
              lesson_id: 'les_ahr_04_03',
              question: 'Which topic should an HR chatbot pass straight to a person?',
              options: [
                'Where to find the holiday calendar for the year',
                'How to update a home address in the HR system',
                'How to submit a travel expense claim online',
                'A harassment complaint',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_18',
              lesson_id: 'les_ahr_04_03',
              question: 'How should AI help a manager write feedback?',
              options: [
                'Structure the manager’s own examples without adding new ones',
                'Invent examples so the review looks thorough',
                'Rate the employee from productivity data',
                'Copy feedback written for other employees',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_19',
              lesson_id: 'les_ahr_04_03',
              question: 'Which feedback is specific and behavioural?',
              options: [
                '“Sent drivers route changes before 7:00 every day”',
                '“Is very reliable and always tries hard”',
                '“Has a great attitude and is a real team player”',
                '“Needs to communicate much better with others”',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_20',
              lesson_id: 'les_ahr_04_03',
              question: 'Why shouldn’t AI rank employees for promotion from productivity data?',
              options: [
                'AI cannot read numbers from HR systems',
                'It can be unfair and is high-risk under laws such as the EU AI Act',
                'Productivity data is always too small to analyse',
                'Promotions are always decided by external auditors',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_05',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 5: Policies and analytics',
      position: 6,
      lessons: [
        {
          id: 'les_ahr_05_01',
          section_id: 'sec_ahr_05',
          title: '5.1 HR policies and communications',
          type: 'article',
          summary: 'Drafting policies, a staff AI use policy, sensitive communications and translation.',
          implementation_tip: 'AI drafts; experts review.',
          content: `### HR policies and communications

AI can speed up drafting policies, handbooks, letters and announcements, and translate them for staff in many countries. Because these documents carry legal weight, every draft needs expert review.

#### 1. Drafting policies

Give the AI your organisation's facts, the country, the purpose and existing policies to stay consistent with. Ask it to flag anything that may depend on local law. Then have HR and legal review.

![A policy drafting workflow: gather facts and country rules, AI drafts with flagged legal points, HR and legal review, staff consultation where needed, publish with version and date.](/lesson-images/ai-hr/policy-workflow.svg)

#### 2. An AI use policy for staff

Every organisation now needs a policy on how **employees** may use AI tools. Typical contents:

- **Approved tools** and how to request new ones.
- **Data rules:** what may never be entered (personal data, confidential information) into unapproved tools.
- **Checking:** staff are responsible for the accuracy of AI-assisted work.
- **Disclosure:** when to tell colleagues or customers that AI was used.
- **Prohibited uses:** for example, decisions about people without human review.
- **Support:** training, and who to ask.

![A static outline of a staff AI use policy: purpose, approved tools, data rules, checking, disclosure, prohibited uses, training and contacts, with version and owner.](/lesson-images/ai-hr/ai-policy-outline.svg)

#### 3. Sensitive communications

AI can help draft announcements about change, but some messages need especially careful human writing: redundancies, restructures, deaths of colleagues, serious incidents. Use AI for structure and clarity at most; write and check every word yourself, and never send such messages from an AI tool without review.

#### 4. Translation

Translate policies for staff who work in other languages. For legally important documents, have translations checked by a fluent speaker and, where required, use the language that local law requires. State which version prevails if versions differ.

> **Changes often (last checked December 2026).** Employment law, required policy content and official language rules differ by country and change. For the current details, see [the ILO’s resources and your national labour authority](https://www.ilo.org).

#### 5. Priya's AI policy

Priya drafts Brightwell's AI use policy with AI help, then reviews it with legal, IT and two employee representatives. The representatives ask for a clear statement that AI won't be used to monitor individual keystrokes; it is added. The policy is translated into Hindi, Marathi, Arabic and Dutch, each checked by a colleague.

#### Your turn

1. Draft an AI use policy for staff with AI help, using the outline.
2. Mark parts that depend on local law.
3. Rewrite one sensitive announcement yourself, using AI only for structure.
4. Plan translation and checking for your staff languages.

> **Free route:** a free AI assistant and the outline above are enough.

#### Official pages to bookmark

- [International Labour Organization](https://www.ilo.org)
- [CIPD (people profession body)](https://www.cipd.org)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- AI drafts policies from your facts and flags legal points; HR and legal review.
- Every organisation needs a staff AI use policy: tools, data rules, checking, disclosure, prohibited uses, training.
- Write sensitive communications yourself; AI for structure only.
- Translate with checks; follow language laws; state which version prevails.

#### Words to know
- **AI use policy:** rules for how staff may use AI tools.
- **Prevailing version:** the language version that applies if translations differ.
- **Employee representative:** someone chosen to speak for staff.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_05_02',
          section_id: 'sec_ahr_05',
          title: '5.2 People analytics with AI',
          type: 'article',
          summary: 'Action-led questions, survey themes, minimum group sizes, correlation and prediction.',
          implementation_tip: 'Protect anonymity in every report.',
          content: `### People analytics with AI

People analytics uses data about the workforce to understand issues like turnover, engagement and pay equity. AI makes analysis and summarising easier, but HR data is sensitive and easily misread.

#### 1. Good questions

Start with a question that leads to action: "Why are new drivers leaving in their first six months?", "Is there a gender pay gap in planning roles?", "What do staff say about workload in surveys?"

#### 2. Analysing survey comments

AI is good at grouping open-ended survey comments into themes and summarising them. Rules:

- Remove names and identifying details first.
- Check AI themes against a sample of comments.
- Report themes with counts and representative (anonymised) quotes.
- **Never** try to identify who wrote a comment.

![A bar chart of themes in 420 anonymous survey comments: workload 132, shift scheduling 96, pay 71, manager support 58, equipment 39, other 24.](/lesson-images/ai-hr/survey-themes.svg)

#### 3. Small numbers and anonymity

With small groups, results can identify individuals ("the only woman over 50 in the Dubai office"). Set a **minimum group size** (often 5 to 10) below which you don't report results.

![A static report screen applying a minimum group size: results shown for large teams, and “not reported, fewer than 7 people” for a small team.](/lesson-images/ai-hr/small-group-rule.svg)

#### 4. Correlation is not causation

AI will happily find patterns: "people who take fewer training courses leave sooner". That doesn't mean training prevents leaving; both might reflect a bad manager. Use analysis to ask better questions, then talk to people.

#### 5. Prediction and monitoring

Be very cautious with **predicting** individuals' behaviour (who will leave, who is a "flight risk"). It can become self-fulfilling, feel intrusive, and may be high-risk or restricted. Prefer team-level insights and improving conditions for everyone.

> **Changes often (last checked December 2026).** Rules on employee data, monitoring and AI analytics differ by country and are changing. For the current details, see [the official GDPR text and your national data protection regulator](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

#### 6. Priya's turnover question

Priya's analysis shows new drivers leave most often after four to eight weeks. AI themes from exit comments point to unpredictable shift schedules. Brightwell publishes rotas two weeks ahead; early turnover falls by a quarter over six months.

#### Your turn

1. Write one people-analytics question that would lead to action.
2. Group 50 made-up survey comments into themes with AI; check a sample.
3. Set a minimum group size and apply it to a made-up report.
4. Write two possible explanations for one correlation in your data.

> **Free route:** a spreadsheet and a free AI assistant with made-up or anonymised data are enough.

#### Official pages to bookmark

- [General Data Protection Regulation (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [ICO: automated decision-making and profiling](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Start with questions that lead to action.
- AI groups and summarises survey comments; anonymise first, check themes, never identify authors.
- Set a minimum group size for reporting.
- Correlation is not causation; use analysis to ask better questions.
- Avoid predicting individuals' behaviour; prefer team-level improvements.

#### Words to know
- **People analytics:** using workforce data to understand and improve work.
- **Minimum group size:** the smallest group for which results are reported.
- **Correlation:** two things varying together, not necessarily one causing the other.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_05_03',
          section_id: 'sec_ahr_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of policies and analytics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_21',
              lesson_id: 'les_ahr_05_03',
              question: 'What should HR do with an AI-drafted policy?',
              options: [
                'Translate it first, then decide whether to read it',
                'Send it to staff and wait for complaints to find errors',
                'Publish it at once, because AI knows the law in every country',
                'Have HR and legal review it before publishing',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_22',
              lesson_id: 'les_ahr_05_03',
              question: 'Which rule is most important in a staff AI use policy?',
              options: [
                'No personal or confidential data in unapproved tools',
                'Staff must use AI for every task they do each day',
                'AI-written work never needs to be checked',
                'Only managers may read the policy document',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_23',
              lesson_id: 'les_ahr_05_03',
              question: 'Why set a minimum group size for survey results?',
              options: [
                'Software cannot calculate averages below ten',
                'Small groups can reveal who said what',
                'Small groups always give the wrong answers',
                'Large groups are always happier than small ones',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_24',
              lesson_id: 'les_ahr_05_03',
              question: 'Analysis shows staff who take fewer courses leave sooner. What follows?',
              options: [
                'The data must be wrong and should be deleted',
                'Training definitely stops people leaving',
                'It’s a pattern to explore, not proof of cause',
                'Staff who leave should be blocked from training',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_25',
              lesson_id: 'les_ahr_05_03',
              question: 'Who should write a redundancy announcement?',
              options: [
                'An AI tool, sent automatically to save time',
                'A person, using AI for structure at most',
                'Nobody; announcements are not necessary',
                'The AI vendor, using its own templates',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_06',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 6: Responsible HR AI',
      position: 7,
      lessons: [
        {
          id: 'les_ahr_06_01',
          section_id: 'sec_ahr_06',
          title: '6.1 Bias audits and fairness testing',
          type: 'article',
          summary: 'Selection rates, the four-fifths rule, counterfactual and intersectional tests, vendors and documentation.',
          implementation_tip: 'Demand evidence, not claims.',
          content: `### Bias audits and fairness testing

If AI influences decisions about people, you must check whether it treats groups fairly, before using it and regularly afterwards. Some places, such as New York City, require independent bias audits for certain tools.

#### 1. Measuring adverse impact

A common first check compares **selection rates** between groups. The selection rate is the share of each group that passes a stage. One long-used rule of thumb (the "four-fifths rule", from US hiring guidance) flags concern when one group's rate is below 80% of the highest group's rate. It's a warning sign, not proof of discrimination, and small numbers make it unreliable.

![A bar chart of screening pass rates by group in a made-up audit: group A 42%, group B 40%, group C 29%, group D 38%. Group C is below four-fifths of the highest rate.](/lesson-images/ai-hr/selection-rates.svg)

#### 2. Other tests

- **Counterfactual tests:** change only a name, pronoun, age clue or university in otherwise identical applications. Does the AI's output change?
- **Error analysis by group:** where the tool makes mistakes, does it make more for some groups?
- **Feature review:** which inputs does the tool use? Are any proxies (Module 1)?
- **Intersectional checks:** results for combinations, such as older women, not just each group separately.

#### 3. Questions for vendors

![A static checklist of questions for HR AI vendors: what the tool does, training data, bias audit results, accuracy, explanations, data location, human review, and contract terms.](/lesson-images/ai-hr/vendor-questions.svg)

Don't accept "our AI is unbiased" without evidence. Remember that **you** usually remain responsible for discrimination in your decisions, whoever built the tool.

#### 4. When you find a problem

Stop or limit the tool's use, investigate the cause (data, features, design), fix and re-test, consider whether past candidates were affected, and document everything. Involve legal advice.

#### 5. Documentation

Keep records of each audit: date, method, data, results, actions and sign-off. Under the EU AI Act, employers using high-risk AI also have duties around human oversight, monitoring and record keeping.

> **Changes often (last checked December 2026).** Bias audit requirements and methods are developing across countries and cities. For the current details, see [New York City’s guidance on bias audits for automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page).

#### 6. Tomasz's counterfactual test

Tomasz creates 40 pairs of identical CVs, changing only the name (for example, typical Polish, Ukrainian and Nigerian names). The tool's match scores differ noticeably for some pairs. He reports it to the vendor and keeps the score hidden from recruiters until the vendor provides a fix and new audit results.

#### Your turn

1. Calculate selection rates and the four-fifths ratio for made-up data.
2. Design a counterfactual test with ten pairs of applications.
3. Write vendor questions for one tool you use or are considering.
4. Draft an audit record template.

> **Free route:** a spreadsheet and made-up applications are enough for every test.

#### Official pages to bookmark

- [New York City: automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)`,
          lecture_notes: `#### Key points
- Compare selection rates by group; the four-fifths rule is a warning sign, not proof.
- Use counterfactual tests, error analysis by group, feature review and intersectional checks.
- Demand evidence from vendors; you usually remain responsible.
- If you find a problem: stop or limit, investigate, fix, re-test, consider affected people, document.
- Keep audit records.

#### Words to know
- **Selection rate:** share of a group passing a stage.
- **Adverse impact:** a substantially lower selection rate for one group.
- **Counterfactual test:** changing one detail to see if the output changes.
- **Intersectional:** looking at combinations of characteristics.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_06_02',
          section_id: 'sec_ahr_06',
          title: '6.2 Privacy, monitoring and workers’ voice',
          type: 'article',
          summary: 'Employee data principles, the monitoring spectrum, consultation and explanations.',
          implementation_tip: 'Choose the least intrusive option that works.',
          content: `### Privacy, monitoring and workers' voice

Employers hold a lot of personal data about staff, and AI makes it easy to collect and analyse more. Workplace monitoring in particular can damage trust and break the law. This lesson covers how to protect employees' privacy and give them a voice.

#### 1. Employee data principles

- **Purpose:** collect data for a clear, legitimate purpose and use it only for that.
- **Necessity:** only what's needed; no "just in case" collection.
- **Transparency:** tell staff what's collected, why, and who sees it.
- **Security and retention:** protect it; delete it when no longer needed.
- **Rights:** staff can access their data and, in many places, object or ask for human review of automated decisions.

#### 2. Monitoring: a spectrum

![A spectrum of workplace monitoring from less to more intrusive: system security logs, aggregated team metrics, individual productivity tracking, keystroke and screen capture, and emotion or webcam analysis.](/lesson-images/ai-hr/monitoring-spectrum.svg)

The more intrusive the monitoring, the stronger the justification needed, and some forms are banned or restricted in many places (for example, emotion recognition at work under the EU AI Act). Before monitoring, assess whether it's necessary and proportionate, whether less intrusive options exist, and how staff will be told. A data protection impact assessment is often legally required.

#### 3. Workers' voice

Involve employees before introducing AI that affects them:

- **Consult** staff and, where they exist, trade unions or works councils (legally required in some countries).
- **Pilot** with volunteers and gather feedback.
- **Explain** decisions in plain language, including limits ("we won't use this to rate individuals").
- **Provide a route** to raise concerns and challenge decisions.

![A static consultation timeline: share the proposal, consult representatives, pilot with volunteers, review feedback and impact assessment, decide and communicate.](/lesson-images/ai-hr/consultation-plan.svg)

#### 4. Explanations and challenge

When AI informs a decision about someone, be ready to explain: what the AI did, what information was used, who decided, and how to ask for a review. Train managers to give these explanations.

> **Changes often (last checked December 2026).** Workplace monitoring and employee data rules vary widely and are being updated. For the current details, see [the official GDPR text and your national data protection regulator’s employment guidance](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

#### 5. Priya's monitoring decision

A manager proposes software that tracks planners' mouse activity. Priya runs an impact assessment with IT and employee representatives: the stated goal (spotting overloaded planners) can be met with team-level workload data from the routing system. The tracking software isn't adopted, and workload dashboards are shared openly with the team.

#### Your turn

1. List the employee data your AI tools use and check each against the five principles.
2. Place three proposed monitoring tools on the spectrum and judge proportionality.
3. Draft a consultation plan for introducing one AI tool.
4. Write a plain-language explanation of one AI-assisted HR process.

> **Free route:** this lesson needs planning and the official pages; no tools required.

#### Official pages to bookmark

- [General Data Protection Regulation (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [ICO: automated decision-making and profiling](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/)
- [International Labour Organization](https://www.ilo.org)`,
          lecture_notes: `#### Key points
- Employee data: purpose, necessity, transparency, security and retention, rights.
- Monitoring ranges from security logs to webcam analysis; more intrusive needs stronger justification; some is banned.
- Assess necessity and proportionality; impact assessments are often required.
- Consult staff and representatives, pilot, explain limits, provide challenge routes.
- Be ready to explain AI-assisted decisions.

#### Words to know
- **Proportionate:** no more intrusive than needed for a legitimate aim.
- **DPIA:** data protection impact assessment.
- **Workers' voice:** employees' ability to influence decisions that affect them.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_06_03',
          section_id: 'sec_ahr_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of responsible HR AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahr_26',
              lesson_id: 'les_ahr_06_03',
              question: 'One group’s pass rate is 30% and the highest is 45%. What does the four-fifths rule suggest?',
              options: [
                'That the higher group should be screened harder',
                'Proof that the tool is unlawful in every country',
                'A warning sign worth investigating',
                'Nothing, because the rule only applies to pay',
              ],
              position: 1,
            },
            {
              id: 'q_ahr_27',
              lesson_id: 'les_ahr_06_03',
              question: 'What is a counterfactual test?',
              options: [
                'Asking the vendor whether their tool is fair',
                'Comparing two different vendors’ prices',
                'Changing one detail, such as a name, to see if output changes',
                'Testing the tool only on last year’s hires',
              ],
              position: 2,
            },
            {
              id: 'q_ahr_28',
              lesson_id: 'les_ahr_06_03',
              question: 'A vendor says its tool is “unbiased”. What should you do?',
              options: [
                'Ask for independent audit evidence by group',
                'Accept the claim, since vendors are responsible',
                'Assume all tools are biased and use none ever',
                'Stop asking questions to keep the relationship good',
              ],
              position: 3,
            },
            {
              id: 'q_ahr_29',
              lesson_id: 'les_ahr_06_03',
              question: 'Which monitoring is most intrusive?',
              options: [
                'Monthly totals of completed deliveries',
                'Webcam or emotion analysis',
                'Team-level workload figures from the routing system',
                'Security logs for company systems',
              ],
              position: 4,
            },
            {
              id: 'q_ahr_30',
              lesson_id: 'les_ahr_06_03',
              question: 'What should happen before introducing AI that affects staff?',
              options: [
                'Announce it after it has run for a year',
                'Install it quietly to avoid influencing behaviour',
                'Ask only senior managers for their opinions',
                'Consult staff and representatives and explain the limits',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahr_07',
      course_id: 'crs_ai_hr_recruitment_38',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_ahr_07_01',
          section_id: 'sec_ahr_07',
          title: '7.1 Capstone: an HR AI plan',
          type: 'article',
          summary: 'Write a complete plan for useful, fair, lawful and trusted AI in HR.',
          implementation_tip: 'Keep people deciding about people.',
          content: `### Capstone: an HR AI plan

Bring the course together by writing a plan to use AI in HR for a real or realistic organisation: useful, fair, lawful and trusted.

![The capstone plan: inventory and risks, attracting candidates, fair selection, supporting employees, policies and analytics, and responsible safeguards.](/lesson-images/ai-hr/capstone-plan.svg)

#### 1. Requirements

1. **Inventory and risk register:** every AI use, its risk level and an entry for each high-risk use (Module 1).
2. **Principles:** your six principles, adapted to your organisation (Module 1).
3. **Advert:** one inclusive, accurate advert drafted with AI and checked (Module 2).
4. **Sourcing rules:** channels, data sources, notices and opt-outs (Module 2).
5. **Screening design:** criteria, evidence prompt and decision records (Module 3).
6. **Interview kit:** structured questions, scoring guides, note-taking notice and a work sample (Module 3).
7. **Employee support:** onboarding plan and HR assistant scope (Module 4).
8. **Policy and analytics:** a staff AI use policy and one people-analytics question with method (Module 5).
9. **Bias audit plan:** selection-rate checks, a counterfactual test and vendor questions (Module 6).
10. **Privacy and voice:** monitoring stance, consultation plan and an explanation for staff (Module 6).

> **Free route:** a free AI assistant, documents and a spreadsheet with made-up data are enough.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Fairness** | Job-related criteria, audits, intersectional checks |
| **Human decisions** | People decide and record why |
| **Transparency** | Candidates and staff know how AI is used |
| **Lawfulness** | Local rules identified and addressed |
| **Privacy** | Minimal data, proportionate monitoring |
| **Trust** | Staff consulted, concerns heard |

#### 3. Share it (optional)

Share your principles and interview kit (no personal data) in the lesson's **Q&A** tab, and give feedback on another learner's plan.

#### Your turn

Write your plan. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: inventory, principles, advert, sourcing, screening, interviews, support, policy and analytics, audits, privacy and voice.
- Strong plans keep people deciding, test for fairness and earn trust.

#### Your checklist
- Inventory, register and principles done.
- Hiring materials drafted and checked.
- Support, policy and analytics planned.
- Audit, privacy and consultation plans written.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahr_07_02',
          section_id: 'sec_ahr_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, attract, select, support, policies and analytics, responsible HR AI.](/lesson-images/ai-hr/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** AI at every lifecycle stage; risk rises with influence over decisions; employment AI is high-risk (EU AI Act), with bias audits in New York City and data protection and anti-discrimination laws widely; AI prepares, people decide. Five risks; proxies and indirect discrimination; six principles; risk registers; involve representatives.

**Module 2: Attracting.** Real role facts; inclusive language; limited must-haves; adjustments; pay transparency; no invented claims. Varied channels; responsible searching; telling people where details came from; opt-outs; search by skills not similarity; keep candidates informed.

**Module 3: Selecting.** Job-related criteria; AI quotes evidence, people decide; avoid auto-rejection, opaque scores, unnecessary knock-outs and AI-writing detection; check outcomes. Structured interviews with scoring guides; consent for AI notes; no emotion analysis (prohibited at work in the EU); work samples; adjustments.

**Module 4: Supporting.** AI-drafted onboarding plans; grounded, country-aware HR assistants; sensitive cases to people; privacy of HR chats. Learning paths and role-play; managers' own examples structured into behavioural feedback; no AI performance ratings or pay decisions.

**Module 5: Policies and analytics.** AI drafts, experts review; staff AI use policy; sensitive messages written by people; checked translations. Action-led questions; anonymised survey themes; minimum group sizes; correlation is not causation; avoid individual predictions.

**Module 6: Responsible HR AI.** Selection rates and the four-fifths warning sign; counterfactual, error, feature and intersectional checks; vendor evidence; documented audits. Employee data principles; monitoring spectrum and proportionality; consultation; explanations and challenge.

#### 2. Ten questions to test yourself

1. Why is AI in employment treated as high-risk?
2. Give two examples of proxies for protected characteristics.
3. What should you give AI before it drafts a job advert?
4. What must you tell someone you contact through sourcing?
5. How should AI be used in screening applications?
6. What makes an interview structured?
7. Which topics should an HR assistant never handle itself?
8. Why set a minimum group size in people analytics?
9. What is the four-fifths rule, and what are its limits?
10. What makes workplace monitoring proportionate?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: job-related criteria, people decide, transparency, testing, minimal data, challenge.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** your employment and data protection regulators, updates on the EU AI Act and local AI hiring laws, and professional bodies for HR.
- **Next steps at ReactJav:** [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection), [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals) and [AI for Job Seekers and Career Growth](/courses/ai-for-job-seekers-and-career-growth).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, attracting, selecting, supporting, policies and analytics, responsible HR AI.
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
