import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced AI for Students and Researchers: Research Design, Evidence and Responsible AI in Scholarship. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_STUDENTS_ADVANCED_COURSE: Course = {
  id: 'crs_ai_students_advanced_84',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced AI for Students and Researchers: Research Design, Evidence and Responsible AI in Scholarship',
  slug: 'advanced-ai-for-students-and-researchers',
  description: 'For postgraduate students and early-career researchers ready to use AI across a whole research project. Write focused research questions and choose a study design; plan a protocol and follow your institution’s AI rules; run a systematic search and test whether AI screening misses studies; appraise and combine evidence; work out a sample size; analyse data with confidence intervals and avoid false findings; code interviews with AI and check agreement; handle ethics approval and research data protection; write and disclose AI use properly; verify every citation and avoid predatory journals; keep a reproducible workflow; and plan a grant budget. Ends with a research proposal and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Advanced',
  outcome_hook: 'Run a research project with AI, rigour and integrity your supervisors and reviewers will trust.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Research Questions & Study Design',
    'Protocols, Pre-registration & AI Rules',
    'Systematic Searching & AI Screening',
    'Appraising & Combining Evidence',
    'Sample Size, Confidence Intervals & p-values',
    'Qualitative Coding with AI',
    'Research Ethics & Data Protection',
    'Writing, Citations & Publishing with Integrity',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/advanced-ai-for-students-and-researchers.svg',
  is_published: true,
  created_at: '2027-01-22T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_students_advanced_84',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_r3_00',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_r3_00_00',
          section_id: 'sec_r3_00',
          title: 'Course guide: Advanced AI for Students and Researchers',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start your research proposal file now; each lesson adds a page.',
          content: `### Welcome to Advanced AI for Students and Researchers

In [AI for Students and Researchers](/courses/ai-for-students-and-researchers) you learned to use AI for studying, writing, finding and checking sources, reading papers, simple data analysis and disclosure, within your institution's rules.

This **advanced** course is for **running a whole research project with AI and rigour**: designing the study, searching and combining evidence systematically, working out sample sizes, analysing data honestly, coding interviews, handling ethics and data protection, writing and publishing with integrity, and planning the money.

![From the beginner course to the advanced course: literature searches with AI become systematic searches with tested AI screening; reading papers becomes appraising and combining evidence; help with data analysis becomes sample sizes and confidence intervals; disclosure becomes ethics approval, data protection and publishing with integrity.](/lesson-images/advanced-ai-for-students-and-researchers/basic-to-advanced.svg)

#### 1. What you'll be able to do by the end

- Write a focused **research question** and choose a fitting **study design**.
- Plan a **protocol**, consider **pre-registration** and follow your institution's **AI rules**.
- Run a **systematic search** and test whether **AI screening** misses studies.
- **Appraise** studies and **combine** their findings.
- Work out a **sample size**, report **confidence intervals** and avoid **false findings**.
- **Code interviews** with AI help and check **agreement**.
- Get **ethics approval** and protect **research data**.
- **Write** and **disclose** AI use properly, **verify citations** and avoid **predatory journals**.
- Keep a **reproducible workflow** and plan a **grant budget**.
- Bring it together in a **research proposal**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. AI for Students and Researchers, or experience of a research project |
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

**What you should know first.** You should have written at least one essay or project with references, and used an AI assistant for study. You should know that AI can be confidently wrong, and can invent sources. No coding is needed; every calculation is shown step by step, and a spreadsheet or a free calculator is enough.

**A running example.** In the beginner course you met **Amara**, a second-year nursing student in Nairobi. Three years later she's a **registered nurse** studying part-time for a **Master of Public Health**:

| | Then | Now |
|---|---|---|
| **Study** | Nursing degree, year two | Master of Public Health, part-time |
| **Work** | Student placements | Registered nurse at a county hospital |
| **Writing** | Her first literature-based essay | A **dissertation**: a real study with participants |
| **Topic** | Exam revision | **Undiagnosed high blood pressure** among adults at community health outreach days |

(Amara, her university, her supervisor and her study are made up for teaching. Money is in Kenyan shillings, written KSh.)

**Rules in this course.** Amara studies in Kenya, so you'll meet research ethics committees, the national research licence from **NACOSTI**, and the **Data Protection Act, 2019**, overseen by the Office of the Data Protection Commissioner. You'll also use international guidance such as **PRISMA** for reviews and **ICMJE** for authorship. Rules differ by country and institution; always check yours.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Designing research** | Research questions and study designs; protocols and AI rules | About 2 hours |
| **2. Evidence** | Systematic searching and AI screening; appraising and combining studies | About 2 hours |
| **3. Numbers** | Sample size; confidence intervals, p-values and false findings | About 2 hours |
| **4. People and data** | Coding interviews with AI; ethics approval and data protection | About 2 hours |
| **5. Writing and publishing** | Writing and disclosing AI use; citations and journals | About 2 hours |
| **6. Workflow and funding** | Reproducible workflow; grants and sharing results | About 2 hours |
| **7. Capstone and final test** | A research proposal, then revision | About 3 hours |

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
- An AI assistant your institution allows. A free plan is enough to follow along; **never paste participants' personal data, unpublished data or confidential documents into an unapproved tool**.
- Ideally, your own research topic, and access to your library's databases.
- A free reference manager such as Zotero.
- A document for your **research proposal file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** every lesson can be followed with a free AI assistant, free databases such as PubMed, a free reference manager and the free official guidance linked in each lesson.

#### 6. Related ReactJav courses

- [AI for Students and Researchers](/courses/ai-for-students-and-researchers): the beginner course.
- [Python for Data Analysis](/courses/python-for-data-analysis): analysing research data with code.
- [Excel and Google Sheets Level 2](/courses/excel-and-google-sheets-level-2): spreadsheet analysis.
- [Business Communication and Presentations with AI](/courses/business-communication-and-presentations): presenting your findings.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- This course is about running a whole research project with AI and rigour: design, evidence, numbers, interviews, ethics, writing, citations, workflow and funding.
- You need the beginner course or research experience; no coding is needed.
- The running example is Amara, a registered nurse in Nairobi studying for a Master of Public Health, researching undiagnosed high blood pressure at community health outreach days.
- Kenyan rules apply: ethics committees, the NACOSTI research licence and the Data Protection Act, 2019; check your own country and institution.

#### Words to know
- **Dissertation:** a long piece of original research written for a degree.
- **Supervisor:** the academic who guides a student’s research.
- **Research proposal file:** the document you build through the course, ending in the capstone.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_r3_00_01',
          section_id: 'sec_r3_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_pre_1',
              lesson_id: 'les_r3_00_01',
              question: 'What makes a research question good?',
              options: [
                'It copies a question from a famous published paper exactly, because that proves the question is worth asking again',
                'It uses as many technical words as possible, so that examiners and supervisors can see how much the student has read',
                'It is focused, answerable with the time and resources you have, and matters to someone',
                'It is as broad as possible',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_r3_pre_2',
              lesson_id: 'les_r3_00_01',
              question: 'What does PRISMA help researchers do?',
              options: [
                'Write the abstract automatically',
                'Calculate the sample size for a survey, including an allowance for people who refuse to take part in the study',
                'Choose which journal will accept a review fastest, based on the number of studies included and the review topic',
                'Report systematic reviews clearly, including how studies were found and selected',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_r3_pre_3',
              lesson_id: 'les_r3_00_01',
              question: 'An AI tool screens studies for a review. What should you check?',
              options: [
                'How fast it is',
                'Whether it agrees with the abstracts’ own conclusions, because a tool that disagrees with authors is probably not reliable',
                'Whether its summaries are well written and pleasant to read, because clear summaries usually mean the screening is accurate',
                'How many relevant studies it misses, compared with careful human screening',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_r3_pre_4',
              lesson_id: 'les_r3_00_01',
              question: 'Why work out a sample size before collecting data?',
              options: [
                'Because ethics committees charge their fees by the number of participants, so the budget must be fixed before you apply',
                'To make the study look bigger',
                'So the study is large enough to answer the question with useful precision',
                'So the AI tool knows how many rows to expect, because analysis software can’t work if the number of rows changes later',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_r3_pre_5',
              lesson_id: 'les_r3_00_01',
              question: 'What does a 95% confidence interval show?',
              options: [
                'The chance that the study was done correctly, with 95% meaning only a small risk of a mistake in the methods',
                'A range of plausible values for the true result, given the data',
                'The exact true value',
                'That 95% of the people in the study had the condition, and the remaining 5% were healthy or had missing results',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_r3_pre_6',
              lesson_id: 'les_r3_00_01',
              question: 'Can you put interview recordings with participants’ names into a public AI tool?',
              options: [
                'Yes, if the tool is popular',
                'No; participant data must stay in approved, secure systems',
                'Yes, as long as you delete the recordings from the tool once the transcripts have been downloaded to your computer',
                'Yes, if participants agreed to be recorded, because consent to recording also covers any tool you choose to use later',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_r3_pre_7',
              lesson_id: 'les_r3_00_01',
              question: 'Can an AI tool be listed as an author of a research paper?',
              options: [
                'No; authors must take responsibility for the work, which AI cannot do',
                'Only in open-access journals, because their authorship rules are looser than those of journals that charge readers',
                'Yes, as the last author',
                'Yes, if it wrote most of the text, because authorship should reflect who did the most writing on the manuscript',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_r3_pre_8',
              lesson_id: 'les_r3_00_01',
              question: 'An AI assistant gives you a reference that looks perfect. What should you do?',
              options: [
                'Find the paper itself and check it exists and says what is claimed',
                'Ask the same AI assistant whether the reference is real, and use it if the assistant confirms it in a second answer',
                'Use it, because it looks perfect',
                'Use it if the journal name sounds familiar and the year is recent, because invented references usually look odd',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_01',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 1: Designing research',
      position: 2,
      lessons: [
        {
          id: 'les_r3_01_01',
          section_id: 'sec_r3_01',
          title: '1.1 Research questions and study designs',
          type: 'article',
          summary: 'From topic to question, FINER, PICO and choosing a design.',
          implementation_tip: 'A topic is not a question.',
          content: `### Research questions and study designs

Amara's first idea for her dissertation was "AI and hypertension in Kenya". Her supervisor, Dr Wanjiku, sent it back with one line: "That's a library, not a question." A good research project starts with a **focused question** and the **design** that can answer it.

#### 1. From topic to question

Amara narrows it step by step:

![Narrowing a topic to a question: from hypertension in Kenya, to undiagnosed hypertension in adults, to adults aged 30 and over at community outreach days in two Nairobi sub-counties, to a final question about how common undiagnosed high blood pressure is and what stops people following up.](/lesson-images/advanced-ai-for-students-and-researchers/narrowing.svg)

Her question: **"Among adults aged 30 and over attending community health outreach days in two Nairobi sub-counties, how common is undiagnosed high blood pressure, and what stops people from attending follow-up?"**

#### 2. Checking the question: FINER

A widely used check asks whether a question is **FINER**:

| Letter | Question | Amara's answer |
|---|---|---|
| **F**easible | Can I do it with my time, money and skills? | Yes: 12 months, part-time, a small grant |
| **I**nteresting | Does it matter to me and others? | Yes: to clinics planning outreach |
| **N**ovel | Does it add something new? | Little local data on follow-up barriers |
| **E**thical | Can it be done without harm? | Yes, with consent and referral for high readings |
| **R**elevant | Will it change practice or policy? | It could shape follow-up services |

For questions about treatments, many researchers use **PICO**: **P**opulation, **I**ntervention, **C**omparison, **O**utcome.

#### 3. Matching question to design

Different questions need different designs:

![Study designs and the questions they answer: a cross-sectional survey asks how common something is now; a cohort study follows people over time to see what happens; a randomised controlled trial tests whether an intervention causes a change; qualitative interviews explore why and how; and a systematic review combines all the studies on a question.](/lesson-images/advanced-ai-for-students-and-researchers/designs.svg)

Amara's question has two parts, so she uses **mixed methods**:

- A **cross-sectional survey** with blood pressure measurements for "how common?".
- **Qualitative interviews** with people found to have high readings, for "what stops follow-up?".

A cross-sectional survey **can't** show cause. If people with high readings are more often unemployed, that doesn't prove unemployment causes high blood pressure. Amara will write "associated with", never "caused by".

#### 4. Where AI helps, and where it doesn't

- **Helps:** suggesting ways to narrow a topic, checking a question against FINER or PICO, and explaining designs.
- **Helps:** playing a sceptical examiner: "What's the weakest part of this question?"
- **Doesn't:** deciding what's **novel**. AI can't reliably tell you what has already been published; only a proper search can (Module 2).

#### 5. Try it yourself

1. Write your topic, then narrow it in three steps to a question.
2. Check it with FINER (or PICO for treatment questions).
3. Choose the design, or designs, that can answer it.
4. Write one sentence on what your design **can't** show.

#### 6. Learn more

- [EQUATOR Network: reporting guidelines](https://www.equator-network.org/): guidelines for every main study design
- [STROBE: reporting observational studies](https://www.strobe-statement.org/): for cross-sectional and cohort studies
- [WHO: Hypertension fact sheet](https://www.who.int/news-room/fact-sheets/detail/hypertension): background on Amara’s topic`,
          lecture_notes: `#### Key points
- A topic is not a question: narrow it step by step to a focused, answerable question.
- FINER: feasible, interesting, novel, ethical, relevant. PICO for treatment questions: population, intervention, comparison, outcome.
- Designs: cross-sectional (how common), cohort (over time), randomised trial (cause), qualitative (why and how), systematic review (all studies).
- Amara uses mixed methods: a survey with blood pressure measurements and interviews about follow-up.
- Cross-sectional studies show association, not cause. AI helps narrow and critique; it can’t judge novelty without a proper search.

#### Words to know
- **Research question:** the specific question a study is designed to answer.
- **Study design:** the overall plan for collecting and analysing data.
- **Cross-sectional study:** a study that measures things at one point in time.
- **Mixed methods:** combining numbers (quantitative) and words (qualitative) in one study.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_r3_01_02',
          section_id: 'sec_r3_01',
          title: '1.2 Protocols, pre-registration and AI rules',
          type: 'article',
          summary: 'What goes in a protocol, pre-registration, timelines and AI policies.',
          implementation_tip: 'Plan analyses before you see the data.',
          content: `### Protocols, pre-registration and AI rules

Before collecting any data, Amara writes a **protocol**: a detailed plan that her supervisor, the ethics committee and, later, readers can check. It's also where she decides how she'll use AI.

#### 1. What goes in a protocol

![The parts of a research protocol in layers: background and question; design and setting; participants and sample size; measurements and data collection; analysis plan; ethics and data protection; timeline and budget.](/lesson-images/advanced-ai-for-students-and-researchers/protocol.svg)

The **analysis plan** matters most for honesty. If Amara decides in advance which comparisons she'll make, she can't be accused of hunting through the data for anything that looks interesting (Lesson 3.2).

#### 2. Pre-registration

**Pre-registration** means publishing your plan, with a date, before you collect data, on a site such as the **Open Science Framework (OSF)**. Trials must usually be registered in a trial registry. For a survey like Amara's it's optional, but it:

- shows reviewers that her main analyses were planned in advance;
- protects her if results are disappointing: a well-planned study with a "nothing found" result is still worth reporting.

Changes are allowed; they're just recorded with a reason.

#### 3. The timeline

![Amara’s 12-month dissertation timeline: protocol and ethics approval in months 1 to 3; the systematic search runs alongside in months 2 to 4; data collection in months 4 to 6; interviews in months 6 and 7; analysis in months 7 to 9; writing in months 8 to 11; and submission in month 12. Ethics approval, data collection and submission are fixed deadlines.](/lesson-images/advanced-ai-for-students-and-researchers/timeline.svg)

Ethics approval often takes **longer than students expect**. Nothing involving participants can start until it's granted (Lesson 4.2).

#### 4. Your institution's AI rules

Amara's university has an AI policy. Like many, it sorts uses into groups:

| Use | Allowed? |
|---|---|
| Explaining methods, brainstorming, checking grammar | Yes; keep a note |
| Help writing analysis code | Yes, if you understand and check every line |
| Summarising papers you've also read | Yes; check the summary against the paper |
| Writing sections of the dissertation for you | No: that's not your work |
| Uploading participant data or unpublished results to public tools | No |

Policies differ between universities, departments and even individual assessments, and they change. **Read yours**, and when in doubt, ask your supervisor **in writing**.

#### 5. Keep an AI log

Amara keeps a simple **AI use log**: date, tool, what she asked, what she used, and what she checked. It takes two minutes a day and makes the disclosure statement easy to write (Lesson 5.1).

#### 6. Try it yourself

1. Draft your protocol headings and fill in the question, design and analysis plan.
2. Decide whether to pre-register, and where.
3. Build a 12-month timeline with fixed deadlines marked.
4. Find your institution's AI policy and start an AI use log.

#### 7. Learn more

- [Center for Open Science: Preregistration](https://www.cos.io/initiatives/prereg): why and how to pre-register
- [Open Science Framework](https://osf.io/): free registration and project storage
- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)`,
          lecture_notes: `#### Key points
- A protocol covers background, design, participants and sample size, measurements, analysis plan, ethics and data protection, timeline and budget.
- Plan analyses in advance; pre-registration (for example on OSF) records the plan with a date; changes are allowed with reasons.
- Amara’s 12 months: protocol and ethics (months 1–3), search, data collection (4–6), interviews, analysis, writing, submission (month 12).
- Ethics approval often takes longer than expected; nothing with participants starts before it.
- Follow your institution’s AI policy, ask in writing when unsure, and keep an AI use log.

#### Words to know
- **Protocol:** a detailed written plan for a study.
- **Pre-registration:** publishing a dated study plan before collecting data.
- **Analysis plan:** the analyses you decide in advance to run.
- **AI use log:** a record of how you used AI tools and what you checked.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_01_03',
          section_id: 'sec_r3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_01',
              lesson_id: 'les_r3_01_03',
              question: 'Amara’s first idea was “AI and hypertension in Kenya”. What was the problem with it?',
              options: [
                'It was too short to be a title',
                'It was a broad topic, not a focused research question',
                'It named a whole country, and studies in Kenya must always be limited to one county by national research licence rules',
                'It mentioned AI, and research questions in health are not allowed to include technology in the wording of the question',
              ],
              position: 1,
            },
            {
              id: 'q_r3_02',
              lesson_id: 'les_r3_01_03',
              question: 'In FINER, what does the “F” check?',
              options: [
                'Whether the question is fashionable, meaning journals are currently publishing many papers on the same topic',
                'Whether the study is feasible with your time, money and skills',
                'Whether the study has already been funded by a donor or a university grant before the proposal is written up',
                'Whether it is famous',
              ],
              position: 2,
            },
            {
              id: 'q_r3_03',
              lesson_id: 'les_r3_01_03',
              question: 'Which design best answers “how common is undiagnosed high blood pressure now?”',
              options: [
                'A randomised controlled trial',
                'Qualitative interviews alone',
                'A cross-sectional survey',
                'A cohort followed for ten years',
              ],
              position: 3,
            },
            {
              id: 'q_r3_04',
              lesson_id: 'les_r3_01_03',
              question: 'A cross-sectional survey finds people with high readings are more often unemployed. What can Amara write?',
              options: [
                'That unemployment causes high blood pressure',
                'Nothing at all, because cross-sectional surveys can’t show any link between two things measured at the same time',
                'That high blood pressure causes unemployment, because people who feel unwell are more likely to lose their jobs over time',
                'That unemployment is associated with high readings',
              ],
              position: 4,
            },
            {
              id: 'q_r3_05',
              lesson_id: 'les_r3_01_03',
              question: 'Why decide your analysis plan before collecting data?',
              options: [
                'Because data cannot be analysed afterwards',
                'Because ethics committees forbid any analysis that was not listed in the approved protocol, even when clearly labelled',
                'Because statistics software needs the analysis plan before it will open a data file, for security and privacy reasons',
                'So you can’t be accused of hunting through the data for anything that looks interesting',
              ],
              position: 5,
            },
            {
              id: 'q_r3_06',
              lesson_id: 'les_r3_01_03',
              question: 'What does pre-registration do?',
              options: [
                'Publishes your study plan with a date before data collection',
                'Stops you changing anything at all once the study starts, even when there is a good reason that you report openly',
                'Replaces ethics committee approval, because a public plan shows reviewers that the study is safe for participants',
                'Guarantees your paper will be accepted',
              ],
              position: 6,
            },
            {
              id: 'q_r3_07',
              lesson_id: 'les_r3_01_03',
              question: 'Under a typical university AI policy, which use is usually NOT allowed?',
              options: [
                'Asking AI to explain a statistical method',
                'Asking AI for a list of search terms to try in PubMed, which you then test and record in your search log yourself',
                'Having AI write sections of your dissertation for you',
                'Using AI to check grammar and spelling in a draft chapter before you send it to your supervisor for feedback',
              ],
              position: 7,
            },
            {
              id: 'q_r3_08',
              lesson_id: 'les_r3_01_03',
              question: 'Why keep an AI use log?',
              options: [
                'It records what you used and checked, making disclosure easy and honest',
                'It replaces the methods section of a dissertation, so the researcher no longer needs to describe how the study was done',
                'It makes AI tools more accurate',
                'It is required by law for every journal article and dissertation in every country, with fines for missing entries',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_02',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 2: Evidence',
      position: 3,
      lessons: [
        {
          id: 'les_r3_02_01',
          section_id: 'sec_r3_02',
          title: '2.1 Systematic searching and AI screening',
          type: 'article',
          summary: 'Search strings, PRISMA flows and testing AI screening.',
          implementation_tip: 'Recall matters most.',
          content: `### Systematic searching and AI screening

Before collecting her own data, Amara needs to know what's already known. A quick search finds a few papers; a **systematic search** finds them all, in a way others can repeat.

#### 1. The search

With help from the university librarian, Amara writes a search combining three ideas:

> (hypertension OR "high blood pressure") AND (undiagnosed OR unaware OR screening) AND (Kenya OR "East Africa" OR "sub-Saharan Africa")

She runs it in **PubMed**, **Scopus** and **African Journals Online**, and records the date and exact search for each. AI can suggest synonyms and help translate the search between databases, but **the librarian checks it**: a missing term can quietly lose dozens of studies.

#### 2. The PRISMA flow

![Amara’s PRISMA flow: 1,240 records found (610 from PubMed, 430 from Scopus, 200 from African Journals Online); 310 duplicates removed; 930 titles and abstracts screened; 840 excluded; 90 full texts assessed; 72 excluded (31 wrong population, 25 wrong outcome, 16 full text not available); 18 studies included.](/lesson-images/advanced-ai-for-students-and-researchers/prisma.svg)

- **1,240** records found: 610 + 430 + 200.
- **310** duplicates removed, leaving **930** to screen by title and abstract.
- **840** clearly irrelevant, leaving **90** full texts to read.
- **72** excluded with reasons: 31 wrong population, 25 wrong outcome, 16 full text not available.
- **18** studies included.

**PRISMA** is the standard way to report this. Every number must add up, and every exclusion has a reason.

#### 3. Can AI screen the titles and abstracts?

Screening 930 abstracts takes days. AI screening tools promise to do it in minutes. Amara tests one first.

She and a classmate carefully screen **200** abstracts by hand and find **40** relevant. Then the AI screens the same 200:

![Testing AI screening on 200 abstracts that humans had screened: 40 were relevant; the AI flagged 60 as relevant, including 38 of the 40, and missed 2.](/lesson-images/advanced-ai-for-students-and-researchers/screening-test.svg)

- **Recall** (relevant studies found): 38 ÷ 40 = **95%**.
- **Precision** (flagged studies that were relevant): 38 ÷ 60 ≈ **63%**.

For a systematic review, **recall matters most**: missing studies biases the review, while extra flags only cost reading time. Missing 2 in 40 is too many to rely on the AI alone.

So Amara uses AI as a **second screener**: she screens everything; the AI screens everything; any abstract either of them flags goes to full-text review. She reports this in her methods.

#### 4. Try it yourself

1. Write a search with two or three concepts and their synonyms; ask a librarian to check it.
2. Record each database, the date and the exact search.
3. Keep PRISMA numbers as you go.
4. If you use AI screening, test its recall on a hand-screened sample first.

#### 5. Learn more

- [PRISMA statement](https://www.prisma-statement.org/): the flow diagram and checklist for reporting reviews
- [Cochrane Handbook for Systematic Reviews](https://training.cochrane.org/handbook): the detailed guide to searching and screening
- [PubMed](https://pubmed.ncbi.nlm.nih.gov/): free search of biomedical literature`,
          lecture_notes: `#### Key points
- A systematic search combines concepts and synonyms, runs in several databases, and records dates and exact searches; a librarian checks it.
- PRISMA flow: 1,240 found; 310 duplicates; 930 screened; 840 excluded; 90 full texts; 72 excluded with reasons (31, 25, 16); 18 included.
- AI screening test on 200 abstracts (40 relevant): AI flagged 60 and found 38. Recall 95%, precision about 63%.
- In reviews, recall matters most; missing studies biases results.
- Use AI as a second screener: anything either flags goes to full-text review, and report it.

#### Words to know
- **Systematic search:** a planned, recorded search designed to find all relevant studies.
- **PRISMA:** the standard for reporting systematic reviews, including the flow diagram.
- **Screening:** sorting records into relevant and irrelevant.
- **Recall:** the share of relevant items that were found.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_02_02',
          section_id: 'sec_r3_02',
          title: '2.2 Appraising and combining evidence',
          type: 'article',
          summary: 'Risk of bias, weighted averages and explaining disagreement.',
          implementation_tip: 'Check every extracted value.',
          content: `### Appraising and combining evidence

Amara has 18 studies. They don't all agree, and they aren't all equally trustworthy. Before using them she needs to **appraise** each one, then **combine** what they say.

#### 1. Risk of bias

For each study, Amara checks how the participants were chosen, how blood pressure was measured and how much data was missing. She rates each study's **risk of bias**:

![Risk of bias across Amara’s 18 included studies: 6 low, 8 moderate and 4 high.](/lesson-images/advanced-ai-for-students-and-researchers/bias.svg)

Common problems she finds:

- **Selection:** a study recruited only people who came to a clinic, who may be sicker than the general population.
- **Measurement:** a single blood pressure reading, rather than the average of several, overestimates high blood pressure.
- **Missing data:** a study lost a third of its participants without saying why.

Standard appraisal checklists exist for each design. AI can help extract details from each paper into a table, **but Amara checks every row against the paper**; AI sometimes reports a sample size or result from the wrong table.

#### 2. Combining results

Four of the studies measured the same thing as Amara: the share of adults with undiagnosed high blood pressure.

![Four studies of undiagnosed high blood pressure: study A, 400 people, 24%; study B, 1,200 people, 28%; study C, 250 people, 34%; study D, 650 people, 22%.](/lesson-images/advanced-ai-for-students-and-researchers/studies.svg)

- A **simple average** of the four percentages: (24 + 28 + 35 + 21) ÷ 4 = **27%**.
- A **weighted average** that counts bigger studies more: (96 + 336 + 85 + 143) ÷ 2,500 = 660 ÷ 2,500 ≈ **26.4%**.

The small study C (34%) pulls the simple average up. Weighting by size is the basic idea behind **meta-analysis**, which uses more precise weights and also measures how much studies disagree. A real meta-analysis needs proper methods and software; the Cochrane Handbook explains them.

#### 3. Don't hide disagreement

The studies range from 22% to 34%. Instead of reporting one number, Amara asks **why** they differ: rural versus urban settings, ages, and one or several readings. Explaining differences is often the most useful part of a review.

#### 4. Where AI helps

- **Extracting data** into a table, with every value checked against the paper.
- **Summarising** each study's methods and limitations.
- **Spotting patterns**, such as "studies using a single reading report higher rates".

AI **mustn't** judge risk of bias on its own, or invent missing numbers.

#### 5. Try it yourself

1. Rate the risk of bias of three studies on your topic, with reasons.
2. Extract their main results into a table, and check every value.
3. Work out a simple and a weighted average where the studies measure the same thing.
4. Write a paragraph on why their results differ.

#### 6. Learn more

- [Cochrane Handbook for Systematic Reviews](https://training.cochrane.org/handbook): risk of bias and meta-analysis
- [Cochrane](https://www.cochrane.org/): reviews and plain-language summaries
- [PRISMA statement](https://www.prisma-statement.org/)`,
          lecture_notes: `#### Key points
- Risk of bias in 18 studies: 6 low, 8 moderate, 4 high. Problems include selection, single readings and missing data.
- AI can extract data into tables; check every value against the paper.
- Four studies: simple average 27%; weighted by size, 660 ÷ 2,500 ≈ 26.4%. Bigger studies should count more; meta-analysis uses precise weights.
- Report and explain disagreement (22% to 34%) rather than hiding it.
- AI mustn’t judge risk of bias alone or invent numbers.

#### Words to know
- **Critical appraisal:** judging how trustworthy a study is.
- **Risk of bias:** the chance a study’s design or conduct has distorted its results.
- **Weighted average:** an average where some values count more than others.
- **Meta-analysis:** a statistical method for combining results from several studies.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_02_03',
          section_id: 'sec_r3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_09',
              lesson_id: 'les_r3_02_03',
              question: 'Why does Amara record the date and exact search for each database?',
              options: [
                'So others can repeat the search and check it',
                'To make the methods section longer, since examiners give more marks to dissertations with detailed search sections',
                'Because PubMed deletes saved searches after 30 days, so the exact wording would otherwise be lost to the researcher',
                'Because databases charge by date',
              ],
              position: 1,
            },
            {
              id: 'q_r3_10',
              lesson_id: 'les_r3_02_03',
              question: '1,240 records are found and 310 are duplicates. How many are screened?',
              options: [
                '930',
                '1,240',
                '310',
                '1,550',
              ],
              position: 2,
            },
            {
              id: 'q_r3_11',
              lesson_id: 'les_r3_02_03',
              question: 'An AI screener finds 38 of 40 relevant abstracts. What is its recall?',
              options: [
                '63%',
                '38%',
                '40%',
                '95%',
              ],
              position: 3,
            },
            {
              id: 'q_r3_12',
              lesson_id: 'les_r3_02_03',
              question: 'Why does recall matter more than precision when screening for a systematic review?',
              options: [
                'Precision is never measured',
                'Missing relevant studies can bias the review, while extra flags only cost reading time',
                'High precision is impossible for any AI tool, so reviewers only report recall because it is the one number available',
                'Recall measures how fast screening is done, and finishing quickly matters most when review deadlines are very tight',
              ],
              position: 4,
            },
            {
              id: 'q_r3_13',
              lesson_id: 'les_r3_02_03',
              question: 'A study measured blood pressure only once per person. What is the likely problem?',
              options: [
                'Nothing, because one reading is the international standard for diagnosing high blood pressure in community surveys',
                'It will underestimate everything',
                'It makes the study unethical, because ethics committees require at least five readings for every single participant',
                'It may overestimate how many people have high blood pressure',
              ],
              position: 5,
            },
            {
              id: 'q_r3_14',
              lesson_id: 'les_r3_02_03',
              question: 'Studies of 400 people (24%) and 1,200 people (28%) are combined by size. What is the weighted average?',
              options: [
                '52%',
                '26%',
                '27%',
                '24%',
              ],
              position: 6,
            },
            {
              id: 'q_r3_15',
              lesson_id: 'les_r3_02_03',
              question: 'Why should bigger studies count for more when combining results?',
              options: [
                'They are always newer',
                'Their results are usually more precise',
                'Journals prefer them, so a review that weights them more heavily is more likely to be accepted for publication',
                'They always find bigger effects, so giving them more weight makes the combined result more impressive to readers',
              ],
              position: 7,
            },
            {
              id: 'q_r3_16',
              lesson_id: 'les_r3_02_03',
              question: 'An AI tool extracts sample sizes from papers into a table. What should you do?',
              options: [
                'Trust it, because AI tools read numbers more accurately than people do and rarely make mistakes with simple figures',
                'Round every number to the nearest hundred, so that small extraction errors don’t change the review’s conclusions',
                'Check every value against the paper',
                'Check only the first row',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_03',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 3: Numbers',
      position: 4,
      lessons: [
        {
          id: 'les_r3_03_01',
          section_id: 'sec_r3_03',
          title: '3.1 Sample size: how many people?',
          type: 'article',
          summary: 'Margins of error, non-response and why precision is expensive.',
          implementation_tip: 'Always round up.',
          content: `### Sample size: how many people?

Amara wants to estimate how common undiagnosed high blood pressure is. Too few participants and the answer is too vague to be useful; too many and she wastes time, money and people's goodwill. She works out the **sample size** before starting.

#### 1. What you need to decide

To estimate a percentage, you need three things:

- **Expected percentage (p):** from the studies she reviewed, about **25%**.
- **Margin of error (d):** how precise she wants to be: **±5 percentage points**.
- **Confidence level:** usually **95%**, which uses the number **1.96**.

#### 2. The calculation

n = 1.96² × p × (1 − p) ÷ d²

n = 3.8416 × 0.25 × 0.75 ÷ 0.0025 ≈ **288.1**, which rounds **up** to **289**.

Some people won't complete the measurements, so she adds **10%** for non-response: 289 ÷ 0.9 ≈ 321.1, rounded up to **322 people**.

![People needed to estimate a 25% prevalence: 289 for a ±5 point margin, 322 after allowing 10% non-response, and about 1,153 for a ±2.5 point margin.](/lesson-images/advanced-ai-for-students-and-researchers/sample-size.svg)

#### 3. Precision is expensive

Halving the margin to **±2.5 points** needs about **1,153** people: **four times** as many. Precision grows with the square root of the sample size, so doubling precision quadruples the work. Amara decides ±5 points is precise enough to guide clinics.

#### 4. Comparing groups needs more

If she wanted to **compare** two groups (say, men and women) and detect a modest difference reliably, she would need a **power calculation**, usually much larger samples. Amara states clearly that her study is designed to estimate overall prevalence, and that comparisons between groups are **exploratory**.

#### 5. Where AI helps

- **Explaining** the formula and the choices.
- **Checking** her arithmetic, and the result from a free calculator such as **OpenEpi**.
- **Writing** the sample size paragraph for her protocol.

AI often gets sample size calculations subtly wrong (for example, forgetting to round up, or using a margin of 5 instead of 0.05). Amara checks the answer with OpenEpi and by hand.

#### 6. Try it yourself

1. Find an expected percentage for your outcome from earlier studies.
2. Choose a margin of error and confidence level.
3. Work out n by hand, then check it with a calculator.
4. Add an allowance for non-response, and say what your sample **can't** do.

#### 7. Learn more

- [OpenEpi: Sample size for a proportion](https://www.openepi.com/SampleSize/SSPropor.htm): free calculator used in public health
- [STROBE: reporting observational studies](https://www.strobe-statement.org/): how to report sample size`,
          lecture_notes: `#### Key points
- To estimate a percentage: expected p (25%), margin d (±5 points) and confidence (95%, using 1.96).
- n = 1.96² × 0.25 × 0.75 ÷ 0.05² ≈ 288.1, rounded up to 289; with 10% non-response, 289 ÷ 0.9 ≈ 321.1, so 322.
- Halving the margin to ±2.5 points needs about 1,153 people: four times as many.
- Comparing groups needs a power calculation and usually far more people; Amara’s comparisons are exploratory.
- Check AI’s sample size answers by hand and with a calculator such as OpenEpi.

#### Words to know
- **Sample size:** the number of participants a study needs.
- **Margin of error:** how far the estimate may reasonably be from the true value.
- **Non-response:** people who are invited but don’t take part or complete the study.
- **Power calculation:** working out the sample needed to detect a difference reliably.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_03_02',
          section_id: 'sec_r3_03',
          title: '3.2 Confidence intervals, p-values and false findings',
          type: 'article',
          summary: 'Reporting estimates, what p-values mean and avoiding p-hacking.',
          implementation_tip: 'Report every test you ran.',
          content: `### Confidence intervals, p-values and false findings

Amara measured blood pressure in **320** adults (two of the 322 didn't finish). **88** had high blood pressure they didn't know about. Now she needs to report it honestly.

#### 1. The estimate and its confidence interval

- Prevalence: 88 ÷ 320 = **27.5%**.
- A **95% confidence interval** shows the range of plausible values for the true prevalence: 27.5% ± 1.96 × √(0.275 × 0.725 ÷ 320) = 27.5% ± 4.9 points, so **22.6% to 32.4%**.

![Amara’s result: undiagnosed high blood pressure in 27.5% of 320 adults, with a 95% confidence interval from 22.6% to 32.4%.](/lesson-images/advanced-ai-for-students-and-researchers/ci.svg)

She reports it as: "27.5% (95% CI 22.6% to 32.4%)". The interval is about ±5 points, just as her sample size calculation planned.

#### 2. Comparing groups: what a p-value means

Among men, **48 of 140** (34.3%) had undiagnosed high blood pressure; among women, **40 of 180** (22.2%). A **chi-square test** gives **p ≈ 0.017**.

A **p-value** answers: *if there were really no difference between men and women, how often would a gap this large appear by chance?* About 1.7% of the time. It does **not** mean there's a 98.3% chance the difference is real, and it says nothing about whether the difference is **important**.

Because this comparison was exploratory (Lesson 3.1), Amara reports it carefully: "Undiagnosed high blood pressure was more common in men (34.3%) than women (22.2%), p = 0.017; this exploratory finding needs confirming in a study designed for the comparison."

#### 3. The danger of many tests

![The chance of at least one false positive at the 5% level rises with the number of tests: 5% for one test, about 23% for five, about 40% for ten and about 64% for twenty.](/lesson-images/advanced-ai-for-students-and-researchers/many-tests.svg)

If you test **20** comparisons where nothing real is going on, the chance of at least one p below 0.05 is 1 − 0.95²⁰ ≈ **64%**. Testing until something is "significant" is called **p-hacking**, and it fills journals with findings that don't hold up.

Protections:

- Stick to the **analysis plan** in your protocol (Lesson 1.2).
- Report **every** test you ran, not only the significant ones.
- Label extra analyses as **exploratory**.
- Report **effect sizes and confidence intervals**, not just p-values.

#### 4. Where AI helps, and its traps

- **Helps:** explaining tests, writing analysis code, and drafting results in plain language.
- **Trap:** an AI assistant will happily run 30 comparisons if you ask "find something interesting in this data". That's p-hacking at machine speed.
- **Trap:** AI can choose the wrong test or misread output. Amara checks the prevalence by hand (88 ÷ 320) before trusting any code.
- Never upload identifiable participant data to an unapproved AI tool; use approved software or anonymised data (Lesson 4.2).

#### 5. Try it yourself

1. Work out a percentage and its 95% confidence interval from your data or a made-up example.
2. Write one comparison with its p-value, in plain words, including what the p-value does **not** mean.
3. List all the tests in your analysis plan, and mark which are exploratory.

#### 6. Learn more

- [American Statistical Association: Statement on p-values](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf): what p-values do and don’t mean
- [STROBE: reporting observational studies](https://www.strobe-statement.org/): reporting estimates and intervals`,
          lecture_notes: `#### Key points
- 88 of 320 = 27.5%, 95% CI 22.6% to 32.4% (±4.9 points, as planned).
- Men 48 of 140 (34.3%) versus women 40 of 180 (22.2%); chi-square p ≈ 0.017; reported as exploratory.
- A p-value is how often a gap this large would appear by chance if there were no real difference; not the chance the finding is true, and not a measure of importance.
- 20 tests with nothing real: about 64% chance of at least one p below 0.05. Avoid p-hacking: follow the plan, report every test, label exploratory analyses, report effect sizes and intervals.
- AI can p-hack at machine speed and choose wrong tests; check results by hand; keep identifiable data out of unapproved tools.

#### Words to know
- **Prevalence:** the share of a population with a condition at a given time.
- **Confidence interval:** a range of plausible values for the true result.
- **p-value:** how often a result this extreme would occur by chance if there were no real effect.
- **p-hacking:** running many analyses until one looks significant.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_03_03',
          section_id: 'sec_r3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_17',
              lesson_id: 'les_r3_03_03',
              question: 'Expected prevalence is 25%, margin ±5 points, 95% confidence. About how many people are needed before non-response?',
              options: [
                '322',
                '289',
                '100',
                '1,153',
              ],
              position: 1,
            },
            {
              id: 'q_r3_18',
              lesson_id: 'les_r3_03_03',
              question: '289 people are needed and 10% are expected not to complete. How many should be recruited?',
              options: [
                '318',
                '289',
                '322',
                '300',
              ],
              position: 2,
            },
            {
              id: 'q_r3_19',
              lesson_id: 'les_r3_03_03',
              question: 'What happens to the sample size if you halve the margin of error?',
              options: [
                'It stays the same, because the margin of error depends only on the confidence level and not on the number of people',
                'It roughly quadruples',
                'It doubles, because a margin that is half as wide needs exactly twice as many participants to reach the same precision',
                'It halves',
              ],
              position: 3,
            },
            {
              id: 'q_r3_20',
              lesson_id: 'les_r3_03_03',
              question: 'An AI assistant gives a sample size of 3 for a ±5 point margin. What is the likely mistake?',
              options: [
                'It used 5 instead of 0.05 for the margin',
                'It used the wrong language',
                'It forgot to add the allowance for non-response, which would raise the answer from 3 to about 4 participants',
                'It used a 99% confidence level instead of 95%, which always makes the required sample much smaller than expected',
              ],
              position: 4,
            },
            {
              id: 'q_r3_21',
              lesson_id: 'les_r3_03_03',
              question: '88 of 320 people have undiagnosed high blood pressure. What is the prevalence?',
              options: [
                '8.8%',
                '36.4%',
                '32%',
                '27.5%',
              ],
              position: 5,
            },
            {
              id: 'q_r3_22',
              lesson_id: 'les_r3_03_03',
              question: 'A comparison gives p = 0.017. What does this mean?',
              options: [
                'The study made a mistake 1.7% of the time, so 1.7% of the participants’ readings should be removed and rechecked',
                'There is a 98.3% chance that the difference between men and women is real, and a 1.7% chance it is due to luck',
                'The difference is definitely large',
                'A gap this large would appear about 1.7% of the time by chance if there were no real difference',
              ],
              position: 6,
            },
            {
              id: 'q_r3_23',
              lesson_id: 'les_r3_03_03',
              question: 'About what is the chance of at least one false finding when running 20 tests where nothing real is happening?',
              options: [
                'About 64%',
                '100%, because running twenty tests always produces at least one false finding, whatever the data or the methods show',
                '20%, because each test has a 1% chance of a false finding and the chances add up across the twenty separate tests run',
                '5%',
              ],
              position: 7,
            },
            {
              id: 'q_r3_24',
              lesson_id: 'les_r3_03_03',
              question: 'Which practice protects against p-hacking?',
              options: [
                'Running extra tests until one gives p below 0.05, then describing that test as the main analysis planned from the start',
                'Asking an AI tool to search the data for any interesting pattern, then reporting the strongest result it finds as the main one',
                'Reporting every test you ran and labelling extra analyses as exploratory',
                'Reporting only significant results',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_04',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 4: People and data',
      position: 5,
      lessons: [
        {
          id: 'les_r3_04_01',
          section_id: 'sec_r3_04',
          title: '4.1 Coding interviews with AI, and checking agreement',
          type: 'article',
          summary: 'Transcripts, thematic analysis and Cohen’s kappa.',
          implementation_tip: 'AI suggests; you interpret.',
          content: `### Coding interviews with AI, and checking agreement

Amara interviews **16** people who had high readings at the outreach days, to understand what stops them attending follow-up. Interviews produce hours of talk. AI can help turn them into findings, if she keeps control of the analysis.

#### 1. From recording to transcript

Each participant agreed, in writing, to be recorded. Amara transcribes with a tool **approved by her university** that keeps data in a secure, contracted service, not a free public app. Then she:

- **checks** each transcript against the recording, especially Swahili and Sheng phrases, which automatic transcription often gets wrong;
- **removes names**, places and other identifying details, replacing them with codes such as P07.

#### 2. Thematic analysis

![Steps in thematic analysis: get to know the data; code meaningful excerpts; group codes into themes; review the themes against the data; define and name the themes; and write up with quotations.](/lesson-images/advanced-ai-for-students-and-researchers/thematic.svg)

Amara reads all the transcripts herself first. Then she **codes** excerpts: short labels such as "cost of transport", "feels well, so no need" or "long clinic queues". Codes group into **themes**, such as "money and time" or "not feeling ill".

#### 3. Where AI helps

- **Suggesting codes** for a transcript, which Amara accepts, changes or rejects.
- **Finding all excerpts** that mention a code, so none are missed.
- **Challenging** her themes: "Which excerpts don't fit this theme?"

The interpretation stays hers. AI tends to produce neat, generic themes and can miss what's unsaid or culturally specific.

#### 4. Checking agreement: Cohen's kappa

To test how well AI coding matches hers, Amara and the AI each code **100** excerpts for one code, "cost is a barrier":

![Agreement between Amara and the AI on 100 excerpts: both said yes for 30, both said no for 50, Amara yes and AI no for 8, and Amara no and AI yes for 12.](/lesson-images/advanced-ai-for-students-and-researchers/agreement.svg)

- **Raw agreement:** (30 + 50) ÷ 100 = **80%**. But some agreement happens by chance.
- **Chance agreement:** 0.38 × 0.42 + 0.62 × 0.58 ≈ **0.52**.
- **Cohen's kappa** = (0.80 − 0.52) ÷ (1 − 0.52) ≈ **0.58**: **moderate** agreement.

So the AI is a useful helper, but not reliable enough to code alone. Amara reviews the 20 disagreements, which show that the AI misses indirect mentions of cost, such as "the matatu (minibus) fare is the same as lunch".

#### 5. Try it yourself

1. Transcribe one interview or recording with an approved tool and check it.
2. Code it yourself, then ask AI to suggest codes; compare.
3. Code 50 to 100 excerpts with AI for one code and work out raw agreement and kappa.
4. Write what the disagreements teach you.

#### 6. Learn more

- [Wikipedia: Cohen’s kappa](https://en.wikipedia.org/wiki/Cohen%27s_kappa): how agreement beyond chance is measured
- [EQUATOR Network: reporting guidelines](https://www.equator-network.org/): including guidelines for qualitative research`,
          lecture_notes: `#### Key points
- Record only with written consent; transcribe with an approved, secure tool; check transcripts, especially local language; remove identifying details.
- Thematic analysis: know the data, code, group into themes, review, name, write up with quotations.
- AI suggests codes, finds excerpts and challenges themes; interpretation stays with the researcher.
- On 100 excerpts: raw agreement 80%, chance agreement about 0.52, kappa ≈ 0.58 (moderate). AI missed indirect mentions of cost.
- Use AI as a helper, review disagreements, and report how AI was used.

#### Words to know
- **Transcript:** a written record of what was said.
- **Code:** a short label for a piece of qualitative data.
- **Theme:** a pattern of meaning across the data.
- **Cohen’s kappa:** a measure of agreement between two coders beyond what chance would produce.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_04_02',
          section_id: 'sec_r3_04',
          title: '4.2 Ethics approval and research data protection',
          type: 'article',
          summary: 'Approvals, consent, data protection and AI.',
          implementation_tip: 'No identifiable data in unapproved AI.',
          content: `### Ethics approval and research data protection

Amara's study measures people's blood pressure and records their health information. That's research on human participants with **sensitive personal data**. Before collecting anything she needs approval, and she needs a plan to keep the data safe.

#### 1. The approvals

![Amara’s approval steps: protocol agreed with her supervisor; approval from an accredited research ethics committee; a research licence from NACOSTI; permission from the county health department and the outreach organisers; then data collection can start.](/lesson-images/advanced-ai-for-students-and-researchers/approvals.svg)

In Kenya, research involving people generally needs approval from an accredited **research ethics committee** and a **research licence** from the National Commission for Science, Technology and Innovation (**NACOSTI**), plus permission from the places where the research happens. Each step takes weeks, which is why it sits at the start of her timeline.

#### 2. What the ethics committee looks for

- **Informed consent:** participants understand the study, in a language they speak well, and agree freely. They can stop at any time.
- **Benefit and harm:** anyone with a very high reading is **referred for care the same day**. Finding a health problem creates a duty to act.
- **Fair selection** and no pressure to take part (a small refreshment is fine; a large payment can pressure people).
- **Data protection** (below).
- **AI use:** many committees now ask which AI tools will touch participant data. "None, except an approved transcription service under contract" is a strong answer.

#### 3. The Data Protection Act, 2019

Health data is **sensitive personal data** under Kenya's **Data Protection Act, 2019**, overseen by the **Office of the Data Protection Commissioner**. Amara's data management plan covers:

![Amara’s data management plan in layers: collect only what the study needs; separate names from study data using codes; store data on the university’s encrypted storage; limit access to the research team; never put identifiable data into unapproved AI tools; and delete or archive data on a set schedule.](/lesson-images/advanced-ai-for-students-and-researchers/data-plan.svg)

- **Pseudonymisation:** names are replaced with codes, and the key linking codes to names is stored separately and securely.
- **Anonymised data** (where people can't be identified even with other information) is safer to share, but true anonymisation is harder than it looks: age, sex, village and a rare condition together can identify someone.

#### 4. AI and participant data

The simplest rule: **identifiable participant data never goes into a public or unapproved AI tool.** That includes pasting interview quotes with names, uploading the survey spreadsheet, or sharing photos. Use institution-approved tools, or anonymised or made-up data, when asking AI for help with analysis code.

#### 5. Try it yourself

1. List the approvals your study needs, and how long each takes.
2. Draft your consent form in plain language.
3. Write a data management plan covering collection, coding, storage, access, AI use and deletion.

#### 6. Learn more

- [National Commission for Science, Technology and Innovation (NACOSTI)](https://www.nacosti.go.ke/): research licences in Kenya
- [Office of the Data Protection Commissioner (Kenya)](https://www.odpc.go.ke/): the Data Protection Act, 2019 and guidance
- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)`,
          lecture_notes: `#### Key points
- Approvals before data collection: supervisor, accredited ethics committee, NACOSTI research licence, county and site permission.
- Ethics: informed consent in a language people speak well; refer high readings the same day; fair selection without pressure; data protection; say which AI tools touch data.
- Health data is sensitive personal data under Kenya’s Data Protection Act, 2019.
- Data plan: collect only what’s needed, pseudonymise with a separate key, encrypted storage, limited access, no identifiable data in unapproved AI, delete or archive on schedule.
- True anonymisation is harder than it looks; combinations of details can identify people.

#### Words to know
- **Informed consent:** agreement to take part, given freely with full understanding.
- **Research ethics committee:** a group that reviews research to protect participants.
- **Sensitive personal data:** data such as health information that needs extra protection.
- **Pseudonymisation:** replacing identifying details with codes, with the key kept separately.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_04_03',
          section_id: 'sec_r3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_25',
              lesson_id: 'les_r3_04_03',
              question: 'Why does Amara check AI transcripts against the recordings?',
              options: [
                'Because Kenyan law requires every transcript to be checked by hand, whether it was typed by a person or by a computer',
                'Transcripts from AI tools are always perfect, but checking them is a formal step that examiners like to see described',
                'To make them longer',
                'Automatic transcription often gets local language and phrases wrong',
              ],
              position: 1,
            },
            {
              id: 'q_r3_26',
              lesson_id: 'les_r3_04_03',
              question: 'In thematic analysis, what is a code?',
              options: [
                'The phone number or ID given to each participant, used to contact them again for follow-up interviews if needed',
                'A computer program',
                'A short label for a meaningful piece of data',
                'A password that protects each transcript file, so that only the research team can open the interview recordings and notes',
              ],
              position: 2,
            },
            {
              id: 'q_r3_27',
              lesson_id: 'les_r3_04_03',
              question: 'Two coders agree on 80 of 100 excerpts and chance agreement is 0.52. What is kappa?',
              options: [
                'About 0.28, found by taking the chance agreement of 0.52 away from the observed agreement of 0.80 without dividing',
                'About 0.58',
                '0.80',
                'Exactly 1.00, because the two coders agreed on most excerpts and kappa only falls below 1 when they agree on fewer than half',
              ],
              position: 3,
            },
            {
              id: 'q_r3_28',
              lesson_id: 'les_r3_04_03',
              question: 'Why is raw percentage agreement not enough to judge two coders?',
              options: [
                'Journals only accept statistics with Greek letters, so percentages must be turned into kappa before a paper is sent',
                'Some agreement happens by chance, which kappa takes into account',
                'Raw agreement is always 100% when both coders use the same codebook, so it can’t show any differences between them',
                'Percentages are illegal in research',
              ],
              position: 4,
            },
            {
              id: 'q_r3_29',
              lesson_id: 'les_r3_04_03',
              question: 'In Kenya, what is usually needed besides ethics committee approval for research with people?',
              options: [
                'A patent',
                'A letter of permission from the journal where the researcher plans to publish the study once data collection is done',
                'Nothing else, because ethics committee approval covers every licence and permission needed for research in the country',
                'A research licence from NACOSTI',
              ],
              position: 5,
            },
            {
              id: 'q_r3_30',
              lesson_id: 'les_r3_04_03',
              question: 'A participant has a very high blood pressure reading. What should happen?',
              options: [
                'They are referred for care the same day',
                'The reading is deleted from the data, because very high readings are outliers that would distort the study’s results',
                'They are removed from the study',
                'Nothing, because it is only research and the study team is not allowed to change what happens to participants’ care',
              ],
              position: 6,
            },
            {
              id: 'q_r3_31',
              lesson_id: 'les_r3_04_03',
              question: 'Under Kenya’s Data Protection Act, 2019, how is health data classed?',
              options: [
                'As sensitive personal data needing extra protection',
                'As data that needs no protection once names are removed, even if other details could still point to a person',
                'As the property of the researcher who collected it, who may share or sell it as long as the study is published',
                'As public information',
              ],
              position: 7,
            },
            {
              id: 'q_r3_32',
              lesson_id: 'les_r3_04_03',
              question: 'What is the simplest rule for participant data and AI tools?',
              options: [
                'Only upload participant data to AI tools late at night, when fewer people are using the service and it is more secure',
                'Upload data to any AI tool as long as the file has a password, because passwords stop the tool from reading the content',
                'Identifiable participant data never goes into a public or unapproved AI tool',
                'Any AI tool is fine if it is free',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_05',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 5: Writing and publishing',
      position: 6,
      lessons: [
        {
          id: 'les_r3_05_01',
          section_id: 'sec_r3_05',
          title: '5.1 Writing and disclosing AI use',
          type: 'article',
          summary: 'IMRaD, good and bad AI uses, disclosure and authorship.',
          implementation_tip: 'Your work is yours.',
          content: `### Writing and disclosing AI use

Amara's dissertation must be **her own work**: her ideas, her analysis, her words. AI can still help her write better, if she uses it as an editor and a coach, not a ghostwriter.

#### 1. The structure

Research reports usually follow **IMRaD**:

![The IMRaD structure: introduction, why the question matters and what is known; methods, exactly what was done; results, what was found, without interpretation; and discussion, what it means, limitations and next steps.](/lesson-images/advanced-ai-for-students-and-researchers/imrad.svg)

Amara uses the **STROBE** checklist to make sure her methods and results include everything readers need: setting, participants, measurements, sample size, missing data and the statistical methods.

#### 2. Good and bad uses of AI in writing

| Use | Fine? |
|---|---|
| "Point out unclear sentences in my discussion" | Yes: you decide what to change |
| "Check my methods against the STROBE checklist" | Yes, then check its answer yourself |
| "Suggest a clearer structure for this section" | Yes |
| "Write my literature review from these 18 papers" | No: that's not your work, and it may invent claims |
| "Write a discussion that makes my results sound important" | No: and it may overstate findings |

Even "harmless" polishing can change meaning. "Associated with" can quietly become "leads to". Amara reads every edited sentence against her results.

#### 3. Disclosure

Amara's university and most journals require you to **say how you used AI**. Her disclosure, written from her AI use log:

> *I used [AI assistant] to suggest search synonyms, as a second screener for titles and abstracts (Section 2.3), to suggest initial codes for interview transcripts, which I reviewed (Section 2.6), and to check grammar and clarity in the final draft. I checked all outputs and take full responsibility for the content. No participant data was entered into AI tools other than the university-approved transcription service.*

#### 4. AI is never an author

International guidance from the **ICMJE** and publishers is clear: **AI tools can't be authors**. Authorship means taking responsibility for the work, approving the final version and answering questions about it, which a tool can't do. AI use goes in the methods or acknowledgements, as the journal requires.

#### 5. Try it yourself

1. Outline your report in IMRaD, with a checklist from the EQUATOR Network.
2. Use AI to critique one section, and accept or reject each suggestion deliberately.
3. Check that no edit has changed "associated with" into a claim of cause.
4. Write your disclosure statement from your AI log.

#### 6. Learn more

- [ICMJE: Defining the role of authors and contributors](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html): authorship and AI
- [STROBE: reporting observational studies](https://www.strobe-statement.org/)
- [EQUATOR Network: reporting guidelines](https://www.equator-network.org/)`,
          lecture_notes: `#### Key points
- IMRaD: introduction, methods, results, discussion; use a reporting checklist such as STROBE.
- Fine: critique unclear sentences, check against a checklist, suggest structure. Not fine: AI writing your review or discussion, or overstating findings.
- Polishing can change meaning (“associated with” to “leads to”); check every edit.
- Disclose how AI was used, from your AI log, and take responsibility for everything.
- ICMJE and publishers: AI can’t be an author; mention its use in methods or acknowledgements.

#### Words to know
- **IMRaD:** introduction, methods, results and discussion, the usual structure of research reports.
- **Reporting guideline:** a checklist of what a study report should include.
- **Disclosure statement:** a description of how AI tools were used.
- **Authorship:** credit and responsibility for a piece of research.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_05_02',
          section_id: 'sec_r3_05',
          title: '5.2 Citations, peer review and journals',
          type: 'article',
          summary: 'Verifying references, peer review, predatory journals and retractions.',
          implementation_tip: 'Never cite a paper you haven’t opened.',
          content: `### Citations, peer review and journals

Amara's supervisor encourages her to publish her findings. Two traps wait: **citations that don't exist** and **journals that aren't real journals**.

#### 1. Checking AI-suggested references

To test an AI assistant, Amara asks it for references on undiagnosed hypertension in East Africa. It gives **40**, all neatly formatted. She checks each one on **PubMed** and **Crossref**:

![Checking 40 references suggested by an AI assistant: 25 existed and supported the claim; 6 existed but did not say what the AI claimed; and 9 did not exist at all.](/lesson-images/advanced-ai-for-students-and-researchers/references.svg)

- **9** didn't exist at all: invented titles, sometimes with real authors' names.
- **6** existed but **didn't support** the claim they were attached to.
- Only **25** of 40 (62.5%) were usable.

Her rules: **never cite a paper you haven't opened**, check every DOI, and read the part you're citing. A reference manager such as **Zotero** stores the real paper with each citation.

#### 2. Peer review

When she submits, the journal sends her paper to **peer reviewers**: other researchers who check the methods and claims. Reviewers' comments can be tough; she answers each one politely and specifically, changing the paper or explaining why not.

If she's ever asked to **review** a paper, she must **not** upload the manuscript to an AI tool: it's confidential, and many publishers forbid it.

#### 3. Avoiding predatory journals

**Predatory journals** charge fees but do little or no real peer review. Publishing in one can damage a career. Warning signs:

![Warning signs of a predatory journal: a flattering email inviting you to submit; a promise of acceptance within days; fees that are unclear until after acceptance; an editorial board you cannot verify; and a name that copies a well-known journal.](/lesson-images/advanced-ai-for-students-and-researchers/predatory.svg)

Amara checks a journal with her supervisor and librarian, looks at papers it has published, and checks whether it's indexed in databases her field trusts.

#### 4. After publication

Papers are sometimes **corrected** or **retracted** when serious problems appear. Before citing a paper, especially an older or surprising one, check it hasn't been retracted; the **Retraction Watch** database helps.

#### 5. Try it yourself

1. Ask an AI assistant for five references on your topic, then check each on PubMed or Crossref.
2. Add only verified papers to your reference manager.
3. Check one journal you're considering against the warning signs.
4. Check whether any paper you rely on has been retracted.

#### 6. Learn more

- [PubMed](https://pubmed.ncbi.nlm.nih.gov/)
- [Crossref Metadata Search](https://search.crossref.org/): check DOIs and references
- [Zotero](https://www.zotero.org/): a free reference manager
- [Retraction Watch](https://retractionwatch.com/): news and a database of retracted papers`,
          lecture_notes: `#### Key points
- Of 40 AI-suggested references: 25 real and supportive, 6 real but not supporting the claim, 9 nonexistent; only 62.5% usable.
- Never cite a paper you haven’t opened; check DOIs; read the part you cite; use a reference manager.
- Answer peer reviewers politely and specifically; never upload a manuscript you’re reviewing to AI.
- Predatory journal signs: flattering emails, instant acceptance, hidden fees, unverifiable editors, copycat names. Check with your supervisor and librarian.
- Check whether papers have been retracted before citing them.

#### Words to know
- **DOI:** a permanent identifier for a published paper.
- **Peer review:** checking of a paper by other experts before publication.
- **Predatory journal:** a publication that charges fees without real peer review.
- **Retraction:** withdrawal of a published paper because of serious problems.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_05_03',
          section_id: 'sec_r3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_33',
              lesson_id: 'les_r3_05_03',
              question: 'What does IMRaD stand for?',
              options: [
                'Ideas, models, references and data, the four parts that every examiner checks in a dissertation or journal article',
                'Introduction, methods, results and discussion',
                'Index, materials, review and design',
                'Interviews, measures, ratings and dates, the four kinds of information collected in a typical health research study',
              ],
              position: 1,
            },
            {
              id: 'q_r3_34',
              lesson_id: 'les_r3_05_03',
              question: 'An AI edit changes “associated with” to “leads to”. Why is that a problem?',
              options: [
                'It is a spelling mistake',
                'It makes the sentence longer than the journal’s word limit allows, so the editor will return it for shortening',
                'It changes British spelling to American spelling, which many journals in Africa and Europe do not accept from authors',
                'It turns an association into a claim of cause the study can’t support',
              ],
              position: 2,
            },
            {
              id: 'q_r3_35',
              lesson_id: 'les_r3_05_03',
              question: 'Which use of AI in a dissertation is usually NOT acceptable?',
              options: [
                'Asking AI to point out unclear sentences',
                'Having AI write your literature review from your papers',
                'Checking your methods section against a reporting checklist with AI help, then fixing any gaps it points out yourself',
                'Using AI to suggest search terms, which you then test, adjust and record in your own search log for the review',
              ],
              position: 3,
            },
            {
              id: 'q_r3_36',
              lesson_id: 'les_r3_05_03',
              question: 'According to ICMJE and publishers, can an AI tool be an author?',
              options: [
                'Only for review articles, because original research needs human authors but reviews are mostly summaries of others',
                'Yes, if it wrote most of the paper, because authorship should go to whoever produced the largest share of the text',
                'No, because it can’t take responsibility for the work',
                'Yes, as a co-author',
              ],
              position: 4,
            },
            {
              id: 'q_r3_37',
              lesson_id: 'les_r3_05_03',
              question: 'An AI assistant suggested 40 references and 9 didn’t exist. What is the safest rule?',
              options: [
                'Never cite a paper you haven’t found and opened yourself',
                'Ask the AI assistant to replace the 9 missing references with new ones, then use all 40 because it has corrected itself',
                'Use the 31 that look most real',
                'Keep the 9 missing references but mark them as “in press”, because papers that can’t be found may not be published yet',
              ],
              position: 5,
            },
            {
              id: 'q_r3_38',
              lesson_id: 'les_r3_05_03',
              question: 'You are asked to peer review a paper. Can you upload it to an AI tool for a summary?',
              options: [
                'Yes, to save time',
                'Yes, if the paper is about AI, because the authors will expect reviewers to use AI tools when judging their work',
                'No; the manuscript is confidential and many publishers forbid it',
                'Yes, if you delete the chat afterwards, because deleted chats can’t be read by anyone else or used to train the tool',
              ],
              position: 6,
            },
            {
              id: 'q_r3_39',
              lesson_id: 'les_r3_05_03',
              question: 'Which is a warning sign of a predatory journal?',
              options: [
                'Clear fees published on its website, with waivers explained for authors from low- and middle-income countries',
                'A verified editorial board of named researchers whose university pages confirm that they work with the journal',
                'A long peer review process',
                'A promise of acceptance within a few days',
              ],
              position: 7,
            },
            {
              id: 'q_r3_40',
              lesson_id: 'les_r3_05_03',
              question: 'Before citing an older, surprising paper, what should you check?',
              options: [
                'Whether it has been corrected or retracted',
                'Whether its authors are famous',
                'Whether it has a colourful cover image, because journals only add cover images to their most important papers',
                'Whether it has more than 100 citations, because papers that are cited often can never be corrected or retracted',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_06',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 6: Workflow and funding',
      position: 7,
      lessons: [
        {
          id: 'les_r3_06_01',
          section_id: 'sec_r3_06',
          title: '6.1 A reproducible workflow',
          type: 'article',
          summary: 'Scripts, versions, logs and checking AI-written code.',
          implementation_tip: 'Check code against hand calculations.',
          content: `### A reproducible workflow

Six months after collecting her data, Amara's examiner asks: "How exactly did you get 27.5%?" A **reproducible workflow** means she can show every step, and get the same answer again.

#### 1. The parts of the workflow

![Amara’s reproducible workflow: raw data stored untouched; a cleaning script that records every change; an analysis script that produces every table and figure; a reference manager for sources; dated versions of the dissertation; and a project log including AI use.](/lesson-images/advanced-ai-for-students-and-researchers/workflow.svg)

- **Raw data stays untouched.** All changes happen in a **script**, so anyone can see what was done: "removed 2 participants with incomplete readings".
- **One analysis script** produces every number, table and figure. If the data changes, she re-runs it instead of retyping numbers.
- **Versions:** dated copies, or version control such as Git, so she can go back.
- **The project log** records decisions and her AI use.

#### 2. AI coding assistants, with checks

Amara isn't a programmer, but an AI assistant helps her write analysis code in R. Her rules:

1. **Use made-up or anonymised data** when asking for help with code (Lesson 4.2).
2. **Understand every line** before using it; ask the AI to explain anything unclear.
3. **Check against a known answer.** Her script's prevalence must equal 88 ÷ 320 = 27.5%, which she worked out by hand. If it doesn't, the code is wrong.
4. **Check the counts:** do the numbers of men and women add up to 320?

![Checking AI-written analysis code: run it on the data; compare the results with numbers worked out by hand, such as 88 out of 320 is 27.5%; check that group counts add up; and only then use the results.](/lesson-images/advanced-ai-for-students-and-researchers/code-check.svg)

In one early version, the AI's code silently dropped participants with any missing value, giving 291 people instead of 320. The hand check caught it.

#### 3. Sharing

Where ethics approval and consent allow, researchers increasingly share **anonymised data and code** in repositories such as **OSF**, so others can check and reuse their work. Amara's consent form asked permission to share anonymised data; most participants agreed.

#### 4. Try it yourself

1. Set up folders for raw data, scripts, outputs and writing.
2. Move one calculation from a hand-edited spreadsheet into a script.
3. Check an AI-written script against a number you've worked out by hand.
4. Start a project log, including AI use.

#### 5. Learn more

- [Open Science Framework](https://osf.io/): storing and sharing data and code
- [Zotero](https://www.zotero.org/): a free reference manager
- [Center for Open Science: Preregistration](https://www.cos.io/initiatives/prereg)`,
          lecture_notes: `#### Key points
- Reproducible workflow: untouched raw data, cleaning and analysis scripts, a reference manager, dated versions and a project log.
- One analysis script produces every number, table and figure.
- AI code: use made-up or anonymised data; understand every line; check against hand calculations (88 ÷ 320 = 27.5%); check counts.
- An AI script silently dropped participants (291 instead of 320); the hand check caught it.
- Share anonymised data and code where ethics approval and consent allow.

#### Words to know
- **Reproducible:** able to be repeated to get the same results.
- **Script:** a file of code that carries out steps automatically.
- **Version control:** a system that records changes to files over time.
- **Repository:** an online store for research data and code.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_06_02',
          section_id: 'sec_r3_06',
          title: '6.2 Grants and sharing your results',
          type: 'article',
          summary: 'Budgets with workings, applications and sharing findings.',
          implementation_tip: 'Justify every budget line.',
          content: `### Grants and sharing your results

Amara's study needs money for research assistants, blood pressure monitors and transport. She applies for a small university research grant of **KSh 450,000**.

#### 1. The budget

![Amara’s grant budget of KSh 450,000 in four groups: people (research assistants and transcription) KSh 160,000; fieldwork (transport, refreshments and blood pressure monitors) KSh 156,000; fees and sharing results KSh 80,000; and contingency KSh 54,000.](/lesson-images/advanced-ai-for-students-and-researchers/budget.svg)

| Item | Working | KSh |
|---|---|---|
| Research assistants | 2 people × 20 days × KSh 3,000 | 120,000 |
| Blood pressure monitors | 4 × KSh 8,000 | 32,000 |
| Transport | Outreach days and interviews | 60,000 |
| Participant refreshments | 320 × KSh 200 | 64,000 |
| Transcription and software | Approved service | 40,000 |
| Ethics review and licence fees | Check current fees | 30,000 |
| Dissemination | Community meetings, a conference | 50,000 |
| Contingency | 12% of the total | 54,000 |
| **Total** | | **450,000** |

Every line is **justified** with a working. Reviewers distrust round guesses.

#### 2. Writing the application

- **Answer the funder's questions**, in their order, within their word limits.
- State the **problem**, your **question**, your **methods** and **why it matters**, with your sample size and timeline.
- AI can help check clarity and that every criterion is covered. Many funders now ask about AI use in applications; **follow their rules**, and never let AI invent preliminary results or references.

#### 3. Sharing results beyond the dissertation

![Ways Amara shares her results: the dissertation and a journal paper for academics; a one-page summary for the county health department; a talk at the community health outreach meeting; and a conference poster.](/lesson-images/advanced-ai-for-students-and-researchers/sharing.svg)

- For the **county health department**, a one-page summary: "about 1 in 4 adults screened had undiagnosed high blood pressure; transport cost and long queues stopped follow-up; we suggest follow-up checks at the next outreach day."
- For the **community**, a short talk in Swahili, with no jargon.
- AI is good at drafting plain-language versions; Amara checks they don't overstate what she found.

#### 4. Try it yourself

1. Build a budget with a working for every line and a contingency.
2. Map your funder's criteria to sections of your application.
3. Write a one-page summary of your (real or planned) findings for a non-academic audience.

#### 5. Learn more

- [National Commission for Science, Technology and Innovation (NACOSTI)](https://www.nacosti.go.ke/): research funding and licences in Kenya
- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)`,
          lecture_notes: `#### Key points
- Grant of KSh 450,000: research assistants 2 × 20 × 3,000 = 120,000; monitors 4 × 8,000 = 32,000; transport 60,000; refreshments 320 × 200 = 64,000; transcription 40,000; fees 30,000; dissemination 50,000; contingency 54,000 (12%).
- Justify every line with a working; reviewers distrust round guesses.
- Answer the funder’s questions in order; follow their AI rules; never let AI invent results or references.
- Share results with academics, the county health department (one page), the community (a plain talk) and researchers (a poster); check plain-language versions don’t overstate findings.

#### Words to know
- **Grant:** money given to fund research.
- **Contingency:** money set aside for unexpected costs.
- **Dissemination:** sharing research results with the people who can use them.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_06_03',
          section_id: 'sec_r3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r3_41',
              lesson_id: 'les_r3_06_03',
              question: 'Why should raw data stay untouched, with all changes made in a script?',
              options: [
                'Because scripts are faster to type',
                'Because raw data files are always too large to edit by hand in a spreadsheet, so a script is the only way to open them',
                'Because ethics committees ban spreadsheets for research data and only allow analysis done in programming languages',
                'So every change is recorded and the analysis can be repeated',
              ],
              position: 1,
            },
            {
              id: 'q_r3_42',
              lesson_id: 'les_r3_06_03',
              question: 'An AI-written script reports 291 participants instead of 320. What is the most likely cause?',
              options: [
                'Scripts always lose about 10% of rows when reading files, so 291 is the normal result and the script is working fine',
                'The hand count was wrong',
                'It silently dropped participants with missing values',
                'The AI tool removed participants it judged to be outliers, which is correct practice and needs no further checking',
              ],
              position: 2,
            },
            {
              id: 'q_r3_43',
              lesson_id: 'les_r3_06_03',
              question: 'How can Amara check that her AI-written prevalence code is right?',
              options: [
                'Run it twice',
                'Compare its result with 88 ÷ 320 worked out by hand',
                'Check that the code runs without any error messages, because code that runs cleanly always gives the right answer',
                'Ask the same AI tool whether the code is right, and trust the answer if it says yes in two separate conversations',
              ],
              position: 3,
            },
            {
              id: 'q_r3_44',
              lesson_id: 'les_r3_06_03',
              question: 'When asking AI for help with analysis code, which data should you use?',
              options: [
                'Participants’ phone numbers',
                'The full participant spreadsheet with names',
                'Interview recordings',
                'Made-up or anonymised data',
              ],
              position: 4,
            },
            {
              id: 'q_r3_45',
              lesson_id: 'les_r3_06_03',
              question: 'Two research assistants work 20 days each at KSh 3,000 a day. What is the cost?',
              options: [
                'KSh 120,000',
                'KSh 240,000',
                'KSh 6,000',
                'KSh 60,000',
              ],
              position: 5,
            },
            {
              id: 'q_r3_46',
              lesson_id: 'les_r3_06_03',
              question: 'A budget totals KSh 396,000 before contingency, within a KSh 450,000 grant. What is the contingency?',
              options: [
                'KSh 45,000',
                'KSh 4,500',
                'KSh 54,000',
                'KSh 96,000',
              ],
              position: 6,
            },
            {
              id: 'q_r3_47',
              lesson_id: 'les_r3_06_03',
              question: 'Why should every budget line have a working, such as 320 × KSh 200?',
              options: [
                'It is required by the tax office for every research grant, and budgets without workings are rejected automatically',
                'Reviewers can see it is realistic and not a round guess',
                'It lets the researcher round every line up to the nearest KSh 100,000, which funders prefer for simpler accounting',
                'Funders pay more for longer budgets',
              ],
              position: 7,
            },
            {
              id: 'q_r3_48',
              lesson_id: 'les_r3_06_03',
              question: 'What is the best way to share findings with a county health department?',
              options: [
                'A clear one-page summary with the main findings and suggestions',
                'A message on social media tagging the department, because public posts reach decision-makers faster than reports',
                'A long list of every statistical test run, with p-values and confidence intervals, so officials can judge each result',
                'The full dissertation only',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r3_07',
      course_id: 'crs_ai_students_advanced_84',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_r3_07_01',
          section_id: 'sec_r3_07',
          title: '7.1 Capstone: a research proposal',
          type: 'article',
          summary: 'Bring the course together in a proposal with methods, ethics, budget and limitations.',
          implementation_tip: 'State limitations honestly.',
          content: `### Capstone: a research proposal

Now bring the course together. Amara's dissertation began as a **research proposal**; yours can too. A strong proposal convinces a supervisor, an ethics committee and a funder that the study is worth doing and will be done well.

#### 1. Amara's proposal at a glance

| Section | Amara's content | From |
|---|---|---|
| **Question** | How common is undiagnosed high blood pressure among adults 30+ at outreach days in two Nairobi sub-counties, and what stops follow-up? | 1.1 |
| **Design** | Mixed methods: cross-sectional survey and 16 interviews | 1.1 |
| **Protocol** | Analysis plan in advance; pre-registered on OSF; AI log | 1.2 |
| **Evidence** | Systematic search, PRISMA flow, AI as second screener; 18 studies appraised | 2.1, 2.2 |
| **Sample size** | 289, plus 10% non-response: 322 | 3.1 |
| **Analysis** | Prevalence with 95% CI; exploratory comparisons labelled | 3.2 |
| **Interviews** | Thematic analysis with AI-suggested codes; agreement checked | 4.1 |
| **Ethics and data** | Ethics committee, NACOSTI licence, site permission; data plan | 4.2 |
| **Writing** | IMRaD with STROBE; disclosure statement | 5.1 |
| **Sources** | Every reference verified | 5.2 |
| **Workflow** | Scripts, versions, project log | 6.1 |
| **Budget** | KSh 450,000 with a 12% contingency | 6.2 |

![The parts of a research proposal in order: question and design; what is already known; methods and sample size; analysis plan; ethics and data protection; AI use; timeline and budget; and how results will be shared.](/lesson-images/advanced-ai-for-students-and-researchers/proposal-map.svg)

#### 2. Limitations, stated honestly

Every study has limits. Amara writes hers plainly:

- People who attend outreach days may differ from those who don't, so results may not apply to all adults.
- Blood pressure was measured on one day (averaging three readings), not on separate days as a diagnosis requires.
- Comparisons between groups are exploratory.

Stating limits **builds** trust with examiners.

#### 3. Your capstone

Write your own research proposal, about **five pages**:

1. **Question** (checked with FINER or PICO) and **design**.
2. **What's known:** a short summary of a systematic or structured search.
3. **Methods:** participants, measurements and **sample size** with working.
4. **Analysis plan**, with exploratory analyses labelled.
5. **Ethics, data protection and AI use**, including your data management plan.
6. **Timeline** with fixed deadlines, and a **budget** with workings.
7. **Limitations** and how you'll **share results**.

Ask your supervisor for feedback before submitting anything formally. Use AI to critique your draft, never to write it.

#### 4. Learn more

- [EQUATOR Network: reporting guidelines](https://www.equator-network.org/): checklists for your design
- [ICMJE Recommendations](https://www.icmje.org/recommendations/): conduct, reporting and publication of research`,
          lecture_notes: `#### Key points
- A proposal covers question and design, what’s known, methods and sample size, analysis plan, ethics, data and AI use, timeline, budget, limitations and sharing.
- Amara: mixed methods; 322 participants (289 plus 10%); prevalence with 95% CI; 16 interviews; ethics committee, NACOSTI and site approval; KSh 450,000 budget.
- State limitations honestly: who attends outreach, single-day measurements, exploratory comparisons.
- Your capstone: about five pages; get supervisor feedback; AI critiques, never writes.

#### Words to know
- **Research proposal:** a document setting out a planned study for approval or funding.
- **Limitation:** a weakness in a study that affects how its results can be used.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r3_07_02',
          section_id: 'sec_r3_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the calculations before the test.',
          content: `### Course review and next steps

You've covered a whole research project. This lesson pulls the big ideas together.

![Course review: designing research; evidence; numbers; people and data; writing and publishing; workflow and funding.](/lesson-images/advanced-ai-for-students-and-researchers/review-map.svg)

#### 1. The big ideas

1. **Focus the question** and match the design to it.
2. **Plan in advance**, and record changes with reasons.
3. **Test AI before trusting it**: measure what screening misses and how coding agrees.
4. **Be precise about uncertainty**: confidence intervals, honest p-values, no p-hacking.
5. **Protect participants**: approvals, consent, and no identifiable data in unapproved AI.
6. **Your work is yours**: AI critiques and assists; you write, decide and disclose.
7. **Verify every source.**
8. **Make it reproducible**, and check code against hand calculations.

#### 2. Key numbers to revise

| Calculation | Example |
|---|---|
| PRISMA flow | 1,240 − 310 = 930 screened; 90 full texts; 18 included |
| Screening recall and precision | 38 ÷ 40 = 95%; 38 ÷ 60 ≈ 63% |
| Weighted average | 660 ÷ 2,500 ≈ 26.4% |
| Sample size | 1.96² × 0.25 × 0.75 ÷ 0.05² ≈ 289; ÷ 0.9 → 322 |
| Prevalence and CI | 88 ÷ 320 = 27.5% (22.6% to 32.4%) |
| Many tests | 1 − 0.95²⁰ ≈ 64% |
| Kappa | (0.80 − 0.52) ÷ (1 − 0.52) ≈ 0.58 |
| References | 25 of 40 usable (62.5%) |
| Budget | 2 × 20 × KSh 3,000 = KSh 120,000 |

#### 3. Before the final test

- Re-read the **Key points** under each lesson.
- Practise each calculation in the table.
- Retake any module quiz you scored under 80% on.

The final test has **30 questions** and takes **45 minutes**. You need **70%** to pass.

#### 4. What next?

- Finish your **research proposal** and discuss it with your supervisor.
- Try [Python for Data Analysis](/courses/python-for-data-analysis) to analyse research data with code.
- Revisit the [beginner course](/courses/ai-for-students-and-researchers) for study habits that support research.

#### 5. Learn more

- [American Statistical Association: Statement on p-values](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf)
- [ICMJE Recommendations](https://www.icmje.org/recommendations/)`,
          lecture_notes: `#### Key points
- The big ideas: focus the question, plan in advance, test AI before trusting it, be precise about uncertainty, protect participants, keep the work yours, verify sources, make it reproducible.
- Revise: PRISMA flow, recall and precision, weighted averages, sample size, prevalence and CI, many tests, kappa, references, budgets.
- The final test: 30 questions, 45 minutes, 70% to pass.

#### Words to know
- **Revision:** going back over what you learned before a test.
- **Pass mark:** the score needed to pass; here, 70%.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
