import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Students and Researchers. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_STUDENTS_RESEARCHERS_COURSE: Course = {
  id: 'crs_ai_students_researchers_45',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Students and Researchers',
  slug: 'ai-for-students-and-researchers',
  description: 'Use AI to learn more deeply and research more carefully, without breaking your institution’s rules. Study with AI as a tutor rather than a ghostwriter, search the literature with academic databases and AI search tools, catch fabricated references and retracted papers, read and summarise papers accurately, build evidence tables and literature reviews, get help with data analysis you can check and reproduce, protect participant data, and disclose AI use honestly when you publish. For school, college and university students, postgraduate researchers and early-career academics in any country and any subject. No coding needed. Ends with a personal AI study and research plan and a 30-question final test.',
  category: 'AI Foundations',
  track: 'AI Foundations',
  level: 'Beginner',
  outcome_hook: 'Learn faster and research more reliably, with your integrity intact.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Studying with AI',
    'Academic Integrity',
    'Literature Search',
    'Citation Verification',
    'Reading and Summarising Papers',
    'Literature Reviews',
    'Data Analysis Support',
    'Research Ethics and Disclosure',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/ai-for-students-and-researchers.svg',
  is_published: true,
  created_at: '2026-12-23T12:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_students_researchers_45',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_asr_00',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_asr_00_00',
          section_id: 'sec_asr_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Find your institution’s AI policy before Module 1.',
          content: `### Welcome to AI for Students and Researchers

AI can explain a hard idea five different ways, quiz you before an exam, help you find papers you'd never have found, and spot problems in your data. It can also invent references that don't exist, summarise papers wrongly, and tempt you into handing in work that isn't yours.

This course teaches you to use AI so that **you learn more and your research gets more reliable**, while staying within your institution's rules.

It's for **students at school, college or university, postgraduate researchers and early-career academics**, in any country and any subject. No coding is needed.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

![The journey through this course: learn with AI, find sources, verify them, read and synthesise, analyse data, and publish honestly.](/lesson-images/ai-study/study-journey.svg)

#### 1. What you'll be able to do by the end

- Use AI as a tutor that makes you think, not a shortcut that stops you learning.
- Follow your institution's rules on AI and disclose your use honestly.
- Search the literature with academic databases and AI search tools.
- Catch fabricated references, retracted papers and doubtful journals.
- Read, summarise and compare papers accurately, and build a literature review.
- Get help with data analysis you can check and reproduce, and protect participant data.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. Any subject; no coding needed |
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

**A running example.** You'll follow *Amara*, a made-up second-year nursing student in Nairobi preparing for exams and writing her first literature-based essay. You'll also meet *Tomás*, a made-up PhD researcher in ecology in Bogotá working on his thesis and first journal article.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | How AI can help you learn; academic integrity and the rules | About 2 hours |
| **2. Learning and writing** | Studying with AI; AI as a writing coach | About 2 hours |
| **3. Finding sources** | Literature search; verifying sources and citations | About 2 hours |
| **4. Reading and synthesis** | Reading papers with AI; literature reviews | About 2 hours |
| **5. Data and ethics** | Data analysis help; research data and privacy | About 2 hours |
| **6. Publishing and habits** | Disclosure and publishing; your research workflow | About 2 hours |
| **7. Capstone and final test** | Your AI study and research plan, then revision | About 2 hours |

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

- **A computer or phone** and access to an AI assistant.
- **Your course materials or research topic** (or a made-up one).
- **A free reference manager** such as Zotero (optional but recommended).
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** follow your institution's and teacher's rules first; never submit AI work as your own; never cite a source you haven't found and checked yourself; never upload identifiable participant data to unapproved tools; and keep a record of how you used AI.

#### 6. Related ReactJav courses

- [Data Analysis with AI](/courses/data-analysis-with-ai): deeper data skills.
- [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals): how AI accuracy is measured.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): the rules behind data use.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- AI can deepen learning and widen research, but it can also invent references, misread papers and tempt you to cheat.
- For students and researchers in any country and any subject; no coding.
- Golden rules: your institution's rules first; no AI work submitted as yours; verify every source; protect participant data; keep a record.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Find your institution's or course's policy on AI use.
- Choose a topic or assignment to use as your example.
- Install a reference manager if you'd like to (free).`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_asr_00_01',
          section_id: 'sec_asr_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_pre_1',
              lesson_id: 'les_asr_00_01',
              question: 'Which use of AI is most likely to help you actually learn?',
              options: [
                'Asking it to write your assignment for you to submit',
                'Asking it to choose your answers in a practice test',
                'Copying its summary of the textbook into your notes',
                'Asking it to quiz you and explain what you got wrong',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_asr_pre_2',
              lesson_id: 'les_asr_00_01',
              question: 'Who decides what AI use is allowed in your assignment?',
              options: [
                'Other students on your course, by agreement',
                'Your institution and your teacher or supervisor',
                'You, as long as the final grade is good',
                'The company that makes the AI tool you use for your studies',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_asr_pre_3',
              lesson_id: 'les_asr_00_01',
              question: 'An AI tool gives you a reference with authors, title and journal. What should you do?',
              options: [
                'Change the year slightly so it looks more recent',
                'Cite it, since AI tools only give real references',
                'Ask the AI whether the reference is real, then cite it',
                'Find the paper yourself and check it says what is claimed',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_asr_pre_4',
              lesson_id: 'les_asr_00_01',
              question: 'What is a retracted paper?',
              options: [
                'A published paper withdrawn because of serious problems',
                'A paper that is still waiting for peer review',
                'A paper that has been shortened by the journal to fit the print edition',
                'A paper that is only available to paying readers',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_asr_pre_5',
              lesson_id: 'les_asr_00_01',
              question: 'An AI summary of a paper says its sample was 2,000 people. What is the safest next step?',
              options: [
                'Use the number, since summaries are usually exact',
                'Check the methods section of the paper itself',
                'Round the figure up so it sounds more impressive',
                'Ask a different AI tool and use whichever answer',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_asr_pre_6',
              lesson_id: 'les_asr_00_01',
              question: 'You have interview transcripts with participants’ names. Where can you paste them for AI help?',
              options: [
                'A personal AI account, because it is your research',
                'Anywhere, because the interviews are already finished',
                'Only into tools your ethics approval and institution allow',
                'Any free AI chatbot, as long as you delete the chat',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_asr_pre_7',
              lesson_id: 'les_asr_00_01',
              question: 'Can an AI tool be listed as an author of a journal article?',
              options: [
                'Only if the AI company gives written permission',
                'Yes, but only in science and engineering journals',
                'No; major publishing bodies say authors must be people',
                'Yes, if it wrote more than half of the article and the editor agrees',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_asr_pre_8',
              lesson_id: 'les_asr_00_01',
              question: 'Why keep a record of how you used AI in your work?',
              options: [
                'So you can disclose it honestly and show your own work',
                'So you can sell your prompts to other students later',
                'Because AI tools delete your work after each session ends',
                'Because it makes the AI give much better answers the next time you use it',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_01',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_asr_01_01',
          section_id: 'sec_asr_01',
          title: '1.1 How AI can help you learn',
          type: 'article',
          summary: 'AI as tutor versus shortcut, its mistakes, and a good tutoring prompt.',
          implementation_tip: 'You do the thinking; AI makes it easier to start.',
          content: `### How AI can help you learn

Learning happens when **your** brain does the work: recalling, explaining, connecting, practising. AI can make that work easier to start and more effective, or it can do the work for you so you learn nothing. The difference is how you use it.

#### 1. AI as a tutor

- **Explain** an idea in simpler words, with examples from everyday life.
- **Re-explain** it a different way when the first explanation doesn't click.
- **Quiz** you and explain your mistakes.
- **Check** your own explanation of a topic and point out gaps.
- **Plan** revision across weeks.

#### 2. AI as a shortcut (and why it hurts)

Asking AI to write your answers, summarise readings you never open, or solve problem sets you then copy gives you a finished product and no learning. When the exam comes, or you need the skill at work, it isn't there.

![Comparison of AI as a tutor and AI as a shortcut: the tutor quizzes you, explains mistakes and checks your explanations; the shortcut writes answers, summarises unread texts and solves problems for you.](/lesson-images/ai-study/tutor-vs-shortcut.svg)

#### 3. AI makes mistakes

AI explanations can be confidently wrong, especially in specialised subjects, maths steps, recent research and local details (your country's laws, your syllabus). Check important facts against your textbook, lecture notes or a reliable source.

#### 4. A good tutoring prompt

\`\`\`text
I'm a second-year nursing student. Explain how the kidneys regulate
blood pressure in simple steps. Then ask me 5 questions, one at a time,
and wait for my answer before giving feedback. Don't give me the answer
until I've tried.
\`\`\`

![A static chat where the AI asks a question, the student answers partly correctly, and the AI explains the missing step and asks a follow-up.](/lesson-images/ai-study/tutor-chat.svg)

> **Changes often (last checked December 2026).** AI assistants add study and tutoring features often. For the current details, see [the Claude documentation and your institution’s guidance](https://platform.claude.com/docs/en/).

#### 5. Amara's study change

Amara used to ask AI for summaries and felt ready, then struggled in tests. Now she reads first, then asks AI to quiz her and explain mistakes. Her test scores improve, and she remembers more weeks later.

#### Your turn

1. Choose a topic you find hard.
2. Ask AI to explain it two different ways.
3. Ask it to quiz you, one question at a time, and wait for your answers.
4. Check one key fact against your textbook or notes.

> **Free route:** a free AI assistant and your course materials are enough.

#### Official pages to bookmark

- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [Purdue Online Writing Lab](https://owl.purdue.edu/owl/purdue_owl.html)`,
          lecture_notes: `#### Key points
- Learning needs your brain to recall, explain and practise.
- Use AI as a tutor: explain, re-explain, quiz, check your explanations, plan revision.
- Using AI as a shortcut produces work but not learning.
- AI can be confidently wrong; check important facts.

#### Words to know
- **Active recall:** retrieving information from memory to strengthen learning.
- **Tutor prompt:** a prompt that makes AI teach rather than answer for you.
- **Syllabus:** the official outline of what a course covers.
- **Hallucination:** confident but false AI output.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_asr_01_02',
          section_id: 'sec_asr_01',
          title: '1.2 Academic integrity and the rules',
          type: 'article',
          summary: 'Where to find the rules, common positions, misconduct, detectors and evidence of your process.',
          implementation_tip: 'The most specific rule usually decides.',
          content: `### Academic integrity and the rules

Every school, university, course, teacher and journal can set different rules on AI. Some ban it for certain tasks, some allow it with disclosure, some encourage it. **The rules that apply to your work come first.**

#### 1. Where to find the rules

- Your institution's **academic integrity or AI policy**.
- Your **course handbook** and each **assignment brief**.
- Your **teacher or supervisor** (ask when unclear, in writing if possible).
- For publications, the **journal's or publisher's policy**.

#### 2. Common positions

- **No AI:** for example in closed-book exams or tasks testing your own writing.
- **AI for some steps:** brainstorming or grammar checks allowed; writing content not.
- **AI allowed with disclosure:** you state what tool you used and how.
- **AI expected:** some assignments ask you to use and critique AI.

![Layers of rules about AI use, from broadest to most specific: law and funders, institution policy, course handbook, assignment brief, and your teacher’s instructions.](/lesson-images/ai-study/rules-layers.svg)

#### 3. What usually counts as misconduct

- Submitting AI-generated work as your own where that isn't allowed.
- Not disclosing AI use where disclosure is required.
- Fabricated data, quotes or references (from AI or anywhere else).
- Using AI in an exam or test where it's banned.

#### 4. AI detectors

AI-writing detectors are unreliable: they can wrongly flag human writing, particularly from people writing in a second language. Institutions generally shouldn't rely on them alone. Your best protection is **honest use and evidence of your process**: notes, drafts, version history and a record of AI use.

![A static AI use log for an essay: date, tool, what it was used for, and what the student did with it, including one entry flagged because the policy did not allow it.](/lesson-images/ai-study/ai-use-log.svg)

> **Changes often (last checked December 2026).** Institutions and publishers are updating their AI policies frequently. For the current details, see [your institution’s policy and UNESCO’s guidance on AI in education](https://www.unesco.org/en/digital-education/artificial-intelligence).

#### 5. Tomás asks first

Tomás's university allows AI for editing but requires disclosure in the thesis. His supervisor adds that AI may not be used to write the discussion chapter. Tomás writes both rules into his research notes and sets up an AI use log.

#### Your turn

1. Find your institution's AI policy and read it.
2. Check the brief for your next assignment.
3. Ask your teacher or supervisor about anything unclear.
4. Start an AI use log (date, tool, purpose, what you did).

> **Free route:** policies are free to read; a log can be a simple document.

#### Official pages to bookmark

- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [COPE (Committee on Publication Ethics)](https://publicationethics.org)
- [Purdue OWL: citation and plagiarism guidance](https://owl.purdue.edu/owl/purdue_owl.html)`,
          lecture_notes: `#### Key points
- Rules on AI vary; your institution, course, assignment and teacher decide.
- Positions range from no AI, to some steps, to disclosure, to expected use.
- Misconduct includes undisclosed or banned AI use and fabricated data or references.
- AI detectors are unreliable; keep evidence of your process.

#### Words to know
- **Academic integrity:** honesty and fairness in study and research.
- **Assignment brief:** the instructions for a specific task.
- **Disclosure:** stating how you used AI.
- **Version history:** saved earlier versions of a document.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_01_03',
          section_id: 'sec_asr_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of learning with AI and the rules.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_01',
              lesson_id: 'les_asr_01_03',
              question: 'Which use of AI best supports learning?',
              options: [
                'Copying its summary in place of reading the chapter yourself',
                'Asking it to write your answers for you',
                'Asking it to quiz you one question at a time',
                'Using it to fill in a practice test for you',
              ],
              position: 1,
            },
            {
              id: 'q_asr_02',
              lesson_id: 'les_asr_01_03',
              question: 'An AI explanation of a specialised topic sounds confident. What should you do with key facts?',
              options: [
                'Ignore them, since AI is never correct',
                'Trust them because confident answers are correct',
                'Ask the AI to sound less confident next time',
                'Check them against your textbook or notes',
              ],
              position: 2,
            },
            {
              id: 'q_asr_03',
              lesson_id: 'les_asr_01_03',
              question: 'Which rules decide what AI use is allowed in your assignment?',
              options: [
                'Your own view of what is fair',
                'Your institution, course, brief and teacher',
                'The AI company’s terms of service only, wherever you study',
                'Whatever other students are doing',
              ],
              position: 3,
            },
            {
              id: 'q_asr_04',
              lesson_id: 'les_asr_01_03',
              question: 'Why shouldn’t you rely on AI detectors to prove your work is your own?',
              options: [
                'They only work for essays written in English',
                'They always prove that your work is your own, so no other evidence is needed',
                'They are unreliable; drafts and notes are better evidence',
                'They are banned by most universities worldwide',
              ],
              position: 4,
            },
            {
              id: 'q_asr_05',
              lesson_id: 'les_asr_01_03',
              question: 'What should an AI use log include?',
              options: [
                'Date, tool, purpose and what you did with it',
                'The answers the AI gave, without your changes',
                'Only the name of the AI tool you prefer',
                'Your passwords for each tool you used',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_02',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 2: Learning and writing',
      position: 3,
      lessons: [
        {
          id: 'les_asr_02_01',
          section_id: 'sec_asr_02',
          title: '2.1 Studying with AI',
          type: 'article',
          summary: 'Retrieval practice, spacing, explaining it back, worked examples and accessibility.',
          implementation_tip: 'Answer before you see the feedback.',
          content: `### Studying with AI

Decades of learning research point to a few techniques that work: retrieval practice, spacing, explaining in your own words, and working through examples. AI can make each one easier.

#### 1. Retrieval practice

Testing yourself beats rereading. Ask AI to generate practice questions from **your own notes or materials**, in the format of your exams (multiple choice, short answer, case studies). Answer before seeing feedback.

#### 2. Spacing

Revisit topics over days and weeks. Ask AI to make a revision timetable that brings topics back at increasing gaps before your exam.

#### 3. Explain it back

Write or say your own explanation, then ask AI to check it: "What's missing or wrong in my explanation?" This shows the gaps in your understanding.

#### 4. Worked examples and steps

In maths, science and technical subjects, ask for step-by-step worked examples, then a similar problem for you to solve. Ask AI to check your steps, not just the answer. Verify maths with a calculator or reliable tool: AI can make arithmetic errors.

![A study cycle with AI: read your materials, explain in your own words, get quizzed, review mistakes, and revisit later.](/lesson-images/ai-study/study-cycle.svg)

#### 5. Languages and accessibility

AI can explain terms in your first language, read aloud, simplify dense text, or turn notes into audio summaries. Check translations of technical terms against your course materials.

![A static spaced revision timetable: four topics revisited at increasing gaps over three weeks before an exam.](/lesson-images/ai-study/revision-plan.svg)

> **Changes often (last checked December 2026).** Study features in AI tools change often. For the current details, see [your AI tool’s help pages and the Claude documentation](https://platform.claude.com/docs/en/).

#### 6. Amara's revision

Amara pastes her lecture notes into an approved AI tool and asks for 20 exam-style questions. She answers, reviews mistakes, and sets a spaced plan. Two days before the exam she does a mixed quiz without looking at her notes.

#### Your turn

1. Generate 10 practice questions from your own notes.
2. Answer them before reading feedback.
3. Explain one topic in your words and ask AI to find the gaps.
4. Build a spaced revision plan for your next test.

> **Free route:** a free AI assistant and your notes are enough.

#### Official pages to bookmark

- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [Purdue Online Writing Lab](https://owl.purdue.edu/owl/purdue_owl.html)`,
          lecture_notes: `#### Key points
- Retrieval practice: generate questions from your materials and answer first.
- Spacing: revisit topics at increasing gaps.
- Explain it back and let AI find gaps.
- Worked examples, then your own attempt; verify maths.

#### Words to know
- **Retrieval practice:** testing yourself to strengthen memory.
- **Spaced repetition:** revisiting at increasing intervals.
- **Worked example:** a fully solved problem showing each step.
- **Mock exam:** a practice exam under exam conditions.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_02_02',
          section_id: 'sec_asr_02',
          title: '2.2 AI as a writing coach, not a ghostwriter',
          type: 'article',
          summary: 'Coaching uses, ghostwriting, feedback prompts, references and process evidence.',
          implementation_tip: 'Ask for feedback, not rewriting.',
          content: `### AI as a writing coach, not a ghostwriter

Writing is thinking. If AI writes for you, you skip the thinking your assignment is meant to build. But where your rules allow, AI can be an excellent **coach** that gives feedback on writing you produced.

#### 1. Coaching uses (check your rules)

- **Brainstorming** angles or questions on a topic.
- **Feedback on your outline:** is the argument logical? What's missing?
- **Feedback on your draft:** clarity, structure, weak evidence, unclear paragraphs.
- **Language help:** grammar and style, especially useful when writing in a second language.
- **Explaining feedback** from your teacher that you don't understand.

#### 2. Ghostwriting (usually not allowed)

Asking AI to write paragraphs, rewrite your whole essay in "better" words, or generate an essay you then edit lightly usually breaks integrity rules, and you won't learn to write.

![A writing process where the student does the writing and AI gives feedback: plan, outline, AI feedback on outline, write your draft, AI feedback on draft, and revise yourself.](/lesson-images/ai-study/writing-flow.svg)

#### 3. A good feedback prompt

\`\`\`text
Here is my essay draft. Don't rewrite it. Give me feedback on:
1. Whether my argument is clear and logical
2. Paragraphs where the evidence is weak
3. Sentences that are hard to understand
Number each point and quote the part you mean.
\`\`\`

#### 4. References are yours

Never let AI add references to your work. Find, read and cite sources yourself (Module 3). Use a reference manager and your required citation style.

#### 5. Keep your process visible

Write in a tool with version history; keep your outline and notes; record AI use. If questions ever arise, you can show how your work developed.

![A static chat where a student asks for feedback without rewriting, and the AI quotes a weak paragraph and explains why its evidence is weak, without writing new text.](/lesson-images/ai-study/feedback-chat.svg)

> **Changes often (last checked December 2026).** Writing tools and integrity policies change over time. For the current details, see [the Purdue Online Writing Lab and your institution’s policy](https://owl.purdue.edu/owl/purdue_owl.html).

#### 6. Tomás's chapter

Tomás writes his literature review chapter himself, then asks AI for feedback on structure and clarity. It points out two sections that repeat each other. He merges them and records the feedback use in his AI log, as his university requires.

#### Your turn

1. Check what writing help your rules allow.
2. Write an outline and ask AI for feedback only.
3. Write a draft paragraph and ask for clarity feedback.
4. Revise it yourself and note the AI use in your log.

> **Free route:** a free AI assistant and a document editor with version history are enough.

#### Official pages to bookmark

- [Purdue Online Writing Lab](https://owl.purdue.edu/owl/purdue_owl.html)
- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)
- [Zotero (free reference manager)](https://www.zotero.org)`,
          lecture_notes: `#### Key points
- Writing is thinking; AI writing for you skips the learning.
- Where allowed, AI can coach: brainstorming, outline and draft feedback, language help.
- Never let AI add references; find and read them yourself.
- Keep notes, drafts, version history and an AI log.

#### Words to know
- **Ghostwriting:** someone (or something) else writing work presented as yours.
- **Outline:** a structured plan of your argument.
- **Citation style:** a set format for references (such as APA or Harvard).
- **Reference manager:** software that stores and formats references.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_02_03',
          section_id: 'sec_asr_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of studying and writing with AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_06',
              lesson_id: 'les_asr_02_03',
              question: 'Which study technique beats rereading notes?',
              options: [
                'Copying notes out again neatly',
                'Highlighting more of each page in several colours',
                'Testing yourself with practice questions',
                'Reading the summary several times',
              ],
              position: 1,
            },
            {
              id: 'q_asr_07',
              lesson_id: 'les_asr_02_03',
              question: 'What does spacing mean in revision?',
              options: [
                'Studying every topic only once',
                'Revisiting topics at increasing gaps over time',
                'Leaving blank lines between your notes so pages look tidier',
                'Revising everything the night before',
              ],
              position: 2,
            },
            {
              id: 'q_asr_08',
              lesson_id: 'les_asr_02_03',
              question: 'Where your rules allow it, which writing use of AI is coaching, not ghostwriting?',
              options: [
                'Rewriting your whole essay in better words',
                'Writing your paragraphs for you to submit',
                'Feedback on your draft without rewriting it',
                'Generating an essay you lightly edit',
              ],
              position: 3,
            },
            {
              id: 'q_asr_09',
              lesson_id: 'les_asr_02_03',
              question: 'Who should add references to your essay?',
              options: [
                'A classmate who has done the topic',
                'The AI, since it has seen a great many sources on most topics',
                'The reference manager, automatically',
                'You, after finding and reading the sources',
              ],
              position: 4,
            },
            {
              id: 'q_asr_10',
              lesson_id: 'les_asr_02_03',
              question: 'How can you show how your work developed if asked?',
              options: [
                'Notes, drafts, version history and an AI log',
                'An AI detector report on the final essay',
                'A screenshot of your final grade',
                'A friend’s statement that you wrote it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_03',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 3: Finding sources',
      position: 4,
      lessons: [
        {
          id: 'les_asr_03_01',
          section_id: 'sec_asr_03',
          title: '3.1 Literature search',
          type: 'article',
          summary: 'Where to search, building and logging searches, AI search tools and snowballing.',
          implementation_tip: 'Record every search you run.',
          content: `### Literature search

Good research starts with finding the right sources. Academic databases and AI search tools each have strengths; using both carefully gives the best results.

#### 1. Where to search

- **Your library's databases** (subject-specific, often with full text).
- **Free scholarly search engines and indexes:** Google Scholar, OpenAlex, Semantic Scholar, PubMed (health), DOAJ (open access journals).
- **AI research assistants** that search papers and summarise them with links.
- **Reference lists** of good papers (backward searching) and papers that cite them (forward searching).

#### 2. Building a search

1. Write your question clearly.
2. List key concepts and synonyms (AI is good at suggesting these).
3. Combine with AND, OR and quotation marks.
4. Use filters: years, study type, language.
5. Record searches: database, date, terms, number of results.

\`\`\`text
My question: does home-based care reduce hospital readmission for
older patients with heart failure? Suggest synonyms for each concept
and a search string for PubMed using AND/OR. Don't list any papers.
\`\`\`

![A literature search funnel with made-up numbers: 1,240 records found, 860 after removing duplicates, 120 after screening titles and abstracts, 34 after reading full texts, and 18 included.](/lesson-images/ai-study/search-funnel.svg)

#### 3. Using AI search tools well

- They're good at **finding relevant papers** from a natural-language question.
- They may **miss** important papers, or rank by unclear criteria.
- Always **open the paper** from the link and confirm it exists and says what's claimed.
- For systematic reviews, use proper databases and documented searches; AI tools can support but not replace them.

#### 4. Snowballing

From one key paper, check its references (backward) and later papers that cite it (forward). Many scholarly search engines show "cited by" lists.

![A static search log: database, date, search string and results for three searches, with one AI search tool entry noting that every result was opened and checked.](/lesson-images/ai-study/search-log.svg)

> **Changes often (last checked December 2026).** Scholarly search engines and AI research tools change features and coverage often. For the current details, see [OpenAlex, Semantic Scholar and your library’s guides](https://openalex.org).

#### 5. Amara's first search

Amara asks AI for synonyms for her essay question, builds a PubMed search, and finds 140 results. She screens titles, reads 12 abstracts and chooses 6 papers. She keeps a simple log of what she searched.

#### Your turn

1. Write your research question.
2. Ask AI for synonyms and a search string (no papers).
3. Run the search in two databases and log it.
4. Snowball from one key paper.

> **Free route:** Google Scholar, OpenAlex, Semantic Scholar, PubMed and DOAJ are free to search.

#### Official pages to bookmark

- [Google Scholar](https://scholar.google.com)
- [OpenAlex](https://openalex.org)
- [Semantic Scholar](https://www.semanticscholar.org)
- [PubMed](https://pubmed.ncbi.nlm.nih.gov)
- [Directory of Open Access Journals (DOAJ)](https://doaj.org)`,
          lecture_notes: `#### Key points
- Search library databases, free scholarly engines and AI research tools; snowball from key papers.
- Build searches from concepts, synonyms and operators; record every search.
- AI search tools help find papers but may miss some; always open and check each.
- Systematic reviews need documented database searches.

#### Words to know
- **Boolean operators:** AND, OR, NOT to combine search terms.
- **Snowballing:** following references and citations from key papers.
- **Screening:** deciding which results are relevant.
- **Systematic review:** a review with a documented, reproducible search.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_03_02',
          section_id: 'sec_asr_03',
          title: '3.2 Verifying sources and citations',
          type: 'article',
          summary: 'Fabricated references, checking claims, retractions, predatory journals and source types.',
          implementation_tip: 'Never cite what you haven’t found and read.',
          content: `### Verifying sources and citations

General AI chat assistants can produce references that look perfect but **don't exist**, or real references that don't say what's claimed. Citing them is a serious integrity problem. Checking takes minutes.

#### 1. Check the reference exists

- Search the exact title in a scholarly search engine or your library.
- Look up the DOI (digital object identifier) at doi.org or in Crossref.
- Confirm authors, year, journal and pages match.

#### 2. Check it says what's claimed

Open the paper. Find the specific passage, data or conclusion you plan to cite. Summaries (AI or human) often overstate or misstate findings.

![Five steps to verify a citation: find the paper, confirm the details, read the relevant part, check for retractions, and check the journal.](/lesson-images/ai-study/verify-flow.svg)

#### 3. Check it hasn't been retracted

Retracted papers have been withdrawn for serious errors or misconduct. Publisher pages usually show a retraction notice; databases such as the Retraction Watch database (now available through Crossref) list them. Reference managers can flag some retracted papers.

#### 4. Check the journal

Predatory journals publish for a fee with little or no real peer review. Signs: aggressive emails, promises of very fast publication, unclear editorial boards, misleading metrics. Resources such as Think. Check. Submit. help you evaluate a journal; DOAJ lists vetted open access journals.

#### 5. Reliability of different source types

Peer-reviewed research, systematic reviews and official statistics are generally stronger than preprints, blogs or news. Preprints can be valuable but haven't been peer reviewed: say so when you cite them.

![A static reference check: an AI-suggested reference with plausible authors and journal, flagged because no such title or DOI exists, alongside a real reference that was confirmed.](/lesson-images/ai-study/fake-reference.svg)

> **Changes often (last checked December 2026).** Retraction databases, journal lists and search tools are updated continuously. For the current details, see [Crossref, Retraction Watch and Think. Check. Submit.](https://search.crossref.org).

#### 6. Amara's near miss

An AI chat suggests a perfect-sounding study for Amara's essay. She searches the title in PubMed and Google Scholar: nothing. The DOI doesn't resolve. She deletes it and finds a real study through her library instead.

#### Your turn

1. Take five references from any AI-assisted work (or ask AI for five on your topic).
2. Check each exists and the details match.
3. Read the relevant part of each real paper.
4. Check for retractions and the journal's credibility.

> **Free route:** Crossref search, doi.org, Retraction Watch and Think. Check. Submit. are free.

#### Official pages to bookmark

- [Crossref search](https://search.crossref.org)
- [Retraction Watch](https://retractionwatch.com)
- [Think. Check. Submit.](https://thinkchecksubmit.org)
- [Directory of Open Access Journals (DOAJ)](https://doaj.org)`,
          lecture_notes: `#### Key points
- AI chat can fabricate references; check every one exists (title, DOI, details).
- Read the relevant part to confirm the claim.
- Check for retractions and predatory journals.
- Weigh source types; label preprints.

#### Words to know
- **DOI:** a permanent identifier for a published item.
- **Fabricated reference:** a citation to a source that doesn't exist.
- **Retraction:** withdrawal of a published paper.
- **Predatory journal:** a journal charging fees without genuine peer review.
- **Preprint:** a paper shared before peer review.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_03_03',
          section_id: 'sec_asr_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of finding and verifying sources.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_11',
              lesson_id: 'les_asr_03_03',
              question: 'What should you do with papers suggested by an AI search tool?',
              options: [
                'Cite them directly from the list of suggestions, in the order shown',
                'Use only the first three suggestions it gives',
                'Trust them if the summaries sound convincing',
                'Open each one and confirm it exists and is relevant',
              ],
              position: 1,
            },
            {
              id: 'q_asr_12',
              lesson_id: 'les_asr_03_03',
              question: 'What should a search log record?',
              options: [
                'Only the titles of the papers you liked best and why you liked them',
                'The colour scheme of each database site',
                'Database, date, search terms and number of results',
                'Your opinions about each author you found',
              ],
              position: 2,
            },
            {
              id: 'q_asr_13',
              lesson_id: 'les_asr_03_03',
              question: 'A reference’s DOI doesn’t resolve and the title isn’t found anywhere. What is likely?',
              options: [
                'The reference may be fabricated, so don’t cite it',
                'The journal is private and still worth citing',
                'The paper is so famous it needs no DOI at all',
                'The paper is too new for any database to list',
              ],
              position: 3,
            },
            {
              id: 'q_asr_14',
              lesson_id: 'les_asr_03_03',
              question: 'Why check whether a paper has been retracted?',
              options: [
                'Retraction means the paper was improved',
                'Retracted papers are free to download',
                'Retracted papers were withdrawn for serious problems',
                'Retracted papers are the most cited ones, so they make your work stronger',
              ],
              position: 4,
            },
            {
              id: 'q_asr_15',
              lesson_id: 'les_asr_03_03',
              question: 'Which is a warning sign of a predatory journal?',
              options: [
                'A clear editorial board made up of real, named experts',
                'Promises of very fast publication for a fee',
                'A transparent peer review process',
                'Listing in the DOAJ after vetting',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_04',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 4: Reading and synthesis',
      position: 5,
      lessons: [
        {
          id: 'les_asr_04_01',
          section_id: 'sec_asr_04',
          title: '4.1 Reading papers with AI',
          type: 'article',
          summary: 'Paper structure, AI explanation and extraction with quotes, checking and appraisal.',
          implementation_tip: 'Check every number against the paper.',
          content: `### Reading papers with AI

Academic papers are dense. AI can help you understand them faster, but summaries can be wrong in exactly the details that matter: sample sizes, effect sizes, limitations. Use AI to **support** your reading, not replace it.

#### 1. How papers are structured

Most research papers follow a pattern: abstract, introduction, methods, results, discussion, conclusion. Knowing it helps you read selectively: abstract and conclusion first, then methods and results for papers that matter.

#### 2. Useful AI help

- **Explain** unfamiliar terms, methods or statistics.
- **Summarise** a section you've read, so you can compare with your own understanding.
- **Extract** structured details: question, design, sample, measures, main findings, limitations.
- **Generate questions** to ask about the paper's quality.

\`\`\`text
From the attached paper, extract into a table: research question, study
design, country, sample size, main outcome, main finding, and limitations
stated by the authors. Quote the sentence and give the page or section
for each item. Write "not stated" if you can't find it.
\`\`\`

![Layers of reading a paper: abstract and conclusion first, then figures and tables, then methods, then results, and finally the discussion and limitations.](/lesson-images/ai-study/reading-layers.svg)

#### 3. Check against the paper

Ask AI to **quote and locate** each detail, then check those quotes in the paper. Be especially careful with numbers, direction of effects ("increased" vs "decreased"), and whether a finding was statistically meaningful.

#### 4. Critical appraisal

Good questions: Was the design suitable? Was the sample big and representative enough? Were there controls? Could something else explain the result? Who funded it? Many fields have appraisal checklists; AI can walk you through one, but you make the judgements.

![A static extraction table for one paper: design, country, sample size, main finding and limitations, with one figure flagged because the AI summary said 2,000 but the paper says 200.](/lesson-images/ai-study/extraction-table.svg)

> **Changes often (last checked December 2026).** AI tools for reading and summarising papers change quickly. For the current details, see [your AI tool’s documentation and your library’s guides](https://platform.claude.com/docs/en/).

#### 5. Tomás's extraction table

Tomás uses AI to extract details from 30 papers into a table, with quotes and locations. Checking each, he finds four errors, including one where the AI reversed a finding. He corrects them and now always checks the numbers.

#### Your turn

1. Choose one paper on your topic.
2. Read the abstract and conclusion yourself.
3. Ask AI to extract details with quotes and locations.
4. Check every item against the paper, and note any errors.

> **Free route:** many papers are open access; a free AI assistant can read text you paste or upload where allowed.

#### Official pages to bookmark

- [PubMed](https://pubmed.ncbi.nlm.nih.gov)
- [Semantic Scholar](https://www.semanticscholar.org)
- [Claude documentation (working with long documents)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Know the structure of a paper and read selectively.
- AI can explain, summarise, extract and suggest appraisal questions.
- Ask for quotes and locations; check numbers, directions and significance.
- You make the judgements about quality.

#### Words to know
- **Abstract:** a short summary at the start of a paper.
- **Methods:** how the study was done.
- **Critical appraisal:** judging a study's quality and relevance.
- **Effect size:** how big a difference or relationship is.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_04_02',
          section_id: 'sec_asr_04',
          title: '4.2 Synthesis and literature reviews',
          type: 'article',
          summary: 'Evidence tables, themes, writing the argument, reference managers and systematic reviews.',
          implementation_tip: 'Structure by theme, not by paper.',
          content: `### Synthesis and literature reviews

A literature review isn't a list of summaries; it's an argument about what the evidence shows, where it agrees, where it conflicts, and what's missing. AI can help you organise; the synthesis is yours.

#### 1. Organise your evidence

Build an **evidence table**: one row per source with your extracted details. A spreadsheet or your reference manager's notes work well. AI can help fill it (with checking, as in the previous lesson).

#### 2. Find themes

Ask AI to suggest possible themes or groupings **from your table**, then decide which fit your question. Look for agreements, contradictions, differences by method, population or setting, and gaps.

![A synthesis cycle: build an evidence table, find themes, compare and contrast, identify gaps, and write your argument, returning to the table as needed.](/lesson-images/ai-study/synthesis-cycle.svg)

#### 3. Write the argument yourself

Structure the review around themes, not papers. Each paragraph makes a point and supports it with several sources. Where rules allow, ask AI for feedback on your structure and clarity (Module 2), not for the text.

#### 4. Reference managers

Zotero and similar tools store sources and PDFs, add citations in your word processor, and format your reference list in the required style. Check formatting: automatic metadata isn't always right.

#### 5. Systematic and scoping reviews

These follow formal protocols and reporting guidelines with documented searches and screening. AI tools can support screening and extraction, but methods must be transparent, checked by people and reported.

![A static matrix grouping studies by setting and outcome: home care in high-income settings with strong evidence, home care in low- and middle-income settings with few studies, clinic follow-up with mixed results, and a gap in rural settings.](/lesson-images/ai-study/theme-matrix.svg)

> **Changes often (last checked December 2026).** Reference managers and review-support tools update often. For the current details, see [Zotero’s documentation and your library’s review guides](https://www.zotero.org).

#### 6. Amara's essay structure

Amara's six papers fit three themes: readmission rates, patient satisfaction and costs. She writes one section per theme, comparing studies, and ends with a gap: no studies from rural Kenya.

#### Your turn

1. Build an evidence table for 5 to 10 sources.
2. Ask AI to suggest themes from your table, then choose your own.
3. Outline a review by theme.
4. Add your sources to a reference manager.

> **Free route:** Zotero and a spreadsheet are free.

#### Official pages to bookmark

- [Zotero (free reference manager)](https://www.zotero.org)
- [Purdue OWL: research and citation](https://owl.purdue.edu/owl/purdue_owl.html)
- [OpenAlex](https://openalex.org)`,
          lecture_notes: `#### Key points
- A literature review is an argument, not a list of summaries.
- Evidence table first; AI suggests themes, you decide.
- Structure by theme; write it yourself.
- Reference managers format citations; check them.
- Systematic reviews need transparent, checked methods.

#### Words to know
- **Synthesis:** combining evidence into an overall picture.
- **Evidence table:** a structured summary of sources.
- **Research gap:** an area without enough evidence.
- **Scoping review:** a review mapping what research exists.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_04_03',
          section_id: 'sec_asr_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of reading and synthesis.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_16',
              lesson_id: 'les_asr_04_03',
              question: 'An AI summary gives a sample size. What should you do before using it?',
              options: [
                'Check the number in the paper’s methods section',
                'Round it so it sounds more convincing',
                'Use whichever number appears most often in other online sources',
                'Use it, since summaries copy numbers exactly',
              ],
              position: 1,
            },
            {
              id: 'q_asr_17',
              lesson_id: 'les_asr_04_03',
              question: 'Why ask AI to quote and locate each extracted detail?',
              options: [
                'So the summary looks longer and more detailed',
                'So you can quickly check it against the paper',
                'Because quotes are always correct',
                'So you don’t need to open the paper',
              ],
              position: 2,
            },
            {
              id: 'q_asr_18',
              lesson_id: 'les_asr_04_03',
              question: 'What is a literature review?',
              options: [
                'A list of paper summaries in date order, one paragraph each',
                'A list of the most cited authors',
                'An argument about what the evidence shows and lacks',
                'A copy of each paper’s abstract',
              ],
              position: 3,
            },
            {
              id: 'q_asr_19',
              lesson_id: 'les_asr_04_03',
              question: 'Who should decide the themes of your review?',
              options: [
                'The AI tool, because it read the papers faster',
                'The reference manager’s default folders',
                'The most cited paper you found',
                'You, after considering AI suggestions and the evidence',
              ],
              position: 4,
            },
            {
              id: 'q_asr_20',
              lesson_id: 'les_asr_04_03',
              question: 'What should you check when a reference manager formats citations?',
              options: [
                'Only the colour of the citation text',
                'Nothing, since formatting is always perfect',
                'That the details and style are correct',
                'That every citation is the same length',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_05',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 5: Data and ethics',
      position: 6,
      lessons: [
        {
          id: 'les_asr_05_01',
          section_id: 'sec_asr_05',
          title: '5.1 Help with data analysis',
          type: 'article',
          summary: 'Explaining methods, code you run and check, calculations, honest interpretation and qualitative data.',
          implementation_tip: 'Check row counts and a few values by hand.',
          content: `### Help with data analysis

AI can explain statistics, suggest analysis approaches, and write code in languages like Python or R. You stay responsible for choosing the right method, running it, checking it and interpreting it.

#### 1. Explaining methods

Ask AI to explain a statistical test, when it's appropriate, its assumptions, and how to interpret results. Then check against your methods textbook or course materials.

#### 2. Code you run and check

AI can write analysis code. Good practice:

- Run the code yourself on your data (or approved tools only for sensitive data).
- Read each step; ask AI to explain anything unclear.
- Check outputs against simple manual checks (counts, means, a few rows).
- Save code and data versions so the analysis can be reproduced.

\`\`\`text
I have a CSV with columns: site, bat_species, seeds_dispersed. In Python
with pandas, write code to compute the mean seeds dispersed per species
per site, and a bar chart. Explain each line. Don't invent column names.
\`\`\`

![A data analysis flow with AI support: plan the analysis, get code or guidance, run it yourself, check results, and document for reproducibility.](/lesson-images/ai-study/analysis-flow.svg)

#### 3. Don't let AI do the numbers in chat

Chat assistants can make arithmetic or statistical errors when "calculating" in text. Use code, a spreadsheet or statistical software for calculations.

#### 4. Interpreting results honestly

Avoid p-hacking (trying many analyses until something is "significant"), over-claiming causation from correlation, and ignoring effect sizes. Report what you planned and what you did.

#### 5. Qualitative data

AI can help suggest initial codes or themes for interview data, but qualitative analysis depends on careful reading and researcher judgement. Check suggestions against the transcripts and report how AI was used. Mind the privacy rules in the next lesson.

![A static analysis check: AI-written code ran, row count matched the original file, means checked by hand for one species, a missing-value problem flagged, and code saved with a version note.](/lesson-images/ai-study/code-check.svg)

> **Changes often (last checked December 2026).** AI coding assistants and data tools change rapidly. For the current details, see [your software’s documentation and the Claude documentation](https://platform.claude.com/docs/en/).

#### 6. Tomás's missing data

AI-written code gives a clean result, but Tomás notices the row count dropped. Missing values were silently removed. He handles them properly, reports the decision in his methods, and saves the corrected code.

#### Your turn

1. Ask AI to explain a test you plan to use.
2. Ask for code for a simple analysis and explanations of each line.
3. Run it and check counts and one value by hand.
4. Save the code and write a short note on what you did.

> **Free route:** Python, R and spreadsheet tools have free options; a free AI assistant can explain and draft code.

#### Official pages to bookmark

- [Claude documentation (coding guidance)](https://platform.claude.com/docs/en/)
- [OpenAlex (for methods papers)](https://openalex.org)
- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)`,
          lecture_notes: `#### Key points
- AI explains methods and writes code; you run, check and interpret.
- Check row counts, a few values and missing data; save code and data versions.
- Do calculations in code or software, not chat.
- Avoid p-hacking and over-claiming; report honestly.
- AI can support qualitative coding; researcher judgement decides.

#### Words to know
- **Reproducible:** another person can repeat your analysis and get the same result.
- **P-hacking:** trying many analyses until one looks significant.
- **Missing values:** data points that are empty.
- **Qualitative coding:** labelling text data by themes.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_05_02',
          section_id: 'sec_asr_05',
          title: '5.2 Research data, privacy and ethics',
          type: 'article',
          summary: 'Approvals, approved tools, de-identification, sensitive data and confidentiality.',
          implementation_tip: 'Ask before pasting participant data.',
          content: `### Research data, privacy and ethics

Research with people depends on trust. Participants agreed to specific uses of their data. Pasting identifiable data into an AI tool may break that agreement, your ethics approval and data protection law.

#### 1. Know your approvals

Your **ethics approval**, **consent forms** and **data management plan** say how data may be stored, processed and shared. If AI tools weren't mentioned, check with your supervisor or ethics committee before using them on participant data.

#### 2. Approved tools only

Many institutions provide AI tools with data protection agreements. Public or personal AI accounts may store or use what you paste. For identifiable or sensitive data, use only approved tools.

![A decision flow for using AI on research data: is the data identifiable, does consent and ethics approval cover the use, is the tool approved, can data be de-identified first, and then proceed or stop.](/lesson-images/ai-study/data-decision.svg)

#### 3. De-identify where possible

Remove names, contact details, locations and unique details before analysis with AI. Be aware that combinations of details (age, job, village) can still identify people.

#### 4. Sensitive data

Health, ethnicity, religion, sexuality, political views and similar categories need extra protection under many laws. Interview data about personal experiences can be sensitive even without names.

#### 5. Other people's work

Don't paste unpublished manuscripts you're reviewing, confidential grant applications or copyrighted materials into AI tools where that breaks confidentiality or terms. Many publishers and funders explicitly forbid using AI for peer review of confidential submissions.

![A static chat where a researcher asks whether to paste interview transcripts with names, and the assistant advises checking ethics approval, using an approved tool and removing identifying details first.](/lesson-images/ai-study/deidentify-chat.svg)

> **Changes often (last checked December 2026).** Data protection laws, institutional rules and AI tools’ data terms change. For the current details, see [your ethics committee, data protection office and the GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

#### 6. Tomás's interviews

Tomás interviewed farmers about bats and crops. His consent form didn't mention AI. His supervisor suggests de-identifying the transcripts and using the university's approved AI tool, and the ethics committee approves an amendment.

#### Your turn

1. Find your ethics approval, consent form and data management plan (or your institution's guidance).
2. Find out which AI tools are approved for research data.
3. Practise de-identifying a short made-up transcript.
4. Write a one-paragraph data plan for AI use.

> **Free route:** institutional guidance and data protection texts are free to read.

#### Official pages to bookmark

- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [COPE (Committee on Publication Ethics)](https://publicationethics.org)
- [UNESCO: artificial intelligence in education](https://www.unesco.org/en/digital-education/artificial-intelligence)`,
          lecture_notes: `#### Key points
- Ethics approval, consent and data plans govern participant data.
- Use only approved tools for identifiable or sensitive data.
- De-identify where possible; watch combinations of details.
- Respect confidentiality of manuscripts, grant applications and others' work.

#### Words to know
- **Ethics approval:** permission from a committee to do research with people.
- **De-identify:** remove details that identify people.
- **Data management plan:** how data will be stored, used and shared.
- **Sensitive data:** categories needing extra legal protection.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_05_03',
          section_id: 'sec_asr_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of data and research ethics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_21',
              lesson_id: 'les_asr_05_03',
              question: 'Where should calculations for your analysis be done?',
              options: [
                'In your head, to save some time',
                'In the AI chat, written out in text',
                'In the discussion section of the paper',
                'In code, a spreadsheet or statistics software',
              ],
              position: 1,
            },
            {
              id: 'q_asr_22',
              lesson_id: 'les_asr_05_03',
              question: 'AI-written code gives a result, but the row count dropped. What is likely?',
              options: [
                'The code is correct and more efficient',
                'Data was removed silently, such as missing values',
                'The AI improved the data quality',
                'The original file was always smaller',
              ],
              position: 2,
            },
            {
              id: 'q_asr_23',
              lesson_id: 'les_asr_05_03',
              question: 'What is p-hacking?',
              options: [
                'Publishing your code openly online',
                'Writing your code in the Python language',
                'Trying many analyses until one looks significant',
                'Checking your p-values against a textbook',
              ],
              position: 3,
            },
            {
              id: 'q_asr_24',
              lesson_id: 'les_asr_05_03',
              question: 'Your consent forms don’t mention AI. What should you do before using AI on transcripts?',
              options: [
                'Check with your supervisor or ethics committee',
                'Paste them and delete the chat afterwards',
                'Use a personal account so the university can’t see',
                'Go ahead, since the interviews are finished',
              ],
              position: 4,
            },
            {
              id: 'q_asr_25',
              lesson_id: 'les_asr_05_03',
              question: 'You are reviewing a confidential manuscript for a journal. Can you paste it into a public AI tool?',
              options: [
                'Yes, if you only ask for a short summary',
                'Yes, because peer review is voluntary work',
                'Yes, if you remove the title page first',
                'No, that may break confidentiality and journal rules',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_06',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 6: Publishing and habits',
      position: 7,
      lessons: [
        {
          id: 'les_asr_06_01',
          section_id: 'sec_asr_06',
          title: '6.1 Disclosure and publishing',
          type: 'article',
          summary: 'Authorship, disclosure, images and data, peer review and theses.',
          implementation_tip: 'People are accountable for everything.',
          content: `### Disclosure and publishing

When your work goes beyond the classroom (a thesis, conference paper, journal article or report), publishers' and funders' rules on AI apply too.

#### 1. Authorship

Major publishing bodies, including COPE, state that AI tools **can't be authors**: they can't take responsibility for the work, approve it or answer for it. People are accountable for everything in the paper, including AI-assisted parts.

#### 2. Disclosure

Most publishers ask authors to disclose AI use, often in the methods or acknowledgements: which tool, for what purpose. Some exempt basic grammar or spelling help. Check each journal's policy.

![Five publishing checks for AI use: read the journal policy, disclose how AI was used, no AI authors, check every reference, and no AI-generated images or data presented as real.](/lesson-images/ai-study/publish-checks.svg)

#### 3. Images and data

AI-generated or AI-altered images, figures or data presented as real results are research misconduct. If you use AI to create an illustrative diagram, label it and follow the publisher's rules (many restrict or ban AI-generated images).

#### 4. Peer review

Many publishers and funders forbid uploading manuscripts under review to AI tools, because they're confidential. Check before using AI as a reviewer.

#### 5. Theses and dissertations

Your institution's rules apply. Disclose AI use as required, keep your log, and be ready to discuss your process in an oral examination.

![A static disclosure statement for a journal article: tool name, purposes such as language editing and code assistance, what authors checked, and that authors take full responsibility.](/lesson-images/ai-study/disclosure-statement.svg)

> **Changes often (last checked December 2026).** Publisher and funder AI policies are being revised often. For the current details, see [COPE’s guidance and each journal’s author instructions](https://publicationethics.org).

#### 6. Tomás submits

Tomás's target journal requires an AI statement. He writes that he used an AI assistant for language editing and drafting analysis code, which he checked, and that no AI-generated text or images appear in the results. His log makes this easy.

#### Your turn

1. Find the AI policy of a journal in your field.
2. Draft an AI use statement for a piece of your work.
3. Check your figures: any AI-made images labelled or removed?
4. Check your institution's thesis rules on AI.

> **Free route:** publisher policies and COPE guidance are free to read.

#### Official pages to bookmark

- [COPE (Committee on Publication Ethics)](https://publicationethics.org)
- [Think. Check. Submit.](https://thinkchecksubmit.org)
- [Retraction Watch](https://retractionwatch.com)`,
          lecture_notes: `#### Key points
- AI can't be an author; people are accountable.
- Disclose AI use as each publisher or institution requires.
- AI-generated or altered images or data presented as real are misconduct.
- Don't upload confidential manuscripts for review to AI tools where forbidden.

#### Words to know
- **Authorship:** credit and responsibility for a publication.
- **Acknowledgements:** a section thanking contributors.
- **Research misconduct:** fabrication, falsification or plagiarism in research.
- **Oral examination:** a spoken defence of a thesis.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_06_02',
          section_id: 'sec_asr_06',
          title: '6.2 Building your study and research workflow',
          type: 'article',
          summary: 'Lasting habits, a toolkit, saved prompts and continued learning.',
          implementation_tip: 'Rules first, think first, verify everything.',
          content: `### Building your study and research workflow

AI tools will keep changing. A good workflow, built on lasting habits, will serve you through your studies and career.

#### 1. Lasting habits

- **Rules first:** check policies for each course, project and journal.
- **Think first:** read, attempt and draft before asking AI.
- **Verify everything:** sources, numbers, quotes, code outputs.
- **Protect data:** approved tools, de-identified data.
- **Record:** AI use log, search log, analysis log.

#### 2. Your toolkit

A typical toolkit: an AI assistant (approved by your institution), scholarly search engines, a reference manager, a document editor with version history, and analysis software. Choose free tools where possible.

![A bar chart of a made-up researcher’s hours per week on literature tasks before and after building a careful AI workflow: hours spent finding and organising papers fall from 10 to 6, leaving more time for reading and thinking.](/lesson-images/ai-study/time-bars.svg)

#### 3. Saved prompts

Keep a small library of prompts that work for you: tutoring, quizzing, feedback without rewriting, extraction with quotes, code with explanations. Note what each is for and when you last checked it.

#### 4. Keep learning

Follow your institution's guidance updates, your library's training, and your field's discussions on AI. Share good practice with classmates and colleagues.

![A static weekly study and research workflow: Monday planning, Tuesday reading and extraction, Wednesday writing, Thursday analysis, Friday review of logs and references.](/lesson-images/ai-study/workflow-week.svg)

> **Changes often (last checked December 2026).** Study and research tools appear, change and disappear often. For the current details, see [your library’s guides and UNESCO’s guidance on AI in education](https://www.unesco.org/en/digital-education/artificial-intelligence).

#### 5. Amara and Tomás a term later

Amara's grades improve and she's confident explaining topics without notes. Tomás's literature review is better organised and his analysis is reproducible. Both can show exactly how they used AI.

#### Your turn

1. Write your five habits.
2. List your toolkit (free options first).
3. Save three prompts that work for you.
4. Plan a weekly routine for study or research.

> **Free route:** every tool in this lesson has a free option.

#### Official pages to bookmark

- [Zotero (free reference manager)](https://www.zotero.org)
- [Google Scholar](https://scholar.google.com)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Habits: rules first, think first, verify everything, protect data, record.
- Toolkit: approved AI assistant, search engines, reference manager, version history, analysis software.
- Keep a small, reviewed prompt library.
- Keep learning as tools and rules change.

#### Words to know
- **Workflow:** the regular steps you follow to get work done.
- **Prompt library:** saved prompts that work well.
- **Toolkit:** the set of tools you rely on.
- **Search log:** a record of searches for reproducibility.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_06_03',
          section_id: 'sec_asr_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of publishing and workflow habits.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_asr_26',
              lesson_id: 'les_asr_06_03',
              question: 'Can an AI tool be listed as an author?',
              options: [
                'No; authors must be people who take responsibility',
                'Yes, in science journals only',
                'Yes, with the AI company’s permission',
                'Yes, if it wrote most of the article',
              ],
              position: 1,
            },
            {
              id: 'q_asr_27',
              lesson_id: 'les_asr_06_03',
              question: 'What does a typical AI disclosure include?',
              options: [
                'The full text of every prompt used',
                'Only the price of the AI subscription',
                'A promise that AI was not used at all',
                'The tool, what it was used for and that authors checked it',
              ],
              position: 2,
            },
            {
              id: 'q_asr_28',
              lesson_id: 'les_asr_06_03',
              question: 'An AI-generated image is presented as a real experimental result. What is this?',
              options: [
                'Acceptable if the image is very clear',
                'Allowed if it saves time in the lab',
                'Research misconduct',
                'Normal practice in most journals',
              ],
              position: 3,
            },
            {
              id: 'q_asr_29',
              lesson_id: 'les_asr_06_03',
              question: 'Which habit comes first in a careful AI workflow?',
              options: [
                'Choosing the newest AI tool available',
                'Checking the rules that apply to the work',
                'Asking AI before reading anything',
                'Skipping logs to save some time',
              ],
              position: 4,
            },
            {
              id: 'q_asr_30',
              lesson_id: 'les_asr_06_03',
              question: 'What should time saved by AI be used for?',
              options: [
                'Submitting more AI-written work',
                'Skipping the reading altogether',
                'Avoiding your supervisor’s feedback',
                'More reading, thinking and checking',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_asr_07',
      course_id: 'crs_ai_students_researchers_45',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_asr_07_01',
          section_id: 'sec_asr_07',
          title: '7.1 Capstone: your AI study and research plan',
          type: 'article',
          summary: 'Write a personal plan covering rules, study, sources, reading, data, ethics and disclosure.',
          implementation_tip: 'Integrity, accuracy and reproducibility.',
          content: `### Capstone: your AI study and research plan

Bring the course together in a personal plan you'll actually use for your next assignment, thesis chapter or paper.

![The capstone plan: rules and log, study method, search and verification, reading and synthesis, data and ethics, and disclosure and habits.](/lesson-images/ai-study/capstone-plan.svg)

#### 1. Requirements

1. **Rules:** the policies that apply to your work and an AI use log (Module 1).
2. **Study:** a tutoring prompt, 10 practice questions and a spaced revision plan (Module 2).
3. **Writing:** a feedback-only prompt and one revised paragraph you wrote (Module 2).
4. **Search:** a research question, search string and a search log from two databases (Module 3).
5. **Verification:** five references checked for existence, accuracy, retractions and journal quality (Module 3).
6. **Reading:** an extraction table for three papers, checked against the papers (Module 4).
7. **Synthesis:** a theme-based outline for a short review (Module 4).
8. **Data:** an analysis or code check, or a de-identification exercise (Module 5).
9. **Ethics:** a short data plan for AI use (Module 5).
10. **Disclosure and habits:** a draft AI statement and your five habits (Module 6).

> **Free route:** a free AI assistant, free scholarly search engines and Zotero cover every requirement.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Integrity** | Rules followed; AI use recorded and disclosed |
| **Learning** | AI used to quiz and coach, not to replace thinking |
| **Sources** | Every reference found, read and verified |
| **Accuracy** | Summaries and numbers checked against papers |
| **Data care** | Approved tools; data protected |
| **Reproducibility** | Searches, analysis and decisions documented |

#### 3. Share it (optional)

Share your five habits and a feedback-only prompt (no personal data) in the lesson's **Q&A** tab, and comment on another learner's plan.

#### Your turn

Write your plan. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: rules, study, writing, search, verification, reading, synthesis, data, ethics, disclosure and habits.
- Strong plans show integrity, real learning, verified sources, accuracy, data care and reproducibility.

#### Your checklist
- Rules and log set up.
- Study and writing prompts tested.
- Search, verification, reading and synthesis done.
- Data plan and disclosure drafted.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_asr_07_02',
          section_id: 'sec_asr_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, learning and writing, finding sources, reading and synthesis, data and ethics, and publishing and habits.](/lesson-images/ai-study/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** AI as tutor, not shortcut; AI can be wrong; check key facts. Rules vary; institution, course, brief and teacher decide; misconduct; detectors unreliable; keep evidence and an AI log.

**Module 2: Learning and writing.** Retrieval practice, spacing, explain it back, worked examples; verify maths. AI as writing coach where allowed; no ghostwriting; references are yours; keep drafts and version history.

**Module 3: Finding sources.** Databases, scholarly engines and AI search tools; search strings and logs; snowballing. Verify every reference: exists, says what's claimed, not retracted, credible journal; label preprints.

**Module 4: Reading and synthesis.** Read selectively; AI explains and extracts with quotes and locations; check numbers; you appraise. Evidence tables, themes, argument in your words; reference managers; transparent systematic methods.

**Module 5: Data and ethics.** AI explains and drafts code; you run, check and save; calculations in software; avoid p-hacking. Ethics approval, consent, approved tools, de-identification, confidentiality.

**Module 6: Publishing and habits.** No AI authors; disclose; no fabricated images or data; peer review confidentiality. Habits: rules first, think first, verify, protect data, record.

#### 2. Ten questions to test yourself

1. What's the difference between AI as a tutor and as a shortcut?
2. Who decides what AI use is allowed in an assignment?
3. Name three study techniques AI can support.
4. What writing help is coaching rather than ghostwriting?
5. How do you build and record a literature search?
6. Name four checks for an AI-suggested reference.
7. Why ask AI to quote and locate extracted details?
8. What makes a literature review more than a list of summaries?
9. What should you check before using AI on interview transcripts?
10. What should an AI disclosure statement include?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: rules first, do your own thinking, verify, protect data, record and disclose.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** your institution's and library's guidance, COPE, and your field's journals.
- **Next steps at ReactJav:** [Data Analysis with AI](/courses/data-analysis-with-ai), [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals) and [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, learning and writing, sources, reading and synthesis, data and ethics, publishing and habits.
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
