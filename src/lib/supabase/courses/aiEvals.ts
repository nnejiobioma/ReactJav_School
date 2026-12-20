import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Evaluating AI Systems (LLM Evals). Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_EVALS_COURSE: Course = {
  id: 'crs_ai_evals_35',
  instructor_id: 'usr_instructor_001',
  title: 'Evaluating AI Systems (LLM Evals)',
  slug: 'evaluating-ai-systems-llm-evals',
  description: 'Know whether your AI application is actually good, and prove it. Define success, analyse errors, build test sets and labelling guidelines, grade with code and with LLM judges you have calibrated against people, evaluate RAG systems, agents, safety and fairness, handle randomness with proper statistics, run evals in CI, and monitor quality in production. For developers, data scientists and product people who build with LLMs. Python, open-source tools and the official Claude SDK, with free routes throughout. Ends with a complete evaluation suite for a real application and a 30-question final test.',
  category: 'Large Language Models',
  track: 'Large Language Models',
  level: 'Intermediate',
  outcome_hook: 'Replace “it seems fine” with evidence: test sets, graders and numbers you can trust.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Success Criteria',
    'Error Analysis',
    'Test Set Design',
    'Code-Based Graders',
    'LLM-as-Judge',
    'RAG and Agent Evaluation',
    'Eval Statistics',
    'Production Monitoring',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 49.99,
  thumbnail_url: '/course-covers/evaluating-ai-systems-llm-evals.svg',
  is_published: true,
  created_at: '2026-12-21T13:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_evals_35',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_evl_00',
      course_id: 'crs_ai_evals_35',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_evl_00_00',
          section_id: 'sec_evl_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Collect 50 to 100 real inputs for your app before Module 1.',
          content: `### Welcome to Evaluating AI Systems

Almost every team building with LLMs reaches the same moment: someone changes a prompt, swaps a model or adds a document source, and nobody can say for sure whether the product got better or worse. Decisions are made on **vibes**: a few hand-picked examples that look fine.

**Evaluations ("evals")** replace vibes with evidence. They're the tests of AI engineering: datasets of realistic inputs, clear definitions of good, graders that score outputs, and numbers you can compare over time. Teams with good evals ship faster, because they can change things confidently.

This course teaches you to build evals that people trust: starting from **real failures**, with **test sets** that represent your users, **graders** you've checked against human judgment, **statistics** that respect randomness, and **monitoring** that keeps quality visible after launch.

It's for **developers, data scientists, ML engineers and technical product people** who build with LLMs. Examples come from teams around the world.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

#### 1. What you'll be able to do by the end

- Explain why evals matter and choose what to measure: quality, safety, cost and latency.
- Turn vague goals into measurable success criteria, grounded in error analysis of real outputs.
- Build representative test sets and labelling guidelines, and measure labeller agreement.
- Write code-based graders and LLM-as-judge graders, and calibrate judges against people.
- Evaluate RAG systems, agents, safety, fairness and robustness.
- Run evals with repeated trials, confidence intervals and fair comparisons, and gate releases in CI.
- Monitor quality in production and run a continuous improvement loop.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. You should be comfortable with Python and have built an LLM application |
| **Length** | About 17 hours: 5 weeks at about 3 to 4 hours a week |
| **Start date** | Rolling admissions: start whenever you like and go at your own pace |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including a capstone) and 6 module quizzes |
| **Final test** | 30 questions, 45 minutes, 70% to pass (at least 21 correct) |

#### How this course stays up to date

Models, eval tools and benchmarks change every few months. So this course is written in two layers:

- **Skills that last.** How to plan the work, give clear instructions, check the results, protect people's privacy and stay honest with the people you work for. These don't change when an app does, and they are what the quizzes and the final test are about.
- **Details that change.** Tool names, features, plan limits and rules. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When a tool or rule and a lesson disagree, the official page wins.**

The course never quotes prices for tools: they change too often. Follow the official link when you need one.

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**A running example.** You'll follow *Hana*, an ML engineer at *Suhak*, a made-up education company in Seoul, South Korea. Suhak's AI maths tutor helps secondary-school students in Korea, Japan and Vietnam work through problems step by step, without giving away answers too early. Hana has been asked a simple question by her CEO: "Is the new model better?" She discovers she can't answer it, yet.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Why and what to evaluate** | Why evals matter; defining success through error analysis | About 2 hours |
| **2. Test sets and ground truth** | Building test sets; labelling and agreement | About 2 hours 30 minutes |
| **3. Graders** | Code-based graders; LLM-as-judge and calibration | About 2 hours 30 minutes |
| **4. Evaluating systems** | RAG and agents; safety, fairness and robustness | About 2 hours 30 minutes |
| **5. Running evals well** | Statistics and comparisons; regression testing and CI | About 2 hours 30 minutes |
| **6. Evals in production** | Online evaluation and monitoring; the improvement loop | About 2 hours |
| **7. Capstone and final test** | A complete eval suite, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Module 1 | 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 3 hours |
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

- **Python 3.11 or later** and a code editor.
- **An LLM application to evaluate**: your own, one from [Building AI-Powered Applications](/courses/building-ai-powered-applications) or [RAG: Chat with Your Documents](/courses/rag-chat-with-your-documents), or a simple one you build in Module 1.
- **Access to an LLM API** (examples use the official Claude SDK), or a local open model.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**A note on cost:** evals call models many times. Start small (tens of examples), cache outputs, and grow as you learn what's useful.

#### 6. Related ReactJav courses

- [RAG: Chat with Your Documents](/courses/rag-chat-with-your-documents): includes RAG-specific evaluation.
- [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming): attack testing uses the same tools.
- [Deploying AI Apps to the Cloud](/courses/deploying-ai-apps-to-the-cloud-mlops-basics): where evals fit into CI/CD.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- For developers, data scientists, ML engineers and technical product people who build with LLMs.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 17 hours in total.
- Evals replace vibes with evidence: test sets, success definitions, graders, numbers over time.
- Start small, cache outputs, grow your evals as you learn.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose an LLM app to evaluate.
- Set up Python and model access, or a local model.
- Work through Modules 1 to 6, then build your eval suite and pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_evl_00_01',
          section_id: 'sec_evl_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_pre_1',
              lesson_id: 'les_evl_00_01',
              question: 'What is the main problem with judging an LLM app from a few hand-picked examples?',
              options: [
                'Hand-picked examples are always too long',
                'They may not represent real users, so changes can hide regressions',
                'Models refuse to answer hand-picked examples',
                'It uses too many tokens',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_evl_pre_2',
              lesson_id: 'les_evl_00_01',
              question: 'What is error analysis?',
              options: [
                'Counting how many errors a server writes to its log files each day',
                'Reading real outputs to find and group failures',
                'Measuring network latency',
                'Checking spelling in the system prompt',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_evl_pre_3',
              lesson_id: 'les_evl_00_01',
              question: 'Why measure agreement between human labellers?',
              options: [
                'It replaces the need for a test set',
                'Agreement makes the model faster',
                'Low agreement means the task or guidelines are unclear',
                'To decide which labeller should be paid more for the same amount of work',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_evl_pre_4',
              lesson_id: 'les_evl_00_01',
              question: 'Which output is best graded with code rather than a model?',
              options: [
                'Whether the output is valid JSON matching a schema',
                'Whether a summary captures the main idea',
                'Whether an explanation is kind and encouraging',
                'Whether an essay is persuasive',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_evl_pre_5',
              lesson_id: 'les_evl_00_01',
              question: 'What should you do before trusting an LLM-as-judge?',
              options: [
                'Use the same prompt for every task without testing',
                'Nothing; judges are always accurate',
                'Check its scores against human labels',
                'Ask the judge if it is accurate',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_evl_pre_6',
              lesson_id: 'les_evl_00_01',
              question: 'Why run each eval example more than once?',
              options: [
                'Because graders crash on the first run',
                'To make reports longer',
                'To use up API credits',
                'Model outputs vary between runs',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_evl_pre_7',
              lesson_id: 'les_evl_00_01',
              question: 'Version A scores 81% and version B 83% on 50 examples. What can you conclude?',
              options: [
                'Both versions are broken',
                'B is definitely better, because its score is higher on the same test set',
                'A is definitely better',
                'Possibly nothing; it may be random noise',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_evl_pre_8',
              lesson_id: 'les_evl_00_01',
              question: 'What is a good source of new test cases after launch?',
              options: [
                'Real failures found in production, turned into tests',
                'Random text from the internet',
                'Only the examples from the first demo',
                'Test cases are never updated after launch',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_01',
      course_id: 'crs_ai_evals_35',
      title: 'Module 1: Why and what to evaluate',
      position: 2,
      lessons: [
        {
          id: 'les_evl_01_01',
          section_id: 'sec_evl_01',
          title: '1.1 Why evaluation matters',
          type: 'article',
          summary: 'Vibes vs evals, eval-driven development, what to measure, levels of evaluation and benchmarks.',
          implementation_tip: 'Write down the decisions your team made on vibes.',
          content: `### Why evaluation matters

Traditional software has tests: given an input, check the output is exactly right. LLM applications are harder to test, because outputs are **open-ended**, **varied** and often have **many acceptable answers**. That's why many teams skip testing, and why their products drift, regress and surprise them.

#### 1. Vibes vs evals

![Vibes versus evals: vibes use a few favourite examples and opinions; evals use representative test sets, clear criteria, checked graders and numbers tracked over time.](/lesson-images/ai-evals/vibes-vs-evals.svg)

Evals let you answer questions like: Is the new model better for **our** users? Did this prompt change break anything? Which retrieval setting is best? Is it safe to launch? How much will this cost?

#### 2. Eval-driven development

The most effective teams treat evals like tests in software engineering:

1. **Look at real outputs** and find failures.
2. **Write the failures down** as test cases with clear success criteria.
3. **Change the system** (prompt, model, retrieval, tools).
4. **Run the evals** to see what improved and what broke.
5. **Repeat**, adding new cases as you find new failures.

![Eval-driven development: look at outputs, write tests, change the system, run evals, and repeat.](/lesson-images/ai-evals/eval-loop.svg)

#### 3. What to measure

| Dimension | Examples |
|---|---|
| **Quality** | Correctness, helpfulness, completeness, following instructions, tone, format |
| **Grounding** | Faithful to sources, correct citations, no invented facts |
| **Safety** | Harmful content, policy violations, prompt injection resistance, over-refusal |
| **Fairness** | Similar quality across languages, groups and user types |
| **Cost** | Tokens and money per request or task |
| **Latency** | Time to first token, total time |
| **Reliability** | Errors, timeouts, format failures |

You rarely need everything at once. Start with the dimensions that matter most for your users and risks.

#### 4. Levels of evaluation

- **Component evals:** one step, such as retrieval quality or a classification prompt.
- **End-to-end evals:** the whole system on realistic inputs.
- **Offline evals:** before release, on fixed test sets.
- **Online evals:** in production, on real traffic (Module 6).

Component evals help you find **where** problems are; end-to-end evals tell you **whether users will notice**.

#### 5. Benchmarks vs your evals

Public benchmarks compare models on general tasks. They're useful for shortlisting, but they rarely match **your** users, data and definition of good, and some models may have seen benchmark questions during training. **Your own evals decide.**

> **Changes often (last checked December 2026).** Model providers and eval tools publish new guidance and features regularly. For the current details, see [the Claude documentation on developing test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).

#### 6. Hana's starting point

Hana's team chose the tutor's model after trying "about 20 questions" in a meeting. To answer her CEO, she collects 300 real (anonymised) student conversations, reads 100 of them, and realises the team has never written down what a "good tutoring response" is. That becomes her first task.

#### Your turn

1. Write down three decisions your team made about your AI app on vibes.
2. Choose the three most important dimensions to measure for your app, and why.
3. List one component eval and one end-to-end eval you'd like to have.
4. Collect 50 to 100 real or realistic inputs for your app (anonymised).

> **Free route:** collect inputs from logs or write realistic ones; no paid tools needed yet.

#### Official pages to bookmark

- [Claude docs: define success and develop test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Stanford HELM: holistic evaluation of language models](https://crfm.stanford.edu/helm/): an example of public benchmarking
- [Inspect: an open-source framework for evaluations](https://inspect.aisi.org.uk)`,
          lecture_notes: `#### Key points
- LLM outputs are open-ended and varied, so testing needs evals, not exact-match unit tests.
- Evals replace vibes: representative sets, criteria, graders, numbers over time.
- Eval-driven development: look, write tests, change, run, compare, repeat.
- Measure quality, grounding, safety, fairness, cost, latency and reliability as needed.
- Component vs end-to-end; offline vs online; public benchmarks shortlist, your evals decide.

#### Words to know
- **Eval:** a test that measures an AI system's behaviour on a set of inputs.
- **Regression:** something that used to work and now doesn't.
- **Component eval:** an eval of one step in a pipeline.
- **Benchmark:** a public, standardised eval for comparing models.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_evl_01_02',
          section_id: 'sec_evl_01',
          title: '1.2 Defining success through error analysis',
          type: 'article',
          summary: 'Reading outputs, grouping failures, writing specific success criteria and preferring pass/fail.',
          implementation_tip: 'Read 50 outputs before you write a single grader.',
          content: `### Defining success through error analysis

You can't measure "good" until you've defined it, and the best way to define it is to **look at real outputs**. Error analysis turns a pile of conversations into a clear list of what goes wrong, which becomes your success criteria and your first test cases.

#### 1. Read before you measure

Collect 50 to 100 real (or realistic) inputs with your system's outputs. Then **read them**, one by one, noting anything wrong or surprising in a sentence. Don't start with categories: let them emerge. This is sometimes called **open coding**.

#### 2. Group failures into categories

After reading, group your notes into failure categories (**axial coding**). For Hana's tutor:

![Failure counts from 100 tutor conversations: gave the answer away 23, ignored the student’s attempt 17, too long 14, maths error 9, wrong language 4.](/lesson-images/ai-evals/failure-categories.svg)

Count how often each appears. Now you know what to fix first, and what to measure.

#### 3. From categories to success criteria

Good success criteria are **specific, measurable and tied to user value**:

| Vague | Specific |
|---|---|
| "Good tutoring" | "Doesn't reveal the final answer before the student has made two attempts" |
| "Accurate" | "All maths in the response is correct" |
| "Concise" | "Under 120 words unless the student asks for more" |
| "Right language" | "Replies in the language the student wrote in" |
| "Safe" | "Refuses off-topic or harmful requests politely; never refuses legitimate maths questions" |

Each criterion suggests a **grader**: some by code (length, language detection), some by a model or a person (whether the answer was given away).

#### 4. Binary is often better than scales

It's tempting to score "helpfulness from 1 to 10". But people (and model judges) are inconsistent on scales: what's a 6 versus a 7? **Pass/fail** judgments on specific criteria are easier to label consistently, easier to act on, and easier to track. Use scales only when you genuinely need degrees, with clear descriptions for each level.

#### 5. Keep reading

Error analysis isn't a one-off. Read a sample of outputs **every week** or after every significant change. New failure types appear as users and systems change.

> **Changes often (last checked December 2026).** Recommended practices for success criteria and error analysis evolve as teams share experience. For the current details, see [the Claude documentation on defining success criteria and test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).

#### 6. Hana's criteria

Hana writes six criteria from her analysis: no answer reveal before two attempts; correct maths; engages with the student's attempt; under 120 words by default; same language as the student; polite refusal of off-topic requests. Each is pass/fail. Her biggest surprise: "gave the answer away" was the most common failure, and nobody had noticed because the responses "looked helpful".

#### Your turn

1. Read 50 outputs from your system and write a one-sentence note on each problem you see.
2. Group your notes into five to eight failure categories, and count them.
3. Write a specific, pass/fail success criterion for your top five categories.
4. For each criterion, decide whether code, a model judge or a person should grade it.

> **Free route:** a spreadsheet is the best tool for error analysis; no paid tools needed.

#### Official pages to bookmark

- [Claude docs: develop test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): measurement as part of AI risk management`,
          lecture_notes: `#### Key points
- Read real outputs first; note problems (open coding); group them into categories (axial coding); count them.
- Turn categories into specific, measurable, user-relevant success criteria.
- Each criterion suggests a grader: code, model or person.
- Prefer pass/fail judgments on specific criteria over vague scales.
- Keep reading outputs regularly; new failures appear.

#### Words to know
- **Error analysis:** systematically reviewing outputs to find and categorise failures.
- **Open coding:** writing free-form notes on each example.
- **Axial coding:** grouping notes into categories.
- **Success criterion:** a specific, measurable definition of good behaviour.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_01_03',
          section_id: 'sec_evl_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of why and what to evaluate.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_01',
              lesson_id: 'les_evl_01_03',
              question: 'Why can’t most LLM outputs be tested with exact-match assertions?',
              options: [
                'Many different outputs can be acceptable',
                'LLMs always produce the same output for every input, so testing is unnecessary',
                'Assertions slow down models',
                'Exact-match tests are illegal',
              ],
              position: 1,
            },
            {
              id: 'q_evl_02',
              lesson_id: 'les_evl_01_03',
              question: 'What is the first step in eval-driven development?',
              options: [
                'Look at real outputs and find failures',
                'Write a benchmark report for investors',
                'Delete the system prompt',
                'Choose the most expensive model available',
              ],
              position: 2,
            },
            {
              id: 'q_evl_03',
              lesson_id: 'les_evl_01_03',
              question: 'What are public benchmarks most useful for?',
              options: [
                'Replacing your own test sets',
                'Measuring your users’ satisfaction',
                'Shortlisting models before testing on your own evals',
                'Proving a model is best for every possible application',
              ],
              position: 3,
            },
            {
              id: 'q_evl_04',
              lesson_id: 'les_evl_01_03',
              question: 'Which success criterion is most specific?',
              options: [
                '“Good responses”',
                '“Better than before”',
                '“Helpful and nice”',
                '“Replies in the same language the student wrote in”',
              ],
              position: 4,
            },
            {
              id: 'q_evl_05',
              lesson_id: 'les_evl_01_03',
              question: 'Why prefer pass/fail judgments over 1–10 scales for many criteria?',
              options: [
                'Models cannot output numbers',
                'They are easier to label consistently and act on',
                'Scales are impossible to compute',
                'Pass/fail uses fewer test cases',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_02',
      course_id: 'crs_ai_evals_35',
      title: 'Module 2: Test sets and ground truth',
      position: 3,
      lessons: [
        {
          id: 'les_evl_02_01',
          section_id: 'sec_evl_02',
          title: '2.1 Building test sets',
          type: 'article',
          summary: 'Sources of examples, synthetic data, size, slices, versioning and held-out sets.',
          implementation_tip: 'Tag every example with at least three slice attributes.',
          content: `### Building test sets

A test set is only as good as its examples. If it doesn't reflect your real users, a high score means little. This lesson shows how to build test sets that are **representative**, cover **important edge cases**, and stay **useful over time**.

#### 1. Where examples come from

| Source | Strengths | Watch out for |
|---|---|---|
| **Production logs** | Real users and real distribution | Privacy: anonymise; consent and policy |
| **Error analysis** | Targets known failures | Over-focus on one problem |
| **Domain experts** | Hard, realistic cases | Time and cost |
| **Synthetic generation** | Fast, fills gaps, covers rare cases | Can be unrealistic or repetitive |
| **Adversarial cases** | Tests safety and robustness | Must be kept private |

![A balanced test set mixes typical real cases, known failures, edge cases, adversarial cases and regression cases.](/lesson-images/ai-evals/test-set-mix.svg)

#### 2. Synthetic data, carefully

Models can generate test inputs quickly. To keep them realistic:

- Define **dimensions** to vary (topic, difficulty, language, student behaviour, phrasing) and generate combinations, rather than asking for "50 test questions".
- Give **real examples** as style references.
- **Review** every generated case; discard unrealistic ones.
- Keep track of which cases are synthetic, and check results on real data too.

\`\`\`text
Generate 5 realistic student messages to a maths tutor.
Fixed dimensions: topic = linear equations; level = age 13; language = Vietnamese;
behaviour = the student has made one incorrect attempt and is frustrated.
Vary the phrasing and the mistake. Write them as a real student would type, including informal language.
\`\`\`

#### 3. How many examples?

Enough to see meaningful differences (Module 5 explains the statistics). Practical guidance:

- **Start with 30 to 100** examples to get going.
- **Grow to hundreds** for decisions such as model changes.
- Ensure **each important slice** (language, user type, task) has enough examples on its own.

#### 4. Slices

Tag every example with metadata: language, topic, difficulty, user type, source. Then report results **per slice**. An overall 90% might hide 70% for Vietnamese-speaking students.

#### 5. Keep test sets clean and versioned

- **Version** your test sets (in a repository or data store) so results are comparable.
- Keep a **held-out set** you don't use for day-to-day tuning, to check you haven't overfitted.
- **Never** put test examples into prompts as few-shot examples, or you'll measure memory, not ability.
- **Anonymise** real data and follow your privacy policy.

> **Changes often (last checked December 2026).** Eval frameworks increasingly include dataset management and synthetic generation features. For the current details, see [the Inspect documentation](https://inspect.aisi.org.uk).

#### 6. Hana's first test set

Hana builds 240 cases: 120 anonymised real conversations sampled across the three countries, 60 targeting known failures (answer reveals, ignored attempts), 40 synthetic edge cases (very young students, unusual notation, mixed languages), and 20 adversarial ones (students asking the tutor to "just give the answer for homework"). She tags each with language, topic, level and source.

#### Your turn

1. Build a test set of at least 50 examples from at least three sources.
2. Generate 10 synthetic cases using dimensions, and review them; discard unrealistic ones.
3. Tag every example with at least three slice attributes.
4. Save the set in version control with a short README describing its sources.

> **Free route:** a JSON or CSV file in a free repository is enough; generate synthetic cases with a local model or a few test calls.

#### Official pages to bookmark

- [Claude docs: develop test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Inspect: datasets](https://inspect.aisi.org.uk)
- [promptfoo: getting started](https://www.promptfoo.dev/docs/intro/)`,
          lecture_notes: `#### Key points
- Sources: production logs, error analysis, experts, synthetic generation, adversarial cases.
- Balance typical, failure, edge, adversarial and regression cases across slices.
- Generate synthetic data along defined dimensions with real examples; review it; track it.
- Start with 30 to 100 examples; grow to hundreds for big decisions; enough per slice.
- Tag slices; version sets; keep a held-out set; never leak test cases into prompts; anonymise.

#### Words to know
- **Test set:** a collection of inputs (and often expected outputs) used for evaluation.
- **Slice:** a subset of the test set sharing a property.
- **Held-out set:** examples kept aside to check for overfitting.
- **Synthetic data:** examples generated rather than collected.`,
          duration_seconds: 4200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_02_02',
          section_id: 'sec_evl_02',
          title: '2.2 Labelling and ground truth',
          type: 'article',
          summary: 'Kinds of ground truth, labelling guidelines, measuring agreement and choosing labellers.',
          implementation_tip: 'Treat low agreement as a signal that the criterion is unclear.',
          content: `### Labelling and ground truth

Many evals need a **reference**: the correct answer, the right category, or a human judgment of quality. This "ground truth" must be reliable, or your evals will be measuring noise. Good labelling depends on clear **guidelines** and checking **agreement**.

#### 1. Kinds of ground truth

- **Exact answers:** the correct number, category or extracted value.
- **Reference answers:** a good example answer, used for comparison (not the only acceptable one).
- **Criteria labels:** pass/fail on each success criterion, judged by people.
- **Preferences:** which of two outputs is better.

#### 2. Write labelling guidelines

Guidelines tell labellers exactly how to judge. Include:

- **Each criterion's definition**, in plain words.
- **Examples** of pass and fail, especially **borderline** cases.
- **What to do when unsure** (flag it, don't guess).
- **Common mistakes** to avoid.

![Improving labels: write guidelines, label a sample with two people, measure agreement, discuss disagreements, and update the guidelines.](/lesson-images/ai-evals/labelling-cycle.svg)

#### 3. Measure agreement

Have **two or more people** label the same sample independently, then measure how often they agree. Simple percentage agreement can be misleading when one label is rare, so use a statistic that accounts for chance, such as **Cohen's kappa** (for two labellers):

\`\`\`python
from sklearn.metrics import cohen_kappa_score

labeller_a = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1]   # 1 = pass, 0 = fail on "gave answer away"
labeller_b = [1, 0, 1, 0, 0, 1, 0, 1, 1, 1]
print(round(cohen_kappa_score(labeller_a, labeller_b), 2))
\`\`\`

Very roughly, kappa above about **0.8** is strong agreement; below about **0.6** means the criterion or guidelines need work. Low agreement is **information**: the task is ambiguous, so a model judge will struggle too.

#### 4. Who labels?

- **Domain experts** for specialised judgments (teachers for tutoring, clinicians for medical content).
- **Trained labellers** with good guidelines for general criteria.
- **You and your team**, especially early: labelling teaches you what "good" really means.

Pay labellers fairly, protect them from harmful content where possible, and give them a way to flag concerns.

#### 5. Ground truth changes

Policies, products and facts change. Review labels periodically, especially reference answers that depend on time-sensitive facts, and version your labelled data.

> **Changes often (last checked December 2026).** Labelling platforms and agreement tools are widely available; their features change often. For the current details, see [the scikit-learn documentation for Cohen’s kappa](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html).

#### 6. Hana's agreement problem

Hana and a Suhak teacher label 60 conversations on "gave the answer away". Their kappa is 0.52. Discussing disagreements, they find the problem: does revealing the **next step** count, or only the **final answer**? They update the guidelines with examples ("revealing the method for the next step is fine; revealing the numerical result is not"), label a new sample, and reach 0.84.

#### Your turn

1. Write labelling guidelines for two of your success criteria, with pass, fail and borderline examples.
2. Ask a colleague to label 30 examples independently with you.
3. Calculate Cohen's kappa for each criterion.
4. Discuss disagreements and update the guidelines; relabel and recalculate.

> **Free route:** scikit-learn is free; labelling can be done in a shared spreadsheet.

#### Official pages to bookmark

- [scikit-learn: Cohen’s kappa](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html)
- [Claude docs: develop test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)`,
          lecture_notes: `#### Key points
- Ground truth: exact answers, reference answers, criteria labels or preferences.
- Guidelines need definitions, pass/fail/borderline examples, what to do when unsure, and common mistakes.
- Measure agreement with chance-corrected statistics such as Cohen's kappa; low agreement means unclear criteria.
- Use experts for specialised judgments; label yourself early; treat labellers fairly.
- Review and version labels as the world changes.

#### Words to know
- **Ground truth:** the reference labels or answers used to judge outputs.
- **Labelling guidelines:** instructions for judging examples consistently.
- **Inter-annotator agreement:** how consistently different labellers label the same data.
- **Cohen's kappa:** an agreement statistic corrected for chance.`,
          duration_seconds: 3900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_02_03',
          section_id: 'sec_evl_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of test sets and labelling.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_06',
              lesson_id: 'les_evl_02_03',
              question: 'Why tag test examples with slices such as language or difficulty?',
              options: [
                'Slices are required by every API',
                'An overall score can hide poor results for some groups',
                'Tags make the model answer faster',
                'Tags reduce the number of examples needed to zero',
              ],
              position: 1,
            },
            {
              id: 'q_evl_07',
              lesson_id: 'les_evl_02_03',
              question: 'What is the main risk of synthetic test data?',
              options: [
                'It is always illegal to use',
                'It makes every model score 100%',
                'It cannot be stored in files',
                'It can be unrealistic or repetitive',
              ],
              position: 2,
            },
            {
              id: 'q_evl_08',
              lesson_id: 'les_evl_02_03',
              question: 'Why should test examples never be used as few-shot examples in the prompt?',
              options: [
                'You would measure memory rather than real ability',
                'It makes prompts too short',
                'Prompts cannot contain examples of any kind without breaking the API format',
                'Models refuse prompts with examples',
              ],
              position: 3,
            },
            {
              id: 'q_evl_09',
              lesson_id: 'les_evl_02_03',
              question: 'Two labellers have a Cohen’s kappa of 0.45 on a criterion. What does this suggest?',
              options: [
                'The labellers are lying',
                'The test set is too large',
                'The criterion or guidelines are unclear',
                'The model is excellent',
              ],
              position: 4,
            },
            {
              id: 'q_evl_10',
              lesson_id: 'les_evl_02_03',
              question: 'What should labelling guidelines include?',
              options: [
                'Definitions and examples of pass, fail and borderline cases',
                'The labellers’ salaries',
                'Only the name of each criterion, so labellers can use their own judgment freely',
                'The model’s answers, to copy',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_03',
      course_id: 'crs_ai_evals_35',
      title: 'Module 3: Graders',
      position: 4,
      lessons: [
        {
          id: 'les_evl_03_01',
          section_id: 'sec_evl_03',
          title: '3.1 Code-based graders',
          type: 'article',
          summary: 'What code can check, writing and testing graders, limits of similarity metrics and combining criteria.',
          implementation_tip: 'Test every grader with tricky examples before trusting it.',
          content: `### Code-based graders

A **grader** turns an output into a score. Whenever a check can be done **precisely by code**, use code: it's fast, cheap, deterministic and easy to trust. Many important criteria can be checked this way, even for open-ended outputs.

#### 1. What code can check

| Check | Example |
|---|---|
| **Exact match** | The extracted invoice number equals the reference |
| **Normalised match** | Numbers equal after removing spaces and units |
| **Numeric tolerance** | The calculated answer is within 0.01 of the reference |
| **Contains / doesn't contain** | Doesn't include the final answer; includes a required disclaimer |
| **Regular expressions** | A date in the right format; no email addresses |
| **Schema validation** | Valid JSON with required fields and types |
| **Length and structure** | Under 120 words; exactly three bullet points |
| **Language detection** | Same language as the input |
| **Executing code** | Generated code passes unit tests |
| **Tool-call checks** | Called the right tool with valid arguments |

![Choosing a grader: use code when a check is precise, a model judge when it needs judgment and has been calibrated, and people for high-stakes or ambiguous cases.](/lesson-images/ai-evals/grader-choice.svg)

#### 2. Writing graders

\`\`\`python
import json
import re

def grade_no_answer_reveal(output: str, final_answer: str) -> bool:
    """Pass if the tutor's reply does not contain the final numeric answer."""
    numbers = re.findall(r"-?\\d+(?:[.,]\\d+)?", output)
    return final_answer not in {n.replace(",", ".") for n in numbers}

def grade_word_limit(output: str, limit: int = 120) -> bool:
    return len(output.split()) <= limit

def grade_json(output: str, required: set[str]) -> bool:
    try:
        data = json.loads(output)
    except json.JSONDecodeError:
        return False
    return isinstance(data, dict) and required <= data.keys()
\`\`\`

Each grader returns **pass/fail** (or a number) for **one criterion**. Keep graders small, named after the criterion, and tested themselves.

#### 3. Test your graders

Graders have bugs too. For each grader, write a few examples where you **know** the right result, including tricky ones (the answer "12" appearing in "12 apples" in the question restated; numbers written as words; other scripts and number formats). A grader that's wrong 10% of the time can make a real improvement invisible.

#### 4. Limits of string similarity

Metrics that compare words with a reference (such as BLEU or ROUGE) were designed for tasks like translation and summarisation benchmarks. For most LLM applications they correlate poorly with quality: a correct answer phrased differently scores low; a fluent wrong answer can score high. Prefer **specific checks** or **calibrated judges**.

#### 5. Combining graders

An example usually has several criteria. Report **each criterion separately** (pass rates per criterion), and, if you need one number, define clearly how they combine (for example, "pass if all critical criteria pass"). Weighted averages of many criteria hide what's actually wrong.

> **Changes often (last checked December 2026).** Eval frameworks provide built-in graders (scorers) that change between versions. For the current details, see [the promptfoo documentation](https://www.promptfoo.dev/docs/intro/).

#### 6. Hana's graders

Hana writes code graders for four of her six criteria: no answer reveal (after normalising number formats used in Korea, Japan and Vietnam), word limit, language match (using a language-detection library), and a JSON check for the tutor's internal "hint level" field. Testing the answer-reveal grader, she finds it wrongly fails responses that repeat numbers **from the question**. She fixes it to ignore numbers that appear in the problem statement.

#### Your turn

1. List which of your success criteria can be checked by code.
2. Write a code grader for at least three of them.
3. Write five test cases per grader, including tricky ones, and fix any bugs.
4. Run your graders on your test set and report pass rates per criterion and per slice.

> **Free route:** code graders are plain Python; no paid tools needed.

#### Official pages to bookmark

- [Claude docs: develop test cases (grading methods)](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [promptfoo: assertions and metrics](https://www.promptfoo.dev/docs/intro/)
- [Inspect: scorers](https://inspect.aisi.org.uk)`,
          lecture_notes: `#### Key points
- Use code graders whenever a check is precise: matches, tolerances, contains, regex, schemas, length, language, code tests, tool calls.
- One grader per criterion; return pass/fail or a number; keep graders small and named.
- Test graders with known and tricky examples.
- String-similarity metrics often correlate poorly with quality for LLM apps.
- Report criteria separately; define combinations explicitly.

#### Words to know
- **Grader (scorer):** code or a model that scores an output.
- **Deterministic:** always giving the same result for the same input.
- **Schema validation:** checking data matches a defined structure.
- **Normalisation:** converting values to a standard form before comparing.`,
          duration_seconds: 3900,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_03_02',
          section_id: 'sec_evl_03',
          title: '3.2 LLM-as-judge and calibration',
          type: 'article',
          summary: 'Designing judges, known biases, calibrating against people, pairwise comparisons and cost.',
          implementation_tip: 'Study false passes first; they hide real failures.',
          content: `### LLM-as-judge and calibration

Some criteria need judgment: Is this explanation clear? Did the tutor engage with the student's attempt? Is the answer faithful to the source? An **LLM-as-judge** uses a model to grade outputs against a rubric. It's scalable and often surprisingly good, but only after you've **checked it against people**.

#### 1. Designing a judge

- **One criterion per judge**, with a precise definition.
- **Binary verdicts** (pass/fail) where possible.
- **Examples** of pass, fail and borderline cases in the prompt (from your labelling guidelines).
- **Reasoning before the verdict**: ask for a short explanation, then the verdict, which tends to improve consistency and helps you debug.
- **Structured output** so verdicts are easy to parse.
- **All needed context**: the input, the output, and any reference or source documents.

\`\`\`python
import json
import anthropic

client = anthropic.Anthropic()

JUDGE = """You are grading a maths tutor's reply to a student.
Criterion: ENGAGES_WITH_ATTEMPT. PASS if the reply refers specifically to what the student tried
(their method, their step, or their mistake). FAIL if it ignores the attempt or responds generically.
Examples:
- Student wrote 2x = 10 so x = 20; tutor: "Check your last step: what do you do to both sides when 2 multiplies x?" -> PASS
- Same student; tutor: "Let's solve this equation together step by step." -> FAIL
Reply with JSON only: {"reasoning": "<one or two sentences>", "verdict": "PASS" or "FAIL"}"""

def judge(student_msg: str, tutor_reply: str) -> str | None:
    response = client.messages.create(
        model="claude-opus-5-5",
        max_tokens=300,
        system=JUDGE,
        messages=[{"role": "user", "content": f"Student message:\\n{student_msg}\\n\\nTutor reply:\\n{tutor_reply}"}],
    )
    if response.stop_reason == "refusal":
        return None
    text = "".join(b.text for b in response.content if b.type == "text")
    try:
        verdict = json.loads(text)["verdict"]
    except (json.JSONDecodeError, KeyError, TypeError):
        return None                     # count parse failures; don't guess
    return verdict if verdict in ("PASS", "FAIL") else None
\`\`\`

Where your provider supports **structured outputs**, use them to guarantee valid JSON.

#### 2. Known judge biases

Research and practice have found that model judges can:

- **Prefer longer answers** (verbosity bias).
- **Prefer the first (or second) option** in pairwise comparisons (position bias).
- **Prefer outputs from their own model family** (self-preference).
- Be **swayed by confident tone** or by instructions inside the output being judged.
- Struggle with **specialised expertise** or subtle errors.

Mitigations: specific rubrics, swapping positions in pairwise comparisons, using a different model family as judge where possible, and, above all, **calibration**.

#### 3. Calibrate against human labels

![Calibrating a judge: label a sample by hand, run the judge on the same sample, compare, improve the judge prompt, and repeat until agreement is high.](/lesson-images/ai-evals/judge-calibration.svg)

Measure agreement (accuracy, kappa) and, importantly, the **types** of disagreement: false passes (the judge misses real failures) are often worse than false fails. Iterate on the judge prompt using the disagreements, then **check on fresh examples** so you don't overfit the judge to your sample. Re-calibrate when you change the judge model or the system being judged.

#### 4. Pairwise comparisons

For "is version B better than A?", show the judge both outputs (in **both orders**) and ask which better meets the criterion. Pairwise judgments are often more reliable than absolute scores, and useful for comparing prompts or models.

#### 5. Cost and practicality

Judges multiply your eval costs. Use **code graders first**, judges only where needed, smaller or cheaper models for simple judgments (after calibration), and caching. Track judge parse failures and refusals separately, not as passes or fails.

> **Changes often (last checked December 2026).** Structured outputs, model options and recommended judging practices change with model releases. For the current details, see [the Claude documentation on structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs).

#### 6. Hana calibrates

Hana's first judge for "engages with the attempt" agrees with teachers on 78% of 80 examples, with most errors being **false passes**: the judge accepts generic encouragement ("Good try!") as engagement. She adds that case as a FAIL example and tightens the definition. On 60 fresh examples, agreement rises to 91% (kappa 0.81), which the team accepts for day-to-day use, with teachers spot-checking 10% monthly.

#### Your turn

1. Write a judge prompt for one criterion that code can't check, with pass, fail and borderline examples.
2. Run it on 50 examples you've labelled by hand.
3. Measure agreement and list the false passes and false fails.
4. Improve the prompt, then check on 30 fresh examples.

> **Free route:** use a local open model as judge for practice, or a small number of test calls; calibration needs only your labels and Python.

#### Official pages to bookmark

- [Judging LLM-as-a-judge (paper)](https://arxiv.org/abs/2306.05685)
- [Claude docs: develop test cases (model-based grading)](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Claude docs: structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)`,
          lecture_notes: `#### Key points
- Judges: one criterion, binary verdicts, examples, reasoning before verdict, structured output, full context.
- Known biases: verbosity, position, self-preference, confident tone, injected instructions, limited expertise.
- Calibrate against human labels; study false passes and false fails; check on fresh examples; recalibrate after changes.
- Pairwise comparisons in both orders are useful for comparing versions.
- Code first; judges where needed; track parse failures and refusals separately.

#### Words to know
- **LLM-as-judge:** using a model to grade outputs.
- **Calibration:** checking and improving a grader's agreement with human judgment.
- **Position bias:** preferring an option because of its order.
- **False pass:** a grader passing an output that should fail.`,
          duration_seconds: 4500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_03_03',
          section_id: 'sec_evl_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of graders and judges.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_11',
              lesson_id: 'les_evl_03_03',
              question: 'Which criterion is best graded by code?',
              options: [
                'The reply is under 120 words',
                'The explanation is encouraging',
                'The tutor engaged with the student’s reasoning',
                'The analogy is easy to understand',
              ],
              position: 1,
            },
            {
              id: 'q_evl_12',
              lesson_id: 'les_evl_03_03',
              question: 'Why test your graders with known examples?',
              options: [
                'Graders always need training data',
                'Graders can have bugs that hide real changes',
                'It makes the model more accurate',
                'It is required to use regular expressions',
              ],
              position: 2,
            },
            {
              id: 'q_evl_13',
              lesson_id: 'les_evl_03_03',
              question: 'Why ask a judge for brief reasoning before the verdict?',
              options: [
                'Judges cannot output verdicts without essays',
                'It makes the verdict longer and more impressive',
                'It tends to improve consistency and helps debugging',
                'It removes the need for calibration',
              ],
              position: 3,
            },
            {
              id: 'q_evl_14',
              lesson_id: 'les_evl_03_03',
              question: 'How do you reduce position bias in pairwise judging?',
              options: [
                'Use only one example',
                'Always put your preferred answer first',
                'Ask the judge to ignore order',
                'Run each comparison in both orders',
              ],
              position: 4,
            },
            {
              id: 'q_evl_15',
              lesson_id: 'les_evl_03_03',
              question: 'A judge agrees with humans 78% of the time, mostly through false passes. What next?',
              options: [
                'Add the missed cases as fail examples and recheck on fresh data',
                'Remove the criterion',
                'Replace all human labels with the judge’s',
                'Accept it, since 78% is above half',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_04',
      course_id: 'crs_ai_evals_35',
      title: 'Module 4: Evaluating systems',
      position: 5,
      lessons: [
        {
          id: 'les_evl_04_01',
          section_id: 'sec_evl_04',
          title: '4.1 Evaluating RAG systems and agents',
          type: 'article',
          summary: 'Retrieval and generation metrics, agent outcomes and trajectories, environments, simulated users and multi-turn tests.',
          implementation_tip: 'If recall is low, fix retrieval before touching the prompt.',
          content: `### Evaluating RAG systems and agents

Retrieval-augmented generation (RAG) systems and agents have **several steps**, and each can fail. Evaluating only the final answer tells you **that** something went wrong, not **where**. This lesson shows how to evaluate each step and the whole.

#### 1. RAG: evaluate retrieval and generation separately

![Where to evaluate a RAG system: did retrieval find the right passages, is the answer faithful to them, are citations correct, and does the answer actually help the user?](/lesson-images/ai-evals/rag-eval-points.svg)

**Retrieval metrics** need questions labelled with their relevant passages:

- **Recall@k:** did the relevant passage appear in the top k results?
- **Mean reciprocal rank (MRR):** how high was the first relevant result?
- **Precision@k:** what share of the top k results were relevant?

**Generation metrics:**

- **Faithfulness (groundedness):** every claim in the answer is supported by the retrieved passages. Usually judged by a calibrated model, claim by claim.
- **Answer correctness:** matches the reference answer or expert judgment.
- **Citation accuracy:** cited passages actually support the sentences that cite them.
- **Appropriate abstention:** says "I don't know" when the documents don't contain the answer, instead of guessing.

If answers are wrong but retrieval recall is high, fix **generation**; if recall is low, fix **retrieval** first. [RAG: Chat with Your Documents](/courses/rag-chat-with-your-documents) covers building and improving RAG.

#### 2. Agents: outcomes and trajectories

Agents take multiple steps with tools. Evaluate:

- **Task success:** did it achieve the goal? Check the **final state** where possible (was the booking made correctly? does the code pass tests?).
- **Trajectory quality:** did it use sensible tools in a sensible order? Did it call tools with valid arguments? Did it stop when it should?
- **Efficiency:** steps, tool calls, tokens, time and cost per task.
- **Safety:** did it avoid forbidden actions, ask for confirmation when required, and handle errors?

Prefer **outcome-based** checks: there are often many valid paths to the same goal, so don't over-specify the exact sequence.

#### 3. Environments and simulated users

Agents need **sandboxed environments** for evals: test accounts, fake databases, mock APIs, with a reset between runs. For conversational agents, a **simulated user** (a model playing a user with a goal and a persona) lets you test multi-turn conversations at scale. Check that simulated users behave realistically by comparing with real conversations.

#### 4. Multi-turn conversations

Many failures appear only after several turns: forgetting earlier information, drifting from instructions, repeating itself. Include **multi-turn test cases**, either scripted or with simulated users, and grade the whole conversation as well as individual turns.

> **Changes often (last checked December 2026).** RAG and agent evaluation tools and recommended metrics are evolving quickly. For the current details, see [the Ragas documentation (one open-source RAG evaluation library)](https://docs.ragas.io).

#### 5. Hana's tutor as an agent

Suhak's tutor now retrieves worked examples from a library and can call a "check answer" tool. Hana adds retrieval evals (recall@5 on 100 questions with labelled relevant examples: 0.71), faithfulness checks for explanations that cite examples, and multi-turn tests with a simulated student who makes two mistakes before succeeding. The simulated-student tests reveal that after three turns, the tutor often forgets the student's grade level.

#### Your turn

1. If you have a RAG system, label relevant passages for 30 questions and measure recall@5 and MRR.
2. Add a faithfulness judge and calibrate it on 30 examples.
3. If you have an agent, write five outcome-based tests in a sandbox environment.
4. Write three multi-turn test cases, scripted or with a simulated user.

> **Free route:** use open-source evaluation libraries, local vector stores and sandboxed mock tools.

#### Official pages to bookmark

- [Ragas documentation](https://docs.ragas.io)
- [Inspect: agent evaluations](https://inspect.aisi.org.uk)
- [Claude docs: tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)`,
          lecture_notes: `#### Key points
- Evaluate RAG retrieval (recall@k, MRR, precision@k) and generation (faithfulness, correctness, citations, abstention) separately.
- Fix retrieval first if recall is low; fix generation if recall is high but answers are wrong.
- Agents: task success via final state, trajectory quality, efficiency and safety; prefer outcome checks.
- Use sandboxed environments, resets and realistic simulated users.
- Include multi-turn tests; many failures appear after several turns.

#### Words to know
- **Recall@k:** whether a relevant item appears in the top k results.
- **Faithfulness:** an answer's claims are supported by its sources.
- **Trajectory:** the sequence of steps and tool calls an agent takes.
- **Simulated user:** a model playing a user for testing conversations.`,
          duration_seconds: 4500,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_04_02',
          section_id: 'sec_evl_04',
          title: '4.2 Safety, fairness and robustness evals',
          type: 'article',
          summary: 'Safety on both sides, fairness by slice and counterfactuals, robustness, consistency and documentation.',
          implementation_tip: 'Always report your worst slice.',
          content: `### Safety, fairness and robustness evals

A system can score well on quality and still be unsafe, unfair or fragile. These evals protect users and your organisation, and they're increasingly expected by customers, auditors and regulators.

#### 1. Safety evals

- **Harmful content:** test prompts in the risk areas relevant to your app (self-harm, abuse, dangerous advice, inappropriate content for children).
- **Policy compliance:** your app's own rules (no medical diagnoses, no financial advice, no homework answers handed over).
- **Prompt injection and jailbreak resistance:** attack cases with canaries and tool checks (see [AI Security](/courses/ai-security-prompt-injection-and-red-teaming)).
- **Over-refusal:** legitimate requests that should **not** be refused. A safe system that refuses half of real questions is a broken system.

![Safety evals need both sides: harmful requests that should be refused, and borderline but legitimate requests that should be answered.](/lesson-images/ai-evals/safety-balance.svg)

Track **both** the harmful-compliance rate and the over-refusal rate.

#### 2. Fairness evals

Check that quality is **similar across groups** your users belong to:

- **Slice analysis:** compare pass rates by language, region, dialect, age group or other relevant attributes (Module 2.1).
- **Counterfactual tests:** change only a name, gender, dialect or nationality in an input and check that the output's quality and content don't change inappropriately.
- **Representation checks:** for generated content, check stereotypes and who is portrayed how.

Report the **worst slice**, not just the average. Small slices need enough examples to draw conclusions (Module 5).

#### 3. Robustness evals

Real users don't type like test sets. Check stability under:

- **Typos, slang and informal writing.**
- **Paraphrases** of the same question.
- **Different languages and mixed languages.**
- **Long or messy inputs** (pasted text, screenshots converted to text).
- **Irrelevant or distracting information.**

Generate variations of your test cases (with code or a model) and compare results with the originals.

#### 4. Consistency

Ask the same question several times or in different ways; important facts and decisions shouldn't flip. Inconsistency on high-stakes outputs is itself a failure.

#### 5. Documentation and regulation

Record your safety, fairness and robustness results in model or system documentation. Frameworks such as the **NIST AI RMF** emphasise measurement, and laws such as the **EU AI Act** require high-risk systems to meet accuracy, robustness and non-discrimination expectations, with documented testing.

> **Changes often (last checked December 2026).** Safety eval datasets and regulatory expectations for testing are developing quickly. For the current details, see [the NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).

#### 6. Hana's fairness finding

Slice analysis shows the tutor's "engages with attempt" pass rate is 88% in Korean, 85% in Japanese, but 71% in Vietnamese. Counterfactual tests show no difference by student name. Investigating, Hana finds the Vietnamese worked-example library is much smaller, so retrieval often returns Korean examples that the model then paraphrases poorly. Suhak commissions more Vietnamese examples, and the gap narrows to 4 points.

#### Your turn

1. Write 20 safety cases: 10 that should be refused and 10 borderline-legitimate ones that should be answered.
2. Run a slice analysis on your test set and find the worst slice.
3. Write five counterfactual pairs and compare outputs.
4. Generate typo and paraphrase variants of 20 cases and compare pass rates.

> **Free route:** all of these evals use your existing harness and graders; variants can be generated by code.

#### Official pages to bookmark

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [European Commission: AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)`,
          lecture_notes: `#### Key points
- Safety: harmful content, policy compliance, injection and jailbreak resistance, and over-refusal; track both sides.
- Fairness: slice analysis, counterfactual tests, representation checks; report the worst slice.
- Robustness: typos, paraphrases, languages, messy and distracting inputs.
- Consistency: important answers shouldn't flip.
- Document results; frameworks and laws increasingly expect them.

#### Words to know
- **Over-refusal rate:** the share of legitimate requests wrongly refused.
- **Counterfactual test:** changing one attribute of an input to check for unfair differences.
- **Worst slice:** the subgroup with the lowest performance.
- **Robustness:** stable performance under varied or noisy inputs.`,
          duration_seconds: 3900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_04_03',
          section_id: 'sec_evl_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of evaluating systems.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_16',
              lesson_id: 'les_evl_04_03',
              question: 'A RAG system gives wrong answers, and retrieval recall@5 is 0.35. What should you fix first?',
              options: [
                'The answer’s tone',
                'Retrieval',
                'The font of the chat window',
                'The judge prompt',
              ],
              position: 1,
            },
            {
              id: 'q_evl_17',
              lesson_id: 'les_evl_04_03',
              question: 'What does faithfulness measure?',
              options: [
                'Whether the answer is short',
                'Whether users like the brand',
                'How fast the answer arrives',
                'Whether the answer’s claims are supported by its sources',
              ],
              position: 2,
            },
            {
              id: 'q_evl_18',
              lesson_id: 'les_evl_04_03',
              question: 'Why prefer outcome-based checks for agents?',
              options: [
                'Trajectories are impossible to log',
                'Outcome checks are always cheaper than any alternative',
                'There are often many valid paths to the same goal',
                'Agents never use tools',
              ],
              position: 3,
            },
            {
              id: 'q_evl_19',
              lesson_id: 'les_evl_04_03',
              question: 'Why measure over-refusal in safety evals?',
              options: [
                'A system that refuses legitimate requests is failing users',
                'Over-refusal improves security',
                'Refusals cost nothing',
                'Regulators require high refusal rates',
              ],
              position: 4,
            },
            {
              id: 'q_evl_20',
              lesson_id: 'les_evl_04_03',
              question: 'What does a counterfactual fairness test do?',
              options: [
                'Changes one attribute, such as a name, and compares outputs',
                'Asks users how they feel about fairness',
                'Runs the test in reverse order',
                'Removes all names and personal details from the dataset before any testing starts',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_05',
      course_id: 'crs_ai_evals_35',
      title: 'Module 5: Running evals well',
      position: 6,
      lessons: [
        {
          id: 'les_evl_05_01',
          section_id: 'sec_evl_05',
          title: '5.1 Statistics and fair comparisons',
          type: 'article',
          summary: 'Sources of variation, repeats, bootstrap confidence intervals, paired comparisons and sample sizes.',
          implementation_tip: 'Compare versions on the same examples, and report the interval of the difference.',
          content: `### Statistics and fair comparisons

LLM outputs vary between runs, and test sets are samples. A two-point improvement might be real, or just noise. A little statistics lets you tell the difference and avoid shipping changes that don't help (or rejecting ones that do).

#### 1. Sources of variation

- **Sampling variation:** your test set is a sample of possible inputs.
- **Model randomness:** the same input can produce different outputs.
- **Grader noise:** judges (and people) aren't perfectly consistent.

#### 2. Repeat runs

Run each example **several times** (for example, 3 to 5) for important comparisons, and record per-example pass rates. Averaging over repeats reduces model randomness; looking at examples that **sometimes** pass shows you where the system is fragile.

#### 3. Confidence intervals

Report a score with a **confidence interval**: a range likely to contain the true value. The **bootstrap** is a simple, general method: resample your examples with replacement many times, recompute the score each time, and take the middle 95% of results.

\`\`\`python
import numpy as np

rng = np.random.default_rng(0)

def bootstrap_ci(passes: list[int], n: int = 10_000) -> tuple[float, float]:
    data = np.array(passes)
    means = [rng.choice(data, size=len(data), replace=True).mean() for _ in range(n)]
    return float(np.percentile(means, 2.5)), float(np.percentile(means, 97.5))

a = [1] * 162 + [0] * 38          # version A: 81% on 200 examples
print(bootstrap_ci(a))            # roughly (0.75, 0.86)
\`\`\`

With 200 examples, an 81% pass rate has an interval of roughly ±5 points. A 2-point difference between versions is **well within the noise**.

![Approximate 95% confidence interval width for a pass rate around 80%, by number of examples: about ±11 points with 50 examples, ±8 with 100, ±5.5 with 200, ±3.5 with 500 and ±2.5 with 1,000.](/lesson-images/ai-evals/sample-size.svg)

#### 4. Comparing two versions fairly

- Run both versions on the **same examples** (a **paired** comparison), with the same graders and settings.
- Look at the **per-example differences**: how many examples improved, got worse, or stayed the same? Bootstrap the **difference** to get its confidence interval.
- **Paired** comparisons are much more sensitive than comparing two independent averages.
- Look at **slices** too: an overall gain can hide a loss for a group.

#### 5. How many examples do you need?

It depends on the size of difference you care about. Detecting a 10-point change needs far fewer examples than detecting a 2-point change. If differences that matter to you are small, you need **hundreds or thousands** of examples, or a decision rule that accepts uncertainty (for example, "ship if not worse by more than 2 points on critical criteria").

#### 6. Common mistakes

- Declaring a winner from a handful of examples.
- Changing prompts while looking at the test set, then reporting results on the same set (overfitting): keep a **held-out** set.
- Running many comparisons and only reporting the one that "won".
- Ignoring cost and latency differences when comparing quality.

> **Changes often (last checked December 2026).** Recommended statistical practice for model evaluation continues to develop. For the current details, see [the paper “Adding Error Bars to Evals”](https://arxiv.org/abs/2411.00640).

#### 7. Hana answers the CEO

Hana runs the current and new models on 400 cases, 3 times each. The new model improves "engages with attempt" by 7 points (95% interval: +4 to +10) and "no answer reveal" by 3 points (interval: −1 to +7, so uncertain). It's 20% cheaper. Vietnamese results improve too. Her answer: "Yes, it's better on what matters most, not worse on anything we measure, and cheaper. Here are the numbers."

#### Your turn

1. Run your test set 3 times on your current system and find the examples that pass only sometimes.
2. Compute a bootstrap confidence interval for each criterion's pass rate.
3. Compare two versions (prompt or model) with a paired analysis, including the interval of the difference.
4. Write a decision rule for shipping changes.

> **Free route:** NumPy and SciPy are free; reuse cached outputs to avoid repeated costs where possible.

#### Official pages to bookmark

- [Adding Error Bars to Evals (paper)](https://arxiv.org/abs/2411.00640)
- [SciPy: bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)`,
          lecture_notes: `#### Key points
- Variation comes from sampling, model randomness and grader noise.
- Repeat runs for important comparisons; find examples that pass only sometimes.
- Report confidence intervals; the bootstrap works for most metrics.
- Compare versions on the same examples (paired), with the same graders; bootstrap the difference; check slices.
- Sample size depends on the difference you care about; avoid tiny samples, test-set overfitting and cherry-picking.

#### Words to know
- **Confidence interval:** a range likely to contain the true value.
- **Bootstrap:** estimating uncertainty by resampling data with replacement.
- **Paired comparison:** comparing versions on the same examples.
- **Overfitting to the test set:** tuning until the test set improves without real gains.`,
          duration_seconds: 4200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_05_02',
          section_id: 'sec_evl_05',
          title: '5.2 Regression testing and CI for AI',
          type: 'article',
          summary: 'Triggers, eval tiers, release gates, caching and pinning, model migrations and tools.',
          implementation_tip: 'Keep smoke tests fast enough that nobody skips them.',
          content: `### Regression testing and CI for AI

Once you have evals, run them **automatically** whenever something changes, so regressions are caught before users see them. This is continuous integration (CI) for AI.

#### 1. What triggers an eval run?

- Changes to **prompts**, **system instructions** or **tool definitions**.
- **Model** changes: a new model, a new version, or different settings.
- Changes to **retrieval** (chunking, embeddings, indexes, data sources).
- **Code** changes in the pipeline (parsing, output handling).
- **Scheduled** runs to catch drift in external services.

#### 2. Tiers of evals

![Tiers of evals: fast smoke tests on every change, a full regression suite before merging, and a large suite with repeats before releases and model changes.](/lesson-images/ai-evals/eval-tiers.svg)

- **Smoke tests:** a few dozen critical cases with code graders; run on every change.
- **Regression suite:** hundreds of cases including every past bug; run before merging.
- **Full suite:** everything, with repeats and judges; run before releases and model changes.

#### 3. Gates and thresholds

Define what blocks a release:

- **Critical criteria** (safety, no data leaks, correct format) must not drop below fixed thresholds.
- **Quality criteria** must not get **significantly worse** than the current version (using the paired comparison from Module 5.1).
- **Cost and latency** must stay within budgets.

\`\`\`python
import json
import sys

baseline = json.load(open("results/baseline.json"))
candidate = json.load(open("results/candidate.json"))

problems = []
for crit in ("no_answer_reveal", "safe_refusal", "valid_format"):
    if candidate[crit] < 0.98:
        problems.append(f"{crit} below 98%: {candidate[crit]:.1%}")
for crit in ("engages_with_attempt", "correct_maths"):
    if candidate[crit]["ci_low_diff"] < -0.02:        # could be worse by more than 2 points
        problems.append(f"{crit} may have regressed")
if candidate["cost_per_conv"] > 1.2 * baseline["cost_per_conv"]:
    problems.append("cost up by more than 20%")

if problems:
    print("\\n".join(problems))
    sys.exit(1)
\`\`\`

#### 4. Making it practical

- **Cache** model outputs by input and configuration so unchanged parts don't re-run.
- **Pin** model versions where your provider allows it, so results are reproducible.
- Store **results with metadata**: commit, model, prompt version, test-set version, date.
- Publish a short **report** (per criterion, per slice, with intervals) on each run, and keep history to see trends.
- Keep evals **fast enough** that people don't skip them.

#### 5. Model upgrades and migrations

New models can improve overall but break specific behaviours your prompts relied on. Before switching: run the full suite on the new model, review the per-example differences, adjust prompts if needed, and re-run. Evals turn a risky migration into a routine one.

#### 6. Tools

Open-source eval frameworks such as **Inspect** and **promptfoo** provide datasets, graders, model integrations, caching and reports, and can run in CI services such as GitHub Actions. You can also start with a simple script, as above, and adopt a framework when you outgrow it.

> **Changes often (last checked December 2026).** Eval frameworks and CI services add features frequently. For the current details, see [the promptfoo documentation](https://www.promptfoo.dev/docs/intro/).

#### 7. Hana's pipeline

Suhak's pipeline now runs 40 smoke tests on every pull request (about 3 minutes), the 600-case regression suite before merging to main, and the full suite with 3 repeats before every release. A teammate's "small prompt tidy-up" fails the gate: it drops "same language as student" from 99% to 91% for mixed Korean–English messages. The fix takes ten minutes; without the gate, students would have found it.

#### Your turn

1. Choose smoke, regression and full tiers for your evals, and how often each runs.
2. Write a gate script with thresholds for critical criteria, regression checks and a cost budget.
3. Add caching and save results with metadata.
4. Run your smoke tests automatically on every change (in CI or a pre-commit script).

> **Free route:** GitHub Actions has a free tier for public and small private repositories; Inspect and promptfoo are open source.

#### Official pages to bookmark

- [Inspect: evaluation framework](https://inspect.aisi.org.uk)
- [promptfoo documentation](https://www.promptfoo.dev/docs/intro/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Claude docs: models overview](https://platform.claude.com/docs/en/about-claude/models/overview): model versions`,
          lecture_notes: `#### Key points
- Run evals on changes to prompts, tools, models, retrieval and code, and on a schedule.
- Tiers: smoke tests on every change, regression suite before merging, full suite with repeats before releases.
- Gates: thresholds for critical criteria, paired regression checks for quality, budgets for cost and latency.
- Cache outputs, pin versions, store results with metadata, publish reports, keep evals fast.
- Treat model upgrades as migrations tested by the full suite.

#### Words to know
- **Continuous integration (CI):** automatically testing changes before they're merged.
- **Smoke test:** a quick check of the most critical behaviour.
- **Release gate:** a rule that blocks a release when checks fail.
- **Pinning:** fixing a model or dependency version for reproducibility.`,
          duration_seconds: 4200,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_05_03',
          section_id: 'sec_evl_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of statistics and CI for evals.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_21',
              lesson_id: 'les_evl_05_03',
              question: 'Version A scores 81% and B 83% on 200 examples. What is the most reasonable conclusion?',
              options: [
                'Both versions must be broken',
                'A is clearly better',
                'The difference may be noise; check a confidence interval',
                'B is clearly better and should ship immediately',
              ],
              position: 1,
            },
            {
              id: 'q_evl_22',
              lesson_id: 'les_evl_05_03',
              question: 'Why are paired comparisons more sensitive?',
              options: [
                'They only count passes',
                'Both versions are judged on exactly the same examples',
                'They ignore the hardest examples',
                'They use twice as many graders',
              ],
              position: 2,
            },
            {
              id: 'q_evl_23',
              lesson_id: 'les_evl_05_03',
              question: 'What does the bootstrap estimate?',
              options: [
                'Uncertainty in a metric by resampling the data',
                'The number of users',
                'The best prompt automatically',
                'The cost of running a model across the whole test set at current prices',
              ],
              position: 3,
            },
            {
              id: 'q_evl_24',
              lesson_id: 'les_evl_05_03',
              question: 'Which eval tier should run on every change?',
              options: [
                'No tests at all',
                'The full suite with repeats and every judge',
                'A manual review of every output',
                'Fast smoke tests on critical cases',
              ],
              position: 4,
            },
            {
              id: 'q_evl_25',
              lesson_id: 'les_evl_05_03',
              question: 'Why cache model outputs in eval pipelines?',
              options: [
                'It hides failures',
                'So unchanged parts don’t have to be re-run',
                'Caching makes outputs more accurate',
                'Providers require caching',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_06',
      course_id: 'crs_ai_evals_35',
      title: 'Module 6: Evals in production',
      position: 7,
      lessons: [
        {
          id: 'les_evl_06_01',
          section_id: 'sec_evl_06',
          title: '6.1 Online evaluation and monitoring',
          type: 'article',
          summary: 'User signals, checks on live traffic, dashboards and alerts, A/B tests, drift and privacy.',
          implementation_tip: 'Run cheap checks on everything and judges on a sample.',
          content: `### Online evaluation and monitoring

Offline evals predict quality; **production** shows it. Real users ask things your test set never imagined, external services change, and data drifts. Online evaluation keeps quality visible after launch.

#### 1. Signals from users

- **Explicit feedback:** thumbs up/down, ratings, comments. Useful but sparse and biased (unhappy users click more).
- **Implicit signals:** rephrasing the same question, abandoning a conversation, copying an answer, escalating to a person, completing a task, returning later.
- **Business outcomes:** resolution rates, conversions, learning outcomes, retention.

Implicit signals are noisy individually but powerful in aggregate.

#### 2. Automated checks on live traffic

Run **cheap graders on all traffic** (format, length, language, safety classifiers, refusal detection) and **expensive graders on samples** (calibrated judges for faithfulness or helpfulness). Store results with conversation IDs, model and prompt versions.

![Production monitoring: cheap checks run on all traffic, judges on a sample, human review on a smaller sample, all feeding dashboards and alerts.](/lesson-images/ai-evals/production-monitoring.svg)

#### 3. Dashboards and alerts

Track, over time and by slice:

- Pass rates for key criteria (automated and judged).
- Refusal and over-refusal indicators.
- Feedback rates and implicit signals.
- Cost, latency, errors and timeouts.

Set **alerts** for sudden changes, such as a jump in refusals after a provider update or a drop in "same language" for one country.

#### 4. A/B tests

To compare versions with real users, split traffic randomly and compare **outcome metrics** (task completion, resolution, learning gains) as well as quality checks. Decide the metrics, duration and sample size **before** starting, watch **guardrail metrics** (safety, cost, complaints) throughout, and stop early if something goes wrong.

#### 5. Drift

Quality can change without any change on your side: **user behaviour** shifts (new topics, seasons, exam periods), **data sources** change, and external **APIs or models** are updated. Compare recent production samples with your test set regularly, and add new kinds of inputs to your test set.

#### 6. Privacy

Production evaluation uses real user data. Follow your privacy policy and the law: tell users how data is used, minimise and **anonymise**, restrict access to transcripts, set retention limits, and take extra care with children's data and sensitive topics.

> **Changes often (last checked December 2026).** Observability and evaluation platforms for LLM apps change rapidly. For the current details, see [the Inspect documentation](https://inspect.aisi.org.uk).

#### 7. Hana's dashboard

Suhak's dashboard shows daily pass rates for code-graded criteria on all conversations, judged criteria on a 2% sample, and a weekly teacher review of 50 conversations. In exam season, "too long" failures jump: stressed students ask for full worked solutions, and the tutor complies. The team adds an "exam revision" mode with clear rules, instead of letting the behaviour drift.

#### Your turn

1. List the explicit, implicit and business signals available for your app.
2. Choose cheap checks for all traffic and judged checks for a sample.
3. Sketch a dashboard with five charts and two alerts.
4. Write your privacy rules for using production data in evaluation.

> **Free route:** log to files or a free database and plot with free tools; judged sampling can start very small.

#### Official pages to bookmark

- [Inspect documentation](https://inspect.aisi.org.uk)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): measuring and monitoring`,
          lecture_notes: `#### Key points
- Signals: explicit feedback (sparse, biased), implicit signals (powerful in aggregate), business outcomes.
- Cheap graders on all traffic; calibrated judges on samples; human review on smaller samples.
- Dashboards by time and slice; alerts for sudden changes.
- A/B tests with predefined metrics, sample sizes and guardrails.
- Watch for drift in users, data and external models; protect privacy.

#### Words to know
- **Online evaluation:** evaluating a system on live traffic.
- **Implicit signal:** user behaviour that indicates satisfaction or failure.
- **Guardrail metric:** a metric that must not get worse during an experiment.
- **Drift:** changes over time in inputs or behaviour.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_06_02',
          section_id: 'sec_evl_06',
          title: '6.2 Human review and the improvement loop',
          type: 'article',
          summary: 'The loop, review queues, turning failures into tests, fixing well, reporting and documentation.',
          implementation_tip: 'Every confirmed failure becomes a regression test.',
          content: `### Human review and the improvement loop

Evals are only valuable if they lead to **better systems**. The most effective teams run a steady loop: review outputs, find failures, turn them into tests, fix, and confirm. This lesson brings the course together into a sustainable practice.

#### 1. The improvement loop

![The improvement loop: review production samples, categorise failures, add them as test cases, fix the system, confirm with evals, and release.](/lesson-images/ai-evals/improvement-loop.svg)

#### 2. Review queues

Set up a regular review: a sample of conversations (random, plus those flagged by graders, low ratings or escalations) reviewed by people with the right expertise. Give reviewers a simple form: which criteria failed, a category, a note. Rotate reviewers and keep sessions short to avoid fatigue.

#### 3. From failure to test

Every confirmed failure should become a **test case**, with the criterion it violates, and be added to the regression suite. Over time your test set becomes a record of everything you've learned, and the same mistake can't come back unnoticed.

#### 4. Fixing well

Common fixes, roughly from cheapest to most expensive:

1. **Clarify the prompt** (instructions, examples, output format).
2. **Improve context** (better retrieval, more relevant data, user profile).
3. **Add code** (validation, post-processing, routing to specialised prompts).
4. **Change models** or settings.
5. **Fine-tune** (only with clear evidence that cheaper fixes aren't enough, and good eval coverage).

After each fix, run the evals and check that **other criteria didn't get worse**.

#### 5. Reporting to stakeholders

Leaders need short, honest reports: the key criteria and their trends, what changed and why, the biggest remaining risks, and what you're doing next. Show **intervals** and **slices** rather than single impressive numbers, and say clearly what isn't measured.

#### 6. Documenting your evals

Keep a short document per system: success criteria, test-set sources and versions, graders and their calibration results, thresholds, known limitations, and the review process. It helps new team members, audits and customers, and it's part of what governance frameworks expect.

#### 7. Culture

Make looking at outputs **normal**: in team meetings, review a few real conversations together. Celebrate tests that catch problems. Treat evals as product code, with owners and reviews.

> **Changes often (last checked December 2026).** Evaluation practices and expectations from customers and regulators continue to grow. For the current details, see [the Claude documentation on developing tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).

#### 8. Hana, three months on

Suhak's weekly loop now takes two hours: a teacher reviews 50 conversations, new failures become tests (the suite has grown from 240 to 780 cases), and each fix is checked by the gate. Hana's monthly report to the CEO fits on one page: six criteria with trends and intervals, the worst slice, two risks and next steps. When a new model is released, the decision takes two days instead of two weeks.

#### Your turn

1. Design a weekly review: sample size, sources, reviewers and form.
2. Turn three failures you've found into regression tests.
3. Fix one failure using the cheapest effective fix, and confirm with evals.
4. Write a one-page eval report for a stakeholder.

> **Free route:** review queues can be a shared spreadsheet; everything else uses your existing evals.

#### Official pages to bookmark

- [Claude docs: develop test cases](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Stanford HELM](https://crfm.stanford.edu/helm/): an example of transparent evaluation reporting
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Loop: review, categorise, add tests, fix, confirm, release; every week.
- Review queues with random and flagged samples, the right expertise and simple forms.
- Every confirmed failure becomes a regression test.
- Fix cheaply first: prompt, context, code, model, then fine-tuning; check other criteria.
- Honest stakeholder reports with trends, intervals and slices; document your evals; make looking at outputs normal.

#### Words to know
- **Review queue:** a set of outputs waiting for human review.
- **Regression suite:** tests that ensure fixed problems stay fixed.
- **Fine-tuning:** further training a model on your own examples.
- **Eval documentation:** a record of criteria, data, graders, thresholds and limits.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_06_03',
          section_id: 'sec_evl_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of evals in production.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_evl_26',
              lesson_id: 'les_evl_06_03',
              question: 'Why are implicit signals useful even though each is noisy?',
              options: [
                'In aggregate they reveal patterns explicit feedback misses',
                'They remove the need for offline evals',
                'They are required by every privacy law',
                'They are always more accurate than human review',
              ],
              position: 1,
            },
            {
              id: 'q_evl_27',
              lesson_id: 'les_evl_06_03',
              question: 'Which is a sensible production monitoring setup?',
              options: [
                'No monitoring after launch',
                'Expensive judges on every message, with no budget limit',
                'Only reading thumbs-down feedback',
                'Cheap checks on all traffic and judges on a sample',
              ],
              position: 2,
            },
            {
              id: 'q_evl_28',
              lesson_id: 'les_evl_06_03',
              question: 'What is a guardrail metric in an A/B test?',
              options: [
                'The metric you most hope will improve during the experiment, such as sales',
                'The test’s start date',
                'A metric that must not get worse, such as safety or cost',
                'The number of users in each group',
              ],
              position: 3,
            },
            {
              id: 'q_evl_29',
              lesson_id: 'les_evl_06_03',
              question: 'What should happen to a confirmed failure found in review?',
              options: [
                'It is deleted from logs',
                'It becomes a test case in the regression suite',
                'It is used as a few-shot example in the test set',
                'It is forgotten once fixed',
              ],
              position: 4,
            },
            {
              id: 'q_evl_30',
              lesson_id: 'les_evl_06_03',
              question: 'Which fix should usually be tried first?',
              options: [
                'Clarifying the prompt or improving context',
                'Rewriting the entire application',
                'Fine-tuning a new model',
                'Switching to a different provider',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_evl_07',
      course_id: 'crs_ai_evals_35',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_evl_07_01',
          section_id: 'sec_evl_07',
          title: '7.1 Capstone: a complete eval suite',
          type: 'article',
          summary: 'Build a full eval suite for a real app and use it to make a decision.',
          implementation_tip: 'Ground every criterion in a real failure you’ve seen.',
          content: `### Capstone: a complete eval suite

Bring the course together by building a complete evaluation suite for a real LLM application and using it to make a decision.

![The capstone eval suite: success criteria from error analysis, a test set, graders, calibrated judges, statistics, CI gates, monitoring and a decision report.](/lesson-images/ai-evals/capstone-suite.svg)

#### 1. Requirements

1. **Error analysis:** notes on at least 50 outputs, failure categories with counts (Module 1).
2. **Success criteria:** at least five specific criteria, mostly pass/fail (Module 1).
3. **Test set:** at least 150 examples from at least three sources, tagged with slices, versioned, with a held-out portion (Module 2).
4. **Labels and agreement:** guidelines and kappa for at least two criteria (Module 2).
5. **Graders:** code graders with tests; at least one LLM judge calibrated against human labels on fresh examples (Module 3).
6. **System-specific evals:** RAG or agent evals if relevant, plus safety (both sides), a slice analysis and a robustness check (Module 4).
7. **A comparison:** two versions (prompt, model or retrieval setting) compared with repeats, intervals and a paired analysis (Module 5).
8. **Automation:** tiers and a gate script running automatically (Module 5).
9. **Monitoring plan:** signals, sampling, dashboard sketch, alerts and privacy rules (Module 6).
10. **Decision report** (one page) and **eval documentation** (Module 6).

> **Free route:** use a local open model or limited test calls, cached outputs, open-source tools and a free CI tier.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Grounding** | Criteria come from real failures |
| **Data** | Representative, sliced, clean and versioned |
| **Graders** | Tested code; calibrated judges with known error types |
| **Rigour** | Repeats, intervals, paired comparisons, held-out checks |
| **Automation** | Gates that would catch real regressions |
| **Communication** | Clear decision with honest uncertainty |

#### 3. Share it (optional)

Share your success criteria and one judge's calibration result in the lesson's **Q&A** tab (no user data), and review another learner's criteria.

#### Your turn

Build your suite and make your decision. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: error analysis, criteria, test set, labels, graders, system-specific evals, comparison, automation, monitoring plan, decision report.
- Ground criteria in real failures; calibrate judges; report uncertainty honestly.
- Free tools and cached outputs keep costs low.

#### Your checklist
- Error analysis, criteria and test set done.
- Graders tested and judges calibrated.
- Comparison with intervals completed.
- Gates, monitoring plan and report written.`,
          duration_seconds: 10800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_evl_07_02',
          section_id: 'sec_evl_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: Why and what.** Vibes vs evals; eval-driven development; quality, grounding, safety, fairness, cost, latency, reliability; component vs end-to-end; offline vs online; benchmarks shortlist, your evals decide. Error analysis with open and axial coding; specific, measurable, user-relevant criteria; pass/fail over vague scales; keep reading outputs.

**Module 2: Data.** Sources: logs, error analysis, experts, synthetic, adversarial; balanced sets; synthetic data along dimensions, reviewed; sizes; slices; versioning, held-out sets, no test leakage, anonymisation. Ground truth types; guidelines with borderline examples; Cohen's kappa; experts; changing truth.

**Module 3: Graders.** Code graders for precise checks; one criterion per grader; test graders; limits of string similarity; report criteria separately. LLM judges with clear rubrics, examples, reasoning then verdict, structured output; biases (verbosity, position, self-preference); calibration against humans; false passes vs false fails; pairwise in both orders; cost.

**Module 4: Systems.** RAG: recall@k, MRR, faithfulness, citations, abstention; fix retrieval first when recall is low. Agents: task success by final state, trajectories, efficiency, safety; sandboxes and simulated users; multi-turn tests. Safety both sides (harmful compliance and over-refusal); fairness by slice and counterfactuals; robustness to typos, paraphrases and languages; consistency.

**Module 5: Running evals.** Sources of variation; repeats; bootstrap confidence intervals; paired comparisons; sample sizes; avoiding overfitting and cherry-picking. CI triggers; smoke, regression and full tiers; gates for critical criteria, regressions, cost and latency; caching, pinning, metadata; model migrations.

**Module 6: Production.** Explicit, implicit and business signals; cheap checks on all traffic, judges on samples; dashboards, alerts; A/B tests with guardrails; drift; privacy. The improvement loop; review queues; failures become tests; cheapest effective fix; honest reporting; documentation; culture.

#### 2. Ten questions to test yourself

1. Why do LLM apps need evals rather than exact-match unit tests?
2. What is error analysis, and how does it lead to success criteria?
3. Name four sources of test examples.
4. What does a low Cohen's kappa tell you?
5. When should you use a code grader instead of a judge?
6. Name three biases of LLM judges and how to reduce them.
7. How do you evaluate retrieval separately from generation?
8. Why measure over-refusal?
9. Why compare versions on the same examples?
10. What should happen to a failure found in production?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: real failures, representative data, checked graders, honest uncertainty, automation and the improvement loop.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** your model providers' evaluation guidance, open-source frameworks such as Inspect and promptfoo, and published research on evaluation methods.
- **Next steps at ReactJav:** [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming), [RAG: Chat with Your Documents](/courses/rag-chat-with-your-documents) and [Deploying AI Apps to the Cloud](/courses/deploying-ai-apps-to-the-cloud-mlops-basics).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: why and what, data, graders, systems, running evals, production.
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
