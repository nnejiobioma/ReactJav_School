import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Product Managers. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_PRODUCT_MANAGEMENT_COURSE: Course = {
  id: 'crs_ai_product_management_43',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Product Managers',
  slug: 'ai-for-product-managers',
  description: 'Lead products with AI features from idea to launch. Learn what changes when software gives probabilistic answers, find problems where AI genuinely helps, prototype quickly, and design experiences people understand and trust. Define quality with evaluation sets, weigh cost, speed and model choice, write specs engineers can build and test, launch in safe stages, and measure real impact. Covers risk, accessibility, regulation and AI strategy. For product managers, founders and product-minded designers and engineers in any country. No coding required. Ends with an AI feature plan and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Intermediate',
  outcome_hook: 'Ship AI features that solve real problems, work reliably and earn users’ trust.',
  duration_weeks: 4,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'AI Opportunity Assessment',
    'AI Prototyping',
    'Human-AI Interaction Design',
    'Evaluation and Quality Criteria',
    'Cost and Latency Trade-offs',
    'AI Product Specs',
    'Staged Launches and Experiments',
    'AI Risk and Strategy',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 44.99,
  thumbnail_url: '/course-covers/ai-for-product-managers.svg',
  is_published: true,
  created_at: '2026-12-23T10:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_product_management_43',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_apm_00',
      course_id: 'crs_ai_product_management_43',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_apm_00_00',
          section_id: 'sec_apm_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Choose a product to work on throughout the course before Module 1.',
          content: `### Welcome to AI for Product Managers

Almost every product team is being asked to "add AI". Some AI features become the reason people love a product; many others are ignored, distrusted or quietly removed. The difference is rarely the model. It's **product management**: choosing the right problem, designing for uncertainty, defining quality, and launching carefully.

This course teaches the product skills that make AI features succeed. It's for **product managers, founders, and product-minded designers and engineers**, in any country. You don't need to code; you'll learn enough about how AI systems behave to make good decisions and work well with engineers.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

![The AI feature lifecycle: find the problem, prototype, define quality, build and evaluate, launch in stages, and measure and improve.](/lesson-images/ai-pm/ai-feature-lifecycle.svg)

#### 1. What you'll be able to do by the end

- Explain how AI features differ from traditional software and what that means for product work.
- Find problems where AI helps users, and recognise when it doesn't.
- Prototype AI features fast and test them with users.
- Design AI experiences that set expectations, give control and handle mistakes.
- Define quality with evaluation sets and weigh cost, speed and model choice.
- Write AI feature specs, launch in safe stages and measure impact.
- Manage AI risks and build an AI product strategy.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Product or project experience helpful; no coding |
| **Length** | About 15 hours: 4 weeks at about 3 to 4 hours a week |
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

**A running example.** You'll follow *Leila*, a product manager at *Tandem Trails*, a made-up travel booking app based in Istanbul with users across Europe and the Middle East, as she adds an AI trip-planning assistant. You'll also meet *Mateo*, a product manager at a made-up logistics software company in Buenos Aires, adding AI to summarise shipment problems for operations teams.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | What changes with AI; finding the right problems | About 2 hours |
| **2. Discovery and design** | Prototyping; designing AI experiences | About 2 hours 30 minutes |
| **3. Quality** | Defining quality with evals; cost, speed and model choice | About 2 hours 30 minutes |
| **4. Building with teams** | Specs for AI features; working with engineering | About 2 hours |
| **5. Launch** | Launching safely; measuring impact | About 2 hours |
| **6. Responsibility and strategy** | Risk and regulation; AI strategy and roadmaps | About 2 hours |
| **7. Capstone and final test** | An AI feature plan, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 4 hours |
| **Week 2** | Modules 3 and 4 | 4 hours |
| **Week 3** | Modules 5 and 6 | 4 hours |
| **Week 4** | The capstone, revision and the final test | 3 hours |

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

- **A computer** and access to at least one AI assistant for prototyping.
- **A product idea** or an existing product you can work on (real or made-up).
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** start from a user problem, not from the technology; define "good enough" before building; design for mistakes; launch in stages; and measure outcomes, not just usage.

#### 6. Related ReactJav courses

- [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals): quality measurement in depth.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): governance and law.
- [Integrating AI into Your Website](/courses/integrating-ai-into-your-website): how AI features are built.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- AI features succeed through good product management: right problem, design for uncertainty, defined quality, careful launch.
- For PMs, founders, designers and engineers in any country; no coding.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 15 hours.
- Golden rules: user problem first; define good enough; design for mistakes; stage launches; measure outcomes.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose a product (real or made-up) to work on throughout.
- Get access to an AI assistant for prototyping.
- List three user problems your product could solve better.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_apm_00_01',
          section_id: 'sec_apm_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_pre_1',
              lesson_id: 'les_apm_00_01',
              question: 'How do AI features differ most from traditional software features?',
              options: [
                'They cost nothing extra to run at scale',
                'They always give exactly the same answer to the same input',
                'They never need any testing before release',
                'They can give different, sometimes wrong, answers to similar inputs',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_apm_pre_2',
              lesson_id: 'les_apm_00_01',
              question: 'What is the best starting point for an AI feature?',
              options: [
                'A real user problem worth solving',
                'A competitor’s press release about AI',
                'A request to use AI somewhere, anywhere',
                'The newest model announced this month',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_apm_pre_3',
              lesson_id: 'les_apm_00_01',
              question: 'What is a “Wizard of Oz” prototype?',
              options: [
                'A prototype built only for children’s products',
                'A person secretly plays the AI to test the experience',
                'A slide deck describing an AI roadmap',
                'A finished feature released to all users',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_apm_pre_4',
              lesson_id: 'les_apm_00_01',
              question: 'What is an evaluation set?',
              options: [
                'A group of engineers who review code',
                'The set of users invited to a launch',
                'Example inputs with expected outcomes used to measure quality',
                'A list of competitors and the prices they charge for AI features',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_apm_pre_5',
              lesson_id: 'les_apm_00_01',
              question: 'Why launch AI features in stages?',
              options: [
                'To avoid writing any documentation',
                'Because app stores require monthly launches',
                'To make the feature seem more exclusive',
                'To catch problems while few users are affected',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_apm_pre_6',
              lesson_id: 'les_apm_00_01',
              question: 'Which metric best shows an AI feature is helping?',
              options: [
                'Whether users complete their task better or faster',
                'How many times the AI button is shown on screen each day',
                'How many models the team has tried',
                'How many words the AI writes per answer',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_apm_pre_7',
              lesson_id: 'les_apm_00_01',
              question: 'How should an AI feature handle its own mistakes?',
              options: [
                'Blame the user for unclear requests',
                'Make them easy to spot, fix and report',
                'Hide them so users keep trusting it',
                'Remove the undo button to keep it simple',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_apm_pre_8',
              lesson_id: 'les_apm_00_01',
              question: 'Should every product add AI features?',
              options: [
                'Yes, because users always want more AI',
                'Only if the feature uses the largest model',
                'No, only where they solve a real problem well',
                'Yes, or the product will fail within a year',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_01',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_apm_01_01',
          section_id: 'sec_apm_01',
          title: '1.1 What changes when products use AI',
          type: 'article',
          summary: 'Probabilistic behaviour, quality distributions, costs, drift and feature types.',
          implementation_tip: 'Manage the whole quality spread.',
          content: `### What changes when products use AI

Traditional features are **deterministic**: the same input gives the same output, and a bug is a bug. AI features are **probabilistic**: outputs vary, are sometimes wrong, and "correct" is often a matter of degree. That changes almost every part of product work.

#### 1. Five differences that matter

- **Quality is a distribution.** A feature might be excellent 85% of the time, fine 10% and wrong 5%. You manage the whole distribution, not a single behaviour.
- **You can't test every case.** You test with representative examples (evaluation sets) and keep watching after launch.
- **Running costs scale with use.** Each request uses paid compute; long inputs and outputs cost more.
- **Behaviour can change without code changes.** Model updates, new data or prompt edits shift results.
- **Users need new mental models.** They must learn what the feature can do, when to trust it, and how to correct it.

![Comparison of traditional and AI features: traditional is predictable, pass or fail testing, fixed cost; AI varies, needs evaluation sets, has per-use cost, and can change with model updates.](/lesson-images/ai-pm/deterministic-vs-probabilistic.svg)

#### 2. What stays the same

User needs, clear problems, good design, measurement, and working well with engineering, design, legal and support. AI raises the stakes on all of them.

#### 3. Kinds of AI features

- **Generate:** drafts, summaries, images.
- **Understand:** classify, extract, search by meaning.
- **Converse:** assistants and chat.
- **Act:** agents that take steps in tools.
- **Predict and recommend:** rankings, forecasts, suggestions.

Each has different risks: generation can invent things, agents can take wrong actions, recommendations can be unfair.

![A bar chart of made-up quality ratings for 200 AI answers: excellent 120, acceptable 52, poor 20, harmful or wrong 8.](/lesson-images/ai-pm/quality-spread.svg)

#### 4. Your new responsibilities

Define acceptable quality, decide what happens when the AI is wrong, budget running costs, plan monitoring, and make sure risks are reviewed.

> **Changes often (last checked December 2026).** Model capabilities and the kinds of AI features that are practical change quickly. For the current details, see [the People + AI Guidebook](https://pair.withgoogle.com/guidebook/).

#### 5. Leila's realisation

Leila's first plan: "AI assistant plans whole trips." After a week of tests she sees it suggests closed attractions and impossible train times about one answer in ten. She reframes: the assistant drafts an itinerary using **only** live data from Tandem Trails' booking systems, and travellers edit it.

#### Your turn

1. List the AI features in two products you use and classify them.
2. For one, describe its quality spread as you've experienced it.
3. Write three ways your product's work would change with an AI feature.
4. Identify who else (legal, support, data) should be involved.

> **Free route:** everything in this lesson uses products you already have.

#### Official pages to bookmark

- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- AI features are probabilistic: quality is a distribution, testing uses representative examples.
- Costs scale with use; behaviour can change without code changes; users need new mental models.
- Feature kinds: generate, understand, converse, act, predict and recommend, each with different risks.
- PMs define acceptable quality, error handling, cost, monitoring and risk review.

#### Words to know
- **Deterministic:** same input, same output.
- **Probabilistic:** outputs vary with likelihoods.
- **Quality distribution:** how outputs spread from excellent to wrong.
- **Mental model:** a user's understanding of how something works.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_apm_01_02',
          section_id: 'sec_apm_01',
          title: '1.2 Finding the right problems',
          type: 'article',
          summary: 'Where AI helps and doesn’t, key questions, automation levels and opportunity briefs.',
          implementation_tip: 'Start from user problems.',
          content: `### Finding the right problems

The most common AI product mistake is starting with "where can we use AI?" instead of "what problem do users have?". Good AI opportunities sit where a real need meets what AI does well, at an acceptable risk.

#### 1. Where AI tends to help

- Tasks with **lots of unstructured information** (text, documents, images).
- **Drafting** where a person reviews.
- **Search and question answering** over your content.
- **Classification and routing** at volume.
- **Personalisation** where a rough fit beats none.

#### 2. Where it often doesn't

- When a **simple rule, form or better UI** would solve it.
- When answers must be **exactly right** every time and can't be checked.
- When you lack the **data** or content the AI needs.
- When users don't trust or want automation for that task.

![A two-by-two matrix of AI opportunities by user value and AI fit: high value and high fit is the sweet spot; high value low fit needs a non-AI solution or research; low value high fit is a distraction; low value low fit is ignored.](/lesson-images/ai-pm/opportunity-matrix.svg)

#### 3. Questions to ask

1. What is the user trying to achieve, and what's painful today?
2. How do we know (research, data, support tickets)?
3. What does "better" look like, measurably?
4. What happens if the AI is wrong? Who notices, and how bad is it?
5. Could a non-AI change solve most of it?

#### 4. Automation levels

Decide how much the AI does: **suggest** (user decides), **draft** (user edits and approves), **act with confirmation**, or **act automatically**. Start lower when mistakes are costly or trust is new.

![A static one-page opportunity brief: user problem, evidence, success measure, cost of a mistake, non-AI alternative considered, and chosen automation level.](/lesson-images/ai-pm/opportunity-brief.svg)

> **Changes often (last checked December 2026).** Practical AI use cases expand as models improve. For the current details, see [the Microsoft Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/).

#### 5. Mateo's better problem

Mateo's leadership asks for "an AI chatbot". Support tickets show operations staff spend an hour a day reading long shipment problem threads. Mateo proposes AI summaries of each problem with the next action suggested: smaller, more valuable and easier to check.

#### Your turn

1. List five user problems in your product, with evidence.
2. Place them on the value and fit matrix.
3. Write an opportunity brief for the best one.
4. Choose an automation level and justify it.

> **Free route:** use your own research notes, support tickets or public reviews.

#### Official pages to bookmark

- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)`,
          lecture_notes: `#### Key points
- Start from user problems; AI helps with unstructured information, drafting, search, routing and personalisation.
- AI often isn't the answer when rules or better UI work, exactness is required, data is missing, or trust is low.
- Ask about the user goal, evidence, measurable improvement, cost of mistakes and non-AI options.
- Choose an automation level: suggest, draft, act with confirmation, or act automatically.

#### Words to know
- **AI fit:** how well AI's strengths match a task.
- **Opportunity brief:** a short case for a feature.
- **Automation level:** how much the AI does without a person.
- **Evidence:** research or data showing a problem is real.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_01_03',
          section_id: 'sec_apm_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI product foundations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_01',
              lesson_id: 'les_apm_01_03',
              question: 'Why is AI quality described as a distribution?',
              options: [
                'Quality depends only on the colour of the interface',
                'Quality can be checked fully with one single test',
                'Every output is either perfect or broken, nothing between',
                'Outputs range from excellent to wrong across many requests',
              ],
              position: 1,
            },
            {
              id: 'q_apm_02',
              lesson_id: 'les_apm_01_03',
              question: 'What can change an AI feature’s behaviour without a code change?',
              options: [
                'A model update or a prompt edit',
                'Renaming the product team’s chat channel',
                'A change to the office opening hours',
                'A new logo on the marketing website',
              ],
              position: 2,
            },
            {
              id: 'q_apm_03',
              lesson_id: 'les_apm_01_03',
              question: 'Which problem is usually a poor fit for AI?',
              options: [
                'Drafting replies that a person then reviews',
                'Searching thousands of help articles by meaning',
                'Summarising long support threads every day',
                'One a simple rule or form would solve',
              ],
              position: 3,
            },
            {
              id: 'q_apm_04',
              lesson_id: 'les_apm_01_03',
              question: 'A mistake would be costly and users don’t trust AI yet. Which automation level fits?',
              options: [
                'Act automatically but only at night',
                'Suggest or draft, with the user deciding',
                'Act automatically with no review at all',
                'Act automatically and hide the AI’s role',
              ],
              position: 4,
            },
            {
              id: 'q_apm_05',
              lesson_id: 'les_apm_01_03',
              question: 'What should an opportunity brief include?',
              options: [
                'Only the launch date and press release',
                'Only a list of competitors using AI',
                'The user problem, evidence, success measure and cost of mistakes',
                'Only the name of the model to be used and the team that will build it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_02',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 2: Discovery and design',
      position: 3,
      lessons: [
        {
          id: 'les_apm_02_01',
          section_id: 'sec_apm_02',
          title: '2.1 Prototyping AI features',
          type: 'article',
          summary: 'Prompt prototypes, Wizard of Oz, clickable prototypes and user testing.',
          implementation_tip: 'Twenty realistic examples teach a lot.',
          content: `### Prototyping AI features

You can learn more in two days of prototyping than in two months of planning. AI makes prototyping unusually fast because a prompt can stand in for a feature.

#### 1. Prompt prototypes

Write the feature as a prompt in an AI assistant: the instructions, example inputs, and the output format. Run it on **20 real examples** (anonymised). You'll quickly see what works, what fails, and what information is missing.

\`\`\`text
You help travellers plan multi-city trips using only the options below.
Traveller request: {request}
Available trains, flights and hotels (live data): {options}
Return a day-by-day plan with times, and list anything you couldn't fit.
Never invent a train, flight or hotel that isn't in the data.
\`\`\`

#### 2. Wizard of Oz

A person behind the scenes plays the AI while users interact with a mock interface. It tests whether users want the feature and understand it, before anything is built.

#### 3. Clickable prototypes

Combine a design prototype with real AI outputs (generated in advance or live) to test the full experience, including loading states, errors and editing.

![A ladder of prototypes from cheapest to most realistic: a prompt in an AI assistant, Wizard of Oz with a person playing the AI, a clickable design with real outputs, and a small working pilot.](/lesson-images/ai-pm/prototype-ladder.svg)

#### 4. What to learn from prototypes

- Can the AI do the task well enough, on realistic inputs?
- What data or context does it need?
- Do users want it, understand it and trust it appropriately?
- What are the common failures, and how bad are they?
- Rough cost and speed.

#### 5. Testing with users

Watch users try the prototype. Ask what they expected, when they'd trust the output, and what they'd do if it was wrong. Note where they over-trust (accept wrong answers) or under-trust (ignore good ones).

![A static prototype test log: 20 requests tested, 14 good, 4 needed edits, 2 wrong with an invented train flagged, and insights about missing data and user expectations.](/lesson-images/ai-pm/prototype-log.svg)

> **Changes often (last checked December 2026).** Prototyping tools for AI features, including design tools with built-in AI, change constantly. For the current details, see [the People + AI Guidebook](https://pair.withgoogle.com/guidebook/).

#### 6. Leila's learning

Two invented trains in 20 tests tell Leila the assistant must be **grounded** in live timetable data. Wizard of Oz sessions show travellers want to edit the plan, not accept it whole. Both shape the spec.

#### Your turn

1. Write a prompt prototype for your feature and run it on 20 realistic examples.
2. Record good, needs-edit and wrong results.
3. Run a Wizard of Oz or clickable test with three people.
4. Write five things you learned.

> **Free route:** a free AI assistant and paper or free design tools are enough.

#### Official pages to bookmark

- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [Claude documentation: prompt engineering](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- Prompt prototypes on 20 realistic examples reveal quality, failures and missing data fast.
- Wizard of Oz tests desire and understanding before building.
- Clickable prototypes test the full experience.
- Learn about quality, data needs, user trust, failures, cost and speed.
- Watch for over-trust and under-trust.

#### Words to know
- **Prompt prototype:** a feature simulated with a prompt.
- **Wizard of Oz:** a person secretly plays the system.
- **Grounding:** basing outputs on supplied data.
- **Over-trust:** accepting wrong AI outputs.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_02_02',
          section_id: 'sec_apm_02',
          title: '2.2 Designing AI experiences',
          type: 'article',
          summary: 'Expectations, sources, control, errors, feedback, labels and accessibility.',
          implementation_tip: 'Design for mistakes.',
          content: `### Designing AI experiences

Good AI experiences help people understand what the AI can do, decide how much to rely on it, and recover easily when it's wrong.

#### 1. Set expectations

Explain what the feature does and doesn't do, in the moment. "Plans trips using Tandem Trails' live options. Check times before booking." Avoid overpromising ("perfect itineraries").

#### 2. Show the basis

Show sources, data used, or reasons where possible ("Based on 3 trains available on 14 March"). People calibrate trust better when they can check.

#### 3. Give control

- Let users **edit, regenerate, undo** and **choose** between options.
- Make it easy to **turn the feature off** or use the non-AI path.
- Ask before **actions** that matter.

![Six design principles for AI experiences: set expectations, show the basis, give control, handle errors, learn from feedback, and be clear it is AI.](/lesson-images/ai-pm/design-principles.svg)

#### 4. Design for errors

Plan for wrong, incomplete and slow results: helpful messages, easy correction, and a clear path to a person or a non-AI option. For high-stakes outputs, make review a natural step.

#### 5. Feedback

Simple thumbs up or down with optional reasons, and easy reporting of harmful outputs. Tell users how feedback is used, and actually use it.

#### 6. Labelling and accessibility

Make clear when content is AI-generated. Make AI features accessible: keyboard use, screen reader announcements for streaming text, clear focus, and plain language.

![A static mockup of an AI trip plan screen: an AI label, a three-day plan with sources for each train, an edit button, a regenerate button, a feedback control, and a note to check times before booking.](/lesson-images/ai-pm/ui-mockup.svg)

> **Changes often (last checked December 2026).** Design guidance for AI experiences is updated as practice matures. For the current details, see [the Microsoft Guidelines for Human-AI Interaction and the PAIR Guidebook](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/).

#### 7. Mateo's summary design

Mateo's shipment summaries link each statement to the message it came from, have a "not right?" button, and show "suggested next step" as a suggestion with one-click options rather than an automatic action.

#### Your turn

1. Write the in-product text that sets expectations for your feature.
2. Sketch a screen applying the six principles.
3. Design the error and empty states.
4. Check your design against an accessibility list.

> **Free route:** paper sketches or free design tools are enough.

#### Official pages to bookmark

- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [W3C: WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/)`,
          lecture_notes: `#### Key points
- Set expectations honestly; show sources or reasons.
- Give control: edit, regenerate, undo, choose, opt out, confirm actions.
- Design for errors and slowness; offer a path to a person or non-AI option.
- Collect and use feedback; label AI content; make features accessible.

#### Words to know
- **Trust calibration:** users trusting AI as much as it deserves.
- **Regenerate:** asking the AI for another output.
- **Empty state:** what users see when there's no result.
- **AI label:** a marker showing content was AI-generated.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_02_03',
          section_id: 'sec_apm_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of discovery and design.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_06',
              lesson_id: 'les_apm_02_03',
              question: 'What is a quick, cheap first prototype for an AI feature?',
              options: [
                'A television advert describing the feature',
                'A year-long research project before any test',
                'A prompt tested on 20 realistic examples',
                'A fully engineered feature released to all users',
              ],
              position: 1,
            },
            {
              id: 'q_apm_07',
              lesson_id: 'les_apm_02_03',
              question: 'What does a Wizard of Oz test mainly tell you?',
              options: [
                'Which programming language engineers should use',
                'Exactly how much the model will cost to run',
                'How many servers the feature will need',
                'Whether users want and understand the experience',
              ],
              position: 2,
            },
            {
              id: 'q_apm_08',
              lesson_id: 'les_apm_02_03',
              question: 'A prototype invents train times. What design change helps most?',
              options: [
                'Add more emojis to the AI’s answers',
                'Hide the times so users can’t see errors',
                'Ground it in live data and show the source',
                'Make the font larger on the results page',
              ],
              position: 3,
            },
            {
              id: 'q_apm_09',
              lesson_id: 'les_apm_02_03',
              question: 'Which is an example of giving users control?',
              options: [
                'Hiding which content came from the AI',
                'Edit, regenerate and undo buttons',
                'Removing the option to turn the AI off',
                'Automatically booking without asking first',
              ],
              position: 4,
            },
            {
              id: 'q_apm_10',
              lesson_id: 'les_apm_02_03',
              question: 'Why show sources or reasons for AI outputs?',
              options: [
                'Users can check them and calibrate their trust',
                'It replaces the need for any testing',
                'It is required for every image on the web',
                'It makes the page load more slowly, which users read as quality',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_03',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 3: Quality',
      position: 4,
      lessons: [
        {
          id: 'les_apm_03_01',
          section_id: 'sec_apm_03',
          title: '3.1 Defining quality with evals',
          type: 'article',
          summary: 'Success criteria, evaluation sets, scoring and launch bars.',
          implementation_tip: 'Set the bar before you see results.',
          content: `### Defining quality with evals

"Is it good enough to launch?" is the central question for AI features. You answer it with **evaluation sets** and clear quality criteria, agreed before building.

#### 1. Success criteria

Turn vague goals into measurable criteria. "Great trip plans" becomes:

- 95% of plans contain **only real** options from live data.
- 85% are rated "good or excellent" by reviewers on a rubric.
- Average time to a bookable plan under 3 minutes in tests.
- No plans with impossible connections.

#### 2. Evaluation sets

Collect **50 to 300 realistic examples** covering common cases, hard cases, edge cases and risky cases, with what a good answer looks like. Keep them fixed so you can compare versions.

![The evaluation loop: collect examples, define criteria, run the feature, score results, and improve, repeating for every change.](/lesson-images/ai-pm/eval-loop.svg)

#### 3. Ways to score

- **Automatic checks:** format, length, required fields, whether cited items exist in the data.
- **Human review** with a rubric (for example 1 to 4 on accuracy, usefulness, tone).
- **Model-graded** scoring for scale, checked against human ratings on a sample.

#### 4. Who decides "good enough"?

The PM leads, with design, engineering, domain experts, and legal or safety where relevant. Write the bar down before seeing results, so you don't lower it to fit.

![A static eval scorecard comparing two versions: real options only 91% to 98%, good or excellent 78% to 87%, impossible connections 3 to 0, and median response time 6 to 7 seconds flagged as slightly slower.](/lesson-images/ai-pm/scorecard.svg)

#### 5. Beyond launch

Evals don't stop at launch. Add real failures to the set, re-run on every prompt, model or data change, and watch live quality (Module 5).

> **Changes often (last checked December 2026).** Evaluation tools and practices are developing quickly. For the current details, see [Inspect (an open-source evaluation framework) and ReactJav’s evals course](https://inspect.aisi.org.uk).

#### 6. Mateo's rubric

Mateo's team rates summaries on accuracy (every fact traceable), completeness (key problem and status) and usefulness (next step clear). Operations leads review 60 examples; the team iterates until 90% score 3 or 4 on all three.

#### Your turn

1. Write four measurable success criteria for your feature.
2. Draft 30 evaluation examples across case types.
3. Write a scoring rubric.
4. Decide the launch bar and who signs it off.

> **Free route:** a spreadsheet is enough for eval sets and scoring.

#### Official pages to bookmark

- [Inspect (open-source evaluation framework)](https://inspect.aisi.org.uk)
- [Claude documentation: defining success criteria and evaluations](https://platform.claude.com/docs/en/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Turn goals into measurable success criteria before building.
- Evaluation sets: 50 to 300 realistic examples across common, hard, edge and risky cases.
- Score with automatic checks, human rubrics and checked model grading.
- Set the launch bar in advance with the right people.
- Keep evaluating after launch.

#### Words to know
- **Success criteria:** measurable targets for quality.
- **Evaluation set:** fixed examples for measuring quality.
- **Rubric:** a scoring guide.
- **Launch bar:** the quality level required to ship.`,
          duration_seconds: 3900,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_03_02',
          section_id: 'sec_apm_03',
          title: '3.2 Cost, speed and model choice',
          type: 'article',
          summary: 'Cost and speed drivers, levers, unit economics and choosing models.',
          implementation_tip: 'Smallest model that meets the bar.',
          content: `### Cost, speed and model choice

Every AI request has a running cost and takes time. Product managers balance quality, cost and speed, and make sure the feature makes sense economically.

#### 1. What drives cost

Most AI services charge by the amount of text processed (**tokens**) in and out, so cost depends on prompt length (including any documents or data you add), output length, the model chosen, and how often the feature is used. Images, audio and long conversations add more.

#### 2. What drives speed

Model size and settings, output length, extra steps (searches, tool calls), and network. Users notice delays above a second or two; streaming text helps perceived speed.

![The three-way trade-off between quality, cost and speed, with levers: model choice, prompt length, output length, caching and routing.](/lesson-images/ai-pm/tradeoff-triangle.svg)

#### 3. Unit economics without prices

Prices change too often to quote, but the method lasts:

1. Estimate **tokens per request** (input plus output) from your prototype.
2. Multiply by **requests per user per month** and number of users.
3. Look up current prices for the models you're considering.
4. Compare with the **value** per user (revenue, saved time, retention).

#### 4. Choosing models

Test several models on your eval set. Pick the **smallest or fastest that meets your quality bar**, and keep the option to switch. Consider data handling terms, regions, and reliability too.

![A static model comparison table: three made-up options with eval score, median time and relative cost, with the chosen one meeting the bar at medium cost and one failing the quality bar flagged.](/lesson-images/ai-pm/model-compare.svg)

> **Changes often (last checked December 2026).** Model options, prices and speed change frequently. For the current details, see [your model provider’s documentation and pricing pages](https://platform.claude.com/docs/en/).

#### 5. Leila's budget

Leila's prototype uses about 6,000 tokens per plan because it includes live options. By sending only options for the requested cities and dates, the team halves it, cutting cost and response time without hurting eval scores.

#### Your turn

1. Estimate tokens per request from your prototype.
2. Build a simple monthly usage and cost model (with current prices you look up).
3. Test two or three models on your eval set.
4. List three ways to cut cost or time.

> **Free route:** a spreadsheet and free trial credits are enough.

#### Official pages to bookmark

- [Claude documentation (models, tokens, prompt caching)](https://platform.claude.com/docs/en/)
- [Inspect (open-source evaluation framework)](https://inspect.aisi.org.uk)
- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)`,
          lecture_notes: `#### Key points
- Cost depends on tokens in and out, model, and usage volume.
- Speed depends on model, output length, extra steps and network; streaming helps.
- Levers: model choice, prompt and output length, caching, routing, batching.
- Unit economics: tokens per request × usage × current price vs value.
- Choose the smallest or fastest model that meets the bar; re-test on updates.

#### Words to know
- **Token:** a unit of text used for pricing and limits.
- **Unit economics:** cost and value per user or action.
- **Routing:** sending requests to different models.
- **Caching:** reusing repeated work to save time and cost.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_03_03',
          section_id: 'sec_apm_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI quality and economics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_11',
              lesson_id: 'les_apm_03_03',
              question: 'What turns “great answers” into something you can test?',
              options: [
                'A promise from the model provider’s website',
                'A single impressive demo shown to the leadership team',
                'A long meeting about what great means',
                'Measurable success criteria with an evaluation set',
              ],
              position: 1,
            },
            {
              id: 'q_apm_12',
              lesson_id: 'les_apm_03_03',
              question: 'When should the launch quality bar be set?',
              options: [
                'Only after launch, from user complaints',
                'Never; quality is subjective',
                'Before seeing the results',
                'After seeing the results, to fit them',
              ],
              position: 2,
            },
            {
              id: 'q_apm_13',
              lesson_id: 'les_apm_03_03',
              question: 'How should model-graded scoring be used?',
              options: [
                'Trusted fully without any human checks',
                'Checked against human ratings on a sample',
                'Used only for formatting checks',
                'Avoided completely in all situations',
              ],
              position: 3,
            },
            {
              id: 'q_apm_14',
              lesson_id: 'les_apm_03_03',
              question: 'Which model should you usually choose?',
              options: [
                'The smallest or fastest one that meets your quality bar',
                'Always the largest model available, regardless of cost or speed',
                'Whichever model was released most recently',
                'The cheapest model even if it fails the bar',
              ],
              position: 4,
            },
            {
              id: 'q_apm_15',
              lesson_id: 'les_apm_03_03',
              question: 'What is a reliable way to cut cost without hurting quality?',
              options: [
                'Run each request three times and pick one',
                'Send only the context the request needs',
                'Make every answer as long as possible',
                'Remove all testing to save engineering time',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_04',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 4: Building with teams',
      position: 5,
      lessons: [
        {
          id: 'les_apm_04_01',
          section_id: 'sec_apm_04',
          title: '4.1 Specs for AI features',
          type: 'article',
          summary: 'Spec sections, behaviour examples, guardrails and failure states.',
          implementation_tip: 'Examples are the spec.',
          content: `### Specs for AI features

A traditional spec describes exact behaviour. An AI feature spec describes **intended behaviour, examples, quality bars and failure handling**, because exact outputs can't be specified.

#### 1. What an AI feature spec contains

1. **Problem and users:** who, what job, evidence.
2. **Scope:** what the feature does and explicitly doesn't do.
3. **Inputs and context:** what data the AI receives, from where, and what it must never receive.
4. **Behaviour examples:** 10 to 20 example inputs with good outputs, plus examples of bad outputs to avoid.
5. **Quality bar:** success criteria and the eval set (Module 3).
6. **Guardrails:** rules (never invent bookings; never give visa advice; refuse harmful requests).
7. **Failure handling:** what users see when the AI is wrong, slow, unsure or unavailable.
8. **Human control:** edit, approve, undo, opt out.
9. **Cost and speed targets.**
10. **Launch and measurement plan** (Module 5) and **risks** (Module 6).

![The layers of an AI feature spec: problem and scope, inputs and context, behaviour examples, quality bar and evals, guardrails and failure handling, and launch and measurement.](/lesson-images/ai-pm/spec-layers.svg)

#### 2. Examples are the spec

Engineers and models both learn most from examples. Include typical, tricky and "should refuse" cases. These examples often become part of the prompt and the eval set.

#### 3. Write the failure states

For each failure (wrong, incomplete, slow, no answer, refused, service down), write the user experience. It's the most commonly forgotten part of AI specs.

![A static failure-state table: no options found, AI unsure, slow response over 10 seconds, request outside scope such as visa questions, and service unavailable, each with the user experience.](/lesson-images/ai-pm/failure-table.svg)

> **Changes often (last checked December 2026).** Spec templates for AI features vary between companies and evolve with tools. For the current details, see [the People + AI Guidebook](https://pair.withgoogle.com/guidebook/).

#### 4. Mateo's spec

Mateo's spec includes 15 real shipment threads with ideal summaries, five threads where the right answer is "not enough information", a rule never to assign blame to named people, and a fallback showing the latest three messages if summaries fail.

#### Your turn

1. Write a spec for your feature using the ten sections.
2. Include ten behaviour examples (with two "should refuse" or "not enough information").
3. Write all failure states.
4. Review it with an engineer or designer (or a peer).

> **Free route:** a document and your prototype examples are enough.

#### Official pages to bookmark

- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [Claude documentation: prompt engineering](https://platform.claude.com/docs/en/)`,
          lecture_notes: `#### Key points
- AI specs describe intended behaviour, examples, quality bars and failure handling.
- Ten sections: problem, scope, inputs, examples, quality bar, guardrails, failures, human control, cost and speed, launch and risks.
- Examples are the most useful part; include should-refuse cases.
- Write every failure state; the product must still work when AI doesn't.

#### Words to know
- **Guardrail:** a rule limiting AI behaviour.
- **Failure state:** what users experience when something goes wrong.
- **Behaviour example:** an input with a good (or bad) output.
- **Scope:** what's in and out of the feature.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_04_02',
          section_id: 'sec_apm_04',
          title: '4.2 Working with engineering and data',
          type: 'article',
          summary: 'The build loop, PM contributions, build versus buy and data needs.',
          implementation_tip: 'Scores, not tickets.',
          content: `### Working with engineering and data

AI features are built through fast iteration on prompts, data and evaluation. Product managers who understand the loop make better calls about time, risk and trade-offs.

#### 1. The build loop

Engineers change prompts, context, tools or models; run the eval set; review failures; repeat. Progress is measured by eval scores, not tickets closed. Plan for several iteration cycles.

![The AI build loop: change prompt, context or model, run evals, review failures, decide what to change next, and track scores over versions.](/lesson-images/ai-pm/build-loop.svg)

#### 2. What PMs contribute

- Clear examples and judgement on good versus bad outputs.
- Prioritising which failures matter most to users.
- Access to data and domain experts.
- Decisions on trade-offs (quality vs cost vs speed vs scope).
- Saying "good enough" against the agreed bar.

#### 3. Build, buy or partner

- **Buy** an off-the-shelf AI feature (in a platform you use) when it's not core to your product.
- **Build on model APIs** when the experience is core and needs your data and design.
- **Partner** with specialists for hard domains.
Consider data handling, lock-in, cost and how fast each option improves.

#### 4. Data needs

AI features often need content (help articles, product data), examples (for prompts and evals), and feedback data. Plan where it comes from, who owns it, its quality, and whether you have the right to use it (privacy, contracts).

![A static iteration history: five versions of a summary feature with what changed and the eval score, rising from 62% to 91%, with one regression flagged when a model change lowered accuracy.](/lesson-images/ai-pm/iteration-history.svg)

> **Changes often (last checked December 2026).** AI platforms, build-versus-buy options and tooling for prompt versioning change quickly. For the current details, see [your model provider’s documentation](https://platform.claude.com/docs/en/).

#### 5. Leila's partnership

Leila's team builds the trip planner on a model API (it's core to the product), but buys an off-the-shelf AI tool for drafting support replies (not core). She makes sure both vendors' data terms allow use with customer data.

#### Your turn

1. Draw the build loop for your feature and estimate cycles.
2. List your data needs and owners.
3. Decide build, buy or partner, with reasons.
4. Agree how progress will be reported (eval scores by version).

> **Free route:** planning documents and a spreadsheet are enough.

#### Official pages to bookmark

- [Claude documentation](https://platform.claude.com/docs/en/)
- [Inspect (open-source evaluation framework)](https://inspect.aisi.org.uk)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- AI features are built by iterating on prompts, context, tools and models against evals.
- PMs contribute examples, failure priorities, data access, trade-off decisions and the "good enough" call.
- Build, buy or partner depending on how core the feature is, data terms, lock-in and cost.
- Plan data sources, ownership, quality and rights.

#### Words to know
- **Iteration:** a cycle of change and measurement.
- **Regression:** a drop in quality after a change.
- **Lock-in:** difficulty switching providers.
- **Data rights:** permission to use data for a purpose.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_04_03',
          section_id: 'sec_apm_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of building AI features.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_16',
              lesson_id: 'les_apm_04_03',
              question: 'What replaces exact outputs in an AI feature spec?',
              options: [
                'A list of every possible user input',
                'Behaviour examples and quality bars',
                'A guarantee that answers are always correct',
                'The model provider’s marketing description',
              ],
              position: 1,
            },
            {
              id: 'q_apm_17',
              lesson_id: 'les_apm_04_03',
              question: 'Which part of AI specs is most often forgotten?',
              options: [
                'The list of people in the meeting',
                'The date the spec was written',
                'The product name in the document title',
                'Failure states and what users see',
              ],
              position: 2,
            },
            {
              id: 'q_apm_18',
              lesson_id: 'les_apm_04_03',
              question: 'How is progress on an AI feature best measured during building?',
              options: [
                'Number of meetings held each sprint',
                'Eval scores across versions',
                'Lines of code written by engineers',
                'Number of tickets closed each week',
              ],
              position: 3,
            },
            {
              id: 'q_apm_19',
              lesson_id: 'les_apm_04_03',
              question: 'When is buying an off-the-shelf AI feature sensible?',
              options: [
                'Whenever the vendor has a famous logo',
                'Only if your data can never be shared with anyone',
                'When the feature isn’t core to your product',
                'When the feature is your product’s main reason to exist',
              ],
              position: 4,
            },
            {
              id: 'q_apm_20',
              lesson_id: 'les_apm_04_03',
              question: 'A new model lowers eval accuracy. What should happen?',
              options: [
                'Treat it as a regression and keep the better version until fixed',
                'Lower the launch bar to match the new score',
                'Ship it anyway because it is the newest model and users expect upgrades',
                'Delete the eval set so the drop disappears',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_05',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 5: Launch',
      position: 6,
      lessons: [
        {
          id: 'les_apm_05_01',
          section_id: 'sec_apm_05',
          title: '5.1 Launching safely',
          type: 'article',
          summary: 'Red-teaming, guardrails, kill switches, staged rollouts, messaging and incidents.',
          implementation_tip: 'Small first, reversible always.',
          content: `### Launching safely

Even a feature that passed its evals will meet inputs nobody imagined. Launch so problems are found early, affect few people and can be reversed fast.

#### 1. Before launch

- **Red-teaming:** people (and tests) try to make the feature fail or misbehave: harmful requests, prompt injection, edge cases, sensitive topics.
- **Guardrails:** input and output checks for the risks that matter.
- **Monitoring and alerts** ready from day one.
- **A kill switch:** a way to turn the feature off instantly without a release.
- **Support briefed** on what the feature does and how to escalate problems.

![A staged rollout: internal users first, then 1% of users, 10%, 50%, and everyone, with checks of quality and incidents at each stage.](/lesson-images/ai-pm/staged-rollout.svg)

#### 2. Staged rollout

Start with internal users, then a small percentage, increasing only when quality, safety and business metrics look healthy. Define **go and no-go criteria** for each step in advance.

#### 3. Communicating the launch

Tell users what the feature does, its limits, that it's AI, and how to give feedback. Don't overclaim in marketing; overclaiming damages trust and can create legal risk.

#### 4. Incidents

When something goes wrong (harmful output, data exposure, a viral screenshot), have a plan: who decides, how to switch off or limit the feature, how to communicate, and how to fix and learn.

![A static launch checklist: red-team done, guardrails on, monitoring and alerts on, kill switch tested, support briefed, go/no-go criteria written, with the marketing copy flagged as overclaiming.](/lesson-images/ai-pm/launch-checklist.svg)

> **Changes often (last checked December 2026).** Release tooling (feature flags, guardrail services) and practices change often. For the current details, see [the OWASP Top 10 for LLM Applications and your platform’s docs](https://genai.owasp.org/llm-top-10/).

#### 5. Leila's 1% stage

At 1%, monitoring flags plans that ignore users' stated budgets. The team pauses at 1%, adds budget to the eval set and prompt, re-tests, and continues to 10% a week later.

#### Your turn

1. Plan a red-team session with five scenarios.
2. Write go and no-go criteria for three rollout stages.
3. Describe your kill switch and incident roles.
4. Write honest launch messaging.

> **Free route:** feature flags and staged rollouts are available in many free tools; plans can be written in a document.

#### Official pages to bookmark

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)`,
          lecture_notes: `#### Key points
- Before launch: red-teaming, guardrails, monitoring, a tested kill switch, briefed support.
- Stage rollouts with go and no-go criteria written in advance.
- Communicate honestly; don't overclaim.
- Have an incident plan: decide, limit, communicate, fix, learn.

#### Words to know
- **Red-teaming:** deliberately trying to make a system fail.
- **Kill switch:** an instant way to turn a feature off.
- **Staged rollout:** releasing to growing shares of users.
- **Go / no-go criteria:** conditions for moving to the next stage.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_05_02',
          section_id: 'sec_apm_05',
          title: '5.2 Measuring impact',
          type: 'article',
          summary: 'Outcome, quality and guardrail metrics, experiments and feedback loops.',
          implementation_tip: 'Usage isn’t success.',
          content: `### Measuring impact

Usage isn't success. An AI feature succeeds when users achieve their goals better and the business benefits, without unacceptable harm.

#### 1. Three layers of metrics

- **Outcome metrics:** task success, time saved, conversion, retention, satisfaction.
- **Quality metrics:** live ratings, edit rates, acceptance rates, reported problems, sampled reviews.
- **Guardrail metrics:** harmful outputs, complaints, cost per user, latency, support contacts.

![A funnel of evidence: users exposed to the feature, users who try it, users who accept or use results, and users who complete their goal.](/lesson-images/ai-pm/metric-layers.svg)

#### 2. Experiments

Where possible, run an **A/B test**: some users get the feature, others don't, and you compare outcomes. Define the main metric and guardrails beforehand, run long enough, and watch for novelty effects (people try new things, then stop).

#### 3. Reading quality signals

- **High edit rates** may mean the AI saves effort but isn't quite right, or that it's barely useful. Look at what's edited.
- **Low acceptance** with high regeneration suggests poor quality.
- **Thumbs-down reasons** and reported problems feed the eval set.

#### 4. Close the loop

Each week: review metrics and sampled outputs, add new failures to the eval set, prioritise improvements, and report honestly, including what isn't working.

![A static A/B test summary: plan-to-booking rate up from 4.8% to 6.4%, time to booking down 22%, cost per active user within budget, complaints flat, and a satisfaction drop among users with accessibility needs flagged.](/lesson-images/ai-pm/experiment-result.svg)

> **Changes often (last checked December 2026).** Experimentation and AI monitoring tools evolve quickly. For the current details, see [the People + AI Guidebook on feedback and control](https://pair.withgoogle.com/guidebook/).

#### 5. Mateo's surprise

Usage of AI summaries is high, but time to resolve problems hasn't improved. Interviews show staff still open full threads because summaries don't show **who** is waiting on whom. Adding that field cuts resolution time by a fifth.

#### Your turn

1. Define one outcome, three quality and three guardrail metrics.
2. Design an A/B test with duration and success criteria.
3. Decide how you'll read edit and acceptance rates.
4. Write a weekly review agenda.

> **Free route:** analytics tools with free tiers and a spreadsheet are enough.

#### Official pages to bookmark

- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [Microsoft: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [Inspect (open-source evaluation framework)](https://inspect.aisi.org.uk)`,
          lecture_notes: `#### Key points
- Measure outcomes, quality and guardrails, not just usage.
- Use A/B tests with predefined metrics; watch novelty effects.
- Interpret edit, acceptance and regeneration rates carefully.
- Review weekly, feed failures into evals, report honestly.
- Check results for different user groups.

#### Words to know
- **Outcome metric:** measures whether users achieved their goal.
- **Guardrail metric:** measures harm or cost that must not rise.
- **A/B test:** comparing groups with and without a change.
- **Novelty effect:** temporary interest in something new.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_05_03',
          section_id: 'sec_apm_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of launching and measuring.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_21',
              lesson_id: 'les_apm_05_03',
              question: 'What should be in place before launching an AI feature?',
              options: [
                'Removal of the non-AI way to do the task',
                'A celebratory announcement promising perfection',
                'Red-teaming, monitoring and a tested kill switch',
                'A plan to skip testing and learn from complaints',
              ],
              position: 1,
            },
            {
              id: 'q_apm_22',
              lesson_id: 'les_apm_05_03',
              question: 'Why write go and no-go criteria in advance?',
              options: [
                'So the launch can be delayed indefinitely',
                'So rollout decisions follow agreed evidence',
                'So that every metric must be perfect',
                'Because app stores require them by law',
              ],
              position: 2,
            },
            {
              id: 'q_apm_23',
              lesson_id: 'les_apm_05_03',
              question: 'Which is an outcome metric?',
              options: [
                'Number of times the feature was displayed',
                'Share of users who complete their goal',
                'Number of tokens generated per day',
                'Number of prompts the team wrote',
              ],
              position: 3,
            },
            {
              id: 'q_apm_24',
              lesson_id: 'les_apm_05_03',
              question: 'What is a guardrail metric?',
              options: [
                'Something that must not get worse, like complaints or cost',
                'A metric only shown to the marketing team',
                'The main metric you are trying to increase with the new feature',
                'The number of engineers on the project',
              ],
              position: 4,
            },
            {
              id: 'q_apm_25',
              lesson_id: 'les_apm_05_03',
              question: 'An A/B test shows a gain overall but worse results for screen reader users. What should you do?',
              options: [
                'Stop measuring results by user group',
                'Ignore it because the overall result is good',
                'Remove screen reader support entirely',
                'Investigate and fix the experience for that group',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_06',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 6: Responsibility and strategy',
      position: 7,
      lessons: [
        {
          id: 'les_apm_06_01',
          section_id: 'sec_apm_06',
          title: '6.1 Risk, safety and regulation',
          type: 'article',
          summary: 'Risk reviews, regulation, fairness and over-reliance.',
          implementation_tip: 'Name who could be harmed.',
          content: `### Risk, safety and regulation

AI features can cause harm: wrong information people rely on, unfair treatment, privacy breaches, manipulation, or unsafe actions. PMs make sure risks are identified and handled, with experts' help.

#### 1. A simple risk review

For each feature, ask: **What could go wrong? For whom? How likely and how bad? What reduces it? Who owns it?** Record the answers in a risk log and revisit them at each launch stage.

![Six kinds of AI product risk: wrong information, unfair outcomes, privacy, security and misuse, harmful content, and over-reliance.](/lesson-images/ai-pm/risk-types.svg)

#### 2. Regulation to know about

- **AI-specific laws:** the EU AI Act sorts systems by risk, bans some practices, places duties on high-risk systems (for example in hiring, credit, education or essential services) and requires transparency, such as telling people when they interact with AI and marking AI-generated content in some cases. Other countries and states have their own rules or guidance.
- **Data protection laws** (like the GDPR) apply to personal data used in or produced by AI features.
- **Consumer protection** rules apply to claims about AI and to unfair practices.
- **Sector rules** in health, finance, education and others.
- **Accessibility** requirements.

Work with legal and compliance early, especially for high-risk uses.

#### 3. Fairness and inclusion

Test quality across languages, regions, ages, disabilities and other relevant groups. Small groups can be badly served while averages look fine.

![A static risk log entry: risk of plans ignoring accessibility needs, likelihood medium, impact high, mitigations, owner and status flagged as open.](/lesson-images/ai-pm/risk-log.svg)

> **Changes often (last checked December 2026).** AI regulation is changing in many countries, with obligations phasing in over time. For the current details, see [the European Commission AI regulatory framework page and your national regulator](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 4. Over-reliance

When AI is usually right, people stop checking, so rare errors slip through. Counter it with clear labels, showing sources, friction for high-stakes actions, and spot checks.

#### Your turn

1. Run a risk review for your feature and fill in a risk log.
2. Note which laws and rules may apply where your users are.
3. Plan fairness tests for three user groups.
4. Add over-reliance safeguards to your design.

> **Free route:** regulator websites and frameworks are free to read.

#### Official pages to bookmark

- [European Commission: AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [W3C: WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/)`,
          lecture_notes: `#### Key points
- Review risks: what, for whom, likelihood, severity, mitigation, owner; keep a risk log.
- Rules: AI-specific laws (such as the EU AI Act), data protection, consumer protection, sector rules, accessibility.
- Involve legal early, especially for high-risk uses.
- Test fairness across groups; counter over-reliance.

#### Words to know
- **Risk log:** a record of risks and their handling.
- **High-risk system:** an AI use with extra legal duties in some laws.
- **Transparency duty:** a requirement to tell people about AI use.
- **Over-reliance:** trusting AI too much.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_06_02',
          section_id: 'sec_apm_06',
          title: '6.2 AI strategy and roadmaps',
          type: 'article',
          summary: 'Sources of advantage, portfolios, outcome-based roadmaps and AI in PM work.',
          implementation_tip: 'The model isn’t the moat.',
          content: `### AI strategy and roadmaps

Beyond individual features, product leaders need a view of where AI fits in their product and business over time.

#### 1. Where AI creates lasting value

Models are available to everyone, so the model itself is rarely an advantage. Lasting value comes from:

- **Proprietary data and context** (your content, your users' history, live operational data).
- **Workflow integration:** AI embedded where work happens.
- **Distribution and trust** with your users.
- **Feedback loops** that make the product better with use.
- **Speed of learning:** teams that evaluate and iterate quickly.

![Sources of lasting advantage with AI: proprietary data, workflow integration, trust and distribution, feedback loops, and speed of learning, stacked above models available to everyone.](/lesson-images/ai-pm/advantage-sources.svg)

#### 2. A balanced portfolio

Mix **quick wins** (small features with clear value), **core bets** (bigger changes to the main experience), and **explorations** (prototypes of what new capabilities might allow). Review the portfolio as capabilities change.

#### 3. Roadmaps under uncertainty

AI moves fast. Plan in **outcomes and bets**, not fixed feature lists; revisit quarterly; and design products so models can be swapped.

#### 4. AI in your own PM work

Use AI for research synthesis, drafting specs, analysing feedback and preparing reviews, with the same care you'd expect from your product: check facts, protect confidential data, and keep judgement your own.

![A static outcome-based AI roadmap over four quarters: now, next and later bets with outcomes, from trip plan drafts to booking changes with confirmation and exploration of voice planning.](/lesson-images/ai-pm/roadmap.svg)

> **Changes often (last checked December 2026).** AI capabilities and competitive landscapes change quickly; strategies need regular review. For the current details, see [the OECD AI Principles and your industry’s sources](https://oecd.ai/en/ai-principles).

#### 5. Leila's strategy note

Leila argues Tandem Trails' advantage isn't the model but live availability data, booking flows and traveller trust. The roadmap invests in data quality and feedback loops, and keeps the model layer replaceable.

#### Your turn

1. Identify your product's sources of lasting advantage.
2. Sort ten AI ideas into quick wins, core bets and explorations.
3. Draft an outcome-based roadmap for four quarters.
4. Write your rules for using AI in your own PM work.

> **Free route:** strategy work needs only a document and your product knowledge.

#### Official pages to bookmark

- [OECD AI Principles](https://oecd.ai/en/ai-principles)
- [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
          lecture_notes: `#### Key points
- Lasting advantage: proprietary data, workflow integration, trust, feedback loops, learning speed; not the model.
- Balance quick wins, core bets and explorations.
- Plan outcome-based roadmaps, revisit quarterly, keep models swappable.
- Use AI in PM work carefully: check facts, protect data, keep judgement.

#### Words to know
- **Moat:** a lasting competitive advantage.
- **Portfolio:** a mix of investments with different risks.
- **Outcome-based roadmap:** a plan described by results sought.
- **Feedback loop:** use that improves the product.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_06_03',
          section_id: 'sec_apm_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI risk and strategy.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_apm_26',
              lesson_id: 'les_apm_06_03',
              question: 'Which question belongs in an AI risk review?',
              options: [
                'Which office the team works from',
                'Who could be harmed, and how badly?',
                'How many slides the launch deck needs',
                'Which font the feature should use',
              ],
              position: 1,
            },
            {
              id: 'q_apm_27',
              lesson_id: 'les_apm_06_03',
              question: 'Under the EU AI Act, which uses tend to carry extra duties?',
              options: [
                'Sorting a user’s own photos by date',
                'Spell-checking a personal shopping list',
                'Choosing a colour for a website button',
                'High-risk uses such as hiring or credit decisions',
              ],
              position: 2,
            },
            {
              id: 'q_apm_28',
              lesson_id: 'les_apm_06_03',
              question: 'How can a product reduce over-reliance on AI?',
              options: [
                'Making the AI sound more confident',
                'Hiding that the content was made by AI so users judge it fairly',
                'Labels, sources and extra checks for high-stakes actions',
                'Removing all ways to edit the results',
              ],
              position: 3,
            },
            {
              id: 'q_apm_29',
              lesson_id: 'les_apm_06_03',
              question: 'Where does lasting advantage with AI usually come from?',
              options: [
                'Proprietary data, workflow integration and trust',
                'Announcing AI features more loudly',
                'Adding AI to every screen of the app',
                'Using the same model as everyone else',
              ],
              position: 4,
            },
            {
              id: 'q_apm_30',
              lesson_id: 'les_apm_06_03',
              question: 'How should AI roadmaps handle fast change?',
              options: [
                'Follow whatever competitors announce',
                'Fix a detailed feature list for three years',
                'Plan outcomes and bets, and revisit them regularly',
                'Avoid roadmaps until AI stops changing',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_apm_07',
      course_id: 'crs_ai_product_management_43',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_apm_07_01',
          section_id: 'sec_apm_07',
          title: '7.1 Capstone: an AI feature plan',
          type: 'article',
          summary: 'Plan an AI feature from opportunity to launch, measurement and risk.',
          implementation_tip: 'Problem first, measured, honest and staged.',
          content: `### Capstone: an AI feature plan

Bring the course together by planning an AI feature for a real or realistic product.

![The capstone plan: opportunity, prototype findings, experience design, quality and cost, spec, and launch, measurement, risk and strategy.](/lesson-images/ai-pm/capstone-plan.svg)

#### 1. Requirements

1. **Opportunity brief:** problem, evidence, success measure, cost of mistakes, automation level (Module 1).
2. **Prototype findings:** a prompt prototype on 20 examples and one user test (Module 2).
3. **Experience design:** a screen or flow applying the six principles, with failure states (Module 2).
4. **Quality plan:** success criteria, a 30-example eval set and rubric, and the launch bar (Module 3).
5. **Cost and model choice:** token estimate, usage model and model comparison (Module 3).
6. **Spec:** the ten sections with ten behaviour examples (Module 4).
7. **Build plan:** iteration approach, data needs and build, buy or partner decision (Module 4).
8. **Launch plan:** red-team scenarios, stages with go and no-go criteria, kill switch and messaging (Module 5).
9. **Measurement plan:** outcome, quality and guardrail metrics and an experiment design (Module 5).
10. **Risk and strategy:** risk log, applicable rules, and where the feature sits in your AI roadmap (Module 6).

> **Free route:** a free AI assistant, documents and a spreadsheet cover every requirement.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Problem** | Real, evidenced, good AI fit |
| **Experience** | Honest, controllable, handles errors |
| **Quality** | Measurable bar, solid eval set |
| **Economics** | Realistic cost and model choice |
| **Launch** | Staged, monitored, reversible |
| **Responsibility** | Risks owned, rules considered, fair |

#### 3. Share it (optional)

Share your opportunity brief and failure states in the lesson's **Q&A** tab, and review another learner's plan.

#### Your turn

Write your plan. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: opportunity, prototype, experience, quality, cost, spec, build, launch, measurement, risk and strategy.
- Strong plans start from real problems and are measurable, honest, staged and responsible.

#### Your checklist
- Opportunity and prototype findings written.
- Design, evals and economics done.
- Spec and build plan complete.
- Launch, measurement and risk plans ready.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_apm_07_02',
          section_id: 'sec_apm_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, discovery and design, quality, building, launch, and responsibility and strategy.](/lesson-images/ai-pm/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** Probabilistic features, quality distributions, cost per use, behaviour drift, new mental models. Start from problems; AI fit; non-AI options; automation levels; opportunity briefs.

**Module 2: Discovery and design.** Prompt prototypes, Wizard of Oz, clickable tests; over- and under-trust. Expectations, sources, control, errors, feedback, labels, accessibility.

**Module 3: Quality.** Measurable criteria, eval sets, scoring methods, launch bars set in advance. Tokens, speed, levers, unit economics, smallest model that meets the bar.

**Module 4: Building.** AI specs with examples, guardrails and failure states. The build loop, PM contributions, build, buy or partner, data needs.

**Module 5: Launch.** Red-teaming, guardrails, monitoring, kill switches, staged rollouts, honest messaging, incidents. Outcome, quality and guardrail metrics; A/B tests; reading signals; weekly loops.

**Module 6: Responsibility and strategy.** Risk reviews, regulation, fairness, over-reliance. Lasting advantage, portfolios, outcome-based roadmaps, AI in PM work.

#### 2. Ten questions to test yourself

1. Name three ways AI features differ from traditional features.
2. When is AI a poor fit for a problem?
3. What is a Wizard of Oz prototype for?
4. Name four principles of AI experience design.
5. What makes a good evaluation set?
6. How do you estimate running costs without quoting prices?
7. What goes in an AI feature spec?
8. Why stage a launch, and what is a kill switch?
9. What is the difference between outcome and guardrail metrics?
10. Where does lasting advantage with AI come from?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: problem first, measure quality, design for errors, stage launches, measure outcomes, manage risk.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** design guidance (PAIR, Microsoft HAX), your model providers' updates and regulators.
- **Next steps at ReactJav:** [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals), [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) and [Connecting AI to Your Apps with MCP](/courses/connecting-ai-to-your-apps-with-mcp).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, design, quality, building, launch, responsibility and strategy.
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
