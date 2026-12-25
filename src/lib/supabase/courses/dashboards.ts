import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Dashboards with Power BI and Data Studio. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const DASHBOARDS_COURSE: Course = {
  id: 'crs_dashboards_61',
  instructor_id: 'usr_instructor_001',
  title: 'Dashboards with Power BI and Data Studio',
  slug: 'dashboards-power-bi-data-studio',
  description: 'Build clear, interactive dashboards that busy people actually use, with two free tools: Microsoft Power BI Desktop and Google Data Studio (formerly Looker Studio). Plan a dashboard around real questions, load and tidy data, connect tables in a simple data model, write your first calculations (DAX measures and calculated fields), choose honest charts, add filters, targets and month-on-month comparisons, design for phones and for readers with low vision, and share safely. Uses a year of sales data from a Lagos and Abuja retailer and ends with a full "Monday morning" dashboard project and a 30-question final test. No coding needed.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Plan, build and share interactive dashboards in Power BI and Data Studio.',
  duration_weeks: 4,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Dashboard Planning & KPIs',
    'Power BI Desktop',
    'Google Data Studio (Looker Studio)',
    'Power Query Basics',
    'Data Models & Relationships',
    'DAX Measures',
    'Calculated Fields',
    'Charts, Filters & Slicers',
    'Targets & Time Comparisons',
    'Dashboard Design & Sharing',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/dashboards-power-bi-data-studio.svg',
  is_published: true,
  created_at: '2026-12-30T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_dashboards_61',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_dsh_00',
      course_id: 'crs_dashboards_61',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_dsh_00_00',
          section_id: 'sec_dsh_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Sunrise running example, the two tools, quizzes and the final test.',
          implementation_tip: 'Download the four practice files and sign in to Data Studio before Module 1.',
          content: `### Welcome to Dashboards with Power BI and Data Studio

A good dashboard answers the same important questions every week, at a glance: *How are we doing? Where should I look? What needs action?* Managers open it on Monday morning instead of waiting for someone to build a spreadsheet. Building those dashboards is one of the most requested skills in data analyst, business analyst and operations jobs.

In this course you'll build real dashboards with the two most popular free tools: **Microsoft Power BI Desktop** and **Google Data Studio**. Google renamed **Looker Studio** back to **Data Studio** in April 2026, so older guides and job adverts may still say Looker Studio; it's the same product. You don't need any coding.

![The dashboard workflow in six steps: agree the questions, choose the KPIs, get and tidy the data, model and calculate, build the visuals, then share and improve.](/lesson-images/dashboards/dashboard-workflow.svg)

#### 1. What you'll be able to do by the end

- Turn a manager's questions into a short list of clear **KPIs** (key performance indicators) and a page sketch.
- Load CSV files and Google Sheets into Power BI and Data Studio, and tidy them with **Power Query**.
- Connect tables in a simple **data model** with relationships and a date table.
- Write your first **DAX measures** in Power BI and **calculated fields** in Data Studio.
- Choose honest charts, and build KPI cards, line charts, bar charts and tables.
- Add **filters and slicers**, compare results with **targets** and with **last month**, and highlight problems with colour.
- Design for phones and for readers with low vision or colour blindness.
- Share a dashboard safely, keep it up to date, and use AI assistants without leaking data.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No coding. Comfort with spreadsheets helps |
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

**A running example.** You may have met **Sunrise Mobile Accessories** in ReactJav's Excel and Python courses. Sunrise sells phone cases, chargers, earbuds and smartwatches from branches in **Ikeja**, **Lekki** and **Yaba** in Lagos, and from a new branch in **Wuse**, Abuja, which opened in July 2026. Last year their analyst **Chidi** cleaned a full year of sales. Now the owner, **Mrs Bello**, wants something she can open every Monday without asking Chidi: a dashboard. You'll build it alongside Chidi.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Dashboard basics** | What dashboards are for; planning one around questions and KPIs | About 1 hour 30 minutes |
| **2. Getting the data in** | Data Studio data sources; Power BI and Power Query | About 2 hours |
| **3. Models and calculations** | Tables and relationships; measures and calculated fields | About 2 hours |
| **4. Building visuals** | Choosing charts; building the first page in both tools | About 2 hours |
| **5. Interactivity and comparisons** | Filters, slicers and drilling down; targets and time comparisons | About 2 hours |
| **6. Design, sharing and AI** | Designing for busy readers; sharing, refresh, security and AI | About 2 hours |
| **7. Capstone and final test** | Sunrise's Monday dashboard, then revision | About 3 hours |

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

- **A computer with a web browser.** Data Studio runs in any browser, including on a Mac or a Chromebook.
- **A Google account** for Data Studio (a free Gmail account works).
- **For Power BI: a Windows 10 or Windows 11 computer.** Power BI Desktop is free but runs only on Windows. On a Mac, follow every Data Studio step and read the Power BI steps; the ideas are the same.
- **The practice files**, free to download:
  - [sunrise-sales-2026.csv](/course-files/dashboards-power-bi-data-studio/sunrise-sales-2026.csv): every 2026 order, already cleaned (2,023 rows)
  - [sunrise-products.csv](/course-files/dashboards-power-bi-data-studio/sunrise-products.csv): the six products with categories and prices
  - [sunrise-branches.csv](/course-files/dashboards-power-bi-data-studio/sunrise-branches.csv): the four branches and their cities
  - [sunrise-targets-2026.csv](/course-files/dashboards-power-bi-data-studio/sunrise-targets-2026.csv): each branch's monthly sales target

The data is made up for practice, but it behaves like a real shop's: a busy December, a new branch halfway through the year and a new product in September.

> **Free route:** Power BI Desktop and Data Studio are both free. You only pay if you later want to share Power BI reports inside an organisation (a Power BI Pro licence) or want Data Studio Pro team features. Everything in this course works without paying.

#### 6. Related ReactJav courses

- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets): pivot tables and charts, the spreadsheet side of the same skills.
- [Data Analysis with AI](/courses/data-analysis-with-ai): the full analysis process, from questions to reports.
- [SQL for Beginners](/courses/sql-for-beginners): get data out of databases, which many dashboards use.
- [Python for Data Analysis](/courses/python-for-data-analysis): where Chidi cleaned this sales data.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- A dashboard answers a few important, repeated questions at a glance, so people can act.
- You'll use two free tools: Power BI Desktop (Windows only) and Google Data Studio, the new name for Looker Studio.
- The running example is Sunrise Mobile Accessories: four branches, a year of sales and monthly targets.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Dashboard:** a one-screen view of the most important numbers, usually interactive.
- **KPI (key performance indicator):** a number that shows whether you're meeting a goal.
- **Power BI Desktop:** Microsoft's free Windows app for building reports and dashboards.
- **Data Studio:** Google's free browser tool for reports and dashboards, called Looker Studio from 2022 to April 2026.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dsh_00_01',
          section_id: 'sec_dsh_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_pre_1',
              lesson_id: 'les_dsh_00_01',
              question: 'What is the main job of a dashboard?',
              options: [
                'To make reports look colourful for visitors',
                'To replace the need for any spreadsheets or databases in the business',
                'To answer a few important questions at a glance, so people can act',
                'To store every row of a company’s data safely in one place for years',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_pre_2',
              lesson_id: 'les_dsh_00_01',
              question: 'What is a KPI?',
              options: [
                'A type of chart with a needle and a dial that shows speed',
                'A file format for saving reports',
                'A password that every reader types to open a dashboard',
                'A number that shows progress towards an important goal',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_pre_3',
              lesson_id: 'les_dsh_00_01',
              question: 'Which chart is usually best for showing how sales changed month by month?',
              options: [
                'A line chart',
                'A table of every order',
                'A 3D column chart',
                'A pie chart',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_pre_4',
              lesson_id: 'les_dsh_00_01',
              question: 'A dashboard has a sales table and a separate products table. What links them?',
              options: [
                'A relationship on a shared column, such as product',
                'A picture of both tables placed side by side on the page',
                'Typing the product names again by hand inside every chart',
                'Deleting one of the two tables',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_pre_5',
              lesson_id: 'les_dsh_00_01',
              question: 'What does a filter or slicer on a dashboard let the reader do?',
              options: [
                'Edit the original data file directly from inside the dashboard',
                'Narrow the numbers to, say, one branch or one month',
                'Delete rows they don’t like',
                'Change the dashboard’s colours permanently for every other reader',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_pre_6',
              lesson_id: 'les_dsh_00_01',
              question: 'Revenue this month is ₦5.6m and the target was ₦4.9m. What is the best way to show this?',
              options: [
                'Hide both until the year ends',
                'Show revenue with the target and the percentage achieved',
                'Show the target alone, since revenue changes from day to day',
                'Show revenue alone in very large letters at the top of the page',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_dsh_pre_7',
              lesson_id: 'les_dsh_00_01',
              question: 'Why should a bar chart’s value axis usually start at zero?',
              options: [
                'So that the labels fit on one line',
                'Because zero is the most common value in business data',
                'So the bar lengths fairly show the differences',
                'So the chart can use more colours for all of its bars',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_dsh_pre_8',
              lesson_id: 'les_dsh_00_01',
              question: 'Before making a dashboard of customer data public with a link, what should you check first?',
              options: [
                'That the dashboard uses the company colours and the latest logo',
                'That the link is short and easy for customers to type into a browser',
                'That every chart is a different type',
                'That it shows no personal or confidential information',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_01',
      course_id: 'crs_dashboards_61',
      title: 'Module 1: Dashboard basics',
      position: 2,
      lessons: [
        {
          id: 'les_dsh_01_01',
          section_id: 'sec_dsh_01',
          title: '1.1 What dashboards are for',
          type: 'article',
          summary: 'Audiences, questions and action; dashboards versus reports and spreadsheets; Power BI or Data Studio.',
          implementation_tip: 'A dashboard should change what someone does, not just what they know.',
          content: `### What dashboards are for

Mrs Bello runs four shops. Every Monday she used to phone Chidi: *How did we do last week? Which branch is behind? Are the smartwatches selling?* Chidi would open a spreadsheet, build a pivot table and send a screenshot. By Wednesday the numbers were old. In this lesson you'll learn what a dashboard is, what it is not, and how Power BI and Data Studio compare.

#### 1. A dashboard answers questions at a glance

A **dashboard** is a single screen that shows the few numbers that matter most, kept up to date, so the reader can see how things are going and decide what to do. Good dashboards have three things in common:

- **A clear audience.** Mrs Bello needs a different view from a branch manager or a stock controller.
- **A few important questions.** Not "everything we know", but "the five things I check every week".
- **A link to action.** Each number should make someone do something: call a branch, order more stock, celebrate.

![The parts of a typical dashboard: a title and filters across the top, a row of KPI cards with comparisons, a trend chart, a comparison chart and a detail table.](/lesson-images/dashboards/dashboard-anatomy.svg)

Read the picture from the top: **filters** (which month, which branches), then **KPI cards** (the headline numbers, each with a comparison), then a **trend** (is it getting better?) and a **comparison** (who is ahead?). That order matches how people think: *how are we doing → is it improving → where should I look?*

#### 2. Dashboards, reports and spreadsheets

| | Spreadsheet | Report | Dashboard |
|---|---|---|---|
| **Best for** | Working with the data, one-off sums | Explaining what happened, with words | Watching the same KPIs again and again |
| **Length** | Any size | Several pages | One screen, sometimes a few pages |
| **Updated** | By hand | Monthly or quarterly | Automatically, as often as the data changes |
| **Reader** | The analyst | Managers who read carefully | Busy people who glance |

They work together. Chidi still uses a spreadsheet to check numbers, and writes a short report each quarter; the dashboard covers the weekly glance. Power BI calls its files **reports**, even when they look like dashboards, and Data Studio does the same. In this course "dashboard" means the one-screen, at-a-glance view, whatever the tool calls the file.

#### 3. Power BI or Data Studio?

Both are free to start with and both can build everything in this course. They suit different situations:

![Power BI Desktop versus Data Studio: Power BI is a Windows app with strong data modelling and the DAX language, used widely in companies on Microsoft 365; Data Studio runs in any browser, connects easily to Google Sheets and other Google products, and is easy to share.](/lesson-images/dashboards/tool-compare.svg)

- **Choose Power BI** when your organisation uses Microsoft 365, when the data has several related tables, or when a job advert asks for it. It is one of the most requested dashboard tools in analyst job adverts.
- **Choose Data Studio** when your data lives in Google Sheets or other Google products, when you're on a Mac or Chromebook, or when you need to share for free with people outside your organisation.

You'll learn both, side by side. The ideas (questions, KPIs, models, measures, filters, design) carry over to other tools such as Tableau or Excel too.

#### 4. What a dashboard can't do

- **It can't fix bad data.** If branch names are spelt three ways, the dashboard shows three branches. Chidi cleaned this data first; in your own work, check before you build.
- **It doesn't explain why.** A dashboard shows *that* Lekki missed its November target, not *why*. That needs a conversation or a report.
- **It can mislead.** A cut-off axis, an unfair comparison or a missing filter can tell the wrong story. Module 4 covers honest charts.

#### A real example

Chidi lists what Mrs Bello asks most often, from a month of her messages: total sales last month and how they compare with the month before; whether each branch hit its target; which products are selling; and how the new Wuse branch is doing. Four questions, one audience, all repeated weekly: a perfect job for a dashboard.

#### Your turn

1. Think of a manager you know (or yourself at work). Write down three questions they ask every week.
2. For each question, note who would act on the answer and what they would do.
3. Open [Data Studio](https://datastudio.google.com/) and sign in with your Google account, ready for Module 2. If you have Windows, download Power BI Desktop from the link below.

#### Official pages

- [Data Studio: Welcome (including the name change)](https://docs.cloud.google.com/data-studio/welcome)
- [Data Studio: Quick start guide](https://docs.cloud.google.com/data-studio/quick-start-guide)
- [Power BI: Download Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop)
- [Power BI: Get started with Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started)
- [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi)`,
          lecture_notes: `#### Key points
- A dashboard serves one audience, answers a few repeated questions and leads to action.
- Read top to bottom: filters, KPI cards with comparisons, a trend, a comparison, then details.
- Spreadsheets are for working, reports for explaining, dashboards for repeated glances.
- Power BI suits Microsoft 365 companies and multi-table models; Data Studio suits Google Sheets, Macs and free sharing.
- A dashboard can't fix bad data or explain causes, and a careless one can mislead.

#### Words to know
- **KPI card (scorecard):** a box showing one headline number, often with a comparison.
- **Trend:** how a number changes over time.
- **Audience:** the people a dashboard is built for.
- **Report:** what both tools call a dashboard file; also a longer written explanation.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dsh_01_02',
          section_id: 'sec_dsh_01',
          title: '1.2 Planning a dashboard: questions, KPIs and a sketch',
          type: 'article',
          summary: 'Questions to KPIs, KPI definitions, vanity metrics, sketching the page and checking the data.',
          implementation_tip: 'Sketch on paper first: changing a drawing takes seconds.',
          content: `### Planning a dashboard: questions, KPIs and a sketch

The fastest way to build a bad dashboard is to open Power BI and start dragging charts. Chidi spends an hour planning first, on paper. In this lesson you'll turn questions into KPIs, define each KPI precisely, sketch the page and check you have the data.

#### 1. Start with the questions

Chidi sits with Mrs Bello for fifteen minutes and asks: *What do you want to know on Monday morning? What would you do if the number were bad?* They agree four questions:

1. How much did we sell last month, and is that better or worse than the month before?
2. Did each branch hit its target?
3. Which products are driving sales?
4. Is the new Wuse branch growing?

Notice what's *not* on the list: daily footfall, staff rotas, the colour of the logo. Every extra chart makes the important ones harder to see.

#### 2. Turn questions into KPIs

![From question to KPI to chart: How much did we sell becomes Revenue in a KPI card with change versus last month; did branches hit target becomes Target achieved percent in a bar chart with a target line; which products sell becomes Revenue by product in a sorted bar chart; is Wuse growing becomes Wuse revenue by month in a line chart.](/lesson-images/dashboards/question-to-kpi.svg)

A good KPI is:

- **Tied to a goal.** Revenue matters because Sunrise wants to grow; target achieved matters because targets drive bonuses.
- **Precisely defined.** "Sales" could mean orders, units or naira. Pick one and write it down.
- **Comparable.** A number alone means little. ₦5.6m is good or bad only next to last month, a target or last year.
- **Something people can influence.** Branch managers can't change the exchange rate, but they can change opening hours and stock.

**Beware vanity metrics:** numbers that always go up and make people feel good but don't lead to decisions, such as "total orders since we opened".

#### 3. Write a KPI definition table

Before building, Chidi writes each KPI down. This saves arguments later, when someone asks "why doesn't your number match mine?"

| KPI | Definition | Data | Compared with |
|---|---|---|---|
| **Revenue** | Sum of quantity × unit price, in naira | sales file, revenue column | Last month; target |
| **Orders** | Number of orders (rows) | sales file, order_id | Last month |
| **Average order** | Revenue ÷ orders | Both of the above | Last month |
| **Target achieved** | Revenue ÷ monthly target, as a percentage | sales and targets files | 100% |

For the whole of 2026 these come to **₦35,256,500** revenue from **2,023** orders, an average order of **₦17,428**, and **105.5%** of the year's ₦33,430,000 target. Keep these numbers: you'll use them to check your dashboard is right.

#### 4. Sketch the page

Draw boxes on paper or a slide. Put the most important number top left, because readers in left-to-right languages start there. Group related things. Leave space.

![A paper sketch of the Sunrise dashboard: a title and month and branch filters at the top; four KPI cards in a row; revenue by month on the left and target achieved by branch on the right; revenue by product and a branch table at the bottom.](/lesson-images/dashboards/page-sketch.svg)

Show the sketch to Mrs Bello before building. Changing a drawing takes seconds; changing a finished dashboard takes hours.

#### 5. Check the data exists

For each KPI, find the column it comes from. Chidi's four files cover everything:

- **sales:** date, order_id, branch, product, qty, unit_price, payment, revenue (one row per order).
- **products:** product, category, price, launched.
- **branches:** branch, city, state.
- **targets:** branch, month, month_start, target (one row per branch per month).

If a KPI needs data you don't have (for example, footfall), either find a source or leave it off. Don't fill the gap with guesses.

#### A real example

Mrs Bello sees the sketch and asks for one change: "Put Wuse on its own line chart, so I can see it growing." Chidi points out that the branch filter will do that: choose Wuse, and every chart shows only Wuse. Mrs Bello agrees, and the page stays simple.

#### Your turn

1. Choose a dashboard idea of your own: a small business, a school, a church group, a personal budget.
2. Write three to five questions, and turn each into a KPI with a definition and a comparison.
3. Sketch the page on paper with boxes and labels.
4. List the columns you'd need. Mark any you don't have.

#### Official pages

- [Data Studio: A typical workflow](https://docs.cloud.google.com/data-studio/a-typical-workflow)
- [Power BI: Get started with Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started)
- [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi)`,
          lecture_notes: `#### Key points
- Start with the audience’s questions and what they would do with each answer.
- Turn each question into a precisely defined, comparable KPI linked to a goal.
- Write a KPI definition table, and note known totals to check your dashboard later.
- Sketch the page first: most important number top left, related items together.
- Check every KPI has a data source; never fill gaps with guesses.

#### Words to know
- **Vanity metric:** a number that looks good but doesn’t lead to decisions.
- **KPI definition:** the exact rule for calculating a KPI, written down.
- **Wireframe (sketch):** a rough drawing of where things go on the page.
- **Comparison:** what a number is judged against: last month, a target or last year.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dsh_01_03',
          section_id: 'sec_dsh_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of dashboard basics and planning.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_01',
              lesson_id: 'les_dsh_01_03',
              question: 'What are the three things good dashboards have in common?',
              options: [
                'A logo, a long introduction and a printed copy',
                'Every column of the data shown together in one very big table',
                'A clear audience, a few important questions and a link to action',
                'Many colours, many pages and as many charts as the tool allows',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_02',
              lesson_id: 'les_dsh_01_03',
              question: 'In what order do readers usually look at a well-designed dashboard?',
              options: [
                'The chart with the brightest colour first, then anything else that is near it',
                'Bottom right first, then top left',
                'Filters and KPI cards, then a trend, then comparisons and details',
                'Details first, then KPI cards, then the filters at the very top of the page',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_03',
              lesson_id: 'les_dsh_01_03',
              question: 'When is Data Studio usually a better choice than Power BI Desktop?',
              options: [
                'When the report must be built offline',
                'When the data is in Google Sheets or the team uses Macs',
                'When the company runs everything on Microsoft 365 and Windows laptops',
                'When the data has many related tables and needs complex DAX measures',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_04',
              lesson_id: 'les_dsh_01_03',
              question: 'Which is a vanity metric?',
              options: [
                'Total orders since the business opened',
                'Each branch’s percentage of its monthly target',
                'Average order value compared with last month',
                'Revenue compared with this month’s target',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_05',
              lesson_id: 'les_dsh_01_03',
              question: 'Why write a KPI definition table before building?',
              options: [
                'Because Power BI Desktop won’t open a new report without one',
                'So the dashboard has more text on it and looks more professional',
                'Because KPIs must be printed before use',
                'So everyone agrees exactly how each number is calculated',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_06',
              lesson_id: 'les_dsh_01_03',
              question: 'A manager wants a KPI for which you have no data. What should you do?',
              options: [
                'Copy the numbers from another company’s published annual report',
                'Show last year’s numbers quietly',
                'Estimate the numbers yourself so the chart on the page isn’t empty',
                'Find a reliable source or leave the KPI off for now',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_02',
      course_id: 'crs_dashboards_61',
      title: 'Module 2: Getting the data in',
      position: 3,
      lessons: [
        {
          id: 'les_dsh_02_01',
          section_id: 'sec_dsh_02',
          title: '2.1 Data Studio: connecting data, dimensions and metrics',
          type: 'article',
          summary: 'Google Sheets as a source, data sources, dimensions and metrics, types, aggregations and freshness.',
          implementation_tip: 'Every chart is a metric by a dimension.',
          content: `### Data Studio: connecting data, dimensions and metrics

Data Studio runs in your browser and is free with any Google account. In this lesson you'll put the Sunrise sales file into Google Sheets, connect it to Data Studio as a **data source**, and learn the most important idea in both tools: the difference between **dimensions** and **metrics**.

#### 1. Put the data in Google Sheets

Data Studio can read many sources: Google Sheets, BigQuery, MySQL, Google Analytics and uploaded CSV files. Google Sheets is the easiest place to start, and when the sheet changes, the dashboard follows.

1. Go to [sheets.google.com](https://sheets.google.com) and create a blank spreadsheet. Name it **Sunrise dashboard data**.
2. Choose **File → Import → Upload** and select **sunrise-sales-2026.csv**. Choose **Replace current sheet**, then **Import data**.
3. Rename the tab **sales** (double-click the tab name).
4. Repeat with **Insert new sheet(s)** for the products, branches and targets files, naming the tabs **products**, **branches** and **targets**.

Check the sales tab: it should have 2,024 rows (a header plus 2,023 orders) and 8 columns. Data Studio also has a **CSV file upload** connector, which Google is rolling out gradually; it stores the file in Google Cloud Storage. Sheets is simpler to update, so this course uses Sheets.

#### 2. Create a data source

1. Open [Data Studio](https://datastudio.google.com/) and choose **Create → Data source**.
2. Pick the **Google Sheets** connector. The first time, Google asks you to allow access.
3. Choose **Sunrise dashboard data**, then the **sales** worksheet. Leave **Use first row as headers** ticked.
4. Select **Connect**. You'll see the list of fields.

A **data source** is Data Studio's saved connection to your data, plus its settings: field names, types and default calculations. Many reports can share one data source.

#### 3. Dimensions and metrics

![Dimensions versus metrics: dimensions are things you group or filter by, such as branch, product, payment and date; metrics are numbers you add up or average, such as revenue, quantity and number of orders.](/lesson-images/dashboards/dims-vs-metrics.svg)

- A **dimension** is something you group or filter by: branch, product, payment, date.
- A **metric** is a number with a calculation, called an **aggregation**: the sum of revenue, the count of orders, the average of quantity.

Every chart is "metric **by** dimension": revenue *by* branch, orders *by* month. When a chart looks wrong, check you haven't put a number in the dimension slot or a text field in the metric slot. Power BI uses the same idea with different words: it groups by **columns** and calculates **measures** (Module 3).

#### 4. Check types and aggregations

In the field list, each field has a **Type** and a **Default aggregation**. Fix any that are wrong before building charts:

| Field | Type | Default aggregation | Why |
|---|---|---|---|
| **date** | Date (Year Month Day) | None | Lets charts group by day, month or year |
| **order_id** | Text | None | It's a label, not a number to add |
| **branch, product, payment** | Text | None | Dimensions |
| **qty** | Number | Sum | Units sold add up |
| **unit_price** | Currency (NGN) | Average | Adding prices together means nothing |
| **revenue** | Currency (NGN) | Sum | The main metric |

Setting revenue to **Currency → NGN - Nigerian naira** makes Data Studio show the ₦ sign. Setting unit_price's aggregation to **Average** (not Sum) stops someone accidentally showing a meaningless "total price".

When you're done, select **Create report**, then **Add to report**. Name the report **Sunrise Monday dashboard**.

#### 5. How fresh is the data?

Data Studio keeps a copy of query results for a while, so dashboards load fast. For Google Sheets the **data freshness** setting can be every 15 minutes (the default), 1 hour, 4 hours or 12 hours. Change it in the data source under **Data freshness**. If someone edits the sheet and the dashboard hasn't caught up, a viewer can use **Refresh data** from the report's menu.

#### A real example

Chidi connects the sales tab and adds a quick table to the report: revenue by branch. Ikeja shows ₦12,288,700, Lekki ₦9,431,300, Yaba ₦8,399,500 and Wuse ₦5,137,000, adding up to ₦35,256,500, the total in the KPI definition table. The data is in, and it matches.

#### Your turn

1. Import the four practice files into one Google Sheet, one tab each.
2. Create a Data Studio data source for the **sales** tab and set the types and aggregations from the table above.
3. Create a report, add a table, and set its dimension to **branch** and its metric to **revenue**. Do your totals match Chidi's?
4. Try putting **unit_price** in the metric slot with Sum, then with Average. Which makes sense?

#### Official pages

- [Data Studio: Connect to Google Sheets](https://docs.cloud.google.com/data-studio/connect-to-google-sheets)
- [Data Studio: Upload CSV files](https://docs.cloud.google.com/data-studio/upload-csv-files)
- [Data Studio: Dimensions](https://docs.cloud.google.com/data-studio/dimension)
- [Data Studio: Metrics](https://docs.cloud.google.com/data-studio/metric)
- [Data Studio: Data types](https://docs.cloud.google.com/data-studio/data-types)
- [Data Studio: Aggregation](https://docs.cloud.google.com/data-studio/aggregation)
- [Data Studio: Manage data freshness](https://docs.cloud.google.com/data-studio/manage-data-freshness)`,
          lecture_notes: `#### Key points
- Google Sheets is the easiest source for Data Studio; dashboards follow changes in the sheet.
- A data source is a saved connection with field names, types and default aggregations.
- Dimensions are for grouping and filtering; metrics are numbers with an aggregation. Every chart is metric by dimension.
- Fix types and aggregations first: dates as Date, IDs as Text, revenue as Currency with Sum, prices with Average.
- Sheets data refreshes every 15 minutes by default; you can choose 1, 4 or 12 hours.

#### Words to know
- **Data source:** Data Studio’s saved connection to a dataset, with its field settings.
- **Connector:** the part that links Data Studio to a type of data, such as Google Sheets.
- **Aggregation:** how values are combined: sum, average, count, maximum and so on.
- **Data freshness:** how often Data Studio fetches new data instead of using its saved copy.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_02_02',
          section_id: 'sec_dsh_02',
          title: '2.2 Power BI Desktop: getting data and Power Query',
          type: 'article',
          summary: 'Installing Power BI Desktop, getting CSV data, applied steps, types, trimming and column quality.',
          implementation_tip: 'Choose Transform Data, not Load, and check before you build.',
          content: `### Power BI Desktop: getting data and Power Query

Power BI Desktop is Microsoft's free Windows app for building reports. In this lesson you'll install it, load the Sunrise files, and tidy them with **Power Query**, the built-in tool that records each cleaning step so it can be repeated next month.

#### 1. Install Power BI Desktop

- On Windows 10 or 11, open the **Microsoft Store** and search for **Power BI Desktop**, or use the download link on Microsoft's page below. The Store version updates itself every month.
- You don't need to sign in to build reports. Signing in is only needed to publish and share (Lesson 6.2).
- Power BI Desktop isn't available for Mac. Mac users can read along and do the same steps in Data Studio.

When it opens, you'll see a blank **report canvas** in the middle, the **Visualizations** and **Data** panes on the right, and three views down the left edge: **Report**, **Table** and **Model**.

#### 2. Get data from a CSV file

1. Select **Home → Get data → Text/CSV**.
2. Choose **sunrise-sales-2026.csv**. Power BI shows a preview and guesses the column types.
3. Select **Transform Data** (not Load). This opens Power Query, where you check the data before it enters your report.

Always check before loading. It takes a minute and catches problems early.

#### 3. Power Query: steps you can replay

![Power Query records each change as an applied step: Source, Promoted Headers, Changed Type, then any steps you add such as Trimmed Text and Removed Columns. Next month, refreshing replays every step on the new file.](/lesson-images/dashboards/applied-steps.svg)

Power Query shows the data in a grid with a list of **Applied Steps** on the right. Every change you make is added to the list. You can select any step to see the data at that point, rename steps, or delete one with the ✕.

The big advantage over editing a spreadsheet by hand: when next month's file arrives with the same columns, **Refresh** replays every step automatically.

#### 4. Tidy the sales table

Do these in Power Query:

1. **Check the types.** The small icon in each column header shows its type. date should be a calendar (**Date**), qty, unit_price and revenue should be whole numbers (**123**), and order_id, branch, product and payment should be text (**ABC**). To fix one, select the icon and choose the right type.
2. **Trim text.** Select the branch, product and payment columns (hold Ctrl), then **Transform → Format → Trim**. This removes stray spaces, a common cause of "Ikeja" and "Ikeja " appearing as two branches.
3. **Check column quality.** Select **View → Column quality** and **Column distribution**. Each column should show 100% Valid and 0% Empty. The payment column has a few "Unknown" values, which Chidi added on purpose for missing records; that's fine.
4. **Name the table.** In the **Query Settings** pane, rename the query from sunrise-sales-2026 to **sales**.

Then select **Home → Close & Apply**. Power BI loads the data. Repeat **Get data** for the other three files, naming them **products**, **branches** and **targets**. In the targets table, check that **month_start** has the **Date** type; you'll need it in Module 3.

#### 5. Look at the result

Switch to **Table view** (the grid icon on the left). Choose the sales table and look at the bottom-left corner: it should say **2,023 rows**. You'll check the revenue total, ₦35,256,500, with a card in Module 3.

Save your work: **File → Save As**, naming it **Sunrise Monday dashboard.pbix**. A .pbix file holds the data, the steps and the report together.

#### A real example

When Chidi first loaded an older file, Power Query had guessed the date column as text, because one row said "31/12/2025". Chidi spotted the **ABC** icon on the date column, fixed the source, and set the type to Date. Two minutes in Power Query saved a dashboard where December sorted before February.

#### Your turn

1. Install Power BI Desktop (Windows), or read this lesson's steps alongside Data Studio (Mac).
2. Load all four files through **Transform Data**, checking types and trimming text columns.
3. Turn on **Column quality**. Are any columns less than 100% valid?
4. In Table view, confirm the sales table has 2,023 rows, then save the .pbix file.

#### Official pages

- [Power BI: Download Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop)
- [Power BI: Get started with Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started)
- [Power Query: Text/CSV connector](https://learn.microsoft.com/en-us/power-query/connectors/text-csv)
- [Power Query: What is Power Query?](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query)`,
          lecture_notes: `#### Key points
- Power BI Desktop is free and runs on Windows 10 or 11; you only sign in to publish and share.
- Choose Transform Data, not Load, to check data in Power Query first.
- Power Query records every change as an applied step and replays them all on refresh.
- Check types, trim text columns, and use Column quality to spot empty or invalid values.
- Check row counts and totals against known figures before building anything.

#### Words to know
- **Power Query:** Power BI’s tool for getting and tidying data, step by step.
- **Applied steps:** the recorded list of changes Power Query replays on every refresh.
- **Close & Apply:** loads the tidied data from Power Query into your report.
- **.pbix file:** a Power BI Desktop file containing the data, model and report pages.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_02_03',
          section_id: 'sec_dsh_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of data sources, dimensions, metrics and Power Query.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_07',
              lesson_id: 'les_dsh_02_03',
              question: 'In Data Studio, what is a dimension?',
              options: [
                'A field you group or filter by, such as branch or date',
                'The width and height of a chart in pixels',
                'A password that protects a data source',
                'A number with a calculation, such as the sum of revenue',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_08',
              lesson_id: 'les_dsh_02_03',
              question: 'What default aggregation makes sense for a unit_price field?',
              options: [
                'Count, because each price is a separate value that should be counted',
                'None, because prices can’t be calculated',
                'Sum, because every number in a data source should always be added up',
                'Average, because adding prices together means nothing',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_09',
              lesson_id: 'les_dsh_02_03',
              question: 'Why should order_id be a Text field rather than a Number?',
              options: [
                'Numbers can’t be shown in tables',
                'Data Studio deletes number fields that contain letters or dashes',
                'Text fields always load faster than any kind of number field',
                'It’s a label to count, not a quantity to add up',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_10',
              lesson_id: 'les_dsh_02_03',
              question: 'What is the main advantage of tidying data in Power Query instead of by hand?',
              options: [
                'Power Query always makes the file much smaller than the original CSV',
                'Hand edits are not allowed anywhere in Power BI Desktop or the service',
                'Each step is recorded and replayed automatically on refresh',
                'It adds colours to the data',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_11',
              lesson_id: 'les_dsh_02_03',
              question: 'Why use Transform Data instead of Load when importing a file?',
              options: [
                'Transform Data is the only way that Power BI can open any CSV file at all',
                'Load deletes the original file from your computer once it has been imported',
                'To check types and tidy the data before it enters the report',
                'Load works only for OneDrive files',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_12',
              lesson_id: 'les_dsh_02_03',
              question: 'What does Trim do in Power Query?',
              options: [
                'Removes columns with few values',
                'Removes extra spaces at the start and end of text',
                'Deletes the last row of the table and any rows that are empty',
                'Shortens long numbers to two decimal places across the whole table',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_03',
      course_id: 'crs_dashboards_61',
      title: 'Module 3: Models and calculations',
      position: 4,
      lessons: [
        {
          id: 'les_dsh_03_01',
          section_id: 'sec_dsh_03',
          title: '3.1 Tables and relationships: a simple data model',
          type: 'article',
          summary: 'Fact and lookup tables, the star schema, relationships, a date table and Data Studio blends.',
          implementation_tip: 'The same number in every bar means a missing relationship.',
          content: `### Tables and relationships: a simple data model

Sunrise's data comes in four tables. You could paste everything into one enormous table, but that wastes space, repeats information and causes wrong totals. Instead, dashboards use a **data model**: separate tables joined by **relationships**. In this lesson you'll build the classic shape, the **star schema**, in Power BI, add a **date table**, and see how Data Studio handles the same job with **blends**.

#### 1. Facts and lookups

- A **fact table** records events: one row per order, sale or visit. It's long and has numbers to add up. Sunrise's **sales** table is a fact table (2,023 rows).
- A **dimension table** (or lookup table) describes things: one row per product, branch or day. It's short and has labels to group by. **products** (6 rows) and **branches** (4 rows) are dimension tables.

The fact table holds a **key** that points to each dimension: sales has a **product** column that matches products' **product** column. This is a **one-to-many** relationship: one product appears in many sales.

![The Sunrise star schema: the sales fact table in the middle, joined to the Date, products and branches lookup tables. Each relationship is one-to-many: one product, branch or date matches many sales rows.](/lesson-images/dashboards/star-model.svg)

Why not one big table? If the product category lived in every sales row, a typo in one row would create a fake category, and renaming a category would mean changing hundreds of rows. In a model, it's changed once, in the products table.

#### 2. Create relationships in Power BI

1. Open **Model view** (the third icon on the left). You'll see the four tables as boxes.
2. Power BI may have created some relationships already, shown as lines. Check each one.
3. To create one, drag **product** from the products box onto **product** in the sales box.
4. Double-click a line to check it: **Cardinality: Many to one (*:1)** from sales to products, and **Cross filter direction: Single**.

Create these relationships:

| From (many) | To (one) |
|---|---|
| sales[product] | products[product] |
| sales[branch] | branches[branch] |
| targets[branch] | branches[branch] |

Notice that **targets** is also a fact table: one row per branch per month, with a number (target) to add up. It joins to the same branches table. Because both facts share the lookup tables, one branch filter controls sales *and* targets.

#### 3. Add a date table

Dates need their own lookup table too, so you can group by month, sort months correctly and compare with last month. In **Table view**, select **New table** and type:

\`\`\`
Date = CALENDAR(DATE(2026, 1, 1), DATE(2026, 12, 31))
\`\`\`

This makes one row for every day of 2026 (365 rows) in a column called **Date**. Then add two columns with **New column**:

\`\`\`
Month = FORMAT('Date'[Date], "mmm")
Month number = MONTH('Date'[Date])
\`\`\`

Select the **Month** column and choose **Column tools → Sort by column → Month number**, so charts show Jan, Feb, Mar rather than Apr, Aug, Dec. Then choose **Table tools → Mark as date table** and pick the Date column. Finally, in Model view, create two more relationships:

| From (many) | To (one) |
|---|---|
| sales[date] | Date[Date] |
| targets[month_start] | Date[Date] |

Each target is stored against the first day of its month, so targets join to dates on the 1st, and grouping by Month adds up the right targets.

#### 4. Data Studio: blends instead of relationships

Data Studio doesn't have a permanent model. Most charts use one data source. When a chart needs two sources, such as revenue and targets, you **blend** them: choose the sources and the **join keys** that match them, for example branch and month. Data Studio first adds up each source by those keys, then joins the results, so a target isn't counted once per order. You'll build a blend in Lesson 5.2.

For dimension details such as category, a simple alternative in Data Studio is to add the column in Google Sheets with a lookup formula, such as XLOOKUP, so the sales tab already has it.

#### A real example

Before building relationships, Chidi tried a chart of revenue by **products[category]** and got the same total, ₦35,256,500, in every bar. With no relationship, Power BI couldn't tell which sales belonged to which category, so it showed the grand total for each. After dragging product onto product, the chart showed Charging ₦13,486,000, Cases ₦7,161,000, Audio ₦6,222,000, Protection ₦4,787,500 and Wearables ₦3,600,000. Same number in every bar is the classic sign of a missing relationship.

#### Your turn

1. In Power BI, create the three relationships to products and branches, and check each is many-to-one.
2. Create the Date table with CALENDAR, add Month and Month number, sort Month by Month number and mark it as a date table.
3. Join sales[date] and targets[month_start] to Date[Date].
4. Make a quick table of revenue by category. Do your figures match Chidi's?

#### Official pages

- [Power BI: Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- [Power BI: Create and manage relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
- [Power BI: Date tables](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)
- [DAX: CALENDAR function](https://learn.microsoft.com/en-us/dax/calendar-function-dax)
- [Data Studio: Blended data](https://docs.cloud.google.com/data-studio/blended-data)
- [Data Studio: How blends work](https://docs.cloud.google.com/data-studio/how-blends-work)`,
          lecture_notes: `#### Key points
- Fact tables record events (many rows, numbers); dimension tables describe things (few rows, labels).
- A star schema joins facts to lookup tables with one-to-many relationships.
- Targets are a second fact table that shares the branch and date lookups, so one filter controls both.
- A date table (CALENDAR) gives correct month sorting and makes time comparisons possible; mark it as a date table.
- Data Studio uses blends with join keys instead of a permanent model.
- The same total in every bar usually means a missing relationship.

#### Words to know
- **Data model:** tables plus the relationships between them.
- **Fact table:** a table of events, such as orders.
- **Dimension (lookup) table:** a table describing things, such as products or dates.
- **Relationship:** a link between matching columns in two tables, usually one-to-many.
- **Blend:** Data Studio’s way of joining two data sources in a chart.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_03_02',
          section_id: 'sec_dsh_03',
          title: '3.2 Calculations: DAX measures and calculated fields',
          type: 'article',
          summary: 'Measures and filter context, core DAX, measures versus columns, Data Studio calculated fields and checking numbers.',
          implementation_tip: 'Build ratios from totals in a measure.',
          content: `### Calculations: DAX measures and calculated fields

A dashboard's KPIs are calculations: revenue, average order, target achieved. In this lesson you'll write them as **measures** in Power BI, using the **DAX** formula language, and as **calculated fields** in Data Studio. Then you'll check every one against the known totals from your KPI table.

#### 1. Measures: calculations that respond to filters

A **measure** is a named calculation that Power BI works out for whatever is on screen. The same **Revenue** measure shows ₦35,256,500 for the year, ₦5,613,000 in a December card and ₦1,684,000 for Ikeja in December. You write it once; filters do the rest.

![One measure, many answers: the Revenue measure gives 35,256,500 naira for the whole year, 5,613,000 for December, and 1,684,000 for Ikeja in December, because each visual applies different filters.](/lesson-images/dashboards/measure-context.svg)

To create one, select the sales table in the Data pane, then **Home → New measure**, and type the formula in the bar above the canvas. Create these:

\`\`\`
Revenue = SUM(sales[revenue])
Orders = COUNTROWS(sales)
Units = SUM(sales[qty])
Average order = DIVIDE([Revenue], [Orders])
Target = SUM(targets[target])
Target achieved = DIVIDE([Revenue], [Target])
\`\`\`

Notes on the DAX:

- **Columns** are written **table[column]**; **measures** are written **[Measure]** in square brackets.
- **COUNTROWS(sales)** counts orders because each sales row is one order.
- **DIVIDE(a, b)** is safer than a / b: if b is zero or blank, it returns blank instead of an error.
- Measures can use other measures, so Average order reuses Revenue and Orders.

Then format each one: select the measure and use **Measure tools**. Give Revenue, Average order and Target a currency format with the ₦ symbol and no decimals, and give Target achieved the **%** format with one decimal place.

#### 2. Measures or calculated columns?

Power BI also has **calculated columns**, like the Month column you added to the Date table. The difference matters:

| | Calculated column | Measure |
|---|---|---|
| **Worked out** | Once per row, when data loads | Each time a visual needs it |
| **Use for** | Labels to group or filter by (Month, size band) | Totals, averages, ratios |
| **Example** | Month = FORMAT('Date'[Date], "mmm") | Average order = DIVIDE([Revenue], [Orders]) |

Rule of thumb: **if you'll put it in a chart's value slot, make it a measure.** A common beginner mistake is a column like "average order" per row, which can't give a correct overall average.

#### 3. Calculated fields in Data Studio

In Data Studio, open the data source (**Resource → Manage added data sources → Edit**) and select **Add a field → Add calculated field**. Create:

| Field name | Formula |
|---|---|
| **Orders** | COUNT(order_id) |
| **Average order** | SUM(revenue) / COUNT(order_id) |
| **Month** | FORMAT_DATETIME("%b", date) |

A calculated field containing SUM or COUNT is already aggregated, so Data Studio recalculates it for each chart, like a Power BI measure. Set Average order's type to **Currency (NGN)**.

#### 4. Check every number

Never trust a new calculation until it matches a figure you worked out another way. Put each measure in a card with no filters:

| Measure | Should show for 2026 |
|---|---|
| Revenue | ₦35,256,500 |
| Orders | 2,023 |
| Units | 5,852 |
| Average order | ₦17,428 |
| Target | ₦33,430,000 |
| Target achieved | 105.5% |

If Orders shows 2,024, the header row may have been loaded as data. If Average order is wildly wrong, check the DIVIDE arguments are in the right order. Chidi keeps this table at the top of their notes and checks it after every change.

#### A real example

Mrs Bello asked for the average price of an item sold. Chidi's first try was a card showing the **average of the unit_price column**: ₦7,468. But that treats an order of 1 smartwatch and an order of 6 phone cases as equal. The right answer is a measure, \`Average price per item = DIVIDE([Revenue], [Units])\`, which gives **₦6,025**: total naira divided by total items. In December the gap is even bigger (₦8,722 against ₦6,635). The lesson: build ratios from totals in a measure, never by averaging a column of rates or prices.

#### Your turn

1. Create the six Power BI measures and format them.
2. Put each in a **Card** visual and compare it with the check table.
3. In Data Studio, add the Orders, Average order and Month calculated fields, and show them in scorecards.
4. Add a slicer for branch in Power BI and watch every card change. Which measures did you have to rewrite? (None.)
5. Create the Average price per item measure from the real example and compare it with the average of unit_price.

#### Official pages

- [Power BI: Measures in Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures)
- [DAX overview](https://learn.microsoft.com/en-us/dax/dax-overview)
- [DAX: DIVIDE function](https://learn.microsoft.com/en-us/dax/divide-function-dax)
- [Data Studio: About calculated fields](https://docs.cloud.google.com/data-studio/about-calculated-fields)
- [Data Studio: Function list](https://docs.cloud.google.com/data-studio/function-list)
- [Data Studio: FORMAT_DATETIME](https://docs.cloud.google.com/data-studio/formatdatetime)`,
          lecture_notes: `#### Key points
- A measure is written once and recalculated for whatever filters each visual applies.
- Core Sunrise measures: Revenue, Orders, Units, Average order, Target and Target achieved.
- Write columns as table[column] and measures as [Measure]; use DIVIDE for safe division.
- Calculated columns are for labels to group by; measures are for totals, averages and ratios.
- Data Studio calculated fields with SUM or COUNT behave like measures.
- Check every calculation against known totals before building charts.

#### Words to know
- **DAX (Data Analysis Expressions):** the formula language of Power BI.
- **Measure:** a calculation evaluated for each visual and filter.
- **Calculated column:** a new column worked out once per row.
- **Calculated field:** Data Studio’s name for a formula field in a data source or chart.
- **Filter context:** the set of filters that applies when a measure is calculated.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_03_03',
          section_id: 'sec_dsh_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of data models, measures and calculated fields.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_13',
              lesson_id: 'les_dsh_03_03',
              question: 'Which Sunrise table is a fact table?',
              options: [
                'sales, with one row per order and numbers to add up',
                'branches, with one row for each of the four shops',
                'products, with one row for each of the six products',
                'The Date table, with one row for every day of 2026',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_14',
              lesson_id: 'les_dsh_03_03',
              question: 'What does a one-to-many relationship from products to sales mean?',
              options: [
                'Each sale can have many different products in it',
                'One product row matches many sales rows',
                'There can be many products tables in one model',
                'Each product row must appear in exactly one sale',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_15',
              lesson_id: 'les_dsh_03_03',
              question: 'A chart of revenue by category shows the same total in every bar. What is the likely cause?',
              options: [
                'The revenue column is formatted as currency instead of a plain whole number',
                'The chart uses too many colours, so every category is given the same total',
                'There is no working relationship between sales and products',
                'The Date table isn’t sorted yet',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_16',
              lesson_id: 'les_dsh_03_03',
              question: 'Why sort the Date table’s Month column by Month number?',
              options: [
                'So the Date table uses much less memory on the computer that opens the report',
                'So each month shows the same total',
                'Because DAX refuses to show any text columns in charts unless they are sorted',
                'So months appear Jan, Feb, Mar instead of alphabetically',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_17',
              lesson_id: 'les_dsh_03_03',
              question: 'When should a calculation be a measure rather than a calculated column?',
              options: [
                'When it only needs to be worked out once for every row when the data is refreshed',
                'When it goes in a chart’s value slot, such as an average or ratio',
                'When it must appear in Applied Steps',
                'When it is a label such as a branch or a month that you want to group or filter by',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_18',
              lesson_id: 'les_dsh_03_03',
              question: 'Why use DIVIDE([Revenue], [Orders]) instead of [Revenue] / [Orders]?',
              options: [
                'The / symbol isn’t allowed anywhere in DAX formulas, so DIVIDE is required',
                'DIVIDE rounds the result to whole naira',
                'DIVIDE returns blank instead of an error when Orders is zero',
                'DIVIDE is always faster than the / symbol for every calculation in a DAX model',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_04',
      course_id: 'crs_dashboards_61',
      title: 'Module 4: Building visuals',
      position: 5,
      lessons: [
        {
          id: 'les_dsh_04_01',
          section_id: 'sec_dsh_04',
          title: '4.1 Choosing the right visual',
          type: 'article',
          summary: 'Cards, lines, bars, tables and maps; visuals to avoid; honest axes and fair comparisons; number formats.',
          implementation_tip: 'Sort bar charts largest first, and start them at zero.',
          content: `### Choosing the right visual

A dashboard is only as clear as its charts. The same numbers can be obvious in one chart and hidden in another. In this lesson you'll match each kind of question to a visual, and learn the rules that keep charts honest.

#### 1. Match the question to the visual

![Which visual for which job: a KPI card for one headline number; a line chart for change over time; a bar chart for comparing categories; a table for exact values and details; a stacked bar for parts of a whole; a map only when location really matters.](/lesson-images/dashboards/chart-jobs.svg)

- **KPI cards** (Power BI calls them **cards**; Data Studio calls them **scorecards**) show one number large. Always add a comparison: vs last month, vs target or vs last year.
- **Line charts** show trends. Time goes left to right; keep the months in order and the spacing even.
- **Bar charts** compare categories: branches, products, payment methods. Horizontal bars leave room for long labels. **Sort them**, largest first, unless the order means something (like months).
- **Tables** give exact values and details. Keep them short: the top 10, or one row per branch.
- **Maps** look impressive but are only useful when location is the point. Sunrise has four branches; a bar chart compares them better than four dots on a map of Nigeria.

#### 2. Visuals to avoid (most of the time)

- **Pie and donut charts.** People judge angles badly. With six products of similar size, a pie is a puzzle; a sorted bar chart is instant. If you must use one, keep it to two or three slices.
- **3D charts.** The perspective makes nearer bars look bigger. There's never a good reason for 3D on a dashboard.
- **Gauges and dials.** They take a lot of space to show one number. A card with "115.5% of target" says the same thing in a quarter of the space.
- **Too many colours.** Colour should mean something. If every bar is a different colour, readers hunt for a meaning that isn't there.

#### 3. Keep charts honest

![A misleading versus an honest bar chart: when the axis starts at 1.1 million, Lekki’s December revenue of 1.18 million looks tiny next to Ikeja’s 1.68 million; when the axis starts at zero, the bars show the true difference.](/lesson-images/dashboards/honest-axis.svg)

- **Start bar charts at zero.** A bar's length *is* its value. Cutting the axis exaggerates differences. Line charts may start above zero, because they show change, but say so clearly.
- **Compare like with like.** Wuse opened in July, so its 2026 total (₦5,137,000) can't be compared fairly with Ikeja's full year. Compare months it traded, or show average monthly revenue.
- **Show the time period.** "Revenue: ₦5.6m" means nothing without "December 2026".
- **Don't hide the denominator.** "Wuse: 133% of target" is great news, but readers should be able to see the target was ₦1,090,000.

#### 4. Number formats

Big numbers are hard to read. Show **₦5.6m** in a card instead of ₦5,613,000, and keep exact values for tables. In Power BI, set **Display units** to Millions in the card's format pane; in Data Studio, turn on **Compact numbers** in the scorecard's style settings. Keep the same format everywhere: if one card says ₦5.6m, don't put ₦5,613,000 in the next.

#### A real example

Chidi's first draft had a donut chart of revenue by product. Mrs Bello couldn't tell whether power banks or fast chargers sold more: they were ₦6,750,000 and ₦6,736,000, two slices of almost identical size. Chidi replaced it with a sorted bar chart with data labels. The difference was still small, but now it was readable, and the smartwatch line (₦3,600,000 in just four months) stood out.

#### Your turn

1. For each of Mrs Bello's four questions from Lesson 1.2, choose a visual and say why.
2. Find a chart in the news or on social media with a cut-off axis or 3D effect. How would you redraw it?
3. In either tool, make a pie chart of revenue by product, then a sorted bar chart. Which is easier to read?

#### Official pages

- [Power BI: Visualization types](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview)
- [Power BI: Card visuals](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-card)
- [Data Studio: Types of charts](https://docs.cloud.google.com/data-studio/types-of-charts)
- [Data Studio: Scorecard reference](https://docs.cloud.google.com/data-studio/scorecard-reference)`,
          lecture_notes: `#### Key points
- KPI cards for headline numbers (always with a comparison), lines for trends, sorted bars for categories, short tables for exact values.
- Avoid pies with many slices, 3D effects, gauges and decorative colour.
- Start bar charts at zero, compare like with like, and always show the time period.
- Use compact formats (₦5.6m) in cards, exact values in tables, and the same format everywhere.

#### Words to know
- **Scorecard:** Data Studio’s name for a KPI card.
- **Data label:** the value printed on or next to a bar or point.
- **Truncated axis:** a value axis that doesn’t start at zero.
- **Display units:** showing numbers in thousands or millions to make them readable.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_04_02',
          section_id: 'sec_dsh_04',
          title: '4.2 Building the first page in both tools',
          type: 'article',
          summary: 'KPI cards, a trend, a branch comparison and a product table in Power BI and Data Studio.',
          implementation_tip: 'Give every visual a title that says what and when.',
          content: `### Building the first page in both tools

Time to build. In this lesson you'll create the first version of Sunrise's dashboard in Power BI and in Data Studio: four KPI cards, a revenue trend, a branch comparison and a product table. You'll add filters and targets in Module 5.

![The first version of the Sunrise dashboard for the whole of 2026: revenue 35.3 million naira, 2,023 orders, average order 17,428 naira and 5,852 units; a line of revenue by month rising to 5.6 million in December; and bars of revenue by branch with Ikeja highest.](/lesson-images/dashboards/first-page.svg)

#### 1. Power BI: cards, line, bars and a table

Open your .pbix file in **Report view**.

1. **KPI cards.** Select **Card** in the Visualizations pane, then tick the **Revenue** measure. Resize it into the top-left corner. Copy and paste it three times and swap the field to **Orders**, **Average order** and **Units**. In each card's format pane, set **Display units** sensibly: Millions for Revenue, None for Orders.
2. **Revenue by month.** Select **Line chart**. Drag **Date[Month]** to the X-axis and **Revenue** to the Y-axis. Because you sorted Month by Month number, the months run Jan to Dec.
3. **Revenue by branch.** Select **Clustered bar chart**. Put **branches[branch]** on the Y-axis and **Revenue** on the X-axis. Open the chart's **⋯ More options → Sort axis** and sort by Revenue, descending. Turn on **Data labels**.
4. **Product table.** Select **Table** and add **products[product]**, **Revenue**, **Units** and **Orders**. Sort by Revenue by selecting its column header.

Give every visual a clear **title** in its format pane, for example "Revenue by month, 2026" rather than "Sum of revenue by Month".

#### 2. Data Studio: scorecards, time series, bars and a table

Open your **Sunrise Monday dashboard** report and select **Edit**.

1. **Scorecards.** Choose **Add a chart → Scorecard**. In the Setup panel, set the metric to **revenue**. Add three more for **Orders**, **Average order** and **qty** (renamed "Units": select the metric's name to rename it).
2. **Revenue by month.** Choose **Add a chart → Time series chart**. Set the dimension to **date** and change its granularity to **Year Month** (select the small calendar icon next to the field). Set the metric to **revenue**.
3. **Revenue by branch.** Choose **Add a chart → Bar chart**. Set the dimension to **branch** and the metric to **revenue**; sort by revenue, descending. In the **Style** panel, choose horizontal bars and show data labels.
4. **Product table.** Choose **Add a chart → Table**. Dimension **product**; metrics **revenue**, **qty** and **Orders**. Sort by revenue, descending.

Select **View** to see the dashboard as Mrs Bello will.

#### 3. Line up and label

- **Align to a grid.** Both tools snap visuals to guides. Make the four cards the same size and evenly spaced.
- **Title the page.** Add a text box: "Sunrise: Monday dashboard". Add a subtitle with the data period: "Sales to 31 December 2026".
- **Number formats.** Check each visual uses ₦ and the same units.
- **Remove clutter.** Turn off gridlines you don't need, legends that repeat the title, and borders that add nothing.

![A formatting checklist for every visual: a title that says what and when; naira signs and consistent units; sorted bars; axis starting at zero; no unnecessary legend or gridlines; readable font size.](/lesson-images/dashboards/format-checklist.svg)

#### A real example

Chidi's first Data Studio time series showed 365 jagged daily points, because the date dimension was still set to Year Month Day. Changing the granularity to **Year Month** gave twelve clean points rising from ₦1,804,000 in January to ₦5,613,000 in December. In Power BI the same chart looked right first time, because the Month column came from the Date table.

#### Your turn

1. Build the four cards, the line chart, the bar chart and the product table in at least one tool (both if you can).
2. Check the full-year numbers: ₦35,256,500 revenue, 2,023 orders, ₦17,428 average order, 5,852 units.
3. Go through the visual checklist above for every visual.
4. Show it to someone for five seconds, then hide it. Ask what they remember. That's what your dashboard says.

#### Official pages

- [Power BI: Card visuals](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-card)
- [Power BI: Table visuals](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-tables)
- [Data Studio: Time series chart](https://docs.cloud.google.com/data-studio/time-series-reference)
- [Data Studio: Bar and column charts](https://docs.cloud.google.com/data-studio/bar-chart-and-column-chart-reference)
- [Data Studio: Table reference](https://docs.cloud.google.com/data-studio/table-reference)`,
          lecture_notes: `#### Key points
- First page: four KPI cards, revenue by month, revenue by branch (sorted bars) and a product table.
- In Power BI use measures and the Date table’s Month; in Data Studio set the date granularity to Year Month.
- Write titles that say what and when, and use the same number format everywhere.
- Align visuals to a grid, add a page title and data period, and remove clutter.
- The five-second test shows what your dashboard really communicates.

#### Words to know
- **Visualizations pane:** where you choose and set up visuals in Power BI.
- **Setup and Style panels:** where you choose fields and formatting in Data Studio.
- **Granularity:** the level of detail of a date: day, week, month, quarter or year.
- **Canvas:** the page area where visuals are placed.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_04_03',
          section_id: 'sec_dsh_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of choosing and building visuals.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_19',
              lesson_id: 'les_dsh_04_03',
              question: 'Which visual is best for comparing revenue across six products?',
              options: [
                'A gauge showing the total for all six products',
                'A 3D column chart with a different colour per bar',
                'A bar chart sorted from largest to smallest',
                'A pie chart with one slice for each product',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_20',
              lesson_id: 'les_dsh_04_03',
              question: 'Why should a bar chart’s value axis start at zero?',
              options: [
                'Because the dashboard tools can’t draw any bars that start above zero',
                'Because titles must sit next to zero',
                'So the chart uses fewer colours overall and prints more cheaply',
                'Because each bar’s length represents its value',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_21',
              lesson_id: 'les_dsh_04_03',
              question: 'Why isn’t Wuse’s 2026 total fairly comparable with Ikeja’s?',
              options: [
                'Wuse sells completely different products, so none of the categories overlap',
                'Wuse’s data is in a different file format',
                'Wuse opened in July, so it traded for only half the year',
                'Wuse records its sales in a different currency from the three Lagos branches',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_22',
              lesson_id: 'les_dsh_04_03',
              question: 'What should a KPI card always include besides the number?',
              options: [
                'The full list of orders behind the number',
                'A pie chart showing the same number again',
                'A different background colour from every other card',
                'A comparison, such as last month or the target',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_23',
              lesson_id: 'les_dsh_04_03',
              question: 'A Data Studio time series shows 365 jagged points instead of 12 months. What should you change?',
              options: [
                'Set the date dimension’s granularity to Year Month',
                'Delete the date field and use the order_id field',
                'Switch the chart to a pie chart with 12 slices',
                'Change the revenue metric’s aggregation to Average',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_24',
              lesson_id: 'les_dsh_04_03',
              question: 'Which chart title is best?',
              options: [
                '“Sum of revenue by Month”',
                '“Revenue by month, 2026”',
                '“Chart 3”',
                '“Line chart”',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_05',
      course_id: 'crs_dashboards_61',
      title: 'Module 5: Interactivity and comparisons',
      position: 6,
      lessons: [
        {
          id: 'les_dsh_05_01',
          section_id: 'sec_dsh_05',
          title: '5.1 Filters, slicers and drilling down',
          type: 'article',
          summary: 'Slicers and controls, cross-filtering, filter scope and drill-down hierarchies.',
          implementation_tip: 'Put filters at the top and make the current selection obvious.',
          content: `### Filters, slicers and drilling down

A dashboard becomes powerful when readers can ask their own questions: *just December*, *just Wuse*, *just smartwatches*. In this lesson you'll add **slicers** and **controls**, see how charts **cross-filter** each other, set filter scopes and let readers **drill down** from category to product.

#### 1. Slicers and controls

- **Power BI:** select the **Slicer** visual and add **Date[Month]**. In the format pane, choose the **Dropdown** style and turn on **Single select**. Add a second slicer for **branches[branch]**, allowing several branches at once.
- **Data Studio:** choose **Add a control → Date range control** and set its default to **Custom: 1 Dec 2026 to 31 Dec 2026**. Then add **Add a control → Drop-down list** with the control field **branch**.

Place filters across the top, where readers expect them, and make the current selection obvious.

![The dashboard filtered to December 2026 and all branches: revenue 5.61 million naira, 297 orders, average order 18,899 naira and 846 units; December revenue by branch with Ikeja highest at 1.68 million and Lekki lowest at 1.18 million.](/lesson-images/dashboards/december-view.svg)

With December selected, the cards show **₦5,613,000** revenue from **297** orders, an average order of **₦18,899**. Choose **Wuse** as well, and revenue drops to **₦1,449,500**. The measures didn't change; the filter context did.

#### 2. Cross-filtering: charts filter each other

Select a bar, and the other visuals filter to it. Select **Ikeja** in the branch chart, and the cards show Ikeja's numbers. This is **cross-filtering**, on by default in both tools.

- **Power BI:** to stop one visual affecting another, select the first visual, then **Format → Edit interactions**, and choose **None** on the visual that should stay unchanged. For example, keep the full-year trend line unaffected by the month slicer, so readers always see the whole year.
- **Data Studio:** select a chart and, in the Setup panel, turn **Cross-filtering** on or off for that chart.

Tell readers it works: a small note such as "Select a bar to filter the page" helps people who haven't used dashboards before.

#### 3. Filter scope: visual, page or report

| Scope | Power BI | Data Studio | Example |
|---|---|---|---|
| **One visual** | Filters on this visual | Chart filter in Setup | Top 5 products only |
| **One page** | Filters on this page, or a slicer | Control on the page | December on this page |
| **Whole report** | Filters on all pages | Control set to report level | Hide test orders everywhere |

Hidden filters can mislead. If a page always excludes something, say so in the subtitle, for example "Excludes orders with unknown payment".

#### 4. Drill down

A **hierarchy** lets readers go from summary to detail in the same chart.

- **Power BI:** in the revenue-by-product chart, put **products[category]** on the Y-axis and **products[product]** below it. Arrows appear above the chart; turn on drill mode (the single down arrow) and select **Charging** to see **Power bank** (₦6,750,000) and **Fast charger** (₦6,736,000).
- **Data Studio:** in the bar chart's Setup panel, add **category** then **product** as dimensions and turn on **Drill down**. Readers right-click a bar and choose **Drill down**. (category must be in the data: use the blended products data or add the column in your sheet, as in Lesson 3.1.)

![Drilling down from category to product: all products total 35.3 million naira; Charging is the biggest category at 13.5 million, then Cases at 7.16 million and Audio at 6.22 million; drilling into Charging shows Power bank at 6.75 million and Fast charger at 6.74 million.](/lesson-images/dashboards/drill-down.svg)

#### A real example

Mrs Bello selects **Wuse** and **December** and sees ₦1,449,500. "That's great for a new branch," she says, "but what's selling there?" She drills into the product chart and finds smartwatches leading. She asks Chidi to make sure Wuse gets extra stock in January. One filter and one drill-down replaced a phone call and a spreadsheet.

#### Your turn

1. Add a month slicer (or date range control) and a branch slicer (or drop-down control).
2. Filter to December and check: ₦5,613,000 revenue, 297 orders, ₦18,899 average order.
3. Use Edit interactions (or the cross-filtering switch) so the trend chart ignores the month filter.
4. Build a category-to-product drill-down and drill into Charging.

#### Official pages

- [Power BI: Slicers](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)
- [Power BI: Change how visuals interact](https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)
- [Data Studio: Date range control](https://docs.cloud.google.com/data-studio/date-range-control)
- [Data Studio: Drop-down list control](https://docs.cloud.google.com/data-studio/drop-down-list-and-fixed-size-list-control)
- [Data Studio: Cross-filtering](https://docs.cloud.google.com/data-studio/chart-cross-filtering)
- [Data Studio: Drill into your data](https://docs.cloud.google.com/data-studio/drill-into-your-data)`,
          lecture_notes: `#### Key points
- Slicers (Power BI) and controls (Data Studio) let readers filter by month, branch and more; put them at the top.
- Measures recalculate for every filter: December revenue is ₦5,613,000 without writing a new formula.
- Cross-filtering lets a click on one chart filter the others; turn it off where a visual should stay unchanged.
- Filters can apply to one visual, one page or the whole report; say so when a filter hides data.
- Hierarchies let readers drill from summary (category) to detail (product).

#### Words to know
- **Slicer:** a Power BI visual that filters other visuals on the page.
- **Control:** Data Studio’s name for a filter that readers use, such as a drop-down list.
- **Cross-filtering:** selecting part of one chart filters the other charts.
- **Hierarchy:** levels of detail, such as category then product, used for drilling down.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_05_02',
          section_id: 'sec_dsh_05',
          title: '5.2 Targets and time comparisons',
          type: 'article',
          summary: 'Target achieved, blends for targets, CALCULATE and DATEADD, previous period and conditional formatting.',
          implementation_tip: 'Never use colour alone: add an icon or a word.',
          content: `### Targets and time comparisons

A number on its own doesn't tell Mrs Bello whether to celebrate or worry. **₦5.6m** becomes meaningful as **115.5% of target** and **up 37.5% on November**. In this lesson you'll add both kinds of comparison and use colour to flag branches that missed.

#### 1. Actual against target

You already have the **Target** and **Target achieved** measures from Lesson 3.2. Because targets join to the same branches and Date tables as sales, they respond to the same slicers.

- Add a **Card** for **Target achieved**. With December selected it shows **115.5%** (₦5,613,000 against ₦4,860,000).
- Add a **Clustered bar chart** of **Target achieved** by **branches[branch]**. In the format pane, add a **constant line** at 1 (100%) on the value axis, so readers see who is over and under.

![December target achieved by branch: Wuse 133.0 percent, Yaba 120.6 percent, Ikeja 110.8 percent and Lekki 100.6 percent. Every branch beat its December target.](/lesson-images/dashboards/target-bars.svg)

In December every branch beat its target: Wuse **133.0%**, Yaba **120.6%**, Ikeja **110.8%** and Lekki **100.6%**.

**In Data Studio** targets live in a separate tab, so you **blend**:

1. Add a calculated field to the sales data source: **month_key** = \`FORMAT_DATETIME("%Y-%m", date)\`. It turns 2026-12-14 into "2026-12", matching the targets' **month** column.
2. Add the **targets** tab as a second data source.
3. Choose **Resource → Manage blends → Add a blend**. Left table: sales, with dimensions **branch** and **month_key** and metric **revenue**. Right table: targets, with dimensions **branch** and **month** and metric **target**.
4. Set the join to **Left outer**, with conditions **branch = branch** and **month_key = month**. Save.
5. Build a bar chart from the blend: dimension **branch**, metrics **revenue** and **target** (aggregation **Sum**), plus a chart calculated field **Target achieved** = \`SUM(revenue) / SUM(target)\`, formatted as a percentage.

Data Studio groups each table by the join keys before joining, so each target is counted once per branch per month, not once per order.

#### 2. This month against last month

**Power BI:** add two measures. They need the marked Date table from Lesson 3.1.

\`\`\`
Revenue last month = CALCULATE([Revenue], DATEADD('Date'[Date], -1, MONTH))
Change vs last month = DIVIDE([Revenue] - [Revenue last month], [Revenue last month])
\`\`\`

**CALCULATE** works out a measure under changed filters; **DATEADD** shifts the selected dates back one month. With December selected, Revenue last month is **₦4,083,500** (November) and Change vs last month is **+37.5%**. Format it as a percentage and add it below the Revenue card, or use the card's reference label.

**Data Studio:** select the revenue scorecard. In the Setup panel set **Default date range** to the report's date range and **Comparison date range** to **Previous period**. With 1–31 December selected, the scorecard shows the change against 1–30 November: **▲ 37.5%**.

![December compared with November: revenue 5,613,000 naira against 4,083,500, up 37.5 percent; orders 297 against 221, up 76; average order 18,899 naira against 18,477, up 422 naira.](/lesson-images/dashboards/time-compare.svg)

Be careful with month-on-month comparisons: December is always busy for a retailer, so +37.5% partly reflects the season. Comparing with the same month last year is fairer, once you have two years of data. Say which comparison you're using in the card's label.

#### 3. Colour that flags problems

Readers should spot a missed target without reading every number. Use **conditional formatting**:

- **Power BI:** in a table of branches with **Target achieved**, open the column's menu in the Visualizations pane, choose **Conditional formatting → Background color**, then **Format style: Rules**: if value is less than 1, red; if greater than or equal to 1, green.
- **Data Studio:** select the table, then in the **Style** panel choose **Conditional formatting → Add**, with a rule such as "Target achieved less than 1 → red background".

Switch the month to **November** and the formatting earns its place: **Lekki** (99.2%) and **Wuse** (98.7%) turn red, while Ikeja (124.9%) and Yaba (100.6%) stay green.

![November target achieved by branch, with misses flagged: Ikeja 124.9 percent and Yaba 100.6 percent met their targets; Lekki at 99.2 percent and Wuse at 98.7 percent missed and are highlighted in red.](/lesson-images/dashboards/november-flags.svg)

Red and green alone are hard to tell apart for about 1 in 12 men, who have red-green colour blindness. Add a second signal: an icon (✔ or ✖), a bold font, or the words "Missed" and "Met". Lesson 6.1 covers this.

#### A real example

Mrs Bello looks at November: "Lekki at 99.2%? That's nearly there." Chidi agrees, but notes that Lekki was also the lowest branch in December, at 100.6%. Two months just around target is worth a conversation with the Lekki manager. The colours started the conversation; the numbers made it specific.

#### Your turn

1. Add the Target achieved card and a branch bar chart with a 100% line. Check December: 115.5% overall.
2. Create Revenue last month and Change vs last month (Power BI) or a Previous period comparison (Data Studio). Check: +37.5% for December.
3. Add a branch table with conditional formatting on Target achieved, then switch to November. Which branches turn red?
4. In Data Studio, build the sales–targets blend and check the December figures match Power BI.

#### Official pages

- [DAX: CALCULATE function](https://learn.microsoft.com/en-us/dax/calculate-function-dax)
- [DAX: DATEADD function](https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
- [Power BI: Conditional table formatting](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)
- [Data Studio: Create, edit and manage blends](https://docs.cloud.google.com/data-studio/create-edit-and-manage-blends)
- [Data Studio: Set report date ranges](https://docs.cloud.google.com/data-studio/set-report-date-ranges)
- [Data Studio: Comparison metrics](https://docs.cloud.google.com/data-studio/add-comparison-metrics-and-running-totals)
- [Data Studio: Conditional formatting rules](https://docs.cloud.google.com/data-studio/use-conditional-formatting-rules)`,
          lecture_notes: `#### Key points
- Show headline numbers with a target and with a time comparison.
- Target achieved = Revenue ÷ Target; December was 115.5%, and every branch beat its target.
- In Data Studio, blend sales and targets on branch and month; each table is grouped before joining.
- Power BI: CALCULATE with DATEADD gives last month’s revenue; December was +37.5% on November.
- Month-on-month changes include seasonal effects; same month last year is fairer when you have it.
- Conditional formatting flags misses (Lekki and Wuse in November); add icons or words as well as colour.

#### Words to know
- **CALCULATE:** a DAX function that evaluates a measure under changed filters.
- **DATEADD:** a DAX function that shifts dates by a number of days, months or years.
- **Comparison date range:** Data Studio’s setting for comparing with a previous period.
- **Conditional formatting:** colours or icons that change according to a value.
- **Constant line:** a fixed reference line on a chart, such as 100% of target.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_05_03',
          section_id: 'sec_dsh_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of filters, targets and comparisons.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_25',
              lesson_id: 'les_dsh_05_03',
              question: 'What does cross-filtering mean on a dashboard?',
              options: [
                'Two people can filter the same dashboard at once without affecting each other',
                'Filters are copied from one report to another report in the same workspace',
                'Selecting part of one chart filters the other charts',
                'Charts are drawn with crossing lines',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_26',
              lesson_id: 'les_dsh_05_03',
              question: 'In Power BI, how do you stop a month slicer from filtering the trend chart?',
              options: [
                'Delete the Date table from the model so that months can no longer be filtered',
                'Use Edit interactions and set that chart to None',
                'Rename the Month column',
                'Change the slicer into a pie chart, because pie charts never filter other visuals',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_27',
              lesson_id: 'les_dsh_05_03',
              question: 'What does Revenue last month = CALCULATE([Revenue], DATEADD(\'Date\'[Date], -1, MONTH)) return when December is selected?',
              options: [
                'December’s revenue minus one naira',
                'November’s revenue: ₦4,083,500',
                'The revenue of every month except December',
                'The average revenue of all twelve months',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_28',
              lesson_id: 'les_dsh_05_03',
              question: 'Why should you mention the season when showing December’s +37.5% on November?',
              options: [
                'December is usually busy for retailers, so part of the rise is seasonal',
                'Because percentage changes above 30% are never allowed on a professional dashboard of any kind',
                'Because November always has the same revenue as December, so the rise must be a mistake',
                'Because DAX can’t compare months next to each other',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_29',
              lesson_id: 'les_dsh_05_03',
              question: 'In a Data Studio blend of sales and targets, why don’t targets get counted once per order?',
              options: [
                'Targets are always divided by the number of orders in the month before they are shown',
                'Data Studio deletes duplicate orders automatically whenever two tables are blended together',
                'Each table is grouped by the join keys before the join',
                'Blends only show each table’s first row',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_30',
              lesson_id: 'les_dsh_05_03',
              question: 'Why add icons or words to red and green target formatting?',
              options: [
                'Both tools require an icon on every table before the report can be shared',
                'Icons make the report’s file size smaller, so it downloads faster on phones',
                'Words always load faster than colours',
                'About 1 in 12 men can’t easily tell red from green',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_06',
      course_id: 'crs_dashboards_61',
      title: 'Module 6: Design, sharing and AI',
      position: 7,
      lessons: [
        {
          id: 'les_dsh_06_01',
          section_id: 'sec_dsh_06',
          title: '6.1 Designing for busy readers',
          type: 'article',
          summary: 'Layout, colour, themes, accessibility, alt text and phone layouts.',
          implementation_tip: 'Design for the busiest reader on the smallest screen.',
          content: `### Designing for busy readers

Mrs Bello looks at the dashboard on a laptop on Monday morning, and on her phone in traffic. A good design lets her understand it in five seconds on either. In this lesson you'll arrange the page, use colour carefully, design for readers with low vision or colour blindness, and make a phone layout.

#### 1. Layout: important things first

![The reading path on a dashboard: eyes start top left with the title and filters, move across the KPI cards, then down to the trend chart and the comparison chart, and finally to the details table.](/lesson-images/dashboards/reading-path.svg)

- **Top left is prime space.** Put the title, filters and the most important KPI there.
- **Group related visuals** and line them up on a grid. Equal sizes and equal gaps look calm and organised.
- **One page, one purpose.** If you need more than about six visuals, make a second page, such as "Products", and link to it.
- **Leave white space.** Crowded pages are slower to read, not faster.

#### 2. Colour with a purpose

- **Use one main colour** for normal data, such as blue bars.
- **Use one highlight colour** to draw attention, for example orange for the selected branch or red for a missed target. If everything is highlighted, nothing is.
- **Use the same colour for the same thing everywhere.** If Wuse is gold in one chart, it should be gold in every chart.
- **Use a theme.** Both tools have themes that set colours and fonts for the whole report: **View → Themes** in Power BI, and **Theme and layout** in Data Studio. A theme keeps colours consistent without formatting each visual.

#### 3. Accessible design

About 1 in 12 men and 1 in 200 women have some colour blindness, and many readers have low vision or use screen readers.

![Accessible dashboard design: do not rely on colour alone, add icons or words; keep text contrast high; use readable font sizes of at least 12 points; add alt text to visuals; keep a logical tab order; test with the tools’ accessibility checks.](/lesson-images/dashboards/accessible-design.svg)

- **Never use colour alone.** Add icons, labels such as "Met" or "Missed", or patterns.
- **Keep contrast strong.** Dark text on a light background; avoid grey on grey.
- **Make text big enough.** Card values large, labels at least 12 point.
- **Add alt text.** In Power BI, select a visual and add **Alt text** in the format pane's **General** section; screen readers read it aloud. Describe what the visual shows, such as "Revenue by month, rising from ₦1.8m in January to ₦5.6m in December".
- **Check the tab order.** Power BI's **View → Selection** pane sets the order in which keyboard users move between visuals.

#### 4. Phone layouts

- **Power BI:** select **View → Mobile layout**. Drag the visuals you want onto the phone-shaped canvas, usually the KPI cards and one or two charts, stacked vertically. The Power BI mobile app uses this layout on phones.
- **Data Studio:** when creating a report, you can choose a **Responsive** layout, which arranges charts into sections that reflow on small screens. Existing "freeform" reports keep their fixed layout, so test them on a phone.

A phone layout is a chance to cut: which three things does Mrs Bello need in traffic? Revenue, target achieved and the branch bars.

#### A real example

Chidi's first design used red, amber and green for every branch. A branch manager who is colour-blind said all four looked "brown and grey". Chidi kept the colours but added ✔ and ✖ and the words "Met" and "Missed" next to each percentage. The manager could read it at once, and so could everyone else, faster.

#### Your turn

1. Rearrange your page: title and filters top left, cards in a row, then the trend and comparison.
2. Apply a theme and choose one main colour and one highlight colour.
3. Add icons or words to your target formatting, and alt text to every visual (Power BI).
4. Create a phone layout with three visuals, or check your Data Studio report on a phone.

#### Official pages

- [Power BI: Accessibility overview](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-overview)
- [Power BI: Report themes](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
- [Power BI: Mobile-optimised reports](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-create-mobile-optimized-report-about)
- [Data Studio: Themes](https://docs.cloud.google.com/data-studio/themes)
- [Data Studio: Create a responsive report](https://docs.cloud.google.com/data-studio/create-a-responsive-report)`,
          lecture_notes: `#### Key points
- Put the most important things top left; group and align visuals; one purpose per page.
- Use one main colour, one highlight colour, and the same colour for the same thing everywhere; themes help.
- Never use colour alone: add icons or words. Keep contrast strong and text readable.
- Add alt text to visuals and check the tab order for keyboard and screen-reader users.
- Make a phone layout (Power BI) or a responsive report (Data Studio) with only the essentials.

#### Words to know
- **Theme:** saved colours and fonts applied to a whole report.
- **Alt text:** a written description of a visual for screen readers.
- **Contrast:** the difference in brightness between text and its background.
- **Mobile layout:** a separate phone-shaped arrangement of a Power BI report page.
- **Responsive report:** a Data Studio layout that reflows to fit different screen sizes.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_06_02',
          section_id: 'sec_dsh_06',
          title: '6.2 Sharing, refresh, security and AI',
          type: 'article',
          summary: 'Sharing in both tools, credentials, licences, Publish to web, refresh, row-level security and AI assistants.',
          implementation_tip: 'Never use Publish to web for business or personal data.',
          content: `### Sharing, refresh, security and AI

A dashboard on your laptop helps nobody. In this lesson you'll learn how to share in both tools, keep the data fresh, control who sees what, and use AI assistants without leaking data. This is also where the two tools differ most, especially on cost.

#### 1. Sharing in Data Studio

Data Studio shares like Google Docs. Select **Share**, then:

- **Invite people** by email or Google Group as **Viewer** or **Editor**. Editors need a Google account.
- **Link sharing:** let anyone in your organisation, or anyone on the web, view with the link, even without a Google account. Use this only for data that is safe to be public.
- **Schedule delivery:** **Share → Schedule delivery** emails the report to people on a schedule, for example every Monday at 7:00. Perfect for Mrs Bello.
- **Download as PDF:** a snapshot for printing or archiving.

**Data credentials** decide whose access is used to read the data. With **Owner's credentials**, viewers see the data through your access, even if they can't open the Google Sheet. That's convenient, but it means anyone who can open the report can see that data. With **Viewer's credentials**, each viewer needs their own access to the sheet.

#### 2. Sharing in Power BI

![How Power BI sharing works: build in Power BI Desktop, publish to the Power BI service with a work or school account, keep it in My workspace for yourself with a free licence, and share with colleagues using Power BI Pro licences for both people, unless the organisation has Premium or Fabric F64 capacity.](/lesson-images/dashboards/pbi-sharing.svg)

- **Publish:** select **Home → Publish** in Desktop. You must sign in with a **work or school account**; personal addresses such as Gmail or Hotmail aren't accepted.
- **Free licence:** you can publish to **My workspace** and view your own reports in the browser and the mobile app, but you can't share them with others.
- **Power BI Pro:** to share reports with colleagues, generally both you and the people you share with need a **Pro** (or Premium Per User) licence. The exception is content stored in a workspace on Premium or Microsoft Fabric **F64** or larger capacity, which free users can view.
- **Publish to web:** makes a report **public on the internet**: anyone with the link, or anyone who finds it embedded on a website, can see it without signing in, including detailed data behind the visuals. Microsoft's own page carries a warning. **Never use it for business or personal data.** Many organisations switch it off.

For small teams without Microsoft 365, this is why Data Studio is often the practical choice: sharing is free.

#### 3. Keeping data fresh

- **Data Studio + Google Sheets:** update the sheet, and the dashboard follows within the data freshness period (15 minutes by default).
- **Power BI Desktop:** select **Home → Refresh** to rerun the Power Query steps on the latest files.
- **Power BI service:** you can schedule refresh up to **8 times a day** on shared capacity (Pro), or up to 48 times a day on Premium or Fabric capacity. A file on your own laptop can't be reached on a schedule: keep it in OneDrive or SharePoint, or install Microsoft's on-premises data gateway.

Always show **when the data was last updated**, for example "Sales to 31 December 2026", so nobody makes decisions on stale numbers.

#### 4. Who sees what

- **Share the least you need.** Branch managers may need only their own branch; suppliers need nothing.
- **Row-level security (Power BI).** Roles can limit which rows a person sees, for example a role with the rule \`[branch] = "Ikeja"\` so the Ikeja manager sees only Ikeja. You create roles in Desktop with **Modeling → Manage roles** and assign people to them in the service.
- **Remove what nobody needs.** Don't load customer names or phone numbers into a dashboard about branch sales. Data that isn't there can't leak.
- **Follow the law.** Nigeria's Data Protection Act 2023, Kenya's Data Protection Act 2019 and the EU's GDPR all require you to protect personal data and use it only for its purpose.

#### 5. AI assistants

![Using AI with dashboards safely: describe columns rather than pasting real customer data; check every AI-written formula against known totals; know that Copilot in Power BI needs paid Fabric or Premium capacity and Gemini in Data Studio needs Data Studio Pro; keep a human responsible for the numbers.](/lesson-images/dashboards/ai-safely.svg)

- **Copilot in Power BI** can suggest report pages, summarise visuals and write DAX. It needs a paid Microsoft Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher); free licences and trials aren't supported, and admins can switch it off.
- **Gemini in Data Studio** can suggest calculated fields from plain English and add charts to Google Slides. It works with a **Data Studio Pro** subscription and some features are still in preview.
- **General chatbots** can explain DAX errors or suggest formulas. Describe your columns ("a sales table with date, branch, product, qty, revenue") and use made-up example rows. Never paste real customer data into a tool your organisation hasn't approved.

Whatever writes the formula, **check it against a number you know**: ₦35,256,500 for the year, ₦5,613,000 for December. AI can produce formulas that run without errors and still give the wrong answer.

#### A real example

Chidi publishes nothing to the web. They use Data Studio with **Viewer's credentials**, share the report with Mrs Bello and the four branch managers as **Viewers**, and schedule a PDF every Monday at 7:00. The sales sheet contains no customer names, only order IDs. For Power BI, Sunrise would need Pro licences for everyone, so they keep the Power BI version as Chidi's own analysis tool for now.

#### Your turn

1. In Data Studio, share your report with a friend as a Viewer, and set up a weekly scheduled delivery to yourself.
2. Open the data source and check which data credentials it uses. Would Viewer's credentials suit your data?
3. Read Microsoft's Publish to web warning (link below) and write one sentence explaining it to a manager.
4. Ask an AI assistant to write a DAX measure for "revenue for Ikeja only", then check its answer in Power BI (it should give ₦12,288,700 for the year).

#### Official pages

- [Data Studio: Ways to share your reports](https://docs.cloud.google.com/data-studio/ways-to-share-your-reports)
- [Data Studio: Schedule automatic delivery](https://docs.cloud.google.com/data-studio/schedule-automatic-report-delivery)
- [Data Studio: Data credentials](https://docs.cloud.google.com/data-studio/data-credentials-article)
- [Power BI: Sign up as an individual](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-self-service-signup-for-power-bi)
- [Power BI: Features by licence type](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type)
- [Power BI: Publish to web (read the warning)](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)
- [Power BI: Data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Row-level security with Power BI](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Copilot for Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction)
- [Gemini in Data Studio](https://docs.cloud.google.com/data-studio/gemini-overview)
- [About Data Studio Pro](https://docs.cloud.google.com/data-studio/about-pro)`,
          lecture_notes: `#### Key points
- Data Studio shares like Google Docs: viewers, editors, link sharing, scheduled email delivery and PDFs, all free.
- Owner’s credentials let viewers see data through your access; viewer’s credentials need each viewer’s own access.
- Power BI publishing needs a work or school account; sharing generally needs Pro licences for both people unless content is on Premium or F64 capacity.
- Publish to web makes a report public to anyone; never use it for business or personal data.
- Show when data was last updated; Power BI shared capacity allows 8 scheduled refreshes a day.
- Share the least you need, use row-level security, and leave out personal data you don’t need.
- Copilot needs paid Fabric or Premium capacity; Gemini in Data Studio needs Pro. Check every AI-written formula.

#### Words to know
- **Power BI service:** the online part of Power BI where reports are published and shared.
- **Power BI Pro:** the paid per-user licence for sharing and collaborating.
- **Publish to web:** a Power BI feature that makes a report public on the internet.
- **Row-level security (RLS):** rules that limit which rows each person can see.
- **Data credentials:** whose permission Data Studio uses to read the data.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_06_03',
          section_id: 'sec_dsh_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of design, sharing, security and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dsh_31',
              lesson_id: 'les_dsh_06_03',
              question: 'Where should the most important KPI usually go on a dashboard?',
              options: [
                'Top left, where readers start',
                'On a separate page that readers must click to',
                'Bottom right, so readers finish with it',
                'In the middle of a crowded group of charts',
              ],
              position: 1,
            },
            {
              id: 'q_dsh_32',
              lesson_id: 'les_dsh_06_03',
              question: 'What does Power BI’s Publish to web do?',
              options: [
                'Converts the report into a PDF',
                'Shares a report privately with named colleagues only, after each of them signs in with a work account',
                'Makes a report public: anyone with the link can see it without signing in',
                'Saves a backup copy of the report on your laptop so you can restore it if the original is lost',
              ],
              position: 2,
            },
            {
              id: 'q_dsh_33',
              lesson_id: 'les_dsh_06_03',
              question: 'What do you generally need to share a Power BI report with colleagues?',
              options: [
                'A Mac with Power BI Desktop',
                'Pro licences for you and them, unless the content is on Premium or F64 capacity',
                'Nothing at all: sharing is free for everyone who has installed Power BI Desktop on their computer',
                'A Google account for every person who will view it, linked to the company’s Google Workspace',
              ],
              position: 3,
            },
            {
              id: 'q_dsh_34',
              lesson_id: 'les_dsh_06_03',
              question: 'In Data Studio, what does Owner’s credentials mean?',
              options: [
                'Each viewer must sign in to the data source themselves before any of the charts will load',
                'Viewers see the data through the owner’s access, even without their own',
                'The data is copied to each viewer’s Drive',
                'Only the owner can ever open the report, even when it has been shared with other people',
              ],
              position: 4,
            },
            {
              id: 'q_dsh_35',
              lesson_id: 'les_dsh_06_03',
              question: 'What does row-level security in Power BI do?',
              options: [
                'Limits which rows each person can see, such as one branch',
                'Hides the row numbers in every table visual across the whole report',
                'Stops anyone adding new rows',
                'Encrypts the .pbix file so that nobody can open it without a password',
              ],
              position: 5,
            },
            {
              id: 'q_dsh_36',
              lesson_id: 'les_dsh_06_03',
              question: 'An AI assistant writes a DAX measure that runs without errors. What should you do next?',
              options: [
                'Delete your own measures and keep the AI’s',
                'Publish it straight away, since a measure with no errors must be correct',
                'Paste your full customer list into the chat so the AI can test it properly',
                'Check its result against a figure you already know',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dsh_07',
      course_id: 'crs_dashboards_61',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_dsh_07_01',
          section_id: 'sec_dsh_07',
          title: '7.1 Capstone: Sunrise’s Monday dashboard',
          type: 'article',
          summary: 'Build the complete dashboard, check every number and write a short note for the owner.',
          implementation_tip: 'Check the numbers at every step, not just at the end.',
          content: `### Capstone: Sunrise's Monday dashboard

Time to put it all together. You'll build Mrs Bello's complete Monday dashboard in Power BI or Data Studio (or both), check every number, and write a short note to go with it. Try each step yourself before reading the guidance.

![The capstone in six steps: load and tidy the four files, build the model and measures, add the KPI cards and charts, add filters and comparisons, design and check accessibility, then share and write a note.](/lesson-images/dashboards/capstone-steps.svg)

#### The brief

Mrs Bello wants one page she can open every Monday that answers:

1. How much did we sell in the chosen month, and how does it compare with the month before?
2. Did each branch hit its target?
3. Which products are driving sales?
4. How is each branch trending through the year?

It should open on **December 2026**, let her choose any month and any branch, work on her phone, and be safe to share with the four branch managers.

#### Step 1: Load and tidy

Load the four practice files. In Power BI, use Power Query to check types and trim text; in Data Studio, import them into one Google Sheet. Check: **2,023** sales rows, **6** products, **4** branches and **42** target rows (Wuse has targets only from July).

#### Step 2: Model and measures

**Power BI:** relationships from sales and targets to branches and Date, and from sales to products; a marked Date table with Month sorted by Month number. Measures: Revenue, Orders, Average order, Units, Target, Target achieved, Revenue last month and Change vs last month.

**Data Studio:** calculated fields Orders, Average order and month_key, and a blend of sales and targets on branch and month.

#### Step 3: Cards and charts

Four KPI cards (Revenue with change vs last month, Orders, Average order, Target achieved); revenue by month (line); target achieved by branch (bars with a 100% line); revenue by product (sorted bars); a branch table with conditional formatting.

#### Step 4: Filters and comparisons

A month slicer (or date range control) defaulting to December, and a branch slicer (or drop-down). Make the trend chart ignore the month filter, so it always shows the whole year.

#### Step 5: Check your numbers

![The finished Sunrise Monday dashboard for December 2026: revenue 5.61 million naira, up 37.5 percent on November; 297 orders; average order 18,899 naira; 115.5 percent of target. Revenue by month rises all year, and December target achieved by branch shows Wuse highest at 133 percent and Lekki lowest at 100.6 percent.](/lesson-images/dashboards/capstone-dash.svg)

With **December** and **all branches** selected, your dashboard should show:

| Check | Expected |
|---|---|
| Revenue | ₦5,613,000 |
| Change vs November | +37.5% (November: ₦4,083,500) |
| Orders | 297 |
| Average order | ₦18,899 |
| Target and achieved | ₦4,860,000; 115.5% |
| Branch targets | Wuse 133.0%, Yaba 120.6%, Ikeja 110.8%, Lekki 100.6% |
| Top product | Smartwatch, ₦1,215,000 |
| Switch to November | Lekki 99.2% and Wuse 98.7% flagged as missed |
| Clear all filters | ₦35,256,500 revenue; 105.5% of the ₦33,430,000 target |

If a number is off, work backwards: check the filter, then the measure, then the relationship, then the data.

#### Step 6: Design, share and write a note

Apply a theme; add icons or words to the target colours; add alt text; make a phone layout. Share it as a Viewer-only report (Data Studio) or keep it in My workspace (Power BI). Then write a three-line note for Mrs Bello, for example:

> **December 2026:** Revenue ₦5.61m, up 37.5% on November and 115.5% of target. Every branch beat its target; Wuse led at 133%, Lekki only just made it at 100.6% after missing in November. Smartwatches were the top product in their fourth month on sale. **Suggested action:** talk to the Lekki manager about January stock and staffing.

A dashboard shows the numbers; your note says what they mean and what to do.

#### Your turn

Build the dashboard, tick every row of the check table, and write your note. If you used only one tool, build the KPI cards in the other tool too, and compare the experience.

#### Official pages

- [Power BI: Get started with Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started)
- [Data Studio: Quick start guide](https://docs.cloud.google.com/data-studio/quick-start-guide)
- [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi)`,
          lecture_notes: `#### Key points
- The capstone brings together data, model, measures, visuals, filters, comparisons, design and sharing.
- December 2026: ₦5,613,000 revenue, +37.5% on November, 297 orders, ₦18,899 average order, 115.5% of target.
- Every branch beat its December target; Lekki and Wuse missed in November.
- When a number is wrong, check the filter, then the measure, then the relationship, then the data.
- A short written note turns the dashboard’s numbers into a decision.

#### Words to know
- **Brief:** a short description of what a dashboard must do and for whom.
- **Check table:** a list of known figures used to confirm a dashboard is correct.
- **Insight note:** a few lines explaining what the numbers mean and what to do.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dsh_07_02',
          section_id: 'sec_dsh_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The two tools side by side, quiet mistakes, trustworthy habits and how to prepare for the test.',
          implementation_tip: 'Retake any quiz where you scored less than 5 out of 5.',
          content: `### Review and final test preparation

You've planned, built, checked and shared a real dashboard in two tools. This lesson pulls the course together, lists the most common mistakes, and prepares you for the final test.

#### 1. The two tools side by side

![The same idea in both tools: a Power BI card is a Data Studio scorecard; a slicer is a control; a measure is a calculated field with an aggregation; a relationship is roughly a blend; Power Query tidies data in Power BI, while Data Studio relies on the source such as Google Sheets; publishing to the service compares with Share.](/lesson-images/dashboards/tool-terms.svg)

#### 2. Mistakes that give wrong answers quietly

- **Summing things that shouldn't be summed**, such as prices or percentages. Use an average or, better, a ratio of totals (Revenue ÷ Units).
- **Ratios as columns.** Averages and percentages belong in measures, calculated from totals.
- **Missing or wrong relationships.** The same number in every bar is the warning sign.
- **Hidden filters.** A visual-level filter that excludes something without saying so.
- **Unfair comparisons.** A part-year branch against full-year branches; December against November without mentioning the season.
- **Stale data.** No "last updated" date, or a schedule that stopped running.

#### 3. The habits that make dashboards trustworthy

![The dashboard improvement cycle: ask users what they need, build the smallest useful version, check every number, share it, watch how it is used, and improve it, then ask again.](/lesson-images/dashboards/review-cycle.svg)

- **Start from questions**, not from the data.
- **Write KPI definitions** and keep a table of known totals.
- **Check after every change.**
- **Design for the busiest reader**, on the smallest screen.
- **Share the least you need**, never publish private data to the web, and show when the data was updated.
- **Ask for feedback** after a few weeks. If nobody uses a chart, remove it.

#### 4. Preparing for the final test

The final test has **30 questions in 45 minutes**, and you need **21 correct (70%)** to pass. It covers all seven modules: planning and KPIs, getting data in, models and measures, choosing visuals, filters and comparisons, design, sharing and AI. Questions are practical: "Which visual…?", "What does this measure do…?", "What should you check first…?"

Before you start:

1. Reread the **Key points** at the end of each lesson.
2. Retake any module quiz where you scored less than 5 out of 5.
3. Make sure you can explain: dimensions and metrics; fact and lookup tables; measures and calculated columns; CALCULATE and DATEADD; blends; owner's and viewer's credentials; and Publish to web.

#### Where to go next

- [SQL for Beginners](/courses/sql-for-beginners): many company dashboards read straight from databases.
- [Python for Data Analysis](/courses/python-for-data-analysis): clean and prepare data before it reaches a dashboard.
- [Data Analysis with AI](/courses/data-analysis-with-ai): statistics traps and written reports.
- Microsoft's **PL-300: Power BI Data Analyst** certification, if you want a recognised Power BI qualification. Microsoft Learn has free training for it (link below).

#### Official pages

- [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi)
- [DAX overview](https://learn.microsoft.com/en-us/dax/dax-overview)
- [Data Studio: Welcome](https://docs.cloud.google.com/data-studio/welcome)`,
          lecture_notes: `#### Key points
- Card = scorecard, slicer = control, measure ≈ aggregated calculated field, relationship ≈ blend.
- Quiet mistakes: summing prices or percentages, ratios as columns, missing relationships, hidden filters, unfair comparisons, stale data.
- Trustworthy dashboards start from questions, have written KPI definitions and are checked after every change.
- The final test has 30 questions in 45 minutes; 21 correct to pass.

#### Words to know
- **PL-300:** Microsoft’s Power BI Data Analyst certification exam.
- **Feedback loop:** asking users how they use a dashboard and improving it.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
