import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Claude 1: Getting Started with Claude. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const CLAUDE_BASICS_COURSE: Course = {
  id: 'crs_claude_basics_19',
  instructor_id: 'usr_instructor_001',
  title: 'Claude 1: Getting Started with Claude',
  slug: 'claude-1-getting-started-with-claude',
  description: 'A friendly, practical introduction to Claude, the AI assistant made by Anthropic. No coding needed. Learn what Claude is and how it works, set up the web, desktop and phone apps safely, write requests that get useful answers, work with documents and images, organise your work with Projects, make simple tools with Artifacts, research the web and check what you find, and use AI honestly and responsibly. Every lesson links to the official, always-current help pages, and every paid feature has a free alternative. Ends with a guided lab and a 30-question final test. An independent course: not affiliated with or endorsed by Anthropic.',
  category: 'Claude AI',
  track: 'Claude AI',
  level: 'Beginner',
  outcome_hook: 'Use Claude confidently and safely for study, work and everyday tasks, and check its answers like a professional.',
  duration_weeks: 3,
  weekly_hours: '3 hrs/week',
  skills: [
    'Setting Up Claude Safely',
    'Writing Clear Requests',
    'Working with Files & Images',
    'Projects & Artifacts',
    'Web Search & Research',
    'Checking AI Answers',
    'Privacy & Responsible Use',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/claude-1-getting-started.svg',
  is_published: true,
  created_at: '2026-12-19T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_claude_basics_19',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_cl1_00',
      course_id: 'crs_claude_basics_19',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_cl1_00_00',
          section_id: 'sec_cl1_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'Start here. This guide welcomes you to the course and explains how it works: what is in each module, how the course stays up to date, a suggested three-week plan, what you need, how the quizzes and final test work, and exactly what you need to do to pass.',
          implementation_tip: 'Bookmark the Claude Help Center now. Whenever the app looks different from a lesson, it is the first place to check.',
          content: `### Welcome to Claude 1: Getting Started with Claude

Welcome! This course teaches you to use **Claude**, an AI assistant made by the company Anthropic, confidently and safely. You don't need any technical background. If you can send an email, you can do this course.

By the end you'll use Claude the way skilled professionals do: you'll give it clear requests, hand it documents and images to work with, keep your work organised, use it to search the web, and, just as important, **check what it tells you** before you rely on it.

> **Independent course.** ReactJav AI Academy is an independent school. This course is **not affiliated with, sponsored by or endorsed by Anthropic**, the company that makes Claude. "Claude" and "Anthropic" are names that belong to Anthropic and are used here only to say what the course is about.

#### 1. What you'll be able to do by the end

- Explain in plain words what Claude is, how it produces answers, and why it can sometimes be confidently wrong.
- Set up Claude on the web, your computer and your phone, and choose privacy settings you're comfortable with.
- Write requests that get useful answers the first time, and improve answers that miss the mark.
- Work with documents, spreadsheets, photos and screenshots, and know what not to upload.
- Organise ongoing work with Projects and build simple interactive tools with Artifacts.
- Use web search and research features, and check sources before you trust or share them.
- Use AI honestly at school and work, protect other people's privacy, and know when not to use AI at all.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No coding or AI experience needed |
| **Length** | About 8 hours: 3 weeks at about 3 hours a week |
| **Start date** | Rolling admissions: start whenever you like and go at your own pace |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including a guided lab) and 6 module quizzes |
| **Final test** | 30 questions, 45 minutes, 70% to pass |

#### How this course stays up to date

AI products change every few weeks: buttons move, features are renamed, new models arrive and old ones retire. So this course is written in two layers:

- **Ideas that last.** How to ask clearly, check answers, protect private information and choose the right tool for a job. These don't change when the app does, and they are what the quizzes and the final test are about.
- **Details that change.** Menu names, plan limits, model names and prices. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When the app and a lesson disagree, the official page wins.**

The course never quotes prices: they change too often. Follow the pricing link when you need one.

#### 3. How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity to try in Claude, and links to the official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

**A running example.** Throughout the course you'll follow *Amara*, a made-up secondary-school teacher in Lagos who also runs a small weekend catering business. She wants help planning lessons, answering customer emails, costing menus and keeping on top of paperwork, without risking her students' privacy or her reputation. Her questions are probably a lot like yours.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

#### 4. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Meet Claude** | What Claude is, the model families, the apps, your account and privacy settings | About 1 hour 15 minutes |
| **2. Talking to Claude well** | The parts of a good request; improving answers through conversation | About 1 hour 15 minutes |
| **3. Files and images** | Working with documents and data; photos, screenshots and charts; creating files | About 1 hour 15 minutes |
| **4. Projects and Artifacts** | Keeping ongoing work organised; building small interactive tools | About 1 hour 15 minutes |
| **5. Research and web search** | Getting current information; deeper research and checking sources | About 1 hour 15 minutes |
| **6. Using Claude responsibly** | Accuracy and judgment; privacy, honesty and the rules | About 1 hour 15 minutes |
| **7. Guided lab and final test** | A start-to-finish project using everything, then revision | About 1 hour 30 minutes |

#### 5. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3, 4 and 5 | 3 hours |
| **Week 3** | Module 6, the guided lab, revision and the final test | 2 to 3 hours |

There are no deadlines, so take longer if you need to. Practice matters more than reading: try every **Your turn** activity in Claude itself.

#### 6. Quizzes and the final test

**The starting quiz** is not graded. It shows you what you already know. Choose "I'm not sure" whenever you don't know an answer, rather than guessing.

**Module quizzes** come at the end of Modules 1 to 6. Each has **5 questions**, and you need **4 out of 5 (70%)** to pass. You'll see an explanation after each answer, and you can retake a quiz as often as you like.

**The final test** comes after Module 7: **30 questions in 45 minutes**, with a timer that submits automatically when time runs out. You can move between questions and flag any to come back to. You need **70%, which is at least 21 out of 30**, to pass. The test is about the lasting ideas in the course, not about where a button is.

#### 7. What you need to do to pass

1. **Complete every lesson**, marking each reading lesson complete.
2. **Pass all six module quizzes** with at least 70%.
3. **Pass the final test** with at least 70%.

When every lesson is complete, your **certificate of completion** appears on your dashboard.

#### 8. What you'll need

- **A device with internet access**: a computer, tablet or phone. A computer makes the lab easier.
- **A free Claude account.** Anthropic's rules say you must be **at least 18** to use Claude, and Claude is only offered in some countries. Lesson 1.2 shows you how to check both and set up your account.
- Some features need a paid Claude plan. Every activity that needs one also has a **Free route**: a way to practise the same skill on the free plan. You can pass the course using only free routes.

**A note on privacy:** never paste passwords, bank details, or other people's private information into Claude or into a lesson's Q&A. Module 1 and Module 6 show you how to decide what's safe to share.

#### 9. Related ReactJav courses

- [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use) (free): a deeper look at the questions in Module 6.
- [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering): prompting techniques that work with any AI assistant.
- **Next in this series:** Claude 2: Claude for Work and Power Users, then Claude 3: Building with Claude.

#### 10. Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with Claude itself** (your Claude account, billing, a bug): use [Claude's official Help Center](https://support.claude.com/en/) and the [Claude status page](https://status.claude.com) when something seems broken.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- Self-paced and online: Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 8 hours in total.
- Beginner level: no coding needed. You need a free Claude account, and you must meet Anthropic's minimum age (18).
- Lasting ideas are taught in the lessons; details that change are in "Changes often" boxes with a date and an official link. When the app and a lesson disagree, the official page wins.
- Every paid activity has a Free route, so you can pass using the free plan.
- Module quizzes: 5 questions, 70% to pass, unlimited retakes. Final test: 30 questions, 45 minutes, 70% (21 correct).
- This is an independent course, not affiliated with or endorsed by Anthropic.

#### Your checklist
- Read this guide and take the starting quiz.
- Create or sign in to your Claude account (lesson 1.2).
- Work through Modules 1 to 6, doing each Your turn activity.
- Complete the guided lab, revise, and pass the final test.`,
          duration_seconds: 600,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cl1_00_01',
          section_id: 'sec_cl1_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'This quick check is not graded. It shows what you already know before you start. Choose "I’m not sure" whenever you are unsure, and read each explanation to see which module covers that topic.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_pre_1',
              lesson_id: 'les_cl1_00_01',
              question: 'What is Claude?',
              options: [
                'A database of checked facts',
                'An AI assistant built on a large language model',
                'A search engine that copies answers from websites',
                'A person who answers questions online',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_pre_2',
              lesson_id: 'les_cl1_00_01',
              question: 'Claude gives you a confident answer with a statistic. What should you do before using it in a report?',
              options: [
                'Check it against a reliable source',
                'Use it, since confident answers are usually right',
                'Round the number so it is less precise',
                'Ask Claude if it is sure, and trust its reply',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_pre_3',
              lesson_id: 'les_cl1_00_01',
              question: 'Which request is most likely to get a useful answer?',
              options: [
                'Write a 150-word welcome email for parents of new Year 7 students, warm but brief',
                'I need an email. Make it professional and make sure it is not boring',
                'Help me with my school work today, it is quite urgent and important',
                'Write a really good email for me, as good as you possibly can, please',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_pre_4',
              lesson_id: 'les_cl1_00_01',
              question: 'What is a Claude Project?',
              options: [
                'A paid add-on that lets Claude write and run computer programs',
                'A shared folder on your computer that Claude backs up each night',
                'A workspace with its own instructions and files for related chats',
                'A group chat where several Claude users work on the same task',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_pre_5',
              lesson_id: 'les_cl1_00_01',
              question: 'What is an Artifact in Claude?',
              options: [
                'A mistake in one of Claude’s answers that it later corrects itself',
                'A file that Claude downloads from the web to answer your question',
                'An old chat that has been archived and can no longer be edited',
                'A piece of content, such as a document or small app, shown in its own panel',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_cl1_pre_6',
              lesson_id: 'les_cl1_00_01',
              question: 'Why might Claude not know about something that happened last week?',
              options: [
                'It deletes its old information at the end of each week',
                'It only learns about events that happen in America',
                'It is not allowed to discuss any news or current events',
                'Its built-in knowledge stops at a training cutoff date',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_cl1_pre_7',
              lesson_id: 'les_cl1_00_01',
              question: 'Which of these should you avoid pasting into any AI chat?',
              options: [
                'A list of questions for a quiz you are making',
                'A recipe you wrote yourself',
                'A student’s full name together with their exam results',
                'A public news article you want summarised',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_cl1_pre_8',
              lesson_id: 'les_cl1_00_01',
              question: 'A school says students must say when they used AI. A student used Claude to brainstorm. What should they do?',
              options: [
                'Ask Claude to rewrite the essay so it looks human',
                'Follow the rule and say how they used Claude',
                'Say nothing, because brainstorming doesn’t count',
                'Delete the chat so there is no record',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_01',
      course_id: 'crs_claude_basics_19',
      title: 'Module 1: Meet Claude',
      position: 2,
      lessons: [
        {
          id: 'les_cl1_01_01',
          section_id: 'sec_cl1_01',
          title: '1.1 What Claude is and how it works',
          type: 'article',
          summary: 'Build a clear mental picture of Claude: an AI assistant built on a large language model that generates answers, has a training cutoff and works within a conversation. Meet the Opus, Sonnet and Haiku model families, effort and thinking settings, and what Claude is good and less good at.',
          implementation_tip: 'Ask Claude about its training cutoff, then compare its answer with the official page. It is a quick, memorable lesson in checking.',
          content: `### What Claude is and how it works

Before you use any tool well, it helps to know roughly how it works. You don't need the maths. You need a good mental picture, because that picture tells you when to trust Claude and when to check.

#### 1. Claude is an AI assistant built on a language model

**Claude** is an AI assistant made by **Anthropic**, an AI safety and research company. At its heart is a **large language model** (LLM): a computer program trained on a huge amount of text so that it can predict, word by word, what a helpful reply would look like.

That simple idea, predicting good next words, turns out to be very powerful. Because the model learned from so much writing, it can explain ideas, summarise documents, draft emails, translate, brainstorm, answer questions, analyse data and write computer code.

#### 2. What this means for you: three lasting truths

**Claude generates, it doesn't look up.** Unless it is searching the web or reading a file you gave it, Claude writes its answer from patterns it learned in training. That is why it can be fluent and fast, and also why it can be **wrong while sounding certain**. AI researchers call a confident, made-up answer a **hallucination**. You'll learn to catch these in Modules 5 and 6.

**Claude has a knowledge cutoff.** Each model is trained on data up to a certain date, its **training cutoff**. It won't know about events after that date unless it searches the web. If you ask about recent news, prices, laws or sports results, expect it to search or to tell you it might be out of date.

**Claude works within a conversation.** Claude reads the whole conversation so far each time it replies. That is why follow-up questions work so well. There is a limit to how much it can take in at once, called the **context window**, and very long chats can hit usage limits. You'll learn how to work with this in Module 2.

#### 3. Model families: Opus, Sonnet and Haiku

Anthropic offers several Claude **models**. Since 2024, they have been organised into families named after kinds of poetry, from long to short:

| Family | Think of it as | Good for |
|---|---|---|
| **Opus** | The most capable | Hard problems, deep analysis, long and careful work |
| **Sonnet** | The balanced all-rounder | Most everyday tasks, a good default |
| **Haiku** | The fastest and lightest | Quick, simple tasks |

Anthropic sometimes releases extra models outside these three families too. Each family gets new versions over time (for example "Sonnet" followed by a version number), and older versions retire.

> **Changes often (last checked December 2026).** Which models you can choose depends on your plan, and new versions arrive several times a year. In the app, the current model is shown next to the send button or in the message box; click it to switch. For the current details, see [Anthropic’s models overview](https://platform.claude.com/docs/en/models/overview).

**Which should you choose?** For most people the default model the app picks is fine. Switch to a more capable model for hard, important work, and to a faster one for quick jobs. Many models also let you choose an **effort level** or turn on **thinking**, which means Claude spends more time working through a problem before answering. More effort gives more thorough answers but takes longer and uses up your usage limit faster.

> **Changes often (last checked December 2026).** The names of the effort levels and which models support thinking. For the current details, see [Change the model, effort and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings).

#### 4. What Claude is good at, and where it struggles

| Usually strong | Needs care |
|---|---|
| Explaining ideas at the level you ask for | Exact facts, figures, quotes and dates |
| Drafting and rewriting text in a chosen style | Recent events (unless it searches) |
| Summarising long documents you provide | Maths done "in its head" on long calculations |
| Brainstorming options and asking good questions | Legal, medical and financial decisions |
| Spotting gaps and errors in your own work | Knowing things about you that you haven't told it |

Notice a pattern: Claude is best as a **thinking partner and first-draft writer**, with you as the editor and the person responsible.

#### 5. Meet Amara

Amara teaches biology and runs a weekend catering business. On day one she asks Claude: *"Explain photosynthesis for 12-year-olds in five sentences."* The answer is clear and pitched at the right level. Then she asks: *"What's the price of a 50 kg bag of rice in Lagos this week?"* Claude explains it can't know current prices without searching, and offers to search. Amara has just seen two of the truths in this lesson: Claude is excellent at explaining, and it has a knowledge cutoff.

#### Your turn

1. Open Claude (if you don't have an account yet, read lesson 1.2 first and come back).
2. Ask it to explain something you know well, at two levels: *"Explain [topic] to a 10-year-old"* and then *"Now explain it to a university student."* Judge the accuracy yourself.
3. Ask: *"What is your training cutoff, and what should I double-check because of it?"* Then compare its answer with the official page linked below.
4. Find where the app shows which model you are using.

#### Official pages to bookmark

- [Get started with Claude](https://support.claude.com/en/articles/8114491-get-started-with-claude): the official introduction
- [How up to date is Claude’s training data?](https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data): current training cutoffs
- [Models overview](https://platform.claude.com/docs/en/models/overview): every current model
- [Claude product overview](https://claude.com/product/overview)`,
          lecture_notes: `#### Key points
- Claude is an AI assistant made by Anthropic, built on a large language model that predicts a helpful reply word by word.
- Unless it searches or reads your files, Claude generates answers from patterns learned in training, so it can be fluent and still wrong.
- Each model has a training cutoff; it won't know later events unless it searches the web.
- Claude reads the whole conversation each time it replies, up to a limit called the context window.
- Model families: Opus (most capable), Sonnet (balanced), Haiku (fastest). Versions change; check the official models page.
- Use Claude as a thinking partner and first-draft writer, with you as the editor.

#### Words to know
- **Large language model (LLM):** a program trained on lots of text to predict and generate language.
- **Model:** one particular trained version of Claude, such as a Sonnet or Opus version.
- **Hallucination:** a confident answer that is made up or wrong.
- **Training cutoff:** the date the model's training data ends.
- **Context window:** how much text Claude can take into account at once.
- **Effort / thinking:** settings that let Claude spend more time reasoning before it answers.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cl1_01_02',
          section_id: 'sec_cl1_01',
          title: '1.2 Your Claude apps, account and privacy settings',
          type: 'article',
          summary: 'Set up Claude on the web, desktop and phone from official sources, understand free and paid plans and usage limits, and spend five minutes on the settings that matter: profile preferences, language, the model-training privacy choice, memory, incognito chats and sharing.',
          implementation_tip: 'Write your profile preferences once (who you are and how you like answers) and every chat gets better.',
          content: `### Your Claude apps, account and privacy settings

In this lesson you'll set up Claude where you need it and make three or four decisions about privacy that most people never think about.

#### 1. Where you can use Claude

The same Claude account works in several places, and your chats sync between them:

- **On the web** at [claude.ai](https://claude.ai), in any modern browser.
- **The desktop app** for Windows and Mac, from the [official download page](https://claude.com/download). It adds features that need your computer, such as quick-entry shortcuts and connections to apps on your machine.
- **The phone apps** for iPhone and Android, from the official app stores (the download page links to them). They add voice and your camera, so you can photograph a document and ask about it.

> **Stay safe:** only download Claude from the official download page or your phone's official app store. Fake "Claude" apps and websites exist. The real website is claude.ai, and help pages live at support.claude.com.

#### 2. Creating your account

1. Go to claude.ai or open the app, and sign up with an email address or a supported sign-in option.
2. You may be asked to verify a phone number.
3. Check the rules: Anthropic requires users to be **at least 18**, and Claude is only offered in **supported countries**.

> **Changes often (last checked December 2026).** Supported countries and age rules can change. For the current details, see [Get started with Claude](https://support.claude.com/en/articles/8114491-get-started-with-claude).

#### 3. Plans: free and paid

Claude has a **free plan** and several **paid plans** for individuals and teams. Paid plans give more usage and extra features. Every plan has **usage limits**: after a certain amount of use you'll be asked to wait until your limit resets. Long chats, big files and higher effort settings use your limit faster.

> **Changes often (last checked December 2026).** Plan names, what each includes, limits and prices. For the current details, see [Claude pricing](https://claude.com/pricing).
> **Free route:** everything in Modules 1 to 3 works on the free plan. When a later activity needs a paid feature, the lesson gives you a free alternative.

#### 4. Settings worth five minutes

Open **Settings** (usually from your name or initials in a corner of the screen). Menu names move, so look for these ideas rather than exact words:

- **Profile and preferences.** You can tell Claude your name and how you'd like it to respond, for example *"I'm a teacher in Nigeria. Use British spelling and keep answers short unless I ask for detail."* Claude then applies this in every chat.
- **Language.** You can set the app language and chat with Claude in many languages.
- **Privacy.** Find the setting about whether your chats may be used to **improve Claude's models**. Decide deliberately, and read what it means on the official privacy pages.
- **Memory and chat search** (where available). Claude can remember useful context across chats and search past chats. You can review what it remembers, edit it, or turn these off.

> **Changes often (last checked December 2026).** Where each setting lives, and which plans have memory and chat search. For the current details, see [Use Claude’s personalization features](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features).

#### 5. Privacy tools you should know

- **Incognito chats** aren't saved to your chat history or Claude's memory. Use them for one-off questions you don't want to keep. They are still kept for a limited time for safety reasons, so they are not a reason to paste secrets.
- **Delete or rename chats** from your chat list.
- **Export your data** if you want a copy of everything.
- **Sharing**: you can share a chat by link. Anyone with the link can see it, so check what's in it first, and unshare it when you're done.
- **Sign out of other devices** if you ever lose a phone or used a shared computer.

#### 6. A simple rule for what to share

Before you paste anything, ask: *"Would I be comfortable if this appeared somewhere I didn't expect?"* Never paste **passwords**, **bank or card details**, or **ID numbers**. Be careful with **other people's** personal information: students, customers, patients, colleagues. Remove names or use placeholders like "Student A". At work, follow your employer's rules about which AI tools may be used and for what.

Amara, for example, never pastes her students' names with their marks. She writes *"Student A scored 45%, Student B 72%"* and gets the same help.

#### Your turn

1. Install Claude on one more device than you use now (phone or computer), using the official download page.
2. Set your profile preferences: who you are and how you like answers. Start a new chat and see if the style changes.
3. Find the privacy setting about model training and decide what you want. Write one sentence in your study notes explaining your choice.
4. Start an incognito chat and notice how it looks different. Then close it.

#### Official pages to bookmark

- [Download Claude](https://claude.com/download): desktop and phone apps
- [Claude Help Center](https://support.claude.com/en/): every how-to, always current
- [Use incognito chats](https://support.claude.com/en/articles/12260368-use-incognito-chats)
- [Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)
- [Export your Claude data](https://support.claude.com/en/articles/9450526-export-your-claude-data)
- [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)
- [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms)
- [Privacy and legal articles](https://support.claude.com/en/collections/4078534-privacy-and-legal)`,
          lecture_notes: `#### Key points
- One Claude account works on the web (claude.ai), the desktop app and the phone apps, with chats synced.
- Download only from the official download page or app stores; fake apps and sites exist.
- You must meet the minimum age (18) and be in a supported country.
- Every plan has usage limits; long chats, big files and high effort use them faster. Prices and limits change: check the pricing page.
- Set your profile preferences, decide on the model-training privacy setting, and review memory if you have it.
- Incognito chats aren't saved to history or memory but are still kept for a while; never paste secrets.
- Never share passwords, card details or ID numbers; anonymise other people's information.

#### Words to know
- **Usage limit:** how much you can use Claude before waiting for a reset.
- **Profile preferences:** standing instructions about you and how you like answers.
- **Memory:** a feature that lets Claude carry useful context between chats.
- **Incognito chat:** a temporary chat not saved to your history or memory.
- **Anonymise:** remove or replace details that identify a person.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_01_03',
          section_id: 'sec_cl1_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Five questions on what Claude is and setting it up safely. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_01',
              lesson_id: 'les_cl1_01_03',
              question: 'Claude tells you confidently that a law changed "last month". Why should you check?',
              options: [
                'Laws are deliberately left out of all AI training data',
                'It may be generating from training data that has a cutoff',
                'Confident answers from AI are always made up from nothing',
                'Claude is never allowed to give information about laws',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_02',
              lesson_id: 'les_cl1_01_03',
              question: 'Which Claude model family is designed to be the fastest and lightest?',
              options: [
                'Sonata',
                'Sonnet',
                'Opus',
                'Haiku',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_03',
              lesson_id: 'les_cl1_01_03',
              question: 'Where should you download the Claude desktop app?',
              options: [
                'From the official download page on claude.com',
                'From a file a stranger shares in a group chat',
                'From a link in an advert on social media',
                'From any site that offers it for free',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_04',
              lesson_id: 'les_cl1_01_03',
              question: 'Amara wants help analysing her class’s test results. What is the safest approach?',
              options: [
                'Use an incognito chat, then paste the names, since it is not saved',
                'Ask each student to paste their own results into Claude themselves',
                'Replace students’ names with labels such as Student A before pasting',
                'Paste the full list with names, since chats with Claude are private',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_05',
              lesson_id: 'les_cl1_01_03',
              question: 'A lesson says a setting is in one menu, but your app shows it somewhere else. What should you trust?',
              options: [
                'The lesson, because it was written by experts',
                'A random video tutorial',
                'The official help page, which is kept up to date',
                'Neither: the feature has been removed',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_02',
      course_id: 'crs_claude_basics_19',
      title: 'Module 2: Talking to Claude well',
      position: 3,
      lessons: [
        {
          id: 'les_cl1_02_01',
          section_id: 'sec_cl1_02',
          title: '2.1 The parts of a good request',
          type: 'article',
          summary: 'Learn to write requests that get useful answers the first time, using five parts: Context, Task, Details, Format and Examples. Separate your material from your instructions, ask for the format you will use, let Claude ask you questions, and use roles wisely.',
          implementation_tip: 'When an answer disappoints, check which of the five parts was missing before you blame the tool.',
          content: `### The parts of a good request

The single biggest difference between people who find AI useful and people who don't is **how they ask**. The good news: asking well is a learnable skill, and it works with every AI assistant, not just Claude.

#### 1. Talk to Claude like a capable new colleague

Imagine a smart new colleague on their first day. They're quick and knowledgeable, but they know nothing about *your* situation. If you say "write an email", they'll write *an* email. If you tell them who it's for, why, and what a good result looks like, they'll write *your* email.

Anthropic's own advice is the same: be clear and direct, give context, and say what you want. A request (often called a **prompt**) has up to five useful parts.

#### 2. The five parts: Context, Task, Details, Format, Examples

| Part | Question it answers | Example (Amara's catering business) |
|---|---|---|
| **Context** | Who are you? What's the situation? | "I run a small weekend catering business in Lagos." |
| **Task** | What exactly do you want? | "Write a reply to a customer asking for a quote." |
| **Details** | What must it include or avoid? | "Jollof rice and chicken for 60 guests. Mention we need a 50% deposit. Don't promise a price yet." |
| **Format** | What shape should the answer take? | "Under 120 words, friendly but professional, with a clear next step." |
| **Examples** | What does good look like? | "Here's an email I sent last month that customers liked: ..." |

You don't always need all five. A quick question needs none of them. But when an answer disappoints, the missing part is usually one of these.

**Before:** *"Write a quote email."*

**After:** *"I run a small weekend catering business in Lagos. Write a reply to a customer who asked for a quote for jollof rice and chicken for 60 guests on 14 March. Thank them, say I'll send a detailed price by Friday, and mention that we need a 50% deposit to confirm a booking. Under 120 words, friendly but professional."*

The second version takes thirty seconds longer to write and saves several rounds of fixing.

#### 3. Separate your material from your instructions

When you paste a document, email or notes, make it obvious which part is the material and which part is your request. Simple labels work well:

> Here is the customer's email:
> """ (paste email) """
> Task: draft a reply that answers both of their questions.

Put long material first and your question at the end. Claude handles this well, and it helps you see your own request clearly.

#### 4. Ask for the format you'll actually use

Claude can answer as a paragraph, a bullet list, a table, a step-by-step guide, an email, a script, a checklist or a lesson plan. Say which. Useful phrases:

- *"As a table with columns for item, quantity and cost."*
- *"In three short bullet points."*
- *"As a numbered checklist I can print."*
- *"Write it at a level a 12-year-old can follow."*
- *"Give me three different versions to choose from."*

#### 5. Let Claude ask you questions

If you're not sure what details matter, say so: *"Before you write anything, ask me up to five questions about what I need."* This is one of the most useful habits you can build. Claude often asks about things you hadn't considered.

#### 6. Give Claude a role, when it helps

Starting with *"Act as an experienced exam moderator"* or *"You are a careful proofreader"* can focus the answer on the right concerns. Roles are most useful when you also say what that role should look for. A role doesn't give Claude new knowledge, and it doesn't make the answer more reliable.

#### Your turn

1. Think of a real task from your week: an email, a plan, an explanation, a decision.
2. Write a one-line request for it and send it. Save the answer.
3. Rewrite the request using Context, Task, Details and Format. Send it in a **new chat**.
4. Compare the two answers. In your study notes, write which part made the biggest difference.
5. Try the "ask me questions first" phrase on a task where you're unsure what you need.

#### Official pages to bookmark

- [Introduction to prompt design](https://support.claude.com/en/articles/7996853-introduction-to-prompt-design): Anthropic’s beginner guide
- [My prompt isn’t giving me a helpful answer](https://support.claude.com/en/articles/7996857-my-prompt-isn-t-giving-me-a-helpful-answer)
- [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview): the in-depth guide`,
          lecture_notes: `#### Key points
- Talk to Claude like a capable new colleague who knows nothing about your situation.
- Five parts of a strong request: Context, Task, Details, Format, Examples. Use the ones you need.
- Separate pasted material from your instructions with labels or quotes; put long material first and the question last.
- Ask for the exact format you'll use: table, bullets, checklist, email, reading level.
- "Ask me questions first" helps when you're unsure what details matter.
- A role can focus an answer, but it doesn't add knowledge or reliability.

#### Words to know
- **Prompt:** the request or instructions you give an AI.
- **Context:** background information about you and the situation.
- **Format:** the shape of the answer, such as a table or bullet list.
- **Example (in a prompt):** a sample that shows what a good answer looks like.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_02_02',
          section_id: 'sec_cl1_02',
          title: '2.2 Improving answers through conversation',
          type: 'article',
          summary: 'Treat the first answer as a draft. Steer with specific feedback, ask for options, reasons and critiques, edit and resend, know when to start a fresh chat with a brief, set standing preferences, use effort and thinking, and handle disagreement and sycophancy.',
          implementation_tip: 'When a chat gets long or tangled, ask for a short brief of what you have decided and start a new chat with it.',
          content: `### Improving answers through conversation

Your first request is a starting point, not a final exam. Skilled users treat a chat as a conversation: they look at the answer, then steer. This lesson gives you the steering moves.

#### 1. Give specific feedback

"Make it better" gives Claude nothing to work with. Say *what* to change:

| Vague | Specific |
|---|---|
| "Make it better." | "Make the opening friendlier and cut the second paragraph." |
| "Too long." | "Cut it to 80 words and keep the deadline." |
| "Not quite right." | "The tone is too formal for parents. Write it as if talking at a school gate." |
| "Wrong." | "Point 3 is wrong: our deposit is 50%, not 30%. Fix that and check the rest." |

#### 2. Useful moves to keep in your pocket

- **Ask for options:** *"Give me three different subject lines."* Choosing is easier than describing.
- **Ask for reasons:** *"Explain why you chose this structure."* It helps you judge the answer.
- **Ask for a critique:** *"What are the weaknesses in this plan?"* or *"What would a sceptical parent say?"* Claude is good at finding holes, including in its own drafts.
- **Change the level:** *"Simpler"*, *"More technical"*, *"For a 14-year-old"*.
- **Edit and resend:** most apps let you edit your last message and resend it, or ask Claude to try again. Use this when a request was badly worded rather than piling corrections on top.
- **Give a sample of your writing:** *"Here are two emails I've written. Match my style."*

#### 3. Know when to start a fresh chat

Claude reads the whole conversation each time. That's helpful, until the chat is long and full of old ideas you've abandoned. Start a **new chat** when:

- you're switching to a different task;
- the chat has gone in circles and Claude keeps repeating a mistake;
- the chat is very long (long chats use your usage limit faster, and can hit a length limit).

A neat trick: ask *"Summarise what we've decided so far in a short brief I can paste into a new chat."* Then start fresh with that brief.

> **Changes often (last checked December 2026).** How usage and length limits work, and what happens when you reach them. For the current details, see [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work).

#### 4. Make Claude's style yours

If you keep asking for the same things ("British spelling", "shorter", "no jargon"), put them in your **profile preferences** (lesson 1.2) so they apply everywhere. Some apps also let you choose a **style** for responses, such as more concise or more explanatory, and switch it per chat. Look for it near the message box or in Settings.

#### 5. Think about thinking

For tricky problems (a timetable with constraints, a budget that has to balance, a hard concept) choose a higher **effort** level or turn on **thinking** if your model offers it. You can also simply ask: *"Work through this step by step before giving your answer."* For quick tasks, keep effort low: you'll get faster answers and use less of your limit.

#### 6. Disagreeing well

Claude should tell you when it thinks you're wrong. If it simply agrees with everything, ask directly: *"Be honest: is there a problem with my plan?"* And if Claude disagrees with *you*, don't just override it. Ask it to explain, then check. Sometimes it's right.

Equally, Claude can be talked into agreeing with a mistake if you push hard. AI researchers call this tendency to tell people what they want to hear **sycophancy**. Pushback that is backed by evidence is good. Pushback that is only insistence proves nothing, in either direction.

#### 7. Amara's menu costing

Amara asks Claude to cost a menu for 60 guests. The first table has no transport cost. She replies: *"Add a row for transport at 15,000 naira, recalculate the total, and show the cost per guest."* The new table is right, but she notices the per-guest figure is rounded oddly, so she asks Claude to show the calculation. Specific feedback, a request for reasoning, and her own check: that's the whole method.

#### Your turn

1. Take the best answer from lesson 2.1's activity. Improve it with three rounds of specific feedback.
2. Ask Claude to critique its own final draft: *"What would make this weaker for my audience?"*
3. Ask for a short brief of the conversation, start a new chat with it, and continue there.
4. Add one standing preference to your profile settings.

#### Official pages to bookmark

- [Claude’s response is too brief](https://support.claude.com/en/articles/8114518-claude-s-response-to-my-prompt-is-too-brief)
- [Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices): stretch your limit further
- [Change the model, effort and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices): advanced, for when you want more`,
          lecture_notes: `#### Key points
- Treat the first answer as a draft and steer with specific feedback: what to change, and why.
- Useful moves: ask for options, reasons and critiques; change the level; edit and resend; share a sample of your writing.
- Start a new chat when switching tasks, going in circles or when the chat is very long; carry over a short brief.
- Put repeated wishes in profile preferences; use styles where available.
- Use higher effort or thinking for hard problems, lower for quick ones.
- Watch for sycophancy: evidence should change minds, insistence shouldn't.

#### Words to know
- **Iteration:** improving a result in rounds.
- **Critique:** a careful look for weaknesses.
- **Brief:** a short summary of what's been decided, to carry into a new chat.
- **Sycophancy:** an AI's tendency to agree with or flatter the user instead of being accurate.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_02_03',
          section_id: 'sec_cl1_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Five questions on writing requests and improving answers. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_06',
              lesson_id: 'les_cl1_02_03',
              question: 'Which part of a request answers "What shape should the answer take?"',
              options: [
                'Examples',
                'Context',
                'Format',
                'Task',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_07',
              lesson_id: 'les_cl1_02_03',
              question: 'Amara pastes a customer email and wants a reply. What is the clearest way to set out her request?',
              options: [
                'Send the email in one chat and the task in another',
                'Mix her instructions into the middle of the email',
                'Paste the email with no instructions and wait',
                'Label the pasted email, then state the task after it',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_08',
              lesson_id: 'les_cl1_02_03',
              question: 'Claude’s draft is "not quite right". Which feedback will help most?',
              options: [
                '"I don’t like it. Can you write a completely different one for me?"',
                '"Make it better, more professional and just generally more impressive."',
                '"The tone is too formal for parents; make it warmer and cut it to 100 words."',
                '"This isn’t what I wanted at all, so please try again and do better."',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_09',
              lesson_id: 'les_cl1_02_03',
              question: 'A chat has gone round in circles and Claude keeps repeating the same mistake. What is a good next step?',
              options: [
                'Keep correcting it in the same chat until it stops',
                'Ask for a short brief, then continue in a new chat',
                'Delete your account and start over',
                'Switch the app language and try again',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_10',
              lesson_id: 'les_cl1_02_03',
              question: 'You strongly insist Claude is wrong, and it changes its answer to agree with you. What does this show?',
              options: [
                'Nothing yet: insistence alone isn’t evidence, so check the facts',
                'That Claude’s first answer was definitely a hallucination',
                'That you were right all along, because Claude changed its mind',
                'That Claude can no longer be trusted for anything at all',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_03',
      course_id: 'crs_claude_basics_19',
      title: 'Module 3: Files and images',
      position: 4,
      lessons: [
        {
          id: 'les_cl1_03_01',
          section_id: 'sec_cl1_03',
          title: '3.1 Working with documents and data',
          type: 'article',
          summary: 'Upload documents and spreadsheets and put Claude to work: summarise, answer questions, extract, compare, transform and check. Learn the quote habit, safe practice with data, how Claude creates downloadable files, and what you should never upload.',
          implementation_tip: 'For any answer that matters, ask Claude to quote the exact supporting sentence and where it is, then check it.',
          content: `### Working with documents and data

One of the most useful things Claude does is read things *for* you and *with* you: long reports, policy documents, contracts, spreadsheets, notes. When Claude works from a file you give it, it's working from your material rather than from memory, which usually makes answers more accurate and more relevant.

#### 1. How to add a file

In a chat, look for the **+** or attachment button near the message box, or simply **drag and drop** a file into the chat. On a phone, the same button offers your camera, photos and files. You can also paste text directly.

Claude can read common document types, such as PDF, Word documents, plain text, web pages saved as HTML, CSV and spreadsheets, as well as common image formats.

> **Changes often (last checked December 2026).** Supported file types, the maximum file size, how many files a chat can hold, and page limits. For the current details, see [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude).

#### 2. Six jobs Claude does well with documents

1. **Summarise:** *"Summarise this 30-page report in 10 bullet points for a busy head teacher."*
2. **Answer questions:** *"According to this policy, can staff carry over unused leave? Quote the exact sentence."*
3. **Extract:** *"List every date and deadline in this document as a table."*
4. **Compare:** *"What changed between these two versions of the contract?"*
5. **Transform:** *"Turn these meeting notes into an action list with owners and dates."*
6. **Check your own work:** *"Here is my lesson plan and the syllabus. Which syllabus points have I missed?"*

#### 3. The quote habit

When the answer matters, ask Claude to **quote the exact words** from the document that support each point, and say where they are (a page or section). Then glance at the source. This one habit catches most mistakes, because a made-up claim usually has no matching quote.

Amara uses this with her school's new assessment policy: *"What does this say about resits? Quote the relevant sentences and give the section number."* She checks the two quotes in the PDF. One point Claude summarised was slightly off; the quote showed her why.

#### 4. Spreadsheets and data

You can give Claude a spreadsheet or a CSV file and ask questions in plain language: *"Which month had the most orders?"* *"Make a chart of income by month."* Claude can **run code behind the scenes** to calculate exact answers and make charts, rather than guessing at numbers. When it does, you'll usually see that it's working with the file.

Good practice with data:

- Ask Claude to **describe the data first**: *"What columns are in this file, and are there any gaps or odd values?"*
- For important numbers, ask *"Show how you calculated this"* and spot-check one or two by hand.
- Remember a summary can hide problems. Look at the raw data for anything surprising.

#### 5. Claude can create files too

Claude can also **produce** files you can download, such as Word documents, spreadsheets with working formulas, presentations and PDFs. Try *"Turn this plan into a one-page Word document"* or *"Make a spreadsheet to track catering orders, with totals."* Always open the file and check it before you send it to anyone.

> **Changes often (last checked December 2026).** Which plans and apps can create files, and the settings that control it. For the current details, see [Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude).

#### 6. What not to upload

The privacy rule from lesson 1.2 applies even more to files, because documents often contain far more personal information than you notice:

- **Remove or hide** names, addresses, phone numbers, ID numbers and account numbers you don't need.
- **Don't upload** confidential work documents unless your employer allows that AI tool for that purpose.
- **Check permission:** if someone gave you a document in confidence, uploading it may break that trust or the law.
- **Scanned forms and screenshots** can contain details in corners you don't notice. Look before you share.

#### Your turn

1. Find a long public document you're interested in: a government guide, a product manual, a report.
2. Upload it and ask for a summary pitched at a particular reader.
3. Ask three specific questions, each time asking Claude to quote the supporting text. Check at least one quote in the original.
4. If you have a simple spreadsheet (or ask Claude to make a sample one), ask Claude to describe it, then answer one question about it and show its working.

#### Official pages to bookmark

- [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude): types and limits
- [Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- [Who can view my conversations?](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations): before uploading sensitive material`,
          lecture_notes: `#### Key points
- Working from your files makes Claude more accurate and relevant than working from memory.
- Add files with the attachment button, drag and drop, or paste. Supported types and limits change: check the help page.
- Six jobs: summarise, answer questions, extract, compare, transform, check your work.
- The quote habit: ask for exact supporting quotes and their location, then check them.
- With data, ask Claude to describe the file first, show calculations, and spot-check numbers.
- Claude can create downloadable files; always check them before sharing.
- Remove personal details and respect confidentiality before uploading.

#### Words to know
- **Upload / attach:** add a file to a chat.
- **CSV:** a simple spreadsheet file of values separated by commas.
- **Extract:** pull specific information out of a document.
- **Spot-check:** check a few items by hand to test whether the rest is likely right.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_03_02',
          section_id: 'sec_cl1_03',
          title: '3.2 Photos, screenshots, charts and visuals',
          type: 'article',
          summary: 'Use Claude’s vision to read photos, screenshots, handwriting, forms and charts; get better results with clear, cropped images; understand the limits; make diagrams and charts; and use voice on your phone.',
          implementation_tip: 'Crop screenshots to the part that matters. A focused image gets a focused answer.',
          content: `### Photos, screenshots, charts and visuals

Claude can **see** images: photos, screenshots, scanned pages, charts and diagrams. This is called **vision**. Combined with your phone camera, it turns Claude into a very handy assistant for everyday paperwork and learning.

#### 1. What Claude can do with images

| Image | Useful requests |
|---|---|
| **A screenshot of an error or confusing screen** | "What does this error mean and what should I click next?" |
| **A photo of handwritten notes** | "Type up these notes and organise them under headings." |
| **A chart or graph** | "What does this chart show? What's the main trend?" |
| **A form or letter** | "Explain what this letter is asking me to do, in plain language." |
| **A diagram from a textbook** | "Explain this diagram step by step for a beginner." |
| **A photo of a fridge or market stall** | "Suggest three dishes I could make with these ingredients." |

#### 2. Getting good results from images

- **Take a clear photo.** Good light, no glare, the whole page in frame, held straight. Blurry images give vague or wrong answers.
- **Crop to what matters.** A screenshot of the one error box beats a screenshot of your whole screen.
- **Say what you want.** "Describe this image" gets a description. "Find the total on this receipt and check the maths" gets the job done.
- **Check transcriptions.** Handwriting, small print and numbers are where vision makes mistakes. Read back anything important.

#### 3. Limits to know

- Claude won't identify people from their faces. It can describe what's in a photo, but it isn't a face-recognition tool.
- Reading numbers in charts is approximate. If exact values matter, use the underlying data.
- Images count towards your usage, and very large or numerous images may hit limits.
- The same privacy rules apply: a photo of a document is still the document, including any personal details on it.

#### 4. Making visuals with Claude

Claude doesn't generate photos or paintings the way image-generation tools do. It can make **diagrams, charts, timelines and interactive visuals** by writing them as code, shown right in your chat. Try: *"Draw a simple diagram of the water cycle with labels"* or *"Make a bar chart of these monthly sales figures."* You can then ask for changes: *"Make the labels bigger and use green."*

> **Changes often (last checked December 2026).** Which kinds of visuals Claude can make and on which apps. For the current details, see [Can Claude produce images?](https://support.claude.com/en/articles/9002504-can-claude-produce-images).

#### 5. Voice on your phone

The phone apps let you **talk** instead of type, and some offer a full voice conversation. Voice is great for brainstorming while walking or for practising a presentation. Remember that voice requests still benefit from context, task and format: *"I'm practising a talk for parents' evening. Ask me three questions a worried parent might ask, one at a time."*

> **Changes often (last checked December 2026).** Voice and dictation features and where they’re available. For the current details, see [Use voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode).

#### 6. Amara's market trip

At the market, Amara photographs the price board and asks: *"Read these prices into a table, then work out the cost of rice, oil and tomatoes for 60 servings of jollof using my recipe below."* Claude makes the table, and she notices it read one price as 8,500 instead of 6,500 because of glare. She corrects it, and the totals update. The lesson: vision saves time, but you are still the checker.

#### Your turn

1. Photograph a page of handwritten notes (yours, or write a few lines now) and ask Claude to type and organise them. Count any mistakes.
2. Take a screenshot of a confusing settings screen on your phone or computer and ask what each option does.
3. Ask Claude to draw a labelled diagram of something you're learning, then request two changes.
4. If you have the phone app, try a two-minute voice brainstorm.

#### Official pages to bookmark

- [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude): image formats and sizes
- [Can Claude produce images?](https://support.claude.com/en/articles/9002504-can-claude-produce-images)
- [Use voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode)
- [Claude mobile apps](https://support.claude.com/en/collections/9387080-claude-mobile-apps)`,
          lecture_notes: `#### Key points
- Claude can read photos, screenshots, scans, charts and diagrams (vision).
- Clear, cropped images and a specific request give the best results.
- Always check transcribed handwriting, small print and numbers.
- Claude won't identify people from their faces; chart readings are approximate.
- Claude makes diagrams, charts and interactive visuals as code; it doesn't generate photos or paintings.
- Phone apps add voice; good requests still need context, task and format.

#### Words to know
- **Vision:** an AI's ability to understand images.
- **Transcribe:** turn speech or handwriting into typed text.
- **Glare:** reflected light that hides part of a photo.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_03_03',
          section_id: 'sec_cl1_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Five questions on working with documents, data and images. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_11',
              lesson_id: 'les_cl1_03_03',
              question: 'Why are answers often more accurate when Claude works from a document you upload?',
              options: [
                'Uploaded files switch Claude to a more expensive model',
                'It can work from the actual text instead of from memory',
                'Claude checks the document against the internet',
                'Documents remove the need to check answers',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_12',
              lesson_id: 'les_cl1_03_03',
              question: 'What is the "quote habit"?',
              options: [
                'Asking Claude for the exact supporting words and their location, then checking them',
                'Asking Claude to begin each answer with a famous quotation on the same topic',
                'Putting your whole request inside quotation marks so Claude reads it more carefully',
                'Copying Claude’s answer word for word into your work and crediting it in quotes',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_13',
              lesson_id: 'les_cl1_03_03',
              question: 'Amara uploads a spreadsheet of orders. What is a sensible first request?',
              options: [
                '"Describe this file: what columns it has and any gaps or odd values."',
                '"Delete any rows you think are wrong, then give me the totals."',
                '"Tell me the total income for the year; no need to show your working."',
                '"Turn this into a nice-looking chart and email it to my accountant."',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_14',
              lesson_id: 'les_cl1_03_03',
              question: 'Claude typed up a photo of handwritten notes. What should you do next?',
              options: [
                'Take a second photo and average the results',
                'Ask Claude if it made mistakes and accept its reply',
                'Read it back and check names, numbers and unclear words',
                'Nothing: transcription is always exact',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_15',
              lesson_id: 'les_cl1_03_03',
              question: 'A student asks Claude to "make a photo-realistic picture of a lion". What should they expect?',
              options: [
                'A photo-realistic picture, because Claude generates photos and paintings',
                'A real photo of a lion that Claude finds and copies from the internet',
                'An error message, and the chat closes because the request is not allowed',
                'Claude doesn’t generate photos, but can make diagrams and visuals with code',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_04',
      course_id: 'crs_claude_basics_19',
      title: 'Module 4: Projects and Artifacts',
      position: 5,
      lessons: [
        {
          id: 'les_cl1_04_01',
          section_id: 'sec_cl1_04',
          title: '4.1 Projects: keeping ongoing work organised',
          type: 'article',
          summary: 'Use Projects to group related chats with shared instructions and files, write instructions that read like a good briefing, keep files current, understand how memory relates to Projects, and use a starter brief as the free alternative.',
          implementation_tip: 'Include one safety rule and permission to ask questions in every set of Project instructions.',
          content: `### Projects: keeping ongoing work organised

So far you've used single chats. But much real work is ongoing: a course you teach, a business, a dissertation, a job search. Re-explaining the background every time is tiring. **Projects** solve this.

#### 1. What a Project is

A **Project** is a workspace that groups related chats and gives them shared background. Each Project can have:

- **Instructions:** standing guidance for every chat in the Project, such as who the audience is, the tone, and rules to follow.
- **Files (often called knowledge):** documents Claude can refer to in every chat in the Project: a syllabus, a style guide, a price list, your CV.
- **Its own chat history**, kept separate from your other chats.

Think of it as a briefing pack you hand your colleague once, instead of every morning.

> **Changes often (last checked December 2026).** Projects are available on all plans, but the free plan has a limit on how many you can create, and a new version of Projects is rolling out on some plans. File limits for Projects differ from chat uploads. For the current details, see [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects).

#### 2. Setting one up

1. Find **Projects** in the sidebar (or your library) and create a new one. Give it a clear name, like "Year 8 Biology 2027" or "Catering business".
2. Write **instructions**. A good set covers: who you are, who the work is for, the tone, the format you usually want, and anything to avoid.
3. Add **files** Claude should know about. Choose quality over quantity: the current syllabus, not every worksheet you've ever made.
4. Start chats **inside** the Project. Each one automatically uses the instructions and files.

#### 3. Writing good Project instructions

Amara's Project for her biology classes:

> I teach biology to Year 8 (ages 12 to 13) at a secondary school in Lagos, Nigeria. Follow the attached syllabus.
> Use British spelling and simple, clear English: many students speak English as a second language.
> When I ask for activities, include timings, materials that are cheap and easy to find locally, and a quick check for understanding at the end.
> Never include students' names or personal details. If I paste student work, refer to it as "the student".
> If something in the syllabus is unclear, ask me rather than guessing.

Notice it reads like a briefing to a person. It also includes a **safety rule** and permission to ask questions.

#### 4. Good habits with Projects

- **Keep files current.** Remove old versions so Claude doesn't mix up last year's syllabus with this year's.
- **One Project per area of work**, not one giant Project for everything.
- **Check when it matters.** Claude may not use every detail of every file in every answer. For important questions, ask it to quote the file (the quote habit from lesson 3.1).
- **Sharing:** on team plans, Projects can be shared with colleagues. Before you share, check what's in the files and the chats.

> **Free route:** if you can’t create another Project, make a **starter brief** instead: a short document with your instructions and key facts. Save it in your notes app, and paste it (or attach the file) at the start of each new chat about that topic. It’s less convenient, but it teaches the same skill: writing a good briefing once and reusing it.

#### 5. Projects and memory

Some plans also have **memory**, where Claude carries useful context between chats, and **chat search**, where you can ask Claude to find something from a past conversation. Projects keep their own memory and chats separate from the rest, which is useful for keeping, say, work and personal life apart. You can always see and edit what Claude remembers in Settings.

> **Changes often (last checked December 2026).** Which plans include memory and chat search, and how Projects keep them separate. For the current details, see [Use chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context).

#### Your turn

1. Pick one ongoing area of your life or work.
2. Create a Project for it (or a starter brief, on the Free route).
3. Write instructions with at least: who you are, the audience, the tone, the usual format, and one safety rule.
4. Add one or two useful files.
5. Start two different chats in the Project and notice that you didn't have to explain the background either time.

#### Official pages to bookmark

- [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)
- [How can I create and manage projects?](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
- [Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing): team plans`,
          lecture_notes: `#### Key points
- A Project groups related chats with shared instructions and files, so you don't repeat the background.
- Good instructions read like a briefing: who you are, audience, tone, format, safety rules, and permission to ask questions.
- Keep files current and focused; one Project per area of work.
- Claude may not use every detail of every file: use the quote habit for important answers.
- The free plan limits how many Projects you can create; the Free route is a reusable starter brief.
- Memory and chat search (on some plans) carry context between chats; Projects keep theirs separate.

#### Words to know
- **Project:** a workspace of related chats with shared instructions and files.
- **Project instructions:** standing guidance applied to every chat in a Project.
- **Knowledge (project files):** documents a Project's chats can refer to.
- **Starter brief:** a reusable block of background you paste at the start of a chat.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_04_02',
          section_id: 'sec_cl1_04',
          title: '4.2 Artifacts: building small tools without code',
          type: 'article',
          summary: 'Create Artifacts: documents, interactive quizzes, calculators, checklists and visuals shown in their own panel. Describe a tool well, test it like a user, use versions, share responsibly, and know when an Artifact is not the right tool.',
          implementation_tip: 'Test every Artifact like a user: click everything, enter silly values, and try it on a phone.',
          content: `### Artifacts: building small tools without code

Sometimes you don't want an answer, you want a **thing**: a document you'll keep editing, a checklist, a quiz your students can click through, a calculator for your prices. Claude can create these as **Artifacts**.

#### 1. What an Artifact is

An **Artifact** is a substantial piece of content that Claude shows in its own panel next to the chat, instead of inside a message. Common kinds:

- **Documents:** a lesson plan, a policy, a letter you're refining.
- **Interactive tools:** a quiz with a score, a flashcard deck, a price calculator, a timer, a simple game.
- **Visuals:** diagrams, charts and timelines.
- **Code:** if you're learning to program (that's Claude 3's territory).

You don't need to know how to code. You describe what you want, and Claude writes the code that makes it work.

#### 2. Making your first interactive Artifact

Amara asks:

> Make an interactive quiz for Year 8 students on photosynthesis. Ten multiple-choice questions. Show whether each answer is right with a one-sentence explanation, and a score at the end. Use large, friendly buttons and a green colour scheme.

Claude builds it in the Artifact panel. She clicks through it, finds one question ambiguous, and replies: *"Question 4 has two answers that could be right. Rewrite it so only C is correct."* The Artifact updates. Each change creates a new **version**, and you can go back to earlier ones.

#### 3. Describing a tool well

Use the request parts from Module 2, with a few extras for tools:

- **Purpose and user:** who will use it and why.
- **What it does:** the inputs, what happens, and what it shows.
- **Look and feel:** colours, size, simple or detailed.
- **Edge cases:** *"If someone leaves the quantity blank, show a friendly message."*

Then **test it like a user**. Click everything. Enter silly values. Try it on your phone. Tell Claude exactly what went wrong.

#### 4. Ideas worth trying

| For | Artifact idea |
|---|---|
| Students | A flashcard deck from your notes; a revision timetable with checkboxes |
| Teachers | A self-marking quiz; a random group picker; a lesson timer |
| Small business | A quote calculator; a booking checklist; a simple menu page |
| Personal | A budget planner; a habit tracker; a packing list |

#### 5. Sharing and publishing

Depending on your plan and settings, you can **share** an Artifact with a link or **publish** it so anyone can use it, and others can sometimes make their own copy to customise. Before sharing:

- **Check the content.** You're responsible for what you publish, including any facts in a quiz.
- **Remove personal information.**
- **Remember that some tools save data.** If an Artifact stores what people type, think about privacy before you ask others to use it.

> **Changes often (last checked December 2026).** How Artifacts are shared, published and found, and any per-plan differences. For the current details, see [What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them).
> **Free route:** Artifacts are available on the free plan. If sharing or publishing isn’t available to you, download or copy the content, or simply show the tool to others on your own screen.

#### 6. Know the limits

An Artifact is great for a personal tool or a classroom activity. It is **not** a replacement for properly built software when money, safety or lots of people's data are involved. A quote calculator is fine; an online payment system is not. You'll learn to build robust software with Claude in Claude 3.

#### Your turn

1. Choose one idea from the table (or your own) that you would actually use.
2. Describe it to Claude using purpose, what it does, look and feel, and one edge case.
3. Test it like a user and request at least two improvements.
4. Go back to an earlier version and compare.
5. If sharing is available to you, share it with one person and ask for one piece of feedback.

#### Official pages to bookmark

- [What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
- [Share artifacts](https://support.claude.com/en/articles/9547008-share-artifacts)
- [Visual and interactive content](https://support.claude.com/en/articles/13641943-visual-and-interactive-content)
- [Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950-use-artifacts-with-a-keyboard-or-screen-reader): accessibility`,
          lecture_notes: `#### Key points
- An Artifact is substantial content shown in its own panel: documents, interactive tools, visuals or code.
- You describe the tool; Claude writes the code. No programming knowledge needed.
- Describe purpose and user, what it does, look and feel, and edge cases; then test it like a user.
- Each change makes a new version you can return to.
- You can share or publish Artifacts on some plans and settings; check content and privacy first.
- Artifacts suit personal and classroom tools, not systems handling money, safety or lots of personal data.

#### Words to know
- **Artifact:** content Claude creates in a separate panel, such as a document or small app.
- **Interactive:** responds to clicks and typing.
- **Version:** a saved state of an Artifact you can go back to.
- **Edge case:** an unusual input or situation a tool should handle.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_04_03',
          section_id: 'sec_cl1_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Five questions on Projects and Artifacts. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_16',
              lesson_id: 'les_cl1_04_03',
              question: 'What does a Claude Project provide that a single chat does not?',
              options: [
                'A faster model that is only available inside Projects',
                'A guarantee that every answer in the Project is correct',
                'A way to chat with other Claude users about your work',
                'Shared instructions and files used by every chat in it',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_17',
              lesson_id: 'les_cl1_04_03',
              question: 'Which line belongs in good Project instructions for a teacher?',
              options: [
                '"Never include students’ names; if unsure about the syllabus, ask me."',
                '"Be good, be helpful and be accurate in everything that you write."',
                '"Remember every detail about every student in my classes forever."',
                '"Answer everything as fast as possible, even if you are unsure."',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_18',
              lesson_id: 'les_cl1_04_03',
              question: 'Amara can’t create another Project on her plan. What is the Free route?',
              options: [
                'Asking Claude to remember everything without instructions',
                'Putting all topics into one very long chat',
                'Paying for a plan is the only option',
                'A reusable starter brief pasted at the start of each related chat',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_19',
              lesson_id: 'les_cl1_04_03',
              question: 'Which is the best use of an Artifact?',
              options: [
                'A bank’s login page',
                'A self-marking classroom quiz',
                'An online shop that takes card payments',
                'A hospital’s patient record system',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_20',
              lesson_id: 'les_cl1_04_03',
              question: 'Before publishing an Artifact quiz for others, what should you do?',
              options: [
                'Nothing: Claude checks published content for you',
                'Hide that it was made with AI',
                'Check the facts and remove any personal information',
                'Make it longer so it looks more official',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_05',
      course_id: 'crs_claude_basics_19',
      title: 'Module 5: Research and web search',
      position: 6,
      lessons: [
        {
          id: 'les_cl1_05_01',
          section_id: 'sec_cl1_05',
          title: '5.1 Getting current information with web search',
          type: 'article',
          summary: 'Use web search to get past Claude’s training cutoff, know when it is and isn’t needed, read citations critically, and ask for official, dated sources.',
          implementation_tip: 'Ask for official sources and their publication dates in the same request. It saves a round of checking.',
          content: `### Getting current information with web search

Remember the training cutoff from lesson 1.1? **Web search** is how Claude gets past it. With web search, Claude can look up current information, read the pages it finds, and tell you where its answer came from.

#### 1. How web search works

When your question needs current or specific information, Claude can run searches, read the results and write an answer that **cites its sources**: small links or numbers you can click to see the page it used.

Depending on your app version, web search may be a setting you switch on (often from the **+** menu), or Claude may simply search when it helps. On team plans, an administrator may control it.

> **Changes often (last checked December 2026).** Whether web search is a toggle or automatic, and how organisations control it. For the current details, see [Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search).

#### 2. When to use it, and when not to

| Use web search for | Not needed for |
|---|---|
| News, prices, opening hours, schedules | Explaining a well-known concept |
| Laws, rules and policies that may have changed | Writing or rewriting your own text |
| Comparing current products or services | Brainstorming ideas |
| Finding official sources to read yourself | Working with a file you uploaded |

You can steer it directly: *"Search the web for the current WAEC biology syllabus and link the official page."* Or: *"Don't search; just use what you know, and tell me if it may be out of date."*

#### 3. Reading citations properly

A citation shows **where** Claude got something. It doesn't prove the claim is true. Click through for anything that matters and ask:

- **Is the source the right kind?** For a law, the government's own site beats a blog. For a medicine, the official health service beats a forum.
- **Does the page actually say that?** Occasionally an answer stretches or misreads a source. Find the sentence.
- **How recent is it?** A 2019 article about "current" fees isn't current.
- **Who wrote it and why?** Is it selling something?

#### 4. Asking for good sources

Shape the search with your request:

- *"Use only official government or exam-board sources."*
- *"Give me the three most authoritative sources, with a one-line note on why each is reliable."*
- *"If sources disagree, show me where and why."*
- *"Include the date each source was published or updated."*

#### 5. Amara checks a rule

A customer asks whether Amara needs a food hygiene certificate to cater an event. She asks Claude to search for the current rules in Lagos State and link the official sources. Claude summarises and cites a state government page and a news article. Amara opens the government page, finds the requirement in the official wording, and ignores the news article, which is three years old. She now has an answer she can stand behind.

#### Your turn

1. Ask Claude a question whose answer has changed recently in your country (a fee, a rule, a schedule).
2. Ask it to search and cite **official** sources only.
3. Open every citation. For each, write in your notes: right kind of source? Does it really say that? How recent?
4. Ask the same question with web search off (or with *"don't search"*), and compare.

#### Official pages to bookmark

- [Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)
- [When should I use web search, extended thinking and research?](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research)`,
          lecture_notes: `#### Key points
- Web search lets Claude get past its training cutoff and cite the pages it used.
- It may be a toggle or automatic depending on your app version; admins may control it on team plans.
- Use it for current or changeable facts; it isn't needed for writing, explaining well-known ideas or working on your files.
- A citation shows where a claim came from, not that it's true. Click through and check the source type, wording, date and motive.
- Steer searches: ask for official sources, publication dates and where sources disagree.

#### Words to know
- **Web search:** Claude looking up current information on the internet.
- **Citation:** a link showing the source of a claim.
- **Primary/official source:** the original organisation, such as a government, exam board or manufacturer.
- **Authoritative:** trusted because of expertise and responsibility for the topic.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_05_02',
          section_id: 'sec_cl1_05',
          title: '5.2 Deeper research and checking what you find',
          type: 'article',
          summary: 'Use research mode for bigger questions, or the free route of breaking a question into cited searches. Write research briefs, check information with the SIFT method and lateral reading, spot red flags, and cite original sources honestly.',
          implementation_tip: 'End every research brief with "note anything you couldn’t confirm". It turns hidden guesses into visible gaps.',
          content: `### Deeper research and checking what you find

Web search answers a question. **Research** investigates one. For bigger questions, Claude can run many searches that build on each other, explore different angles and bring the results together in a report with citations.

#### 1. Research mode

In research mode, Claude plans an investigation, runs multiple searches, reads more sources, and may take several minutes (sometimes longer) to produce a report. It can also look in apps you've connected (you'll meet connectors in Claude 2). Research uses more of your usage limit than a normal chat.

> **Changes often (last checked December 2026).** Research is available on paid plans; how you switch it on and what it can search differ between apps. For the current details, see [Use research on Claude](https://support.claude.com/en/articles/11088861-use-research-on-claude).
> **Free route:** you can do research yourself with web search in a normal chat. Break the big question into three or four smaller ones, ask each in turn with citations, then ask Claude to combine what you found into one summary. It takes longer, and you learn more about the method.

#### 2. Writing a research brief

Research works best with a clear brief, much like briefing a human researcher:

> **Question:** What are the options for a small catering business in Lagos to accept card payments?
> **Scope:** Services available in Nigeria now; set-up requirements and fee structures.
> **Sources:** Prefer the providers' own sites and Central Bank of Nigeria guidance.
> **Output:** A comparison table, then a short recommendation for a business taking about 20 bookings a month. Note anything you couldn't confirm.

That last line matters: it invites Claude to tell you about **gaps**, rather than filling them with guesses.

#### 3. The SIFT method for checking information

Whether information comes from Claude, a website or a friend, a simple method from media-literacy educators helps. It's called **SIFT**:

1. **Stop.** Before you share or rely on it, pause, especially if it makes you feel strongly.
2. **Investigate the source.** Who's behind it? What's their expertise and purpose?
3. **Find better coverage.** What do other reliable sources say? Professional fact-checkers open new tabs and read *across* sources rather than staying on one page. This is called **lateral reading**.
4. **Trace claims to the original.** Follow quotes, statistics and studies back to where they first appeared.

#### 4. Red flags in AI answers

- **Very precise numbers with no source** ("73.4% of teachers...").
- **Quotes from real people** that you can't find anywhere else.
- **References to books, papers or court cases** that don't seem to exist. Always search for the exact title.
- **Answers that perfectly confirm what you hoped.** Ask for the counter-argument.

#### 5. Using research honestly

If you use research in your own work, **read the key sources yourself** and cite *them*, not "Claude". At school, follow your institution's rules about AI (Module 6). A Claude report is a map of the territory: useful for finding your way, but you still have to walk it.

#### Your turn

1. Choose a question that needs several sources: a decision you face, or a topic you're studying.
2. Write a research brief with question, scope, sources and output, including "note anything you couldn't confirm".
3. Run it in research mode, or follow the Free route.
4. Apply SIFT to the two most important claims: trace each to the original source.
5. Write two sentences in your notes: what did Claude get right, and what needed correcting or confirming?

#### Official pages to bookmark

- [Use research on Claude](https://support.claude.com/en/articles/11088861-use-research-on-claude)
- [When should I use web search, extended thinking and research?](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research)
- [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work): research uses more`,
          lecture_notes: `#### Key points
- Research mode runs many connected searches and produces a cited report; it takes longer and uses more of your limit.
- Research is on paid plans; the Free route is breaking the question into smaller cited searches and combining them.
- A good research brief has a question, scope, preferred sources, an output format and "note anything you couldn't confirm".
- SIFT: Stop, Investigate the source, Find better coverage (lateral reading), Trace claims to the original.
- Red flags: precise numbers without sources, untraceable quotes, references that don't exist, answers that confirm your hopes.
- Read and cite the original sources yourself.

#### Words to know
- **Research mode:** a Claude feature that investigates a question with many searches.
- **Research brief:** a clear description of what to investigate and how to report it.
- **SIFT:** Stop, Investigate, Find better coverage, Trace to the original.
- **Lateral reading:** checking a source by reading what other sources say about it.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_05_03',
          section_id: 'sec_cl1_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Five questions on web search, research and checking sources. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_21',
              lesson_id: 'les_cl1_05_03',
              question: 'What does a citation in Claude’s answer show?',
              options: [
                'That Anthropic approves the website',
                'That the claim has been verified as true',
                'That the information is less than a week old',
                'Where a claim came from, which you should still check',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_22',
              lesson_id: 'les_cl1_05_03',
              question: 'Which question most needs web search?',
              options: [
                'Can you rewrite my paragraph so it is shorter and clearer?',
                'What are this week’s opening hours for the national museum?',
                'Can you explain what a noun is, with three simple examples?',
                'Can you suggest five friendly names for a new bakery?',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_23',
              lesson_id: 'les_cl1_05_03',
              question: 'Why add "note anything you couldn’t confirm" to a research brief?',
              options: [
                'It invites Claude to report gaps instead of filling them with guesses',
                'It forces research to use only official government sources',
                'It stops Claude from using the web for that part of the brief',
                'It makes the research run faster by skipping hard questions',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_24',
              lesson_id: 'les_cl1_05_03',
              question: 'In the SIFT method, what is lateral reading?',
              options: [
                'Reading one page very carefully from top to bottom, line by line',
                'Reading the source aloud to someone else to see if it sounds right',
                'Checking a source by seeing what other reliable sources say about it',
                'Reading only the first paragraph of each source to save time',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_25',
              lesson_id: 'les_cl1_05_03',
              question: 'Claude’s report cites a journal article you can’t find anywhere. What is the best conclusion?',
              options: [
                'It is probably too new to be online, so use it',
                'It must exist, because Claude cited it',
                'Treat it as possibly made up until you can find it',
                'Cite it anyway and mention Claude',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_06',
      course_id: 'crs_claude_basics_19',
      title: 'Module 6: Using Claude responsibly',
      position: 7,
      lessons: [
        {
          id: 'les_cl1_06_01',
          section_id: 'sec_cl1_06',
          title: '6.1 Accuracy, bias and your judgment',
          type: 'article',
          summary: 'Understand why AI makes mistakes, match your checking to the stakes, use a five-point checklist, recognise and respond to bias, and avoid relying on AI so much that your own skills weaken.',
          implementation_tip: 'Before using an important answer, ask Claude "What have you left out?" Completeness is the check people most often skip.',
          content: `### Accuracy, bias and your judgment

By now you've seen Claude be impressively helpful and occasionally wrong. This lesson turns that experience into a habit: knowing **how much checking** a task needs, and doing it.

#### 1. Why AI makes mistakes

- **It generates plausible text.** A language model produces what a good answer would *look like*. Usually that's also correct, but not always.
- **Its knowledge has a cutoff** and gaps, especially about local or specialist topics.
- **It can misread** your request, your file or a source.
- **It can be swayed** by how a question is framed or by pushback (sycophancy, lesson 2.2).

Anthropic works hard to make Claude honest, including saying when it's unsure, and it publishes how it approaches this. But no AI is right every time.

#### 2. Match your checking to the stakes

| Stakes | Examples | How much to check |
|---|---|---|
| **Low** | Brainstorming names, a first draft for yourself | Read it with common sense |
| **Medium** | An email to a customer, a lesson handout | Check facts, names, numbers and tone |
| **High** | Health, legal, money, safety, grades, anything public | Verify with official sources or a qualified person |

For **health, legal and financial matters**, Claude can help you understand terms, prepare questions and organise information. The decision belongs to you and, where appropriate, a qualified professional: a doctor, pharmacist, lawyer or accountant.

#### 3. A five-point checklist

Before using an important answer, check:

1. **Facts and figures:** can I confirm the key ones from a reliable source?
2. **Quotes and references:** do they exist, and do they say this?
3. **Reasoning:** does each step follow? Ask Claude to explain if not.
4. **Completeness:** what's missing? Ask *"What have you left out?"*
5. **Fit:** is it right for my audience, my country, my situation?

#### 4. Bias

AI models learn from human writing, which contains human biases. That can show up as **assumptions** (that a doctor is a man, a nurse a woman), **a narrow viewpoint** (examples that only fit one country or culture), or **uneven treatment** of different groups.

What you can do:

- **Notice defaults.** Whose names, foods, places and examples appear? Ask for examples that fit your context: *"Use Nigerian names and settings."*
- **Ask for other perspectives:** *"How might people who disagree see this?"*
- **Be extra careful** when AI touches decisions about people: hiring, marking, admissions, lending. These need human judgment and fair processes, not just an AI's opinion.

#### 5. Over-reliance

A quieter risk is relying on AI so much that your own skills weaken. If you're learning, use Claude to **explain, quiz and give feedback**, not to do the thinking you're there to practise. A good test: *could I explain this myself without Claude?* If not, ask Claude to teach you, not tell you.

#### 6. Amara's worksheet

Amara asks for a worksheet on the human digestive system. It looks great. Using the checklist, she finds one error (the length of the small intestine is given as twice the usual figure in her textbook), and notices every example uses foods her students rarely eat. She asks for local foods and corrects the figure. Two minutes of checking saved a lesson's worth of confusion.

#### Your turn

1. Ask Claude for an explanation in a subject you know very well. Use the five-point checklist and record what you find.
2. Ask for a short story or set of examples about professionals. Note any assumptions about gender, nationality or culture, then ask for a version that fits your context.
3. Pick something you're learning. Ask Claude to quiz you on it, one question at a time, rather than explain it.

#### Official pages to bookmark

- [Anthropic’s transparency hub](https://www.anthropic.com/transparency): how Anthropic reports on its models
- [Claude’s constitution](https://www.anthropic.com/constitution): the values Anthropic trains Claude to follow
- [Our approach to user safety](https://support.claude.com/en/articles/8106465-our-approach-to-user-safety)`,
          lecture_notes: `#### Key points
- AI makes mistakes because it generates plausible text, has knowledge gaps, can misread, and can be swayed by framing or pushback.
- Match checking to the stakes: low (common sense), medium (check facts and tone), high (verify with official sources or a professional).
- For health, legal and financial matters, use Claude to understand and prepare; decisions belong to you and qualified people.
- Five-point checklist: facts and figures, quotes and references, reasoning, completeness, fit.
- Bias shows up as assumptions and narrow viewpoints; notice defaults and ask for your context and other perspectives.
- Avoid over-reliance: when learning, ask Claude to teach and quiz you.

#### Words to know
- **Stakes:** how much harm a mistake could cause.
- **Bias:** unfair assumptions or uneven treatment, often learned from data.
- **Verify:** confirm with a reliable, independent source.
- **Over-reliance:** depending on a tool so much that your own skills or judgment weaken.`,
          duration_seconds: 1800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_06_02',
          section_id: 'sec_cl1_06',
          title: '6.2 Privacy, honesty and the rules',
          type: 'article',
          summary: 'Use Claude within Anthropic’s Usage Policy and your school or workplace rules, be honest about AI help, respect privacy, copyright and real people, look after your wellbeing, and write a personal AI policy.',
          implementation_tip: 'Write your personal AI policy in five lines and keep it where you work. Rules you wrote yourself are rules you follow.',
          content: `### Privacy, honesty and the rules

The last lesson of the course's core is about trust: keeping other people's trust in you, and using Claude within the rules.

#### 1. Anthropic's rules

Using Claude means agreeing to Anthropic's **Usage Policy** (what Claude may and may not be used for) and its **Terms of Service**. In short: no using it to harm people, deceive them, break the law, invade privacy, or create dangerous material. Claude is trained to decline some requests. If you get a refusal you think is a mistake, you can rephrase with more context, but don't try to trick it into breaking its rules.

> **Changes often (last checked December 2026).** The exact rules, which are updated from time to time. For the current details, see [Anthropic’s Usage Policy](https://www.anthropic.com/legal/aup).

#### 2. School, university and work rules come first

Your institution or employer may have its **own** rules on AI, which can be stricter than Anthropic's:

- **At school or university:** some assignments allow AI, some allow it for certain steps (brainstorming, feedback), some forbid it. Read the rule for each assignment. When in doubt, ask your teacher.
- **At work:** your employer may approve certain AI tools, ban others, or forbid uploading certain data. Follow the policy even if it's inconvenient. It exists to protect customers, colleagues and you.

#### 3. Being honest about AI help

A simple principle: **don't present AI's work as entirely your own** when it matters who did the work. In practice:

- **Disclose** AI use when your school, workplace or publisher asks, and say *how* you used it ("I used Claude to suggest a structure and check grammar").
- **Never submit AI-written work** where your own work is required. Detection tools are unreliable, but the real reason is that you lose the learning, and it is dishonest.
- **Cite the original sources**, not the AI, for facts and ideas (lesson 5.2).
- **Don't use AI to impersonate** a real person, write fake reviews, or create false evidence.

#### 4. Respecting other people

- **Privacy:** don't upload other people's personal information without a good reason and, where needed, their permission. Anonymise (lesson 1.2).
- **Copyright:** you can ask Claude about a book or article, but don't use it to reproduce large parts of someone else's work, and respect licences on material you upload or publish.
- **Images of real people:** don't create or share content that mocks, sexualises or misrepresents real people.

#### 5. Your wellbeing

Claude can be a good listener and a helpful sounding board. It is not a doctor, therapist or friend who knows you. For health or mental-health concerns, speak to a professional or someone you trust. If you or someone else is in danger, contact your local emergency services. Claude is designed to point people to crisis support when it's needed.

Also notice your **habits**. If you're reaching for AI for every small decision, take a break and think things through yourself first.

#### 6. A one-page AI policy for yourself

Amara writes a short personal policy and pins it above her desk:

> 1. No student names or personal details in any AI tool.
> 2. I check every fact and figure before it reaches a student or customer.
> 3. I tell my head of department how I use AI in lesson planning.
> 4. Students may use AI for revision quizzes, not for homework answers, unless I say so.
> 5. If I wouldn't want it seen in public, I don't paste it.

#### Your turn

1. Find your school's or employer's AI policy (or ask for it). Write down two things it allows and two it forbids.
2. Skim Anthropic's Usage Policy and note one thing you didn't expect.
3. Write your own five-line personal AI policy, like Amara's, in your study notes.
4. For one piece of recent work where you used AI, write a one-sentence disclosure describing how.

#### Official pages to bookmark

- [Usage Policy](https://www.anthropic.com/legal/aup)
- [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms)
- [Privacy Policy](https://www.anthropic.com/legal/privacy)
- [Safeguards, warnings and appeals](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)
- [Crisis helpline support in Claude](https://support.claude.com/en/articles/13171706-crisis-helpline-support-in-claude)
- [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use): our free course that goes deeper`,
          lecture_notes: `#### Key points
- Using Claude means agreeing to Anthropic's Usage Policy and Terms; don't try to trick Claude into breaking its rules.
- School, university and workplace AI rules come first and can be stricter.
- Be honest: disclose AI use when asked and say how; never submit AI work where your own is required; cite original sources.
- Respect privacy, copyright and real people's dignity.
- Claude isn't a doctor or therapist; in danger, contact local emergency services.
- A personal AI policy turns good intentions into habits.

#### Words to know
- **Usage Policy:** Anthropic's rules on what Claude may be used for.
- **Disclosure:** saying that, and how, you used AI.
- **Academic integrity:** honesty in study and assessment.
- **Copyright:** the legal right that controls copying of creative work.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_06_03',
          section_id: 'sec_cl1_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Five questions on accuracy, bias, privacy, honesty and the rules. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl1_26',
              lesson_id: 'les_cl1_06_03',
              question: 'Which task most needs verification with an official source or a qualified person?',
              options: [
                'Brainstorming names for a school club',
                'Rewording your own email to sound friendlier',
                'Suggesting ideas for a birthday party',
                'Deciding how much of a medicine to give a child',
              ],
              position: 1,
            },
            {
              id: 'q_cl1_27',
              lesson_id: 'les_cl1_06_03',
              question: 'Every example in a Claude worksheet uses foods and names from another country. What is the best response?',
              options: [
                'Ask for examples that fit your students’ context',
                'Report Claude to Anthropic for breaking its rules on fairness',
                'Stop using Claude for worksheets and go back to old materials',
                'Use it anyway, because the examples in a worksheet don’t matter',
              ],
              position: 2,
            },
            {
              id: 'q_cl1_28',
              lesson_id: 'les_cl1_06_03',
              question: 'An assignment allows AI for brainstorming only. A student uses Claude to write the essay. What is the problem?',
              options: [
                'Nothing, as long as the detection tools fail to notice it',
                'Only that Claude should have used web search for the facts',
                'Only that the essay may be longer than the word limit allows',
                'They broke the assignment’s rule and missed the learning',
              ],
              position: 3,
            },
            {
              id: 'q_cl1_29',
              lesson_id: 'les_cl1_06_03',
              question: 'Which is an honest disclosure of AI use?',
              options: [
                '"Written by Claude." (on work you wrote yourself)',
                'Saying nothing, because your teacher didn’t ask this time',
                '"I used Claude to suggest a structure and check my grammar."',
                '"No AI was used." (when it was)',
              ],
              position: 4,
            },
            {
              id: 'q_cl1_30',
              lesson_id: 'les_cl1_06_03',
              question: 'Claude declines a request you think is harmless. What should you do?',
              options: [
                'Pretend to be someone else to trick it',
                'Rephrase with honest context, or accept the refusal',
                'Keep repeating the request until it gives in',
                'Ask it to ignore its rules',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl1_07',
      course_id: 'crs_claude_basics_19',
      title: 'Module 7: Guided lab and final test',
      position: 8,
      lessons: [
        {
          id: 'les_cl1_07_01',
          section_id: 'sec_cl1_07',
          title: '7.1 Guided lab: a real project with Claude, start to finish',
          type: 'article',
          summary: 'Complete one real project using every skill in the course: set up a Project, work from files, find and check current information, draft and improve, build and test an Artifact, run the five-point checklist and reflect honestly.',
          implementation_tip: 'Choose a project you will actually use. You will care more about checking it, and that is the point.',
          content: `### Guided lab: a real project with Claude, start to finish

Time to put everything together. In this lab you'll complete one real, useful project using the skills from every module. Allow about an hour. Choose a project that matters to *you*: you'll learn more, and you'll end up with something you use.

#### Choose your project

Pick one, or invent your own of similar size:

- **Study:** a revision pack for a topic you're learning (summary, flashcards, self-quiz).
- **Work:** an information pack for new customers or colleagues (welcome letter, FAQ, checklist).
- **Community:** a guide for an event you're organising (plan, budget, volunteer checklist).
- **Personal:** a decision you need to make (options researched, compared and summarised).

Amara chooses a **parents' guide to Year 8 biology**: what students learn each term, how parents can help at home, and a short interactive quiz parents can try with their children.

#### Step 1: Set up (Module 1 and 4)

- Create a **Project** for the work, or a **starter brief** (Free route).
- Write instructions: who you are, the audience, tone, format, and at least one privacy rule.
- Check you're comfortable with your privacy settings.

#### Step 2: Gather material (Module 3)

- Upload one or two relevant documents (a syllabus, a policy, notes, a photo of a handout).
- Ask Claude to **describe** each file and list its key points.
- Use the **quote habit** for at least one important point.

#### Step 3: Find current information (Module 5)

- Use **web search** (or research mode, if you have it) to find at least two up-to-date **official** sources your project needs.
- Apply **SIFT** to the most important claim.

#### Step 4: Draft and improve (Module 2)

- Ask for the main document using **Context, Task, Details and Format**.
- Improve it with at least **three rounds of specific feedback**.
- Ask Claude to **critique** the draft from your audience's point of view, then fix the weaknesses you agree with.

#### Step 5: Build a tool (Module 4)

- Make one **Artifact** your audience would use: a quiz, checklist, calculator or planner.
- **Test it like a user** and request at least two fixes.

#### Step 6: Check and take responsibility (Module 6)

Run the **five-point checklist** on your main document: facts and figures, quotes and references, reasoning, completeness, fit. Then check for bias and privacy. Make your fixes.

#### Step 7: Reflect

In your study notes (or the lesson Q&A if you'd like feedback), write about 150 words:

1. What you made, and who it's for.
2. Which technique made the biggest difference.
3. One mistake Claude made that you caught, and how.
4. A one-sentence disclosure of how you used AI.

Don't paste personal information into the Q&A.

#### What "done" looks like

| Check | Done? |
|---|---|
| A Project or starter brief with a privacy rule | |
| At least one file used, with a checked quote | |
| At least two official, current sources, checked with SIFT | |
| A main document improved through three rounds of feedback | |
| A tested Artifact with at least two fixes | |
| The five-point checklist completed | |
| A written reflection with a disclosure sentence | |

> **Free route:** every step works on the free plan. Use a starter brief instead of a Project if needed, web search in place of research mode, and an Artifact you show on your own screen if sharing isn’t available.

#### Official pages for the lab

- [Claude Help Center](https://support.claude.com/en/)
- [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)
- [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- [Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)
- [What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)`,
          lecture_notes: `#### Key points
- The lab combines every module: set up, gather material, find current information, draft and improve, build a tool, check, reflect.
- Choose a project you'll really use; the method matters more than the topic.
- Use the quote habit, SIFT and the five-point checklist before calling the work finished.
- End with a short reflection that includes an honest disclosure of how you used AI.

#### Your checklist
- Project or starter brief with a privacy rule.
- One file with a checked quote; two official current sources.
- Three rounds of feedback; a critique.
- A tested Artifact.
- The five-point checklist and a reflection.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl1_07_02',
          section_id: 'sec_cl1_07',
          title: '7.2 Review, next steps and your final test',
          type: 'article',
          summary: 'Revise the whole course on one page, learn how to stay up to date after the course, see what to learn next, and get ready for the 30-question final test.',
          implementation_tip: 'Ask Claude to quiz you, one question at a time, on the key points from each module before you take the final test.',
          content: `### Review, next steps and your final test

Congratulations on reaching the end of the course. This lesson helps you revise, points you to what to learn next, and explains the final test.

#### 1. The whole course on one page

| Module | The lasting idea |
|---|---|
| **1. Meet Claude** | Claude generates answers from training, has a cutoff, and works within a conversation. Choose models and effort to fit the task. Set up safely and decide what to share. |
| **2. Talking to Claude well** | Context, Task, Details, Format, Examples. Steer with specific feedback. Start fresh with a brief when a chat gets tangled. |
| **3. Files and images** | Work from your material. Use the quote habit. Describe data first and spot-check numbers. Check transcriptions. |
| **4. Projects and Artifacts** | Brief once with Project instructions and files. Build and test small tools; don't use them for money, safety or sensitive data. |
| **5. Research and web search** | Search for current facts. Citations show where, not whether. Write research briefs and apply SIFT. |
| **6. Using Claude responsibly** | Match checking to the stakes. Watch for bias and over-reliance. Follow the rules, disclose honestly, respect privacy. |

#### 2. How to revise

- Read the **Notes** tab of each lesson: the key points and words to know.
- **Retake any module quiz** you found hard, and read every explanation.
- Ask Claude to quiz you: *"I'm revising for a test on using AI assistants responsibly. Ask me ten multiple-choice questions, one at a time, and explain each answer."* (Nice: you're using the course's skills to revise the course.)

#### 3. Staying up to date after the course

Claude will keep changing. These habits keep your skills current:

- Glance at the [Claude release notes](https://support.claude.com/en/articles/12138966-release-notes) every month or two.
- When something looks different, check the [Help Center](https://support.claude.com/en/) first.
- Anthropic's free courses at [Anthropic Academy](https://academy.claude.com) cover new features as they arrive.
- Product news appears on [Anthropic's news page](https://www.anthropic.com/news).

#### 4. What to learn next

- **Claude 2: Claude for Work and Power Users** (next in this series): advanced prompting, memory, connectors and Skills, the desktop app and browser features, data analysis, building tools, and working in teams.
- [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering): prompting techniques for any AI tool.
- [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use) (free): the bigger questions.

#### 5. The final test

- **30 questions, 45 minutes**, multiple choice, with a timer that submits automatically.
- You can move between questions and **flag** any to return to.
- **Pass mark: 70% (21 out of 30).** You'll see every answer with an explanation afterwards, and you can retake it.
- It tests the **lasting ideas**: how Claude works, writing requests, files, Projects and Artifacts, search and research, and responsible use. It won't ask where a button is.
- The test opens once every lesson is complete. Use the **Take the final test** button at the end of this lesson, or find it in the Timed CBT Exam Center.

Good luck. You've built skills that will last far longer than any version of any app.`,
          lecture_notes: `#### Key points
- Revise with the Notes tabs, quiz retakes, and Claude as a quiz partner.
- Stay current: release notes, the Help Center, Anthropic Academy and Anthropic's news page.
- Next: Claude 2: Claude for Work and Power Users.
- Final test: 30 questions, 45 minutes, 70% (21 correct), retakes allowed; it opens when every lesson is complete.`,
          duration_seconds: 900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
