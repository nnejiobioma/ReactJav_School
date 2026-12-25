import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Advanced AI for Teachers and Schools: Leading AI Across a Whole School. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_TEACHERS_ADVANCED_COURSE: Course = {
  id: 'crs_ai_teachers_advanced_78',
  instructor_id: 'usr_instructor_001',
  title: 'Advanced AI for Teachers and Schools: Leading AI Across a Whole School',
  slug: 'advanced-ai-for-teachers-and-schools',
  description: 'For teachers, heads of department and school leaders ready to lead AI across a whole school. Build an AI strategy from a staff survey; use research evidence and run a fair pilot with a comparison group; design an AI literacy curriculum from age 5 to 18; use AI in ways that help pupils think rather than think for them; redesign assessment with clear AI-use levels; check AI-assisted marking for accuracy and bias; support pupils with special educational needs and multilingual families; carry out a data protection impact assessment; choose and buy tools safely; train every member of staff; and keep families and pupils involved. Ends with a costed 12-month school AI plan and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Advanced',
  outcome_hook: 'Lead AI across a whole school, with evidence, safeguards and a costed plan.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'School AI Strategy',
    'Evidence & Fair Pilots',
    'AI Literacy Curriculum Design',
    'Assessment Redesign',
    'Checking AI-Assisted Marking',
    'Inclusion & Multilingual Families',
    'Data Protection & Safe Procurement',
    'Staff Training & Change Leadership',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/advanced-ai-for-teachers-and-schools.svg',
  is_published: true,
  created_at: '2027-01-16T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_teachers_advanced_78',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_t3_00',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_t3_00_00',
          section_id: 'sec_t3_00',
          title: 'Course guide: Advanced AI for Teachers and Schools',
          type: 'article',
          summary: 'What you’ll learn, how the course works and the running example.',
          implementation_tip: 'Start your school AI plan file now; each lesson adds a page.',
          content: `### Welcome to Advanced AI for Teachers and Schools

In [AI for Teachers and Schools](/courses/ai-for-teachers-and-schools) you learned to plan lessons and make resources with AI, give feedback, teach pupils about AI, handle academic integrity, support inclusion, protect pupils' data and help write a school AI policy.

This **advanced** course is for **leading AI across a whole school**: deciding what to do first, finding out what really works, changing the curriculum and assessment, keeping every pupil safe and included, buying the right tools and bringing staff and families with you.

![From the beginner course to the advanced course: using AI in your own lessons becomes a whole-school strategy; trying a tool becomes running a fair pilot; banning or allowing AI becomes clear AI-use levels for each task; a policy on paper becomes training every member of staff.](/lesson-images/advanced-ai-for-teachers-and-schools/basic-to-advanced.svg)

#### 1. What you'll be able to do by the end

- Build a **school AI strategy** from a staff survey, with measurable goals.
- Read **research evidence** and run a **fair pilot** with a comparison group.
- Design an **AI literacy curriculum** that grows from age 5 to 18.
- Use AI in ways that make pupils **think harder, not less**.
- Redesign assessment with clear **AI-use levels** for each task.
- Check **AI-assisted marking** for accuracy and bias, with teachers deciding every grade.
- Support pupils with **special educational needs** and **multilingual families**.
- Carry out a **data protection impact assessment** and follow the rules on children's data and AI.
- **Choose and buy tools** with a fair scorecard and an exit plan.
- **Train every member of staff** and protect their wellbeing.
- Keep **families and pupils** involved, and review your policy each term.
- Bring it together in a **costed 12-month school AI plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. AI for Teachers and Schools, or experience leading something in a school |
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

**What you should know first.** You should have used an AI assistant to plan or make resources, and know that AI can be confidently wrong. You don't need to be a head teacher: heads of department, digital leads and classroom teachers who want to lead change are all welcome. No coding is needed.

**A running example.** In the beginner course you met **Lucía**, who teaches history and English at a made-up international school in Valencia, Spain. Two years later she leads the school's **AI working group**:

| | The school |
|---|---|
| **Pupils** | About **900**, aged 3 to 18, from more than 30 countries |
| **Staff** | **75 teachers** plus support staff, on a junior and a senior campus |
| **Languages** | Teaching in English and Spanish; about **30%** of pupils speak another language at home |
| **Support** | **81 pupils** (9%) have a plan for special educational needs |

You'll meet **Ms Iyer** again, the deputy head responsible for safeguarding and data protection, and **Mr Banda**, who teaches 8-year-olds at the junior campus. (Lucía, her colleagues and the school are made up. Money is in euros, €.)

**Rules in this course.** Lucía's school is in Spain, so EU rules apply, such as the GDPR and the EU AI Act. Each lesson also links to guidance from UNESCO, the UK Department for Education and others, because the ideas apply in most countries. Laws and guidance change, so always check the current versions for your country.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Strategy and evidence** | A school AI strategy; evidence and fair pilots | About 2 hours |
| **2. Curriculum and teaching** | An AI literacy curriculum; teaching that makes pupils think | About 2 hours |
| **3. Assessment** | Redesigning assessment; checking AI-assisted marking | About 2 hours |
| **4. Inclusion** | Special educational needs and accessibility; multilingual pupils and families | About 2 hours |
| **5. Data, safety and tools** | Data protection and safeguarding; choosing and buying tools | About 2 hours |
| **6. People and change** | Training every member of staff; families, pupils and policy review | About 2 hours |
| **7. Capstone and final test** | A 12-month school AI plan, then revision | About 3 hours |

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
- Access to an AI assistant your school allows. A free plan is enough to follow along; **never paste pupils' personal data into an unapproved tool**.
- Ideally, your school's AI policy, timetable and a rough idea of staff workload.
- A document for your **school AI plan file**: each lesson adds a page, and the capstone brings them together.

> **Free route:** every lesson can be followed with a free AI assistant, a free spreadsheet and the free official guidance linked in each lesson.

#### 6. Related ReactJav courses

- [AI for Teachers and Schools](/courses/ai-for-teachers-and-schools): the beginner course.
- [AI for Students and Researchers](/courses/ai-for-students-and-researchers): what pupils and students learn about using AI well.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): risk registers, impact assessments and AI rules in depth.
- [Advanced AI for Business](/courses/advanced-ai-for-business): business cases, scorecards and running AI projects.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- This course is about leading AI across a whole school: strategy, evidence, curriculum, assessment, inclusion, data, tools, staff and families.
- You need the beginner course or experience leading something in a school; no coding is needed.
- The running example is Lucía, who leads the AI working group at a made-up international school in Valencia with about 900 pupils and 75 teachers.
- EU rules apply in the example, but each lesson links to guidance that applies in most countries; check the current rules for yours.

#### Words to know
- **AI working group:** a small team of staff who plan and oversee AI use across the school.
- **Special educational needs (SEN):** needs that mean a pupil requires extra or different support to learn.
- **School AI plan file:** the document you build through the course, ending in the capstone.`,
          duration_seconds: 900,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_t3_00_01',
          section_id: 'sec_t3_00',
          title: 'Starting quiz',
          type: 'quiz',
          summary: 'Check what you already know before you start.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_pre_1',
              lesson_id: 'les_t3_00_01',
              question: 'Why does a school pilot of an AI tool need a comparison group?',
              options: [
                'To make the pilot finish sooner',
                'To tell the tool’s effect apart from changes that would have happened anyway',
                'So that more teachers can try the tool at the same time during the pilot weeks',
                'Because the tool’s company usually asks for one in its contract before any pilot starts',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_t3_pre_2',
              lesson_id: 'les_t3_00_01',
              question: 'What is "cognitive offloading" when pupils use AI?',
              options: [
                'Letting the AI do the thinking, so the pupil learns less',
                'Saving work to the cloud',
                'Turning off a tool for a while so that the pupil can rest their eyes',
                'Sharing a device with a classmate when the school has too few computers',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_t3_pre_3',
              lesson_id: 'les_t3_00_01',
              question: 'What is an AI-use level for an assessment task?',
              options: [
                'A score showing how skilled each pupil is at using AI tools in their work',
                'A clear label saying how much AI pupils may use on that task',
                'The price band an AI tool falls into on the school’s list of approved tools',
                'A grade given by an AI tool',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_t3_pre_4',
              lesson_id: 'les_t3_00_01',
              question: 'Should an AI tool decide pupils’ final grades on its own?',
              options: [
                'Yes, if pupils and their families agree to it at the start of the year',
                'Yes, for coursework, as long as teachers still mark the exams themselves',
                'No: a teacher should check and decide every grade',
                'Yes, if it is faster than a teacher',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_t3_pre_5',
              lesson_id: 'les_t3_00_01',
              question: 'Why should AI translations of letters to families be checked?',
              options: [
                'AI can change the meaning, such as a date or a deadline',
                'Because AI translation tends to make letters far too short to be useful',
                'Because families usually dislike letters that have been translated by a machine',
                'Because translation is never allowed',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_t3_pre_6',
              lesson_id: 'les_t3_00_01',
              question: 'What is a data protection impact assessment (DPIA)?',
              options: [
                'A survey of how much staff like a new tool after using it for a few weeks in their own classes each day',
                'A yearly bill from the supplier for storing the school’s data safely in the cloud',
                'A check of the risks to people’s data before starting something new, and how to reduce them',
                'A test of how fast a tool runs',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_t3_pre_7',
              lesson_id: 'les_t3_00_01',
              question: 'Why should a school plan how to leave a tool before buying it?',
              options: [
                'So staff never have to learn how to use a new tool again in the future',
                'So it can avoid paying for the tool',
                'Because AI tools nearly always stop working within a year of being bought',
                'So it can get its data back and switch tools without losing work',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_t3_pre_8',
              lesson_id: 'les_t3_00_01',
              question: 'What is a good use of time that AI saves teachers?',
              options: [
                'Cutting teachers’ pay',
                'Making classes larger so the school needs fewer teachers in each subject next year',
                'Filling it with extra meetings and new reports so that nothing is wasted',
                'Protecting it for planning, feedback and wellbeing, rather than adding new tasks',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_01',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 1: Strategy and evidence',
      position: 2,
      lessons: [
        {
          id: 'les_t3_01_01',
          section_id: 'sec_t3_01',
          title: '1.1 From classroom tool to school strategy',
          type: 'article',
          summary: 'A staff survey, a vision, priorities and measurable goals.',
          implementation_tip: 'Approved tools and clear rules come first.',
          content: `### From classroom tool to school strategy

Some of Lucía's colleagues use AI every day; others have never tried it; a few think it should be banned. Pupils use it at home whatever the school says. Without a plan, each teacher makes up their own rules, data goes into tools nobody has checked, and the time AI could save is lost. Lucía's first job is to turn scattered use into a **school strategy**.

#### 1. Start with a survey, not a tool

Before choosing any tool, the working group asks every teacher about their workload and how they use AI now. **63 of 75 teachers** reply, a response rate of **84%**, high enough to trust the picture.

![Teachers’ average weekly hours outside lessons at Lucía’s school, from the staff survey: planning 4 hours; marking and feedback 3.5 hours; admin and reports 2.5 hours; contact with families 1.5 hours; 11.5 hours in total.](/lesson-images/advanced-ai-for-teachers-and-schools/workload.svg)

- Teachers spend about **11.5 hours a week** outside lessons on planning (4), marking and feedback (3.5), admin and reports (2.5) and contact with families (1.5).
- **38%** already use AI for planning, mostly on their own personal accounts.
- **Over half** are unsure what pupils are allowed to do with AI.
- The biggest worries are **pupils' data**, **cheating** and **being replaced**.

This tells Lucía where AI might help most (planning and feedback), where the risks are (personal accounts holding pupil information) and what staff need (clear rules and reassurance).

#### 2. A vision people can repeat

The working group writes a short vision that answers **why** the school uses AI:

> *We use AI to give teachers more time for teaching, to help every pupil learn, and to prepare pupils for a world with AI, while keeping pupils safe, their data private and teachers in charge of every decision about learning.*

Every later choice is checked against it. A tool that saves time but puts pupil data at risk fails the vision.

#### 3. Priorities: value and effort

![The working group’s priorities by value and effort: approved tools and clear rules, high value and low effort, do first; planning support for teachers, high value and medium effort; feedback support, high value and medium effort; an AI literacy curriculum, high value and high effort; AI tutors for pupils, uncertain value and high effort, test later.](/lesson-images/advanced-ai-for-teachers-and-schools/priorities.svg)

The first priority isn't a clever tool. It's **approved tools and clear rules**, because everything else depends on them: staff can't use AI safely, and pupils can't be taught fairly, until everyone knows what is allowed.

#### 4. Goals you can measure

Each priority gets a goal with a number and a date:

- By the end of term 1, **every teacher** has an approved AI tool and has finished the basic training.
- By the end of the year, teachers spend **at least 1 hour less a week** on planning and feedback, **without** a drop in lesson quality.
- By the end of the year, **90% of pupils** in the senior school can say what AI use is allowed on their next assessment.
- **No** pupil personal data in unapproved tools, checked each term.

#### 5. Who does what

- **The working group** (Lucía, Ms Iyer, a head of department from each campus, an IT lead and a pupil representative) plans and reports to the leadership team each half term.
- **Ms Iyer** signs off anything involving pupil data or safeguarding.
- **AI champions**, one in each department, help colleagues and collect feedback (Module 6).

#### 6. Try it yourself

1. Write five survey questions about workload, current AI use and worries, and decide how you'll get a good response rate.
2. Write a vision of no more than three lines that says why your school uses AI.
3. List five AI ideas and sort them by value and effort, with foundations first.
4. Turn your top two ideas into goals with a number and a date.

#### 7. Learn more

- [UNESCO: Artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence): UNESCO’s guidance and frameworks on AI in education
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)
- [TeachAI: AI Guidance for Schools Toolkit](https://www.teachai.org/toolkit): templates for school AI guidance`,
          lecture_notes: `#### Key points
- Start with a staff survey, not a tool: 63 of 75 teachers replied (84%).
- Teachers spend about 11.5 hours a week outside lessons: planning 4, marking and feedback 3.5, admin 2.5, families 1.5.
- A short vision says why the school uses AI; every choice is checked against it.
- Sort ideas by value and effort; approved tools and clear rules come first because everything depends on them.
- Goals need a number and a date, such as at least 1 hour a week saved without a drop in quality.

#### Words to know
- **Response rate:** the share of people asked who reply to a survey.
- **Vision:** a short statement of why an organisation does something.
- **AI champion:** a member of staff in each team who helps colleagues and gathers feedback.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_t3_01_02',
          section_id: 'sec_t3_01',
          title: '1.2 Evidence and running a fair pilot',
          type: 'article',
          summary: 'Reading research and piloting with a comparison group.',
          implementation_tip: 'Subtract what would have happened anyway.',
          content: `### Evidence and running a fair pilot

Companies selling AI tools to schools promise a lot. Lucía wants to know what really works, first from **research**, then from a **fair pilot** in her own school.

#### 1. What the research says

Good evidence on AI in schools is still limited, but it's growing. One of the clearest studies so far is a trial funded by the **Education Endowment Foundation (EEF)**, an English charity that tests what works in schools:

- Science teachers in secondary schools in England were split at random. One group used ChatGPT, **with a guide** on how to use it well, to plan lessons; the other planned as usual.
- The ChatGPT group spent about **56 minutes a week** planning, against about **82 minutes** for the other group: a saving of about **25 minutes a week**, or **31%**.
- The **quality** of lesson resources, judged by experts who didn't know which group they came from, **didn't appear to differ**.

Notice what this does and doesn't tell you. It's one subject, one age group and one country, and it measured planning time, not pupils' learning. It suggests that AI **with a guide** can save planning time without lowering quality. It doesn't prove that every AI tool improves learning.

**Reading any study, ask:** Who was in it? Was there a fair comparison? What exactly was measured? Who paid for it? Has anyone else found the same?

#### 2. Why a comparison group matters

![Lucía’s six-week pilot: 16 teachers using AI for planning and feedback, and 16 similar teachers who didn’t. Planning time fell from 4 to 2.9 hours a week in the pilot group and from 4 to 3.9 in the comparison group, so the effect of AI was about 1 hour. Feedback time fell from 3.5 to 2.9 hours in the pilot group and from 3.5 to 3.4 in the comparison group, an effect of about half an hour.](/lesson-images/advanced-ai-for-teachers-and-schools/pilot.svg)

Lucía runs a six-week pilot. **16 teachers** use an approved AI tool for planning and feedback, with a short guide. **16 similar teachers** (same mix of subjects and experience) carry on as usual. Everyone logs their time for a week before and a week at the end.

- Pilot group planning time: 4.0 → **2.9** hours a week (down 1.1).
- Comparison group: 4.0 → **3.9** (down 0.1), because the second half of term is often quieter.
- **Effect of AI** = 1.1 − 0.1 = about **1 hour a week** on planning.
- Feedback: pilot 3.5 → 2.9 (down 0.6); comparison 3.5 → 3.4 (down 0.1); effect about **0.5 hours**.
- **Total: about 1.5 hours a week** per teacher.

Without the comparison group, Lucía would have claimed 1.7 hours, giving AI credit for a quieter few weeks. Comparing the **change** in each group like this is called a **difference-in-differences**.

#### 3. Did quality hold up?

Saving time is worthless if lessons get worse. Heads of department rate **40 lesson plans** on a 1 to 4 scale **without knowing** which group wrote them. Pilot plans average **3.1**; comparison plans **3.0**. With so few plans, that's best read as "no sign of a drop", not "AI made plans better".

#### 4. What it could mean for the school

If **60 of 75 teachers** (80%) use it as well as the pilot group:

- 60 × 1.5 hours = **90 hours a week**.
- Over a **36-week** school year: 90 × 36 = **3,240 hours**.
- At about 1,440 working hours a year for a full-time teacher (36 weeks × 40 hours), that's like **2.25 extra teachers' worth** of time, if it's protected for teaching rather than filled with new tasks (Module 6).

#### 5. Pilot rules

- Decide **what you'll measure** and **how you'll judge success** before you start.
- Use a **comparison group** that's as similar as possible.
- Measure **quality**, not just time, and judge it **blind**.
- Keep pupils' personal data **out** of the pilot unless the tool has passed the data checks in Module 5.
- Report honestly, including what **didn't** work.

#### 6. Try it yourself

1. Find one study on AI in education and answer the five questions in section 1.
2. Plan a six-week pilot: who's in each group, what you'll measure and how you'll judge quality blind.
3. Using made-up numbers, work out the effect of AI with a difference-in-differences.
4. Scale it up: hours a week across your staff and hours a year.

#### 7. Learn more

- [EEF: Teachers using ChatGPT with a guide can cut planning time by over 30%](https://educationendowmentfoundation.org.uk/news/teachers-using-chatgpt-alongside-a-guide-to-support-them-to-use-it-effectively-can-cut-lesson-planning-time-by-over-30-per-cent): the news release on the trial
- [EEF: ChatGPT in lesson preparation trial](https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/choices-in-edtech-using-generative-ai-chatgpt-for-ks3-science-lesson-preparation-2024-teacher-choices-trial): the full project page and report
- [EEF: Teaching and Learning Toolkit](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit): evidence summaries on many teaching approaches`,
          lecture_notes: `#### Key points
- In an EEF-funded trial, science teachers using ChatGPT with a guide planned in about 56 minutes a week against about 82: a 31% (25-minute) saving, with no apparent drop in quality.
- One study measures one thing in one setting: ask who was in it, the comparison, what was measured, who paid and whether others agree.
- Lucía’s pilot: planning effect −1.0 hour (−1.1 vs −0.1); feedback effect −0.5 hour (−0.6 vs −0.1); total 1.5 hours a week per teacher.
- Without a comparison group she would have claimed 1.7 hours.
- 60 teachers × 1.5 hours × 36 weeks = 3,240 hours a year, about 2.25 full-time teachers’ worth.

#### Words to know
- **Comparison group:** similar people who don’t get the change, so you can see what would have happened anyway.
- **Difference-in-differences:** the change in the pilot group minus the change in the comparison group.
- **Blind rating:** judging work without knowing which group it came from.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_01_03',
          section_id: 'sec_t3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 1.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_01',
              lesson_id: 'les_t3_01_03',
              question: '63 of 75 teachers reply to the staff survey. What is the response rate?',
              options: [
                '63%',
                '75%',
                '84%',
                '92%',
              ],
              position: 1,
            },
            {
              id: 'q_t3_02',
              lesson_id: 'les_t3_01_03',
              question: 'Why do approved tools and clear rules come first in Lucía’s priorities?',
              options: [
                'Everything else depends on them: staff and pupils need to know what’s allowed',
                'They are the most expensive item, so the school must buy them early in the year',
                'They make the best headline for families in the school newsletter each term',
                'They replace the need for training',
              ],
              position: 2,
            },
            {
              id: 'q_t3_03',
              lesson_id: 'les_t3_01_03',
              question: 'Which is a goal you can measure?',
              options: [
                'AI will transform learning',
                'The school will use AI in a modern way that impresses visitors, families and inspectors alike',
                'Teachers will feel much better about AI and really enjoy using it in all of their lessons over the coming school year',
                'Teachers spend at least 1 hour less a week on planning and feedback by the end of the year, with no drop in quality',
              ],
              position: 3,
            },
            {
              id: 'q_t3_04',
              lesson_id: 'les_t3_01_03',
              question: 'In the EEF-funded trial, about how much planning time did teachers using ChatGPT with a guide save?',
              options: [
                'About 25 minutes a week, or 31%',
                'About 4 hours a week, or about 80%',
                'No time at all',
                'About 5 minutes a week, or about 6%',
              ],
              position: 4,
            },
            {
              id: 'q_t3_05',
              lesson_id: 'les_t3_01_03',
              question: 'Planning time falls by 1.1 hours in the pilot group and by 0.1 hours in the comparison group. What is the effect of AI?',
              options: [
                'About 1.1 hours a week',
                'About 1.0 hour a week',
                'About 0.1 hours a week',
                'About 1.2 hours a week',
              ],
              position: 5,
            },
            {
              id: 'q_t3_06',
              lesson_id: 'les_t3_01_03',
              question: 'Why were lesson plans rated without knowing which group wrote them?',
              options: [
                'So the pilot teachers could rate their own plans and explain their choices to others',
                'To make the rating finish faster',
                'Because the plans had no names written on them anyway, so it made no difference',
                'So the raters’ expectations couldn’t affect the scores',
              ],
              position: 6,
            },
            {
              id: 'q_t3_07',
              lesson_id: 'les_t3_01_03',
              question: '60 teachers each save 1.5 hours a week over a 36-week year. How many hours is that?',
              options: [
                '90 hours',
                '540 hours',
                '3,240 hours',
                '2,160 hours',
              ],
              position: 7,
            },
            {
              id: 'q_t3_08',
              lesson_id: 'les_t3_01_03',
              question: 'A study found AI saved planning time in secondary science in England. What can you safely conclude?',
              options: [
                'Lesson quality always rises with AI',
                'AI with a guide can save planning time there; other subjects and effects on learning need checking',
                'Every AI tool improves pupils’ learning in every subject, at every age and in every country in the world',
                'AI never saves time in other countries, because the study only looked at schools in England',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_02',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 2: Curriculum and teaching',
      position: 3,
      lessons: [
        {
          id: 'les_t3_02_01',
          section_id: 'sec_t3_02',
          title: '2.1 An AI literacy curriculum from 5 to 18',
          type: 'article',
          summary: 'UNESCO’s four areas, learning by age, age limits and staff AI literacy.',
          implementation_tip: 'Weave AI literacy into existing subjects.',
          content: `### An AI literacy curriculum from 5 to 18

Pupils at Lucía's school meet AI everywhere: in apps, search, games and homework. Some lessons already mention it, but in no particular order. The working group designs an **AI literacy curriculum** that builds year by year, so that by 18 every pupil understands AI, uses it well and questions it.

#### 1. What AI literacy means

AI literacy is more than knowing how to use a chatbot. UNESCO's **AI competency framework for students** groups it into four areas:

![The four areas of UNESCO’s AI competency framework for students: a human-centred mindset; the ethics of AI; AI techniques and applications; and AI system design. Pupils progress through three levels: understand, apply and create.](/lesson-images/advanced-ai-for-teachers-and-schools/competencies.svg)

Pupils move through three levels in each area: **understand**, **apply** and **create**. Younger pupils stay mostly at "understand"; older pupils reach "create".

#### 2. A curriculum that grows

![The AI literacy curriculum by age: ages 5 to 7, about 4 hours a year, on what computers and AI are and that they can make mistakes; ages 8 to 11, about 6 hours, on how AI learns from examples and fairness; ages 12 to 14, about 8 hours, on using AI tools well, checking answers and privacy; ages 15 to 18, about 10 hours, on AI in society, careers, law and designing simple AI solutions.](/lesson-images/advanced-ai-for-teachers-and-schools/curriculum.svg)

- **Ages 5 to 7** (about **4 hours a year**): what computers and AI are; that machines can make mistakes; sorting pictures to see how a computer "learns". No accounts on AI tools; the teacher does any demonstrations.
- **Ages 8 to 11** (about **6 hours**): how AI learns from examples; why biased examples give unfair results; spotting AI-made images. Mr Banda's class trains a simple picture sorter and sees it fail on pictures it hasn't seen.
- **Ages 12 to 14** (about **8 hours**): using AI tools well, **checking** answers against good sources, keeping personal data private, and what the school's AI-use levels mean (Module 3).
- **Ages 15 to 18** (about **10 hours**): AI in society and work, deepfakes and misinformation, the law, careers, and designing and testing a simple AI solution.

The hours are mostly **woven into existing subjects**, such as checking AI-generated history sources with Lucía, or bias in data in maths, rather than a separate subject with its own timetable.

#### 3. Age limits and accounts

Many AI tools set a **minimum age** in their terms, often 13, and some require a parent's consent for anyone under 18. Data protection law adds its own rules on children's consent; in Spain, children can consent to online services themselves from **14**. So:

- Check each tool's **terms** and the law **before** pupils use it.
- For younger pupils, use **teacher-led demonstrations** or tools made for schools with the right agreements in place.
- Never ask pupils to sign up for tools with personal accounts the school hasn't approved.

#### 4. Staff need AI literacy too

The EU AI Act requires organisations that use AI systems to take steps to make sure their **staff** have enough **AI literacy** for how they use it. Lucía's training plan in Module 6 covers this for every member of staff, not only teachers.

#### 5. Mapping and checking

Lucía builds a simple map: one row per year group, one column per area, with the subject and term where each piece is taught. Gaps and repeats jump out. At the end of each year, a short task checks what pupils can do, such as spotting the mistake in an AI answer and explaining how they checked.

#### 6. Try it yourself

1. List where AI already appears in your school's lessons, by year group.
2. Map it against the four areas and three levels; mark the gaps.
3. Plan one lesson for ages 8 to 11 and one for ages 15 to 18, woven into an existing subject.
4. Check the age limits and terms of two tools your pupils might use.

#### 7. Learn more

- [UNESCO: AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students)
- [Experience AI](https://experience-ai.org/en/): free AI lessons for 11- to 14-year-olds
- [Common Sense Education: AI literacy lessons](https://www.commonsense.org/education/collections/ai-literacy-lessons-for-grades-6-12): free classroom lessons by age
- [EU AI Act: Article 4, AI literacy](https://artificialintelligenceact.eu/article/4/)`,
          lecture_notes: `#### Key points
- UNESCO’s framework has four areas (human-centred mindset, ethics, AI techniques, AI system design) and three levels (understand, apply, create).
- Lucía’s curriculum: ages 5 to 7 about 4 hours a year; 8 to 11 about 6; 12 to 14 about 8; 15 to 18 about 10, mostly woven into existing subjects.
- Check tools’ minimum ages and the law; in Spain children can consent to online services from 14. Use teacher-led demonstrations for younger pupils.
- The EU AI Act requires organisations using AI to take steps to make sure staff have enough AI literacy.
- Map the curriculum by year and area to find gaps, and check what pupils can do each year.

#### Words to know
- **AI literacy:** understanding what AI is, using it well and questioning it.
- **Woven in:** taught inside existing subjects rather than as a separate subject.
- **Minimum age:** the youngest age a tool’s terms allow a user to be.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_02_02',
          section_id: 'sec_t3_02',
          title: '2.2 Teaching that makes pupils think',
          type: 'article',
          summary: 'Avoiding cognitive offloading, good AI uses and AI tutors.',
          implementation_tip: 'Ask: who is doing the thinking?',
          content: `### Teaching that makes pupils think

An AI tool can write a pupil's essay in seconds. If it does, the pupil learns almost nothing. The same tool can also quiz them, question their reasoning and explain a hard idea in a different way. The difference is in **how** teachers design its use.

#### 1. The risk: letting AI do the thinking

Learning happens when pupils **think hard** about something: recalling it, explaining it, practising it, struggling a little. When AI does that thinking for them, called **cognitive offloading**, work gets done but learning doesn't. The question for every AI activity is: **who is doing the thinking?**

![Who is doing the thinking? AI uses that replace pupils’ thinking: AI writes the answer, AI summarises the reading, AI solves the problem, pupil copies the feedback. AI uses that make pupils think: AI quizzes the pupil, AI asks questions about their reasoning, AI gives a hint not the answer, pupil explains then AI checks.](/lesson-images/advanced-ai-for-teachers-and-schools/thinking.svg)

#### 2. Uses that help learning

These build on approaches with good evidence behind them, such as retrieval practice and feedback:

- **Retrieval practice**: AI makes short quizzes on last week's topic; pupils answer **from memory** before checking.
- **Explain it back**: the pupil explains an idea in their own words; the AI asks follow-up questions and points out gaps.
- **Hints, not answers**: a maths tutor tool set to give one hint at a time.
- **Worked examples**: AI makes a worked example, then a similar problem for the pupil to do alone.
- **Feedback to act on**: AI suggests one strength and one next step; the pupil must **redraft**, not just read it.

#### 3. Setting up an AI tutor well

Lucía's department tries an AI tutor for revision in Year 10 history. The teacher sets clear instructions for the tool:

> *You are a history revision tutor for 15-year-olds. Ask one question at a time about the causes of the First World War. Never write paragraphs for the pupil. If they're wrong, give a hint and ask again. Keep to the topics listed below. If a pupil asks about anything personal or upsetting, tell them to speak to their teacher.*

The teacher also checks the tool's answers on the topic **before** pupils use it, and looks at a sample of conversations each week.

#### 4. Be careful what you conclude

After six weeks, Year 10's average on a retrieval quiz rises from **58%** to **71%**. Tempting as it is, Lucía doesn't announce that the AI tutor works: there was **no comparison group**, and revision before exams lifts scores anyway. Next term she plans a fair comparison, as in Lesson 1.2.

#### 5. Teachers stay at the centre

- AI never replaces the teacher's **explanation**, **relationship** with pupils or **judgement** about what a pupil needs next.
- Watch for pupils who **rely** on AI for everything, and for those who **can't** use it at home; plan time in school so nobody is left behind.
- Teach pupils to **check** AI answers against the textbook or a trusted source, every time.

#### 6. Try it yourself

1. Take one homework task and redesign it so the pupil does the thinking, with AI as a quizzer or questioner.
2. Write instructions for an AI tutor for one topic, with limits on what it may do.
3. Test the tutor yourself with three wrong answers: does it give hints or just the answer?
4. Plan how you'd tell whether it helps learning, with a fair comparison.

#### 7. Learn more

- [EEF: Feedback (Teaching and Learning Toolkit)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback): evidence on feedback that helps pupils improve
- [EEF: Teaching and Learning Toolkit](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit)
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- Learning needs pupils to think hard; cognitive offloading means AI does the thinking and pupils learn less. Ask: who is doing the thinking?
- Good uses: retrieval quizzes, explain it back, hints not answers, worked examples then practice, feedback the pupil must act on.
- Set AI tutors with clear limits, check their answers first and sample conversations weekly.
- Year 10 scores rose from 58% to 71%, but with no comparison group and exams coming, that doesn’t prove the tutor worked.
- Teachers keep explanation, relationships and judgement; plan for pupils without AI at home.

#### Words to know
- **Cognitive offloading:** letting a tool do the thinking, so you learn less.
- **Retrieval practice:** recalling something from memory to strengthen it.
- **AI tutor:** an AI tool set up to guide a pupil’s learning with questions and hints.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_02_03',
          section_id: 'sec_t3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 2.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_09',
              lesson_id: 'les_t3_02_03',
              question: 'Which are the four areas of UNESCO’s AI competency framework for students?',
              options: [
                'Rules, tools, devices and networks',
                'Typing, searching, coding and gaming, practised on school computers from the age of five',
                'Human-centred mindset, ethics of AI, AI techniques and applications, AI system design',
                'Reading, writing, maths and science, with AI added as an extra topic in each subject area',
              ],
              position: 1,
            },
            {
              id: 'q_t3_10',
              lesson_id: 'les_t3_02_03',
              question: 'About how many hours a year of AI literacy does Lucía plan for pupils aged 12 to 14?',
              options: [
                'About 8 hours, mostly woven into existing subjects',
                'None until age 16',
                'About 1 hour in a single assembly each year for all ages',
                'About 40 hours a year, taught as a brand-new subject',
              ],
              position: 2,
            },
            {
              id: 'q_t3_11',
              lesson_id: 'les_t3_02_03',
              question: 'A useful AI tool’s terms say users must be 13 or older. What should a teacher of 9-year-olds do?',
              options: [
                'Let pupils use their parents’ accounts at school, as long as the parents have agreed to it first',
                'Use teacher-led demonstrations or an approved school tool instead of pupil accounts',
                'Ask pupils to enter an older age when they sign up, so that the tool lets them create an account',
                'Ignore the terms if the lesson is short',
              ],
              position: 3,
            },
            {
              id: 'q_t3_12',
              lesson_id: 'les_t3_02_03',
              question: 'What does the EU AI Act say about AI literacy?',
              options: [
                'Organisations that use AI must take steps so their staff have enough AI literacy',
                'Only IT staff need to know about AI; teachers and office staff are not expected to learn about it',
                'Every pupil must pass an AI exam',
                'Schools must not teach pupils about AI until the high-risk rules have fully come into force',
              ],
              position: 4,
            },
            {
              id: 'q_t3_13',
              lesson_id: 'les_t3_02_03',
              question: 'Which activity makes the pupil do the thinking?',
              options: [
                'The AI solves the homework problems',
                'The AI writes a clear summary of the whole chapter for the pupil to read before the lesson',
                'The pupil explains an idea in their own words and the AI asks follow-up questions',
                'The AI writes the essay and the pupil reads it carefully, then hands it in on time with their name',
              ],
              position: 5,
            },
            {
              id: 'q_t3_14',
              lesson_id: 'les_t3_02_03',
              question: 'What should an AI maths tutor do when a pupil gives a wrong answer?',
              options: [
                'Move on to the next topic',
                'Show the full worked answer straight away',
                'Tell the pupil the topic is too hard for them',
                'Give a hint and ask the pupil to try again',
              ],
              position: 6,
            },
            {
              id: 'q_t3_15',
              lesson_id: 'les_t3_02_03',
              question: 'Retrieval quiz scores rose from 58% to 71% after six weeks with an AI tutor, with no comparison group. What can Lucía say?',
              options: [
                'The tutor clearly works and should be bought for every year group',
                'Scores rose, but she can’t tell how much was due to the tutor',
                'The tutor made no difference at all',
                'The tutor raised scores by exactly 13 points for every pupil',
              ],
              position: 7,
            },
            {
              id: 'q_t3_16',
              lesson_id: 'les_t3_02_03',
              question: 'Why should a teacher look at a sample of pupils’ AI tutor conversations each week?',
              options: [
                'Because the tool can’t work without it',
                'To copy the conversations into reports so families can read every message their child sent',
                'To grade pupils on how often they use it and add the result to their school reports',
                'To spot wrong answers, misuse or worrying messages early',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_03',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 3: Assessment',
      position: 4,
      lessons: [
        {
          id: 'les_t3_03_01',
          section_id: 'sec_t3_03',
          title: '3.1 Redesigning assessment',
          type: 'article',
          summary: 'AI-use levels, process evidence and fair handling of concerns.',
          implementation_tip: 'Label every task with its AI-use level.',
          content: `### Redesigning assessment

Last year, staff at Lucía's school reported **46** cases of suspected AI misuse in coursework. Most ended in arguments, because nobody could prove anything, and the rules were different in every classroom. Rather than chasing cheaters, the working group **redesigns assessment** so that each task makes clear what AI use is allowed, and checks learning in ways AI can't fake.

#### 1. Why detectors aren't the answer

AI-writing detectors give a percentage that **looks** precise, but they make mistakes in both directions: they miss AI-written work and they wrongly flag work pupils wrote themselves. Pupils writing in a second language are especially likely to be wrongly flagged. A detector score must **never** be the evidence for accusing a pupil.

#### 2. Clear AI-use levels for every task

The school adopts the **AI Assessment Scale**, a five-level scale developed by education researchers and used by many schools and universities:

![The AI Assessment Scale used at Lucía’s school: level 1, no AI, done in a controlled setting; level 2, AI planning, such as exploring a topic or outlining; level 3, AI collaboration, helping with drafting and feedback, with the pupil checking and changing it; level 4, full AI, AI used as needed, with the pupil directing it; level 5, AI exploration, creative use of AI to solve problems.](/lesson-images/advanced-ai-for-teachers-and-schools/aias.svg)

1. **No AI**: done in a controlled setting such as a classroom test.
2. **AI planning**: AI may help explore the topic and plan, but not write the work.
3. **AI collaboration**: AI may help draft and give feedback; the pupil checks it, changes it and says how they used it.
4. **Full AI**: AI may be used as needed; the pupil directs it and is responsible for the result.
5. **AI exploration**: the task is designed around creative use of AI.

Every task sheet shows its level, and pupils add a short **AI-use note** for levels 2 to 5: which tool, for what, and what they changed.

#### 3. Assessing the process, not just the product

To see real learning, teachers collect evidence along the way:

- **Plans and drafts** with dates, so teachers see the work develop.
- **Short in-class writing** to compare with work done at home.
- **Short conversations** (sometimes called vivas): the pupil explains their choices and answers two or three questions. A pupil who did the work can explain it.
- **Reflections**: what the pupil learned and what they'd do differently.

#### 4. Results

![Suspected AI misuse cases in coursework at Lucía’s school: 46 the year before the redesign, and 19 the year after clear AI-use levels, drafts and short conversations, a fall of about 59%.](/lesson-images/advanced-ai-for-teachers-and-schools/integrity.svg)

The year after the redesign, suspected cases fall from **46** to **19**, about **59%** fewer. Just as important, the cases that remain are handled with **evidence** (drafts, conversations), not guesses. A pupil survey also shows far fewer are unsure what's allowed.

#### 5. Exams and official assessments

For national exams and qualifications, **the exam board's rules come first**: they often ban AI in exam conditions and set rules for coursework. The school's scale must never contradict them; teachers check the current rules for each qualification.

#### 6. Fair handling of concerns

When a teacher suspects misuse:

1. Look at the **evidence**: drafts, AI-use notes, in-class work.
2. **Talk** with the pupil about the work, without accusing them.
3. If concerns remain, follow the school's written process, with a senior member of staff, and let the pupil (and family) respond.
4. Never rely on a detector score alone.

#### 7. Try it yourself

1. Pick three assessments you set and give each an AI-use level.
2. Redesign one so that the process is visible: plan, draft, short conversation.
3. Write a one-paragraph AI-use note template for pupils.
4. Check your exam board's current rules on AI for one qualification.

#### 8. Learn more

- [The AI Assessment Scale](https://aiassessmentscale.com/): the five levels and how schools use them
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)
- [TeachAI: AI Guidance for Schools Toolkit](https://www.teachai.org/toolkit)`,
          lecture_notes: `#### Key points
- AI detectors make mistakes both ways and wrongly flag second-language writers; never use a score as evidence.
- The AI Assessment Scale has five levels: no AI, AI planning, AI collaboration, full AI and AI exploration; label every task.
- Pupils add an AI-use note for levels 2 to 5: tool, purpose and what they changed.
- Assess the process: dated drafts, in-class writing, short conversations and reflections.
- Suspected misuse cases fell from 46 to 19 (about 59%); exam boards’ rules always come first.

#### Words to know
- **AI Assessment Scale:** a five-level scale that sets how much AI may be used on a task.
- **AI-use note:** a pupil’s short statement of how they used AI on a task.
- **Viva:** a short conversation in which a pupil explains their work.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_03_02',
          section_id: 'sec_t3_03',
          title: '3.2 Checking AI-assisted marking and feedback',
          type: 'article',
          summary: 'Agreement, bias, the EU AI Act and moderation.',
          implementation_tip: 'AI suggests; teachers decide every mark.',
          content: `### Checking AI-assisted marking and feedback

Marking takes Lucía's teachers about 3.5 hours a week. Some tools offer to suggest marks and write feedback. Before anyone relies on that, the working group **tests it carefully**, because a wrong mark is unfair to a pupil.

#### 1. Test before trusting

The English department takes **120 essays** already marked by experienced teachers against the school's 6-band mark scheme. The AI tool, given the same mark scheme, suggests a band for each, **without** seeing the teachers' marks.

![Agreement between the AI tool and teachers on 120 essays: the AI gave the same band as teachers on 66 essays, 55%; within one band on 102 essays, 85%; and two or more bands different on 18 essays, 15%.](/lesson-images/advanced-ai-for-teachers-and-schools/agreement.svg)

- Same band as the teacher: **66** essays (**55%**).
- Within one band: **102** (**85%**).
- Two or more bands out: **18** (**15%**).

So the tool is **often close, but often wrong** on the exact band, and badly wrong on about one essay in seven.

#### 2. Look for bias

The department digs into the 18 big differences:

- The AI gave **higher** marks to **long** essays, even when they repeated themselves.
- It gave **lower** marks to strong essays by pupils writing in their second language, apparently reacting to small grammar errors rather than the quality of ideas.

Bias like this can quietly disadvantage whole groups of pupils. It's the strongest reason why a teacher must decide every mark.

#### 3. The rule: AI suggests, teachers decide

Under the **EU AI Act**, AI systems used to **evaluate learning outcomes**, decide admissions, assess the level of education a pupil should get, or monitor pupils for cheating in tests are treated as **high-risk**, with strict requirements. The rules are being phased in, so check the current dates. Lucía's school keeps it simple:

- AI may **draft feedback** and **suggest** strengths and next steps.
- The **teacher reads every piece of work** and decides every mark.
- AI is **never** used to give final grades, rank pupils or decide sets.

#### 4. Feedback that saves time and helps

The department uses AI like this:

1. The teacher reads the essay and notes the key points.
2. The AI drafts feedback in the school's format, using the teacher's notes and the mark scheme.
3. The teacher **edits** it, often heavily, and adds a personal comment.
4. The pupil **acts** on one next step in a redraft.

This brings feedback time down while keeping the teacher's judgement and relationship with the pupil.

#### 5. Moderation and checks

- Each term, a **10% sample** of AI-assisted feedback is checked by a head of department for accuracy and tone.
- Any pattern of unfairness, such as for second-language writers, is reported to the working group and the tool's use is reviewed.
- Pupils and families are told **how** AI is used in feedback.

#### 6. Try it yourself

1. Take 20 pieces of work you've already marked and ask an approved AI tool to suggest marks with your mark scheme, using no pupil names.
2. Work out exact agreement, within-one agreement and big differences.
3. Look at the big differences: is there a pattern, such as length or language?
4. Write your department's rule for AI in marking and feedback in three sentences.

#### 7. Learn more

- [EU AI Act: Annex III, high-risk AI systems (see point 3, education)](https://artificialintelligenceact.eu/annex/3/)
- [European Commission: The AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): an overview and the timeline
- [EEF: Feedback (Teaching and Learning Toolkit)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback)`,
          lecture_notes: `#### Key points
- Test before trusting: on 120 essays the AI matched teachers’ band on 66 (55%), was within one band on 102 (85%) and two or more bands out on 18 (15%).
- Bias found: higher marks for long essays; lower marks for strong second-language writers.
- Under the EU AI Act, AI used to evaluate learning outcomes, decide admissions, assess level or monitor tests is high-risk; rules are being phased in.
- AI suggests and drafts feedback; teachers read every piece and decide every mark; AI never grades, ranks or sets pupils.
- Check a 10% sample each term and tell pupils and families how AI is used.

#### Words to know
- **Exact agreement:** the share of work where two markers give the same mark.
- **Bias:** a pattern of errors that unfairly favours or harms a group.
- **Moderation:** checking a sample of marking for accuracy and consistency.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_03_03',
          section_id: 'sec_t3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 3.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_17',
              lesson_id: 'les_t3_03_03',
              question: 'Why must an AI-detector score never be the evidence for accusing a pupil?',
              options: [
                'Pupils are allowed to use AI on every task, so there is never anything to accuse them of in the first place',
                'Detectors make mistakes both ways and wrongly flag some pupils, such as second-language writers',
                'Detectors are always right, but they are too slow to use on more than a few essays each term',
                'Detector scores are private to the company',
              ],
              position: 1,
            },
            {
              id: 'q_t3_18',
              lesson_id: 'les_t3_03_03',
              question: 'On the AI Assessment Scale, what does level 2, AI planning, allow?',
              options: [
                'AI may be used as needed for the whole task, with the pupil directing it from start to finish',
                'No AI at all, in a controlled setting',
                'AI may help explore the topic and plan, but not write the work',
                'AI may write the work, as long as the pupil checks it before handing it in to the teacher',
              ],
              position: 2,
            },
            {
              id: 'q_t3_19',
              lesson_id: 'les_t3_03_03',
              question: 'Which is evidence of the learning process?',
              options: [
                'The length of the final essay',
                'A neat final copy with no spelling mistakes, handed in on time and in the right folder',
                'A detector score below 20% for the final essay, printed and attached to the work',
                'Dated drafts and a short conversation in which the pupil explains their choices',
              ],
              position: 3,
            },
            {
              id: 'q_t3_20',
              lesson_id: 'les_t3_03_03',
              question: 'Suspected misuse cases fall from 46 to 19. About what percentage fall is that?',
              options: [
                'About 81%',
                'About 59%',
                'About 27%',
                'About 41%',
              ],
              position: 4,
            },
            {
              id: 'q_t3_21',
              lesson_id: 'les_t3_03_03',
              question: 'The AI matched teachers’ exact band on 66 of 120 essays. What is the exact agreement?',
              options: [
                '55%',
                '66%',
                '45%',
                '85%',
              ],
              position: 5,
            },
            {
              id: 'q_t3_22',
              lesson_id: 'les_t3_03_03',
              question: 'The AI gave lower marks to strong essays by second-language writers. What is this an example of?',
              options: [
                'Exact agreement with teachers',
                'A normal and acceptable difference between any two markers',
                'A sensible penalty for grammar mistakes that the mark scheme expects',
                'Bias that could unfairly harm a group of pupils',
              ],
              position: 6,
            },
            {
              id: 'q_t3_23',
              lesson_id: 'les_t3_03_03',
              question: 'Under the EU AI Act, how is AI used to evaluate pupils’ learning outcomes treated?',
              options: [
                'As high-risk, with strict requirements',
                'As banned in every situation and every country',
                'As minimal risk with no rules for schools to follow',
                'As allowed only for adults',
              ],
              position: 7,
            },
            {
              id: 'q_t3_24',
              lesson_id: 'les_t3_03_03',
              question: 'What is Lucía’s school’s rule for AI in marking?',
              options: [
                'AI ranks pupils into sets each term',
                'AI marks everything first, and teachers then check a 10% sample of the marks each term',
                'AI may draft feedback and suggest; teachers read every piece and decide every mark',
                'AI marks all coursework on its own, and teachers mark only the exams by hand at the end of the year',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_04',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 4: Inclusion',
      position: 5,
      lessons: [
        {
          id: 'les_t3_04_01',
          section_id: 'sec_t3_04',
          title: '4.1 Special educational needs and accessibility',
          type: 'article',
          summary: 'UDL, AI supports, checking simplified text and accessible tools.',
          implementation_tip: 'Simpler must still be correct.',
          content: `### Special educational needs and accessibility

**81 pupils** at Lucía's school, about **9%**, have a plan for special educational needs (SEN). Some have dyslexia, some are autistic, some have a visual or hearing impairment, some have ADHD. AI can make learning much more accessible, but only if it's used carefully and checked.

#### 1. Design for everyone first

**Universal Design for Learning (UDL)** means planning lessons so that most pupils can access them from the start, instead of adapting afterwards. It offers several ways to **engage** pupils, to **present** information and for pupils to **show** what they know. AI helps teachers offer those choices without hours of extra work.

![Ways AI helps with Universal Design for Learning: several ways to present information, such as text at different reading levels, audio and diagrams; several ways for pupils to show what they know, such as speaking, writing or making; and several ways to engage, such as choice of examples and step-by-step tasks.](/lesson-images/advanced-ai-for-teachers-and-schools/udl.svg)

#### 2. Useful AI support

- **Text at different reading levels**: the same history source in three versions, with key words kept.
- **Text-to-speech and speech-to-text** for pupils with dyslexia or motor difficulties.
- **Step-by-step instructions** and checklists for pupils who find planning hard.
- **Captions and transcripts** for videos, for pupils with hearing impairments.
- **Image descriptions** for pupils with visual impairments.
- **Social stories** or previews of a school trip for pupils who find change hard, written with the SEN team.

#### 3. Check that simpler is still correct

Mr Banda asks AI to simplify a science text for a pupil reading well below his age. The simplified version says plants "get their food from the soil", which is wrong. **Simplifying can change the meaning.** Every adapted resource is checked against the original by the teacher, and key subject words are kept, with explanations, rather than removed.

#### 4. Protect sensitive information

Information about a pupil's SEN or health is **special category data** under data protection law: it needs extra protection. So:

- Never paste a pupil's name, diagnosis or plan into an AI tool that hasn't passed the school's data checks (Module 5).
- Describe needs in general terms instead: "a 10-year-old reading at about a 7-year-old's level", not a name and a diagnosis.
- Decisions about a pupil's support stay with the **SEN coordinator, teachers, the family and the pupil**.

#### 5. Accessible tools

The tools themselves must work for every pupil. Before buying, Lucía's team checks that each tool:

- Works with a **keyboard** and **screen readers**.
- Has good **colour contrast** and text that can be enlarged.
- Meets the **WCAG** accessibility guidelines, ideally at level AA, and ask the supplier for evidence.

The school budgets **€1,800** a year for extra assistive technology, such as reading pens and specialist software licences.

#### 6. Try it yourself

1. Take one lesson and plan two ways to present it, two ways to show learning and two ways to engage, with AI's help.
2. Simplify one text with AI and check it line by line against the original. What changed?
3. Rewrite a request to AI so it describes a need without any personal data.
4. Check one tool you use against the accessibility list.

#### 7. Learn more

- [CAST: Universal Design for Learning Guidelines](https://udlguidelines.cast.org/)
- [W3C: WCAG 2 overview](https://www.w3.org/WAI/standards-guidelines/wcag/): the international accessibility guidelines
- [UNICEF: Guidance on AI and children](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children): children’s rights and AI`,
          lecture_notes: `#### Key points
- 81 pupils (9%) at Lucía’s school have an SEN plan.
- Universal Design for Learning plans several ways to engage, present and show learning from the start; AI helps offer those choices.
- Useful supports: reading levels, text-to-speech, step-by-step tasks, captions, image descriptions and social stories.
- Simplifying can change the meaning (plants “get their food from the soil”); check against the original and keep key words.
- SEN and health information is special category data; describe needs without names or diagnoses in unapproved tools.
- Tools must be accessible: keyboard, screen readers, contrast, WCAG (ideally AA); €1,800 a year for assistive technology.

#### Words to know
- **Universal Design for Learning (UDL):** planning lessons so most pupils can access them from the start.
- **Special category data:** sensitive personal data, such as health, that needs extra protection.
- **WCAG:** the Web Content Accessibility Guidelines.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_04_02',
          section_id: 'sec_t3_04',
          title: '4.2 Multilingual pupils and families',
          type: 'article',
          summary: 'Class support, translation checks and when to use interpreters.',
          implementation_tip: 'Check dates and amounts in every translation.',
          content: `### Multilingual pupils and families

About **30%** of pupils at Lucía's school, about **270**, speak a language other than English or Spanish at home: Arabic, Romanian, Ukrainian, Chinese, Urdu and many more. AI translation can help pupils learn and help families stay involved, but mistakes can cause real harm.

#### 1. Supporting multilingual pupils in class

- **Key word lists** with translations and pictures for each topic.
- **Dual-language** versions of instructions, so pupils understand the task while learning the language of instruction.
- **Speaking practice**: AI conversation partners for practising English or Spanish, with clear limits on topics.
- **Using the home language** to think and plan, then writing in the language of instruction.

The aim is for pupils to **learn** the language of instruction, not to rely on translation for ever, so support is reduced step by step.

#### 2. Translating for families

The school sends newsletters, trip letters and reports in English and Spanish. With AI, it can offer **12 languages**. Before switching on any language, the working group tests it:

![Translation check for school letters in Arabic: fluent staff and parent volunteers reviewed 50 translated messages; 46 were good, 92%; 3 had small errors; 1 had a meaning error that changed a deadline date, which led to always keeping dates and amounts in figures and checking them.](/lesson-images/advanced-ai-for-teachers-and-schools/translation-check.svg)

- Fluent staff and parent volunteers review **50** translated messages in each language.
- In Arabic, **46** were good (**92%**), **3** had small errors and **1** had a **meaning error**: a deadline date changed.
- Fix: dates, times and amounts are always written in **figures**, and checked by a person in every translation.

#### 3. What AI must never translate alone

Some conversations are too important for machine translation:

- Meetings about **safeguarding**, **SEN plans**, **exclusions** or **serious health issues** use a **qualified interpreter**.
- Pupils should **never** be asked to interpret for their own parents in difficult conversations.
- Letters about these topics are checked by a fluent person before sending.

#### 4. Being clear it's a translation

Each translated letter says: *"This letter was translated with the help of AI. If anything is unclear, please contact the school office"*, with a phone number and the languages staff speak. Families can always ask for the original.

#### 5. Listening to families

Translation goes both ways. The school lets families reply in their own language and uses translation, checked for anything important, to read replies. Lucía also runs two coffee mornings a year with interpreters to hear what families think about AI at school (Module 6).

#### 6. Try it yourself

1. List the home languages in your class or school and the five most common.
2. Translate a short letter into a language a colleague speaks and ask them to check it.
3. Write your school's list of conversations that always need a qualified interpreter.
4. Write the note you'd add to translated letters.

#### 7. Learn more

- [UNESCO: Artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [UNICEF: Guidance on AI and children](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children)
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- About 30% of pupils (about 270) speak another language at home.
- In class: key word lists, dual-language instructions, speaking practice and the home language for planning, reduced step by step.
- Test each language before switching it on: in Arabic, 46 of 50 messages good (92%), 3 small errors, 1 meaning error that changed a date.
- Write dates, times and amounts in figures and have a person check them.
- Safeguarding, SEN, exclusion and serious health meetings need a qualified interpreter; never ask pupils to interpret for parents.
- Say a letter was translated with AI and how to ask for help.

#### Words to know
- **Language of instruction:** the language lessons are taught in.
- **Dual-language:** showing the same content in two languages.
- **Qualified interpreter:** a trained professional who interprets spoken conversations.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_04_03',
          section_id: 'sec_t3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 4.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_25',
              lesson_id: 'les_t3_04_03',
              question: 'What does Universal Design for Learning ask teachers to do?',
              options: [
                'Plan several ways to engage, present information and show learning from the start',
                'Teach pupils with SEN in separate rooms with their own teachers and their own timetable',
                'Use only one way of presenting each topic',
                'Adapt every lesson after it has been taught, once they can see which pupils struggled with it',
              ],
              position: 1,
            },
            {
              id: 'q_t3_26',
              lesson_id: 'les_t3_04_03',
              question: 'AI simplifies a science text and says plants get their food from the soil. What does this show?',
              options: [
                'Pupils with SEN don’t need accurate science, as long as the text is easy to read',
                'Simplifying can change the meaning, so check against the original',
                'Simplified texts are always more accurate than the originals they come from',
                'The original text must have been wrong',
              ],
              position: 2,
            },
            {
              id: 'q_t3_27',
              lesson_id: 'les_t3_04_03',
              question: 'Which is the safest way to ask AI for help adapting a resource?',
              options: [
                'Upload the pupil’s full support plan, including health details, so that nothing important is missed out',
                'Paste the pupil’s name and diagnosis into any free tool so the AI can tailor the resource exactly to them',
                'Ask the pupil to type in their medical details',
                'Describe the need in general terms, such as a 10-year-old reading at about a 7-year-old’s level',
              ],
              position: 3,
            },
            {
              id: 'q_t3_28',
              lesson_id: 'les_t3_04_03',
              question: 'Which accessibility guideline should tools meet, ideally at level AA?',
              options: [
                'UDL',
                'GDPR',
                'WCAG',
                'DPIA',
              ],
              position: 4,
            },
            {
              id: 'q_t3_29',
              lesson_id: 'les_t3_04_03',
              question: 'In the Arabic check, 46 of 50 translated messages were good. What percentage is that?',
              options: [
                '88%',
                '46%',
                '92%',
                '96%',
              ],
              position: 5,
            },
            {
              id: 'q_t3_30',
              lesson_id: 'les_t3_04_03',
              question: 'A translated letter changed a deadline date. What rule did the school add?',
              options: [
                'Remove all dates from letters',
                'Write dates, times and amounts in figures and have a person check them',
                'Stop sending any letters at all to families who speak other languages at home',
                'Only send letters in English, so that the school never has to translate anything again',
              ],
              position: 6,
            },
            {
              id: 'q_t3_31',
              lesson_id: 'les_t3_04_03',
              question: 'Which conversation needs a qualified interpreter rather than AI translation?',
              options: [
                'A meeting with parents about a safeguarding concern',
                'A list of key words for a topic',
                'A newsletter about the school play and when tickets go on sale',
                'A short reminder to families about a non-uniform day',
              ],
              position: 7,
            },
            {
              id: 'q_t3_32',
              lesson_id: 'les_t3_04_03',
              question: 'Why is support for multilingual pupils reduced step by step?',
              options: [
                'To save money on licences',
                'Because translation tools usually stop working after the first school year',
                'Because the home language is not important for learning and should be forgotten',
                'So pupils learn the language of instruction instead of relying on translation',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_05',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 5: Data, safety and tools',
      position: 6,
      lessons: [
        {
          id: 'les_t3_05_01',
          section_id: 'sec_t3_05',
          title: '5.1 Data protection and safeguarding',
          type: 'article',
          summary: 'GDPR, DPIAs, the EU AI Act and new safeguarding risks.',
          implementation_tip: 'No pupil data in unapproved tools.',
          content: `### Data protection and safeguarding

Schools hold a great deal of sensitive information about children. Ms Iyer's job is to make sure AI never puts it at risk, and that AI doesn't create new ways for pupils to be harmed.

#### 1. Children's data needs extra care

Under the **GDPR**, which applies across the EU, schools must:

- Have a **lawful reason** for using personal data and use only what's needed.
- Tell pupils and families **clearly** how their data is used, in language children can understand.
- Give extra protection to **special category data**, such as health and SEN.
- Have a **written agreement** with any company that handles pupils' data on the school's behalf.

The GDPR lets each EU country set the age at which children can consent to online services themselves, between 13 and 16; in Spain it's 14. Spain's data protection authority, the **AEPD**, publishes guidance for schools.

#### 2. A data protection impact assessment

Before using any new AI tool with pupils' data, Ms Iyer carries out a **data protection impact assessment (DPIA)**. The GDPR requires one where processing is likely to be high-risk, and new technology used with children usually is.

![The steps of a data protection impact assessment for a new AI tool: describe what data the tool uses and why; check it is necessary and the minimum needed; identify the risks to pupils, such as leaks or data used to train the company’s AI; plan controls such as a data agreement, settings and training; sign-off by the data protection officer; and review it every year or when the tool changes.](/lesson-images/advanced-ai-for-teachers-and-schools/dpia.svg)

Key questions for an AI tool:

- **What data** does it collect, and where is it stored?
- Does the company use pupils' data to **train its AI**? (The answer must be no.)
- **How long** is data kept, and can the school delete it?
- Who at the company can **see** it?
- Is there a **written data agreement**?

#### 3. What the EU AI Act bans and restricts

- It **bans** AI that infers pupils' or staff's **emotions** in education, except for medical or safety reasons. A tool that claims to tell whether pupils are bored or anxious from their faces must not be used.
- It treats AI used to **decide admissions**, **evaluate learning outcomes**, **assess the level** a pupil should study at, or **monitor pupils for cheating** in tests as **high-risk**, with strict requirements (Lesson 3.2).

#### 4. New safeguarding risks

AI also brings new ways for children to be harmed:

- **Deepfakes**: fake images or videos of pupils or staff, including sexual images. These are treated as serious **safeguarding** incidents and, where the law requires, reported to the police.
- **Chatbots** that pupils use for advice about worrying personal problems, which may give harmful answers.
- **Scams and grooming** that use AI to seem more convincing.

Ms Iyer updates the safeguarding policy and staff training to cover these, and makes sure school AI tools have **filters**, **age-appropriate settings** and records the school can review when there's a concern. Pupils learn how to **report** worrying content and that it's never their fault.

#### 5. Everyday rules for staff

- Only use **approved tools** with pupil information.
- **No names**, photos or sensitive details in unapproved tools.
- Report any **mistake or leak** to Ms Iyer straight away; quick reporting limits harm.

#### 6. Try it yourself

1. Pick one AI tool used in your school and answer the five key questions in section 2.
2. Draft the first two steps of a DPIA for it.
3. Check whether any tool you use claims to read pupils' emotions.
4. Add AI-related risks, such as deepfakes, to your safeguarding checklist.

#### 7. Learn more

- [GDPR Article 35: Data protection impact assessment](https://gdpr-info.eu/art-35-gdpr/)
- [GDPR Article 8: Children’s consent](https://gdpr-info.eu/art-8-gdpr/)
- [AEPD: Spanish Data Protection Agency](https://www.aepd.es/en)
- [EU AI Act: Article 5, prohibited practices](https://artificialintelligenceact.eu/article/5/)
- [UK Department for Education: Data protection in schools](https://www.gov.uk/guidance/data-protection-in-schools)
- [UK Department for Education: Keeping children safe in education](https://www.gov.uk/government/publications/keeping-children-safe-in-education--2)`,
          lecture_notes: `#### Key points
- GDPR: lawful reason, minimum data, clear information for children and families, extra protection for special category data, written agreements with companies.
- EU countries set children’s online consent age between 13 and 16; Spain’s is 14.
- A DPIA describes the data, checks it’s necessary, finds risks, plans controls, gets sign-off and is reviewed yearly; pupils’ data must not train a company’s AI.
- The EU AI Act bans emotion recognition in education (except medical or safety reasons) and treats admissions, grading, level-setting and test monitoring as high-risk.
- New safeguarding risks: deepfakes, harmful chatbot advice and AI-assisted scams and grooming; update policies, training and tool settings.

#### Words to know
- **GDPR:** the EU’s General Data Protection Regulation.
- **Data protection impact assessment (DPIA):** a check of the risks to people’s data before starting something new.
- **Deepfake:** a fake image, video or voice made with AI to look real.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_05_02',
          section_id: 'sec_t3_05',
          title: '5.2 Choosing and buying tools',
          type: 'article',
          summary: 'Must-haves, weighted scorecards, supplier questions and exit plans.',
          implementation_tip: 'Must-haves before scores.',
          content: `### Choosing and buying tools

Companies offer Lucía's school dozens of AI tools, often free to start. A poor choice can waste money, put data at risk or leave the school stuck with a tool it can't leave. The working group uses a **fair process**.

#### 1. Start from the need

Each request begins with the **problem**, not the product: "Teachers spend 4 hours a week planning; we want to save time without lowering quality." Then the group looks for tools that fit, including tools the school already pays for.

#### 2. Must-haves first, then a scorecard

Some things are **non-negotiable**. A tool that fails any of these is out, however good it looks:

- A **written data agreement**, data stored lawfully and **no training on pupils' data**.
- Suitable **age settings** and filters.
- Meets accessibility basics.

Tools that pass are scored on a **weighted scorecard**:

![Weighted scorecard for three planning tools, each scored 1 to 5: data protection weighted 30%, learning value 25%, accessibility 15%, ease of use 15%, cost 15%. Tool A scores 4.0, Tool B 3.8 and Tool C 3.4. Tool C also fails the must-have data checks, so it is out anyway.](/lesson-images/advanced-ai-for-teachers-and-schools/scorecard.svg)

- **Tool A**: 5 × 0.30 + 4 × 0.25 + 4 × 0.15 + 3 × 0.15 + 3 × 0.15 = 1.5 + 1.0 + 0.6 + 0.45 + 0.45 = **4.0**.
- **Tool B**: 0.9 + 1.25 + 0.45 + 0.6 + 0.6 = **3.8**.
- **Tool C**: 0.6 + 1.0 + 0.3 + 0.75 + 0.75 = **3.4**, and it fails the data must-haves anyway.

Tool C is the cheapest and easiest, which is exactly why must-haves come first: otherwise convenience can win over children's safety.

#### 3. Questions for suppliers

- Where is data stored, for how long, and can we delete it all?
- Do you use our data to train or improve your AI? Can you confirm that in the contract?
- What happens to our data if you're bought by another company or close?
- What evidence do you have that the tool helps learning or saves time?
- What does it cost **after** the free period, and how do prices rise?

The UK Department for Education publishes **product safety expectations** for AI tools used in education, a useful checklist anywhere.

#### 4. Total cost and an exit plan

The chosen tool costs **€8** per teacher per month: 75 × €8 × 12 = **€7,200 a year**. Lucía also counts training time and the cost of switching later. Before signing, the school agrees an **exit plan**: how it gets its data back in a usable format, and how long it has to move.

#### 5. Pilot, then decide

The tool is **piloted** (Lesson 1.2) before a school-wide contract, with a short contract at first and a review date.

#### 6. Try it yourself

1. Write the problem statement for one tool your school is considering.
2. List your must-haves.
3. Build a weighted scorecard for two tools and work out their scores.
4. Write five questions for the supplier, including the exit plan.

#### 7. Learn more

- [UK Department for Education: Generative AI product safety expectations](https://www.gov.uk/government/publications/generative-ai-product-safety-expectations)
- [TeachAI: AI Guidance for Schools Toolkit](https://www.teachai.org/toolkit)
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- Start from the problem, not the product, and check tools you already have.
- Must-haves first: data agreement, lawful storage, no training on pupils’ data, age settings and filters, accessibility basics.
- Weighted scorecard (data 30%, learning 25%, accessibility 15%, ease 15%, cost 15%): Tool A 4.0, Tool B 3.8, Tool C 3.4 (and fails the must-haves).
- Ask suppliers about storage, deletion, training, takeovers, evidence and price after the free period.
- €8 × 75 teachers × 12 = €7,200 a year; agree an exit plan and pilot before a long contract.

#### Words to know
- **Must-have:** a requirement a tool must meet to be considered at all.
- **Weighted scorecard:** scores multiplied by how important each criterion is, then added up.
- **Exit plan:** how you’d get your data back and switch tools if needed.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_05_03',
          section_id: 'sec_t3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 5.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_33',
              lesson_id: 'les_t3_05_03',
              question: 'What is the age at which children in Spain can consent to online services themselves under data protection law?',
              options: [
                '18',
                '13',
                '16',
                '14',
              ],
              position: 1,
            },
            {
              id: 'q_t3_34',
              lesson_id: 'les_t3_05_03',
              question: 'When is a data protection impact assessment needed for a new AI tool?',
              options: [
                'Never, if the tool is free',
                'Only when the tool costs over €10,000 a year in licence fees',
                'Before using it with pupils’ data, as it is likely to be high-risk',
                'Only after a serious data leak has already happened and been reported in the local news',
              ],
              position: 2,
            },
            {
              id: 'q_t3_35',
              lesson_id: 'les_t3_05_03',
              question: 'A supplier says it uses pupils’ work to train its AI. What should the school do?',
              options: [
                'Not use it with pupils’ data unless that can be switched off and confirmed in the contract',
                'Use it but only on Fridays',
                'Accept it, because all tools do this and there is nothing a school can do to stop it happening',
                'Ask pupils to agree to it in class, so that the school has their consent written down',
              ],
              position: 3,
            },
            {
              id: 'q_t3_36',
              lesson_id: 'les_t3_05_03',
              question: 'A tool claims to tell from pupils’ faces whether they’re bored. What does the EU AI Act say?',
              options: [
                'It is allowed for pupils over 14',
                'Inferring emotions in education is banned, except for medical or safety reasons',
                'It is high-risk, but allowed once the school has carried out a full DPIA',
                'It is allowed, as long as pupils and their families have been told about it clearly in writing first',
              ],
              position: 4,
            },
            {
              id: 'q_t3_37',
              lesson_id: 'les_t3_05_03',
              question: 'A deepfake image of a pupil is shared in a group chat. How should the school treat it?',
              options: [
                'As a joke, unless the pupil complains to a teacher about it',
                'As a matter for the pupils to sort out among themselves after school',
                'As an IT problem only',
                'As a serious safeguarding incident, reported as the law requires',
              ],
              position: 5,
            },
            {
              id: 'q_t3_38',
              lesson_id: 'les_t3_05_03',
              question: 'Why do must-haves come before the weighted scorecard?',
              options: [
                'So suppliers can skip the scorecard',
                'Because must-haves are worth extra points that are added on at the end of the scorecard',
                'So a cheap, easy tool can’t win if it fails on children’s safety',
                'To make the scorecard shorter and quicker for the working group to fill in each time',
              ],
              position: 6,
            },
            {
              id: 'q_t3_39',
              lesson_id: 'les_t3_05_03',
              question: 'Tool B scores 3, 5, 3, 4 and 4 with weights of 30%, 25%, 15%, 15% and 15%. What is its weighted score?',
              options: [
                '3.8',
                '4.0',
                '3.6',
                '3.4',
              ],
              position: 7,
            },
            {
              id: 'q_t3_40',
              lesson_id: 'les_t3_05_03',
              question: 'A tool costs €8 per teacher per month for 75 teachers. What is the yearly cost?',
              options: [
                '€6,000',
                '€7,200',
                '€600',
                '€9,000',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_06',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 6: People and change',
      position: 7,
      lessons: [
        {
          id: 'les_t3_06_01',
          section_id: 'sec_t3_06',
          title: '6.1 Training every member of staff',
          type: 'article',
          summary: 'Layered training, adoption, protecting time and listening to worries.',
          implementation_tip: 'Protect the time AI saves.',
          content: `### Training every member of staff

The best strategy fails if staff don't know how to use AI safely or don't trust it. Lucía plans training for **everyone**, from teachers to office staff, and makes sure AI reduces workload rather than adding to it.

#### 1. Training in layers

![Lucía’s staff training plan: every member of staff does 6 hours of core training on the basics, the rules and safe use; 10 AI champions, one per department, do 6 more hours and support colleagues; teams hold short monthly sessions to share what works; leaders get extra training on strategy and risk.](/lesson-images/advanced-ai-for-teachers-and-schools/training.svg)

- **Everyone: 6 hours** of core training over the year: what AI is and isn't, the school's rules and approved tools, data protection, checking outputs and safeguarding. That's 75 teachers × 6 = **450 hours**, plus support staff.
- **AI champions**: **10** staff, one per department, do **6 more hours** (60 hours) and get **1 hour a week** to help colleagues.
- **Monthly sharing**: 30 minutes in each department meeting to show one thing that worked and one that didn't.
- **Leaders**: extra training on strategy, evaluation and risk.

This also meets the EU AI Act's expectation that organisations help their staff build enough AI literacy for how they use AI.

#### 2. Practical, not theoretical

The best sessions use **real tasks**: a teacher brings next week's lesson and plans it with an approved tool, then checks it. Champions sit with colleagues who are nervous. Nobody is made to feel foolish for not knowing.

#### 3. Adoption takes time

![Share of teachers using the approved AI tool at least weekly: 30% after 4 weeks, 55% at the end of term 1, and 80% at the end of term 2.](/lesson-images/advanced-ai-for-teachers-and-schools/adoption.svg)

Weekly use grows from **30%** after 4 weeks to **55%** by the end of term 1 and **80%** by the end of term 2. Some teachers may never find it useful for their subject, and that's fine: the goal is better teaching and less workload, not 100% use.

#### 4. Protect the time saved

If the 1.5 hours a week saved per teacher simply fills up with new tasks, AI has failed. The leadership team agrees:

- **No new tasks** are added because "AI makes it quicker".
- Saved time goes to **planning, feedback, working together** and **wellbeing**.
- The staff survey is repeated each term, asking about workload and stress, not just AI use.

#### 5. Listening to worries

Some staff worry about being replaced or judged. Lucía is clear: AI is a **tool for teachers**, not a way to cut jobs or monitor staff. AI tools are **not** used to judge teachers' performance. Concerns can be raised with the working group or anonymously.

#### 6. Try it yourself

1. Plan core training for your staff: topics, hours and when.
2. Choose who could be AI champions and what time they'd need.
3. Write the leadership promise about protecting time saved.
4. Add two workload questions to your staff survey.

#### 7. Learn more

- [UNESCO: Artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence): including the AI competency framework for teachers
- [ISTE Standards](https://www.iste.org/standards): standards for educators’ use of technology
- [Education Support: wellbeing for teachers](https://www.educationsupport.org.uk/)
- [EU AI Act: Article 4, AI literacy](https://artificialintelligenceact.eu/article/4/)`,
          lecture_notes: `#### Key points
- Training in layers: everyone 6 hours core (75 teachers × 6 = 450 hours); 10 champions 6 more hours each (60 hours) and 1 hour a week to help; monthly sharing; leaders on strategy and risk.
- Use real tasks, champions alongside nervous colleagues, and no blame.
- Weekly use: 30% at week 4, 55% at the end of term 1, 80% at the end of term 2; 100% isn’t the goal.
- Protect time saved: no new tasks, time goes to planning, feedback, collaboration and wellbeing; survey workload each term.
- AI is a tool for teachers, not to cut jobs or judge staff performance.

#### Words to know
- **Core training:** the training every member of staff completes.
- **Adoption:** how many people start using something regularly.
- **Workload:** the amount of work staff have to do, including outside lessons.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_06_02',
          section_id: 'sec_t3_06',
          title: '6.2 Families, pupils and keeping the policy up to date',
          type: 'article',
          summary: 'Pupil voice, families, policy reviews, risks and incidents.',
          implementation_tip: 'Review the policy every term.',
          content: `### Families, pupils and keeping the policy up to date

AI at school affects pupils and families as much as staff. Lucía's working group keeps them involved, and reviews the AI policy and risks regularly, because tools and rules change fast.

#### 1. Pupils' voice

The senior school survey reaches **432 of 540** senior pupils (**80%**). It shows that **62%** use AI for homework at least weekly, and that **41%** were unsure what was allowed before the AI-use levels (Lesson 3.1). By the end of the year, that falls to **12%**.

A **pupil AI panel**, two pupils from each year group, meets each half term. They test tools, spot confusing rules and suggest changes. They point out, for example, that some pupils have no device at home, so the library now opens early for homework.

#### 2. Talking with families

- A short, plain-language **guide for families**: what AI the school uses, why, how pupils' data is protected and how to help at home.
- **Translated** and checked, as in Lesson 4.2.
- **Coffee mornings** with interpreters, twice a year, to answer questions.
- A clear contact for **concerns**, and a promise to reply within five school days.

#### 3. Keeping the policy alive

The AI policy is reviewed **every term**, and straight away if:

- The law or exam board rules change.
- A new tool is approved or an old one changes how it uses data.
- An **incident** happens, such as a data mistake or a deepfake.

Every change is shared with staff, pupils and families.

#### 4. A risk register

![The school’s top AI risks scored by likelihood times impact, each from 1 to 5: pupil data put into an unapproved tool, 3 times 4 equals 12; a pupil wrongly accused of AI misuse, 2 times 5 equals 10; AI feedback errors pupils trust, 3 times 3 equals 9; staff workload rising instead of falling, 3 times 3 equals 9.](/lesson-images/advanced-ai-for-teachers-and-schools/risks.svg)

Each risk is scored for **likelihood** and **impact** from 1 to 5, and the scores multiplied. The highest scores get attention first:

- **Pupil data in an unapproved tool**: 3 × 4 = **12**. Control: approved tools, training, termly checks.
- **A pupil wrongly accused** of AI misuse: 2 × 5 = **10**. Control: evidence-based process, no detectors.
- **AI feedback errors pupils trust**: 3 × 3 = **9**. Control: teachers edit all feedback.
- **Workload rising instead of falling**: 3 × 3 = **9**. Control: protect time, termly survey.

#### 5. Handling incidents

When something goes wrong, the school **stops** the harm, **tells** the right people (including the data protection authority within 72 hours where the GDPR requires it), **fixes** the cause and **learns** from it, without blaming people who report mistakes.

#### 6. Try it yourself

1. Write five questions for a pupil AI survey.
2. Draft a one-page guide to AI for families.
3. Build a risk register with four risks, scored and with controls.
4. Set the dates for your next three policy reviews.

#### 7. Learn more

- [TeachAI: AI Guidance for Schools Toolkit](https://www.teachai.org/toolkit): policy templates and family guides
- [UNICEF: Guidance on AI and children](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children)
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- Pupil survey: 432 of 540 replied (80%); 62% use AI for homework weekly; unsure what’s allowed fell from 41% to 12%.
- A pupil AI panel tests tools and spots problems, such as pupils without devices at home.
- Families: a plain, translated guide, coffee mornings with interpreters and a reply to concerns within five school days.
- Review the policy every term and after any change in law, tools or an incident.
- Risk register (likelihood × impact): data in unapproved tool 12; wrongly accused pupil 10; trusted feedback errors 9; rising workload 9.
- Incidents: stop, tell (data authority within 72 hours where required), fix and learn, without blame.

#### Words to know
- **Pupil voice:** pupils’ views, gathered and used to shape decisions.
- **Risk register:** a list of risks, their scores and how each is controlled.
- **Incident:** something that goes wrong and causes or could cause harm.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_06_03',
          section_id: 'sec_t3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Module 6.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_t3_41',
              lesson_id: 'les_t3_06_03',
              question: 'How many hours of core training do 75 teachers need at 6 hours each?',
              options: [
                '510 hours',
                '81 hours',
                '360 hours',
                '450 hours',
              ],
              position: 1,
            },
            {
              id: 'q_t3_42',
              lesson_id: 'les_t3_06_03',
              question: 'What do the school’s AI champions do?',
              options: [
                'Mark pupils’ work with AI on behalf of the other teachers in their department every week',
                'Help colleagues in their department and gather feedback, with 1 hour a week to do it',
                'Check whether teachers are using AI often enough to keep their jobs at the school next year',
                'Buy new AI tools for their department',
              ],
              position: 2,
            },
            {
              id: 'q_t3_43',
              lesson_id: 'les_t3_06_03',
              question: 'Weekly use of the approved tool reaches 80% by the end of term 2. Should the school push for 100%?',
              options: [
                'No: the goal is better teaching and less workload, and some teachers may not find it useful',
                'No, because reaching only 80% shows that the tool has completely failed and should be dropped straight away',
                'Yes, or the licences will be wasted',
                'Yes, every teacher must use it every week, whatever subject they teach',
              ],
              position: 3,
            },
            {
              id: 'q_t3_44',
              lesson_id: 'les_t3_06_03',
              question: 'What should happen to the time AI saves teachers?',
              options: [
                'It should be filled with extra duties',
                'It should go to planning, feedback, working together and wellbeing, with no new tasks added',
                'It should be used to make classes bigger, so that fewer teachers are needed in each department next year',
                'It should be recorded and used to judge which teachers work fastest and which are falling behind',
              ],
              position: 4,
            },
            {
              id: 'q_t3_45',
              lesson_id: 'les_t3_06_03',
              question: '432 of 540 senior pupils reply to the survey. What is the response rate?',
              options: [
                '86%',
                '54%',
                '43%',
                '80%',
              ],
              position: 5,
            },
            {
              id: 'q_t3_46',
              lesson_id: 'les_t3_06_03',
              question: 'When should the school review its AI policy, apart from every term?',
              options: [
                'Only when a new head teacher starts at the school and wants to change the existing rules',
                'Only every five years, when all the other school policies are reviewed together',
                'Straight away when the law, a tool or exam rules change, or after an incident',
                'Only when families complain',
              ],
              position: 6,
            },
            {
              id: 'q_t3_47',
              lesson_id: 'les_t3_06_03',
              question: 'A risk has likelihood 2 and impact 5. What is its score?',
              options: [
                '10',
                '3',
                '25',
                '7',
              ],
              position: 7,
            },
            {
              id: 'q_t3_48',
              lesson_id: 'les_t3_06_03',
              question: 'Under the GDPR, how quickly must a reportable data breach usually be reported to the data protection authority?',
              options: [
                'Within 30 days',
                'Only at the end of the school year',
                'Within 72 hours',
                'Within 7 days',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_t3_07',
      course_id: 'crs_ai_teachers_advanced_78',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_t3_07_01',
          section_id: 'sec_t3_07',
          title: '7.1 Capstone: a 12-month school AI plan',
          type: 'article',
          summary: 'Bring the course together in a costed, sequenced plan.',
          implementation_tip: 'Tools, rules and training first, then pilots.',
          content: `### Capstone: a 12-month school AI plan

In this capstone you bring the whole course together into a **costed 12-month school AI plan**, the kind of plan Lucía presents to her leadership team and governors. Use your own school if you can, or Lucía's.

#### 1. The shape of the plan

![Lucía’s 12-month school AI plan: strategy and goals; evidence and pilots; curriculum and teaching; assessment and marking; inclusion and languages; data, safeguarding and tools; staff, families and governance.](/lesson-images/advanced-ai-for-teachers-and-schools/plan-layers.svg)

#### 2. Sections to include

1. **Vision and goals** (Lesson 1.1): your vision and four goals with numbers and dates.
2. **Evidence and pilots** (Lesson 1.2): what research says and the pilots you'll run, with comparison groups.
3. **Curriculum and teaching** (Module 2): your AI literacy map and how AI will make pupils think.
4. **Assessment** (Module 3): AI-use levels, process evidence and the rules for AI in marking.
5. **Inclusion** (Module 4): SEN support, accessibility and translation checks.
6. **Data, safeguarding and tools** (Module 5): DPIAs, must-haves, scorecard and exit plans.
7. **Staff, families and governance** (Module 6): training, protecting time, pupil voice, policy reviews and the risk register.
8. **Timeline, budget and how you'll measure success.**

#### 3. Timeline

![Lucía’s 12-month timeline: months 1 to 2, approved tools, rules, DPIAs and core training begin; months 2 to 4, the planning and feedback pilot; months 3 to 12, AI-use levels on all assessments; months 4 to 9, AI literacy curriculum written and started; months 5 to 12, wider roll-out and translation; and termly reviews throughout.](/lesson-images/advanced-ai-for-teachers-and-schools/timeline.svg)

#### 4. Budget

![Lucía’s 12-month school AI budget: platform licences €7,200; external trainer €2,400; data protection and legal advice €1,500; assistive technology €1,800; AI champions’ time, 10 champions for 1 hour a week over 36 weeks at €25 an hour, €9,000; subtotal €21,900; 10% contingency €2,190; total €24,090.](/lesson-images/advanced-ai-for-teachers-and-schools/budget.svg)

- Platform licences: 75 × €8 × 12 = **€7,200**.
- External trainer: **€2,400**.
- Data protection and legal advice: **€1,500**.
- Assistive technology: **€1,800**.
- AI champions' time: 10 champions × 1 hour a week × 36 weeks = 360 hours × €25 = **€9,000**.
- Subtotal: **€21,900**. Contingency (10%): **€2,190**. **Total: €24,090**.

#### 5. What it's worth

The pilot suggests about **1.5 hours a week** saved per teacher. If 60 teachers achieve that, it's **3,240 hours a year**. Valued at about €25 an hour, that time is worth about **€81,000**, more than three times the cost.

Be honest about what this means: it's **time**, not cash in the bank. The plan only works if that time is **protected** for teaching and wellbeing. Other benefits, such as fairer assessment, better inclusion and pupils ready for a world with AI, matter as much but are reported separately, not turned into euros.

#### 6. Measuring success

| Goal | Measure | When |
|---|---|---|
| Less workload | Hours a week on planning and feedback (survey) | Each term |
| Quality held | Blind ratings of sample plans and feedback | Each term |
| Clear rules for pupils | % of pupils who know what AI use is allowed | Each term |
| Data safe | Unapproved tool use found in checks | Each term |
| Fair marking | AI-teacher agreement and bias checks | Each term |

#### 7. Your task

Write your plan file, about four to six pages. Include your vision and goals, a timeline, a budget with contingency, your risk register and how you'll measure success. If you can, present it to a colleague or your leadership team and note their questions.

#### 8. Learn more

- [UNESCO: Artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [TeachAI: AI Guidance for Schools Toolkit](https://www.teachai.org/toolkit)
- [UK Department for Education: Generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- The plan has seven layers, one per module, plus a timeline, budget and success measures.
- Start with tools, rules, DPIAs and training in months 1 to 2; pilot in months 2 to 4; then curriculum, assessment and roll-out.
- Budget: licences €7,200; trainer €2,400; advice €1,500; assistive technology €1,800; champions’ time €9,000; subtotal €21,900; contingency €2,190; total €24,090.
- 60 teachers × 1.5 hours × 36 weeks = 3,240 hours, worth about €81,000 at €25 an hour, but it’s time, not cash, and must be protected.
- Measure workload, quality, pupils’ understanding of rules, data safety and fair marking each term.

#### Words to know
- **Contingency:** money set aside for costs you didn’t expect.
- **Governors:** the people who oversee a school’s leadership and decisions.
- **Success measure:** a number that shows whether a goal is being met.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_t3_07_02',
          section_id: 'sec_t3_07',
          title: '7.2 Course review and next steps',
          type: 'article',
          summary: 'The big ideas, key numbers and what to do next.',
          implementation_tip: 'Revise the calculations before the test.',
          content: `### Course review and next steps

You've covered how to lead AI across a whole school. Use this review before the final test.

![Course review map: strategy and evidence (survey, vision, goals, fair pilots); curriculum and teaching (UNESCO areas, AI literacy by age, making pupils think); assessment (AI-use levels, process evidence, checking AI marking); inclusion (UDL, checking simplified text, translation checks); data, safety and tools (DPIA, EU AI Act, must-haves, scorecard); people and change (training, protecting time, pupil voice, risk register).](/lesson-images/advanced-ai-for-teachers-and-schools/review-map.svg)

#### 1. The big ideas

1. **Strategy before tools**: survey staff, write a vision and set measurable goals; approved tools and clear rules come first.
2. **Evidence, fairly**: read studies carefully and pilot with a comparison group and blind quality checks.
3. **Pupils must think**: design AI use so pupils do the thinking, and teach AI literacy from 5 to 18.
4. **Assessment with clear levels**: label every task, assess the process and never rely on detectors.
5. **Teachers decide**: AI suggests marks and drafts feedback; teachers decide every grade.
6. **Include everyone, check everything**: simplified texts and translations can change meaning.
7. **Protect children**: DPIAs, no training on pupils' data, no emotion recognition and new safeguarding risks covered.
8. **Bring people with you**: train everyone, protect time saved, listen to pupils and families, and review often.

#### 2. Key numbers to remember

| Topic | Number |
|---|---|
| Survey response | 63 of 75 = 84% |
| EEF trial saving | About 25 minutes a week (31%) |
| Pilot effect | 1.0 + 0.5 = 1.5 hours a week |
| Year of time | 60 × 1.5 × 36 = 3,240 hours |
| AI vs teacher marks | 55% exact; 85% within one band; 15% two or more out |
| Misuse cases | 46 → 19 (about 59% fewer) |
| Translation check | 46 of 50 good (92%) |
| Scorecard | Tool A 4.0; Tool B 3.8; Tool C 3.4 |
| Budget | €21,900 + €2,190 contingency = €24,090 |

#### 3. Before the final test

- Re-read the **Notes** tab for each lesson.
- Practise the calculations: response rates, difference-in-differences, agreement rates, weighted scores, risk scores and budgets.
- Re-take any module quiz you found hard.

#### 4. What next?

- Share your plan with colleagues and start with **one** pilot, done well.
- Join a network of schools working on AI to swap policies and results.
- Explore [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) for deeper risk and compliance skills, or [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use).

#### 5. Learn more

- [UNESCO: Artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [European Commission: The AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)`,
          lecture_notes: `#### Key points
- Strategy before tools; fair evidence; pupils must think; clear assessment levels; teachers decide grades; check simplified text and translations; protect children’s data and safety; bring people with you.
- Revise the key numbers: 84%, 31%, 1.5 hours, 3,240 hours, 55% / 85% / 15%, 46 → 19, 92%, 4.0 / 3.8 / 3.4 and €24,090.
- Start with one good pilot and keep reviewing.

#### Words to know
- **Pilot:** a small, time-limited trial before a wider roll-out.
- **Roll-out:** extending something to the whole school.
- **Network:** a group of schools sharing ideas and results.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
