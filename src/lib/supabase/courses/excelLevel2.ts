import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Excel and Google Sheets Level 2: Intermediate Skills. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const EXCEL_LEVEL2_COURSE: Course = {
  id: 'crs_excel_level2_67',
  instructor_id: 'usr_instructor_001',
  title: 'Excel and Google Sheets Level 2: Intermediate Skills',
  slug: 'excel-and-google-sheets-level-2',
  description: 'Take your spreadsheet skills to the next level. Turn data into Excel tables with structured references; use dynamic array functions such as FILTER, SORT and UNIQUE; write clearer formulas with LET and your own LAMBDA functions; do two-way and multi-condition lookups with INDEX, MATCH and XLOOKUP; build advanced pivot tables with grouping, calculated fields, slicers and timelines; summarise with GROUPBY and Google Sheets QUERY; clean and combine data with Power Query; add smart drop-downs, formula-based highlighting and formula auditing; answer what-if questions with Goal Seek, data tables and PMT; automate repeated work with macros, Office Scripts and Apps Script; and use AI helpers carefully. Follows Kemi at Sunrise Mobile Accessories through a quarter of sales, and ends with an interactive dashboard capstone and a 30-question final test. For people who have finished Level 1 or know the basics.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Build fast, reliable spreadsheets that filter, look up, summarise, forecast and update themselves.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Excel Tables & Structured References',
    'FILTER, SORT & UNIQUE',
    'LET & LAMBDA',
    'INDEX, MATCH & Two-Way Lookups',
    'Advanced Pivot Tables & Slicers',
    'GROUPBY & Google Sheets QUERY',
    'Power Query',
    'Data Validation & Formula Auditing',
    'Goal Seek, Data Tables & PMT',
    'Macros, Office Scripts & Apps Script',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/excel-and-google-sheets-level-2.svg',
  is_published: true,
  created_at: '2027-01-05T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_excel_level2_67',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_x2_00',
      course_id: 'crs_excel_level2_67',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_x2_00_00',
          section_id: 'sec_x2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, Kemi’s Q4 report, the practice files, what you need, quizzes and the final test.',
          implementation_tip: 'Download the three practice files before Module 1.',
          content: `### Welcome to Excel and Google Sheets Level 2

In Level 1 you learned the essentials: formulas, references, IF, XLOOKUP, SUMIFS, pivot tables, cleaning data and simple charts. That's enough to answer most everyday questions. **Level 2** is about doing it **faster, more reliably and with less copying and pasting**: formulas that produce whole tables at once, lookups in two directions, summaries that update themselves, data that cleans itself on refresh, and what-if answers for real decisions.

![From Level 1 to Level 2: one formula per cell becomes one formula per table; copy-and-paste summaries become summaries that update themselves; manual cleaning becomes repeatable cleaning; and single answers become what-if answers.](/lesson-images/excel-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Turn data into **Excel tables** and write formulas with **structured references** that grow with your data.
- Use **dynamic array** functions: **FILTER**, **SORT**, **SORTBY** and **UNIQUE**.
- Make long formulas readable with **LET**, and build your own reusable functions with **LAMBDA**.
- Look up values in **two directions** and with **several conditions**, using **INDEX**, **MATCH**, **XMATCH** and **XLOOKUP**.
- Build **advanced pivot tables** with grouping, calculated fields, "% of total", **slicers** and **timelines**.
- Summarise with formulas: **SUMIFS grids**, **GROUPBY** in Excel and **QUERY** in Google Sheets.
- Clean and combine data with **Power Query**, so next month takes one click.
- Add **smart drop-downs**, **formula-based highlighting** and **formula auditing**.
- Answer what-if questions with **Goal Seek**, **data tables** and the **PMT** loan function.
- Automate repeated work with **macros**, **Office Scripts** and **Google Apps Script**, and use **AI helpers** carefully.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Level 1 or the basics needed |
| **Length** | About 17 hours: 5 weeks at about 3 to 4 hours a week |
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

**What you should know first.** You should be comfortable with formulas, absolute references (\`$A$1\`), IF, XLOOKUP, SUMIFS, simple pivot tables and charts, as taught in [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets). If any of those feel shaky, a quick review of that course first will make this one much easier.

**A running example.** In Level 1 you followed *Kemi*, a made-up assistant at **Sunrise Mobile Accessories** in Lagos. Sunrise has grown: it opened a fourth branch in **Abuja** and started selling **smart watches**. Kemi is now responsible for the **October to December report** (the fourth quarter, or **Q4**), and every month her manager sets a **sales target** for each branch. You'll use the same three files Kemi uses, so you can check every answer against hers:

| File | What's in it |
|---|---|
| [sunrise-q4-orders.csv](/course-files/excel-and-google-sheets-level-2/sunrise-q4-orders.csv) | 60 orders: date, order number, branch, product, quantity and payment method |
| [sunrise-q4-products.csv](/course-files/excel-and-google-sheets-level-2/sunrise-q4-products.csv) | 6 products with their category, selling price and cost |
| [sunrise-q4-targets.csv](/course-files/excel-and-google-sheets-level-2/sunrise-q4-targets.csv) | Each branch's monthly sales target for October, November and December |

All names and numbers are made up for practice, and amounts are in naira (₦).

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Working like a pro** | Tables and structured references; dynamic arrays | About 2 hours 30 minutes |
| **2. Smarter formulas** | LET and LAMBDA; two-way and multi-condition lookups | About 2 hours 30 minutes |
| **3. Summaries** | Advanced pivot tables; GROUPBY and QUERY | About 2 hours 30 minutes |
| **4. Clean, reliable data** | Power Query; validation, highlighting and auditing | About 2 hours 30 minutes |
| **5. What-if and money** | Goal Seek and data tables; loans and PMT | About 2 hours 30 minutes |
| **6. Automation and AI** | Macros and scripts; AI helpers and safe sharing | About 2 hours 30 minutes |
| **7. Capstone and final test** | The Q4 interactive dashboard, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 4 hours |
| **Week 2** | Module 3 | 3 hours |
| **Week 3** | Modules 4 and 5 | 4 hours |
| **Week 4** | Module 6 | 3 hours |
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

- **Microsoft Excel** (Microsoft 365, Excel 2021 or later, or the free Excel for the web) **or Google Sheets** (free with a Google account). A few features need particular versions; each lesson says which, and gives the Google Sheets way too.
- **A computer** is best. Phones and tablets are fine for looking, but awkward for building.
- **Optional:** an AI helper in your spreadsheet, such as Copilot in Excel or Gemini in Google Sheets, used as explained in Module 6.

> **Free route:** Everything in this course can be done for free with Google Sheets or Excel for the web. Power Query and recorded macros need the desktop version of Excel; the lessons show free alternatives for both.

#### 6. Related ReactJav courses

- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets): Level 1, if you need a refresher.
- [SQL for Beginners](/courses/sql-for-beginners): the next step when your data outgrows a spreadsheet.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): share live dashboards with your team.
- [Python for Data Analysis](/courses/python-for-data-analysis): analyse much larger files with code.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about faster, more reliable spreadsheets: whole-table formulas, two-way lookups, self-updating summaries, repeatable cleaning and what-if answers.
- You need the Level 1 skills first: formulas, $ references, IF, XLOOKUP, SUMIFS, simple pivots and charts.
- The running example is Kemi's Q4 report for Sunrise Mobile Accessories, with four branches and monthly targets.
- Everything can be done free in Google Sheets or Excel for the web; a few desktop Excel features have free alternatives.

#### Words to know
- **Q4:** the fourth quarter of the year, October to December.
- **Target:** the sales amount a branch is expected to reach in a month.
- **Dynamic array:** a formula that returns many values, which "spill" into the cells below and beside it.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_x2_00_01',
          section_id: 'sec_x2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_pre_1',
              lesson_id: 'les_x2_00_01',
              question: 'What does the FILTER function return?',
              options: [
                'A chart built from the data',
                'Only the first row of the table',
                'The total of every number in the chosen column',
                'Only the rows that meet your conditions',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_x2_pre_2',
              lesson_id: 'les_x2_00_01',
              question: 'In an Excel table called Orders, what does Orders[Qty] refer to?',
              options: [
                'The quantity of one order',
                'A separate sheet in the workbook called Qty',
                'Cell Q1 on the Orders sheet only',
                'The whole Qty column of the table',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_x2_pre_3',
              lesson_id: 'les_x2_00_01',
              question: 'What does LET let you do in a formula?',
              options: [
                'Change the font',
                'Lock the cell so nobody can edit it',
                'Give names to values and reuse them',
                'Send the file to a colleague',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_x2_pre_4',
              lesson_id: 'les_x2_00_01',
              question: 'A two-way lookup finds a value using:',
              options: [
                'A row label and a column label together',
                'Two different workbooks that are open together',
                'Two charts',
                'Two passwords',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_x2_pre_5',
              lesson_id: 'les_x2_00_01',
              question: 'What does a slicer do in a pivot table?',
              options: [
                'Deletes the rows you click on permanently',
                'Filters it with clickable buttons',
                'Prints the report',
                'Splits the file into two',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_x2_pre_6',
              lesson_id: 'les_x2_00_01',
              question: 'What is Power Query mainly used for?',
              options: [
                'Drawing pictures and diagrams',
                'Importing, cleaning and combining data with repeatable steps',
                'Checking spelling',
                'Writing and sending emails to customers from a contact list in Outlook',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_x2_pre_7',
              lesson_id: 'les_x2_00_01',
              question: 'Goal Seek works backwards to find:',
              options: [
                'The input needed to reach a result you choose',
                'A missing sheet',
                'The oldest workbook saved anywhere on your computer',
                'The author of a workbook',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_x2_pre_8',
              lesson_id: 'les_x2_00_01',
              question: 'What should you do before running a macro from a file someone emailed you?',
              options: [
                'Rename it to .txt',
                'Run it straight away, since emailed files are always scanned first',
                'Check that you trust the file and the sender',
                'Forward it to everyone',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_01',
      course_id: 'crs_excel_level2_67',
      title: 'Module 1: Working like a pro',
      position: 2,
      lessons: [
        {
          id: 'les_x2_01_01',
          section_id: 'sec_x2_01',
          title: '1.1 Tables, structured references and named ranges',
          type: 'article',
          summary: 'Importing the files, Excel tables, calculated columns, whole-column formulas and named ranges.',
          implementation_tip: 'Check your totals: ₦843,000 sales and ₦352,300 profit.',
          content: `### Tables, structured references and named ranges

Kemi's first job each quarter is to set up the workbook. In Level 1 she worked with plain ranges like \`A2:F40\`. The trouble with plain ranges is that they don't grow: add a new row at the bottom and half her formulas miss it. In this lesson she sets up the Q4 workbook the Level 2 way.

#### 1. Bring in the three files

Download the three practice files from the guide.

**In Excel:** open a blank workbook. On the **Data** tab choose **From Text/CSV**, pick \`sunrise-q4-orders.csv\` and click **Load**. Do the same for the products and targets files. Each one arrives on its own sheet. Rename the sheets **Orders**, **Products** and **Targets**.

**In Google Sheets:** create a blank spreadsheet, then **File, Import, Upload**, choose a file and pick **Insert new sheet(s)**. Repeat for the other two files and rename the tabs **Orders**, **Products** and **Targets**.

Check the **Date** column. If the dates sit on the left of the cells, they came in as text; fix them as in the Level 1 dates lesson before you go on.

#### 2. Turn each range into a table

Click anywhere in the orders data and press **Ctrl+T** (Cmd+T on a Mac), make sure **My table has headers** is ticked, and click **OK**. Then, on the **Table Design** tab, change the **Table Name** box to \`Orders\`. Do the same for the other two sheets, naming them \`Products\` and \`Targets\`.

![A plain range compared with an Excel table. A plain range: formulas use addresses like E2:E61 that stop where the data stopped; new rows are easily missed. An Excel table: it has a name, Orders; formulas use column names such as Orders[Qty]; it grows automatically when you add rows, and formulas and formatting follow.](/lesson-images/excel-level-2/range-vs-table.svg)

A **table** is a range that Excel treats as one object. It has a name, its columns have names, and it **grows** when you add rows. Formulas, formatting and charts that use it grow with it.

**In Google Sheets:** select the data and choose **Format, Convert to table**. Google Sheets tables have names and named columns too, and you can use references such as \`Orders[Qty]\` in formulas. If your version doesn't offer tables, use **named ranges** (section 5) instead.

#### 3. Add calculated columns with structured references

The orders file has no prices, only product names. Kemi adds the price from the Products table with the XLOOKUP you learned in Level 1. In the first empty column to the right of the Orders table, she types the header **Price**, and in the cell below:

\`\`\`
=XLOOKUP([@Product], Products[Product], Products[Price])
\`\`\`

Press **Enter** and the formula **fills the whole column by itself**. That's a **calculated column**.

The \`[@Product]\` part is a **structured reference**. Read it as "the Product in **this row**". \`Products[Product]\` means "the whole Product column of the Products table". There are no cell addresses to get wrong, and nothing to copy down.

![The Orders table after adding two calculated columns. The selected Total cell shows the formula =[@Qty]*[@Price], which multiplies the quantity and price in its own row. The first rows read: Q-2001, Ikeja, Fast charger, 1, 8,000, 8,000; Q-2002, Ikeja, Phone case, 2, 3,500, 7,000.](/lesson-images/excel-level-2/calculated-column.svg)

Now add four more columns the same way:

| Header | Formula | What it gives |
|---|---|---|
| **Total** | \`=[@Qty]*[@Price]\` | The value of the order |
| **Cost** | \`=[@Qty]*XLOOKUP([@Product], Products[Product], Products[Cost])\` | What Sunrise paid for the items |
| **Profit** | \`=[@Total]-[@Cost]\` | Total minus cost |
| **Month** | \`=TEXT([@Date], "mmm")\` | Oct, Nov or Dec, for grouping |

When you're done, the Orders table has columns from Date to Month. Check two numbers before you go on: the **Total** column should add up to **₦843,000**, and the **Profit** column to **₦352,300**. If yours differ, look for a product name that didn't match (an \`#N/A\` in the Price column).

#### 4. Using whole columns in formulas

Structured references make summary formulas short and readable:

| Question | Formula | Answer |
|---|---|---|
| How many orders? | \`=ROWS(Orders)\` | 60 |
| Total sales? | \`=SUM(Orders[Total])\` | ₦843,000 |
| Profit margin? | \`=SUM(Orders[Profit])/SUM(Orders[Total])\` | 41.8% |
| Average order value? | \`=AVERAGE(Orders[Total])\` | ₦14,050 |
| December sales? | \`=SUMIFS(Orders[Total], Orders[Month], "Dec")\` | ₦399,000 |

The best part: when January's orders are pasted under the table, it grows, and **every one of these formulas includes the new rows** with no editing.

#### 5. Named ranges for single values

Some values aren't tables at all, like the **VAT rate** or a **delivery charge**. Give them a name instead of an address. Click the cell, type a name such as \`VatRate\` in the **Name Box** (left of the formula bar) and press Enter. Now \`=SUM(Orders[Total])*VatRate\` reads like a sentence, and if the rate changes you update one cell.

In Google Sheets, use **Data, Named ranges**.

| Good names | Poor names |
|---|---|
| \`VatRate\`, \`DeliveryFee\`, \`Orders\` | \`x\`, \`Sheet1Range\`, \`Data2\` |

Names can't contain spaces, and they shouldn't look like cell addresses (\`Q4\` is a cell, so it can't be a name).

#### 6. Your turn

1. Set up the three tables and the five calculated columns. Check the totals: **₦843,000** sales and **₦352,300** profit.
2. Write formulas for: the number of Abuja orders (**12**) and the total of all Transfer payments (**₦364,000**).
3. Paste a made-up order at the bottom of the table. Watch the totals change, then press **Ctrl+Z** to undo.

#### 7. Learn more

- [Microsoft: overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c)
- [Microsoft: using structured references with Excel tables](https://support.microsoft.com/en-us/office/using-structured-references-with-excel-tables-f5ed2452-2337-4f71-bed3-c8ae6d2b276e)
- [Microsoft: define and use names in formulas](https://support.microsoft.com/en-us/office/define-and-use-names-in-formulas-4d0f13ac-53b7-422e-afd2-abd7ff379c64)`,
          lecture_notes: `#### Key points
- A table (Ctrl+T) has a name, named columns, and grows when you add rows; formulas that use it grow too.
- [@Product] means "the Product in this row"; Products[Product] means the whole column.
- A formula typed once in a table column fills every row: a calculated column.
- The Q4 Orders table totals ₦843,000 in sales and ₦352,300 in profit (41.8% margin).
- Named ranges give single values, such as a VAT rate, a readable name.

#### Words to know
- **Table:** a named range that grows, with named columns.
- **Structured reference:** a reference that uses table and column names, such as Orders[Qty].
- **Calculated column:** a table column where one formula fills every row.
- **Named range:** a name given to a cell or range, such as VatRate.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_x2_01_02',
          section_id: 'sec_x2_01',
          title: '1.2 Dynamic arrays: FILTER, SORT, SORTBY and UNIQUE',
          type: 'article',
          summary: 'Spills and #SPILL!, UNIQUE, FILTER with AND and OR, SORT and SORTBY, and combining them.',
          implementation_tip: 'Multiply FILTER conditions for AND; add them for OR.',
          content: `### Dynamic arrays: FILTER, SORT, SORTBY and UNIQUE

Kemi's manager often asks for "just the Abuja orders from December" or "a list of every product we sold". In Level 1 she'd use a filter, then copy and paste the result somewhere else. The copy goes out of date the moment a new order arrives. **Dynamic array** functions give her live answers instead.

#### 1. One formula, many results: the spill

A normal formula returns one value into one cell. A **dynamic array** formula can return a whole list or table. You type it in **one cell**, and the results **spill** into the cells below and to the right.

![A spill: the UNIQUE formula is typed only in cell M2, and its results fill M2 to M5 automatically: Ikeja, Yaba, Lekki and Abuja. A blue border marks the spill range. If any cell in the way already has something in it, the formula shows #SPILL! instead.](/lesson-images/excel-level-2/spill.svg)

Things to know about spills:

- Only the **first cell** holds the formula. Click a cell lower down and the formula bar shows it greyed out.
- If something is **in the way**, you get a \`#SPILL!\` error. Clear the cells and it spills again.
- You can refer to a whole spill with \`#\`: if the UNIQUE formula is in M2, then \`=COUNTA(M2#)\` counts everything it returned (4).
- Spills **can't go inside a table**. Put dynamic array formulas on a separate sheet, such as **Report**.

**Which versions?** Dynamic arrays work in Excel for Microsoft 365, Excel 2021 and later, and Excel for the web. Google Sheets has had array results for years, and has FILTER, SORT and UNIQUE too.

#### 2. UNIQUE: a list without repeats

\`=UNIQUE(Orders[Branch])\` lists each branch once, in the order they first appear: **Ikeja, Yaba, Lekki, Abuja**. \`=UNIQUE(Orders[Product])\` lists the 6 products. Wrap it in SORT for alphabetical order: \`=SORT(UNIQUE(Orders[Product]))\`.

To count how many different products were sold: \`=COUNTA(UNIQUE(Orders[Product]))\` gives **6**.

#### 3. FILTER: only the rows you want

\`\`\`
=FILTER(Orders, Orders[Branch]="Abuja")
\`\`\`

returns every Abuja order: **12 rows**, with all the columns, live. Add a new Abuja order and it appears.

**Several conditions.** Multiply the conditions for **AND**, and add them for **OR**:

| You want | Formula |
|---|---|
| Abuja **and** December | \`=FILTER(Orders, (Orders[Branch]="Abuja")*(Orders[Month]="Dec"))\` |
| Abuja **or** Yaba | \`=FILTER(Orders, (Orders[Branch]="Abuja")+(Orders[Branch]="Yaba"))\` |
| Orders of ₦20,000 or more | \`=FILTER(Orders, Orders[Total]>=20000)\` |

Why multiply? Each condition gives TRUE or FALSE for every row, which count as 1 and 0. 1 × 1 = 1 only when **both** are true. With addition, the result is at least 1 if **either** is true.

![The FILTER result for Abuja in December: 5 orders, for a fast charger, earbuds, two power banks, two phone cases and three fast chargers, adding up to ₦81,000.](/lesson-images/excel-level-2/filter-abuja-dec.svg)

The Abuja December result has **5 orders** totalling **₦81,000**. Check it with \`=SUM(FILTER(Orders[Total], (Orders[Branch]="Abuja")*(Orders[Month]="Dec")))\`.

**When nothing matches**, FILTER shows \`#CALC!\`. Give it a friendly message as the third argument: \`=FILTER(Orders, Orders[Branch]="Kano", "No orders")\`.

There are **16** orders of ₦20,000 or more. Count them with \`=ROWS(FILTER(Orders, Orders[Total]>=20000))\`.

#### 4. SORT and SORTBY

\`SORT\` puts a range in order by one of its own columns. \`SORTBY\` sorts by **any** range, even one you don't show.

| You want | Formula |
|---|---|
| Products A to Z | \`=SORT(Products)\` |
| Orders by Total, biggest first | \`=SORT(Orders, 8, -1)\` (Total is the 8th column; -1 means largest first) |
| Order numbers and totals, biggest first | \`=SORTBY(Orders[[Order]], Orders[Total], -1)\` |

Counting columns is fragile: if someone inserts a column, \`8\` points at the wrong one. \`SORTBY\` uses a column name instead, so it's safer.

The three biggest orders are all **₦50,000** (two smart watches each): **Q-2017 (Lekki, 2 × Smart watch, ₦50,000)**, **Q-2025 (Lekki, 2 × Smart watch, ₦50,000)** and **Q-2042 (Yaba, 2 × Smart watch, ₦50,000)**. When values tie, SORT and SORTBY keep the original order. To show only the top three, Excel for Microsoft 365 has \`TAKE\`: \`=TAKE(SORTBY(Orders, Orders[Total], -1), 3)\`.

**In Google Sheets:** SORT can sort by a column number or by another range: \`=SORT(A2:K61, H2:H61, FALSE)\`. There's no SORTBY.

#### 5. Combining them

Dynamic array functions nest well. "The Abuja orders, biggest first":

\`\`\`
=SORTBY(FILTER(Orders, Orders[Branch]="Abuja"), FILTER(Orders[Total], Orders[Branch]="Abuja"), -1)
\`\`\`

That's long and repeats the condition. In Module 2 you'll make formulas like this much shorter with LET.

#### 6. Your turn

1. On a new **Report** sheet, list the branches with UNIQUE and the products with SORT(UNIQUE(...)).
2. FILTER the December orders paid by Transfer. You should get **12 orders**, totalling **₦165,000**.
3. Show every order of ₦20,000 or more, biggest first. Count them: **16**.

#### 7. Learn more

- [Microsoft: dynamic array formulas and spilled ranges](https://support.microsoft.com/en-us/office/dynamic-array-formulas-and-spilled-array-behavior-205c6b06-03ba-4151-89a1-87a7eb36e531)
- [Microsoft: FILTER function](https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759)
- [Microsoft: UNIQUE function](https://support.microsoft.com/en-us/office/unique-function-c5ab87fd-30a3-4ce9-9d1a-40204fb85e1e)
- [Microsoft: SORTBY function](https://support.microsoft.com/en-us/office/sortby-function-cd2d7a62-1b93-435c-b561-d6a35134f28f)
- [Microsoft: how to correct a #SPILL! error](https://support.microsoft.com/en-us/office/how-to-correct-a-spill-error-ffe0f555-b479-4a17-a6e2-ef9cc9ad4023)
- [Google: FILTER function](https://support.google.com/docs/answer/3093197)
- [Google: SORT function](https://support.google.com/docs/answer/3093150)`,
          lecture_notes: `#### Key points
- Dynamic array formulas are typed in one cell and spill results into the cells around it.
- #SPILL! means something is in the way; spills can't go inside a table.
- UNIQUE removes repeats; FILTER returns matching rows, live; SORT and SORTBY put results in order.
- In FILTER, multiply conditions for AND and add them for OR.
- Abuja in December: 5 orders, ₦81,000.

#### Words to know
- **Spill:** the results of a dynamic array formula filling nearby cells.
- **Spill range:** all the cells a spill fills; refer to it with #, as in M2#.
- **#CALC!:** the error FILTER shows when nothing matches, unless you give a message.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_x2_01_03',
          section_id: 'sec_x2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of tables and dynamic arrays.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_01',
              lesson_id: 'les_x2_01_03',
              question: 'What happens when you add a new row at the bottom of an Excel table?',
              options: [
                'The table grows and formulas using it include the new row',
                'The new row is left out of every formula until you edit them all by hand',
                'The table is split into two tables',
                'Excel deletes the row',
              ],
              position: 1,
            },
            {
              id: 'q_x2_02',
              lesson_id: 'les_x2_01_03',
              question: 'In a table, what does [@Qty] mean?',
              options: [
                'The largest quantity in the table',
                'The total of the whole Qty column',
                'Cell Q1',
                'The Qty value in the same row',
              ],
              position: 2,
            },
            {
              id: 'q_x2_03',
              lesson_id: 'les_x2_01_03',
              question: 'Which formula totals the Total column of the Orders table?',
              options: [
                '=SUM(Orders@Total:End)',
                '=SUM(Total:Orders)',
                '=TOTAL(Orders)',
                '=SUM(Orders[Total])',
              ],
              position: 3,
            },
            {
              id: 'q_x2_04',
              lesson_id: 'les_x2_01_03',
              question: 'Why can’t Q4 be used as a name for a named range?',
              options: [
                'Names must be numbers',
                'It looks like a cell address',
                'It is too short to be allowed',
                'Q is a reserved letter',
              ],
              position: 4,
            },
            {
              id: 'q_x2_05',
              lesson_id: 'les_x2_01_03',
              question: 'What does #SPILL! mean?',
              options: [
                'The formula has a typing mistake',
                'The workbook needs saving',
                'Something is in the way of the formula’s results',
                'The workbook is too large to open on this computer',
              ],
              position: 5,
            },
            {
              id: 'q_x2_06',
              lesson_id: 'les_x2_01_03',
              question: 'In FILTER, how do you require two conditions to both be true?',
              options: [
                'Multiply them: (cond1)*(cond2)',
                'Add them: (cond1)+(cond2)',
                'Put them in two separate FILTERs side by side',
                'Join them with &',
              ],
              position: 6,
            },
            {
              id: 'q_x2_07',
              lesson_id: 'les_x2_01_03',
              question: 'What does =UNIQUE(Orders[Branch]) return?',
              options: [
                'The first order only',
                'Every branch name, with repeats',
                'Each branch name once',
                'The number of orders per branch',
              ],
              position: 7,
            },
            {
              id: 'q_x2_08',
              lesson_id: 'les_x2_01_03',
              question: 'Why is SORTBY often safer than SORT(range, 8, -1)?',
              options: [
                'It also deletes duplicates',
                'It sorts by a named column instead of a column number',
                'It is always faster on any size of data, however large',
                'It works without any data',
              ],
              position: 8,
            },
            {
              id: 'q_x2_09',
              lesson_id: 'les_x2_01_03',
              question: 'If UNIQUE is in cell M2, what does M2# refer to?',
              options: [
                'The number sign character',
                'Only cell M2 itself',
                'Row 2 of every sheet in the whole workbook',
                'All the cells its results spilled into',
              ],
              position: 9,
            },
            {
              id: 'q_x2_10',
              lesson_id: 'les_x2_01_03',
              question: 'FILTER finds no matching rows and you gave no message. What appears?',
              options: [
                '#CALC!',
                '#N/A',
                'A blank sheet',
                '#SPILL!',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_02',
      course_id: 'crs_excel_level2_67',
      title: 'Module 2: Smarter formulas',
      position: 3,
      lessons: [
        {
          id: 'les_x2_02_01',
          section_id: 'sec_x2_02',
          title: '2.1 Clearer formulas with LET and LAMBDA',
          type: 'article',
          summary: 'Naming parts with LET, building your own functions with LAMBDA, and when not to.',
          implementation_tip: 'The last argument of LET is the result.',
          content: `### Clearer formulas with LET and LAMBDA

As Kemi's formulas grow, they get harder to read and check. The same piece appears three times; nobody else can follow it; and a small change means editing every copy. Two functions fix that: **LET** gives names to the parts of a formula, and **LAMBDA** turns a formula into your own reusable function.

#### 1. The problem: repeated pieces

Kemi wants a cell that shows Yaba's November attainment (actual sales divided by target) and a word, "Met" or "Missed". Without LET:

\`\`\`
=IF(SUMIFS(Orders[Total],Orders[Branch],"Yaba",Orders[Month],"Nov")>=30000,
   "Met "&TEXT(SUMIFS(Orders[Total],Orders[Branch],"Yaba",Orders[Month],"Nov")/30000,"0%"),
   "Missed "&TEXT(SUMIFS(Orders[Total],Orders[Branch],"Yaba",Orders[Month],"Nov")/30000,"0%"))
\`\`\`

The same SUMIFS appears three times. It's slow to read, and easy to change one copy and forget the others.

#### 2. LET: name the parts

\`LET\` lets you give names to values **inside** the formula, then use the names:

\`\`\`
=LET(
   actual, SUMIFS(Orders[Total], Orders[Branch], "Yaba", Orders[Month], "Nov"),
   target, 30000,
   att, actual / target,
   IF(att >= 1, "Met ", "Missed ") & TEXT(att, "0%")
)
\`\`\`

Read it top to bottom: *actual* is the SUMIFS, *target* is 30,000, *att* is one divided by the other, and the last line is the result. The answer is **Missed 48%**: Yaba sold ₦14,500 against a target of ₦30,000.

![How LET works, step by step: name the actual sales, name the target, work out attainment from the two names, then the last line gives the result, Missed 48%.](/lesson-images/excel-level-2/let-steps.svg)

Benefits of LET:

- **Readable:** each part has a meaningful name.
- **Faster:** each part is calculated **once**, however many times you use it.
- **Safer:** change the target in one place.

Tips: press **Alt+Enter** inside the formula bar to start a new line (Ctrl+Enter or Cmd+Enter in Google Sheets), so each name sits on its own line. Names must start with a letter and can't look like cell addresses.

#### 3. The long FILTER from Lesson 2, tidied

\`\`\`
=LET(
   rows, FILTER(Orders, Orders[Branch]="Abuja"),
   totals, FILTER(Orders[Total], Orders[Branch]="Abuja"),
   SORTBY(rows, totals, -1)
)
\`\`\`

Same result, and the condition is easy to change.

#### 4. LAMBDA: build your own function

Kemi works out profit margins in many places: \`(price - cost) / price\`. With **LAMBDA** she can give that formula a name and use it like a built-in function.

1. Write and test the LAMBDA in a cell. The values to try go in brackets at the end:
   \`\`\`
   =LAMBDA(price, cost, (price - cost) / price)(15000, 9500)
   \`\`\`
   This returns **36.7%**, the power bank's margin.
2. Open **Formulas, Name Manager, New**. Name it \`MARGIN\`, and in **Refers to** paste the LAMBDA **without** the test values: \`=LAMBDA(price, cost, (price - cost) / price)\`.
3. Now anyone can type \`=MARGIN(25000, 17000)\` (the smart watch: **32%**).

![Turning a formula into your own function: write the formula with named inputs, test it with sample values, save it in Name Manager as MARGIN, and then use MARGIN like any built-in function in any cell.](/lesson-images/excel-level-2/lambda-function.svg)

If Kemi later needs to change how margin is worked out, she edits it once in Name Manager, and every cell that uses \`MARGIN\` updates.

A second useful one, \`STATUS\`, for target checks:

\`\`\`
=LAMBDA(actual, target, IF(actual >= target, "Met", "Missed"))
\`\`\`

**Which versions?** LET works in Excel for Microsoft 365, Excel 2021 and later, and Excel for the web. LAMBDA needs Excel for Microsoft 365, Excel 2024 or Excel for the web. In **Google Sheets**, LET and LAMBDA both work, and you save your own functions with **Data, Named functions**.

#### 5. When not to use them

- Don't name things just because you can. A short formula like \`=B2*C2\` is already clear.
- Write a short **description** in Name Manager (or Named functions) for each LAMBDA, so others know what it does.
- Custom functions live **in that workbook**. Copying a formula to another file won't bring the function with it unless you copy the name too.

#### 6. Your turn

1. Write the LET formula for Yaba in November, and check you get **Missed 48%**. Change it to Ikeja in December: **Met 115%**.
2. Create \`MARGIN\` and use it on every product in the Products table. The screen protector should be the highest at **64%**.
3. Create \`STATUS\` and test it with Lekki in December (actual ₦101,500, target ₦120,000): **Missed**.

#### 7. Learn more

- [Microsoft: LET function](https://support.microsoft.com/en-us/office/let-function-34842dd8-b92b-4d3f-b325-b8b8f9908999)
- [Microsoft: LAMBDA function](https://support.microsoft.com/en-us/office/lambda-function-bd212d27-1cd1-4321-a34a-ccbf254b8b67)
- [Google: LET function](https://support.google.com/docs/answer/13190535)
- [Google: LAMBDA function](https://support.google.com/docs/answer/12508718)
- [Google: create and use named functions](https://support.google.com/docs/answer/12504534)`,
          lecture_notes: `#### Key points
- LET names the parts of a formula; each part is calculated once and used by name.
- The last argument of LET is the result.
- LAMBDA turns a formula into a function; save it in Name Manager (Excel) or Named functions (Google Sheets).
- MARGIN(price, cost) = (price - cost) / price; the power bank's margin is 36.7%.
- Yaba's November attainment is 48% (Missed).

#### Words to know
- **LET:** a function that names values inside a formula.
- **LAMBDA:** a function that creates your own reusable function.
- **Name Manager:** where Excel keeps names, including your LAMBDA functions.
- **Attainment:** actual sales divided by the target, shown as a percentage.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_02_02',
          section_id: 'sec_x2_02',
          title: '2.2 Two-way and multi-condition lookups',
          type: 'article',
          summary: 'INDEX and MATCH, XMATCH, nested XLOOKUP, several conditions, and a whole attainment grid.',
          implementation_tip: 'Watch the $ signs in mixed references.',
          content: `### Two-way and multi-condition lookups

In Level 1, XLOOKUP found one value in one list: "what's the price of a power bank?". Real questions are often harder: "what was **Lekki's** target in **November**?" needs a **row** (the branch) and a **column** (the month). And "how much did Lekki sell in November?" needs **two conditions** at once. This lesson covers both.

#### 1. The Targets table

![The Targets table with branches down the side and months across the top. The cell where the Lekki row meets the Nov column, ₦110,000, is highlighted, showing how a two-way lookup finds it.](/lesson-images/excel-level-2/targets-table.svg)

To find Lekki's November target, you need the cell where the **Lekki row** meets the **Nov column**: **₦110,000**.

#### 2. INDEX and MATCH

This pair has worked in every version of Excel and Google Sheets for decades, so you'll see it in many workbooks.

- \`MATCH(what, list, 0)\` tells you **the position** of a value in a list. \`=MATCH("Lekki", Targets[Branch], 0)\` gives **2**, because Lekki is second. The \`0\` means "exact match only".
- \`INDEX(range, row, column)\` returns **the value at a position**. \`=INDEX(Targets[[Oct]:[Dec]], 2, 2)\` gives the 2nd row, 2nd column: ₦110,000.

Put them together, with MATCH working out both positions:

\`\`\`
=INDEX(Targets[[Oct]:[Dec]],
       MATCH("Lekki", Targets[Branch], 0),
       MATCH("Nov", Targets[[#Headers],[Oct]:[Dec]], 0))
\`\`\`

Read it as: "in the Oct-to-Dec block, go to Lekki's row and November's column".

![How INDEX and MATCH work together: MATCH finds Lekki at position 2 in the branch list; a second MATCH finds Nov at position 2 in the month headers; INDEX returns the value at row 2, column 2 of the targets block: 110,000.](/lesson-images/excel-level-2/index-match.svg)

**XMATCH** is the modern version of MATCH (Excel for Microsoft 365 and 2021+): it does an exact match by default and can search from the bottom. \`=XMATCH("Lekki", Targets[Branch])\` also gives 2.

#### 3. Nested XLOOKUP

With XLOOKUP you can do the same in a way many people find easier to read. The **inner** XLOOKUP returns Lekki's whole row; the **outer** one picks the November value from that row:

\`\`\`
=XLOOKUP("Nov", Targets[[#Headers],[Oct]:[Dec]],
         XLOOKUP("Lekki", Targets[Branch], Targets[[Oct]:[Dec]]))
\`\`\`

| Method | Works in | Good for |
|---|---|---|
| INDEX and MATCH | Every version of Excel and Google Sheets | Files shared with people on old versions |
| Nested XLOOKUP | Excel 2021+, Microsoft 365, the web, Google Sheets | Readability |

**Make it interactive.** Put a branch in cell \`P1\` and a month in \`P2\`, and use the cells in the formula instead of typed words: \`MATCH(P1, ...)\` and \`MATCH(P2, ...)\`. In Module 4 you'll turn those cells into drop-down lists.

#### 4. Lookups with more than one condition

"What was the **first** order Abuja made for a **Power bank**?" needs two conditions. XLOOKUP can search for \`1\` in a list built by multiplying conditions, the same trick as FILTER:

\`\`\`
=XLOOKUP(1, (Orders[Branch]="Abuja")*(Orders[Product]="Power bank"), Orders[Order], "None")
\`\`\`

This returns the first matching order number. For Abuja's power banks it's **Q-2052**, a December order for two (₦30,000).

For **totals** with several conditions, you already know the best tool: SUMIFS. Lekki's November sales:

\`\`\`
=SUMIFS(Orders[Total], Orders[Branch], "Lekki", Orders[Month], "Nov")
\`\`\`

gives **₦114,500**. Divide by the target you looked up (₦110,000) and Lekki reached **104%** of its November target.

#### 5. A whole attainment grid in one go

Kemi wants attainment for every branch and month. On the Report sheet:

1. In \`B1\`, type \`Oct\`, \`Nov\`, \`Dec\` across \`B1:D1\`, and in \`A2\` put \`=Targets[Branch]\` so the branch names spill down.
2. In \`B2\`, type one formula and copy it across and down:
   \`\`\`
   =SUMIFS(Orders[Total], Orders[Branch], $A2, Orders[Month], B$1)
    / INDEX(Targets[[Oct]:[Dec]], MATCH($A2, Targets[Branch], 0), MATCH(B$1, Targets[[#Headers],[Oct]:[Dec]], 0))
   \`\`\`
3. Format the cells as percentages.

![The finished attainment grid. Ikeja: 76%, 88%, 115%. Lekki: 116%, 104%, 85%. Yaba: 108%, 48%, 112%. Abuja: 87%, 90%, 135%. Values of 100% or more mean the target was met.](/lesson-images/excel-level-2/attainment-grid.svg)

The \`$\` signs matter: \`$A2\` keeps the column fixed so the branch is always read from column A, and \`B$1\` keeps the row fixed so the month is always read from row 1. That's the mixed-reference skill from Level 1, doing real work.

Read the grid like a manager: in December, **3 branches met their target** (Ikeja, Yaba, Abuja); Lekki didn't. Yaba's November (48%) is the weakest month of any branch.

#### 6. Your turn

1. Find Abuja's December target with INDEX and MATCH, then with nested XLOOKUP. Both should give ₦60,000.
2. Build the attainment grid and check three cells: Ikeja December **115%**, Lekki December **85%**, Abuja December **135%**.
3. Find the first Lekki order for a smart watch with a two-condition XLOOKUP (**Q-2017**).

#### 7. Learn more

- [Microsoft: look up values with VLOOKUP, INDEX or MATCH](https://support.microsoft.com/en-us/office/look-up-values-with-vlookup-index-or-match-68297403-7c3c-4150-9e3c-4d348188976b)
- [Microsoft: INDEX function](https://support.microsoft.com/en-us/office/index-function-a5dcf0dd-996d-40a4-a822-b56b061328bd)
- [Microsoft: MATCH function](https://support.microsoft.com/en-us/office/match-function-e8dffd45-c762-47d6-bf89-533f4a37673a)
- [Microsoft: XMATCH function](https://support.microsoft.com/en-us/office/xmatch-function-d966da31-7a6b-4a13-a1c6-5a33ed6a0312)
- [Microsoft: XLOOKUP function](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929)
- [Google: XLOOKUP function](https://support.google.com/docs/answer/12405947)`,
          lecture_notes: `#### Key points
- A two-way lookup finds the cell where a row label and a column label meet.
- MATCH finds a position; INDEX returns the value at a position; together they work in every version.
- Nested XLOOKUP is a modern, readable alternative.
- For several conditions: XLOOKUP(1, (cond1)*(cond2), ...) for a value; SUMIFS for a total.
- Lekki's November target is ₦110,000; it sold ₦114,500 (104%).

#### Words to know
- **Two-way lookup:** a lookup using both a row and a column.
- **MATCH / XMATCH:** functions that return the position of a value in a list.
- **INDEX:** a function that returns the value at a given row and column.
- **Mixed reference:** a reference with one part fixed, such as $A2 or B$1.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_02_03',
          section_id: 'sec_x2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of LET, LAMBDA and lookups.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_11',
              lesson_id: 'les_x2_02_03',
              question: 'What is the last argument of a LET formula?',
              options: [
                'The result, worked out from the names',
                'A comment that is ignored',
                'The name of the workbook the formula is saved in',
                'Always a number',
              ],
              position: 1,
            },
            {
              id: 'q_x2_12',
              lesson_id: 'les_x2_02_03',
              question: 'Why can LET make a formula faster?',
              options: [
                'It saves the file automatically',
                'It deletes unused rows',
                'It turns off every other formula in the workbook',
                'Each named part is calculated once',
              ],
              position: 2,
            },
            {
              id: 'q_x2_13',
              lesson_id: 'les_x2_02_03',
              question: 'Where do you save a LAMBDA so it can be used like a function in Excel?',
              options: [
                'In File Properties',
                'In Page Layout',
                'In Name Manager',
                'In the Status Bar',
              ],
              position: 3,
            },
            {
              id: 'q_x2_14',
              lesson_id: 'les_x2_02_03',
              question: 'In Google Sheets, where do you save your own LAMBDA functions?',
              options: [
                'Format, Theme, Custom functions',
                'Insert, Chart',
                'View, Freeze',
                'Data, Named functions',
              ],
              position: 4,
            },
            {
              id: 'q_x2_15',
              lesson_id: 'les_x2_02_03',
              question: 'What does MATCH("Lekki", Targets[Branch], 0) return?',
              options: [
                'The number of branches',
                'The position of Lekki in the list',
                'Lekki’s target for the first month in the table',
                'The word Lekki',
              ],
              position: 5,
            },
            {
              id: 'q_x2_16',
              lesson_id: 'les_x2_02_03',
              question: 'What does INDEX(range, 2, 3) return?',
              options: [
                'Cell B3 on every sheet',
                'The value in row 2, column 3 of the range',
                'The sum of every value in rows 2 and 3 of the range',
                'The second and third values added',
              ],
              position: 6,
            },
            {
              id: 'q_x2_17',
              lesson_id: 'les_x2_02_03',
              question: 'A two-way lookup needs:',
              options: [
                'A macro',
                'A pivot table',
                'A row label and a column label',
                'Two workbooks open side by side on screen',
              ],
              position: 7,
            },
            {
              id: 'q_x2_18',
              lesson_id: 'les_x2_02_03',
              question: 'Which formula finds the first Abuja order for a power bank?',
              options: [
                '=XLOOKUP(1,(Orders[Branch]="Abuja")*(Orders[Product]="Power bank"),Orders[Order])',
                '=XLOOKUP("Abuja",Orders[Product],XLOOKUP("Power bank",Orders[Branch],Orders[Order]),"None")',
                '=XLOOKUP("Abuja","Power bank",Orders)',
                '=SUM(Orders[Branch]="Abuja")',
              ],
              position: 8,
            },
            {
              id: 'q_x2_19',
              lesson_id: 'les_x2_02_03',
              question: 'In the attainment grid, why is the branch reference written $A2?',
              options: [
                'So the formula is hidden from other people who open the workbook later',
                'So it always reads the branch from column A when copied across',
                'So A2 is deleted after use',
                'Because $ means a currency amount',
              ],
              position: 9,
            },
            {
              id: 'q_x2_20',
              lesson_id: 'les_x2_02_03',
              question: 'Why do some people still use INDEX and MATCH instead of XLOOKUP?',
              options: [
                'It is the only way to add up numbers in a column',
                'XLOOKUP cannot find text',
                'It works in every version, including old ones',
                'INDEX and MATCH need no data',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_03',
      course_id: 'crs_excel_level2_67',
      title: 'Module 3: Summaries',
      position: 4,
      lessons: [
        {
          id: 'les_x2_03_01',
          section_id: 'sec_x2_03',
          title: '3.1 Advanced pivot tables: grouping, calculations and slicers',
          type: 'article',
          summary: 'Grouping dates, % of total, calculated fields, slicers, timelines and keeping pivots reliable.',
          implementation_tip: 'Calculated fields divide sums; never add up percentages.',
          content: `### Advanced pivot tables: grouping, calculations and slicers

You built simple pivot tables in Level 1. Kemi's manager now wants more from them: months instead of dates, profit margins, each branch's share of sales, and buttons to click instead of filter menus. All of that lives inside the pivot table you already know.

#### 1. Start from the table

Click inside the **Orders** table and choose **Insert, PivotTable**. Because the source is a **table**, the pivot table will include new orders when you **Refresh** (Data, Refresh All). That's a big reason to use tables.

Put **Branch** in **Rows**, **Month** in **Columns** and **Total** in **Values**. You get the branch-by-month grid in seconds, with grand totals: ₦843,000 overall.

#### 2. Group dates

If you put the **Date** field in Rows instead of Month, Excel usually groups it by **months** (and quarters and years) automatically. To change it, right-click a date in the pivot and choose **Group**, then pick **Months**, **Quarters**, **Days** or a number of days, such as 7 for weeks.

In Google Sheets, right-click a date in the pivot and choose **Create pivot date group**, then **Month**.

![Monthly sales from a pivot table with dates grouped by month: October ₦235,500, November ₦208,500, December ₦399,000. December is the strongest month, 69.4% higher than October.](/lesson-images/excel-level-2/pivot-months.svg)

#### 3. Show values as a percentage

A pivot can show the **same** numbers in different ways. Right-click a value, choose **Show Values As**, then **% of Grand Total** (or **% of Column Total**). Each branch's share of Q4 sales:

| Branch | Sales | Share |
|---|---|---|
| Lekki | ₦355,000 | 42.1% |
| Ikeja | ₦217,500 | 25.8% |
| Yaba | ₦136,500 | 16.2% |
| Abuja | ₦134,000 | 15.9% |

Other useful options: **% of Row Total**, **Difference From** (for example, each month compared with the month before) and **Running Total In**.

Tip: drag **Total** into Values **twice**. Show one as the plain sum and the other as a percentage, side by side.

#### 4. Calculated fields

A **calculated field** is a new value made from other fields. Kemi wants the **profit margin** per month. Adding up a column of margins would be wrong (you can't add percentages), so she creates a field that divides the **sums**:

1. Click the pivot, then **PivotTable Analyze, Fields, Items & Sets, Calculated Field**.
2. Name it \`Margin\` and type the formula \`=Profit/Total\`.
3. Format it as a percentage.

The margins: October **42.0%**, November **44.4%**, December **40.3%**. December sold the most, but at a slightly lower margin, because more smart watches were sold, and they have the thinnest margin (32%).

In Google Sheets, in the pivot table editor, click **Add** next to **Values** and choose **Calculated field**, then type \`=SUM(Profit)/SUM(Total)\`.

#### 5. Slicers and timelines

**Slicers** are buttons that filter a pivot table. Click the pivot, then **PivotTable Analyze, Insert Slicer**, and tick **Payment** and **Branch**. Now anyone can click **Transfer** to see only transfer payments. Hold **Ctrl** to pick several buttons; click the clear-filter icon to reset.

![A pivot report with slicers: buttons for Payment (Card, Transfer, Cash) and Month. With Transfer and December selected, the report shows 12 orders worth ₦165,000.](/lesson-images/excel-level-2/slicer-dashboard.svg)

With **Transfer** and **December** selected, Kemi sees **12 orders** worth **₦165,000**.

- **One slicer, many pivots:** right-click a slicer, choose **Report Connections**, and tick every pivot table built from the same data. One click then filters the whole report. That's the start of an interactive dashboard, which you'll build in the capstone.
- **Timelines** are slicers for dates: **PivotTable Analyze, Insert Timeline**, pick Date, then drag across months.
- **In Google Sheets:** **Data, Add a slicer**, then choose the column. Slicers there filter charts and pivot tables on the same sheet.

#### 6. Keeping pivots reliable

- **Refresh** after the data changes: pivots don't update on their own (Data, Refresh All, or right-click, Refresh).
- If numbers look **doubled or missing**, check the source still covers all rows. Using a table avoids this.
- Turn off **"Autofit column widths on update"** (PivotTable Options) if refreshing keeps resizing your report.

#### 7. Your turn

1. Build the Branch by Month pivot. Check Lekki's total, **₦355,000**, and the grand total, **₦843,000**.
2. Add Total a second time as **% of Grand Total**: Lekki should show **42.1%**.
3. Add a **Margin** calculated field and a **Payment** slicer. Click **Cash** and note how the margins change.

#### 8. Learn more

- [Microsoft: create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)
- [Microsoft: calculate values in a PivotTable](https://support.microsoft.com/en-us/office/calculate-values-in-a-pivottable-11f41417-da80-435c-a5c6-b0185e59da77)
- [Microsoft: use slicers to filter data](https://support.microsoft.com/en-us/office/use-slicers-to-filter-data-249f966b-a9d5-4b0f-b31a-12651785d29d)
- [Google: create and use pivot tables](https://support.google.com/docs/answer/1272900)
- [Google: customise a pivot table](https://support.google.com/docs/answer/7572895)`,
          lecture_notes: `#### Key points
- Build pivots from a table so Refresh picks up new rows.
- Group dates into months, quarters or weeks.
- Show Values As gives shares (% of Grand Total), differences and running totals.
- Calculated fields divide sums, such as Margin = Profit/Total: Oct 42.0%, Nov 44.4%, Dec 40.3%.
- Slicers and timelines are clickable filters; one slicer can control several pivots.

#### Words to know
- **Calculated field:** a pivot value made from other fields with a formula.
- **Slicer:** buttons that filter pivot tables and charts.
- **Timeline:** a slicer for dates.
- **Report Connections:** the setting that links one slicer to several pivots.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_03_02',
          section_id: 'sec_x2_03',
          title: '3.2 Summaries with formulas: SUMIFS grids, GROUPBY and QUERY',
          type: 'article',
          summary: 'Spilled headers with one SUMIFS, GROUPBY and PIVOTBY, Google Sheets QUERY, and which tool when.',
          implementation_tip: 'In QUERY, text values go in single quotes.',
          content: `### Summaries with formulas: SUMIFS grids, GROUPBY and QUERY

Pivot tables are quick, but they have limits: they need refreshing, they're hard to mix with your own formulas, and they can't easily feed a sentence like "December sales were ₦399,000". **Formula summaries** update instantly and can go anywhere. This lesson shows three ways to build them.

#### 1. A SUMIFS grid with spilled headers

Combine UNIQUE from Module 1 with SUMIFS:

1. In \`A2\`: \`=SORT(UNIQUE(Orders[Product]))\` spills the product names down.
2. In \`B1\`: \`=TRANSPOSE(UNIQUE(Orders[Month]))\` spills Oct, Nov, Dec across. (TRANSPOSE turns a column into a row.)
3. In \`B2\`: \`=SUMIFS(Orders[Total], Orders[Product], A2#, Orders[Month], B1#)\`

That last formula uses the **spill references** \`A2#\` and \`B1#\`, so it fills the **whole grid** by itself, and grows if a new product or month appears.

![A SUMIFS grid built from spilled headers: products down the side, months across the top, and one formula in B2 filling every cell. For example, power banks sold 60,000 in October.](/lesson-images/excel-level-2/sumifs-grid.svg)

#### 2. GROUPBY in Excel for Microsoft 365

Newer versions of Excel for Microsoft 365 (and Excel for the web) have **GROUPBY**, which builds a summary in one formula:

\`\`\`
=GROUPBY(Orders[Branch], Orders[Total], SUM)
\`\`\`

returns each branch with its total, plus a grand total row. Add optional arguments to sort it: the 6th argument is the sort order, and \`-2\` means "by the second column, largest first":

\`\`\`
=GROUPBY(Orders[Branch], Orders[Total], SUM, , , -2)
\`\`\`

Result: Lekki ₦355,000, Ikeja ₦217,500, Yaba ₦136,500, Abuja ₦134,000, then the total, ₦843,000.

There's also **PIVOTBY**, which adds column groups (for example, months across the top). Both are **live**: no refresh needed. If your Excel doesn't have them, the SUMIFS grid does the same job.

#### 3. QUERY in Google Sheets

Google Sheets has a very powerful function, **QUERY**, that uses a short language similar to SQL. If the orders are on a sheet called Orders with headers in row 1, and these columns:

| A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|
| Date | Order | Branch | Product | Qty | Payment | Price | Total | Cost | Profit | Month |

then:

\`\`\`
=QUERY(Orders!A1:K61, "select C, sum(H) group by C order by sum(H) desc", 1)
\`\`\`

gives the branch totals, biggest first. The last \`1\` says there's one header row.

![The parts of a QUERY: select chooses the columns, where keeps only some rows, group by makes one row per value, order by sorts, and label renames a column heading.](/lesson-images/excel-level-2/query-parts.svg)

More examples:

| Question | QUERY text |
|---|---|
| December sales by branch | \`"select C, sum(H) where K = 'Dec' group by C"\` |
| Abuja orders of ₦10,000 or more | \`"select B, D, H where C = 'Abuja' and H >= 10000"\` |
| Orders per payment method | \`"select F, count(B) group by F"\` |
| Rename the heading | add \`label sum(H) 'Sales'\` at the end |

Rules that catch people out: columns are **letters**, not names; text values go in **single quotes** inside the double-quoted text; and every column you select that isn't summed must be in **group by**.

If you learn SQL later (see [SQL for Beginners](/courses/sql-for-beginners)), QUERY will feel very familiar.

#### 4. Which tool when?

| Tool | Best for | Watch out for |
|---|---|---|
| Pivot table | Exploring quickly, slicers | Needs refreshing |
| SUMIFS grid | Works everywhere; mixes with other formulas | More setup |
| GROUPBY / PIVOTBY | One-formula summaries in Microsoft 365 | Not in older Excel or Google Sheets |
| QUERY | Filtering and grouping in Google Sheets | Column letters change if columns move |

#### 5. Your turn

1. Build the product by month SUMIFS grid. Check that the power bank row adds up to **₦195,000**.
2. In Excel for Microsoft 365, use GROUPBY to total sales by **payment method** (Transfer is highest at **₦364,000**). Or, in Google Sheets, do the same with QUERY.
3. Write a QUERY or FILTER that lists the Lekki orders in December (**6** orders).

#### 6. Learn more

- [Microsoft: GROUPBY function](https://support.microsoft.com/en-us/office/groupby-function-5e08ae8c-6800-4b72-b623-c41773611505)
- [Google: QUERY function](https://support.google.com/docs/answer/3093343)
- [Microsoft: dynamic array formulas and spilled ranges](https://support.microsoft.com/en-us/office/dynamic-array-formulas-and-spilled-array-behavior-205c6b06-03ba-4151-89a1-87a7eb36e531)`,
          lecture_notes: `#### Key points
- Formula summaries update instantly and can feed other formulas and sentences.
- UNIQUE headers plus one SUMIFS with spill references (A2#, B1#) fill a whole grid.
- GROUPBY and PIVOTBY build summaries in one formula in Excel for Microsoft 365.
- Google Sheets QUERY uses select, where, group by, order by and label, with column letters.
- Branch totals: Lekki ₦355,000, Ikeja ₦217,500, Yaba ₦136,500, Abuja ₦134,000.

#### Words to know
- **Spill reference:** a reference to a whole spill, such as A2#.
- **GROUPBY:** an Excel function that groups rows and summarises a value.
- **QUERY:** a Google Sheets function that filters and summarises data with SQL-like text.
- **TRANSPOSE:** turns a column into a row, or a row into a column.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_03_03',
          section_id: 'sec_x2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of pivot tables and formula summaries.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_21',
              lesson_id: 'les_x2_03_03',
              question: 'Why build a pivot table from an Excel table rather than a fixed range?',
              options: [
                'Tables cannot be refreshed',
                'Pivot tables cannot read ordinary ranges of cells at all',
                'Refreshing then includes newly added rows',
                'It makes the pivot colourful',
              ],
              position: 1,
            },
            {
              id: 'q_x2_22',
              lesson_id: 'les_x2_03_03',
              question: 'Which pivot option shows each branch’s share of all sales?',
              options: [
                'Sort A to Z',
                'Insert Timeline, then Percentage view',
                'Group by days',
                'Show Values As, % of Grand Total',
              ],
              position: 2,
            },
            {
              id: 'q_x2_23',
              lesson_id: 'les_x2_03_03',
              question: 'Why is margin added to a pivot as a calculated field, not by adding up a margin column?',
              options: [
                'Margins must be typed by hand',
                'Calculated fields are always shorter and so they print on a single page',
                'Percentages can’t be added up; the sums must be divided',
                'Pivot tables cannot show percentages',
              ],
              position: 3,
            },
            {
              id: 'q_x2_24',
              lesson_id: 'les_x2_03_03',
              question: 'What is a slicer?',
              options: [
                'A function for splitting text',
                'A type of chart',
                'A tool for cutting one sheet into two separate sheets',
                'A set of buttons that filters pivot tables and charts',
              ],
              position: 4,
            },
            {
              id: 'q_x2_25',
              lesson_id: 'les_x2_03_03',
              question: 'How can one slicer control several pivot tables?',
              options: [
                'Freeze Panes on every sheet',
                'Goal Seek',
                'Name Manager',
                'Report Connections',
              ],
              position: 5,
            },
            {
              id: 'q_x2_26',
              lesson_id: 'les_x2_03_03',
              question: 'Do pivot tables update automatically when the data changes?',
              options: [
                'No, you need to refresh them',
                'Yes, always instantly, as soon as you type',
                'Only if the file is closed',
                'Only on Mondays',
              ],
              position: 6,
            },
            {
              id: 'q_x2_27',
              lesson_id: 'les_x2_03_03',
              question: 'In =SUMIFS(Orders[Total],Orders[Product],A2#,Orders[Month],B1#), what do A2# and B1# do?',
              options: [
                'Lock the header cells so that nobody can change or delete them by accident',
                'Use the whole spilled header lists, so one formula fills the grid',
                'Hide the headers',
                'Count the number of rows',
              ],
              position: 7,
            },
            {
              id: 'q_x2_28',
              lesson_id: 'les_x2_03_03',
              question: 'Which Excel function builds a grouped summary in one formula?',
              options: [
                'GROUPSUM',
                'GROUPBY',
                'PIVOTSUM',
                'SUMMARY',
              ],
              position: 8,
            },
            {
              id: 'q_x2_29',
              lesson_id: 'les_x2_03_03',
              question: 'In a Google Sheets QUERY, how are text values written?',
              options: [
                'In single quotes, such as \'Dec\'',
                'In square brackets, such as [Dec]',
                'Between hash signs, such as #Dec#',
                'In capitals with no quotes',
              ],
              position: 9,
            },
            {
              id: 'q_x2_30',
              lesson_id: 'les_x2_03_03',
              question: 'In QUERY, a selected column that isn’t summed must also be in:',
              options: [
                'group by',
                'label',
                'order by only',
                'limit',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_04',
      course_id: 'crs_excel_level2_67',
      title: 'Module 4: Clean, reliable data',
      position: 5,
      lessons: [
        {
          id: 'les_x2_04_01',
          section_id: 'sec_x2_04',
          title: '4.1 Power Query: clean and combine data with one click',
          type: 'article',
          summary: 'Get, transform, load and refresh; combining a folder; fixing messy values; merging tables.',
          implementation_tip: 'Never type over a table Power Query loaded.',
          content: `### Power Query: clean and combine data with one click

Every month Kemi gets a new orders file from head office. Every month she does the same jobs: import it, fix branch names typed in odd ways, add prices, and paste it under the others. It takes an hour, and a tired Friday afternoon means mistakes. **Power Query** records those steps once and replays them whenever she clicks **Refresh**.

#### 1. What Power Query is

Power Query is a tool built into Excel (on the **Data** tab, under **Get & Transform Data**). It:

- **Gets** data from files, folders, other workbooks, databases and websites.
- **Transforms** it: fixes types, trims spaces, removes duplicates, splits columns, merges tables.
- **Loads** the clean result into a table in your workbook.

The key idea: every change you make is saved as an **applied step**. Next month, Refresh replays all the steps on the new data.

![How Power Query works: get the data from a file or folder, transform it with recorded steps, load the clean table into the workbook, and refresh next month to replay every step on the new data.](/lesson-images/excel-level-2/power-query-flow.svg)

**Which versions?** Power Query is in Excel for Windows (Microsoft 365, 2016 and later) and Excel for Microsoft 365 on Mac, which has fewer data sources. Excel for the web can refresh some queries but has limited editing. Google Sheets doesn't have Power Query; see section 6 for alternatives.

#### 2. Combine a folder of monthly files

Download the three monthly files into a **new, empty folder** (call it \`Sunrise orders\`):

| File | Orders |
|---|---|
| [sunrise-orders-oct.csv](/course-files/excel-and-google-sheets-level-2/sunrise-orders-oct.csv) | 18 |
| [sunrise-orders-nov.csv](/course-files/excel-and-google-sheets-level-2/sunrise-orders-nov.csv) | 19 |
| [sunrise-orders-dec.csv](/course-files/excel-and-google-sheets-level-2/sunrise-orders-dec.csv) | 23 |

Then:

1. **Data, Get Data, From File, From Folder**, and pick the folder.
2. Click **Combine & Transform Data**, choose the first file as the example, and click **OK**.
3. The **Power Query Editor** opens with all 60 orders stacked into one table, plus a column showing which file each row came from.

Next month, Kemi drops \`sunrise-orders-jan.csv\` into the same folder, clicks **Refresh All**, and January is added, cleaned the same way. No copying and pasting.

#### 3. Fix the messy values

Look at the **Branch** column in the editor and click its filter arrow. Head office typed two November branches badly: **" lekki"** (a space at the start, lower case) and **"YABA "** (capitals and a space at the end). A pivot table would count them as two extra branches.

1. Select the **Branch** column.
2. **Transform, Format, Trim** removes the spaces at the start and end.
3. **Transform, Format, Capitalize Each Word** turns them into **Lekki** and **Yaba**.

Each fix appears in the **Applied Steps** list on the right. Click any step to see the data as it was at that point; click the **X** next to a step to remove it.

![The Applied Steps list for the monthly orders query: Source (the folder), Combine files, Changed type, Trimmed branch, Capitalised each word, Merged with Products, Expanded price and cost, and Added a Total column. Each step is replayed on Refresh.](/lesson-images/excel-level-2/applied-steps.svg)

Also check that **Date** has a calendar icon (a date type) and **Qty** has **123** (a whole number). Click the icon at the top of a column to change its type.

#### 4. Merge with the Products table

Instead of XLOOKUP columns, Power Query can **merge** two tables, like a join in SQL:

1. Load the products file as its own query (**Data, From Text/CSV**, then **Transform Data**), and name it \`Products\`.
2. In the orders query, choose **Home, Merge Queries**. Pick **Products**, click **Product** in both tables, and leave **Left Outer** (keep every order).
3. A new column appears full of the word *Table*. Click the expand icon in its header and tick **Price** and **Cost**.
4. **Add Column, Custom Column**, name it \`Total\`, and type \`[Qty] * [Price]\`.

Then **Home, Close & Load**. The clean orders arrive as a table on a new sheet. Check them: the Total column should add up to **₦843,000**, the same as Module 1, and a pivot by Branch should show exactly **four** branches.

#### 5. Good habits

- **Keep the raw files untouched.** Power Query reads them; it never changes them.
- **Name your queries and steps** clearly (right-click a step, **Rename**), such as "Trim branch names".
- **Don't type over a loaded table.** Your edits vanish on the next refresh. Fix the problem with a step instead.
- If a refresh fails, open the editor and look for the **first step with a warning**: often a column was renamed in the source file.

#### 6. In Google Sheets

There's no Power Query, but you can get close:

- **IMPORTRANGE** brings data in from another spreadsheet and keeps it updated: \`=IMPORTRANGE("spreadsheet URL", "Orders!A1:F100")\`. The first time, you click **Allow access**.
- Stack several ranges with \`{range1; range2}\`, then clean with \`TRIM\`, \`PROPER\` and \`QUERY\`.
- For anything more, an Apps Script (Module 6) can import and clean files on a schedule.

#### 7. Your turn

1. Combine the three monthly files from a folder. Check you have **60** rows.
2. Fix the two messy branch names with Trim and Capitalize Each Word, then confirm the Branch filter shows only four branches.
3. Merge with Products, add Total, load, and check the sum is **₦843,000**.

#### 8. Learn more

- [Microsoft: about Power Query in Excel](https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104fbee-9e62-4cb9-a02e-5bfb1a6c536a)
- [Microsoft: import data from a folder with multiple files](https://support.microsoft.com/en-us/office/import-data-from-a-folder-with-multiple-files-power-query-94b8023c-2e66-4f6b-8c78-6a00041c90e4)
- [Microsoft: merge queries](https://support.microsoft.com/en-us/office/merge-queries-power-query-fd157620-5470-4c0f-b132-7ca2616d17f9)
- [Google: IMPORTRANGE](https://support.google.com/docs/answer/3093340)`,
          lecture_notes: `#### Key points
- Power Query gets, transforms and loads data, recording every change as an applied step.
- Refresh replays all the steps on new data: next month takes one click.
- From Folder combines every file in a folder; drop in a new month and refresh.
- Trim and Capitalize Each Word fixed " lekki" and "YABA " so there are exactly four branches.
- Merge Queries joins two tables, like XLOOKUP for a whole table.

#### Words to know
- **Power Query:** Excel's tool for importing and cleaning data with repeatable steps.
- **Applied steps:** the recorded list of changes Power Query replays.
- **Merge:** joining two queries on a shared column.
- **Left Outer join:** keep every row of the first table, adding matches from the second.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_04_02',
          section_id: 'sec_x2_04',
          title: '4.2 Smart drop-downs, formula-based highlighting and auditing',
          type: 'article',
          summary: 'Growing and dependent drop-downs, custom validation, formula rules and tracing formulas.',
          implementation_tip: 'Validation checks typing, not pasting.',
          content: `### Smart drop-downs, formula-based highlighting and auditing

Kemi's workbook is now used by branch managers, who type their own orders into a **New orders** sheet. People mistype ("Lekky"), enter impossible quantities, and break formulas by accident. This lesson covers three defences: **stop bad data getting in**, **make problems easy to see**, and **find the cause** when something goes wrong.

#### 1. Drop-downs from a list that grows

On the **New orders** sheet, select the Branch column cells, then **Data, Data Validation**, choose **List**, and in **Source** type:

\`\`\`
=INDIRECT("Targets[Branch]")
\`\`\`

Data validation can't use a structured reference directly, so INDIRECT turns the text into one. Now the cells show a drop-down with the four branches, and when Sunrise opens a fifth branch and it's added to the Targets table, the list grows by itself.

**In Google Sheets:** select the cells, **Data, Data validation, Add rule**, choose **Dropdown (from a range)** and select the branch names.

#### 2. Dependent drop-downs

Kemi wants two drop-downs: pick a **Category**, and the **Product** list shows only products in that category.

1. Somewhere out of the way, such as cell \`R1\` on a helper sheet called **Lists**, put the chosen category's products with FILTER:
   \`\`\`
   =FILTER(Products[Product], Products[Category]='New orders'!C2)
   \`\`\`
2. For the Product cell, use Data Validation, **List**, with source \`=Lists!$R$1#\` (the spill reference).

Choose **Charging** and the Product list offers only **Fast charger** and **Power bank**.

![A dependent drop-down. The category cell is set to Charging, so the product drop-down below it offers only Fast charger and Power bank, the two products in that category.](/lesson-images/excel-level-2/dependent-dropdown.svg)

This simple version works for one entry row. For many rows, older workbooks often use named ranges with INDIRECT; Microsoft's guide covers both methods.

#### 3. Rules with custom formulas

Validation can do more than lists. Select the Qty column and choose **Whole number**, **between 1 and 20**. On the **Error Alert** tab, write a helpful message: "Quantity must be a whole number from 1 to 20. For bigger orders, call head office."

Choose **Custom** for anything else. For example, to stop duplicate order numbers in column B:

\`\`\`
=COUNTIF($B:$B, B2)=1
\`\`\`

**Note:** validation only checks **new typing**. It doesn't stop pasting, and it doesn't check what's already there. Use **Data Validation, Circle Invalid Data** to find existing problems.

#### 4. Conditional formatting with formulas

In Level 1 you used ready-made rules such as "greater than". A **formula rule** can format a **whole row** based on one cell. To highlight every order of ₦20,000 or more in the Orders table:

1. Select the table rows (not the headers), for example \`A2:K61\`.
2. **Home, Conditional Formatting, New Rule, Use a formula to determine which cells to format**.
3. Type \`=$H2>=20000\` (H is the Total column), choose a light fill, and click **OK**.

The \`$\` before **H** is the important part: every cell in the row checks **column H of its own row**, so the whole row lights up. Without it, each cell would check a different column. 16 rows should be highlighted.

![A formula rule that highlights whole rows: =$H2>=20000. The rows for orders Q-2008 and Q-2011, two power banks each at 30,000, are highlighted across every column; smaller orders are not.](/lesson-images/excel-level-2/cf-formula.svg)

More useful formula rules:

| Highlight | Rule (applied to the attainment grid or Orders) |
|---|---|
| Targets missed (attainment under 100%) | \`=B2<1\` on the attainment grid, red fill |
| Weekend orders | \`=WEEKDAY($A2,2)>5\` |
| Orders from the branch chosen in a drop-down | \`=$C2=$P$1\` |

In Google Sheets: **Format, Conditional formatting**, then **Custom formula is**.

#### 5. Formula auditing: finding the cause

When a number looks wrong, don't guess. Excel's **Formulas** tab has tools for following a formula's trail:

| Tool | What it shows |
|---|---|
| **Trace Precedents** | Arrows to the cells this formula uses |
| **Trace Dependents** | Arrows to the cells that use this cell |
| **Show Formulas** (Ctrl+\`) | Every formula instead of its result |
| **Evaluate Formula** | The formula worked out one step at a time |
| **Error Checking** | Jumps to each error and suggests causes |
| **Watch Window** | Keeps an eye on key cells while you work elsewhere |

![Trace Precedents on the Lekki November attainment cell: arrows run back from the result to the SUMIFS over the Orders table and to the target in the Targets table, showing where each part of the number comes from.](/lesson-images/excel-level-2/trace-precedents.svg)

A typical hunt: Kemi's attainment for Yaba looked far too low. **Trace Precedents** pointed to the SUMIFS; **Evaluate Formula** showed it was matching "Yaba" against "YABA " from the messy November file. The fix wasn't in the formula at all: it was a missing Trim step in Power Query.

In Google Sheets there are no trace arrows, but clicking into a formula colours each range it uses, and **View, Show, Formulas** shows every formula.

#### 6. Your turn

1. Add a Branch drop-down and a whole-number rule for Qty to a **New orders** sheet. Try typing "Lekky" and a quantity of 50.
2. Add the \`=$H2>=20000\` rule to the Orders table and count the highlighted rows (**16**).
3. Use Trace Precedents on one cell of your attainment grid and follow the arrows.

#### 7. Learn more

- [Microsoft: apply data validation to cells](https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249)
- [Microsoft: create a drop-down list](https://support.microsoft.com/en-us/office/create-a-drop-down-list-7693307a-59ef-400a-b769-c5402dce407b)
- [Microsoft: use conditional formatting to highlight information](https://support.microsoft.com/en-us/office/use-conditional-formatting-to-highlight-information-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f)
- [Microsoft: display the relationships between formulas and cells](https://support.microsoft.com/en-us/office/display-the-relationships-between-formulas-and-cells-a59bef2b-3701-46bf-8ff1-d3518771d507)
- [Google: create an in-cell drop-down list](https://support.google.com/docs/answer/186103)
- [Google: conditional formatting rules](https://support.google.com/docs/answer/78413)`,
          lecture_notes: `#### Key points
- Drop-downs from a table column grow with the table; INDIRECT("Targets[Branch]") makes this work in validation.
- Dependent drop-downs: a FILTER result feeds the second list through its spill reference.
- Validation checks new typing only; use Circle Invalid Data for existing values.
- A formula rule such as =$H2>=20000 highlights whole rows; the $ fixes the column.
- Trace Precedents, Evaluate Formula and Error Checking find the real cause of a wrong number.

#### Words to know
- **Data validation:** rules that control what can be typed into cells.
- **Dependent drop-down:** a list whose options depend on another choice.
- **Precedents / dependents:** the cells a formula uses / the cells that use a cell.
- **Evaluate Formula:** a tool that works through a formula one step at a time.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_04_03',
          section_id: 'sec_x2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Power Query, validation and auditing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_31',
              lesson_id: 'les_x2_04_03',
              question: 'What does Power Query save every time you change the data?',
              options: [
                'A screenshot of the sheet',
                'An email to the owner',
                'An applied step that is replayed on refresh',
                'A new copy of the whole workbook in your Documents folder',
              ],
              position: 1,
            },
            {
              id: 'q_x2_32',
              lesson_id: 'les_x2_04_03',
              question: 'How do you add next month’s orders to a folder query?',
              options: [
                'Rename the workbook',
                'Retype every order by hand at the bottom of the loaded table each month',
                'Delete the query and start again',
                'Put the new file in the folder and click Refresh All',
              ],
              position: 2,
            },
            {
              id: 'q_x2_33',
              lesson_id: 'les_x2_04_03',
              question: 'Which Power Query steps fix " lekki" and "YABA "?',
              options: [
                'Sort, then Filter',
                'Trim, then Capitalize Each Word',
                'Group By, then Sum the Branch column',
                'Merge, then Expand',
              ],
              position: 3,
            },
            {
              id: 'q_x2_34',
              lesson_id: 'les_x2_04_03',
              question: 'What does Merge Queries do?',
              options: [
                'Deletes the second table after copying it',
                'Prints both tables on one page side by side',
                'Adds two numbers together',
                'Joins two tables on a shared column',
              ],
              position: 4,
            },
            {
              id: 'q_x2_35',
              lesson_id: 'les_x2_04_03',
              question: 'Why shouldn’t you type over a table loaded by Power Query?',
              options: [
                'It makes the file read-only',
                'Excel blocks all typing',
                'Typing there deletes the original source files on your computer',
                'Your changes are lost at the next refresh',
              ],
              position: 5,
            },
            {
              id: 'q_x2_36',
              lesson_id: 'les_x2_04_03',
              question: 'What does data validation NOT stop?',
              options: [
                'Values pasted into the cells',
                'A typed quantity of 50 when the limit is 20',
                'A typed value outside the allowed list',
                'A typed date in the wrong range',
              ],
              position: 6,
            },
            {
              id: 'q_x2_37',
              lesson_id: 'les_x2_04_03',
              question: 'Why does the rule =$H2>=20000 highlight the whole row?',
              options: [
                'The $ means the value is money, so the rule colours every amount in the table',
                'H2 is a special cell',
                'The $ makes every cell check column H of its own row',
                'Rules always format whole rows',
              ],
              position: 7,
            },
            {
              id: 'q_x2_38',
              lesson_id: 'les_x2_04_03',
              question: 'Which tool draws arrows to the cells a formula uses?',
              options: [
                'Trace Precedents',
                'Freeze Panes',
                'Remove Duplicates',
                'Trace Dependents',
              ],
              position: 8,
            },
            {
              id: 'q_x2_39',
              lesson_id: 'les_x2_04_03',
              question: 'What does Evaluate Formula do?',
              options: [
                'Works through a formula one step at a time',
                'Converts formulas to values',
                'Deletes broken formulas',
                'Gives the formula a score out of ten for how well it is written',
              ],
              position: 9,
            },
            {
              id: 'q_x2_40',
              lesson_id: 'les_x2_04_03',
              question: 'For a dependent product drop-down, what feeds the second list?',
              options: [
                'A macro that runs every minute and rewrites the list',
                'A FILTER result, through its spill reference',
                'A hidden chart',
                'A pivot table only',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_05',
      course_id: 'crs_excel_level2_67',
      title: 'Module 5: What-if and money',
      position: 6,
      lessons: [
        {
          id: 'les_x2_05_01',
          section_id: 'sec_x2_05',
          title: '5.1 What-if analysis: Goal Seek and data tables',
          type: 'article',
          summary: 'Goal Seek, solving with algebra, one- and two-variable data tables, mixed-reference grids and scenarios.',
          implementation_tip: 'Goal Seek changes one input to hit one result.',
          content: `### What-if analysis: Goal Seek and data tables

Managers love "what if" questions. "What price gives us a 40% margin?" "What if interest rates go up?" "How many watches would cover the repayment?" Excel has tools that answer these without trial and error.

#### 1. Goal Seek: work backwards

Normally you change an input and watch the result. **Goal Seek** does the opposite: you choose the **result** you want, and it finds the **input**.

Kemi's question: the power bank costs Sunrise **₦9,500** and sells for **₦15,000**, a margin of 36.7%. What price would give a **40%** margin?

1. Put the cost in \`B1\` (9500), the price in \`B2\` (15000), and the margin formula in \`B3\`: \`=(B2-B1)/B2\`.
2. **Data, What-If Analysis, Goal Seek**.
3. **Set cell:** \`B3\`. **To value:** \`0.4\`. **By changing cell:** \`B2\`. Click **OK**.

![Goal Seek works backwards: set the margin cell to 40% by changing the price cell. Excel tries prices until the margin is 40%, and finds ₦15,833.](/lesson-images/excel-level-2/goal-seek.svg)

Goal Seek finds **₦15,833** (₦15,833.33 before rounding). Sunrise would probably round to a friendlier price, such as ₦15,900, and check the new margin.

Goal Seek works with **one** input cell and **one** result cell, and the result must be a **formula** that depends on the input.

**Another example.** The most Sunrise could repay is **₦250,000 a month** for 24 months at 24% a year. How big a loan is that? Put a PMT formula (next lesson) in one cell, set it to -250000 by changing the loan amount: about **₦4,728,481**.

#### 2. Doing it with algebra

Sometimes you can skip Goal Seek by rearranging the formula. For a 40% margin: price = cost ÷ (1 − 0.4) = 9,500 ÷ 0.6 = **₦15,833.33**. In a cell: \`=B1/(1-0.4)\`. That's the method in **Google Sheets**, which has no built-in Goal Seek (add-ons exist, but check who makes them before installing).

#### 3. Data tables: many answers at once

A **data table** shows how a result changes for a list of inputs. Kemi's manager is considering a **₦6,000,000** loan for a new Abuja delivery hub, at an interest rate of **24%** a year, over **24 months**. The monthly payment is **₦317,227** (you'll see the formula in the next lesson). What if the rate or the length changes?

**A one-variable data table** (different rates):

1. In \`A6:A8\`, type 18%, 24%, 30%. In \`B5\`, put a formula that points at the payment cell, such as \`=B4\`.
2. Select \`A5:B8\`, then **Data, What-If Analysis, Data Table**.
3. Leave **Row input cell** empty; set **Column input cell** to the rate cell. Click **OK**.

**A two-variable data table** (rates down the side and lengths across the top) works the same way, with the formula in the top-left corner and both input cells filled in:

![Monthly repayments on a 6,000,000 naira loan. At 18% a year: 382,835 over 18 months, 299,545 over 24, 216,914 over 36. At 24%: 400,213, 317,227 and 235,397. At 30%: 418,020, 335,477 and 254,709. Longer loans mean smaller payments but more interest overall.](/lesson-images/excel-level-2/loan-grid.svg)

Reading the grid: stretching the loan to 36 months cuts the payment to **₦235,397**, but Sunrise pays for 12 more months. You'll work out the total cost in the next lesson.

Data tables recalculate whenever anything changes, which can slow down big workbooks. If that happens, set **Formulas, Calculation Options, Automatic except for Data Tables**, and press **F9** to update.

**In Google Sheets** (and a good habit in Excel too): build the same grid with an ordinary formula and mixed references. With rates in \`A2:A4\` and months in \`B1:D1\`:

\`\`\`
=PMT($A2/12, B$1, -6000000)
\`\`\`

typed in \`B2\` and copied across and down gives the same answers.

#### 4. Scenarios

When you want to compare a few **named** sets of inputs, such as "Cautious", "Expected" and "Hopeful", Excel's **Scenario Manager** (Data, What-If Analysis) saves each set and builds a summary report. Many people simply keep the scenarios side by side in columns instead, which is easier to read and share.

#### 5. Your turn

1. Use Goal Seek to find the power bank price for a **40%** margin (**₦15,833**), then for a **45%** margin.
2. Build the rate by months grid with the PMT formula and mixed references. Check the 24%, 24-month cell: **₦317,227**.
3. Use Goal Seek on your loan to find the loan you could repay at ₦250,000 a month (about **₦4,728,481**).

#### 6. Learn more

- [Microsoft: use Goal Seek](https://support.microsoft.com/en-us/office/use-goal-seek-to-find-the-result-you-want-by-adjusting-an-input-value-320cb99e-f4a4-417f-b1c3-4f369d6e66c7)
- [Microsoft: calculate multiple results by using a data table](https://support.microsoft.com/en-us/office/calculate-multiple-results-by-using-a-data-table-e95e2487-6ca6-4413-ad12-77542a5ea50b)
- [Microsoft: PMT function](https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441)`,
          lecture_notes: `#### Key points
- Goal Seek finds the input that gives the result you choose: a 40% margin needs a price of ₦15,833.
- Simple cases can be solved with algebra: price = cost / (1 - margin).
- Data tables show a result for many inputs; two-variable tables use a row and a column of inputs.
- A grid built with mixed references, such as =PMT($A2/12, B$1, -6000000), works everywhere.
- Scenario Manager saves named sets of inputs; side-by-side columns are often clearer.

#### Words to know
- **What-if analysis:** testing how results change when inputs change.
- **Goal Seek:** a tool that works backwards from a result to an input.
- **Data table:** a grid of results for different input values.
- **Scenario:** a named set of input values.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_05_02',
          section_id: 'sec_x2_05',
          title: '5.2 Money formulas: loans, interest and savings',
          type: 'article',
          summary: 'PMT, the true cost of a loan, IPMT and PPMT, FV and an honest affordability check.',
          implementation_tip: 'Match the rate to the payment period.',
          content: `### Money formulas: loans, interest and savings

Kemi's manager asks for a clear answer: "If we borrow ₦6,000,000 for the Abuja hub, what will it really cost, and can we afford it?" Excel and Google Sheets have **financial functions** built for exactly this.

#### 1. PMT: the monthly payment

\`\`\`
=PMT(rate, nper, pv)
\`\`\`

| Argument | Meaning | Sunrise's loan |
|---|---|---|
| **rate** | The interest rate **per period** | 24% a year ÷ 12 = 2% a month |
| **nper** | The number of payments | 24 months |
| **pv** | The amount borrowed (present value) | 6,000,000 |

\`\`\`
=PMT(24%/12, 24, 6000000)
\`\`\`

returns **-317,227**. Two things to notice:

- **The rate must match the period.** Monthly payments need a **monthly** rate, so divide the yearly rate by 12. Forgetting this is the most common money-formula mistake: \`=PMT(24%, 24, 6000000)\` would give a huge, wrong answer.
- **The answer is negative**, because it's money going **out**. Excel uses signs to show direction: money you receive is positive, money you pay is negative. Put a minus before pv (\`-6000000\`) if you prefer a positive payment.

![The parts of the PMT formula for the Abuja loan: a rate of 24% divided by 12, which is 2% a month; 24 monthly payments; 6,000,000 borrowed. The result is a payment of 317,227 a month.](/lesson-images/excel-level-2/pmt-parts.svg)

#### 2. The true cost of the loan

Multiply the payment by the number of payments:

| | 24 months | 36 months |
|---|---|---|
| Monthly payment | ₦317,227 | ₦235,397 |
| Total repaid | ₦7,613,448 | ₦8,474,292 |
| Interest paid | ₦1,613,448 | ₦2,474,292 |

The longer loan has a smaller monthly payment but costs **₦860,844 more** in total. Showing both columns side by side is far more useful to a manager than one number.

#### 3. Interest and principal in each payment

Each payment is part **interest** and part **principal** (paying back what was borrowed). Early payments are mostly interest.

| Function | Gives | Month 1 |
|---|---|---|
| \`=IPMT(2%, 1, 24, -6000000)\` | The interest part of payment 1 | ₦120,000 |
| \`=PPMT(2%, 1, 24, -6000000)\` | The principal part of payment 1 | ₦197,227 |

Month 1's interest is simply 2% of ₦6,000,000. Copy the formulas down for months 1 to 24 (change the \`1\` to a cell reference) and you have a **repayment schedule**: the interest part shrinks every month and the principal part grows.

![Interest and principal in the first, middle and last payments of the 24-month loan. Payment 1: 120,000 interest and 197,227 principal. By the last payment, almost all of it is principal.](/lesson-images/excel-level-2/interest-vs-principal.svg)

#### 4. FV: saving towards a goal

**FV** (future value) works the other way: what will regular savings grow to? If Sunrise saves **₦200,000 a month** for a year in an account paying **12% a year**:

\`\`\`
=FV(12%/12, 12, -200000)
\`\`\`

gives about **₦2,536,501**: the ₦2,400,000 saved plus interest. The saving is negative (money going out of Sunrise's hands into the account); the result is positive (money it will get back).

#### 5. Can Sunrise afford it?

A spreadsheet doesn't make the decision, but it can frame it well. Each smart watch earns **₦8,000** profit. To cover one monthly repayment:

\`\`\`
=ROUNDUP(-PMT(24%/12, 24, 6000000) / 8000, 0)
\`\`\`

gives **40 watches a month** (39.65, rounded **up**, because you can't sell part of a watch and rounding down would fall short). In the whole of Q4, Sunrise sold 8 watches. So the accessories counter alone can't carry the loan: the hub needs to earn its way through new delivery business. That's the kind of clear, honest sentence a manager needs.

#### 6. Your turn

1. Work out the payment, total repaid and interest for the 24-month loan. Check: **₦317,227**, **₦7,613,448**, **₦1,613,448**.
2. Build a 24-row repayment schedule with IPMT and PPMT. Check that the principal parts add up to ₦6,000,000.
3. Use FV to work out what ₦150,000 a month for 18 months at 12% a year grows to.

#### 7. Learn more

- [Microsoft: PMT function](https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441)
- [Microsoft: IPMT function](https://support.microsoft.com/en-us/office/ipmt-function-5cce0ad6-8402-4a41-8d29-61a0b054cb6f)
- [Microsoft: FV function](https://support.microsoft.com/en-us/office/fv-function-2eef9f44-a084-4c61-bdd8-4fe4bb1b71b3)
- [Microsoft: ROUNDUP function](https://support.microsoft.com/en-us/office/roundup-function-f8bc9b23-e795-47db-8703-db171d0c42a7)
- [Google: PMT](https://support.google.com/docs/answer/3093185)`,
          lecture_notes: `#### Key points
- PMT(rate, nper, pv) gives the regular payment; match the rate to the period (yearly rate ÷ 12 for months).
- Money going out is negative; money coming in is positive.
- ₦6,000,000 at 24% over 24 months: ₦317,227 a month, ₦7,613,448 repaid, ₦1,613,448 interest.
- IPMT and PPMT split each payment into interest and principal; early payments are mostly interest.
- FV gives what regular savings grow to; ROUNDUP makes sure "how many" answers don't fall short.

#### Words to know
- **Present value (pv):** the amount borrowed or invested now.
- **Future value (fv):** what money will be worth later.
- **Principal:** the part of a payment that repays the amount borrowed.
- **Interest:** the extra paid for borrowing money.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_05_03',
          section_id: 'sec_x2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of what-if analysis and money formulas.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_41',
              lesson_id: 'les_x2_05_03',
              question: 'What does Goal Seek do?',
              options: [
                'Finds the input that gives a result you choose',
                'Sets a sales target for each branch automatically',
                'Searches the internet for data',
                'Finds every formula in the workbook that has an error',
              ],
              position: 1,
            },
            {
              id: 'q_x2_42',
              lesson_id: 'les_x2_05_03',
              question: 'Goal Seek can change how many input cells at once?',
              options: [
                'Up to three',
                'One',
                'None; it only reads',
                'Any number',
              ],
              position: 2,
            },
            {
              id: 'q_x2_43',
              lesson_id: 'les_x2_05_03',
              question: 'Cost ₦9,500, target margin 40%. Which formula gives the price?',
              options: [
                '=9500*0.4',
                '=9500/(1-0.4)',
                '=9500+(9500*0.4)',
                '=9500/0.4',
              ],
              position: 3,
            },
            {
              id: 'q_x2_44',
              lesson_id: 'les_x2_05_03',
              question: 'What does a two-variable data table show?',
              options: [
                'Two charts side by side',
                'Results for every combination of two inputs',
                'The two largest values',
                'Two copies of the same table, one for each person who uses it',
              ],
              position: 4,
            },
            {
              id: 'q_x2_45',
              lesson_id: 'les_x2_05_03',
              question: 'In =PMT($A2/12, B$1, -6000000) copied across a grid, what does $A2 do?',
              options: [
                'Adds 2% to the rate',
                'Converts the rate in A2 from naira into US dollars',
                'Locks the cell from editing',
                'Keeps reading the rate from column A',
              ],
              position: 5,
            },
            {
              id: 'q_x2_46',
              lesson_id: 'les_x2_05_03',
              question: 'For monthly payments on a loan at 24% a year, what rate goes into PMT?',
              options: [
                '24%*12, the yearly rate times twelve',
                '24%',
                '12%',
                '24%/12, which is 2% a month',
              ],
              position: 6,
            },
            {
              id: 'q_x2_47',
              lesson_id: 'les_x2_05_03',
              question: 'Why does PMT usually return a negative number?',
              options: [
                'Payments are money going out',
                'Interest rates are negative',
                'The formula has an error in one of its arguments',
                'The loan is cancelled',
              ],
              position: 7,
            },
            {
              id: 'q_x2_48',
              lesson_id: 'les_x2_05_03',
              question: 'In a repayment schedule, what happens to the interest part over time?',
              options: [
                'It disappears after month 1',
                'It stays exactly the same',
                'It shrinks as the balance falls',
                'It grows a little every month until the end',
              ],
              position: 8,
            },
            {
              id: 'q_x2_49',
              lesson_id: 'les_x2_05_03',
              question: 'What does FV calculate?',
              options: [
                'The average of a column of numbers in a table',
                'The first value in a list',
                'What regular savings will grow to',
                'The largest payment',
              ],
              position: 9,
            },
            {
              id: 'q_x2_50',
              lesson_id: 'les_x2_05_03',
              question: 'A repayment of ₦317,227 is covered by watches earning ₦8,000 each. Why use ROUNDUP?',
              options: [
                'Watches are sold in pairs',
                'Excel cannot divide without it',
                'Rounding down would fall short of the payment',
                'ROUNDUP makes the number look bigger and more impressive to managers',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_06',
      course_id: 'crs_excel_level2_67',
      title: 'Module 6: Automation and AI',
      position: 7,
      lessons: [
        {
          id: 'les_x2_06_01',
          section_id: 'sec_x2_06',
          title: '6.1 Automating repeated work: macros and scripts',
          type: 'article',
          summary: 'Recording macros, VBA, macro safety, Office Scripts, Apps Script and when to automate.',
          implementation_tip: 'Only enable macros in files you trust and expected.',
          content: `### Automating repeated work: macros and scripts

Every Monday Kemi formats the weekly sheet the same way: bold headers, a green header row, columns widened to fit. It's only two minutes, but it's two minutes every week, and she sometimes forgets a step. **Macros** and **scripts** do it in one click.

#### 1. Three tools, one idea

| Tool | Where it runs | Language |
|---|---|---|
| **Macros (VBA)** | Excel for Windows and Mac (desktop) | VBA (Visual Basic for Applications) |
| **Office Scripts** | Excel for the web, and desktop Excel with a work or school Microsoft 365 account | TypeScript |
| **Apps Script macros** | Google Sheets | JavaScript |

All three can **record** what you do and replay it, and all three let you edit the code afterwards. You don't need to be a programmer to start: record first, then read what was recorded.

#### 2. Recording a macro in Excel

1. Turn on the **Developer** tab: **File, Options, Customize Ribbon**, tick **Developer**. (On a Mac: **Excel, Preferences, Ribbon & Toolbar**.)
2. **Developer, Record Macro**. Name it \`FormatReport\`, store it in **This Workbook**, and click **OK**.
3. Do the steps once: select \`A1:K1\`, make it bold, add a light green fill, select columns A to K and double-click a column edge to fit them.
4. **Developer, Stop Recording**.

Now **Developer, Macros**, choose \`FormatReport\` and **Run**, and the steps replay. You can add a button to the sheet (**Developer, Insert, Button**) or a keyboard shortcut.

Click **Edit** to see the code. Recorded code is long and wordy; a tidied version looks like this:

![A tidied VBA macro called FormatReport: it makes the header row bold, fills it light green, and fits the column widths.](/lesson-images/excel-level-2/vba-macro.svg)

**Save as a macro-enabled workbook** (\`.xlsm\`). A normal \`.xlsx\` file can't keep macros, and Excel will warn you.

#### 3. Macro safety

Macros can do almost anything on your computer, including harmful things, so attackers use them to spread viruses through email attachments.

- **Only enable macros in files you trust**, from people you know, that you were expecting.
- Microsoft now **blocks macros by default** in files downloaded from the internet or received by email. Don't try to get round the block for a file you weren't expecting.
- If a file says "Enable content to view this document", be suspicious. Real reports rarely need it.
- Keep trusted macro files in a **trusted location** agreed with your IT team, rather than enabling macros everywhere.

![A safety check before enabling macros: do you know the sender, were you expecting the file, does it really need macros, and is it from a trusted location? If any answer is no, don’t enable them.](/lesson-images/excel-level-2/macro-safety.svg)

#### 4. Office Scripts in Excel for the web

On the **Automate** tab, click **Record Actions**, do your steps, and stop. The script is saved to your OneDrive and can be shared with colleagues and run on a schedule with Power Automate. The same formatting job as a script:

![An Office Script in TypeScript that does the same job as the macro: it gets the active sheet, makes the header row bold with a light green fill, and fits the columns.](/lesson-images/excel-level-2/office-script.svg)

Office Scripts need a **work or school** Microsoft 365 account. They can't reach outside the workbook as freely as VBA can, which makes them safer to share.

#### 5. Apps Script macros in Google Sheets

**Extensions, Macros, Record macro**. Do the steps, click **Save**, and give it a name. To see the code: **Extensions, Apps Script**.

![A Google Apps Script macro that formats the report: it gets the active sheet, sets the header row to bold with a light green background, and resizes the columns.](/lesson-images/excel-level-2/apps-script.svg)

The first time a script runs, Google asks you to **authorise** it. Read what it wants to access. A formatting macro shouldn't need your email or Drive.

#### 6. When to automate

A useful rule: automate a task if you do it **often**, it's **the same every time**, and **mistakes matter**. Don't automate a task you do twice a year; write a checklist instead. And always keep a copy of the workbook before running a new macro, because **Undo doesn't work** after most macros.

You can ask an AI assistant to explain or write a macro, but read the code before running it, and test it on a copy (Module 6, next lesson).

#### 7. Your turn

1. Record \`FormatReport\` in Excel or Google Sheets, then run it on a fresh sheet.
2. Open the code and find the line that sets the colour. Change it to a light blue and run it again.
3. Write down three tasks you repeat each week, and decide which one is worth automating.

#### 8. Learn more

- [Microsoft: quick start, create a macro](https://support.microsoft.com/en-us/office/quick-start-create-a-macro-741130ca-080d-49f5-9471-1e5fb3d581a8)
- [Microsoft: Office Scripts in Excel](https://learn.microsoft.com/en-us/office/dev/scripts/overview/excel)
- [Google: Google Sheets macros (Apps Script)](https://developers.google.com/apps-script/guides/sheets/macros)`,
          lecture_notes: `#### Key points
- Macros (VBA, desktop Excel), Office Scripts (Excel for the web, TypeScript) and Apps Script (Google Sheets, JavaScript) all record and replay steps.
- Save Excel workbooks with macros as .xlsm.
- Only enable macros in files you trust and expected; Microsoft blocks macros in downloaded files by default.
- Undo doesn't work after most macros: test on a copy.
- Automate tasks that are frequent, identical each time, and where mistakes matter.

#### Words to know
- **Macro:** a recorded or written set of steps that runs with one click.
- **VBA:** the programming language of desktop Excel macros.
- **.xlsm:** the file type for Excel workbooks that contain macros.
- **Authorise:** give a script permission to access your data.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_06_02',
          section_id: 'sec_x2_06',
          title: '6.2 AI helpers, checking their work, and sharing safely',
          type: 'article',
          summary: 'Good uses of Copilot and Gemini, four checks, data privacy, protection, sharing and README sheets.',
          implementation_tip: 'Recalculate every AI number yourself.',
          content: `### AI helpers, checking their work, and sharing safely

Kemi's company has started using AI helpers in spreadsheets: **Copilot in Excel** and **Gemini in Google Sheets**. They can explain formulas, suggest charts and summarise data from a plain-language request. They can also be confidently wrong. This lesson covers how to use them well, and how to protect and share a workbook others depend on.

#### 1. What AI helpers are good at

| Good use | Example request |
|---|---|
| **Explaining** a formula you didn't write | "Explain what this formula does, step by step." |
| **Writing** a first draft of a formula | "Write a formula that totals Orders[Total] for Lekki in December." |
| **Suggesting** a chart or pivot | "Suggest a chart comparing branch sales by month." |
| **Spotting** patterns to check | "What stands out in this table?" |
| **Writing** a macro or script draft | "Write an Apps Script that bolds the header row." |

Availability depends on your plan: Copilot comes with some Microsoft 365 plans, and Gemini with some Google Workspace and Google One plans. Check what your account includes. A free chat assistant can also help if you paste in a **formula** (not your data) and ask for an explanation.

#### 2. Check every answer

AI can misread a column, use the wrong range, or make up a number. Treat its answer as a **first draft from a new colleague**: useful, but checked before it goes to your manager.

![Four checks for an AI answer: recalculate it with your own formula; spot-check a few rows by hand; check it covers all the rows and the right columns; and ask whether it makes sense against what you already know.](/lesson-images/excel-level-2/check-ai.svg)

A real example: Kemi asked an assistant for "total December sales". It answered **₦81,000**. That's only **Abuja's** December, because her sheet still had the Abuja filter on. Her own SUMIFS gave **₦399,000**. The AI wasn't "lying"; it was answering from what it could see. Always clear filters and say exactly what you want: "Total the Total column for all rows where Month is Dec, ignoring any filters."

#### 3. Keep data private

- **Follow your organisation's rules** about which AI tools are approved. Approved business tools usually come with promises about how your data is handled; free personal tools may not.
- **Don't paste customer personal data** (names, phone numbers, addresses) into a tool that isn't approved for it. Data protection laws, such as Nigeria's and Kenya's data protection acts and the EU's GDPR, apply to spreadsheets too.
- When asking for help with a formula, share the **structure** ("column C has branch names, column H has totals"), not the real data.

#### 4. Protecting a workbook others use

Branch managers will use Kemi's dashboard, so she protects it from accidents (protection is about **mistakes**, not strong security):

| Protection | How (Excel) | Google Sheets |
|---|---|---|
| Lock formula cells, leave input cells editable | Unlock input cells (Format Cells, Protection), then **Review, Protect Sheet** | **Data, Protect sheets and ranges** |
| Stop sheets being added, deleted or renamed | **Review, Protect Workbook** | Share as Viewer or Commenter |
| Let only some people edit some ranges | **Review, Allow Edit Ranges** | Set permissions per protected range |

A sheet password is **not** strong security: tools to remove it exist. Use proper sharing permissions for anything confidential.

#### 5. Sharing and version history

- **Share a link, don't email copies.** Copies multiply, and nobody knows which is current. Share from OneDrive, SharePoint or Google Drive with **View** or **Edit** access as needed.
- **Version history** (File, Info, Version History in Excel online files; File, Version history in Google Sheets) lets you see who changed what and restore an earlier version. It's your safety net.
- **Document the workbook**: a **README** sheet at the front explaining what each sheet does, where the data comes from, how to refresh it, and who to ask. Add descriptions to your LAMBDA functions and named ranges.

![A README sheet at the front of the workbook, listing the purpose, the data sources, how to refresh, what each sheet does, and the owner to contact.](/lesson-images/excel-level-2/readme-sheet.svg)

#### 6. Your turn

1. Ask an AI helper (or a free chat assistant, with no real data) to explain the attainment formula from Module 2. Check its explanation against what you know.
2. Ask it for a formula for "December sales for Ikeja". Check its answer against your own SUMIFS: **₦127,000**.
3. Protect your Report sheet so only the drop-down cells can be changed, and add a README sheet.

#### 7. Learn more

- [Microsoft: get started with Copilot in Excel](https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a)
- [Google: collaborate with Gemini in Google Sheets](https://support.google.com/docs/answer/14218565)`,
          lecture_notes: `#### Key points
- AI helpers explain formulas, draft formulas and scripts, suggest charts and spot patterns.
- Check every AI answer: recalculate, spot-check rows, check coverage and filters, and sense-check.
- Use approved tools; don't paste customer personal data into unapproved ones.
- Protect sheets against mistakes, not as strong security; use sharing permissions for confidential data.
- Share links, not copies; use version history; add a README sheet.

#### Words to know
- **Copilot / Gemini:** AI helpers built into Excel and Google Sheets.
- **Protect Sheet:** locks cells so only unlocked ones can be edited.
- **Version history:** saved earlier versions of a file you can view or restore.
- **README sheet:** a front sheet that explains how the workbook works.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_06_03',
          section_id: 'sec_x2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of automation, AI helpers and sharing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_x2_51',
              lesson_id: 'les_x2_06_03',
              question: 'Which file type keeps VBA macros in Excel?',
              options: [
                '.csv',
                '.xlsx',
                '.xlsm',
                '.pdf',
              ],
              position: 1,
            },
            {
              id: 'q_x2_52',
              lesson_id: 'les_x2_06_03',
              question: 'Where do Office Scripts run?',
              options: [
                'Only in Word',
                'Only in Google Sheets, through the Extensions menu and Apps Script',
                'Only on phones',
                'Excel for the web, and desktop Excel with a work or school account',
              ],
              position: 2,
            },
            {
              id: 'q_x2_53',
              lesson_id: 'les_x2_06_03',
              question: 'How do you record a macro in Google Sheets?',
              options: [
                'Extensions, Macros, Record macro',
                'File, Export, Macro',
                'Insert, Chart, Macro',
                'Data, Pivot table, Record steps as a macro',
              ],
              position: 3,
            },
            {
              id: 'q_x2_54',
              lesson_id: 'les_x2_06_03',
              question: 'A file you weren’t expecting says “Enable content to view this document”. What should you do?',
              options: [
                'Forward it to colleagues first',
                'Rename it and then enable it',
                'Treat it as suspicious and don’t enable it',
                'Enable it straight away, because Excel would have blocked it if it were harmful',
              ],
              position: 4,
            },
            {
              id: 'q_x2_55',
              lesson_id: 'les_x2_06_03',
              question: 'Why test a new macro on a copy of the workbook?',
              options: [
                'Undo usually doesn’t work after a macro runs',
                'Copies run faster',
                'Macros only run on copies',
                'The original file can’t hold macros, only copies saved as .xlsm can',
              ],
              position: 5,
            },
            {
              id: 'q_x2_56',
              lesson_id: 'les_x2_06_03',
              question: 'An AI helper says December sales were ₦81,000, but your SUMIFS gives ₦399,000. What’s a likely cause?',
              options: [
                'SUMIFS is always wrong when used on tables with more than fifty rows',
                'A filter was still on, so the AI saw only some rows',
                'December has no orders',
                'The AI rounds every number',
              ],
              position: 6,
            },
            {
              id: 'q_x2_57',
              lesson_id: 'les_x2_06_03',
              question: 'What should you share when asking a public AI tool for formula help?',
              options: [
                'Every phone number in the sheet',
                'The full customer list, so the tool can see real examples of the data',
                'The structure of the data, not the customers’ details',
                'Your password',
              ],
              position: 7,
            },
            {
              id: 'q_x2_58',
              lesson_id: 'les_x2_06_03',
              question: 'What is sheet protection mainly good for?',
              options: [
                'Encrypting the whole computer',
                'Preventing accidental changes',
                'Stopping viruses',
                'Strong security for secret data',
              ],
              position: 8,
            },
            {
              id: 'q_x2_59',
              lesson_id: 'les_x2_06_03',
              question: 'Why share a link rather than emailing copies?',
              options: [
                'Email cannot carry spreadsheets',
                'Links make the file smaller, so it opens faster on old phones',
                'Copies can’t be opened',
                'Everyone works on one current version',
              ],
              position: 9,
            },
            {
              id: 'q_x2_60',
              lesson_id: 'les_x2_06_03',
              question: 'What belongs on a README sheet?',
              options: [
                'A list of deleted sheets',
                'Every formula in the workbook copied out in full, one per line',
                'The manager’s password',
                'Purpose, data sources, how to refresh and the owner',
              ],
              position: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_x2_07',
      course_id: 'crs_excel_level2_67',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_x2_07_01',
          section_id: 'sec_x2_07',
          title: '7.1 Capstone: the Sunrise Q4 interactive dashboard',
          type: 'article',
          summary: 'Build a branch dashboard with tables, a drop-down, LET and FILTER KPIs, an attainment grid, a slicer and a what-if box.',
          implementation_tip: 'Check every branch against the test-case table.',
          content: `### Capstone: the Sunrise Q4 interactive dashboard

Time to put everything together. Kemi's manager wants **one sheet** she can open on Monday, choose a branch from a drop-down, and see how it's doing against target, with numbers she can trust. You'll build it from the three practice files.

#### 1. The brief

![The finished Sunrise Q4 dashboard with All branches selected: 60 orders, sales of ₦843,000, profit of ₦352,300 at a 41.8% margin, and 101.6% of the quarter’s target. A line shows sales by month and bars compare the branches.](/lesson-images/excel-level-2/capstone-dashboard.svg)

Your workbook must have:

1. **Clean data** in tables: Orders (with Price, Total, Cost, Profit and Month columns, or loaded through Power Query), Products and Targets.
2. A **Report** sheet with a **branch drop-down** in \`B1\` that offers **All** plus the four branches.
3. **Four KPI cells** that react to the drop-down: orders, sales, profit with margin, and attainment against the quarter's target.
4. The **attainment grid** (branches by months) with a formula rule that turns missed targets red.
5. A **pivot chart** of sales by month with a **Payment slicer**.
6. A **what-if box**: the loan payment for a rate and length the user types in.
7. A **README** sheet, and protection so only the input cells can be changed.

#### 2. The drop-down with "All"

On a **Lists** sheet, build the options with one formula: \`=VSTACK("All", Targets[Branch])\`. (VSTACK stacks ranges on top of each other; it's in Excel for Microsoft 365 and Google Sheets. In older Excel, type the five names.) Then point the drop-down in \`B1\` at \`=Lists!$A$1#\`.

#### 3. KPI formulas that handle "All"

Each KPI uses LET to decide which rows count:

\`\`\`
=LET(
   b, $B$1,
   keep, IF(b = "All", Orders[Total] = Orders[Total], Orders[Branch] = b),
   SUM(FILTER(Orders[Total], keep))
)
\`\`\`

\`Orders[Total] = Orders[Total]\` is a trick that gives TRUE for every row, so "All" keeps everything. Use the same pattern for orders (\`ROWS(FILTER(...))\`), profit, and the target: for "All", the target is \`SUM(Targets[[Oct]:[Dec]])\`; for one branch, \`SUM(FILTER(Targets[[Oct]:[Dec]], Targets[Branch] = b))\`.

#### 4. Test cases

Choose each option in the drop-down and check every number. Don't move on until they all match:

| Branch | Orders | Sales | Profit | Margin | Target | Attainment |
|---|---|---|---|---|---|---|
| All | 60 | ₦843,000 | ₦352,300 | 41.8% | ₦830,000 | 101.6% |
| Ikeja | 19 | ₦217,500 | ₦95,000 | 43.7% | ₦220,000 | 98.9% |
| Lekki | 16 | ₦355,000 | ₦139,300 | 39.2% | ₦350,000 | 101.4% |
| Yaba | 13 | ₦136,500 | ₦58,000 | 42.5% | ₦140,000 | 97.5% |
| Abuja | 12 | ₦134,000 | ₦60,000 | 44.8% | ₦120,000 | 111.7% |

And in the attainment grid: Yaba November **48%** (red), Lekki December **85%** (red), Abuja December **135%**. **3** branches met their December target.

In the what-if box, 24% over 24 months on ₦6,000,000 must show **₦317,227**.

#### 5. Make it trustworthy

- **Cross-check one number two ways**, for example Lekki's sales with both the KPI formula and the pivot table.
- **Test the edge cases:** choose each branch, clear the drop-down (does anything show an error?), and add a fake order to the table to see the dashboard update, then undo.
- **Label every number** with what it is and the period ("Sales, Oct to Dec").
- **Write the README:** purpose, sources, how to refresh, owner.

#### 6. Extra challenges (choose one)

- Add a **month** drop-down too, so the KPIs show one month or the whole quarter.
- Load the monthly files through **Power Query** from a folder, so January can be added with Refresh.
- Record a macro or script that refreshes everything and formats the Report sheet.
- Write a two-sentence summary for the manager under the KPIs, using a formula: \`="Q4 sales were "&TEXT(SUM(Orders[Total]),"₦#,##0")&", "&TEXT(SUM(Orders[Total])/SUM(Targets[[Oct]:[Dec]]),"0%")&" of target."\`

#### 7. Before you finish

Go through the brief's seven points and the test-case table one more time. If everything matches, you've built something many offices would be glad to have.

#### 8. Learn more

- [Microsoft: overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c)
- [Microsoft: FILTER function](https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759)
- [Microsoft: LET function](https://support.microsoft.com/en-us/office/let-function-34842dd8-b92b-4d3f-b325-b8b8f9908999)
- [Microsoft: use slicers to filter data](https://support.microsoft.com/en-us/office/use-slicers-to-filter-data-249f966b-a9d5-4b0f-b31a-12651785d29d)
- [Microsoft: PMT function](https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441)`,
          lecture_notes: `#### Key points
- The dashboard combines tables, a drop-down, LET and FILTER KPIs, an attainment grid with formula highlighting, a pivot chart with a slicer, a what-if box, a README and protection.
- "All" is handled with IF(b="All", Orders[Total]=Orders[Total], Orders[Branch]=b).
- All branches: 60 orders, ₦843,000 sales, 101.6% of target.
- Check every option against the test-case table, and cross-check one number two ways.

#### Words to know
- **KPI:** a key performance indicator, a headline number such as sales or attainment.
- **VSTACK:** a function that stacks ranges on top of each other.
- **Test case:** an input with a known correct result, used to check your work.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_x2_07_02',
          section_id: 'sec_x2_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, key ideas, course numbers, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

You've covered a lot. This lesson pulls it together so you can revise efficiently before the final test.

#### 1. The big picture

![The Level 2 toolkit in four groups: reliable data (tables, Power Query, validation), powerful formulas (dynamic arrays, LET and LAMBDA, lookups), summaries (pivots, slicers, GROUPBY, QUERY), and decisions and automation (Goal Seek, data tables, PMT, macros, AI with checks).](/lesson-images/excel-level-2/big-picture.svg)

#### 2. Key ideas by module

| Module | Remember |
|---|---|
| **1. Working like a pro** | Tables grow and use names like Orders[Qty]; [@Qty] is "this row". Dynamic arrays spill; #SPILL! means something's in the way. Multiply FILTER conditions for AND, add for OR. |
| **2. Smarter formulas** | LET names parts; the last argument is the result. LAMBDA plus Name Manager makes your own functions. INDEX and MATCH (or nested XLOOKUP) for two-way lookups; XLOOKUP(1, (a)*(b), ...) for several conditions. |
| **3. Summaries** | Build pivots from tables and refresh. Group dates; show % of Grand Total; calculated fields divide sums. Slicers filter; Report Connections link them. GROUPBY in Microsoft 365; QUERY in Google Sheets. |
| **4. Clean, reliable data** | Power Query records applied steps and replays them on Refresh. Validation stops bad typing (not pasting). Formula rules need the $ in =$H2. Trace Precedents finds the cause. |
| **5. What-if and money** | Goal Seek works backwards. Data tables or mixed-reference grids show many results. PMT: match the rate to the period; payments are negative. |
| **6. Automation and AI** | Record, then read the code. .xlsm for macros. Only enable macros you trust. Check every AI answer; keep personal data out of unapproved tools. Share links; use version history. |

#### 3. Numbers from the course

| Fact | Value |
|---|---|
| Q4 orders and sales | 60 orders, ₦843,000 |
| Profit and margin | ₦352,300, 41.8% |
| Best month | December, ₦399,000 |
| Biggest branch | Lekki, ₦355,000 (42.1%) |
| Abuja in December | 5 orders, ₦81,000 |
| Weakest month for any branch | Yaba, November, 48% |
| Power bank price for a 40% margin | ₦15,833 |
| ₦6,000,000 at 24% over 24 months | ₦317,227 a month |

#### 4. Common mistakes

- Pointing formulas at fixed ranges instead of tables, so new rows are missed.
- Putting a spilling formula where cells are already used (#SPILL!) or inside a table.
- Adding FILTER conditions with + when you meant AND (use *).
- Forgetting the $ in mixed references and formula rules.
- Forgetting to refresh pivot tables and queries.
- Typing over a Power Query table instead of fixing the step.
- Using a yearly rate with monthly payments in PMT.
- Enabling macros in a file you weren't expecting.
- Trusting an AI number without recalculating it.

#### 5. How to prepare

1. Retake any module quiz where you scored less than full marks, and read the explanations.
2. Rebuild one thing from each module without looking: a FILTER, a LET, a two-way lookup, a pivot with a slicer, a validation rule, a PMT.
3. Read the key points at the end of each lesson.
4. Take the test somewhere quiet. You have 45 minutes for 30 questions, about a minute and a half each.

Good luck. And keep going: [SQL for Beginners](/courses/sql-for-beginners) and [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio) are natural next steps.`,
          lecture_notes: `#### Key points
- Four groups: reliable data, powerful formulas, summaries, and decisions and automation.
- Revise the common mistakes: fixed ranges, #SPILL!, + for AND, missing $, no refresh, typing over queries, yearly rates in PMT, unsafe macros, unchecked AI.
- Retake quizzes, rebuild one skill per module, then take the test somewhere quiet.

#### Words to know
- **Final test:** 30 questions, 45 minutes, 70% to pass.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
