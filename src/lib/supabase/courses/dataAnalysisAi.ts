import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Data Analysis with AI. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const DATA_ANALYSIS_AI_COURSE: Course = {
  id: 'crs_data_analysis_ai_23',
  instructor_id: 'usr_instructor_001',
  title: 'Data Analysis with AI',
  slug: 'data-analysis-with-ai',
  description: 'Turn spreadsheets and raw data into clear answers and confident decisions, with AI as your assistant and you in charge of the thinking. Learn to ask good questions of data, clean messy spreadsheets, write formulas and pivot tables with AI help, analyse files with AI chat tools and check their numbers, choose honest charts, build simple dashboards, take your first steps with Python and pandas, avoid common statistics traps, and write short reports that people act on. Works with free tools; no coding experience needed to start. Ends with a capstone analysis of a real public dataset and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Answer real business questions from data, faster with AI, and prove your numbers are right.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Asking Questions of Data',
    'Data Cleaning',
    'Spreadsheet Formulas & Pivot Tables',
    'Checking AI Calculations',
    'Charts & Dashboards',
    'Python & pandas Basics',
    'Data Storytelling & Reports',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 39.99,
  thumbnail_url: '/course-covers/data-analysis-with-ai.svg',
  is_published: true,
  created_at: '2026-12-20T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_data_analysis_ai_23',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_ada_00',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_ada_00_00',
          section_id: 'sec_ada_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set up a free spreadsheet app and AI assistant before Module 1.',
          content: `### Welcome to Data Analysis with AI

Every organisation collects data: sales, stock, attendance, survey answers, website visits, costs. Very few use it well. People who can turn that data into a clear answer ("which branch is losing money, and why?") are valuable in almost every job and every country.

AI tools have made the mechanics much easier. They can write formulas, clean messy columns, run calculations and draw charts in seconds. But they also make confident mistakes with numbers. This course teaches you to use AI for speed **and** to check the results, so your conclusions are right.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

#### 1. What you'll be able to do by the end

- Turn a vague request into clear, answerable questions, and find or organise the data to answer them.
- Clean messy data: duplicates, blanks, inconsistent spellings, dates and numbers stored as text.
- Write spreadsheet formulas and pivot tables with AI help, and test that they're correct.
- Analyse files with AI chat tools, and check their numbers independently.
- Choose honest charts and build a simple one-page dashboard.
- Load, clean, summarise and chart data with Python and pandas in a free online notebook, with AI explaining each step.
- Avoid common statistics traps and write a short report that leads to a decision.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. Basic spreadsheet use helps; no coding needed to start |
| **Length** | About 10 hours: 4 weeks at about 3 hours a week |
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

**A running example.** You'll follow *Diego*, a made-up operations assistant at a family-owned coffee business with three cafés in Bogotá, Colombia. His manager asks questions like "Which café should open later on Sundays?" and "Are our new pastries worth it?". Diego has a till export, a stock spreadsheet and a customer survey, and he's never had any data training. The skills he learns work the same for a school in Nairobi, a clinic in Manila or a shop in Toronto.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Thinking with data** | The analysis process and where AI fits; data types, tidy data and privacy | About 1 hour 15 minutes |
| **2. Spreadsheets with AI** | Formulas with AI help; cleaning messy data | About 1 hour 30 minutes |
| **3. Summarising and asking questions** | Pivot tables and summary statistics; analysing files with AI chat tools | About 1 hour 30 minutes |
| **4. Charts and dashboards** | Choosing honest charts; dashboards and data stories | About 1 hour 15 minutes |
| **5. First steps with Python** | Notebooks and pandas with AI help; cleaning and charting in code | About 1 hour 30 minutes |
| **6. Judgment and reporting** | Statistics traps; reports and decision memos | About 1 hour 15 minutes |
| **7. Capstone and final test** | Analyse a real public dataset, then revise | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours |
| **Week 3** | Modules 5 and 6 | 3 hours |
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

- **A computer** with a modern browser. A tablet works for reading but is hard for spreadsheets.
- **A free spreadsheet app**, such as Google Sheets (free with a Google account) or Microsoft Excel for the web (free with a Microsoft account).
- **A free AI assistant** that can read files, and later a free online Python notebook such as Google Colab.
- **Practice data.** The lessons use simple examples you can type in, and the capstone uses free public data.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

#### 6. Related ReactJav courses

- [Python 1: Beginner](/courses/python-1-beginner): learn Python properly if Module 5 sparks your interest.
- [Python 2: Intermediate](/courses/python-2-intermediate): files, data and more pandas.
- [Machine Learning Essentials](/courses/machine-learning-essentials): the next step from analysis to prediction.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): using insights to run a business.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- Self-paced and online: Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 10 hours in total.
- AI speeds up formulas, cleaning, calculations and charts; you check the numbers and make the judgments.
- Free tools are enough: a spreadsheet app, a free AI assistant and a free Python notebook.
- Module quizzes: 5 questions, 70% to pass, unlimited retakes. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Read this guide and take the starting quiz.
- Set up a free spreadsheet app and AI assistant.
- Work through Modules 1 to 6, doing each Your turn activity.
- Complete the capstone, revise, and pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ada_00_01',
          section_id: 'sec_ada_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_pre_1',
              lesson_id: 'les_ada_00_01',
              question: 'Your manager asks, “How are sales doing?” What should you do first?',
              options: [
                'Collect every spreadsheet the business has ever made',
                'Ask an AI tool to write a full report on sales straight away',
                'Agree a specific question, such as which café’s weekly sales fell most this quarter',
                'Open the data and start making as many charts as possible to see what appears',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_ada_pre_2',
              lesson_id: 'les_ada_00_01',
              question: 'An AI chat tool tells you the total of a column is 48,210. What should you do before reporting it?',
              options: [
                'Round it to 48,000 so small errors don’t matter',
                'Ask the same tool again and use the second answer',
                'Check it with a spreadsheet formula or a second method',
                'Report it, since AI tools never make arithmetic mistakes',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_ada_pre_3',
              lesson_id: 'les_ada_00_01',
              question: 'A column contains “Bogota”, “Bogotá” and “bogota ”. Why is this a problem?',
              options: [
                'Summaries will count them as three different places',
                'Spreadsheets can’t store letters with accents in them',
                'It makes the file too large to open',
                'Charts can only show capitalised city names',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_ada_pre_4',
              lesson_id: 'les_ada_00_01',
              question: 'Which chart best shows how monthly sales changed over two years?',
              options: [
                'A line chart with months along the bottom',
                'A table of every individual sale',
                'A 3D bar chart with a dramatic angle',
                'A pie chart with one slice for each month of both years',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_ada_pre_5',
              lesson_id: 'les_ada_00_01',
              question: 'Ice cream sales and sunburn cases rise together. What can you conclude?',
              options: [
                'Sunburn makes people want to buy more ice cream',
                'Ice cream causes sunburn, so sales should be limited',
                'The data must be wrong, since they are unrelated',
                'They are related, but one doesn’t necessarily cause the other',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_ada_pre_6',
              lesson_id: 'les_ada_00_01',
              question: 'What does a pivot table do?',
              options: [
                'Converts a spreadsheet into a Python program',
                'Checks your spreadsheet for spelling mistakes',
                'Rotates a chart so that it fits on a portrait page',
                'Groups and summarises rows, for example total sales per café per month',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_ada_pre_7',
              lesson_id: 'les_ada_00_01',
              question: 'Before uploading a customer list to an AI tool, what should you think about?',
              options: [
                'Whether the tool can make charts in your favourite colours',
                'Whether personal details are needed, and what the tool does with uploaded data',
                'Whether the file name is short enough for the tool',
                'Whether the list is sorted alphabetically first',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_ada_pre_8',
              lesson_id: 'les_ada_00_01',
              question: 'What is the median of 2, 3, 3, 4 and 50?',
              options: [
                '4',
                '3',
                '12.4',
                '50',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_01',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 1: Thinking with data',
      position: 2,
      lessons: [
        {
          id: 'les_ada_01_01',
          section_id: 'sec_ada_01',
          title: '1.1 The analysis process, and where AI fits',
          type: 'article',
          summary: 'The six steps of analysis, turning vague requests into answerable questions, and the golden rule of verifying AI.',
          implementation_tip: 'Rewrite every request as a specific question tied to a decision before touching the data.',
          content: `### The analysis process, and where AI fits

Data analysis isn't about software. It's a way of thinking: turning a question into evidence and evidence into a decision. Tools change every year; this process doesn't.

#### 1. The six steps

1. **Ask:** agree a clear, specific question and why it matters.
2. **Get:** find the data that can answer it, and understand where it came from.
3. **Clean:** fix errors, gaps and inconsistencies.
4. **Explore and analyse:** summarise, compare, look for patterns and exceptions.
5. **Show:** make charts and tables that make the answer obvious.
6. **Decide and share:** explain what it means, how sure you are, and what to do.

Most beginners jump straight to step 4 or 5. Professionals spend much of their time on steps 1 to 3, because a clean answer to the wrong question, or the right question with dirty data, is worthless.

#### 2. Turning vague requests into answerable questions

| Vague request | Answerable question |
|---|---|
| "How are sales?" | "How did total weekly sales at each café change between the last quarter and this one?" |
| "Are the pastries worth it?" | "Since pastries launched in March, what share of transactions include one, and what's the profit per pastry after waste?" |
| "Do customers like us?" | "What share of survey respondents rated us 4 or 5 out of 5, and what do low scorers mention most?" |

Good analytical questions are **specific** (what, where, when), **measurable** (with data you have or can get), and **tied to a decision** (what would we do differently depending on the answer?).

#### 3. Where AI helps

| Step | How AI can help | What you must still do |
|---|---|---|
| Ask | Suggest sharper questions and what data would answer them | Decide what matters to the business |
| Get | Suggest public data sources; explain unfamiliar columns | Check the source is reliable and up to date |
| Clean | Write cleaning formulas or code; spot inconsistencies | Keep the raw data; check nothing was lost |
| Analyse | Write formulas, pivot tables or code; run calculations | Verify key numbers by a second method |
| Show | Suggest and draw charts | Make sure charts are honest and clear |
| Decide | Draft summaries | Own the conclusion and its limits |

#### 4. The kinds of AI tool you'll use

- **AI inside spreadsheets:** assistants built into spreadsheet apps that write formulas, build tables and suggest charts.
- **AI chat assistants that read files:** you upload a spreadsheet or CSV and ask questions. The better ones **write and run code** to calculate answers, which is much more reliable than "guessing" numbers from text.
- **AI in coding notebooks:** assistants that write and explain Python code for you (Module 5).

> **Changes often (last checked December 2026).** Spreadsheet apps and AI assistants add and rename data features often, and some need a paid plan. For the current details, see [Microsoft’s Copilot in Excel help](https://support.microsoft.com/en-us/copilot-excel).

#### 5. The golden rule: trust, but verify

Language-based AI can produce a wrong number that **looks** exactly as convincing as a right one. Throughout this course you'll check AI results by: recalculating key totals with a simple formula, testing on a small sample you can work out by hand, and asking "does this make sense?" (a café can't sell 40,000 coffees in a day).

#### 6. Diego's first question

Diego's manager asks, "Should one café open later on Sundays?" Diego rewrites it: "For each café, how many sales and how much revenue happen between 7 and 9 am on Sundays, compared with the staff cost of those hours?" Now he knows exactly what data he needs: Sunday till records with times, and the staff rota.

#### Your turn

1. Think of a decision at your work, school or home that data could help with.
2. Write the vague version, then rewrite it as a specific, measurable question tied to a decision.
3. Ask an AI assistant: *"Here's my question: [question]. What data would I need to answer it, and what could go wrong?"* Note one useful suggestion and one it got wrong or missed.

#### Official pages to bookmark

- [Google Sheets training and help](https://support.google.com/docs/topic/9054603)
- [Excel help and learning](https://support.microsoft.com/en-us/excel)
- [Copilot in Excel help](https://support.microsoft.com/en-us/copilot-excel): an example of AI inside a spreadsheet`,
          lecture_notes: `#### Key points
- Six steps: ask, get, clean, explore and analyse, show, decide and share. Steps 1 to 3 matter most.
- Good questions are specific, measurable and tied to a decision.
- AI helps at every step, but you decide what matters, check sources, keep raw data, verify numbers and own conclusions.
- AI tools that write and run code calculate more reliably than tools that answer from text alone.
- Trust, but verify: recalculate key totals, test on small samples, sense-check.

#### Words to know
- **Data analysis:** turning data into evidence that answers a question.
- **Dataset:** a collection of related data, often a table.
- **CSV:** a simple text file format for tables, with values separated by commas.
- **Sense check:** asking whether a result is plausible before trusting it.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ada_01_02',
          section_id: 'sec_ada_01',
          title: '1.2 Data types, tidy data and privacy',
          type: 'article',
          summary: 'Tidy tables, data types and date formats, knowing your data’s story, and protecting personal data.',
          implementation_tip: 'Write three lines of data notes for every dataset you use.',
          content: `### Data types, tidy data and privacy

Before analysing anything, you need to understand what's in the data and whether it's organised in a way tools can work with. You also need to protect the people the data is about.

#### 1. Rows, columns and tidy data

Most analysis tools work best with **tidy data**:

- **Each row is one observation** (one sale, one customer, one survey response).
- **Each column is one variable** (date, café, product, price).
- **Each cell holds one value.**

Common untidy patterns:

| Untidy | Tidy fix |
|---|---|
| A column per month (Jan, Feb, Mar...) | One "Month" column and one "Sales" column |
| "2 lattes, 1 muffin" in one cell | One row per item, or separate columns |
| Merged cells and blank rows for decoration | Plain rows with every cell filled |
| Totals mixed in with data rows | Totals calculated separately, not stored in the data |

AI assistants are good at reshaping untidy data. Ask: *"This table has one column per month. Reshape it so there's one row per café per month."*

#### 2. Data types

Each column should hold one type of data:

- **Numbers** (quantities, prices) that you can add and average.
- **Text** or **categories** (café name, product).
- **Dates and times**, which allow sorting by time and grouping by week or month.
- **True/false** values (member: yes or no).

A very common problem: numbers or dates stored as **text**, often after copying from a website or a system export. They look right but won't add up or sort correctly. Watch for numbers aligned to the left in a spreadsheet, or totals that come out as zero.

**Dates differ by country.** 03/04/2026 is 3 April in much of the world and March 4 in the United States. When you receive data from elsewhere, check which format it uses, and prefer the international format 2026-04-03 when you share data.

#### 3. Know your data's story

Before trusting a dataset, ask:

- **Who collected it, how and when?** A till system records every sale; a survey records only people who chose to answer.
- **What does each column mean exactly?** Is "sales" before or after discounts and tax?
- **What's missing?** Days the till was broken, cafés that opened later, customers who paid cash.

Write these answers down in a short **data notes** section. It will save you from embarrassing mistakes later.

#### 4. Privacy: protect the people in the data

Data about customers, staff, students or patients is **personal data**, and most countries have laws about how it's handled, such as the GDPR in the European Union, LGPD in Brazil, the Data Protection Act in Kenya and the Nigeria Data Protection Act, among many others. The common principles:

- **Use only what you need.** For a sales analysis you rarely need customer names or phone numbers. Remove them.
- **Pseudonymise or anonymise:** replace names with codes, or aggregate data so individuals can't be identified.
- **Check the AI tool's terms before uploading.** Know whether uploads are stored, used for training, or covered by your organisation's agreement. Many workplaces have rules about which AI tools may be used with company data; follow them.
- **Be careful with small groups.** "The one customer aged over 80 in Café 3" can identify someone even without a name.

> **Changes often (last checked December 2026).** Data protection laws are being updated in many countries. For the current details, see [the UN Trade and Development (UNCTAD) map of data protection laws worldwide](https://unctad.org/page/data-protection-and-privacy-legislation-worldwide).

#### 5. Diego tidies up

Diego's stock spreadsheet has one column per week, merged headings and a "TOTAL" row in the middle. He asks an AI assistant to reshape it into tidy rows (week, café, item, quantity), then checks that the grand total before and after reshaping matches exactly. His customer survey includes email addresses; he deletes that column before uploading anything to an AI tool.

#### Your turn

1. Open any spreadsheet you have (or create a small one) and check: one row per observation? one column per variable? one value per cell?
2. Find one column with the wrong data type (numbers as text, mixed date formats) and note how you'd fix it.
3. Write three lines of "data notes" for the dataset: who collected it, what one column means exactly, and what might be missing.
4. List which columns contain personal data and whether your analysis needs them.

#### Official pages to bookmark

- [UNCTAD: data protection legislation worldwide](https://unctad.org/page/data-protection-and-privacy-legislation-worldwide)
- [Google Sheets: split text into columns](https://support.google.com/docs/answer/6325535)
- [Excel: convert numbers stored as text to numbers](https://support.microsoft.com/en-us/office/convert-numbers-stored-as-text-to-numbers-40105f2a-fe79-4477-a171-c5bad0f0a885)`,
          lecture_notes: `#### Key points
- Tidy data: one row per observation, one column per variable, one value per cell. No merged cells or totals in the data.
- Check data types; numbers and dates stored as text are a common cause of wrong results.
- Date formats differ by country; prefer 2026-04-03 when sharing.
- Know the data's story: who collected it, what columns mean, what's missing. Write data notes.
- Protect personal data: use only what you need, pseudonymise or aggregate, check AI tool terms and workplace rules.

#### Words to know
- **Tidy data:** a consistent table layout that tools can analyse easily.
- **Variable:** something measured or recorded, held in a column.
- **Personal data:** information that identifies, or could identify, a person.
- **Pseudonymise:** replace identifying details with codes.
- **Aggregate:** combine individual records into totals or averages.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_01_03',
          section_id: 'sec_ada_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of the analysis process, tidy data and privacy.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_01',
              lesson_id: 'les_ada_01_03',
              question: 'Which is the best analytical question?',
              options: [
                'How are things going at the cafés generally, and what do the numbers say about it all?',
                'Can you look at sales?',
                'How did weekly revenue at each café change between last quarter and this quarter?',
                'What is our data telling us?',
              ],
              position: 1,
            },
            {
              id: 'q_ada_02',
              lesson_id: 'les_ada_01_03',
              question: 'Why are AI tools that write and run code more reliable for calculations?',
              options: [
                'They are checked by a human before each answer',
                'They always use the newest version of every spreadsheet',
                'They compute results with code instead of predicting numbers as text',
                'They are trained only on maths textbooks and never on websites',
              ],
              position: 2,
            },
            {
              id: 'q_ada_03',
              lesson_id: 'les_ada_01_03',
              question: 'A table has separate columns for January, February and March. What is the tidy layout?',
              options: [
                'Merge the three month headings into a single cell',
                'One column for month and one for the value, with a row per month',
                'Put all three months’ numbers into one cell',
                'Keep the columns and add another column for the yearly total',
              ],
              position: 3,
            },
            {
              id: 'q_ada_04',
              lesson_id: 'les_ada_01_03',
              question: 'Totals in a column come out as zero even though the cells show numbers. What is the likely cause?',
              options: [
                'The file was saved in the CSV format',
                'The column is formatted in a different currency',
                'The spreadsheet has too many rows to add up correctly',
                'The numbers are stored as text',
              ],
              position: 4,
            },
            {
              id: 'q_ada_05',
              lesson_id: 'les_ada_01_03',
              question: 'You’re analysing sales by product. The file includes customer phone numbers. What should you do?',
              options: [
                'Remove the phone numbers before analysing or uploading the file',
                'Upload the file to an AI tool and ask it to ignore them',
                'Keep them in case they turn out to be useful later on in the project',
                'Hide the column so it isn’t visible on screen',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_02',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 2: Spreadsheets with AI',
      position: 3,
      lessons: [
        {
          id: 'les_ada_02_01',
          section_id: 'sec_ada_02',
          title: '2.1 Formulas with AI help',
          type: 'article',
          summary: 'Core formulas, asking AI for formulas, testing them, common errors and references.',
          implementation_tip: 'Keep a note of tested formulas that work; reuse them.',
          content: `### Formulas with AI help

Formulas are the engine of every spreadsheet. You don't need to memorise hundreds: about a dozen cover most work, and an AI assistant can write and explain the rest. Your job is to describe what you want clearly and test what you get.

#### 1. The formulas worth knowing by heart

| Formula | What it does | Example |
|---|---|---|
| \`SUM\` | Adds numbers | \`=SUM(D2:D500)\` |
| \`AVERAGE\` / \`MEDIAN\` | Mean / middle value | \`=MEDIAN(D2:D500)\` |
| \`COUNT\` / \`COUNTA\` | Counts numbers / non-empty cells | \`=COUNTA(A2:A500)\` |
| \`MIN\` / \`MAX\` | Smallest / largest | \`=MAX(D2:D500)\` |
| \`IF\` | One result if true, another if false | \`=IF(D2>100,"Large","Small")\` |
| \`SUMIFS\` / \`COUNTIFS\` / \`AVERAGEIFS\` | Sum, count or average rows that meet conditions | \`=SUMIFS(D:D,B:B,"Café 1",C:C,"Latte")\` |
| \`XLOOKUP\` | Finds a value in one table and returns a matching value | \`=XLOOKUP(C2,Prices!A:A,Prices!B:B)\` |
| \`ROUND\` | Rounds to a number of decimal places | \`=ROUND(D2,2)\` |

\`XLOOKUP\` works in current versions of Excel and Google Sheets; older files may use \`VLOOKUP\`, which does a similar job.

#### 2. Asking AI for a formula

Describe your columns and the result you want, in plain words:

\`\`\`text
In Google Sheets, column A is the date, B is the café name, C is the product
and D is the sale amount. Write a formula that totals sales for "Café 2" in
March 2026. Explain each part.
\`\`\`

A good answer might be:

\`\`\`text
=SUMIFS(D:D, B:B, "Café 2", A:A, ">="&DATE(2026,3,1), A:A, "<"&DATE(2026,4,1))
\`\`\`

Ask for the **explanation** every time. It helps you learn, and it helps you spot when the AI misunderstood your columns.

#### 3. Test every formula

AI formulas often *look* right but have subtle errors: the wrong column, a date condition that misses the last day, or text that doesn't match exactly ("Cafe 2" vs "Café 2"). Test them:

1. **Small known case:** filter the data yourself to Café 2 in March, add up a handful of rows by hand or with the status bar, and compare.
2. **Edge cases:** does it include 31 March? What happens with a blank row?
3. **Sense check:** is the answer the right size?

#### 4. Common errors and what they mean

| Error | Usual cause |
|---|---|
| \`#N/A\` | A lookup didn't find a match (often extra spaces or different spelling) |
| \`#VALUE!\` | Wrong type, such as text where a number was expected |
| \`#REF!\` | The formula points to cells that were deleted |
| \`#DIV/0!\` | Dividing by zero or an empty cell |
| \`#NAME?\` | A misspelt function name, or a function your app doesn't support |

Paste the error and formula into an AI assistant and ask why it happens. It's usually very good at this.

#### 5. Absolute and relative references

When you copy a formula down, references change: \`D2\` becomes \`D3\`. Add dollar signs to fix a reference: \`$F$1\` always points to F1. This matters when, for example, every row divides by one total cell.

> **Changes often (last checked December 2026).** AI formula features in Google Sheets and Excel, and which plans include them. For the current details, see [Google Sheets function list](https://support.google.com/docs/table/25273).

> **Free route:** any free AI chat assistant can write and explain formulas: describe your columns and paste the result into your free spreadsheet.

#### 6. Diego's formula

Diego asks for "Sunday sales between 7 and 9 am at each café". The AI's first formula includes 9:00 to 9:59 by mistake. Diego spots it by checking five sales by hand, tells the assistant "it should stop at 8:59", and gets a corrected version. He writes the tested formula into his "formulas that work" note.

#### Your turn

1. Create or open a small sales table (date, place, product, amount), at least 20 rows.
2. Ask an AI assistant for a \`SUMIFS\` that totals one place and one product, with an explanation.
3. Test it with a manual check of a few rows.
4. Deliberately cause a \`#N/A\` error with \`XLOOKUP\` (for example, add a space to a name), then ask AI to explain and fix it.

#### Official pages to bookmark

- [Google Sheets function list](https://support.google.com/docs/table/25273)
- [Google Sheets: XLOOKUP](https://support.google.com/docs/answer/12405947)
- [Excel: XLOOKUP function](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929)
- [Excel: SUMIFS function](https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b)`,
          lecture_notes: `#### Key points
- About a dozen formulas cover most work: SUM, AVERAGE, MEDIAN, COUNT, MIN, MAX, IF, SUMIFS, COUNTIFS, XLOOKUP, ROUND.
- Ask AI for formulas by describing your columns and the result you want, and always ask for an explanation.
- Test every formula on a small known case, edge cases and a sense check.
- Learn what the common errors mean (#N/A, #VALUE!, #REF!, #DIV/0!, #NAME?).
- Use $ to fix references when copying formulas.

#### Words to know
- **Formula:** an instruction that calculates a value in a cell.
- **Range:** a group of cells, such as D2:D500.
- **Lookup:** finding a value in one table and returning a related value.
- **Absolute reference:** a reference with $ signs that doesn't change when copied.
- **Edge case:** an unusual or boundary situation that can break a formula.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_02_02',
          section_id: 'sec_ada_02',
          title: '2.2 Cleaning messy data',
          type: 'article',
          summary: 'Keeping raw data, fixing common problems, cleaning with AI, checking the result and handling missing data.',
          implementation_tip: 'Always compare row counts and totals before and after cleaning.',
          content: `### Cleaning messy data

Real data is messy. Studies and surveys of data professionals regularly report that cleaning and preparing data takes a large share of their time. AI can make cleaning dramatically faster, as long as you protect the original data and check what changed.

#### 1. Rule one: never clean the original

Keep the **raw data** untouched in its own tab or file. Do your cleaning on a copy, and keep notes of each change. If something goes wrong, you can always start again, and you can explain exactly what you did.

#### 2. The usual problems, and fixes

| Problem | Example | Fix |
|---|---|---|
| **Duplicates** | The same sale exported twice | Remove duplicate rows (built-in tool), after checking they're true duplicates |
| **Inconsistent text** | "Café 1", "cafe 1", "Cafe1" | Standardise with find-and-replace, \`TRIM\`, \`PROPER\`, or a lookup table of correct names |
| **Extra spaces** | "Latte " | \`TRIM\` removes leading, trailing and repeated spaces |
| **Blanks** | Missing price | Decide: fill from another source, mark as unknown, or exclude, and record which |
| **Numbers or dates as text** | "1,200" or "03-04-26" | Convert with built-in tools or \`VALUE\` / \`DATEVALUE\`, checking the date format |
| **Combined values** | "Bogotá - Café 2" | Split into columns |
| **Impossible values** | A sale of 9,999,999 or a negative quantity | Investigate before removing; it might be a refund or a test entry |
| **Units mixed** | Some prices in pesos, some in dollars | Convert to one unit and record the rate and date |

#### 3. Cleaning with AI

You can ask an AI assistant to:

- **Find problems:** *"Here are 30 sample rows. List data quality problems you can see in each column."*
- **Write cleaning formulas:** *"Write a formula that standardises these café names to Café 1, Café 2 or Café 3."*
- **Clean a whole file** (in tools that run code): *"Remove exact duplicate rows, trim spaces in all text columns, and convert the Date column from day/month/year. Tell me how many rows changed at each step."*

That last instruction is important: **ask for counts**. If removing duplicates deletes 4,000 of 5,000 rows, something is wrong.

#### 4. Check the cleaning

After cleaning, compare with the raw data:

- **Row counts:** how many rows before and after, and why the difference?
- **Totals:** does total revenue still match (or differ only by the duplicates you removed)?
- **Categories:** list the unique values in each text column. Are there still variants?
- **Spot checks:** pick five random rows and compare them with the raw data.

#### 5. Missing data needs judgment

There's no single right answer for blanks. Ask *why* they're missing. If the till was broken on three days, those days' sales aren't zero, they're unknown; treating them as zero would make those days look terrible. Say what you did in your report: "Three days with missing data were excluded."

> **Changes often (last checked December 2026).** Built-in cleanup tools such as “Remove duplicates” and “Data cleanup” suggestions. For the current details, see [Google Docs Editors Help (search “clean up data”)](https://support.google.com/docs).

#### 6. Diego cleans the till export

Diego's export has 18,432 rows. He keeps the raw tab, then asks an AI tool that runs code to clean a copy and report counts. It removes 212 exact duplicates (a known export bug), standardises 7 spellings of café names to 3, and flags 15 negative amounts. He checks: the negatives are refunds, so he keeps them in a separate column rather than deleting them. Revenue before and after differs by exactly the value of the duplicates.

#### Your turn

1. Make a messy copy of your practice table: add a duplicate row, a misspelt place name, extra spaces, a blank price and a number stored as text.
2. Ask an AI assistant to list the problems it finds. Did it find all five?
3. Clean the copy (with formulas, built-in tools or an AI tool), keeping the raw version.
4. Check row counts, totals and unique values before and after.

#### Official pages to bookmark

- [Google Docs Editors Help: search “remove duplicates” or “clean up data”](https://support.google.com/docs)
- [Excel: remove or find duplicates](https://support.microsoft.com/en-us/office/find-and-remove-duplicates-00e35bea-b46a-4d5d-b28e-66a552dc138d)
- [Excel: TRIM function](https://support.microsoft.com/en-us/office/trim-function-410388fa-c5df-49c6-b16c-9e5630b479f9)`,
          lecture_notes: `#### Key points
- Never clean the original; work on a copy and note every change.
- Common problems: duplicates, inconsistent text, extra spaces, blanks, numbers or dates as text, combined values, impossible values, mixed units.
- AI can find problems, write cleaning formulas and clean whole files; always ask it to report counts of what changed.
- Check cleaning with row counts, totals, unique values and spot checks.
- Missing data needs judgment: unknown is not zero. Record what you did.

#### Words to know
- **Raw data:** the original, unchanged data.
- **Duplicate:** a row that repeats another by mistake.
- **Standardise:** make values consistent, such as one spelling per category.
- **Outlier:** a value far from the others; investigate before removing.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_02_03',
          section_id: 'sec_ada_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of formulas and data cleaning.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_06',
              lesson_id: 'les_ada_02_03',
              question: 'Why should you ask an AI tool to explain the formula it writes?',
              options: [
                'Formulas without explanations stop working after a few days in most spreadsheet apps',
                'It makes the formula calculate faster',
                'Spreadsheets reject formulas that are not explained',
                'The explanation helps you spot misunderstandings and learn',
              ],
              position: 1,
            },
            {
              id: 'q_ada_07',
              lesson_id: 'les_ada_02_03',
              question: 'What is the best way to test a SUMIFS formula an AI wrote?',
              options: [
                'Ask the AI whether the formula is correct and accept its reply',
                'Copy it into more cells and see if errors appear',
                'Trust it if the formula has no error message',
                'Check a small subset by hand and compare the results',
              ],
              position: 2,
            },
            {
              id: 'q_ada_08',
              lesson_id: 'les_ada_02_03',
              question: 'An XLOOKUP returns #N/A for “Latte ” but works for “Latte”. What is the likely cause?',
              options: [
                'XLOOKUP can only search for numbers, never for text values in a column',
                'An extra space means the text doesn’t match exactly',
                'The spreadsheet has reached its maximum size',
                'The word “Latte” is a reserved function name',
              ],
              position: 3,
            },
            {
              id: 'q_ada_09',
              lesson_id: 'les_ada_02_03',
              question: 'An AI tool removes duplicates and the row count drops from 5,000 to 900. What should you do?',
              options: [
                'Accept it, because AI tools find duplicates more reliably than people do',
                'Delete the raw data to avoid confusion',
                'Investigate before accepting it, since that many duplicates is unlikely',
                'Remove more rows until the totals look normal',
              ],
              position: 4,
            },
            {
              id: 'q_ada_10',
              lesson_id: 'les_ada_02_03',
              question: 'The till was broken for three days, so those days have no sales recorded. How should you treat them?',
              options: [
                'As unknown, excluding them and saying so in the report',
                'As zero sales, because nothing was recorded in the system on those days',
                'By deleting the whole month from the analysis without mentioning it',
                'As the highest sales day, to balance things out',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_03',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 3: Summarising and asking questions',
      position: 4,
      lessons: [
        {
          id: 'les_ada_03_01',
          section_id: 'sec_ada_03',
          title: '3.1 Pivot tables and summary statistics',
          type: 'article',
          summary: 'Building pivot tables, mean versus median, percentage change, and fair comparisons.',
          implementation_tip: 'Check one pivot table cell against the raw data every time.',
          content: `### Pivot tables and summary statistics

Once data is clean, you want to summarise it: totals per café, averages per month, counts per product. **Pivot tables** do this in seconds, and **summary statistics** tell you what's typical and what's unusual.

#### 1. What a pivot table does

A pivot table groups rows and calculates a summary for each group. You choose:

- **Rows:** what to group by (café).
- **Columns** (optional): a second grouping (month).
- **Values:** what to calculate (sum of sales, count of transactions, average price).
- **Filters:** what to include (only 2026, only coffee drinks).

In a few clicks, 18,000 rows become a 3 × 12 table of monthly sales per café. You can change the grouping instantly to explore different questions.

#### 2. Building one, with or without AI

The manual way: select your data, choose **Insert → Pivot table**, then drag fields into rows, columns and values. AI assistants built into spreadsheets can build a pivot table from a request like *"Show total sales by café and month"*, and chat assistants can tell you step by step how to do it in your app.

Either way, **check one cell**: filter the raw data to one café and one month, add it up, and compare.

#### 3. Summary statistics

| Statistic | What it tells you | Watch out for |
|---|---|---|
| **Count** | How many | Blanks and duplicates |
| **Sum** | Total | Refunds and mixed units |
| **Mean (average)** | Total divided by count | Pulled strongly by outliers |
| **Median** | The middle value when sorted | Better than the mean for skewed data like incomes or house prices |
| **Minimum / maximum** | The range | Errors often show up here first |
| **Percentages and shares** | Part of the whole | Always state "of what" |
| **Percentage change** | (new − old) ÷ old × 100 | Small bases exaggerate changes |

**Mean vs median, an example.** Five customers spend 2, 3, 3, 4 and 50 dollars. The mean is 12.40; the median is 3. Saying "the average customer spends 12.40" would badly mislead. When data is skewed, report the median, or both.

**Percentage change on small numbers.** Pastry sales rising from 2 to 6 is "+200%", which sounds huge but is four pastries. Show the counts too.

#### 4. Comparing groups fairly

Raw totals can mislead when groups differ in size. Café 1 might have the highest total sales simply because it's open longer or is bigger. Compare using **rates**: sales per opening hour, per customer, per square metre. Ask: "Is this a fair comparison?"

#### 5. Diego's summary

Diego builds a pivot table: rows = café, columns = hour of day, values = sum of sales, filter = Sundays. Café 3 takes very little between 7 and 9 am. He checks one cell by filtering the raw data, and it matches. He adds a second pivot showing the **count** of transactions, which confirms it's genuinely quiet, not just a few small orders.

#### Your turn

1. Build a pivot table from your practice data: total amount by place.
2. Add a second grouping (product or month) and a filter.
3. Check one cell against the raw data.
4. Calculate the mean and median of the amount column. Are they very different? Why?

#### Official pages to bookmark

- [Google Sheets: create and use pivot tables](https://support.google.com/docs/answer/1272900)
- [Excel: create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)`,
          lecture_notes: `#### Key points
- Pivot tables group rows and summarise them: choose rows, columns, values and filters.
- Always check one pivot cell against the raw data.
- Mean is pulled by outliers; median shows the typical value in skewed data.
- Percentage change on small numbers exaggerates; show counts too.
- Compare groups fairly using rates, not just totals.

#### Words to know
- **Pivot table:** a tool that groups and summarises data.
- **Mean:** the total divided by the count.
- **Median:** the middle value when sorted.
- **Skewed data:** data with a long tail of very high or very low values.
- **Rate:** a value per unit, such as sales per hour.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_03_02',
          section_id: 'sec_ada_03',
          title: '3.2 Analysing files with AI chat tools, and checking them',
          type: 'article',
          summary: 'How AI file analysis works, preparing files, asking good questions, and verifying results.',
          implementation_tip: 'Ask “show me the code” for every important number.',
          content: `### Analysing files with AI chat tools, and checking them

Many AI assistants let you upload a spreadsheet or CSV and ask questions in plain language: "Which product grew fastest?" "Show me sales by weekday." This can save hours, if you use it carefully.

#### 1. How these tools work

There are two very different ways an assistant can answer a data question:

- **It writes and runs code** (usually Python) on your file, then reports the result. This is reliable for calculations, and you can usually inspect the code.
- **It reads the data as text and answers from that.** This can produce plausible but wrong numbers, especially for large files.

Prefer tools and modes that run code. Many show the code or say "analysing" while they work. If you're not sure, ask: *"Did you calculate this with code? Show me the code."*

> **Changes often (last checked December 2026).** Which assistants can run code on uploaded files, file size limits, and which plans include it. For the current details, see [OpenAI’s guide to data analysis with ChatGPT](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt).

#### 2. Preparing the file

- **Remove personal data** you don't need (lesson 1.2), and follow your organisation's rules on which tools may see its data.
- **Use clear column names:** "sale_amount_cop" beats "Column F".
- **Explain the data:** tell the assistant what each column means, the units, and anything unusual (refunds are negative; Café 3 opened in June).

#### 3. Asking good questions

Start broad, then narrow:

\`\`\`text
This file has one row per sale at three cafés in 2026: date, time, cafe,
product, amount (Colombian pesos; refunds are negative). Café 3 opened on
1 June. First, describe the columns and any data quality problems.
Then: which day of the week has the lowest average daily revenue at each
café, from June onwards? Show a table and the code you used.
\`\`\`

Good habits:

- **One question at a time**, so you can check each answer.
- **Ask for the method:** "how did you calculate that?"
- **Ask for counts alongside averages**, so you know how much data each result rests on.
- **Ask for the table behind every chart.**

#### 4. Checking AI analysis

Never paste an AI number into a report without a check. Methods, from quick to thorough:

1. **Sense check:** right size? right direction? matches what you know?
2. **Recalculate one or two key numbers yourself** with a spreadsheet formula or pivot table.
3. **Read the code** (Module 5 helps): did it filter the right dates? treat refunds correctly?
4. **Ask a second way:** rephrase the question, or ask it to verify using a different method.
5. **Check with a person** who knows the business: does this match their experience?

#### 5. Common AI analysis mistakes

- Silently dropping rows with blanks or errors.
- Misreading dates (day/month vs month/day).
- Including totals rows as data.
- Averaging averages (the average of three cafés' averages isn't the overall average if they have different numbers of sales).
- Stating causes ("sales fell because of the rain") the data can't support.

#### 6. Diego's check

The AI says Café 3's Sunday morning revenue is 22% of its daily total. Diego's pivot table says 9%. He reads the code: the AI used 7 am to 12 pm, not 7 to 9 am. He corrects the instruction, gets 9%, and adds a note to his prompt template: "always state the exact time range used".

#### Your turn

1. Upload your cleaned practice file to an AI assistant that can analyse files (remove any personal data first).
2. Ask it to describe the data and list quality problems.
3. Ask one specific question and request the code or method.
4. Verify the key number with your own pivot table or formula. Did they match? If not, find out why.

#### Official pages to bookmark

- [OpenAI: data analysis with ChatGPT](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt): an example of an assistant that runs code
- [Claude: create and edit files](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude): another example
- [Google Sheets: pivot tables](https://support.google.com/docs/answer/1272900): for your own checks`,
          lecture_notes: `#### Key points
- Assistants either run code on your file (reliable) or read it as text (can be wrong). Prefer code; ask to see it.
- Prepare files: remove personal data, use clear column names, explain units and quirks.
- Ask one question at a time, request the method, counts alongside averages, and the table behind charts.
- Check: sense check, recalculate key numbers, read the code, ask a second way, ask someone who knows.
- Common mistakes: dropped rows, misread dates, totals as data, averaging averages, unsupported causes.

#### Words to know
- **Code execution:** an AI tool running real code to compute results.
- **Averaging averages:** a mistake when groups have different sizes.
- **Verification:** confirming a result by an independent method.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_03_03',
          section_id: 'sec_ada_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of summaries and verifying AI analysis.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_11',
              lesson_id: 'les_ada_03_03',
              question: 'In a pivot table, what does the “Values” area decide?',
              options: [
                'The file format the table is saved in',
                'The colour of each cell in the table',
                'What is calculated for each group, such as the sum of sales',
                'Which rows of raw data are deleted permanently from the spreadsheet',
              ],
              position: 1,
            },
            {
              id: 'q_ada_12',
              lesson_id: 'les_ada_03_03',
              question: 'Customer spending is 2, 3, 3, 4 and 50. Which number best describes a typical customer?',
              options: [
                'The total, 62',
                'The median, 3',
                'The maximum, 50',
                'The mean, 12.4',
              ],
              position: 2,
            },
            {
              id: 'q_ada_13',
              lesson_id: 'les_ada_03_03',
              question: 'Café 1 has the highest total sales but is open twice as many hours. What is a fairer comparison?',
              options: [
                'Total sales, since bigger totals matter most',
                'The café with the most staff on each shift',
                'The café with the highest single sale',
                'Sales per opening hour for each café',
              ],
              position: 3,
            },
            {
              id: 'q_ada_14',
              lesson_id: 'les_ada_03_03',
              question: 'An AI tool gives you a percentage from an uploaded file. What is the best check?',
              options: [
                'Recalculate it yourself with a pivot table or formula',
                'Round it to the nearest ten to allow for error',
                'Ask the tool to repeat the answer more confidently',
                'Accept it if the tool shows a chart',
              ],
              position: 4,
            },
            {
              id: 'q_ada_15',
              lesson_id: 'les_ada_03_03',
              question: 'Three cafés have average sales of 10, 20 and 30, with very different numbers of sales. Is the overall average 20?',
              options: [
                'Not necessarily; averaging averages ignores the different group sizes',
                'Yes, as long as all three cafés use the same till',
                'No, the overall average is always the highest of the three',
                'Yes, the average of averages is always the overall average for any data',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_04',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 4: Charts and dashboards',
      position: 5,
      lessons: [
        {
          id: 'les_ada_04_01',
          section_id: 'sec_ada_04',
          title: '4.1 Choosing honest charts',
          type: 'article',
          summary: 'Matching charts to messages, honesty rules, making the message obvious, and charts with AI.',
          implementation_tip: 'Write the one-sentence message before choosing a chart.',
          content: `### Choosing honest charts

A good chart makes the answer obvious in seconds. A bad one confuses, or worse, misleads. AI tools can draw any chart instantly; choosing the right one, and making it honest, is your job.

#### 1. Start with the message

Before choosing a chart, write the one sentence it should prove: *"Café 3 is much quieter than the others before 9 am on Sundays."* Then pick the chart that shows that comparison most clearly.

#### 2. The four charts that cover most needs

| You want to show | Use | Example |
|---|---|---|
| **Comparison between categories** | **Bar chart** (horizontal bars if labels are long) | Sales by café |
| **Change over time** | **Line chart** | Monthly sales over two years |
| **Relationship between two numbers** | **Scatter plot** | Temperature vs iced drink sales |
| **Distribution of values** | **Histogram** | How much customers spend per visit |

A **table** is better when people need exact values, or when there are only a few numbers.

**Use with care:** pie charts work only for a few parts of one whole (two to four slices) and people compare slices poorly; a bar chart is usually clearer. Avoid 3D charts, which distort sizes.

#### 3. Honesty rules

- **Bar charts start at zero.** Bars represent size by length; a cut-off axis makes small differences look huge.
- **Don't use two different y-axes on one chart.** You can make any two lines look related by stretching the scales. Use two charts side by side, or index both to a common starting value.
- **Same scales when comparing charts** side by side.
- **Show the whole relevant period,** not just the part that supports your story.
- **Label clearly:** title, axis labels, units, time period and source.
- **Show uncertainty and small numbers** where they matter ("based on 23 responses").

#### 4. Make the message obvious

- **Write an insight title:** "Café 3 makes only 9% of Sunday revenue before 9 am", not "Sunday revenue by hour".
- **Highlight what matters:** one accent colour for the key bar or line, grey for the rest.
- **Remove clutter:** heavy gridlines, borders, shadows, unnecessary legends (label lines directly instead).
- **Sort bars** from largest to smallest unless there's a natural order (like days of the week).
- **Check colours for colour-blind readers:** don't rely on red vs green alone; add labels.

#### 5. Charts with AI

Ask for the chart **and** the reasoning:

\`\`\`text
Using this table of monthly sales per café, suggest the best chart to show
that Café 3 has grown fastest since it opened. Explain why. Then create it
with an insight title, axis labels with units, and Café 3 highlighted.
\`\`\`

Then review the result against the honesty rules. AI tools sometimes choose a cut-off axis, a dual axis or a pie chart with twelve slices.

> **Changes often (last checked December 2026).** Chart types and AI chart features in each spreadsheet app. For the current details, see [Google Sheets: types of charts and graphs](https://support.google.com/docs/answer/190718).

#### 6. Diego's chart

The AI first draws a pie chart of revenue by hour with 14 slices. Diego asks for a bar chart instead, with hours in order, Café 3's 7–9 am bars highlighted, and the title "Café 3 earns 9% of Sunday revenue before 9 am". His manager understands it in five seconds.

#### Your turn

1. Write the one-sentence message you want to show from your practice data.
2. Choose the chart type using the table above, and explain why.
3. Create it (with or without AI) and apply the honesty and clarity rules: zero baseline for bars, insight title, labels with units, one highlight colour.
4. Find a chart in the news or online that breaks one honesty rule, and explain how to fix it.

#### Official pages to bookmark

- [Google Sheets: types of charts and graphs](https://support.google.com/docs/answer/190718)
- [Excel: create a chart from start to finish](https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2)
- [From Data to Viz](https://www.data-to-viz.com): a guide to choosing chart types`,
          lecture_notes: `#### Key points
- Start with the one-sentence message, then pick the chart.
- Bar for comparing categories, line for change over time, scatter for relationships, histogram for distributions, table for exact values.
- Honesty: bars start at zero, no dual y-axes, same scales when comparing, whole relevant period, clear labels and sources.
- Clarity: insight titles, one highlight colour, less clutter, sorted bars, colour-blind-friendly labels.
- Review AI charts against these rules.

#### Words to know
- **Baseline:** the starting value of an axis (zero for bar charts).
- **Dual axis:** two different y-scales on one chart; easy to mislead with.
- **Insight title:** a chart title that states the finding.
- **Histogram:** a chart showing how often values fall into ranges.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_04_02',
          section_id: 'sec_ada_04',
          title: '4.2 Dashboards and telling the story',
          type: 'article',
          summary: 'Choosing KPIs, a one-page dashboard layout, building it, and telling the story answer-first.',
          implementation_tip: 'Every KPI needs a definition and a comparison.',
          content: `### Dashboards and telling the story

Managers rarely want a spreadsheet. They want to know quickly how things are going and what needs attention. A simple dashboard, and a clear story around your analysis, deliver that.

#### 1. KPIs: choose a few numbers that matter

A **key performance indicator (KPI)** is a number that tracks progress towards a goal. Good KPIs are:

- **Linked to a goal:** "average daily revenue per café" for a growth goal.
- **Few:** three to six on a dashboard. If everything is highlighted, nothing is.
- **Clearly defined:** "revenue after discounts, before tax, excluding refunds".
- **Compared with something:** last month, the same month last year, or a target. A number alone means little.

#### 2. A one-page dashboard layout

1. **Top row:** the KPIs as big numbers, each with a comparison (▲ 6% vs last month).
2. **Middle:** one or two charts showing trends behind the KPIs.
3. **Bottom:** a breakdown (by café, product or region) and any exceptions needing attention.
4. **Footer:** data source, date range, last updated, and definitions.

Keep it on one screen. Use the same colours and scales throughout.

#### 3. Building it

- **Spreadsheets:** a "Dashboard" tab with formulas that point to your cleaned data and pivot tables, plus charts. When new data arrives, it updates.
- **Free dashboard tools:** several free tools connect to spreadsheets and make interactive dashboards with filters.
- **AI help:** ask an assistant to suggest KPIs for a goal, write the formulas, or design a layout. Check every definition.

> **Changes often (last checked December 2026).** Free dashboard tools and their features. For the current details, see [Looker Studio](https://lookerstudio.google.com).

#### 4. Telling the story

Numbers don't speak for themselves. Structure what you share like this:

1. **The answer first:** "Café 3 should open at 9 am on Sundays."
2. **The key evidence:** one or two charts and numbers.
3. **The context:** what else might explain it; how sure you are.
4. **The recommendation and next step:** "Try it for six Sundays and compare revenue."

This is sometimes called the **pyramid principle**: lead with the conclusion, then support it.

#### 5. Know your audience

| Audience | They want |
|---|---|
| A busy manager | The answer, the recommendation, one chart |
| A finance colleague | The numbers, definitions and method |
| Front-line staff | What changes for them and why |

Prepare a short version and keep the detail available.

#### 6. Diego's dashboard

Diego builds a "Weekly dashboard" tab: four KPIs (total revenue, transactions, average spend, pastry attach rate) each compared with the previous week, one line chart of daily revenue by café, and a table of the five best and worst products. A footer explains each KPI. His manager now checks it every Monday instead of asking him for numbers.

#### Your turn

1. Choose a goal for your practice scenario and pick three KPIs for it, with exact definitions.
2. Build a one-page dashboard tab with the KPIs (with comparisons), one chart and one breakdown.
3. Write a four-sentence story: answer, evidence, context, recommendation.

#### Official pages to bookmark

- [Looker Studio](https://lookerstudio.google.com): an example of a free dashboard tool
- [Microsoft Power BI](https://www.microsoft.com/en-us/power-platform/products/power-bi): another example, with a free desktop app`,
          lecture_notes: `#### Key points
- KPIs: linked to a goal, few, clearly defined, and always compared with something.
- One-page layout: KPIs on top, trend charts in the middle, breakdowns and exceptions below, definitions and source in the footer.
- Dashboards can be built in a spreadsheet tab or a free dashboard tool; AI can suggest KPIs and formulas.
- Tell the story answer-first: answer, evidence, context, recommendation.
- Tailor detail to the audience.

#### Words to know
- **KPI:** a key number that tracks progress towards a goal.
- **Dashboard:** a one-screen summary of key numbers and charts.
- **Pyramid principle:** lead with the conclusion, then the supporting evidence.
- **Attach rate:** the share of transactions that include a particular item.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_04_03',
          section_id: 'sec_ada_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of charts and dashboards.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_16',
              lesson_id: 'les_ada_04_03',
              question: 'Which chart best shows how sales changed month by month over two years?',
              options: [
                'A pie chart with one slice per month',
                'A 3D column chart',
                'A line chart',
                'A scatter plot of sale amounts',
              ],
              position: 1,
            },
            {
              id: 'q_ada_17',
              lesson_id: 'les_ada_04_03',
              question: 'Why should bar charts start at zero?',
              options: [
                'Bars show size by length, so a cut-off axis exaggerates differences',
                'Starting at zero adds more colour to the chart',
                'Zero makes the chart print faster',
                'Spreadsheet apps cannot draw bars that start at any other number',
              ],
              position: 2,
            },
            {
              id: 'q_ada_18',
              lesson_id: 'les_ada_04_03',
              question: 'Which chart title is most useful for a manager?',
              options: [
                'Chart 4: revenue analysis by hour of day for all cafés on Sundays',
                'Sunday data',
                'Revenue chart',
                'Café 3 earns 9% of Sunday revenue before 9 am',
              ],
              position: 3,
            },
            {
              id: 'q_ada_19',
              lesson_id: 'les_ada_04_03',
              question: 'What makes a KPI useful on a dashboard?',
              options: [
                'It’s tied to a goal, clearly defined and compared with something',
                'It includes every number the business tracks',
                'It’s as large and colourful as possible and shown on every page of the report',
                'It changes definition each month to stay interesting',
              ],
              position: 4,
            },
            {
              id: 'q_ada_20',
              lesson_id: 'les_ada_04_03',
              question: 'How should you open a short report for a busy manager?',
              options: [
                'With a list of all the charts you made',
                'With the answer and recommendation, then the key evidence',
                'With a full description of the data cleaning steps and every formula you used',
                'With the history of the business',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_05',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 5: First steps with Python',
      position: 6,
      lessons: [
        {
          id: 'les_ada_05_01',
          section_id: 'sec_ada_05',
          title: '5.1 First steps with Python: notebooks and pandas, with AI help',
          type: 'article',
          summary: 'Why Python, notebooks, your first pandas code, summaries with groupby, and working with AI on code.',
          implementation_tip: 'Run df.dtypes on every new file; it catches text-as-number problems early.',
          content: `### First steps with Python: notebooks and pandas, with AI help

Spreadsheets are perfect for many jobs. But when data gets large, when you repeat the same cleaning every week, or when you want analysis others can rerun exactly, **Python** is the professional's tool. With AI explaining every line, you can start using it today.

#### 1. Why Python for data?

- **Size:** handles millions of rows that would freeze a spreadsheet.
- **Repeatable:** the same code cleans next month's file in seconds, identically.
- **Transparent:** every step is written down, so others can check it.
- **Powerful:** statistics, charts, machine learning and automation in one place.

#### 2. Notebooks: code, results and notes together

A **notebook** mixes code cells, their results (tables and charts) and text notes in one document. **Google Colab** runs notebooks in your browser for free, with nothing to install. Many have built-in AI assistants that write and explain code.

> **Changes often (last checked December 2026).** Colab’s free usage limits and AI features. For the current details, see [Google Colab](https://colab.research.google.com).

#### 3. Your first pandas code

**pandas** is the standard Python library for tables. A table in pandas is called a **DataFrame**.

\`\`\`python
import pandas as pd

# Load a CSV file (upload it to Colab first, using the folder icon)
df = pd.read_csv("sales.csv")

df.head()        # the first five rows
df.shape         # (number of rows, number of columns)
df.dtypes        # the data type of each column
df.describe()    # count, mean, min, max and more for number columns
\`\`\`

Run each line and look at the output. \`df.dtypes\` is especially useful: if a number column shows \`object\`, it's being read as text (lesson 1.2).

#### 4. Summaries in one line

\`\`\`python
# Total sales per café
df.groupby("cafe")["amount"].sum()

# Count, mean and median per café
df.groupby("cafe")["amount"].agg(["count", "mean", "median"])

# Filter: only Café 3
cafe3 = df[df["cafe"] == "Café 3"]
\`\`\`

\`groupby\` is the code version of a pivot table.

#### 5. Working with AI on code

Ask for code **and** an explanation, and give the column names:

\`\`\`text
I have a pandas DataFrame df with columns date, time, cafe, product, amount.
Write code to show total amount per café per weekday, with weekdays in order
Monday to Sunday. Explain each line for a beginner.
\`\`\`

Rules that keep you safe:

- **Run it and read it.** If you can't explain what a line does, ask.
- **Check results** against a pivot table you trust, at least the first time.
- **Errors are normal.** Paste the full error message into the assistant and ask what it means. You'll learn fast.
- **Don't paste secrets or personal data** into prompts.

> **Free route:** Google Colab and its built-in assistant, or any free AI chat assistant to explain code, are enough for this module.

#### 6. Diego's first notebook

Diego uploads the cleaned till CSV to Colab. \`df.describe()\` shows a maximum amount of 9,999,000 pesos, an obvious test entry he'd missed. He removes it, then uses \`groupby\` to repeat his Sunday analysis. Next month he'll run the same notebook on the new file in under a minute.

#### Your turn

1. Open Google Colab and create a new notebook.
2. Upload your practice CSV and run \`read_csv\`, \`head\`, \`shape\`, \`dtypes\` and \`describe\`.
3. Ask an AI assistant for a \`groupby\` summary of your data, with an explanation, and run it.
4. Compare one result with your spreadsheet pivot table.

#### Official pages to bookmark

- [Google Colab](https://colab.research.google.com)
- [pandas: getting started](https://pandas.pydata.org/docs/getting_started/index.html)
- [Python 1: Beginner (ReactJav)](/courses/python-1-beginner): learn Python step by step`,
          lecture_notes: `#### Key points
- Python suits large, repeated and transparent analysis; spreadsheets remain great for many jobs.
- Notebooks (such as free Google Colab) combine code, results and notes.
- pandas DataFrames: read_csv, head, shape, dtypes, describe; groupby is the code version of a pivot table.
- With AI: give column names, ask for explanations, run and read the code, check results, paste full error messages, keep secrets out.

#### Words to know
- **Python:** a popular programming language for data work.
- **Notebook:** a document mixing code, results and text.
- **pandas:** the standard Python library for tables.
- **DataFrame:** a table in pandas.
- **groupby:** grouping rows and summarising each group.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_05_02',
          section_id: 'sec_ada_05',
          title: '5.2 Cleaning and charting with pandas',
          type: 'article',
          summary: 'Cleaning in code with checks, adding columns, charts, repeatable notebooks and reading AI code critically.',
          implementation_tip: 'Print row counts after every cleaning step.',
          content: `### Cleaning and charting with pandas

Now you'll do in code what you did by hand in Module 2 and Module 4, and see why repeatable code is so valuable.

#### 1. Cleaning in code

\`\`\`python
import pandas as pd

raw = pd.read_csv("sales.csv")
df = raw.copy()                        # never change the raw data
print("rows before:", len(df))

df = df.drop_duplicates()              # remove exact duplicate rows
df["cafe"] = df["cafe"].str.strip()    # remove extra spaces
df["cafe"] = df["cafe"].replace({"cafe 1": "Café 1", "Cafe1": "Café 1"})
df["date"] = pd.to_datetime(df["date"], dayfirst=True)   # dates written day/month/year
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")  # text becomes NaN if it can't convert

print("rows after:", len(df))
print(df["cafe"].unique())             # check the categories
print(df["amount"].isna().sum(), "amounts could not be converted")
\`\`\`

Notice the **checks built into the code**: row counts, unique categories and a count of values that failed to convert. Professionals always print checks like these.

\`errors="coerce"\` turns anything that isn't a valid number into \`NaN\` (pandas' marker for missing). Then you decide what to do with them, rather than the code silently guessing.

#### 2. Adding useful columns

\`\`\`python
df["weekday"] = df["date"].dt.day_name()
df["month"] = df["date"].dt.to_period("M")
df["hour"] = pd.to_datetime(df["time"], format="%H:%M").dt.hour
\`\`\`

#### 3. Charts with pandas

\`\`\`python
monthly = df.groupby(["month", "cafe"])["amount"].sum().unstack()
ax = monthly.plot(title="Monthly revenue by café (pesos)")
ax.set_xlabel("Month")
ax.set_ylabel("Revenue (pesos)")
\`\`\`

\`unstack()\` turns the cafés into separate columns, so each becomes its own line. pandas uses the **matplotlib** library to draw; AI assistants can help you adjust colours, labels and highlights, and the honesty rules from lesson 4.1 still apply.

#### 4. Making it repeatable

- Put the steps **in order** in one notebook, from loading to the final chart.
- Use **text cells** to explain each step and any decisions ("refunds kept as negatives").
- Next month: replace the file and **Run all**. Check that the printed checks look reasonable.
- Save a copy of each month's notebook with its results, so you can show how a number was produced.

#### 5. Reading AI-written code critically

When an assistant writes cleaning code, check these common slips:

- Dates parsed with the wrong day/month order (use \`dayfirst=True\` for day/month/year data).
- Rows dropped with \`dropna()\` across all columns, removing far more than intended.
- Filters that use the wrong spelling of a category.
- Results overwritten without keeping the raw copy.

Ask: *"Which rows could this code remove or change? Add print statements to show counts."*

#### 6. Diego automates the Monday report

Diego's notebook now loads the week's export, cleans it with printed checks, builds the four KPIs and a chart, and saves them to a file for the dashboard. It takes 30 seconds to run. When the till system changes its date format, the "could not be converted" count jumps, and he catches it immediately.

#### Your turn

1. In your Colab notebook, write (or ask AI for) cleaning code with at least three printed checks.
2. Add a weekday or month column and make one chart with a title and axis labels.
3. Add text cells explaining each step.
4. Change one value in your CSV, re-upload it, and **Run all**. Did the checks catch it?

#### Official pages to bookmark

- [pandas: user guide](https://pandas.pydata.org/docs/user_guide/index.html)
- [pandas: working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- [pandas: chart visualization](https://pandas.pydata.org/docs/user_guide/visualization.html)
- [Python 2: Intermediate (ReactJav)](/courses/python-2-intermediate): more pandas and data work`,
          lecture_notes: `#### Key points
- Clean in code on a copy of the raw data, with printed checks: row counts, unique values, failed conversions.
- Useful tools: drop_duplicates, str.strip, replace, to_datetime (dayfirst for day/month/year), to_numeric with errors="coerce".
- Add columns like weekday, month and hour; chart with groupby, unstack and plot, with titles and labels.
- Make notebooks repeatable: ordered steps, explanations, Run all, saved copies.
- Read AI code critically: date order, over-broad dropna, wrong category spellings, overwritten raw data.

#### Words to know
- **NaN:** pandas' marker for a missing value.
- **Coerce:** force conversion, marking failures as missing.
- **Run all:** rerun every cell in a notebook from the top.
- **matplotlib:** the Python library pandas uses to draw charts.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_05_03',
          section_id: 'sec_ada_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Python notebooks and pandas.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_21',
              lesson_id: 'les_ada_05_03',
              question: 'What is a key advantage of analysing data in Python rather than by hand in a spreadsheet?',
              options: [
                'The same code can rerun the analysis on new data identically',
                'Python charts are always more accurate than spreadsheet charts',
                'Python files are always smaller than spreadsheets',
                'Python never needs checking, because code cannot contain any mistakes at all',
              ],
              position: 1,
            },
            {
              id: 'q_ada_22',
              lesson_id: 'les_ada_05_03',
              question: 'What does df.groupby("cafe")["amount"].sum() do?',
              options: [
                'Counts how many columns the table has',
                'Sorts the cafés alphabetically and removes duplicates',
                'Totals the amount for each café',
                'Removes every café with a missing amount',
              ],
              position: 2,
            },
            {
              id: 'q_ada_23',
              lesson_id: 'les_ada_05_03',
              question: 'df.dtypes shows the amount column as “object”. What does that suggest?',
              options: [
                'The column is already perfectly clean',
                'The amounts are being read as text, not numbers',
                'The file is too large for pandas',
                'The column contains images rather than numbers or text values',
              ],
              position: 3,
            },
            {
              id: 'q_ada_24',
              lesson_id: 'les_ada_05_03',
              question: 'Why does good cleaning code print row counts and unique values?',
              options: [
                'Printing is required before pandas will save a file',
                'It hides errors from other people reading the notebook',
                'Printing makes the code run faster and use less memory on the computer',
                'So you can see what changed and catch unexpected problems',
              ],
              position: 4,
            },
            {
              id: 'q_ada_25',
              lesson_id: 'les_ada_05_03',
              question: 'An AI suggests df = df.dropna() on your whole table. What should you check first?',
              options: [
                'How many rows it would remove, since a blank in any column drops the row',
                'Whether the notebook is shared publicly',
                'Whether the code is written in capital letters',
                'Nothing, because removing every missing value always improves the analysis',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_06',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 6: Judgment and reporting',
      position: 7,
      lessons: [
        {
          id: 'les_ada_06_01',
          section_id: 'sec_ada_06',
          title: '6.1 Statistics traps that fool smart people',
          type: 'article',
          summary: 'Correlation and causation, small samples, hidden distributions, Simpson’s paradox, seasonality and bias.',
          implementation_tip: 'Before claiming a cause, list two other explanations.',
          content: `### Statistics traps that fool smart people

Most bad conclusions don't come from bad maths. They come from a handful of thinking traps. Knowing them makes you the person in the room who asks the right question, and stops AI tools from leading you astray, because they fall into these traps too.

#### 1. Correlation is not causation

Two things moving together doesn't mean one causes the other. Iced drink sales and sunburn both rise in hot weather; neither causes the other. A hidden third factor (**confounder**) often drives both.

Before claiming a cause, ask: could something else explain both? Could the cause run the other way? Is it chance? The strongest evidence for a cause comes from a **fair test**: change one thing for a random group and compare with a group where you didn't (an **A/B test** or experiment).

#### 2. Small samples

"Sales rose 50% at Café 3 this week" may be 12 extra coffees, or a single big order. With small numbers, results jump around by chance. Always show the counts, and be careful with conclusions from a few days, a few customers or a few survey answers.

#### 3. Averages hide the story

An average of 3.5 out of 5 might mean everyone gave 3 or 4, or half gave 1 and half gave 5, which are very different situations. Look at the **distribution** (a histogram) and report the median or percentages alongside the mean.

#### 4. Simpson's paradox

A pattern can reverse when you combine groups. Example: a new pastry's sales rate might be higher than the old one's at **every** café, but lower overall, because the new pastry is mostly sold at the café with the lowest rate overall. Always look at important groups separately as well as combined.

#### 5. Seasonality and comparisons

December sales will beat November's in many businesses every year. Compare like with like: the same week last year, or the same weekday. Watch for holidays, school terms, weather and one-off events.

#### 6. Survivorship and selection bias

- **Survivorship bias:** studying only the cafés that survived, the customers who stayed, or the products still on sale, and missing what happened to the rest.
- **Selection bias:** surveys answered only by very happy or very angry customers don't represent everyone.

Ask: who or what is **missing** from this data?

#### 7. Making the AI help, not hurt

AI assistants confidently suggest causes ("sales dropped because of the rain"). Ask them instead to challenge you:

\`\`\`text
Here is my finding: [finding]. List alternative explanations, possible
confounders, problems with sample size or selection, and what additional
data or test would make the conclusion stronger.
\`\`\`

#### 8. Diego avoids a trap

The new almond croissant shows a higher sales rate at every café but lower overall. Diego remembers Simpson's paradox: the croissant launched first at Café 3, which has fewer customers overall. Looking café by café, it's doing well. He also notes the launch coincided with school holidays, and recommends a four-week comparison before deciding.

#### Your turn

1. Find a news headline that claims one thing causes another. Write two alternative explanations.
2. Take one finding from your practice data and use the prompt above to list challenges to it.
3. Check whether one of your averages hides a very different distribution (make a histogram).

#### Official pages to bookmark

- [Spurious correlations](https://www.tylervigen.com/spurious-correlations): funny examples of things that move together by chance
- [Khan Academy: statistics and probability](https://www.khanacademy.org/math/statistics-probability): free lessons
- [Our World in Data](https://ourworldindata.org): well-documented data with careful explanations`,
          lecture_notes: `#### Key points
- Correlation isn't causation; look for confounders, reverse causes and chance. Fair tests give the strongest evidence.
- Small samples jump around; show counts.
- Averages hide distributions; use histograms, medians and percentages too.
- Simpson's paradox: patterns can reverse when groups are combined; check groups separately.
- Compare like with like (seasonality); ask who or what is missing (survivorship and selection bias).
- Ask AI to challenge your conclusions, not just to confirm them.

#### Words to know
- **Correlation:** two things tending to move together.
- **Confounder:** a hidden factor that affects both things being compared.
- **A/B test:** comparing two randomly assigned groups that differ in one way.
- **Simpson's paradox:** a trend that reverses when groups are combined.
- **Selection bias:** data that isn't representative because of how it was collected.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_06_02',
          section_id: 'sec_ada_06',
          title: '6.2 Reports and decision memos that people act on',
          type: 'article',
          summary: 'A one-page memo structure, stating confidence, drafting with AI carefully, privacy and presenting.',
          implementation_tip: 'Check every number in an AI-drafted report against your analysis.',
          content: `### Reports and decision memos that people act on

Your analysis only matters if someone understands it and acts. A short, clear report, honest about what you know and don't, is the final and most important step.

#### 1. A one-page decision memo

| Section | What to write |
|---|---|
| **Question** | The decision and the question you answered |
| **Answer** | Your conclusion and recommendation, in one or two sentences |
| **Evidence** | Two or three key numbers and one chart |
| **Confidence and limits** | How sure you are; data gaps; what could change the answer |
| **Next step** | A specific action, owner and date; or a test to run |
| **Method (short)** | Data source, period, cleaning decisions, definitions |

Keep it to a page. Put extra tables in an appendix.

#### 2. Say how sure you are

Honest uncertainty builds trust. Use plain words:

- "Strong evidence": large sample, consistent over time, confirmed by a second method.
- "Suggests": a clear pattern, but a short period or possible other explanations.
- "Too early to tell": small numbers or very recent data.

Never present a guess as a fact, and don't hide data problems. If the till was broken for three days, say so.

#### 3. Using AI to draft, carefully

AI is good at turning notes into clear prose:

\`\`\`text
Turn these notes into a one-page decision memo for a café owner with no
data background: [notes and key numbers]. Use the headings Question, Answer,
Evidence, Confidence and limits, Next step, Method. Don't add any numbers
or claims that aren't in my notes.
\`\`\`

Then **check every number** in the draft against your analysis. AI drafts sometimes round, swap or invent figures, or make the conclusion sound stronger than your evidence.

#### 4. Privacy and ethics in reporting

- Report **aggregates**, not individuals, unless there's a good reason and permission.
- Avoid small groups that identify people ("the one employee who...").
- Be careful with analyses that affect people's jobs, pay or treatment: check for unfair bias against groups, and involve a manager or HR.
- Store files securely and share only with people who need them.

#### 5. Presenting live

If you present, show one chart per point, lead with the answer, and pause for questions. Have the method and extra tables ready, but don't start with them.

#### 6. Diego's memo

**Question:** Should Café 3 open at 9 am instead of 7 am on Sundays? **Answer:** Yes, as a six-week trial. **Evidence:** 7–9 am earns 9% of Sunday revenue (about 180,000 pesos), while staff cost for those hours is about 210,000 pesos; transactions are consistently low across 24 Sundays. **Limits:** some regulars may move to other cafés; holiday Sundays excluded. **Next step:** trial from 5 April, track Sunday revenue and regular-customer feedback; review on 17 May. The owner approves it the same day.

#### Your turn

1. Write a one-page decision memo for a question from your practice data, using the six headings.
2. Use AI to improve the wording, with the "don't add numbers" instruction.
3. Check every number in the final version against your analysis.
4. Add one honest limitation.

#### Official pages to bookmark

- [UK Government Analysis Function: data visualisation guidance](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/): clear public-sector guidance on charts
- [Our World in Data](https://ourworldindata.org): examples of clear, sourced writing about data`,
          lecture_notes: `#### Key points
- A one-page decision memo: question, answer, evidence, confidence and limits, next step, short method.
- State confidence in plain words and never hide data problems.
- Use AI to draft with a "no new numbers" instruction, then check every figure.
- Report aggregates, avoid identifying small groups, check for unfair bias, share securely.
- Presenting: answer first, one chart per point, details ready but not first.

#### Words to know
- **Decision memo:** a short document recommending an action based on evidence.
- **Appendix:** extra detail placed after the main document.
- **Limitation:** a weakness or gap that could affect the conclusion.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_06_03',
          section_id: 'sec_ada_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of statistics traps and reporting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ada_26',
              lesson_id: 'les_ada_06_03',
              question: 'Stores with more staff have higher sales. What is the safest conclusion?',
              options: [
                'Staff numbers have no connection with sales',
                'Sales cause staff to work harder',
                'They are related, but busier stores may simply hire more staff',
                'Hiring more staff will always increase sales by the same proportion at every store',
              ],
              position: 1,
            },
            {
              id: 'q_ada_27',
              lesson_id: 'les_ada_06_03',
              question: 'A product’s rate is higher at every café but lower overall. What could explain this?',
              options: [
                'Simpson’s paradox, caused by different group sizes',
                'The product sells better in winter months',
                'A calculation error, since this is impossible',
                'The cafés record sales in different currencies',
              ],
              position: 2,
            },
            {
              id: 'q_ada_28',
              lesson_id: 'les_ada_06_03',
              question: 'A survey was answered by 15 of 2,000 customers, mostly regulars. What is the main concern?',
              options: [
                'Fifteen answers is always enough for any decision a business needs to make',
                'The sample is small and may not represent all customers',
                'Regular customers always give false answers',
                'Surveys can never be used for decisions',
              ],
              position: 3,
            },
            {
              id: 'q_ada_29',
              lesson_id: 'les_ada_06_03',
              question: 'What belongs in the “Confidence and limits” section of a memo?',
              options: [
                'How sure you are, data gaps and what could change the answer',
                'A list of every formula you used, in the order you typed them into the sheet',
                'The names of customers in the data',
                'Only the numbers that support the recommendation',
              ],
              position: 4,
            },
            {
              id: 'q_ada_30',
              lesson_id: 'les_ada_06_03',
              question: 'You use AI to draft a memo from your notes. What must you do before sending it?',
              options: [
                'Add more statistics so it looks thorough',
                'Send it, since AI copies numbers accurately',
                'Remove the method section to keep it short',
                'Check every number against your analysis',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ada_07',
      course_id: 'crs_data_analysis_ai_23',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_ada_07_01',
          section_id: 'sec_ada_07',
          title: '7.1 Capstone: analyse a real public dataset',
          type: 'article',
          summary: 'A complete analysis of real public data, from question to decision memo, with logs and reflection.',
          implementation_tip: 'Choose a topic you genuinely care about; it makes the work better.',
          content: `### Capstone: analyse a real public dataset

Now you'll complete a full analysis from question to recommendation, using real public data. This is the kind of work you can show to an employer or client.

#### 1. Choose your data

Pick a dataset from a reliable public source, on a topic you care about:

- **Our World in Data:** health, energy, education, environment, with clear sources.
- **The World Bank's open data:** country indicators over time.
- **UN data** and national statistics offices (almost every country has one).
- **City or government open-data portals**, such as data.gov in the United States or data.gov.uk in the UK.
- **Kaggle datasets:** many practice datasets (check the source and licence of each).

Or use anonymised data from your own work, **with permission** and with all personal data removed.

#### 2. What to produce

1. **A clear question** tied to a decision or a real interest, plus your data source, its licence, and data notes (lessons 1.1 and 1.2).
2. **A cleaning log:** what you changed, with before-and-after row counts (lesson 2.2 or 5.2).
3. **The analysis:** at least one pivot table or \`groupby\` summary, using rates or fair comparisons where needed (Module 3).
4. **Verification:** at least two key numbers checked by a second method; note any AI errors you caught (lesson 3.2).
5. **Two honest charts** with insight titles and labels (lesson 4.1).
6. **A trap check:** at least two alternative explanations or limitations you considered (lesson 6.1).
7. **A one-page decision memo or summary** (lesson 6.2).
8. **A short reflection** (150–250 words): how you used AI, what you checked, what it got wrong, and what you'd do with more data.

You may work in a spreadsheet, in a Python notebook, or both.

> **Free route:** all suggested data sources are free, and a free spreadsheet app, a free AI assistant and Google Colab are enough.

#### 3. Self-check rubric

| Area | Strong work |
|---|---|
| **Question** | Specific, measurable, tied to a decision or interest |
| **Data** | Reliable source, licence noted, limits understood |
| **Cleaning** | Raw data kept; every change logged with counts |
| **Analysis** | Right summaries; fair comparisons; medians where data is skewed |
| **Verification** | Key numbers confirmed by a second method |
| **Charts** | Right type, honest scales, insight titles, labels and sources |
| **Judgment** | Alternative explanations and limits stated honestly |
| **Communication** | Answer first; one page; clear next step |

#### 4. Share it (optional)

Share your memo and charts (never personal data) in the lesson's **Q&A** tab, and give kind, specific feedback to another learner: one strength and one suggestion.

#### Your turn

Complete the capstone using the steps above. Mark this lesson complete when your memo, charts, logs and reflection are finished.`,
          lecture_notes: `#### Key points
- Use reliable public data (or permitted, anonymised work data) on a topic you care about.
- Produce: question and data notes, cleaning log, analysis, verification, two honest charts, trap check, one-page memo, reflection.
- Work in a spreadsheet, a notebook or both.

#### Your checklist
- Question, source, licence and data notes.
- Cleaning log with counts.
- Summaries and fair comparisons.
- Two numbers verified a second way.
- Two charts, trap check, memo and reflection.`,
          duration_seconds: 5400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ada_07_02',
          section_id: 'sec_ada_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Use this lesson to revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: Thinking with data.** Ask, get, clean, analyse, show, decide. Questions must be specific, measurable and tied to a decision. AI helps at every step; you verify. Tidy data: one row per observation, one column per variable. Watch data types and date formats. Protect personal data: use only what you need and check tool terms.

**Module 2: Spreadsheets with AI.** Know the core formulas; ask AI for formulas with explanations and test them on known cases. Learn what errors mean. Never clean the original; fix duplicates, text, spaces, types and blanks; ask AI for counts; check row counts and totals. Missing is not zero.

**Module 3: Summarising.** Pivot tables group and summarise; check one cell. Mean vs median; percentage change on small numbers; fair comparisons with rates. AI file analysis is most reliable when it runs code; always verify key numbers; watch for dropped rows, date errors and averaging averages.

**Module 4: Charts and dashboards.** Message first. Bar, line, scatter, histogram, table. Bars from zero, no dual axes, labels and sources, insight titles, one highlight. KPIs: few, defined, goal-linked and compared. Tell the story answer-first.

**Module 5: Python.** Notebooks and pandas: read_csv, head, dtypes, describe, groupby. Clean in code with printed checks. Make it repeatable. Read AI code critically.

**Module 6: Judgment and reporting.** Correlation vs causation, small samples, hidden distributions, Simpson's paradox, seasonality, survivorship and selection bias. One-page memos with honest confidence and limits; check every AI-drafted number; protect privacy.

#### 2. Ten questions to test yourself

1. What are the six steps of analysis?
2. What makes data "tidy"?
3. Why might a column of numbers fail to add up?
4. How do you test an AI-written formula?
5. When is the median better than the mean?
6. Why should AI data analysis tools run code?
7. Which chart shows change over time?
8. Why must bar charts start at zero?
9. What is a confounder?
10. What goes in a decision memo?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think about principles: clear questions, clean data, verification, honest charts and honest limits.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Practise on real data** every month: your own work, or a public dataset that interests you.
- **Next steps at ReactJav:** [Python 1: Beginner](/courses/python-1-beginner) and [Python 2: Intermediate](/courses/python-2-intermediate) to go deeper with code, [Machine Learning Essentials](/courses/machine-learning-essentials) for prediction, and [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners) to turn insight into strategy.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module's lasting ideas: process and privacy, formulas and cleaning, summaries and verification, charts and dashboards, Python, judgment and reporting.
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
