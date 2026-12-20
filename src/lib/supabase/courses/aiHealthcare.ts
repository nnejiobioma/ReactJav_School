import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Healthcare Professionals. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_HEALTHCARE_COURSE: Course = {
  id: 'crs_ai_healthcare_47',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Healthcare Professionals',
  slug: 'ai-for-healthcare-professionals',
  description: 'Use AI in healthcare work safely, with patients at the centre. Understand where AI helps and where it is regulated as a medical device, use AI scribes and documentation tools with consent and careful review, draft letters, summaries and handovers, write clear patient information, respond well when patients bring AI advice, find and check clinical evidence, judge clinical decision support tools, protect patient data, watch for bias and automation bias, and bring AI into your team with good governance. For doctors, nurses, midwives, pharmacists, allied health professionals, practice managers and health students in any country. No coding. Ends with a safe AI plan for your team and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Intermediate',
  outcome_hook: 'Save time on paperwork and communication while keeping patients safe and their data private.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Safe Use of AI in Healthcare',
    'AI Scribes and Documentation',
    'Clinical Letters and Handovers',
    'Patient Communication',
    'Evidence Search and Appraisal',
    'Evaluating Clinical AI Tools',
    'Health Data Privacy',
    'Clinical AI Governance',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/ai-for-healthcare-professionals.svg',
  is_published: true,
  created_at: '2026-12-24T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_healthcare_47',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_ahc_00',
      course_id: 'crs_ai_healthcare_47',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_ahc_00_00',
          section_id: 'sec_ahc_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Find your organisation’s AI or digital health policy before Module 1.',
          content: `### Welcome to AI for Healthcare Professionals

Health workers in many countries spend a large share of their day on documentation, letters, messages and admin. AI can take on much of that, giving time back for patients. It can also explain conditions in plain language, summarise long records and help you find evidence.

Healthcare is also where AI mistakes can hurt people: a missed allergy in an AI-written note, a confident but wrong dose, a tool that works less well for some patients, or patient data pasted into the wrong app. This course teaches you to use AI so that **patients are safer, not just paperwork faster**.

It's for **doctors, nurses, midwives, pharmacists, allied health professionals, practice managers and health students**, in any country and any health system. No coding is needed.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not medical, legal or regulatory advice.** This course explains general ideas about using AI at work. It does not replace clinical guidelines, your professional regulator, your organisation's policies or local law. Clinical decisions stay with qualified professionals. All patients and cases in this course are made up.

![Where AI helps around patient care: documentation, letters and handovers, patient information, evidence search and admin, with a clinician responsible for every decision.](/lesson-images/ai-health/care-flow.svg)

#### 1. What you'll be able to do by the end

- Tell the difference between general AI tools and regulated medical devices.
- Use AI scribes and documentation tools with consent, and review notes properly.
- Draft letters, summaries and handovers with AI and check every clinical detail.
- Write clear patient information and respond well when patients bring AI advice.
- Find and check clinical evidence, and judge clinical AI tools before trusting them.
- Protect patient data, watch for bias, and bring AI into your team safely.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Working or studying in healthcare; no coding |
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

**A running example.** You'll follow *Grace*, a made-up nurse manager at a district hospital in Accra, and *Dr Arjun*, a made-up family doctor at a small clinic in Melbourne. Every patient in the course is invented.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | Where AI helps in healthcare; safety, ethics and regulation | About 2 hours |
| **2. Documentation** | AI scribes and clinical notes; letters, summaries and handovers | About 2 hours |
| **3. Patients** | Patient information; when patients use AI | About 2 hours |
| **4. Clinical knowledge** | Evidence with AI; clinical decision support tools | About 2 hours |
| **5. Data and fairness** | Patient data and privacy; bias, equity and monitoring | About 2 hours |
| **6. Practice** | Operations and admin; bringing AI into your team | About 2 hours |
| **7. Capstone and final test** | Your safe AI plan, then revision | About 2 hours |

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
- **Made-up or fully de-identified practice material only.** Never paste real patient information into a tool your organisation hasn't approved for it.
- Your organisation's **AI or digital health policy**, if it has one.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** the clinician is responsible for every decision; check every clinical detail an AI writes; use only approved tools for patient data; tell patients when AI is involved in their care where your rules require it; and report AI-related incidents like any other safety incident.

#### 6. Related ReactJav courses

- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): the rules behind safe AI.
- [AI for Students and Researchers](/courses/ai-for-students-and-researchers): searching and checking the literature.
- [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals): how AI accuracy is measured.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- AI can reduce documentation and admin, explain conditions and help find evidence.
- In healthcare its mistakes can harm patients, so safety comes before speed.
- For clinicians, managers and health students in any country; no coding.
- Golden rules: clinician responsible; check every detail; approved tools only; tell patients where required; report incidents.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Find your organisation's AI or digital health policy.
- Find out which AI tools are approved for patient information.
- Prepare made-up cases for practice.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ahc_00_01',
          section_id: 'sec_ahc_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_pre_1',
              lesson_id: 'les_ahc_00_01',
              question: 'Who is responsible for a clinical note drafted by an AI scribe?',
              options: [
                'The clinician who reviews and signs it',
                'The company that sells the AI scribe software',
                'Nobody, because the software wrote the note',
                'The patient, who agreed',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_pre_2',
              lesson_id: 'les_ahc_00_01',
              question: 'A general AI chatbot suggests a medicine dose. What should you do?',
              options: [
                'Use it, because chatbots are trained on medical books',
                'Use it if the chatbot sounds confident about it',
                'Check it against an approved reference before any use',
                'Halve the dose to stay on the safe side',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_pre_3',
              lesson_id: 'les_ahc_00_01',
              question: 'Software that diagnoses disease from scans is often regulated as what?',
              options: [
                'An office tool',
                'A research project that needs no approval',
                'A personal app chosen freely by each clinician',
                'A medical device',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_pre_4',
              lesson_id: 'les_ahc_00_01',
              question: 'Where can you paste a real patient’s notes for AI help?',
              options: [
                'Only into tools approved for patient data',
                'Any free chatbot, as long as you delete the chat',
                'A personal account, if you remove the patient’s name',
                'Anywhere, because clinicians have a right to help',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_pre_5',
              lesson_id: 'les_ahc_00_01',
              question: 'What is automation bias?',
              options: [
                'A delay caused by slow hospital software',
                'A rule that every task must be automated',
                'Trusting a computer’s suggestion too much and missing errors',
                'A computer that prefers some hospitals over others',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_ahc_pre_6',
              lesson_id: 'les_ahc_00_01',
              question: 'A patient arrives with advice from an AI chatbot. What is the best first response?',
              options: [
                'Tell them never to use AI for health again',
                'Listen, take it seriously and discuss it together',
                'Ignore it and continue with your usual plan',
                'Accept the advice because they researched it',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_ahc_pre_7',
              lesson_id: 'les_ahc_00_01',
              question: 'Why test an AI tool on your own patient population?',
              options: [
                'Because vendors are not allowed to test their tools',
                'It may perform differently from where it was developed',
                'Because every AI tool works the same everywhere',
                'Only to find out how fast the tool responds',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_ahc_pre_8',
              lesson_id: 'les_ahc_00_01',
              question: 'What should happen when an AI tool contributes to a near miss?',
              options: [
                'Delete the tool from your own computer only',
                'Keep quiet, because no patient was actually harmed',
                'Tell the vendor on social media straight away',
                'Report it through your usual safety reporting system',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_01',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_ahc_01_01',
          section_id: 'sec_ahc_01',
          title: '1.1 Where AI helps in healthcare',
          type: 'article',
          summary: 'Kinds of healthcare AI, good uses, limits and common failure modes.',
          implementation_tip: 'The closer to diagnosis and treatment, the stricter the rules.',
          content: `### Where AI helps in healthcare

"AI in healthcare" covers very different things, from a chatbot that drafts a letter to software that reads a chest X-ray. Knowing which kind you're dealing with tells you how careful you need to be.

#### 1. Kinds of AI you'll meet

- **General AI assistants:** draft text, summarise, explain, translate. Not designed or approved for clinical decisions.
- **Documentation tools:** AI scribes that listen to consultations and draft notes; tools that summarise records.
- **Clinical decision support:** risk scores, alerts, diagnostic suggestions, some of them AI-based.
- **AI medical devices:** software that detects, diagnoses or recommends treatment, usually regulated (for example reading scans or ECGs).
- **Operational AI:** scheduling, bed management, coding, demand forecasting.

#### 2. Where general AI helps most

- Drafting letters, summaries and patient information **for you to check**.
- Summarising long documents and guidelines you then read.
- Explaining unfamiliar terms; preparing teaching material.
- Admin: emails, rotas, meeting notes, policies.

![Layers of AI in healthcare from lowest to highest clinical risk: admin and operations, general writing help, documentation tools, decision support, and regulated diagnostic devices.](/lesson-images/ai-health/ai-kinds.svg)

#### 3. Where general AI must not be relied on

- **Diagnosis and treatment decisions**, including doses, without checking approved sources.
- **Anything you can't verify** quickly against the record or a reference.
- **Urgent situations** where an error could cause immediate harm.

#### 4. Common failure modes

Invented facts ("hallucinations"), omissions, mixing up left and right or similar drug names, outdated guidance, and wording that sounds more certain than the evidence.

![A static matrix of AI uses by clinical risk and ease of checking: admin emails are low risk and easy to check; patient leaflets are higher risk but checkable; triage advice is high risk and hard to check; diagnosis from a general chatbot should be avoided.](/lesson-images/ai-health/use-matrix.svg)

> **Changes often (last checked December 2026).** Healthcare AI products and their approvals change often. For the current details, see [the WHO guidance on AI for health and your regulator’s pages](https://www.who.int/publications/i/item/9789240029200).

#### 5. Grace's first steps

Grace's hospital approves an AI assistant for non-clinical work. She uses it to draft rota emails, meeting minutes and a training handout on hand hygiene, which she checks against the hospital's policy. She doesn't use it for anything about individual patients.

#### Your turn

1. List ten tasks from your working week.
2. Mark each by clinical risk and how easy it is to check.
3. Choose two low-risk tasks to try with AI using made-up material.
4. Note which tools your organisation approves.

> **Free route:** a free AI assistant and made-up material are enough for practice.

#### Official pages to bookmark

- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)
- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [US FDA: AI-enabled medical devices](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices)`,
          lecture_notes: `#### Key points
- AI in healthcare ranges from writing help to regulated diagnostic devices.
- General AI suits drafting, summarising, explaining and admin, with checking.
- Don't rely on it for diagnosis, dosing or anything you can't verify.
- Watch for invented facts, omissions, mix-ups and false certainty.

#### Words to know
- **Clinical decision support:** tools that help clinicians make decisions.
- **Medical device software:** software intended for diagnosis or treatment, often regulated.
- **Hallucination:** confident but false AI output.
- **Omission:** something important left out.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ahc_01_02',
          section_id: 'sec_ahc_01',
          title: '1.2 Safety, ethics and regulation',
          type: 'article',
          summary: 'Accountability, medical device rules, WHO principles, consent and the EU AI Act.',
          implementation_tip: 'If you sign it, you own it.',
          content: `### Safety, ethics and regulation

Healthcare has long-standing principles: do no harm, respect autonomy, protect confidentiality, act fairly. AI doesn't change them; it adds new ways to break them.

#### 1. Accountability

Professional regulators in many countries are clear: **clinicians remain accountable** for the care they give, whatever tools they use. If you sign it, act on it or send it, you own it.

#### 2. Regulation of medical devices

Software intended to diagnose, prevent, monitor or treat disease is often regulated as a medical device (for example by the FDA in the US, under the EU Medical Device Regulation, and by national regulators elsewhere). Using a general chatbot for those purposes sidesteps the testing that regulation requires.

#### 3. WHO principles

The World Health Organization's guidance on AI for health highlights principles including protecting autonomy, promoting safety and well-being, transparency, accountability, inclusiveness and equity, and sustainability.

![Six principles for AI in health, based on WHO guidance: protect autonomy, promote safety, ensure transparency, foster accountability, ensure equity, and promote sustainable AI.](/lesson-images/ai-health/principles.svg)

#### 4. Consent and transparency

Patients should know when AI plays a meaningful part in their care, such as an AI scribe recording a consultation or an AI tool informing a decision. Local rules on consent and recording vary; follow your organisation's policy.

#### 5. The EU AI Act and other laws

Many AI medical devices count as **high-risk** under the EU AI Act, adding duties for providers and deployers. Other countries have their own rules. Your organisation's governance team should know which apply.

![A static safety check before using an AI tool clinically: intended purpose, regulatory status, local approval, evidence for your patients, consent process, and one flag that no incident reporting route has been agreed.](/lesson-images/ai-health/safety-check.svg)

> **Changes often (last checked December 2026).** Medical device and AI regulations are evolving in many countries. For the current details, see [the WHO guidance, the US FDA and the European Commission’s AI pages](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 6. Dr Arjun's question

A vendor offers Dr Arjun an app that suggests diagnoses from symptoms. He asks: is it a regulated device for this purpose? What evidence shows it works for patients like his? Who is liable? The vendor can't answer clearly, so he declines.

#### Your turn

1. Find your regulator's statement on AI (if any).
2. Check whether a tool you've heard of is a regulated device.
3. Read your organisation's consent policy for recording consultations.
4. Write down who you'd report an AI-related incident to.

> **Free route:** regulator and WHO guidance is free to read.

#### Official pages to bookmark

- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)
- [US FDA: AI-enabled medical devices](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices)
- [European Commission: AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [NICE evidence standards framework for digital health technologies](https://www.nice.org.uk/corporate/ecd7)`,
          lecture_notes: `#### Key points
- Clinicians remain accountable for care, whatever tools they use.
- Software for diagnosis or treatment is often a regulated medical device.
- WHO principles: autonomy, safety, transparency, accountability, equity, sustainability.
- Tell patients about meaningful AI involvement; follow consent rules.
- Many AI medical devices are high-risk under the EU AI Act.

#### Words to know
- **Accountability:** being answerable for decisions and outcomes.
- **Intended purpose:** what a product is designed and approved to do.
- **High-risk AI system:** a category with extra legal duties under the EU AI Act.
- **Governance:** the structures that approve and oversee tools.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_01_03',
          section_id: 'sec_ahc_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in healthcare and its rules.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_01',
              lesson_id: 'les_ahc_01_03',
              question: 'Which task suits a general AI assistant best?',
              options: [
                'Choosing a medicine dose for a child on the ward',
                'Drafting a staff rota email for you to check',
                'Deciding a patient’s diagnosis',
                'Triaging emergency calls without human review',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_02',
              lesson_id: 'les_ahc_01_03',
              question: 'Software intended to diagnose disease is often what?',
              options: [
                'Approved automatically once it is sold online',
                'Exempt if it is used by doctors rather than patients',
                'Regulated as a medical device',
                'Free from any rules because it is only software',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_03',
              lesson_id: 'les_ahc_01_03',
              question: 'Who is accountable for care when an AI tool was used?',
              options: [
                'The hospital IT team that installed the tool',
                'The clinician providing the care',
                'The AI vendor, in every case and every country',
                'No one, if the tool was approved by a regulator',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_04',
              lesson_id: 'les_ahc_01_03',
              question: 'Which is one of the WHO principles for AI in health?',
              options: [
                'Speed first',
                'Replacing clinicians wherever possible',
                'Keeping AI use secret from patients',
                'Inclusiveness and equity',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_05',
              lesson_id: 'les_ahc_01_03',
              question: 'An AI scribe will record a consultation. What should the patient be told?',
              options: [
                'That AI is being used, following local consent rules',
                'Nothing, because the recording is deleted later',
                'Only if they ask whether anything is recorded',
                'That it is a normal phone call recording',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_02',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 2: Documentation',
      position: 3,
      lessons: [
        {
          id: 'les_ahc_02_01',
          section_id: 'sec_ahc_02',
          title: '2.1 AI scribes and clinical notes',
          type: 'article',
          summary: 'Consent, reviewing drafts, common errors and when not to record.',
          implementation_tip: 'Read every note in full before signing.',
          content: `### AI scribes and clinical notes

AI scribes (sometimes called ambient voice technology) listen to a consultation and draft a structured note. Clinicians using them often report less time typing and more attention on the patient. But the note is part of the medical record, and you're signing it.

#### 1. Before the consultation

- Use only a tool **approved** by your organisation.
- **Tell the patient** and get consent as your policy requires; offer to switch it off.
- Think about **who else** is in the room (interpreters, family) and sensitive topics.

#### 2. Reviewing the draft

Read the whole note before signing. Common AI scribe errors:

- **Omissions:** a symptom, allergy or safety-netting advice left out.
- **Additions:** something said in passing recorded as a finding, or a "fact" never said.
- **Mix-ups:** left and right, similar-sounding drugs, doses, times, who said what.
- **Overconfident wording:** "patient denies chest pain" when it wasn't asked.

![The AI scribe workflow: approved tool, patient told and consents, consultation, clinician reviews the full draft, and signs only when correct.](/lesson-images/ai-health/scribe-flow.svg)

#### 3. Fixing and learning

Correct errors before signing. Keep a note of the types of errors you find and share them with your team or the tool's governance group, so patterns are spotted.

#### 4. When not to use it

Some situations need more care or no recording: safeguarding concerns, highly sensitive disclosures, or when the patient declines. Your policy should say.

![A static review of an AI scribe draft: presenting complaint correct, an allergy to penicillin missing from the draft, side recorded as left knee when it was right knee, plan correct, and safety-netting advice added by the clinician.](/lesson-images/ai-health/scribe-review.svg)

> **Changes often (last checked December 2026).** AI scribe products and national guidance on them are developing quickly. For the current details, see [your regulator’s guidance and the NICE evidence standards framework](https://www.nice.org.uk/corporate/ecd7).

#### 5. Dr Arjun's scribe

Dr Arjun's clinic pilots an approved AI scribe. In the first week he finds two missing allergies and one wrong side in 60 notes. He now reads every note in full, checks allergies and laterality first, and reports error patterns to the pilot lead.

#### Your turn

1. Read your organisation's policy on AI scribes (or recording consultations).
2. Write a short script to explain an AI scribe to a patient.
3. Create a made-up draft note with three errors and ask a colleague to find them.
4. Write your personal review checklist.

> **Free route:** a policy and a made-up note are enough for this practice.

#### Official pages to bookmark

- [NICE evidence standards framework for digital health technologies](https://www.nice.org.uk/corporate/ecd7)
- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [US HHS: HIPAA for professionals](https://www.hhs.gov/hipaa/index.html)`,
          lecture_notes: `#### Key points
- Use approved scribes only; tell patients and follow consent rules.
- Read every draft in full: omissions, additions, mix-ups, overconfident wording.
- Correct before signing; share error patterns.
- Some situations need no recording.

#### Words to know
- **AI scribe:** a tool that drafts notes from a recorded consultation.
- **Laterality:** left or right side of the body.
- **Safety-netting:** advice on what to do if things get worse.
- **Medical record:** the legal record of a patient's care.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_02_02',
          section_id: 'sec_ahc_02',
          title: '2.2 Letters, summaries and handovers',
          type: 'article',
          summary: 'Drafting from the record, high-risk details, SBAR and patient copies.',
          implementation_tip: 'Check medicines, allergies, results and actions.',
          content: `### Letters, summaries and handovers

Referral letters, discharge summaries and handovers move information between clinicians. Errors in them can follow a patient for years. AI can draft them quickly from the record; you make sure they're right.

#### 1. Drafting from the record

Give the AI only the information it needs from an approved system, and a clear structure. For example, for a referral: reason for referral, relevant history, medications and allergies, examination and results, what you're asking for, and urgency.

#### 2. Check the high-risk details

- **Medicines:** names, doses, frequencies, changes, stopped drugs.
- **Allergies and alerts.**
- **Results and dates.**
- **Follow-up actions** and who is responsible.
- **Diagnoses** stated as certain when they're provisional.

![Layers of a safe AI-assisted clinical letter: data from the approved record, a clear structure, an AI draft, clinician checks of medicines, allergies, results and actions, and sign-off.](/lesson-images/ai-health/letter-layers.svg)

#### 3. Handovers

Structured handover formats such as SBAR (Situation, Background, Assessment, Recommendation) work well with AI. AI can turn notes into an SBAR draft; the handing-over clinician checks it and speaks to the receiving clinician for anything urgent.

#### 4. Patient copies

Many systems send copies of letters to patients. Ask AI to draft a plain-language version, then check it matches the clinical letter.

![A static chat where a nurse asks AI to turn shift notes into an SBAR handover; the draft lists situation, background, assessment and recommendation, and the nurse corrects the time of the last observation.](/lesson-images/ai-health/sbar-chat.svg)

> **Changes often (last checked December 2026).** Electronic record systems are adding AI drafting features frequently. For the current details, see [your record system’s documentation and local guidance](https://www.who.int/publications/i/item/9789240084759).

#### 5. Grace's discharge summaries

Grace's ward pilots AI-drafted discharge summaries. A medicines check finds one stopped drug listed as continued. The team adds a rule: a pharmacist or senior nurse checks medicines on every AI-drafted summary.

#### Your turn

1. Choose a letter type you write often.
2. Write a structure for it.
3. Draft one with AI from a made-up case.
4. Check medicines, allergies, results, actions and certainty, and note errors.

> **Free route:** a free AI assistant and made-up cases are enough.

#### Official pages to bookmark

- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [MedlinePlus (plain-language health information)](https://medlineplus.gov)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Draft letters from approved record data with a clear structure.
- Check medicines, allergies, results, actions and certainty of diagnoses.
- SBAR suits AI-drafted handovers; speak directly about urgent issues.
- Check plain-language patient copies match the clinical letter.

#### Words to know
- **Discharge summary:** a letter summarising a hospital stay.
- **SBAR:** Situation, Background, Assessment, Recommendation.
- **Provisional diagnosis:** a working diagnosis not yet confirmed.
- **Medicines reconciliation:** checking a patient's medicine list is accurate.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_02_03',
          section_id: 'sec_ahc_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI-assisted documentation.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_06',
              lesson_id: 'les_ahc_02_03',
              question: 'What should happen before an AI scribe records a consultation?',
              options: [
                'The vendor is told which patient is attending',
                'The patient is told and consent follows local policy',
                'The patient signs a form after the consultation',
                'Nothing, because the AI deletes the audio later',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_07',
              lesson_id: 'les_ahc_02_03',
              question: 'An AI scribe note says “left knee” but it was the right. What kind of error is this?',
              options: [
                'A formatting problem with no clinical importance',
                'A typo',
                'A normal difference that can be ignored safely',
                'A laterality mix-up',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_08',
              lesson_id: 'les_ahc_02_03',
              question: 'Which detail in an AI-drafted letter needs the closest check?',
              options: [
                'Medicines, doses and allergies',
                'The order of paragraphs in the letter',
                'The greeting',
                'The font and letter heading layout',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_09',
              lesson_id: 'les_ahc_02_03',
              question: 'What does SBAR stand for?',
              options: [
                'Situation, Background, Assessment, Recommendation',
                'Symptoms, Bloods, Allergies, Referral',
                'Safety, Billing, Admission, Release',
                'Staff, Beds, Appointments, Rotas',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_10',
              lesson_id: 'les_ahc_02_03',
              question: 'You find error patterns in AI scribe notes. What should you do?',
              options: [
                'Post them on social media to warn other clinics',
                'Keep them private to protect the vendor’s reputation',
                'Share them with your team or governance group',
                'Stop reading the notes because errors are expected',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_03',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 3: Patients',
      position: 4,
      lessons: [
        {
          id: 'les_ahc_03_01',
          section_id: 'sec_ahc_03',
          title: '3.1 Patient information and communication',
          type: 'article',
          summary: 'Plain language, approved sources, translation, teach-back and tone.',
          implementation_tip: 'Keep every safety warning.',
          content: `### Patient information and communication

Clear information helps patients understand their condition, take medicines correctly and know when to seek help. AI is good at plain language; you make sure it's accurate, appropriate and kind.

#### 1. Plain language

Ask AI to rewrite information at a reading level most people can manage: short sentences, everyday words, one idea at a time. Check that simplification hasn't changed the meaning or lost safety advice.

\`\`\`text
Rewrite this made-up leaflet on starting a blood thinner for adults
with limited reading skills. Short sentences, everyday words. Keep
every safety warning. Add a "When to get help urgently" section using
only the warnings in the original.
\`\`\`

#### 2. Accuracy and sources

Base patient information on approved sources: your organisation's leaflets, national guidance, or trusted public sites. Don't let AI add facts you haven't checked.

![Five steps for AI-assisted patient information: start from an approved source, ask for plain language, check accuracy and safety advice, test with patients, and approve and date it.](/lesson-images/ai-health/leaflet-flow.svg)

#### 3. Languages

AI translation can help where professional translation isn't available, but medical translation errors can be dangerous. Use professional interpreters and translators for consent and important information; have translations checked by a qualified speaker where possible.

#### 4. Teach-back

Whatever you give patients, check understanding: ask them to explain in their own words. AI can help you prepare teach-back questions.

#### 5. Tone and dignity

Check AI drafts for tone: respectful, non-judgemental, culturally appropriate. Avoid language that blames patients.

![A static comparison of a dense clinical sentence and an AI plain-language version, with a reviewer note that a safety warning about bleeding was kept.](/lesson-images/ai-health/plain-language.svg)

> **Changes often (last checked December 2026).** Plain-language guidance and translation tools keep improving. For the current details, see [MedlinePlus and your national health information service](https://medlineplus.gov).

#### 6. Grace's leaflets

Grace's team rewrites five ward leaflets with AI into plain English and Twi. A nurse who speaks Twi corrects two medical terms. Patients in a small test say the new versions are much easier to follow.

#### Your turn

1. Choose a leaflet or instruction you give often.
2. Ask AI for a plain-language version keeping every safety warning.
3. Check accuracy and tone.
4. Write three teach-back questions.

> **Free route:** a free AI assistant and public leaflets are enough.

#### Official pages to bookmark

- [MedlinePlus (plain-language health information)](https://medlineplus.gov)
- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Plain language: short sentences, everyday words, safety advice kept.
- Base information on approved sources; no unchecked facts.
- Use professional interpreters for important information; check AI translations.
- Use teach-back; check tone and dignity.

#### Words to know
- **Plain language:** writing most people understand the first time.
- **Teach-back:** asking patients to explain information back.
- **Health literacy:** ability to find, understand and use health information.
- **Interpreter:** a professional who translates speech.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_03_02',
          section_id: 'sec_ahc_03',
          title: '3.2 When patients use AI',
          type: 'article',
          summary: 'Responding with curiosity, explaining, safety-netting, privacy and patient-facing AI.',
          implementation_tip: 'Curious, not dismissive.',
          content: `### When patients use AI

Many patients now ask AI chatbots about symptoms, results and treatments before or after seeing you. Some arrive well informed; some arrive worried or misinformed. Your response shapes their trust.

#### 1. Respond with curiosity

Ask what they found and what it made them think or worry about. Acknowledge the effort. Dismissing it ("don't use AI") tends to damage trust and doesn't stop them.

#### 2. Correct gently and explain

Where the AI was wrong or doesn't fit their situation, explain why in plain language. Often the issue is missing context: the chatbot didn't know their history, examination or tests.

![A cycle for responding to patients who used AI: ask what they found, acknowledge, explain what fits and what doesn’t, agree a plan together, and point to trusted sources.](/lesson-images/ai-health/patient-ai-cycle.svg)

#### 3. Safety-netting

Patients may rely on AI between visits. Give clear advice on when to seek urgent help, and suggest trusted sources for further reading.

#### 4. Privacy advice

Patients may paste their records or photos into AI apps. Without lecturing, you can mention that some apps store data and suggest they check privacy settings.

#### 5. Patient-facing AI from your service

If your service offers a chatbot or symptom checker, it should be approved for that purpose, make clear it's AI, explain its limits, and route urgent symptoms to people quickly.

![A static consultation where a patient says an AI chatbot told them their headaches might be a brain tumour; the clinician asks what worried them, explains why the pattern fits tension headaches, and gives safety-netting advice.](/lesson-images/ai-health/consult-chat.svg)

> **Changes often (last checked December 2026).** Consumer health AI apps and their features change constantly. For the current details, see [MedlinePlus and WHO guidance on large multi-modal models](https://www.who.int/publications/i/item/9789240084759).

#### 6. Dr Arjun's patients

Dr Arjun adds a line to his consultations: "Have you looked anything up, or asked an AI?" Patients often say yes with relief, and the conversation becomes more open.

#### Your turn

1. Write how you'll ask patients about AI use.
2. Practise responding to a made-up worried patient.
3. List trusted sources to recommend.
4. Check your service's patient-facing AI tools (if any) for labels and urgent routes.

> **Free route:** trusted public health sites are free.

#### Official pages to bookmark

- [MedlinePlus (plain-language health information)](https://medlineplus.gov)
- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)`,
          lecture_notes: `#### Key points
- Respond to patients' AI use with curiosity, not dismissal.
- Explain what fits and what doesn't; AI lacked their context.
- Safety-net clearly; recommend trusted sources.
- Gentle privacy advice; patient-facing AI must be labelled, limited and route urgent cases.

#### Words to know
- **Symptom checker:** a tool that suggests possible causes of symptoms.
- **Misinformation:** false or misleading information.
- **Shared decision-making:** clinician and patient deciding together.
- **Trusted source:** reliable, reviewed health information.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_03_03',
          section_id: 'sec_ahc_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI and patient communication.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_11',
              lesson_id: 'les_ahc_03_03',
              question: 'What must an AI plain-language rewrite keep?',
              options: [
                'Only the first paragraph of the original leaflet',
                'The original’s long medical terms and abbreviations',
                'Every safety warning from the original',
                'The exact length of the original document',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_12',
              lesson_id: 'les_ahc_03_03',
              question: 'What should be used for consent conversations in another language?',
              options: [
                'A professional interpreter',
                'A child',
                'A free AI translation app with no checking at all',
                'Gestures and pictures without any interpreter',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_13',
              lesson_id: 'les_ahc_03_03',
              question: 'What is teach-back?',
              options: [
                'Teaching patients how to use an AI chatbot at home',
                'Giving the patient the same leaflet twice',
                'Asking patients to explain information in their own words',
                'Reading the leaflet aloud quickly to the patient',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_14',
              lesson_id: 'les_ahc_03_03',
              question: 'A patient brings worrying AI advice. What is the best start?',
              options: [
                'Agree with the AI to avoid upsetting the patient',
                'Ignore it and move on to the examination',
                'Tell them firmly that AI is always wrong about health',
                'Ask what they found and what worried them',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_15',
              lesson_id: 'les_ahc_03_03',
              question: 'What must a service’s patient-facing chatbot do?',
              options: [
                'Pretend to be a named nurse to reassure patients',
                'Say it is AI, explain limits and route urgent symptoms',
                'Collect as much personal data as it possibly can',
                'Give diagnoses without suggesting any follow-up',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_04',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 4: Clinical knowledge',
      position: 5,
      lessons: [
        {
          id: 'les_ahc_04_01',
          section_id: 'sec_ahc_04',
          title: '4.1 Finding and checking evidence with AI',
          type: 'article',
          summary: 'PICO questions, trusted sources, checking sources, doses and appraisal.',
          implementation_tip: 'Sources, not chatbots, are evidence.',
          content: `### Finding and checking evidence with AI

Clinical questions come up all day. AI can help you frame them, find guidance and research, and summarise what you find. But general chatbots can invent references, misquote guidelines and miss updates. Evidence comes from sources; AI helps you reach them.

#### 1. Frame the question

The PICO format helps: **P**atient or population, **I**ntervention, **C**omparison, **O**utcome. AI can turn a vague question into PICO and suggest search terms.

\`\`\`text
Turn this into a PICO question and suggest PubMed search terms:
"Does early mobilisation after hip surgery in older adults reduce
delirium?" Don't cite any studies; I'll search myself.
\`\`\`

#### 2. Go to trusted sources first

- **Clinical guidelines** from national bodies and professional societies.
- **Systematic reviews** (for example the Cochrane Library).
- **Your organisation's protocols and formulary.**
- **PubMed** and other databases for primary research.

#### 3. Using AI with sources

Tools that search and link to sources are more useful than chatbots answering from memory. Still open each source and check it says what's claimed, is current, and applies to your patient.

![An evidence cycle: frame a PICO question, search guidelines and reviews, read the sources, check they apply to your patient, and decide with the patient.](/lesson-images/ai-health/evidence-cycle.svg)

#### 4. Doses and drug information

Never take a dose, interaction or contraindication from a general chatbot without checking an approved reference (your formulary, a national drug reference, or a pharmacist). Children, older adults, kidney or liver problems, pregnancy and breastfeeding need special care.

#### 5. Appraisal

AI can walk you through an appraisal checklist for a study (design, size, bias, relevance), and reporting guidelines from the EQUATOR Network describe what good studies report. You make the judgement.

![A static evidence check: a guideline found and current, a Cochrane review found, a chatbot-suggested trial flagged as not found in PubMed, a dose checked against the formulary, and applicability to the patient confirmed.](/lesson-images/ai-health/evidence-check.svg)

> **Changes often (last checked December 2026).** Evidence tools, guidelines and AI search products are updated continuously. For the current details, see [PubMed, the Cochrane Library and your national guideline body](https://www.cochranelibrary.com).

#### 6. Grace's question

Grace's team asks whether early mobilisation reduces delirium. AI turns it into PICO and suggests search terms. They find a national guideline and a systematic review, read them, and update their ward protocol, citing the actual sources.

#### Your turn

1. Turn a real clinical question into PICO with AI.
2. Search a guideline source and PubMed.
3. Read one source and check it applies.
4. Check one drug detail in an approved reference.

> **Free route:** PubMed, many guidelines and Cochrane abstracts are free.

#### Official pages to bookmark

- [PubMed](https://pubmed.ncbi.nlm.nih.gov)
- [Cochrane Library](https://www.cochranelibrary.com)
- [EQUATOR Network (reporting guidelines)](https://www.equator-network.org)`,
          lecture_notes: `#### Key points
- Frame questions with PICO; AI suggests terms, not citations.
- Trusted sources: guidelines, systematic reviews, protocols, databases.
- Open and check every source; confirm it applies.
- Check doses and interactions in approved references.
- AI can guide appraisal; you judge.

#### Words to know
- **PICO:** Population, Intervention, Comparison, Outcome.
- **Systematic review:** a structured summary of all relevant studies.
- **Formulary:** an approved list of medicines with guidance.
- **Contraindication:** a reason not to use a treatment.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_04_02',
          section_id: 'sec_ahc_04',
          title: '4.2 Clinical decision support and AI tools',
          type: 'article',
          summary: 'Six questions for any tool, alerts, automation bias and alert fatigue.',
          implementation_tip: 'Treat AI as a second opinion.',
          content: `### Clinical decision support and AI tools

AI-based clinical tools (risk scores, image readers, sepsis alerts, triage tools) can help, but they can also mislead. Before trusting one, ask how it was tested, on whom, and how it fails.

#### 1. Questions to ask about any clinical AI tool

- **Intended purpose:** what exactly is it for, and for which patients?
- **Regulatory status** for that purpose.
- **Evidence:** external validation, ideally prospective, in settings like yours.
- **Performance:** sensitivity, specificity, false alarms, and how it compares with current practice.
- **Subgroups:** does it work equally well across ages, sexes, ethnic groups and skin tones?
- **Monitoring:** how will performance be tracked after go-live?

#### 2. Sensitivity, specificity and alarms

A tool that flags many patients catches more cases but causes **alert fatigue**; one that flags few misses cases. Ask how many alerts per day it would produce on your unit.

![A bar chart of made-up daily alerts from a sepsis tool on a 30-bed ward at three threshold settings: 42, 18 and 6 alerts per day.](/lesson-images/ai-health/alert-bars.svg)

#### 3. Automation bias

People tend to over-trust computer suggestions, especially when busy. Defences: think before looking at the suggestion where possible, treat suggestions as a second opinion, and question results that don't fit the clinical picture.

#### 4. The reverse: ignoring the tool

Alert fatigue can cause people to dismiss correct warnings. Good design (fewer, better alerts) and feedback help.

![A static vendor evaluation: intended purpose stated, regulatory clearance for that purpose, external validation in one country only flagged, subgroup performance reported, and monitoring plan agreed.](/lesson-images/ai-health/vendor-questions.svg)

> **Changes often (last checked December 2026).** Clinical AI products, approvals and evidence change often. For the current details, see [the US FDA list of AI-enabled devices and the NICE evidence standards framework](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices).

#### 5. Dr Arjun's skin app

A dermatology AI app claims high accuracy. Dr Arjun finds it was tested mostly on lighter skin tones. His clinic serves many patients with darker skin, so he doesn't rely on it and raises the gap with the local health network.

#### Your turn

1. Choose a clinical AI tool used or proposed in your area.
2. Answer the six questions with available evidence.
3. Estimate alerts per day for your unit, if relevant.
4. Write your personal automation-bias defences.

> **Free route:** regulator databases and published evaluations are free to read.

#### Official pages to bookmark

- [US FDA: AI-enabled medical devices](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices)
- [NICE evidence standards framework for digital health technologies](https://www.nice.org.uk/corporate/ecd7)
- [EQUATOR Network (reporting guidelines)](https://www.equator-network.org)`,
          lecture_notes: `#### Key points
- Ask about purpose, regulatory status, external validation, performance, subgroups and monitoring.
- Balance sensitivity and alert burden; watch alert fatigue.
- Defend against automation bias: think first, treat AI as a second opinion.
- Good design and feedback help people trust correct alerts.

#### Words to know
- **External validation:** testing a tool on data from different settings.
- **Sensitivity:** share of true cases the tool detects.
- **Specificity:** share of non-cases correctly not flagged.
- **Alert fatigue:** ignoring alerts because there are too many.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_04_03',
          section_id: 'sec_ahc_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of evidence and clinical AI tools.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_16',
              lesson_id: 'les_ahc_04_03',
              question: 'What does PICO stand for?',
              options: [
                'Patient, Investigation, Cost, Observation',
                'Problem, Information, Care, Option',
                'Population, Intervention, Comparison, Outcome',
                'Prescription, Indication, Contraindication, Order',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_17',
              lesson_id: 'les_ahc_04_03',
              question: 'A chatbot gives a child’s medicine dose. What should you do?',
              options: [
                'Use the dose, because chatbots were trained on medical texts',
                'Ask the chatbot again and use the most common answer',
                'Use half the dose so that any error is less harmful',
                'Check an approved reference or ask a pharmacist',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_18',
              lesson_id: 'les_ahc_04_03',
              question: 'What is external validation of a clinical AI tool?',
              options: [
                'Testing it on data from settings other than where it was built',
                'Running it once on a single patient record',
                'Asking the vendor to confirm the tool works well',
                'Checking that the tool’s website has a secure padlock',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_19',
              lesson_id: 'les_ahc_04_03',
              question: 'A tool produces 40 alerts a day on a small ward. What risk grows?',
              options: [
                'Alert fatigue',
                'Faster discharge for every patient',
                'Better sleep',
                'Lower costs for the hospital pharmacy',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_20',
              lesson_id: 'les_ahc_04_03',
              question: 'What helps defend against automation bias?',
              options: [
                'Letting the most junior staff member decide alone',
                'Forming your own view and treating AI as a second opinion',
                'Always accepting the AI’s suggestion to save time',
                'Turning off every alert so nothing distracts you',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_05',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 5: Data and fairness',
      position: 6,
      lessons: [
        {
          id: 'les_ahc_05_01',
          section_id: 'sec_ahc_05',
          title: '5.1 Patient data, privacy and security',
          type: 'article',
          summary: 'Approved tools, minimum necessary, de-identification, security and patients’ rights.',
          implementation_tip: 'Ask before you paste.',
          content: `### Patient data, privacy and security

Health information is among the most sensitive personal data. Laws such as the GDPR (where health data is a special category) and HIPAA in the US, along with national laws and professional confidentiality duties, govern how it may be used.

#### 1. Approved tools only

Use AI tools with patient information only if your organisation has approved them for that purpose, with appropriate contracts (for example a data processing agreement or, in the US, a business associate agreement), security and data location. A free personal chatbot account is not appropriate for patient data.

#### 2. Minimum necessary

Share only what the task needs. For a letter draft, the AI may not need the patient's name, address or full history.

![Five checks before AI touches patient data: is the tool approved, is there a legal basis and contract, is it the minimum necessary, is it de-identified where possible, and is access logged.](/lesson-images/ai-health/data-check.svg)

#### 3. De-identification

Removing names isn't always enough: rare conditions, dates, places and combinations can identify people. Follow your organisation's de-identification standards.

#### 4. Security habits

Lock screens, use strong authentication, beware phishing (AI makes it more convincing), don't move data to personal devices, and report suspected breaches quickly.

#### 5. Patients' rights

Patients may have rights to know how their data is used, to access it and sometimes to object. Transparency notices should cover AI uses.

![A static chat where a nurse asks whether she can paste a patient’s notes into a free chatbot, and a colleague from the information governance team explains to use the approved tool and remove identifiers.](/lesson-images/ai-health/privacy-chat.svg)

> **Changes often (last checked December 2026).** Health data laws and AI vendor terms change. For the current details, see [the GDPR text, US HHS HIPAA guidance and your data protection officer](https://www.hhs.gov/hipaa/index.html).

#### 6. Grace's rule

Grace puts up a simple notice on her ward: "Patient information goes only into approved systems. Ask before you paste." Staff stop using personal apps for letters, and questions to the governance team increase.

#### Your turn

1. List the AI tools approved for patient data where you work.
2. Practise de-identifying a made-up case.
3. Check your organisation's privacy notice mentions AI.
4. Find out how to report a data breach.

> **Free route:** privacy laws and guidance are free to read.

#### Official pages to bookmark

- [US HHS: HIPAA for professionals](https://www.hhs.gov/hipaa/index.html)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)`,
          lecture_notes: `#### Key points
- Health data is highly sensitive; laws and confidentiality duties apply.
- Use approved tools with proper contracts; never personal chatbot accounts.
- Share the minimum necessary; de-identify carefully.
- Keep security habits; report breaches; be transparent with patients.

#### Words to know
- **Special category data:** extra-protected data such as health (GDPR).
- **Business associate agreement:** a US contract for handling protected health information.
- **De-identification:** removing details that identify people.
- **Data breach:** unauthorised access to or loss of data.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_05_02',
          section_id: 'sec_ahc_05',
          title: '5.2 Bias, equity and safety monitoring',
          type: 'article',
          summary: 'Sources of bias, subgroup checks, monitoring, incident reporting and access.',
          implementation_tip: 'An average can hide a group the tool fails.',
          content: `### Bias, equity and safety monitoring

AI learns from past data, which reflects past inequalities: who got tested, who was diagnosed, whose skin appears in image libraries. Tools can work less well for some groups, widening health gaps if nobody checks.

#### 1. Where bias comes from

- **Unrepresentative data:** few examples of some groups.
- **Biased labels:** past diagnoses or costs used as stand-ins for need.
- **Measurement differences:** devices that work differently across skin tones.
- **Deployment differences:** a tool used in settings it wasn't built for.

#### 2. Checking for bias

Ask for performance **by subgroup** (age, sex, ethnicity, language, disability, deprivation). After go-live, monitor outcomes by subgroup in your own population.

![A bar chart of made-up detection rates for an AI tool across three patient groups: 92, 88 and 71 percent, showing one group with much lower performance.](/lesson-images/ai-health/subgroup-bars.svg)

#### 3. Monitoring after go-live

Performance can drift as populations, equipment or practice change. Good monitoring includes regular audits, error reporting, clinician feedback and a clear owner.

#### 4. Incident reporting

Report AI-related incidents and near misses through your normal patient safety system, and to the device regulator where required. Include what the tool did, what people did, and the outcome.

#### 5. Equity in access

AI services that rely on smartphones, high literacy or certain languages can exclude people. Keep other routes open.

![A static monitoring dashboard for a deployed AI tool: monthly audit done, overall accuracy stable, one subgroup with falling accuracy flagged, two near misses reported, and a named owner.](/lesson-images/ai-health/monitoring-board.svg)

> **Changes often (last checked December 2026).** Methods for checking AI fairness and post-market monitoring are developing. For the current details, see [WHO guidance and your device regulator’s reporting pages](https://www.who.int/publications/i/item/9789240029200).

#### 6. Grace's audit

Grace's monthly review of a deterioration tool finds lower accuracy for patients over 80. The team reports it, adds a manual check for older patients, and the vendor retrains the model.

#### Your turn

1. Ask for subgroup performance of one AI tool you use or might use.
2. Draft a monthly monitoring checklist.
3. Find how to report an AI-related incident.
4. List groups who might be excluded by an AI service.

> **Free route:** monitoring needs a spreadsheet and your safety system.

#### Official pages to bookmark

- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)
- [US FDA: AI-enabled medical devices](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Bias comes from data, labels, measurement and deployment.
- Check and monitor performance by subgroup.
- Monitor after go-live: audits, reporting, feedback, an owner.
- Report AI incidents through safety systems; keep other access routes.

#### Words to know
- **Subgroup analysis:** checking results for different groups.
- **Drift:** performance changing over time.
- **Near miss:** an error caught before harm.
- **Health equity:** fair opportunity for everyone to be healthy.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_05_03',
          section_id: 'sec_ahc_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of privacy, bias and monitoring.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_21',
              lesson_id: 'les_ahc_05_03',
              question: 'Where can patient information be used with AI?',
              options: [
                'Only in tools approved with proper contracts',
                'In a personal account, if the patient is not named',
                'In any chatbot, if you delete the conversation afterwards',
                'Anywhere, as long as the purpose is patient care',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_22',
              lesson_id: 'les_ahc_05_03',
              question: 'What does “minimum necessary” mean?',
              options: [
                'Share only what the task needs',
                'Share data only on weekdays during office hours',
                'Share at least three documents for every task',
                'Share the whole record so the AI has full context',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_23',
              lesson_id: 'les_ahc_05_03',
              question: 'Why might removing names not fully de-identify a case?',
              options: [
                'AI tools can always see the original names anyway',
                'Rare conditions, dates and places can still identify people',
                'Names are the only identifying detail in a record',
                'De-identification is illegal in most countries',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_24',
              lesson_id: 'les_ahc_05_03',
              question: 'An AI tool’s overall accuracy is high. What else should you check?',
              options: [
                'Only whether the tool has a mobile app',
                'Only how many hospitals bought the tool',
                'Only the colour scheme of the tool’s dashboard',
                'Performance for each patient subgroup',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_25',
              lesson_id: 'les_ahc_05_03',
              question: 'An AI tool contributes to a near miss. What should you do?',
              options: [
                'Post about it on social media first',
                'Say nothing because no harm was done',
                'Report it through the patient safety system',
                'Switch off the tool on your own computer only',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_06',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 6: Practice',
      position: 7,
      lessons: [
        {
          id: 'les_ahc_06_01',
          section_id: 'sec_ahc_06',
          title: '6.1 Operations and admin',
          type: 'article',
          summary: 'Inboxes, rotas, notes, policies, reports and coding, with human decisions.',
          implementation_tip: 'Red-flag rules always escalate.',
          content: `### Operations and admin

Much of healthcare's workload is operational: rotas, bookings, referrals, inbox messages, coding, reports and policies. AI can help here with lower clinical risk, though errors still matter.

#### 1. Good operational uses

- **Inbox triage drafts:** sorting messages and drafting replies for staff to check.
- **Rotas and scheduling:** drafting options within rules you set; humans approve.
- **Meeting notes and actions.**
- **Policies and procedures:** first drafts from national guidance, reviewed by the right people.
- **Reports:** summarising audit data you calculated in a spreadsheet.
- **Coding support:** suggested codes checked by trained coders.

#### 2. Keep humans on the decisions

Clinical urgency in messages must be spotted by people or by approved, tested tools. AI-drafted rotas must follow working-time rules and fairness.

![A funnel of made-up daily practice inbox messages: 180 messages, 120 sorted by AI into routine categories, 45 drafts replied after staff edits, 12 flagged for clinicians, and 3 urgent handled immediately by staff.](/lesson-images/ai-health/inbox-funnel.svg)

#### 3. Numbers belong in spreadsheets

For waiting lists, audit results and capacity, calculate in a spreadsheet or reporting system. AI can explain trends and draft the commentary.

#### 4. Policies from guidance

When AI drafts a policy from national guidance, check every requirement against the source, and route it through normal approval.

![A static rota draft check: shifts covered, minimum rest between shifts checked, one nurse scheduled for seven nights in a row flagged as breaking the rule, skill mix checked, and the manager approving.](/lesson-images/ai-health/rota-check.svg)

> **Changes often (last checked December 2026).** Practice management and record systems are adding AI features often. For the current details, see [your system supplier’s documentation and the Claude documentation](https://platform.claude.com/docs/en/).

#### 5. Dr Arjun's inbox

The clinic's approved inbox assistant sorts messages and drafts replies. Reception staff check every draft. Any message mentioning chest pain, breathing problems or suicidal thoughts is flagged by fixed rules for immediate human review, whatever the AI says.

#### Your turn

1. List three admin tasks that take your team the most time.
2. Draft one with AI using made-up data.
3. Write the checks a person must do.
4. Name the human decision points.

> **Free route:** a free AI assistant and a spreadsheet are enough.

#### Official pages to bookmark

- [Claude documentation (prompting guidance)](https://platform.claude.com/docs/en/)
- [WHO: Guidance on large multi-modal models in health](https://www.who.int/publications/i/item/9789240084759)
- [NICE evidence standards framework for digital health technologies](https://www.nice.org.uk/corporate/ecd7)`,
          lecture_notes: `#### Key points
- AI helps with inboxes, rotas, notes, policies, reports and coding support.
- People keep decisions on urgency, rotas and approval.
- Calculate numbers in spreadsheets; AI explains.
- Check AI-drafted policies against sources; normal approval.

#### Words to know
- **Inbox triage:** sorting incoming messages by type and urgency.
- **Skill mix:** the balance of staff experience on a shift.
- **Clinical coding:** turning records into standard codes.
- **Red-flag rule:** a fixed rule that always escalates certain words.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_06_02',
          section_id: 'sec_ahc_06',
          title: '6.2 Bringing AI into your team',
          type: 'article',
          summary: 'Governance path, roles, training and measures.',
          implementation_tip: 'Pilot, measure, then decide.',
          content: `### Bringing AI into your team

Safe AI use isn't just individual skill. Teams and organisations need governance: deciding which tools to use, how, and how to learn from problems.

#### 1. A simple governance path

1. **Identify the problem** and whether AI is the right answer.
2. **Assess the tool:** purpose, evidence, regulation, data protection, security, equity.
3. **Pilot** with a small group, clear measures and close monitoring.
4. **Decide** whether to scale, change or stop.
5. **Monitor and review** regularly.

![A governance path for clinical AI: identify the problem, assess the tool, pilot with measures, decide to scale or stop, and monitor and review.](/lesson-images/ai-health/governance-flow.svg)

#### 2. Roles

Typical roles: a clinical lead, a clinical safety officer, information governance or privacy, IT security, and patient representatives. Smaller practices can combine roles but should still name them.

#### 3. Training

Train staff on the tool, its limits, common errors, the checking routine, consent and incident reporting. Refresh training when tools change.

#### 4. Measures

Measure benefits (time saved, waiting times, staff experience) and safety (errors found, incidents, subgroup performance), and patient experience.

![A static pilot summary for an AI scribe: documentation time per consultation down from 9 to 5 minutes, clinician satisfaction up, error rate in notes before review 3 percent, patient complaints none, and one open issue on interpreter consultations.](/lesson-images/ai-health/pilot-results.svg)

> **Changes often (last checked December 2026).** Health systems are publishing AI governance frameworks and guidance. For the current details, see [WHO guidance and the NICE evidence standards framework](https://www.nice.org.uk/corporate/ecd7).

#### 5. Grace's AI group

Grace starts a small ward AI group: herself, a doctor, a pharmacist, an IT colleague and a patient representative. They meet monthly to review tools, incidents and ideas. Staff know where to take questions.

#### Your turn

1. Map the governance path for a tool your team wants.
2. Name the roles in your setting.
3. Draft a one-page training outline.
4. Choose benefit, safety and patient measures.

> **Free route:** a document and a spreadsheet are enough.

#### Official pages to bookmark

- [WHO: Ethics and governance of AI for health](https://www.who.int/publications/i/item/9789240029200)
- [NICE evidence standards framework for digital health technologies](https://www.nice.org.uk/corporate/ecd7)
- [European Commission: AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)`,
          lecture_notes: `#### Key points
- Governance path: problem, assessment, pilot, decision, monitoring.
- Name roles: clinical lead, safety officer, privacy, security, patients.
- Train on limits, errors, checks, consent and reporting.
- Measure benefits, safety and patient experience.

#### Words to know
- **Pilot:** a small, monitored trial.
- **Clinical safety officer:** a clinician responsible for digital safety.
- **Information governance:** rules for handling information.
- **Scale up:** extend to more users or sites.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_06_03',
          section_id: 'sec_ahc_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in healthcare practice.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ahc_26',
              lesson_id: 'les_ahc_06_03',
              question: 'An AI inbox assistant sorts messages. What protects patients with urgent symptoms?',
              options: [
                'Replying automatically to all messages overnight',
                'Answering every message in the order it arrived',
                'Trusting the AI to decide which messages are urgent alone',
                'Fixed rules and staff that always escalate red-flag words',
              ],
              position: 1,
            },
            {
              id: 'q_ahc_27',
              lesson_id: 'les_ahc_06_03',
              question: 'Where should waiting list numbers be calculated?',
              options: [
                'In a spreadsheet or reporting system',
                'In the policy document draft',
                'In your head during a busy shift',
                'In the AI chat window, from memory of the data',
              ],
              position: 2,
            },
            {
              id: 'q_ahc_28',
              lesson_id: 'les_ahc_06_03',
              question: 'What is the first step on the governance path?',
              options: [
                'Write a press release about the new tool',
                'Identify the problem and whether AI fits',
                'Roll the tool out to everyone at once',
                'Buy the most advanced AI tool available now',
              ],
              position: 3,
            },
            {
              id: 'q_ahc_29',
              lesson_id: 'les_ahc_06_03',
              question: 'Which role focuses on the safety of digital tools?',
              options: [
                'The car park attendant',
                'The vendor’s sales representative',
                'The hospital’s marketing manager',
                'A clinical safety officer',
              ],
              position: 4,
            },
            {
              id: 'q_ahc_30',
              lesson_id: 'les_ahc_06_03',
              question: 'A pilot shows higher errors in interpreter consultations. What should happen?',
              options: [
                'Ignore it, since few visits are affected',
                'Stop interpreters',
                'Investigate before scaling up',
                'Scale up anyway, since other results are good',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ahc_07',
      course_id: 'crs_ai_healthcare_47',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_ahc_07_01',
          section_id: 'sec_ahc_07',
          title: '7.1 Capstone: your safe AI plan',
          type: 'article',
          summary: 'Write a plan covering uses, documentation, patients, evidence, data, fairness and governance.',
          implementation_tip: 'Patient safety first in every part.',
          content: `### Capstone: your safe AI plan

Bring the course together in a plan for using AI safely in your own team or role.

![The capstone plan: uses and risks, documentation, patients, evidence and tools, data and fairness, and governance.](/lesson-images/ai-health/capstone-plan.svg)

#### 1. Requirements

1. **Task map:** ten tasks rated by clinical risk and ease of checking (Module 1).
2. **Governance check:** purpose, regulatory status, approval, consent and incident route for one tool (Module 1).
3. **Documentation:** a personal note-review checklist and an example error log (Module 2).
4. **Letters:** a letter structure and a checked made-up letter (Module 2).
5. **Patient information:** a plain-language leaflet with teach-back questions (Module 3).
6. **Patients using AI:** how you'll ask and respond (Module 3).
7. **Evidence:** a PICO question with sources found and checked (Module 4).
8. **Tool evaluation:** answers to the six questions for one clinical AI tool (Module 4).
9. **Data and fairness:** approved tools list, de-identification practice and a monitoring checklist (Module 5).
10. **Team plan:** governance path, roles, training outline and measures (Module 6).

> **Free route:** made-up cases, free evidence sources and a free AI assistant cover every requirement.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Patient safety** | Every clinical detail checked; red flags escalated |
| **Accountability** | Clear responsibility for every output |
| **Privacy** | Approved tools; minimum necessary |
| **Evidence** | Real, current sources applied to patients |
| **Equity** | Subgroups checked; access routes kept |
| **Governance** | Pilot, measures, monitoring and reporting |

#### 3. Share it (optional)

Share your note-review checklist or a plain-language leaflet (no patient data) in the lesson's **Q&A** tab, and review another learner's plan.

#### Your turn

Write your plan. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: task map, governance check, documentation, letters, patient information, patients using AI, evidence, tool evaluation, data and fairness, team plan.
- Strong plans put patient safety, accountability, privacy, evidence, equity and governance first.

#### Your checklist
- Task map and governance check done.
- Documentation and letter checks written.
- Patient materials and evidence work done.
- Data, fairness and team plan drafted.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ahc_07_02',
          section_id: 'sec_ahc_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, documentation, patients, clinical knowledge, data and fairness, and practice.](/lesson-images/ai-health/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** Kinds of AI by clinical risk; general AI for drafting and admin; not for diagnosis or dosing without checks. Clinicians accountable; medical device regulation; WHO principles; transparency and consent.

**Module 2: Documentation.** Approved scribes, consent, full review for omissions, additions, mix-ups and overconfidence. Letters from approved data; check medicines, allergies, results, actions; SBAR handovers.

**Module 3: Patients.** Plain language keeping safety advice; approved sources; interpreters; teach-back. Respond to patients' AI use with curiosity; safety-net; patient-facing AI labelled and routing urgent cases.

**Module 4: Clinical knowledge.** PICO; trusted sources; check every source; doses in approved references. Evaluate tools: purpose, regulation, external validation, performance, subgroups, monitoring; alert fatigue and automation bias.

**Module 5: Data and fairness.** Approved tools and contracts; minimum necessary; careful de-identification; security. Bias sources; subgroup checks; monitoring and incident reporting; equitable access.

**Module 6: Practice.** Operational uses with human decisions and red-flag rules; spreadsheets for numbers. Governance path, roles, training and measures.

#### 2. Ten questions to test yourself

1. Which kinds of healthcare AI carry the most clinical risk?
2. Who is accountable when AI is used in care?
3. What errors do AI scribes commonly make?
4. Which details in AI-drafted letters need the closest checks?
5. How should you respond when a patient brings AI advice?
6. Where should you check a medicine dose?
7. Name six questions to ask about a clinical AI tool.
8. What is automation bias, and how do you defend against it?
9. Why might removing names not de-identify a record?
10. What are the steps of a governance path?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: patient safety, accountability, verification, privacy, equity, governance.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** your regulator, WHO guidance and your organisation's digital health team.
- **Next steps at ReactJav:** [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection), [AI for Students and Researchers](/courses/ai-for-students-and-researchers) and [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, documentation, patients, clinical knowledge, data and fairness, practice.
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
