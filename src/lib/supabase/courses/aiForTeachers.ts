import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Teachers and Schools. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_FOR_TEACHERS_COURSE: Course = {
  id: 'crs_ai_for_teachers_27',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Teachers and Schools',
  slug: 'ai-for-teachers-and-schools',
  description: 'Use AI to plan lessons, create and adapt resources, design assessments and give better feedback, while protecting students’ data and wellbeing. Learn how to teach AI literacy, handle academic integrity fairly, support inclusion, and write a practical AI policy for your school. For teachers, teaching assistants, tutors and school leaders in any country and any subject. No technical background needed; every activity has a free route. Ends with a capstone AI toolkit for your classroom or school and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Save planning time, give better feedback and lead safe, fair AI use in your classroom or school.',
  duration_weeks: 4,
  weekly_hours: '2–3 hrs/week',
  skills: [
    'Lesson Planning with AI',
    'Differentiated Resources',
    'Assessment & Feedback',
    'Student Data Protection',
    'AI Literacy Teaching',
    'Academic Integrity',
    'School AI Policy',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/ai-for-teachers-and-schools.svg',
  is_published: true,
  created_at: '2026-12-20T10:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_for_teachers_27',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_ats_00',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_ats_00_00',
          section_id: 'sec_ats_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Check which AI tools your school allows before you start.',
          content: `### Welcome to AI for Teachers and Schools

Teachers everywhere are being asked the same questions: Should I use AI? Should my students? How do I stop cheating? What about their data? Meanwhile, the planning, marking and paperwork keep piling up.

This course gives you clear, practical answers. You'll learn to use AI as a capable assistant for the work that eats your evenings, to keep the professional judgment that only you can bring, and to help your students and your school use AI safely, fairly and honestly.

It's written for teachers, teaching assistants, tutors and school leaders **in any country, any subject and any age group**, from primary school to the end of secondary school, with notes for colleges and adult education. Examples come from classrooms around the world, and laws are explained as patterns you can match to your own country.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

#### 1. What you'll be able to do by the end

- Explain what AI can and can't do for teaching, in plain words.
- Choose AI tools responsibly and protect students' personal data.
- Plan lessons and create, adapt and differentiate resources faster, without lowering quality.
- Design assessments and give clearer feedback with AI support, keeping grading decisions with teachers.
- Teach students AI literacy at an age-appropriate level.
- Handle academic integrity fairly, without relying on unreliable AI detectors.
- Use AI to support inclusion, and protect students' safety and wellbeing.
- Write or improve a school AI policy and help colleagues and families understand it.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No technical background needed |
| **Length** | About 10 hours: 4 weeks at about 2 to 3 hours a week |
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

**A running example.** You'll follow *Lucía*, who teaches history and English to 12- to 16-year-olds at a made-up international school in Valencia, Spain, with students from more than thirty countries. She's just joined her school's AI working group. She wants to win back some evenings, help students who are learning English, and stop arguing about whether essays were "written by AI". Her colleagues include *Mr Banda*, a primary teacher at the school's junior campus, and *Ms Iyer*, the deputy head responsible for safeguarding and data protection.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. AI in education** | What AI can and can't do; choosing tools and protecting student data | About 1 hour 15 minutes |
| **2. Planning and resources** | Lesson planning; creating and differentiating resources | About 1 hour 30 minutes |
| **3. Assessment and feedback** | Designing assessments; feedback and marking with AI | About 1 hour 30 minutes |
| **4. Students and AI** | Teaching AI literacy; academic integrity | About 1 hour 30 minutes |
| **5. Inclusion and wellbeing** | Inclusion and accessibility; safeguarding and wellbeing | About 1 hour 15 minutes |
| **6. School-wide AI** | Writing a school AI policy; training staff and working with families | About 1 hour 15 minutes |
| **7. Capstone and final test** | An AI toolkit for your classroom or school, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours |
| **Week 3** | Modules 5 and 6 | 2 to 3 hours |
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

- **A computer** with internet access. A phone works for reading, but planning and creating resources is easier on a bigger screen.
- **A free AI assistant account**, or the AI tool your school has approved. Many general AI assistants have free plans; check age limits and your school's rules first (Module 1 explains how).
- **A class, subject or topic to work with.** If you're not teaching right now, use a topic you know well or Lucía's Year 9 history class.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rule for this whole course:** never paste students' names, photos, grades, reports or other personal information into an AI tool your school hasn't approved for that purpose. Every activity can be done with anonymised or invented examples.

#### 6. Related ReactJav courses

- [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering): deeper prompting skills.
- [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use) (free): the ethical foundations behind this course.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): for school leaders who manage AI risk across an organisation.
- [AI Video and Content Creation](/courses/ai-video-and-content-creation): make short teaching videos.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- For teachers, teaching assistants, tutors and school leaders in any country, subject and age group.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 10 hours in total.
- Skills that last are tested; tool details sit in dated "Changes often" boxes with official links.
- Golden rule: no student personal information in AI tools your school hasn't approved for it.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose a class, subject or topic to work with.
- Check which AI tools your school allows, and their age limits.
- Work through Modules 1 to 6, then build your toolkit in the capstone and pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ats_00_01',
          section_id: 'sec_ats_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_pre_1',
              lesson_id: 'les_ats_00_01',
              question: 'Why can an AI assistant give a confident answer that is wrong?',
              options: [
                'It only gets things wrong when the internet is slow',
                'It copies its answers from student essays',
                'It is designed to mislead teachers on purpose',
                'It predicts likely-sounding text rather than checking facts',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_ats_pre_2',
              lesson_id: 'les_ats_00_01',
              question: 'Which is the safest way to get AI help writing feedback on a student’s essay?',
              options: [
                'Remove the student’s name and personal details first, using an approved tool',
                'Ask the student to send their essay to any AI app they like',
                'Paste the essay with the student’s full name so the feedback is personal',
                'Upload the whole class register so the AI knows the context',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_ats_pre_3',
              lesson_id: 'les_ats_00_01',
              question: 'What makes a lesson-planning prompt work well?',
              options: [
                'Writing it in capital letters',
                'Asking for “a good lesson” and accepting the first answer',
                'Keeping it to three words so the AI can be creative',
                'Clear details about the class, the learning goal and what you need',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_ats_pre_4',
              lesson_id: 'les_ats_00_01',
              question: 'A student’s essay is flagged as “90% AI-written” by an AI detector. What should a teacher do?',
              options: [
                'Ignore it and never discuss AI with students',
                'Treat it as one weak signal and talk with the student about their work',
                'Report the student for cheating without discussion',
                'Give the essay zero marks immediately',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_ats_pre_5',
              lesson_id: 'les_ats_00_01',
              question: 'What does “AI literacy” mean for students?',
              options: [
                'Never using any AI tool',
                'Understanding how AI works, its limits and how to use it well',
                'Being able to type prompts quickly and accurately on a keyboard or phone',
                'Knowing the names and products of every major AI company',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_ats_pre_6',
              lesson_id: 'les_ats_00_01',
              question: 'Who should make final decisions about a student’s grade?',
              options: [
                'A qualified teacher, even when AI has helped',
                'The student, by asking an AI',
                'The AI tool, because it is more consistent',
                'Whichever AI app is newest',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_ats_pre_7',
              lesson_id: 'les_ats_00_01',
              question: 'Which is a safeguarding concern linked to AI in schools?',
              options: [
                'Students reading an encyclopedia',
                'Students using spell-check in a word processor while writing essays',
                'Students creating fake sexual or humiliating images of classmates',
                'Teachers using a calculator to add up marks',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_ats_pre_8',
              lesson_id: 'les_ats_00_01',
              question: 'What should a good school AI policy do?',
              options: [
                'Ban every digital device permanently, so that no AI tool can be used anywhere in school',
                'Be kept secret from parents and students so it can change at any time',
                'Set clear, age-appropriate rules and be reviewed regularly',
                'List every AI app that will ever exist',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_01',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 1: AI in education',
      position: 2,
      lessons: [
        {
          id: 'les_ats_01_01',
          section_id: 'sec_ats_01',
          title: '1.1 What AI can and can’t do for teachers',
          type: 'article',
          summary: 'How generative AI works, where it helps teachers, what should stay with the teacher, and a quick evidence check.',
          implementation_tip: 'Give the AI the context of your class; it can’t guess it.',
          content: `### What AI can and can't do for teachers

Before you use AI in your teaching, it helps to understand, in plain words, what these tools are good at, where they fail, and which parts of teaching should stay firmly with you.

#### 1. How generative AI works, in two minutes

Tools such as general AI chat assistants are built on **large language models**. They learned patterns from enormous amounts of text, and when you give them a prompt, they **predict a likely response, one piece at a time**. That's why they are fluent, fast and flexible, and also why they can be confidently wrong.

Four things follow from this:

- **They can invent facts.** A made-up date, quotation or reference can look just as convincing as a real one. This is often called a **hallucination**.
- **They reflect their training data.** That data over-represents some languages, countries and viewpoints, so outputs can contain **bias or stereotypes**, or miss local context.
- **They don't know your students.** They don't know that half your class are new to English, or that last week's lesson didn't land, unless you tell them.
- **They don't take responsibility.** You do. A worksheet with a wrong answer is still your worksheet.

#### 2. Where AI genuinely helps teachers

| Task | How AI helps | What you still do |
|---|---|---|
| **Planning** | Drafts lesson outlines, activities, starter questions, examples | Align with your curriculum and class; check accuracy |
| **Resources** | Worksheets, reading passages at different levels, glossaries, model answers | Check facts, level and representation |
| **Differentiation** | Simplifies text, adds scaffolds, creates extension tasks, translates | Decide who needs what; check meaning is kept |
| **Assessment** | Drafts quiz questions, rubrics, success criteria | Check answers, difficulty and fairness |
| **Feedback** | Suggests comments on anonymised work, spots common errors | Decide marks; personalise; stay accountable |
| **Admin** | Drafts emails, newsletters, report-comment structures, meeting notes | Check tone, accuracy and data protection |

Teachers who use AI well often describe it as **an assistant that produces first drafts**: quick to start, never the final word.

#### 3. What should stay with the teacher

- **Knowing your students:** their needs, their progress, their lives.
- **Professional judgment:** what to teach next, how to respond to a struggling class, whether a piece of work shows understanding.
- **High-stakes decisions:** final grades, placements, special educational needs decisions, safeguarding concerns.
- **Relationships:** encouragement, trust and care can't be delegated to a chatbot.

Several international guides, including UNESCO's guidance on generative AI in education, put this principle first: AI should support a **human-centred** education in which teachers keep agency and responsibility.

#### 4. A quick evidence check

AI can save teachers real time on planning and resource creation, and some studies have found measurable reductions in preparation time without a fall in quality when teachers review and adapt the outputs. The benefits depend heavily on *how* it's used: time saved disappears if you have to fix careless output, and learning suffers if students use AI to skip the thinking. Treat bold claims, whether "AI will transform learning" or "AI ruins education", with healthy scepticism, and judge by what happens in your classroom.

> **Changes often (last checked December 2026).** AI tools add new features for teachers often, including education-specific versions of general assistants. For the current details, see [UNESCO’s guidance on generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research).

#### 5. Lucía's first experiment

Lucía asks an AI assistant for "a lesson on the causes of the First World War". The result is generic, assumes 60-minute lessons (hers are 55), and includes a quotation she can't find anywhere. Next, she tells it about her class: 14-year-olds, a third still learning English, a 55-minute lesson, the curriculum objective, and that she wants a source-analysis activity. This time the draft is useful. She checks every fact, replaces the doubtful quotation with a real primary source from her textbook, and adapts the timings. Total time: 20 minutes instead of an hour.

#### Your turn

1. Choose one lesson you'll teach soon. Ask an AI assistant to draft a plan with no context. Save it.
2. Ask again, this time describing the class, timing, learning objective and the kind of activity you want.
3. Compare the two drafts. List three improvements in the second, and **check every fact** in it. Did you find anything wrong or invented?

> **Free route:** use the free plan of any general AI assistant your school allows, with an invented or anonymised class description.

#### Official pages to bookmark

- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)
- [UK Department for Education: generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education): one country’s guidance, useful anywhere
- [Australian Framework for Generative AI in Schools](https://www.education.gov.au/schooling/resources/australian-framework-generative-artificial-intelligence-ai-schools)`,
          lecture_notes: `#### Key points
- Generative AI predicts likely text; it's fluent and fast but can invent facts and reflect bias.
- It doesn't know your students and can't take responsibility; you do.
- Good uses: planning, resources, differentiation, assessment drafts, feedback suggestions, admin.
- Keep with the teacher: knowing students, professional judgment, high-stakes decisions, relationships.
- Context in the prompt transforms the quality of the draft. Always check facts.

#### Words to know
- **Large language model (LLM):** the type of AI behind most chat assistants.
- **Hallucination:** confident, made-up output.
- **Human-centred AI:** AI that supports people's agency and judgment rather than replacing it.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ats_01_02',
          section_id: 'sec_ats_01',
          title: '1.2 Choosing tools and protecting student data',
          type: 'article',
          summary: 'Kinds of AI tools, age limits and approval, student data laws worldwide, safe habits and a vetting checklist.',
          implementation_tip: 'When in doubt, anonymise and ask your data protection lead.',
          content: `### Choosing tools and protecting student data

Before you use any AI tool with or about students, ask two questions: **Is this tool allowed and suitable here?** and **What happens to the information I put into it?**

#### 1. Kinds of AI tools you'll meet

- **General AI assistants:** chat tools that can help with almost anything. Powerful and flexible; often have age limits and may use what you type to improve their models unless settings or an education plan say otherwise.
- **Education platforms with AI:** tools built for teachers and students, such as lesson-planning assistants, tutoring tools and quiz makers. Often include safety features for students; quality varies.
- **AI built into tools you already use:** office suites, learning platforms and email increasingly include AI features. Your school may already have agreements covering these.

#### 2. Check age limits and school approval

Many AI services set **minimum ages** in their terms, commonly 13 or 18, and some require parental consent for younger teenagers. Schools usually maintain a list of **approved tools**, chosen after checking contracts, data protection and safety.

> **Rule of thumb:** teachers may try tools for their own planning with no student data; students should use only tools the school has approved for their age.

> **Changes often (last checked December 2026).** Age limits, education plans and data settings differ by tool and change often. For the current details, see [Common Sense Media’s independent AI risk assessments](https://www.commonsensemedia.org/ai-ratings).

#### 3. Student data: the laws you'll meet

Nearly every country protects children's personal data, often more strictly than adults'. You'll meet these patterns worldwide:

| Pattern | Examples |
|---|---|
| **General data protection laws** with extra care for children | EU and UK GDPR (with a "digital age of consent" set between 13 and 16 depending on the country), Brazil's LGPD, South Africa's POPIA, Nigeria's Data Protection Act, India's DPDP Act (parental consent for under-18s) |
| **Laws specifically for student records** | United States: FERPA protects education records |
| **Laws for children's online services** | United States: COPPA (under-13s); UK: the Age Appropriate Design Code ("Children's Code") |
| **AI-specific rules touching education** | EU AI Act: AI used to decide access to education, evaluate learning outcomes or monitor cheating in tests is classed as **high risk**, and emotion recognition in schools is prohibited (with narrow exceptions) |

You don't need to be a lawyer. You need to know that **student data is protected**, that your school has a **data protection lead** (in Lucía's school, Ms Iyer), and that you should ask them before using a new tool with student information.

#### 4. What counts as student personal data

Names, photos, voice recordings, email addresses, ID numbers, grades, reports, attendance, health information, special educational needs details, behaviour notes, family circumstances, and **student work** that identifies them, including work with a name on it or that describes their personal life. Combinations matter too: "the only Year 9 student who moved from Ukraine this term" identifies someone without a name.

#### 5. Safe habits

1. **Anonymise:** remove names and identifying details before using AI with work or notes. Use "Student A".
2. **Minimise:** share only what's needed for the task.
3. **Use approved tools** for anything involving student information, with education or enterprise settings where available.
4. **Check settings:** turn off chat history or training on your data where the tool allows, if your school's guidance says so.
5. **Never** put sensitive information (health, safeguarding, special educational needs, family matters) into an unapproved AI tool.
6. **Be transparent:** students and families should know how AI is used in the school.

#### 6. A quick tool-vetting checklist

Before suggesting a new AI tool to your school, find out: Who makes it, and is it built for education? What age is it for? What data does it collect, where is it stored, and is it used to train models? Can the school sign a data protection agreement? What safety features protect students? Is it accessible? What does it cost after any free trial?

#### 7. Lucía checks a quiz tool

A colleague recommends an AI quiz-making app that asks students to log in with their school emails. Lucía checks: the app's terms say it's for users aged 16 and over, and its privacy policy allows using student answers to improve its AI. She takes it to Ms Iyer, who decides it can be used by teachers to *create* quizzes, but students will take the quizzes in the school's approved learning platform instead.

#### Your turn

1. Find your school's list of approved AI tools (or ask who keeps it). If there isn't one, note that for Module 6.
2. Pick one AI tool you'd like to use. Use the checklist in section 6 to research it from its official pages.
3. Write a one-paragraph summary: is it suitable for teacher planning only, for use with student data, or for student use? Why?

#### Official pages to bookmark

- [US Department of Education: Student Privacy (FERPA)](https://studentprivacy.ed.gov)
- [US FTC: Children’s Online Privacy Protection Rule (COPPA)](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa)
- [UK ICO: Children’s code guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): how education uses are classed
- [Common Sense Media: AI risk assessments](https://www.commonsensemedia.org/ai-ratings): independent reviews of AI tools for children and schools`,
          lecture_notes: `#### Key points
- Three kinds of tools: general assistants, education platforms, AI built into existing tools.
- Check minimum ages and school approval; teachers can try tools for planning with no student data.
- Student data is protected in almost every country; ask your data protection lead before using new tools with it.
- Safe habits: anonymise, minimise, use approved tools, check settings, never share sensitive data, be transparent.
- Vet tools for purpose, age, data use, agreements, safety, accessibility and cost.

#### Words to know
- **Personal data:** information that identifies a person, directly or in combination.
- **Anonymise:** remove details that could identify someone.
- **Data protection lead:** the person responsible for data protection in your school or organisation.
- **Approved tool:** a tool your school has checked and allowed for a stated purpose.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_01_03',
          section_id: 'sec_ats_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in education and student data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_01',
              lesson_id: 'les_ats_01_03',
              question: 'Why might an AI-written worksheet contain a wrong date?',
              options: [
                'AI tools are always connected to out-of-date encyclopedias',
                'Dates are deliberately changed to test students',
                'The AI predicts plausible text and can invent facts',
                'The teacher’s prompt was too polite',
              ],
              position: 1,
            },
            {
              id: 'q_ats_02',
              lesson_id: 'les_ats_01_03',
              question: 'Which task should stay with the teacher rather than an AI tool?',
              options: [
                'Suggesting a simpler version of a reading passage',
                'Drafting a list of starter questions to check later',
                'Deciding a student’s final grade',
                'Drafting a newsletter outline for review',
              ],
              position: 2,
            },
            {
              id: 'q_ats_03',
              lesson_id: 'les_ats_01_03',
              question: 'Lucía’s first AI lesson plan was generic. What improved it most?',
              options: [
                'Telling the AI to “try harder”',
                'Asking the same short question five times until a better answer appeared',
                'Using a different colour font and capital letters in the prompt',
                'Describing her class, timing, objective and the activity she wanted',
              ],
              position: 3,
            },
            {
              id: 'q_ats_04',
              lesson_id: 'les_ats_01_03',
              question: 'A quiz app’s terms say it is for users aged 16 and over. What follows for a class of 13-year-olds?',
              options: [
                'Students shouldn’t use it; teachers might, for planning, if approved',
                'Students can use it if they enter an older birth date when signing up',
                'It is fine for students to use if the teacher supervises the whole lesson',
                'Age limits only apply outside school hours',
              ],
              position: 4,
            },
            {
              id: 'q_ats_05',
              lesson_id: 'les_ats_01_03',
              question: 'Which is the safest way to use AI with a student’s report comments?',
              options: [
                'Paste them into any free tool, then delete the chat afterwards',
                'Anonymise them and use a tool the school has approved for that purpose',
                'Ask students to paste their own reports into AI apps',
                'Include the full name so the AI writes more personal comments',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_02',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 2: Planning and resources',
      position: 3,
      lessons: [
        {
          id: 'les_ats_02_01',
          section_id: 'sec_ats_02',
          title: '2.1 Lesson planning with AI',
          type: 'article',
          summary: 'Backward design, a six-part planning prompt, unit planning, misconceptions and four checks before teaching.',
          implementation_tip: 'Write the learning objective yourself before you prompt.',
          content: `### Lesson planning with AI

Planning is where many teachers first save real time with AI. The trick is to treat AI as a planning partner that drafts quickly, while you design the learning.

#### 1. Start with the learning, not the tool

Good planning starts from **what students should know or be able to do by the end** (often called *backward design*): the learning objective, how you'll know they've got it, and then the activities. AI is good at generating activities; it's much less good at deciding what matters most for *your* students. Decide the objective first.

#### 2. A prompt framework for planning

Include these six parts, and your drafts improve dramatically:

| Part | Example |
|---|---|
| **Role** | "Act as an experienced secondary history teacher." |
| **Class** | "Year 9 (age 13–14), mixed ability, a third learning English as an additional language." |
| **Objective** | "Students can explain three long-term causes of the First World War and judge which was most important." |
| **Prior knowledge** | "They have studied the alliance system but not militarism or imperialism." |
| **Constraints** | "55 minutes, no devices for students, printed sources only, curriculum: [name]." |
| **Output** | "A lesson plan with timings, a starter, two main activities, a check for understanding and a plenary, in a table." |

**Then iterate:** "Make the main activity more interactive." "Add sentence starters for students learning English." "Replace the quotation with a primary source I can verify." Each follow-up is quicker than writing from scratch.

#### 3. Planning a sequence, not just a lesson

AI can help sketch a **unit plan**: a sequence of lessons building towards an assessment. Ask for a sequence, then check it against your curriculum's order and depth. You can also ask for **misconceptions** students commonly hold about a topic: a genuinely useful prompt for planning explanations and questions.

\`\`\`text
I'm planning a 6-lesson unit on fractions for 9-year-olds.
List the 5 most common misconceptions children have about
fractions at this age, and for each, suggest one quick
classroom activity that would reveal it.
\`\`\`

#### 4. Check before you teach

Run every AI plan through four checks:

1. **Accuracy:** are the facts, dates, formulas and examples right? Verify against trusted sources.
2. **Alignment:** does it match your curriculum, exam specification and school approach?
3. **Fit:** is it realistic for your class, time, space and resources?
4. **Representation:** are examples, names and contexts varied and respectful, and relevant to your students?

Common faults: activities that take longer than claimed, too many activities, US-centric or Eurocentric examples, and invented quotations or sources.

> **Changes often (last checked December 2026).** Some AI tools for teachers can now connect to curriculum documents, school platforms or your own files. For the current details, see [the TeachAI toolkit](https://www.teachai.org/toolkit).

#### 5. Mr Banda plans with AI

Mr Banda teaches 8-year-olds at the junior campus. He asks for a science lesson on plants that uses only things available in the school garden, with a hands-on activity for groups of four and a simple worksheet with pictures. The AI suggests a seed-investigation activity he likes, but its worksheet uses vocabulary too advanced for his class and says plants "eat soil", a common misconception. He corrects the science, simplifies the words, and keeps the activity.

#### Your turn

1. Choose a lesson you'll teach. Write the learning objective yourself.
2. Use the six-part framework to prompt an AI assistant for a plan.
3. Ask at least two follow-up questions to improve it, including one for students who need more support.
4. Apply the four checks. Note every change you made and why.

> **Free route:** any free AI assistant works for planning, because a plan contains no student personal data.

#### Official pages to bookmark

- [UNESCO: AI competency framework for teachers](https://www.unesco.org/en/articles/ai-competency-framework-teachers)
- [TeachAI: AI guidance for schools toolkit](https://www.teachai.org/toolkit)
- [Education Endowment Foundation: guidance reports](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports): evidence-based teaching guidance to check AI ideas against`,
          lecture_notes: `#### Key points
- Decide the learning objective first; let AI draft activities.
- Six-part prompt: role, class, objective, prior knowledge, constraints, output. Then iterate.
- Ask AI for common misconceptions to plan better explanations.
- Four checks: accuracy, alignment, fit, representation.

#### Words to know
- **Backward design:** planning from the intended learning backwards to activities.
- **Learning objective:** what students should know or be able to do by the end.
- **Misconception:** a common wrong idea students hold about a topic.
- **Unit plan:** a sequence of lessons towards a larger goal.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_02_02',
          section_id: 'sec_ats_02',
          title: '2.2 Creating resources and differentiation',
          type: 'article',
          summary: 'Resources AI drafts well, differentiated versions, multilingual learners, Universal Design for Learning and images.',
          implementation_tip: 'Check that simplified versions keep the meaning.',
          content: `### Creating resources and differentiation

Every class has students who need different things: more support, more challenge, simpler language, larger print, a translation for parents. Differentiation is one of the most time-consuming parts of teaching, and one where AI can help a great deal.

#### 1. Resources AI can draft well

- **Reading passages** on a topic, at a specified reading level and length.
- **Worksheets and practice questions**, with answer keys.
- **Glossaries** of key words with student-friendly definitions and examples.
- **Model answers** at different quality levels, for students to compare and improve.
- **Graphic organisers**, sentence starters and writing frames.
- **Discussion questions** from simple recall to open-ended debate.
- **Role-play scenarios** and case studies.

#### 2. Differentiating the same resource

Ask for **versions of the same content** so everyone works on the same learning objective:

\`\`\`text
Here is a 300-word text about the water cycle (below).
Create three versions with the same key ideas:
1. For students reading 2 years below age level: shorter
   sentences, key words in bold with definitions.
2. The original, with 3 comprehension questions added.
3. A challenge version adding one paragraph on how climate
   change affects the water cycle, with 2 inference questions.
\`\`\`

**Check that simplifying hasn't changed the meaning** or removed the key ideas. A common fault is "simplification" that teaches something slightly wrong.

#### 3. Supporting multilingual learners

AI translation and simplification can help students learning the language of instruction: bilingual glossaries, a summary in their home language before the lesson, sentence starters, or a simplified version of a text. Use it to **build a bridge to the main language**, not to replace it. Translation quality varies by language, and is usually weaker for less widely spoken languages; ask a speaker to check anything important, especially letters to families.

#### 4. Universal Design for Learning

**Universal Design for Learning (UDL)** suggests designing lessons with multiple ways for students to engage, to take in information and to show what they know. AI makes this more practical: a text can quickly become a diagram description, a set of audio-friendly bullet points, or a choice of tasks. Design for the range of learners from the start, rather than retrofitting.

#### 5. Images and copyright

AI image tools can create illustrations, diagrams and scenes for resources. Check that images are accurate (AI diagrams often contain errors in labels and science), that they represent people respectfully and diversely, and that you follow the tool's terms. For text, don't ask AI to reproduce copyrighted textbooks or reading schemes; ask it to create original material instead.

> **Changes often (last checked December 2026).** AI features for reading levels, translation, images and accessibility are being added to many education platforms. For the current details, see [CAST’s Universal Design for Learning guidelines](https://udlguidelines.cast.org).

#### 6. Lucía differentiates a source analysis

Lucía has a primary source: a 1914 newspaper extract. She asks AI for: a glossary of eight difficult words with simple definitions; a version with archaic sentences rewritten in modern English, clearly labelled as an adaptation; Spanish and Arabic summaries for two newly arrived students; and a set of questions at three levels. She checks the adaptation against the original, asks a colleague who speaks Arabic to check the summary, and keeps the original source available for everyone.

#### Your turn

1. Take a text or resource you use (or an invented one with no student data).
2. Ask AI for three differentiated versions with the same learning objective.
3. Add one support for multilingual learners and one way for students to show learning differently.
4. Check every version: meaning kept, facts right, level appropriate, representation respectful.

> **Free route:** any free AI assistant can create differentiated versions of non-personal teaching materials.

#### Official pages to bookmark

- [CAST: Universal Design for Learning guidelines](https://udlguidelines.cast.org)
- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)`,
          lecture_notes: `#### Key points
- AI drafts reading passages, worksheets, glossaries, model answers, organisers and discussion questions well.
- Differentiate the same content at several levels, keeping one learning objective; check simplified meaning.
- Translation builds a bridge for multilingual learners; have important translations checked.
- Universal Design for Learning: multiple ways to engage, take in information and show learning.
- Check AI images for accuracy and respectful representation; create original text rather than reproducing copyrighted material.

#### Words to know
- **Differentiation:** adapting teaching so students with different needs can reach the same goals.
- **Scaffold:** temporary support that helps a student do something they can't yet do alone.
- **Multilingual learner:** a student learning in a language that isn't their first.
- **Universal Design for Learning (UDL):** designing for learner variety from the start.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_02_03',
          section_id: 'sec_ats_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of planning and resources.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_06',
              lesson_id: 'les_ats_02_03',
              question: 'What should a teacher decide before asking AI to draft a lesson?',
              options: [
                'The length of the AI’s answer in words',
                'The learning objective',
                'Which AI tool is the most popular this month',
                'The colour scheme for the slides',
              ],
              position: 1,
            },
            {
              id: 'q_ats_07',
              lesson_id: 'les_ats_02_03',
              question: 'Which prompt is most likely to give a useful lesson plan?',
              options: [
                '“Lesson. Volcanoes. Now.”',
                '“Write a great lesson about volcanoes for my class, as creative as possible.”',
                '“Write the best lesson about volcanoes that any teacher has ever taught.”',
                'One giving the class, objective, prior knowledge, constraints and output format',
              ],
              position: 2,
            },
            {
              id: 'q_ats_08',
              lesson_id: 'les_ats_02_03',
              question: 'Mr Banda’s AI worksheet said plants “eat soil”. What does this show?',
              options: [
                'He should have asked for longer answers',
                'AI is always right about science for young children',
                'AI output can contain misconceptions, so teachers must check accuracy',
                'Worksheets for 8-year-olds don’t need to be accurate',
              ],
              position: 3,
            },
            {
              id: 'q_ats_09',
              lesson_id: 'les_ats_02_03',
              question: 'What is the main risk when AI simplifies a text for students who need support?',
              options: [
                'Students learn nothing from simpler texts',
                'AI cannot shorten sentences',
                'The simplified version may change or lose key ideas',
                'Simplified texts are always too long',
              ],
              position: 4,
            },
            {
              id: 'q_ats_10',
              lesson_id: 'les_ats_02_03',
              question: 'How should AI translation be used for students learning the language of instruction?',
              options: [
                'As a bridge to the main language, with important translations checked',
                'Never, because translation is always wrong',
                'As a full replacement for learning the main language, used in every lesson',
                'Only for students who are already fluent in the language of instruction',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_03',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 3: Assessment and feedback',
      position: 4,
      lessons: [
        {
          id: 'les_ats_03_01',
          section_id: 'sec_ats_03',
          title: '3.1 Designing assessments and questions',
          type: 'article',
          summary: 'Formative and summative assessment, question writing, rubrics, retrieval practice and assessment in an AI world.',
          implementation_tip: 'Check every AI question has exactly one correct answer.',
          content: `### Designing assessments and questions

Good assessment tells you and your students what they've learned and what to do next. AI can generate questions quickly; your job is to make sure they test what matters, are accurate, and are fair.

#### 1. Assessment for learning and of learning

- **Formative assessment (for learning):** quick checks during learning (exit tickets, mini-quizzes, questioning) that guide your next step. Low stakes; ideal for AI-drafted questions.
- **Summative assessment (of learning):** tests and assignments that measure learning at the end of a unit, often contributing to grades. Higher stakes; needs more careful design and checking.

#### 2. Writing good questions with AI

Ask for questions at different **levels of thinking**: recall, understanding, application, analysis, evaluation and creation (a sequence often linked to *Bloom's taxonomy*).

\`\`\`text
Create 8 multiple-choice questions on photosynthesis for
14-year-olds: 3 recall, 3 application, 2 analysis.
For each: 4 options, one correct answer, wrong answers
based on common misconceptions, and a one-line explanation.
Mark the correct answer separately at the end.
\`\`\`

**Check every question:** Is the correct answer actually correct? Is there only one correct answer? Are the wrong answers (distractors) plausible but clearly wrong? Is the language at the right level? Does any option give the answer away, for example by being much longer or more detailed than the others?

#### 3. Rubrics and success criteria

AI can draft **rubrics**: tables describing what work looks like at each level for each criterion. Give it the task, the criteria and the levels you use, then edit so the descriptions are specific and observable ("uses at least two sources and explains how reliable each is") rather than vague ("good use of sources"). Share **success criteria** with students before they start, so they know what good looks like.

#### 4. Retrieval practice

Regular low-stakes quizzing on earlier topics strengthens memory. AI makes it easy to produce many short quizzes mixing old and new material. Keep them short, low-stakes and frequent.

#### 5. Designing assessments that work in an AI world

If students can complete a take-home task by pasting it into an AI tool, the task may no longer show what they understand. Options:

- **Assess the process:** plans, drafts, notes and reflections, not just the final product.
- **Make it personal and local:** connect tasks to class discussions, local places, or students' own experiences and data.
- **Include in-class components:** discussion, presentations, handwritten responses, practical work, short oral checks ("Talk me through how you got this").
- **Allow AI explicitly** for some tasks and assess how well students use and evaluate it (Module 4).

No design is "AI-proof", and that isn't the goal. The goal is assessment that still shows genuine learning.

> **Changes often (last checked December 2026).** Some AI tools can now create quizzes directly in learning platforms, or generate questions from uploaded documents. For the current details, see [the TeachAI toolkit](https://www.teachai.org/toolkit).

#### 6. Lucía builds an end-of-unit assessment

Lucía asks AI to draft 15 questions and a source-based essay task on the causes of the First World War, plus a rubric. She removes three questions whose "correct" answers were debatable, rewrites two distractors that were obviously wrong, and changes the essay task so it builds on a class debate students held in lesson four. The essay will be planned in class, with the plan submitted alongside the final piece.

#### Your turn

1. Ask AI to draft ten questions on a topic you teach, across at least three levels of thinking, with misconception-based distractors.
2. Check each question using the list in section 2. Fix or remove any that fail.
3. Draft a rubric for one extended task, then rewrite two descriptions to make them specific and observable.
4. Redesign one take-home task using at least two ideas from section 5.

#### Official pages to bookmark

- [Education Endowment Foundation: guidance reports](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports): including feedback and metacognition
- [UK Department for Education: generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- Formative assessment guides learning; summative measures it and needs more careful checking.
- Ask for questions across levels of thinking, with misconception-based distractors; check answers, uniqueness, plausibility and clues.
- Rubrics need specific, observable descriptions; share success criteria with students.
- Frequent low-stakes retrieval quizzes strengthen memory.
- In an AI world: assess process, make tasks personal and local, include in-class parts, or allow AI explicitly.

#### Words to know
- **Formative assessment:** checks during learning that guide next steps.
- **Summative assessment:** assessment at the end of a unit that measures learning.
- **Distractor:** a plausible wrong answer in a multiple-choice question.
- **Rubric:** a table describing levels of quality for each criterion.
- **Retrieval practice:** recalling earlier learning to strengthen memory.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_03_02',
          section_id: 'sec_ats_03',
          title: '3.2 Feedback and marking with AI',
          type: 'article',
          summary: 'Features of good feedback, ways AI helps, keeping marking human, and protecting data in feedback.',
          implementation_tip: 'Decide the priorities yourself; let AI help with the wording.',
          content: `### Feedback and marking with AI

Feedback is one of the most powerful tools teachers have, and one of the most time-consuming. AI can help you give more, faster and clearer feedback, if you stay in charge of judgment and protect students' data.

#### 1. What good feedback looks like

Research on feedback points to a few consistent features. Good feedback is:

- **Specific:** "Your second paragraph makes a claim without evidence" beats "Add more detail".
- **Actionable:** it tells the student what to do next.
- **Timely:** it arrives while students can still use it.
- **Focused:** two or three priorities, not twenty corrections.
- **Used:** students act on it, for example by redrafting.

AI can help with all five, but only you can judge what *this* student most needs next.

#### 2. Ways AI can help with feedback

- **Comment banks:** generate a bank of specific comments for common strengths and weaknesses in a task, then choose and adapt them.
- **Draft feedback on anonymised work:** paste a piece of work without any identifying details, with the rubric, and ask for two strengths and two next steps. Edit before sharing.
- **Whole-class feedback:** describe the common errors you saw across a set of work; ask AI to draft a whole-class feedback sheet with examples and practice tasks.
- **Exemplars:** ask for model answers at different levels to show students what improvement looks like.
- **Student self- and peer-assessment:** AI-generated checklists from your rubric.

\`\`\`text
Here is an anonymised Year 9 history paragraph and my rubric.
Suggest 2 specific strengths and 2 next steps linked to the
rubric, written directly to the student in a warm, clear tone
at a 13-year-old reading level. Do not suggest a mark.
\`\`\`

#### 3. Marking: keep the judgment human

AI can be inconsistent when scoring: the same work can get different scores on different attempts, and scores can be influenced by length, style, or the way a student writes in a second language. So:

- **You decide marks**, especially for anything that counts towards grades, reports or progression.
- **Use AI as a second reader** at most: compare its suggestions with your judgment and investigate disagreements.
- **Watch for bias:** check whether AI suggestions differ for students with different writing styles or language backgrounds.
- **Be transparent:** tell students and families if AI helps with feedback, following your school's policy.

In the European Union, AI systems used to **evaluate learning outcomes** in a way that affects students' education are classed as high risk under the AI Act, with strict requirements for providers and deployers. Many schools elsewhere apply the same caution as good practice.

#### 4. Protecting data in feedback

Student work is personal data when it identifies the student. Remove names and identifying details, use school-approved tools for anything containing student work, and never include sensitive details (health, special needs, family matters) in a prompt.

> **Changes often (last checked December 2026).** Some education platforms now offer built-in AI feedback tools covered by school agreements, which may be safer than general tools. For the current details, see [UNESCO’s AI competency framework for teachers](https://www.unesco.org/en/articles/ai-competency-framework-teachers).

#### 5. Lucía speeds up essay feedback

Lucía has 28 essays. She reads each one and makes quick notes on the two biggest priorities. She asks the school-approved AI tool to turn her notes into clear, warm comments linked to the rubric, and to draft a whole-class feedback sheet on the three most common problems. She decides every mark herself. Students spend the next lesson redrafting one paragraph using their feedback. Her marking time falls from about six hours to four, and students act on the feedback more because it's clearer.

#### Your turn

1. Generate a comment bank of ten specific comments for a task you set (no student data needed).
2. Take one piece of anonymised or invented student work and ask AI for two strengths and two next steps linked to a rubric, without a mark.
3. Edit the feedback so it sounds like you and reflects what you know matters most.
4. Write two sentences explaining to students how AI was (or wasn't) used in their feedback.

#### Official pages to bookmark

- [Education Endowment Foundation: teacher feedback to improve pupil learning](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): education uses classed as high risk
- [UNESCO: AI competency framework for teachers](https://www.unesco.org/en/articles/ai-competency-framework-teachers)`,
          lecture_notes: `#### Key points
- Good feedback is specific, actionable, timely, focused and used.
- AI helps with comment banks, drafts on anonymised work, whole-class feedback, exemplars and self-assessment checklists.
- AI scoring can be inconsistent and biased; teachers decide marks; AI is at most a second reader.
- The EU AI Act classes AI that evaluates learning outcomes as high risk; many schools apply similar caution.
- Remove identifying details and use approved tools for student work.

#### Words to know
- **Comment bank:** a collection of reusable feedback comments.
- **Whole-class feedback:** feedback on common patterns shared with the whole class.
- **Exemplar:** a model piece of work showing a level of quality.
- **Second reader:** a check on marking, not the decision-maker.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_03_03',
          section_id: 'sec_ats_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of assessment and feedback.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_11',
              lesson_id: 'les_ats_03_03',
              question: 'Which kind of assessment is lowest-risk for AI-drafted questions?',
              options: [
                'A national examination paper',
                'A placement test deciding a student’s class',
                'A quick formative check such as an exit ticket',
                'A final grade for a school report',
              ],
              position: 1,
            },
            {
              id: 'q_ats_12',
              lesson_id: 'les_ats_03_03',
              question: 'What should you check about an AI-drafted multiple-choice question?',
              options: [
                'That all four options are equally correct',
                'That the question uses the most difficult words possible',
                'That exactly one answer is correct and no option gives it away',
                'That the correct answer is always the longest option',
              ],
              position: 2,
            },
            {
              id: 'q_ats_13',
              lesson_id: 'les_ats_03_03',
              question: 'Which rubric description is most useful to students?',
              options: [
                '“Makes good use of a range of sources throughout the work”',
                '“Uses at least two sources and explains how reliable each one is”',
                '“Shows effort”',
                '“Excellent work overall, showing real understanding”',
              ],
              position: 3,
            },
            {
              id: 'q_ats_14',
              lesson_id: 'les_ats_03_03',
              question: 'Why should teachers, not AI, decide marks that count towards grades?',
              options: [
                'AI scoring can be inconsistent and biased, and teachers are accountable',
                'Marks are not important for students’ education',
                'AI always gives every student full marks',
                'AI tools are not allowed to read text written by students',
              ],
              position: 4,
            },
            {
              id: 'q_ats_15',
              lesson_id: 'les_ats_03_03',
              question: 'What should you remove before asking a general AI tool for feedback on a student’s essay?',
              options: [
                'The question the student was answering',
                'All of the spelling mistakes in the essay',
                'The rubric you are marking it against',
                'The student’s name and any identifying or sensitive details',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_04',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 4: Students and AI',
      position: 5,
      lessons: [
        {
          id: 'les_ats_04_01',
          section_id: 'sec_ats_04',
          title: '4.1 Teaching AI literacy',
          type: 'article',
          summary: 'What AI literacy includes, age-appropriate ideas, a checking routine and AI in every subject.',
          implementation_tip: 'Many AI literacy activities need no student accounts.',
          content: `### Teaching AI literacy

Your students are already meeting AI: in search results, social media feeds, homework apps, games and chat tools. **AI literacy** helps them understand it, use it well, question it, and stay safe. It belongs in every subject, not only computing.

#### 1. What AI literacy includes

UNESCO's AI competency framework for students and similar frameworks around the world describe a mix of:

- **Understanding:** what AI is, how it learns from data, and why it makes mistakes.
- **Using:** asking good questions, checking answers, choosing when AI helps and when it doesn't.
- **Evaluating:** spotting made-up facts, bias, manipulation and AI-generated images, audio and video.
- **Ethics and wellbeing:** privacy, fairness, honesty about AI use, and the effects of AI on people and society.
- **Creating:** for older students, designing simple AI projects and thinking about how AI should be built.

#### 2. Age-appropriate ideas

| Age | Focus | Example activities (often without any AI tool) |
|---|---|---|
| **5–8** | Machines follow patterns; computers can be wrong; ask a grown-up | Sorting games ("teach the robot" to sort fruit with rules); talking about voice assistants at home |
| **9–12** | How AI learns from examples; why it can be unfair; real vs fake | Train a simple image classifier with a free classroom tool; spot-the-fake image challenges; discuss recommendation feeds |
| **13–15** | How chat tools generate text; hallucinations; bias; privacy | Fact-check an AI answer; compare AI answers to the same question; analyse who is missing in AI images of "a doctor" |
| **16+** | Responsible use for study and work; deepfakes; AI and society | Use AI as a study partner with rules; debate AI regulation; investigate AI in a future career |

Many AI literacy activities need **no student AI accounts at all**: the teacher can demonstrate, or students can analyse printed AI outputs. This avoids age-limit and data problems.

#### 3. Teaching students to check AI

Give students a simple routine, for example:

1. **Question it:** Is this the kind of thing AI often gets wrong (facts, numbers, sources, recent events)?
2. **Cross-check it:** Find the same information in a trusted source.
3. **Look for missing voices:** Whose perspective is absent?
4. **Own it:** If you use it, say how, and make sure you understand it.

#### 4. AI in every subject

- **Languages:** compare an AI translation with a human one; where does meaning slip?
- **History:** ask AI about a contested event; whose sources does it rely on?
- **Science:** test AI's explanation of an experiment against the actual results.
- **Maths:** find errors in AI-worked solutions.
- **Art and music:** discuss authorship and creativity with AI-generated work.
- **Citizenship and PSHE:** recommendation algorithms, deepfakes and online safety.

> **Changes often (last checked December 2026).** Free AI literacy curricula and classroom tools for teaching how AI works are published regularly by non-profits and governments. For the current details, see [UNESCO’s AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students).

#### 5. Mr Banda's "teach the robot" lesson

Mr Banda's 8-year-olds play a game: one child is the "robot", who can only follow written rules to sort picture cards of animals into "pets" and "not pets". The class writes the rules, then discovers the robot sorts a hamster correctly but gets confused by a horse. They talk about how AI learns from examples and why it can make mistakes it doesn't understand. No computers needed.

#### Your turn

1. Choose an age group and subject you teach.
2. Plan one 20-minute AI literacy activity covering at least two of the five areas in section 1. Make it work without student AI accounts.
3. Write a four-step "check the AI" routine in words your students would understand.

#### Official pages to bookmark

- [UNESCO: AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students)
- [AI4K12: the five big ideas in AI](https://ai4k12.org): guidelines for teaching AI to children
- [Code.org: AI curriculum](https://code.org/ai): free AI lessons and tools for schools
- [Elements of AI](https://www.elementsofai.com): a free introductory course for adults and older students`,
          lecture_notes: `#### Key points
- AI literacy: understanding, using, evaluating, ethics and wellbeing, and (for older students) creating.
- Match activities to age; many need no student AI accounts.
- Teach a simple checking routine: question it, cross-check it, look for missing voices, own it.
- AI literacy belongs in every subject.

#### Words to know
- **AI literacy:** the knowledge, skills and values to understand, use and evaluate AI.
- **Deepfake:** AI-generated or altered audio, image or video that looks real.
- **Recommendation algorithm:** a system that chooses what content to show you.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_04_02',
          section_id: 'sec_ats_04',
          title: '4.2 Academic integrity in the age of AI',
          type: 'article',
          summary: 'Why detectors fail, AI use scales, acknowledgment and fair conversations about suspected misuse.',
          implementation_tip: 'Put an AI use level on every task.',
          content: `### Academic integrity in the age of AI

"Did a student write this, or did AI?" is one of the most stressful questions for teachers today. The honest answer is that you often can't be sure, so the best approach combines **clear expectations, well-designed tasks and fair conversations**, not detection software alone.

#### 1. Why AI detectors aren't the answer

Tools that claim to detect AI writing have serious problems:

- **False positives:** they wrongly flag human writing as AI-generated. Studies have found they flag writing by people writing in a second language far more often.
- **Easy to evade:** light editing or paraphrasing often defeats them.
- **No evidence trail:** a score isn't proof. A percentage can't tell you *what* was AI-written or *how*.
- **Even AI companies have struggled:** at least one major AI developer withdrew its own AI-text classifier because of low accuracy.

A detector score can be, at most, **one weak signal** prompting a conversation. It should never be the sole basis for an accusation or penalty.

> **Changes often (last checked December 2026).** Detection tools and their claimed accuracy change often, and some schools have stopped using them entirely. For the current details, see [Stanford HAI on AI detectors and non-native English writers](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers).

#### 2. Be clear about what's allowed

Students cheat less when rules are clear and they understand why. A widely used approach is an **AI use scale** that tells students, task by task, how much AI is allowed. For example:

| Level | AI use | Example task |
|---|---|---|
| **1. No AI** | Work completed without AI | In-class handwritten essay; oral exam |
| **2. AI for planning** | AI for brainstorming and planning only; final work is the student's own | Research project planning |
| **3. AI for editing** | AI may help improve clarity and language; ideas and content are the student's | Drafting a report |
| **4. AI as a task partner** | AI used throughout, with the student directing and evaluating it | Analysing AI outputs critically |
| **5. Exploring AI** | Creative or exploratory use of AI is the point | Designing an AI-assisted project |

The idea is adapted from the **AI Assessment Scale** developed by education researchers and used in schools and universities around the world. Whatever scale you use, put the level **on every task**.

#### 3. Require acknowledgment

When AI is allowed, ask students to **say how they used it**: which tool, for what, and how they checked or changed the output. A short reflection ("I asked AI to suggest counter-arguments, then chose one and found evidence for it myself") builds honesty and shows thinking.

#### 4. When you suspect misuse

1. **Compare with what you know:** the student's previous work, class contributions and drafts.
2. **Talk, don't accuse:** "Talk me through how you wrote this paragraph." "What does this word mean?" "Where did this source come from?"
3. **Look at the process:** notes, drafts, version history in the document.
4. **Follow your school's policy:** involve colleagues as required, keep records, and be consistent.
5. **Focus on learning:** often the best outcome is redoing the work properly, and a conversation about why it matters.

Remember that students who struggle with the language of instruction, or who have learning differences, are more likely to be wrongly suspected. Fairness matters.

#### 5. Lucía introduces an AI scale

Lucía's department adopts a five-level scale. Each assignment shows its level. Her Year 10 essay is Level 2: students may use AI for brainstorming, and must attach a short note explaining any use. Arguments about "AI cheating" fall sharply because expectations are clear, and the notes give Lucía insight into how students actually think and work.

#### Your turn

1. Take three tasks you set and assign each an AI use level, with a one-sentence reason.
2. Write a short acknowledgment template students could fill in when they use AI.
3. Write three questions you could ask in a fair conversation if you suspect a piece of work wasn't the student's own.

#### Official pages to bookmark

- [The AI Assessment Scale](https://aiassessmentscale.com): a scale for setting levels of AI use in assessments
- [Stanford HAI: AI detectors biased against non-native English writers](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers)
- [UK Department for Education: generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- AI detectors give false positives (especially for second-language writers), are easy to evade and provide no proof.
- A detector score is at most one weak signal, never the sole basis for a penalty.
- Use an AI use scale and put the level on every task.
- Ask students to acknowledge how they used AI.
- If you suspect misuse: compare, talk, look at process, follow policy, focus on learning.

#### Words to know
- **Academic integrity:** honesty and fairness in learning and assessment.
- **False positive:** wrongly flagging something (here, human writing as AI).
- **AI use scale:** a set of levels stating how much AI is allowed in a task.
- **Acknowledgment:** a student's statement of how they used AI.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_04_03',
          section_id: 'sec_ats_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI literacy and academic integrity.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_16',
              lesson_id: 'les_ats_04_03',
              question: 'Which is part of AI literacy for students?',
              options: [
                'Memorising the names of AI companies',
                'Typing prompts as fast as possible',
                'Checking AI answers against trusted sources',
                'Avoiding every conversation about AI',
              ],
              position: 1,
            },
            {
              id: 'q_ats_17',
              lesson_id: 'les_ats_04_03',
              question: 'Why do many AI literacy activities for young children use no AI tools at all?',
              options: [
                'They teach the ideas while avoiding age-limit and data problems',
                'Because AI tools are banned in schools in every country in the world',
                'Because young children cannot learn anything useful about technology',
                'Because games never help children learn',
              ],
              position: 2,
            },
            {
              id: 'q_ats_18',
              lesson_id: 'les_ats_04_03',
              question: 'An AI detector flags an essay by a student writing in their second language. What should the teacher keep in mind?',
              options: [
                'The flag proves the essay was AI-written',
                'The detector is more reliable for these students',
                'Detectors flag second-language writers more often and are not proof',
                'Second-language writers never use AI',
              ],
              position: 3,
            },
            {
              id: 'q_ats_19',
              lesson_id: 'les_ats_04_03',
              question: 'What is the main purpose of an AI use scale?',
              options: [
                'To decide which AI company the school should buy from',
                'To make clear, task by task, how much AI students may use',
                'To measure how fast an AI tool works',
                'To rank students by how often they use AI tools at home and at school',
              ],
              position: 4,
            },
            {
              id: 'q_ats_20',
              lesson_id: 'les_ats_04_03',
              question: 'A teacher suspects a student didn’t write an essay. What is the best first step?',
              options: [
                'Give zero marks and move on',
                'Ban the student from using computers',
                'Post the essay in the staff room for others to judge',
                'Have a fair conversation about how the work was written',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_05',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 5: Inclusion and wellbeing',
      position: 6,
      lessons: [
        {
          id: 'les_ats_05_01',
          section_id: 'sec_ats_05',
          title: '5.1 Inclusion and accessibility',
          type: 'article',
          summary: 'AI supports for different needs, using them with care, the digital divide and communicating with families.',
          implementation_tip: 'Support access; never use AI to diagnose.',
          content: `### Inclusion and accessibility

AI can make learning more accessible for students with disabilities, learning differences and language barriers, and help families who don't speak the school's language. It can also widen gaps if access is unequal or tools are used carelessly.

#### 1. Ways AI can support inclusion

| Need | AI-supported options |
|---|---|
| **Reading difficulties** | Text-to-speech, simplified versions, key-word glossaries, summaries before reading |
| **Writing difficulties** | Speech-to-text, sentence starters, planning frames, spelling support |
| **Attention and organisation** | Breaking tasks into steps, checklists, visual timetables |
| **Visual impairment** | Image descriptions, screen-reader-friendly documents, larger-print versions |
| **Hearing impairment** | Live captions and transcripts |
| **Language barriers** | Translations for students and families, bilingual glossaries |
| **High attainers** | Extension tasks, challenge questions, independent research guidance |

Many of these features are now **built into devices and office software**, often free. Check what your school already has before buying anything.

#### 2. Use with care

- **Support, don't diagnose.** AI should never be used to identify or label a learning difficulty or disability. That requires qualified professionals.
- **Plans come first.** Follow each student's individual support plan, and involve your special educational needs coordinator (or equivalent).
- **Sensitive data stays out.** Never put details of a student's needs, diagnoses or plans into an unapproved AI tool.
- **Independence matters.** The aim is for students to build skills, with support reducing over time where possible.
- **Check quality.** Image descriptions, captions and translations can be wrong. Check important ones.

#### 3. The digital divide

Not every student has a device, reliable internet, or a quiet place to work at home. If AI-supported homework assumes these, it can **widen inequality**. Make sure AI-supported activities can be done in school, offer non-digital alternatives, and don't give an advantage to students who can pay for premium tools.

#### 4. Communicating with families

AI can help draft clear, friendly messages and translate them for families. Keep messages short and plain; have important translations checked by a speaker where possible; never include sensitive student information in a general AI tool; and offer families ways to reply in their own language.

> **Changes often (last checked December 2026).** Accessibility features such as live captions, reading tools and image descriptions are being added to devices and platforms regularly. For the current details, see [CAST’s Universal Design for Learning guidelines](https://udlguidelines.cast.org).

#### 5. Ms Iyer reviews a support idea

A teacher proposes uploading students' support plans to an AI tool to generate personalised worksheets automatically. Ms Iyer explains this would put sensitive data into an unapproved tool. Instead, the teacher creates generic differentiated versions of each worksheet (for example "with reading support" and "with writing frames"), and uses the plans to decide, herself, which student gets which version.

#### Your turn

1. Choose a lesson and identify three different learner needs in a typical class (no names).
2. For each, plan one AI-supported adjustment and one non-digital alternative.
3. Find out which accessibility features your school's devices or software already include.

#### Official pages to bookmark

- [CAST: Universal Design for Learning guidelines](https://udlguidelines.cast.org)
- [W3C: Web Accessibility Initiative](https://www.w3.org/WAI/): standards and guidance on accessibility`,
          lecture_notes: `#### Key points
- AI supports reading, writing, organisation, sensory needs, language barriers and challenge.
- Use with care: support not diagnosis, follow support plans, keep sensitive data out, build independence, check quality.
- Watch the digital divide: in-school access and non-digital alternatives.
- AI can help communicate with families; check important translations.

#### Words to know
- **Text-to-speech / speech-to-text:** tools that read text aloud or turn speech into text.
- **Support plan:** a document describing the help an individual student needs.
- **Digital divide:** unequal access to devices, internet and digital skills.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_05_02',
          section_id: 'sec_ats_05',
          title: '5.2 Safeguarding and wellbeing',
          type: 'article',
          summary: 'AI image abuse, deepfakes, AI companions and harmful content, and how teachers should respond.',
          implementation_tip: 'Treat AI incidents as safeguarding incidents.',
          content: `### Safeguarding and wellbeing

Schools have a duty to keep children safe. AI brings new risks that every teacher should recognise, and new ways to respond.

#### 1. The main risks

- **AI-generated image abuse:** students using "nudify" or image tools to create fake sexual or humiliating images of classmates or teachers. This is a form of abuse, can be a crime, and causes real harm, whether or not the image is "fake".
- **Deepfakes and impersonation:** fake audio or video of students, staff or public figures, used for bullying, scams or misinformation.
- **AI companions and chatbots:** some young people form intense emotional attachments to AI chat characters, or receive harmful advice about self-harm, eating or relationships. Some platforms are not designed for children.
- **Harmful or inappropriate content** from tools without proper safety settings.
- **Misinformation:** convincing false content about health, news or people.
- **Over-reliance:** students outsourcing thinking, or using AI instead of asking a trusted adult for help.

#### 2. What teachers should do

1. **Treat AI incidents as safeguarding incidents.** Report concerns to your school's safeguarding lead, following your normal procedure. Don't investigate alone.
2. **Never share or keep abusive images,** even to show a colleague. Follow your school's and local authorities' guidance on handling them.
3. **Support the victim first.** Take it seriously, even if the image is "obviously fake".
4. **Know the reporting routes:** platforms' reporting tools, national hotlines, and services that help remove images of children (for example, the US National Center for Missing & Exploited Children's Take It Down service, and the UK's Report Remove service).
5. **Teach prevention:** consent, respect, the law, and what to do if it happens to you or a friend.

> **Changes often (last checked December 2026).** Laws on AI-generated intimate images and AI companions for children are changing quickly in many countries. For the current details, see [Australia’s eSafety Commissioner (guidance used internationally)](https://www.esafety.gov.au).

#### 3. Wellbeing and healthy use

Help students build healthy habits with AI: use it as a tool, not a friend; take breaks; talk to people about problems; know that AI can be wrong or harmful about health and feelings; and know where to get real help. Teachers can model this too, sharing how they use AI and when they choose not to.

#### 4. Protecting staff

Staff can be targeted by deepfakes or AI-generated abuse too. Schools should have a clear procedure, support for staff, and a plan to respond quickly, including contacting platforms to remove content.

#### 5. Ms Iyer responds to an incident

A Year 10 student tells Lucía that a fake image of her is being shared in a group chat. Lucía listens, reassures her that she did the right thing by telling someone, doesn't ask to see the image, and reports immediately to Ms Iyer. Ms Iyer follows the school's safeguarding procedure: supporting the student, involving parents, contacting the platform, using a removal service, and involving police as required by local law. The school later runs assemblies on consent and AI image abuse for every year group.

#### Your turn

1. Find your school's safeguarding procedure. Does it mention AI-generated images or deepfakes? Note any gaps for Module 6.
2. List three reporting routes in your country for harmful online content involving children.
3. Plan a 15-minute discussion with students about AI companions or AI image abuse, appropriate to their age.

#### Official pages to bookmark

- [eSafety Commissioner (Australia)](https://www.esafety.gov.au): online safety guidance for schools and families
- [NCMEC: Take It Down](https://takeitdown.ncmec.org): help removing intimate images of under-18s
- [Internet Watch Foundation](https://www.iwf.org.uk): reporting child sexual abuse imagery online
- [Childline: Report Remove (UK)](https://www.childline.org.uk/info-advice/bullying-abuse-safety/online-mobile-safety/remove-nude-image-shared-online/)`,
          lecture_notes: `#### Key points
- Risks: AI image abuse, deepfakes and impersonation, AI companions, harmful content, misinformation, over-reliance.
- Treat AI incidents as safeguarding incidents: report to the safeguarding lead; don't investigate alone.
- Never share or keep abusive images; support the victim first; know reporting and removal routes.
- Teach prevention and healthy habits; protect staff too.

#### Words to know
- **Safeguarding:** protecting children from harm and promoting their welfare.
- **Safeguarding lead:** the person responsible for child protection in a school.
- **AI companion:** a chatbot designed for ongoing, personal or emotional conversation.
- **Nudify tool:** an app that creates fake intimate images from ordinary photos.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_05_03',
          section_id: 'sec_ats_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of inclusion, safeguarding and wellbeing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_21',
              lesson_id: 'les_ats_05_03',
              question: 'Which is an appropriate use of AI to support a student with reading difficulties?',
              options: [
                'Using AI to diagnose the student’s learning difficulty',
                'Providing text-to-speech and a simplified version alongside the original',
                'Replacing all reading with AI summaries forever',
                'Uploading the student’s support plan to any free AI tool',
              ],
              position: 1,
            },
            {
              id: 'q_ats_22',
              lesson_id: 'les_ats_05_03',
              question: 'How can AI-supported homework widen inequality?',
              options: [
                'Teachers stop setting homework',
                'Homework becomes far too easy for every student, so nobody learns from it',
                'AI makes all students equally fast at finishing their work',
                'Students without devices, internet or paid tools are left behind',
              ],
              position: 2,
            },
            {
              id: 'q_ats_23',
              lesson_id: 'les_ats_05_03',
              question: 'A student reports a fake intimate image of them is being shared. What should the teacher do?',
              options: [
                'Reassure them and report to the safeguarding lead, without viewing the image',
                'Tell the student it doesn’t matter because it is fake and will soon be forgotten',
                'Investigate alone by questioning the whole class',
                'Ask to see the image first, to decide whether it is believable enough to report',
              ],
              position: 3,
            },
            {
              id: 'q_ats_24',
              lesson_id: 'les_ats_05_03',
              question: 'Why are AI companion chatbots a wellbeing concern for some young people?',
              options: [
                'They are always operated by teachers who read every message',
                'Some form intense attachments or get harmful advice from them',
                'They make students read too many books and spend less time outdoors',
                'They only work in school hours',
              ],
              position: 4,
            },
            {
              id: 'q_ats_25',
              lesson_id: 'les_ats_05_03',
              question: 'Which is a good way to communicate with families who speak different languages?',
              options: [
                'No messages at all, to avoid mistakes',
                'Long messages with technical terms, in the school’s language only',
                'Short, plain messages translated with AI and checked by a speaker where important',
                'Messages that include students’ support plans for context',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_06',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 6: School-wide AI',
      position: 7,
      lessons: [
        {
          id: 'les_ats_06_01',
          section_id: 'sec_ats_06',
          title: '6.1 Writing a school AI policy',
          type: 'article',
          summary: 'Twelve areas a policy should cover, making it work in practice, and using national and international guidance.',
          implementation_tip: 'Write a one-page summary for staff and a student version.',
          content: `### Writing a school AI policy

A school AI policy gives staff, students and families clear expectations and confidence. The best policies are short, practical, age-appropriate and reviewed often, because AI changes quickly.

#### 1. What a school AI policy should cover

1. **Purpose and principles:** why the school uses AI and the values guiding it (for example: human-centred, safe, fair, honest, transparent).
2. **Approved tools:** which tools may be used, by whom, for what, and how new tools are approved.
3. **Staff use:** what staff may use AI for (planning, resources, admin, feedback support) and what they must not do (put sensitive data into unapproved tools, let AI decide grades).
4. **Student use by age:** what students may use, at what ages, with what supervision.
5. **Assessment and academic integrity:** the AI use scale, acknowledgment, how suspected misuse is handled, and the school's position on detectors.
6. **Data protection:** what data may be used with which tools; links to the school's data protection policy.
7. **Safeguarding:** AI-related risks and how they're reported, linked to the safeguarding policy.
8. **Teaching AI literacy:** where and how it's taught.
9. **Training and support** for staff.
10. **Communication with families.**
11. **Roles and responsibilities:** who leads, who approves tools, who to ask.
12. **Review:** at least once a year, and whenever something significant changes.

#### 2. Making it work in practice

- **Keep it short.** Aim for a few pages, with a one-page summary for staff and a student version in age-appropriate language.
- **Use examples.** "You may ask AI to draft a worksheet on fractions. You may not paste a student's support plan into a general chatbot."
- **Link to existing policies** (data protection, safeguarding, assessment, behaviour) instead of repeating them.
- **Make the safe option easy:** provide approved tools and templates, so staff don't need workarounds.
- **Involve people:** teachers, support staff, students, families, governors or board members. A policy people helped write is a policy people follow.

#### 3. Using national and international guidance

Many governments and organisations publish guidance and templates you can adapt: UNESCO's guidance on generative AI in education, the Australian Framework for Generative AI in Schools, the UK Department for Education's guidance, and toolkits from education non-profits such as TeachAI. Check your own country's education ministry for local rules.

> **Changes often (last checked December 2026).** National education guidance on AI is updated regularly, and new regulations may affect schools. For the current details, see [the TeachAI toolkit, with sample policies](https://www.teachai.org/toolkit).

#### 4. Lucía's working group drafts a policy

The working group starts from the TeachAI toolkit and the Australian framework, then adapts them to the school's three campuses and to Spanish and EU law. They hold a student focus group (students ask for clear rules on every task and for teachers to be open about their own AI use) and a parent evening. The final policy is six pages, with a one-page staff summary, a student version for each age group, and a list of approved tools that Ms Iyer updates each term.

#### Your turn

1. Find your school's AI policy if it has one. Compare it with the twelve areas in section 1. What's missing?
2. If there's no policy, draft the outline: headings and one or two sentences under each.
3. Write a five-sentence student version for an age group you teach.

#### Official pages to bookmark

- [TeachAI: AI guidance for schools toolkit](https://www.teachai.org/toolkit): includes sample policy language
- [Australian Framework for Generative AI in Schools](https://www.education.gov.au/schooling/resources/australian-framework-generative-artificial-intelligence-ai-schools)
- [UNESCO: Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)
- [UK Department for Education: generative AI in education](https://www.gov.uk/government/publications/generative-artificial-intelligence-in-education)`,
          lecture_notes: `#### Key points
- Twelve areas: purpose, approved tools, staff use, student use by age, assessment, data protection, safeguarding, AI literacy, training, families, roles, review.
- Keep it short, with examples, summaries and student versions; link to existing policies.
- Make the safe option easy; involve staff, students, families and governors.
- Adapt national and international guidance; review at least yearly.

#### Words to know
- **Acceptable use:** what people may and may not do with a technology.
- **Governors or board:** the people who oversee a school's direction and policies.
- **Policy review:** a scheduled check that a policy is still right.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_06_02',
          section_id: 'sec_ats_06',
          title: '6.2 Leading change: training staff and working with families',
          type: 'article',
          summary: 'Effective training, pilots, workload, AI for administration, and working with families.',
          implementation_tip: 'Start training with problems teachers actually want solved.',
          content: `### Leading change: training staff and working with families

A policy on paper changes nothing. What matters is whether staff feel confident, students understand the rules, and families trust the school's approach.

#### 1. Training staff

Staff vary widely, from enthusiastic early adopters to people who've never opened an AI tool and some who are worried or opposed. Good professional development:

- **Starts with problems teachers care about:** "save time on resources", "give quicker feedback", not "learn about AI".
- **Is hands-on:** staff try approved tools on their own real tasks, with time to practise.
- **Covers the essentials for everyone:** data protection, academic integrity, safeguarding and the policy.
- **Uses peer champions:** teachers who share what works in their subject.
- **Respects choice:** teachers who prefer not to use AI for their own planning shouldn't be pressured, as long as they understand the policy and can support students.
- **Continues:** short regular sessions beat a single training day.

#### 2. Pilot, evaluate, then scale

Before rolling out a new tool or approach, run a small **pilot** with clear questions: Did it save time? Did quality improve? What problems came up? What did students think? Then decide whether to scale up, change course or stop. Be honest about results; some tools don't deliver.

#### 3. Workload: the honest test

AI should **reduce** workload. Watch for the opposite: new expectations ("now that you have AI, produce three versions of everything"), extra checking, or time spent learning tools that don't help. Leaders should protect any time saved for teaching and wellbeing.

#### 4. Using AI for school administration

Schools can use AI to help draft newsletters, policies, letters, meeting notes and report-comment structures. The same rules apply: approved tools, no sensitive data in general tools, human review, and honesty. Report comments in particular need care: AI can help with structure and wording, but comments must reflect what the teacher actually knows about the student.

#### 5. Working with families

- **Explain your approach** in plain language: how the school uses AI, how students may use it, how data is protected, and how integrity is handled.
- **Offer practical help:** an information evening or short guide on healthy AI use at home, age limits, and conversations to have with children.
- **Listen:** families have different views, cultures and concerns. Create a way for them to ask questions and give feedback.
- **Be consistent:** what you tell families should match what happens in classrooms.

> **Changes often (last checked December 2026).** Many education ministries and non-profits publish free guides on AI for parents and carers. For the current details, see [UNESCO’s guidance on generative AI in education](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research).

#### 6. The school's first year

Lucía's school runs monthly 30-minute "AI clinics" where teachers bring a real task. Two pilots run in the first term: an approved AI planning assistant (kept, after teachers report saving about two hours a week) and an AI marking tool (stopped, because teachers spent longer checking its scores than marking themselves). A parent guide in five languages explains the school's approach. At the end of the year, the working group reviews the policy using feedback from staff, students and families.

#### Your turn

1. Plan a 30-minute staff session on one AI use that would save time in your school, including the data protection rules.
2. Design a simple pilot: the question, who takes part, how long, and how you'll measure success.
3. Draft a one-page guide for families explaining your school's (or an imagined school's) approach to AI.

#### Official pages to bookmark

- [UNESCO: AI competency framework for teachers](https://www.unesco.org/en/articles/ai-competency-framework-teachers)
- [TeachAI: AI guidance for schools toolkit](https://www.teachai.org/toolkit)
- [Common Sense Media: AI risk assessments](https://www.commonsensemedia.org/ai-ratings): useful when choosing tools and advising families`,
          lecture_notes: `#### Key points
- Training: start with teachers' problems, hands-on, essentials for all, peer champions, respect choice, keep it going.
- Pilot, evaluate honestly, then scale, change or stop.
- AI should reduce workload; protect time saved.
- Administration: same rules; report comments must reflect real knowledge of the student.
- Families: explain, offer practical help, listen, be consistent.

#### Words to know
- **Professional development:** ongoing training for teachers.
- **Pilot:** a small, time-limited trial with clear questions.
- **Peer champion:** a colleague who supports others to adopt a new practice.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_06_03',
          section_id: 'sec_ats_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of school AI policy and leading change.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ats_26',
              lesson_id: 'les_ats_06_03',
              question: 'Which should a school AI policy include?',
              options: [
                'Students’ individual grades',
                'Rules for student use by age, linked to related policies',
                'A promise never to review or change the policy once it is written',
                'A permanent list of every AI app that will ever exist, updated by students',
              ],
              position: 1,
            },
            {
              id: 'q_ats_27',
              lesson_id: 'les_ats_06_03',
              question: 'Why involve students and families in writing an AI policy?',
              options: [
                'Because the law requires every family to write their own separate AI policy',
                'So the policy can be as long and detailed as possible',
                'To avoid involving teachers',
                'People are more likely to understand and follow a policy they helped shape',
              ],
              position: 2,
            },
            {
              id: 'q_ats_28',
              lesson_id: 'les_ats_06_03',
              question: 'What makes staff AI training most effective?',
              options: [
                'Requiring every teacher to use AI for everything',
                'A single long lecture about the history of AI',
                'Hands-on practice with approved tools on teachers’ real tasks',
                'Sending a link to a policy and nothing else',
              ],
              position: 3,
            },
            {
              id: 'q_ats_29',
              lesson_id: 'les_ats_06_03',
              question: 'A pilot of an AI marking tool shows teachers spend longer checking it than marking. What should the school do?',
              options: [
                'Stop or change the approach, based on the evidence',
                'Hide the results from staff so that the pilot looks successful',
                'Ask teachers to work longer hours',
                'Roll it out to every teacher anyway, since they will get faster with practice',
              ],
              position: 4,
            },
            {
              id: 'q_ats_30',
              lesson_id: 'les_ats_06_03',
              question: 'What is the key rule when using AI to help write report comments?',
              options: [
                'Every report in the class should use exactly the same comment',
                'AI should invent comments so that every report sounds positive and encouraging',
                'Students’ full records should be pasted into any tool',
                'Comments must reflect what the teacher actually knows about the student',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ats_07',
      course_id: 'crs_ai_for_teachers_27',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_ats_07_01',
          section_id: 'sec_ats_07',
          title: '7.1 Capstone: your AI toolkit for teaching',
          type: 'article',
          summary: 'Build a classroom or school AI toolkit: prompts, resources, assessment, feedback, AI literacy, integrity, inclusion and safety.',
          implementation_tip: 'Use no student personal data anywhere in your toolkit.',
          content: `### Capstone: your AI toolkit for teaching

Bring the course together by building a practical AI toolkit you'll actually use, for your own classroom or for your school.

#### 1. Choose your focus

- **Classroom toolkit:** for your own teaching (most teachers, teaching assistants and tutors).
- **School toolkit:** for leading AI across a department or school (leaders and working group members).

#### 2. What to produce (classroom toolkit)

1. **Context:** your subject, age group and the tools you're allowed to use (two or three sentences, no student names).
2. **A planning prompt template** using the six-part framework, and one lesson plan you created and checked with it, with notes on what you changed (Module 2).
3. **A differentiated resource** in three versions, with one support for multilingual learners (Module 2).
4. **An assessment:** ten questions across levels of thinking, a rubric, and one task redesigned for an AI world (Module 3).
5. **A feedback workflow:** a comment bank and the steps you'll follow, including how you protect data and keep marking decisions (Module 3).
6. **An AI literacy activity** for your students (Module 4).
7. **Task AI levels and a student acknowledgment template** (Module 4).
8. **An inclusion and safeguarding checklist** for your classroom (Module 5).
9. **Reflection** (200–300 words): what you'll use, what you won't, and how you'll know if it's helping.

**School toolkit:** replace parts 2 to 5 with a draft AI policy outline, a staff training session plan, a pilot plan and a family guide (Module 6), and keep parts 1 and 6 to 9.

> **Free route:** every part can be built with free AI assistants (using no student personal data), free official guidance linked in the course, and a free document app.

#### 3. Self-check rubric

| Area | Strong work |
|---|---|
| **Planning and resources** | Specific prompts; checked for accuracy, alignment, fit and representation |
| **Assessment and feedback** | Questions checked; rubric specific; marking decisions with the teacher |
| **Data protection** | No personal data in unapproved tools; anonymisation built into workflows |
| **Students and integrity** | Clear AI levels, acknowledgment, fair approach to suspected misuse |
| **Inclusion and safety** | Accessible alternatives, digital divide considered, safeguarding routes known |
| **Judgment** | Honest about what AI does and doesn't help with |

#### 4. Share it (optional)

Share one prompt template or activity (no student information) in the lesson's **Q&A** tab, and try one shared by another teacher.

#### Your turn

Build your toolkit. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Classroom toolkit: context, planning template and plan, differentiated resource, assessment, feedback workflow, AI literacy activity, AI levels and acknowledgment, inclusion and safeguarding checklist, reflection.
- School toolkit: policy outline, training plan, pilot plan and family guide instead of the classroom parts.
- No student personal data in any AI tool used for the capstone.

#### Your checklist
- Choose classroom or school focus.
- Build each part, checking against the rubric.
- Write your reflection.`,
          duration_seconds: 5400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ats_07_02',
          section_id: 'sec_ats_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: AI in education.** Generative AI predicts likely text: fluent, fast, sometimes wrong and biased. It drafts; teachers judge. Keep with teachers: knowing students, judgment, high-stakes decisions, relationships. Check age limits and approval; protect student data (anonymise, minimise, approved tools, never sensitive data); vet tools.

**Module 2: Planning and resources.** Objective first. Six-part prompt: role, class, objective, prior knowledge, constraints, output. Iterate. Four checks: accuracy, alignment, fit, representation. Differentiate the same content; check simplified meaning; translation as a bridge; Universal Design for Learning.

**Module 3: Assessment and feedback.** Formative vs summative. Questions across levels of thinking; check answers and distractors. Specific rubrics. Design for an AI world: process, personal and local, in-class parts, explicit AI use. Good feedback is specific, actionable, timely, focused and used. Teachers decide marks; AI at most a second reader.

**Module 4: Students and AI.** AI literacy: understand, use, evaluate, ethics, create; age-appropriate, often unplugged. Detectors are unreliable and biased; use AI levels on every task, acknowledgment, fair conversations.

**Module 5: Inclusion and wellbeing.** AI supports access; never diagnose; protect sensitive data; mind the digital divide. AI image abuse, deepfakes and AI companions are safeguarding issues: report to the safeguarding lead, never share images, support the victim.

**Module 6: School-wide AI.** A short, practical policy covering twelve areas, reviewed yearly. Training that's hands-on and continuing; pilots evaluated honestly; workload reduced; families informed and heard.

#### 2. Ten questions to test yourself

1. Why can AI produce confident but wrong answers?
2. Name four things that should stay with the teacher.
3. What are five safe habits for student data?
4. What are the six parts of a good planning prompt?
5. What are the four checks before using an AI-drafted plan?
6. Name four features of good feedback.
7. Why shouldn't AI detector scores be used as proof?
8. Describe an AI use scale with at least three levels.
9. What should a teacher do if a student reports AI image abuse?
10. Name eight areas a school AI policy should cover.

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: students' safety and learning, teacher judgment, data protection, fairness and honesty.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow your education ministry** and the official sources in this course; guidance is still changing.
- **Share what works** with colleagues.
- **Next steps at ReactJav:** [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering), [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use) and [AI Video and Content Creation](/courses/ai-video-and-content-creation).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations and data; planning and resources; assessment and feedback; AI literacy and integrity; inclusion and safeguarding; policy and leading change.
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
