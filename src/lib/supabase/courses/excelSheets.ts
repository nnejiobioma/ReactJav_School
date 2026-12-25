import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Excel and Google Sheets: Zero to Pro. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const EXCEL_SHEETS_COURSE: Course = {
  id: 'crs_excel_sheets_53',
  instructor_id: 'usr_instructor_001',
  title: 'Excel and Google Sheets: Zero to Pro',
  slug: 'excel-and-google-sheets',
  description: 'Learn spreadsheets from your very first cell to the skills employers ask for. Enter and format data, build tidy tables, and write formulas with SUM, AVERAGE and COUNT; understand relative and absolute references; make decisions with IF, AND, OR and IFERROR; look up values with XLOOKUP and VLOOKUP; summarise with SUMIFS, COUNTIFS and pivot tables; clean messy text and work with dates; build charts, conditional formatting and a simple dashboard; share and protect your work; and use AI to write and explain formulas while checking every result. Every lesson shows both Microsoft Excel and Google Sheets, and you can do the whole course free. No experience needed. Ends with a capstone report and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Turn messy lists into clear answers, reports and charts, in the tool almost every job uses.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Formulas & Functions',
    'Relative & Absolute References',
    'IF, AND, OR & IFERROR',
    'XLOOKUP & VLOOKUP',
    'SUMIFS & COUNTIFS',
    'Pivot Tables',
    'Cleaning Data & Dates',
    'Charts & Dashboards',
    'Using AI with Spreadsheets',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/excel-and-google-sheets.svg',
  is_published: true,
  created_at: '2026-12-25T12:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_excel_sheets_53',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_xls_00',
      course_id: 'crs_excel_sheets_53',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_xls_00_00',
          section_id: 'sec_xls_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Download the practice files in Module 1 before you start practising.',
          content: `### Welcome to Excel and Google Sheets: Zero to Pro

Spreadsheets are everywhere. Shops track sales in them, schools track marks, churches track donations, NGOs track projects and almost every office job advert asks for "good Excel skills". A spreadsheet turns a long, messy list into answers: totals, averages, the best-selling product, the branch that needs help.

This course takes you from your very first cell to the skills employers actually test: formulas, lookups, summaries, pivot tables, charts and dashboards. You'll learn **Microsoft Excel** and **Google Sheets** side by side, because most workplaces use one or the other, and the skills carry straight across.

![How a spreadsheet helps: you type raw data into rows, formulas do the maths, summaries answer questions, and charts show the answer at a glance.](/lesson-images/excel-sheets/what-spreadsheets-do.svg)

#### 1. What you'll be able to do by the end

- Find your way around a workbook, enter data correctly and keep it in a tidy table.
- Write formulas with \`SUM\`, \`AVERAGE\`, \`MIN\`, \`MAX\` and \`COUNT\`, and copy them down hundreds of rows.
- Use relative and absolute references (\`$A$1\`) so copied formulas stay correct.
- Make decisions with \`IF\`, \`AND\`, \`OR\`, \`IFS\` and \`IFERROR\`.
- Pull information from another table with \`XLOOKUP\` and \`VLOOKUP\`.
- Summarise data with \`SUMIFS\`, \`COUNTIFS\`, \`AVERAGEIFS\` and **pivot tables**.
- Clean messy text, remove duplicates and work with dates.
- Build charts, highlight results with conditional formatting and put together a one-page dashboard.
- Share and protect your work, and use AI to write and explain formulas while checking every answer.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No spreadsheet experience needed |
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

**A running example.** You'll follow *Kemi*, a made-up assistant at **Sunrise Mobile Accessories**, a small shop with three branches in Lagos, Nigeria: **Ikeja**, **Lekki** and **Yaba**. They sell phone cases, screen protectors, chargers, power banks and earbuds. Kemi's manager keeps asking questions: "How much did we sell in November?", "Which branch is doing best?", "What should we restock?". Every lesson uses the same small sales sheet, so you can check your answers against hers.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Spreadsheet basics** | Workbooks, cells and data types; formatting, sorting, filtering and tidy tables | About 1 hour 15 minutes |
| **2. Formulas** | Your first formulas and functions; relative and absolute references, and fixing errors | About 1 hour 30 minutes |
| **3. Decisions and lookups** | IF, AND, OR, IFS and IFERROR; XLOOKUP and VLOOKUP | About 1 hour 30 minutes |
| **4. Summarising data** | SUMIFS, COUNTIFS and AVERAGEIFS; pivot tables | About 1 hour 30 minutes |
| **5. Clean data and dates** | Cleaning text, duplicates and drop-down lists; dates and times | About 1 hour 15 minutes |
| **6. Charts, sharing and AI** | Charts, conditional formatting and dashboards; sharing, protecting and AI | About 1 hour 30 minutes |
| **7. Capstone and final test** | A full monthly report for Sunrise, then revision | About 2 hours |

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

- **A computer** with a modern web browser. You *can* use a phone app, but formulas are much easier on a larger screen with a keyboard.
- **A spreadsheet app.** Either works, and both have a free route:
  - **Google Sheets**: free with any Google account, in your browser.
  - **Microsoft Excel**: the desktop app comes with Microsoft 365; **Excel for the web** is free with a Microsoft account.
- **The practice files**, which you'll download in Module 1.
- **About 3 hours a week**, ideally in short sessions where you type the formulas yourself.

> **Free route:** Google Sheets or Excel for the web. Everything in this course works in both, and the few small differences are pointed out where they matter.

**Type every formula yourself.** Copying and pasting is tempting, but typing builds the habit. When a formula shows an error, don't panic: Module 2 shows you what each error means and how to fix it.

#### 6. Excel or Google Sheets?

They are more alike than different. The grid, the formulas and most function names are the same, so \`=SUM(G2:G13)\` works in both. The main differences are in menus (where a button lives) and a few newer features. When the steps differ, lessons show both, like this:

- **Excel:** Data tab, then Sort.
- **Sheets:** Data menu, then Sort range.

#### 7. Related ReactJav courses

- [Data Analysis with AI](/courses/data-analysis-with-ai): the next step, using AI to analyse bigger data sets.
- [SQL for Beginners](/courses/sql-for-beginners): when your data outgrows a spreadsheet.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): put your new reports to work.
- The [Data Analyst career path](/career-paths/data-analyst) shows how these courses fit together.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Spreadsheets turn lists of raw data into answers, summaries and charts.
- The course teaches Microsoft Excel and Google Sheets side by side; the skills carry across.
- Everything can be done free with Google Sheets or Excel for the web.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Spreadsheet:** a grid of rows and columns for storing and calculating data.
- **Workbook:** one spreadsheet file, which can hold several sheets.
- **Formula:** an instruction that calculates a value, always starting with =.
- **Function:** a ready-made formula with a name, such as SUM or AVERAGE.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_xls_00_01',
          section_id: 'sec_xls_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_pre_1',
              lesson_id: 'les_xls_00_01',
              question: 'What does every spreadsheet formula start with?',
              options: [
                'A hash sign (#)',
                'An equals sign (=)',
                'The word FORMULA',
                'A dollar sign ($)',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_xls_pre_2',
              lesson_id: 'les_xls_00_01',
              question: 'In a spreadsheet, what is B3?',
              options: [
                'The cell in row B, column 3',
                'The third sheet in the workbook',
                'A formula that adds B and 3',
                'The cell in column B, row 3',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_xls_pre_3',
              lesson_id: 'les_xls_00_01',
              question: 'Which function adds up a range of numbers?',
              options: [
                'PLUS',
                'COUNT',
                'TOTAL',
                'SUM',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_xls_pre_4',
              lesson_id: 'les_xls_00_01',
              question: 'What does the $ do in a reference like $A$1?',
              options: [
                'It hides the cell from other people who view it',
                'It turns the formula into plain text',
                'It keeps the reference fixed when copied',
                'It formats the cell as an amount of money',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_xls_pre_5',
              lesson_id: 'les_xls_00_01',
              question: 'You have a product code and want its price from another table. Which function fits best?',
              options: [
                'XLOOKUP',
                'TRIM',
                'SUMIF',
                'TODAY',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_xls_pre_6',
              lesson_id: 'les_xls_00_01',
              question: 'What does a pivot table do?',
              options: [
                'Protects the sheet with a password before sharing',
                'Summarises data, such as totals by branch, in a few clicks',
                'Turns a finished chart back into rows of numbers',
                'Rotates the whole sheet so rows become columns',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_xls_pre_7',
              lesson_id: 'les_xls_00_01',
              question: 'A cell shows #DIV/0!. What does that usually mean?',
              options: [
                'The file is damaged and has to be rebuilt',
                'Another person is editing that cell right now',
                'A formula divided by zero or an empty cell',
                'The number is too large for the cell to display',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_xls_pre_8',
              lesson_id: 'les_xls_00_01',
              question: 'An AI assistant writes a formula for you. What should you do before using its result in a report?',
              options: [
                'Check it against a few numbers you can work out yourself',
                'Paste your customers’ private details so it can test',
                'Nothing, because AI formulas are always correct',
                'Ask it the same question again and use the shorter answer',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_01',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 1: Spreadsheet basics',
      position: 2,
      lessons: [
        {
          id: 'les_xls_01_01',
          section_id: 'sec_xls_01',
          title: '1.1 Workbooks, cells and your practice file',
          type: 'article',
          summary: 'The parts of a spreadsheet, moving around, types of data, and opening the Sunrise practice file.',
          implementation_tip: 'Check that numbers sit on the right of their cells.',
          content: `### Workbooks, cells and your practice file

Before formulas and charts, you need to feel at home in the grid. This lesson covers the parts of a spreadsheet, how to enter data so formulas can use it, and how to open the Sunrise practice file in Excel or Google Sheets.

#### 1. The parts of a spreadsheet

- **Workbook:** the whole file. In Excel it's an \`.xlsx\` file; in Google Sheets it lives in your Google Drive.
- **Sheet** (or worksheet): one page inside the workbook, shown as tabs along the bottom. A workbook can have many, such as *Sales* and *Products*.
- **Columns** run down the page and are named with letters: A, B, C... After Z come AA, AB and so on.
- **Rows** run across and are numbered: 1, 2, 3...
- **Cell:** the box where a column and a row meet. Its **address** is the column letter then the row number, so **C5** is column C, row 5.
- **Range:** a block of cells, written as first cell, a colon, last cell. **A1:A10** is ten cells in column A; **B2:D4** is a 3-by-3 block.
- **Formula bar:** the long box above the grid. It shows what is *really* in the selected cell, including any formula behind a number.

![A spreadsheet with column letters A to D across the top and row numbers down the side. Cell D2 is selected and the formula bar shows its formula, =B2*C2, while the cells B2 and C2 it uses are highlighted.](/lesson-images/excel-sheets/parts-of-a-sheet.svg)

#### 2. Getting around quickly

You'll move faster with a few keys. They work in both apps (on a Mac, use Cmd instead of Ctrl):

| Key | What it does |
|---|---|
| **Arrow keys** | Move one cell |
| **Enter** / **Tab** | Confirm and move down / right |
| **Ctrl + Arrow** | Jump to the edge of the data |
| **Ctrl + Home** | Go back to A1 |
| **Shift + Arrow** | Select a range |
| **Ctrl + Z** | Undo (your best friend) |
| **F2** | Edit the selected cell (Excel; in Sheets press Enter) |

#### 3. Types of data

A spreadsheet treats each entry as one of a few types, and formulas only work properly when the type is right.

- **Numbers:** \`4\`, \`3500\`, \`0.15\`. Numbers line up on the **right** of the cell by default.
- **Text:** \`Phone case\`, \`S-1001\`. Text lines up on the **left**.
- **Dates:** \`2026-11-02\`. Behind the scenes, a date is a number (the count of days since a starting date), which is why you can subtract one date from another.
- **True/false values:** \`TRUE\` and \`FALSE\`, which you'll meet with \`IF\` in Module 3.

**The alignment test.** If you type a price and it sits on the left, the spreadsheet thinks it's **text**, and \`SUM\` will quietly ignore it. Common causes: a space before the number, typing the currency sign as part of it (\`N3500\`), or copying from a website. Type plain numbers and add the currency with **formatting** instead (next lesson).

#### 4. Entering data well

- **One thing per cell.** Put the quantity and the price in separate cells, not "4 at 3500".
- **Same type down a column.** Every cell in the *Qty* column should be a number.
- **No blank rows** in the middle of your data. Blank rows break sorting, filtering and pivot tables.
- **Headers in row 1,** each one short and unique: *Date, Order, Branch, Product, Qty, Unit price, Total*.

#### 5. Open the practice file

Sunrise's November sales are in a small file you can download and open in either app:

- [sunrise-sales.csv](/course-files/excel-and-google-sheets/sunrise-sales.csv): 12 orders, with columns Date, Order, Branch, Product, Qty, Unit price and Total.
- [sunrise-products.csv](/course-files/excel-and-google-sheets/sunrise-products.csv): the product list with each category and price. You'll use it for lookups in Module 3.

A **CSV** file ("comma-separated values") is plain text that any spreadsheet can open.

**In Google Sheets:** create a blank spreadsheet, then **File, Import, Upload**, choose \`sunrise-sales.csv\` and pick **Insert new sheet(s)**. Rename the tab **Sales**. Import the products file the same way and name its tab **Products**.

**In Excel:** open \`sunrise-sales.csv\` directly (File, Open), then **File, Save As** and choose **Excel Workbook (.xlsx)** so you keep your formulas and formatting. Add the products data as a second sheet named **Products** (copy and paste it in).

Check you see **12 orders** in rows 2 to 13, and that the *Qty*, *Unit price* and *Total* numbers sit on the **right** of their cells.

![The Sunrise sales sheet: columns A to G hold Date, Order, Branch, Product, Qty, Unit price and Total, with the first six of the twelve orders shown.](/lesson-images/excel-sheets/sales-sheet.svg)

#### 6. Saving and versions

- **Google Sheets** saves every change automatically. **File, Version history** lets you go back to an earlier version.
- **Excel desktop** saves when you press **Ctrl + S**, unless the file is stored in OneDrive with **AutoSave** switched on. Save early and often.

#### A real example

Kemi's manager used to keep sales in a notebook. At the end of each month someone added everything up with a calculator, and the totals never agreed twice. Kemi types each order into one row, with the same seven columns every time. It takes a few seconds per order, and from now on every total is one formula away.

#### Your turn

1. Open the practice file in Excel or Google Sheets and rename the tabs **Sales** and **Products**.
2. Click cell **G2** and look at the formula bar. What is in it?
3. Use **Ctrl + Down arrow** to jump to the last order. Which row is it on?
4. In an empty cell, type \`N3500\` and then \`3500\`. Which one sits on the left? Delete them both.

#### Official pages

- [Google Sheets: import data sets](https://support.google.com/docs/answer/40608)
- [Microsoft: free Excel for the web](https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web)
- [Excel keyboard shortcuts](https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-excel-1798d9d5-842a-42b8-9c99-9b7213f0040f)
- [Google Sheets keyboard shortcuts](https://support.google.com/docs/answer/181110)`,
          lecture_notes: `#### Key points
- A workbook holds sheets; a sheet is a grid of columns (letters) and rows (numbers).
- A cell address is column then row, such as C5; a range is first:last, such as A1:A10.
- The formula bar shows what is really in a cell.
- Numbers sit on the right and text on the left; a number on the left is probably stored as text.
- Keep one thing per cell, one type per column, headers in row 1 and no blank rows.

#### Words to know
- **Cell address:** the column letter and row number of a cell, such as B3.
- **Range:** a block of cells, such as A2:G13.
- **CSV:** a plain-text file of values separated by commas.
- **Formula bar:** the box that shows a cell’s real contents.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_xls_01_02',
          section_id: 'sec_xls_01',
          title: '1.2 Formatting, sorting, filtering and tidy tables',
          type: 'article',
          summary: 'Number formats, freezing headers, sorting, filters, tidy data and tables.',
          implementation_tip: 'Always sort the whole table, never one column.',
          content: `### Formatting, sorting, filtering and tidy tables

A spreadsheet that's easy to read gets used. A messy one gets ignored, or worse, misread. This lesson covers number formats, making headers stand out, freezing the top row, sorting, filtering and turning your data into a proper table.

#### 1. Number formats: change the look, not the value

**Formatting** changes how a value *looks*, never what it *is*. If cell F2 holds \`3500\`, you can show it as \`3,500\`, \`₦3,500.00\` or \`3.5K\`, and every formula still sees \`3500\`.

- **Excel:** Home tab, the *Number format* box (or press **Ctrl + 1** for all options).
- **Sheets:** Format menu, then Number, or the **123** button on the toolbar.

Useful formats:

| Format | Example | Use it for |
|---|---|---|
| Number with thousands separator | 228,500 | Quantities and money |
| Currency | ₦228,500.00 | Prices and totals |
| Percentage | 45.5% | Shares and growth |
| Date | 2 Nov 2026 | Any date |

**Rounding on screen is not rounding in the cell.** If a cell shows \`19,042\` but really holds \`19041.666...\`, formulas use the full number. That's usually what you want. To change the stored value, use the \`ROUND\` function in Module 2.

#### 2. Make it readable

- **Bold the header row** and give it a light fill colour.
- **Freeze the top row** so headers stay visible as you scroll:
  - **Excel:** View tab, Freeze Panes, Freeze Top Row.
  - **Sheets:** View menu, Freeze, 1 row.
- **Widen columns** to fit: double-click the line between two column letters.
- **Align** headers with their data (numbers right, text left) and avoid merging cells inside your data: merged cells break sorting and copying.

#### 3. Sorting

Sorting puts rows in order, such as the biggest orders first.

1. Click any cell inside your data.
2. **Excel:** Data tab, **Sort**, then choose the column (*Total*) and the order (*Largest to Smallest*). Make sure *My data has headers* is ticked.
3. **Sheets:** Data menu, **Sort range**, then *Advanced range sorting options*, tick *Data has header row*, and choose *Total, Z to A*.

**The golden rule of sorting:** always sort the **whole table**, never one column on its own. If you sort only the *Total* column, the totals get separated from their orders and your data is ruined. If that happens, press **Ctrl + Z** straight away.

Sorted by *Total*, largest first, Sunrise's biggest order is **S-1010** at **₦36,000** and the smallest is **S-1009** at **₦10,000**.

#### 4. Filtering

A **filter** hides rows that don't match, without deleting anything.

- **Excel:** Data tab, **Filter**. Small arrows appear in the header row.
- **Sheets:** Data menu, **Create a filter** (or the funnel button).

Click the arrow on *Branch* and tick only **Ikeja** to see Ikeja's 4 orders. Click the arrow again and choose *Select all* to show everything. Filters are perfect for quick questions; for totals by branch you'll use formulas and pivot tables later.

![A filter on the Branch column: only the four Ikeja orders light up, while the Lekki and Yaba orders fade out.](/lesson-images/excel-sheets/filter-ikeja.svg)

#### 5. Tidy data: the rules that make everything else work

Pivot tables, charts and most formulas expect **tidy data**:

1. **One row per record** (one order per row).
2. **One column per kind of information** (*Branch* in one column, *Qty* in another).
3. **One header row**, at the top, with unique names.
4. **No totals, notes or blank rows** inside the data. Put totals in a separate area or sheet.

![A comparison: a messy sheet with merged titles, blank rows and totals mixed in, next to a tidy table with one header row, one order per row and no gaps.](/lesson-images/excel-sheets/tidy-vs-messy.svg)

#### 6. Turn it into a table

Both apps can mark your data as a **table**, which adds filter buttons, banded rows and, in Excel, formulas that copy themselves down automatically.

- **Excel:** click inside the data and press **Ctrl + T** (or Home, *Format as Table*). Tick *My table has headers*. Excel calls it *Table1*; rename it **Sales** on the *Table Design* tab.
- **Sheets:** Format menu, **Convert to table**.

> **Changes often (last checked December 2026).** Google Sheets added *Convert to table* in 2024, and table features in both apps keep growing. For the current details, see [Microsoft: overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c).

#### A real example

Kemi's manager asks, "Which were our three biggest orders in November?" Kemi sorts the whole table by *Total*, largest first, and reads off the top three rows. Then she presses **Ctrl + Z** to put the orders back in date order. Thirty seconds, and nothing was retyped.

#### Your turn

1. Format *Unit price* and *Total* with a thousands separator (or as naira currency).
2. Bold row 1 and freeze it, then scroll down to check it stays visible.
3. Sort the whole table by *Total*, largest first. Which order is at the top? Undo the sort.
4. Add a filter and show only **Yaba** orders. How many are there?

#### Official pages

- [Microsoft: freeze panes](https://support.microsoft.com/en-us/office/freeze-panes-to-lock-rows-and-columns-dab2ffc9-020d-4026-8121-67dd25f2508f)
- [Microsoft: overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c)
- [Google Sheets: sort and filter your data](https://support.google.com/docs/answer/3540681)`,
          lecture_notes: `#### Key points
- Formatting changes how a value looks, not the value formulas use.
- Bold and freeze the header row; avoid merged cells inside data.
- Always sort the whole table, never a single column.
- Filters hide rows without deleting them.
- Tidy data has one row per record, one column per kind of information and no blank rows or totals inside it.

#### Words to know
- **Number format:** how a number is displayed, such as currency or percentage.
- **Freeze panes:** keeping rows or columns visible while you scroll.
- **Filter:** temporarily showing only rows that match a condition.
- **Tidy data:** data laid out with one record per row and one variable per column.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_xls_01_03',
          section_id: 'sec_xls_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of spreadsheet basics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_01',
              lesson_id: 'les_xls_01_03',
              question: 'What is the address of the cell in column D, row 7?',
              options: [
                'D:7',
                '7D',
                'R7D',
                'D7',
              ],
              position: 1,
            },
            {
              id: 'q_xls_02',
              lesson_id: 'les_xls_01_03',
              question: 'You type a price and it lines up on the left of the cell. What is the most likely problem?',
              options: [
                'It is stored as text, so SUM may ignore it',
                'It has been formatted as currency by mistake',
                'The column is too narrow to show all of it',
                'It is a number too large to show in full',
              ],
              position: 2,
            },
            {
              id: 'q_xls_03',
              lesson_id: 'les_xls_01_03',
              question: 'A cell shows ₦3,500.00. What does a formula that uses this cell see?',
              options: [
                'Nothing until the format is removed',
                'The text "₦3,500.00"',
                'The number 3500',
                'The number 350000',
              ],
              position: 3,
            },
            {
              id: 'q_xls_04',
              lesson_id: 'les_xls_01_03',
              question: 'You want to put the biggest orders first. What must you be careful to do?',
              options: [
                'Delete the header row before you start sorting',
                'Sort the whole table, not just the Total column',
                'Copy all the data into a new file first',
                'Sort each column separately, one at a time',
              ],
              position: 4,
            },
            {
              id: 'q_xls_05',
              lesson_id: 'les_xls_01_03',
              question: 'Which layout is tidy data?',
              options: [
                'A title merged across the top and totals between weeks',
                'Quantity and price typed together, such as "4 at 3500"',
                'Each order spread across two rows to make it readable',
                'One order per row, one header row, no blank rows',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_02',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 2: Formulas',
      position: 3,
      lessons: [
        {
          id: 'les_xls_02_01',
          section_id: 'sec_xls_02',
          title: '2.1 Your first formulas and functions',
          type: 'article',
          summary: 'Writing formulas, order of operations, the fill handle, SUM, AVERAGE, MIN, MAX, COUNT and ROUND.',
          implementation_tip: 'Point at cells instead of typing numbers into formulas.',
          content: `### Your first formulas and functions

This is where spreadsheets become powerful. A **formula** calculates a value from other cells, and it updates by itself when those cells change. In this lesson you'll write formulas by hand, use the most common functions and copy a formula down a whole column.

#### 1. Writing a formula

Every formula starts with an **equals sign**. Click an empty cell and type:

\`\`\`
=4*3500
\`\`\`

Press Enter and the cell shows **14000**. But typing numbers into formulas misses the point. Instead, **point at cells**:

\`\`\`
=E2*F2
\`\`\`

This multiplies the quantity in E2 by the unit price in F2. Change E2 from 4 to 5 and the answer updates instantly. That's the magic: formulas follow the data.

**The maths symbols:**

| Symbol | Meaning | Example |
|---|---|---|
| \`+\` | Add | \`=E2+E3\` |
| \`-\` | Subtract | \`=G2-G3\` |
| \`*\` | Multiply | \`=E2*F2\` |
| \`/\` | Divide | \`=G2/E2\` |
| \`^\` | Power | \`=2^3\` gives 8 |

**Order of operations.** Spreadsheets do brackets first, then powers, then multiply and divide, then add and subtract. So \`=2+3*4\` is **14**, not 20. Use brackets to be clear: \`=(2+3)*4\` is **20**.

#### 2. Copy a formula down with the fill handle

In the practice file, *Total* already has values. Pretend it doesn't: in an empty column (say H), click **H2**, type \`=E2*F2\` and press Enter.

Now click H2 again. The small square at the bottom-right corner of the selected cell is the **fill handle**. **Double-click it** and the formula copies down to row 13, next to every order. Click H5 and look at the formula bar: it says \`=E5*F5\`. The spreadsheet adjusted the row numbers for you. You'll see why in the next lesson.

![Copying a formula down: H2 holds =E2*F2, and after double-clicking the fill handle every row has its own version, such as =E5*F5 in row 5.](/lesson-images/excel-sheets/fill-handle.svg)

#### 3. Functions: ready-made formulas

A **function** is a named formula. You give it a range in brackets and it does the work:

| Function | What it does | Sunrise example | Answer |
|---|---|---|---|
| \`SUM\` | Adds numbers | \`=SUM(G2:G13)\` | 228,500 |
| \`AVERAGE\` | The mean | \`=AVERAGE(G2:G13)\` | 19,041.67 |
| \`MAX\` | The largest | \`=MAX(G2:G13)\` | ₦36,000 |
| \`MIN\` | The smallest | \`=MIN(G2:G13)\` | ₦10,000 |
| \`COUNT\` | How many **numbers** | \`=COUNT(G2:G13)\` | 12 |
| \`COUNTA\` | How many **non-empty** cells | \`=COUNTA(B2:B13)\` | 12 |
| \`ROUND\` | Rounds to a number of decimals | \`=ROUND(AVERAGE(G2:G13),0)\` | ₦19,042 |

So in November Sunrise sold **34** items in **12** orders, worth **₦228,500** in total, and the average order was about **₦19,042**.

**COUNT or COUNTA?** \`COUNT\` counts only numbers, so \`=COUNT(B2:B13)\` on the *Order* column (which holds text like *S-1001*) gives **0**. Use \`COUNTA\` to count entries of any kind.

**Functions inside functions.** \`=ROUND(AVERAGE(G2:G13),0)\` works from the inside out: first the average, then the rounding. That's called **nesting**.

#### 4. Quick ways to sum

- **AutoSum:** click the cell under a column of numbers and press **Alt + =** (Excel) or use the **Σ** button (both apps). The spreadsheet guesses the range; check it before pressing Enter.
- **The status bar:** select some numbers and look at the bottom-right of the window. Both apps show the **sum** (and in Excel, the average and count) without writing any formula. In Sheets, click it to choose other calculations. It's the fastest way to check a total.

![Six common functions applied to the Total column of the Sunrise sales sheet, with their answers.](/lesson-images/excel-sheets/functions-summary.svg)

#### 5. Seeing formulas, not answers

To check your work, show every formula at once:

- **Excel:** Formulas tab, **Show Formulas** (or **Ctrl + \`**, the key left of 1).
- **Sheets:** View menu, Show, **Formulas**.

Press it again to go back to the answers.

#### A real example

Kemi's manager asks for "the total for November, the average order and the biggest sale". Kemi writes three formulas under the data: \`=SUM(G2:G13)\`, \`=ROUND(AVERAGE(G2:G13),0)\` and \`=MAX(G2:G13)\`. Next month she pastes December's orders in the same columns, extends the ranges, and the answers update by themselves.

#### Your turn

1. In column H, rebuild the totals with \`=E2*F2\` and copy it down. Do your results match column G?
2. Write formulas for the total sales, the average order, the largest and smallest order, and the number of orders.
3. Use \`SUM\` on the *Qty* column. Do you get **34**?
4. Select G2:G13 and check the total in the status bar.

#### Official pages

- [Microsoft: overview of formulas in Excel](https://support.microsoft.com/en-us/office/overview-of-formulas-in-excel-ecfdc708-9162-49e8-b993-c311f47ca173)
- [Microsoft: SUM function](https://support.microsoft.com/en-us/office/sum-function-043e1c7d-7726-4e80-8f32-07b23e057f89)
- [Google Sheets function list](https://support.google.com/docs/table/25273): every function in Sheets, with examples`,
          lecture_notes: `#### Key points
- Every formula starts with = and should point at cells, not typed-in numbers.
- Brackets come first, then powers, then * and /, then + and -.
- Double-click the fill handle to copy a formula down every row.
- SUM, AVERAGE, MAX, MIN, COUNT and COUNTA cover most everyday questions.
- COUNT counts numbers only; COUNTA counts any non-empty cell.

#### Words to know
- **Formula:** a calculation that starts with =.
- **Function:** a named, ready-made formula such as SUM.
- **Argument:** a value or range you give a function inside its brackets.
- **Fill handle:** the small square at the corner of a selected cell, used to copy formulas.
- **Nesting:** putting one function inside another.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_02_02',
          section_id: 'sec_xls_02',
          title: '2.2 Cell references and fixing formula errors',
          type: 'article',
          summary: 'Relative, absolute and mixed references, named cells, and what each error code means.',
          implementation_tip: 'Press F4 to add $ signs while editing a reference.',
          content: `### Cell references and fixing formula errors

When you copied \`=E2*F2\` down the column, every copy changed to match its row. That's usually perfect, but sometimes you need part of a formula to **stay put**. This lesson explains relative, absolute and mixed references, and how to read and fix the error codes every spreadsheet user meets.

#### 1. Relative references (the default)

A normal reference like \`E2\` is **relative**. The spreadsheet really remembers it as "the cell two columns to my left, in my row". Copy the formula down one row and it becomes \`E3\`; copy it right one column and it becomes \`F2\`.

#### 2. When relative references go wrong

Sunrise charges **7.5% VAT** on some sales, and Kemi keeps the rate in one cell, **J1**, so it's easy to change. In an empty column, H2, she writes:

\`\`\`
=G2*J1
\`\`\`

It works for row 2. She copies it down and row 3 shows **0**. Why? In row 3 the formula became \`=G3*J2\`, and J2 is empty. The VAT rate moved when it should have stayed still.

![A copied formula going wrong: in row 3 the formula =G3*J2 points at an empty cell instead of the VAT rate in J1, so the answer is 0.](/lesson-images/excel-sheets/relative-broken.svg)

#### 3. Absolute references: add the $

A **$** sign locks part of a reference. \`$J$1\` means "always column J, always row 1", wherever the formula goes:

\`\`\`
=G2*$J$1
\`\`\`

Copy that down and every row uses \`$J$1\`: row 3 becomes \`=G3*$J$1\`. Problem solved.

**The F4 shortcut.** While typing or editing a formula, click on a reference and press **F4** (on some laptops **Fn + F4**; on a Mac, **Cmd + T** in Excel). Each press cycles through the four kinds below. It works in both Excel and Google Sheets.

#### 4. Mixed references

You can lock just the column or just the row:

| Reference | Column | Row | When copied down... | When copied right... |
|---|---|---|---|---|
| \`J1\` | moves | moves | becomes J2 | becomes K1 |
| \`$J$1\` | fixed | fixed | stays $J$1 | stays $J$1 |
| \`$J1\` | fixed | moves | becomes $J2 | stays $J1 |
| \`J$1\` | moves | fixed | stays J$1 | becomes K$1 |

Mixed references matter when you copy a formula **both down and across**, such as a price table where each row is a product and each column is a discount rate. If you're only copying down one column, \`$J$1\` is all you need.

**A friendlier option: named cells.** Click J1, then type a name such as \`VAT_rate\` in the **Name Box** (left of the formula bar) in Excel, or use **Data, Named ranges** in Sheets. Now you can write \`=G2*VAT_rate\`, which never moves and is easier to read.

#### 5. Error codes and what they mean

Errors are messages, not disasters. Each code tells you what went wrong:

| Error | What it means | Typical fix |
|---|---|---|
| \`#DIV/0!\` | Divided by zero or by an empty cell | Check the cell you divide by; wrap in \`IFERROR\` (Module 3) |
| \`#NAME?\` | The spreadsheet doesn't recognise a name | Check the spelling: \`=SUMM(G2:G13)\` should be \`=SUM(G2:G13)\` |
| \`#VALUE!\` | Wrong type of data, such as text in a sum like \`=G2+B2\` | Make sure the cells hold numbers |
| \`#REF!\` | The formula points at a cell that no longer exists | Usually a deleted row or column; undo, or rewrite the formula |
| \`#N/A\` | A lookup couldn't find a match | Check the lookup value (Module 3) |
| \`####\` | Not an error: the column is too narrow | Widen the column |

![A reference card of spreadsheet error codes and what each one means.](/lesson-images/excel-sheets/error-codes.svg)

#### 6. Tracking down the cause

- **Click the cell** and read the formula bar.
- **Double-click the cell** (or press F2): the cells it uses light up in colour, as in the pictures above.
- **Excel:** Formulas tab, **Trace Precedents** draws arrows to the cells a formula depends on, and **Error Checking** walks you through problems.
- **Sheets:** hover over the red triangle in the cell corner to read the error message.

**Silent errors are worse than loud ones.** A \`#REF!\` is obvious. A formula that copies down with a relative reference and quietly multiplies by an empty cell (like the VAT example) gives wrong numbers with no warning. Always spot-check a few rows by hand.

#### A real example

Kemi's VAT column showed 1,050 for the first order and 0 for everything else. She double-clicked H3, saw the formula pointing at J2, changed the first formula to \`=G2*$J$1\` and copied it down again. Then she checked one row with a calculator: 15,000 × 7.5% = 1,125. Correct.

#### Your turn

1. Type \`7.5%\` in J1. In H2 write \`=G2*J1\` and copy it down. What goes wrong?
2. Fix it with \`$J$1\` (try the F4 key) and copy it down again. Check two rows with a calculator.
3. Give J1 the name \`VAT_rate\` and rewrite the formula using the name.
4. Make three deliberate errors: misspell \`SUM\`, divide a total by an empty cell, and add a number to an order code. Read each error.

#### Official pages

- [Microsoft: relative, absolute and mixed references](https://support.microsoft.com/en-us/office/switch-between-relative-absolute-and-mixed-references-dfec08cd-ae65-4f56-839e-5f0d8d0baca9)
- [Microsoft: detect errors in formulas](https://support.microsoft.com/en-us/office/detect-errors-in-formulas-3a8acca5-1d61-4702-80e0-99a36a2822c1)
- [Google Sheets function list](https://support.google.com/docs/table/25273)`,
          lecture_notes: `#### Key points
- Relative references (E2) change when copied; absolute references ($E$2) stay fixed.
- Mixed references ($E2 or E$2) lock only the column or only the row.
- Press F4 while editing a reference to cycle through the four kinds.
- Named cells such as VAT_rate never move and make formulas easier to read.
- Each error code (#DIV/0!, #NAME?, #VALUE!, #REF!, #N/A) points to a specific cause.

#### Words to know
- **Relative reference:** a cell reference that adjusts when the formula is copied.
- **Absolute reference:** a reference locked with $ signs, such as $J$1.
- **Mixed reference:** a reference with only the row or only the column locked.
- **Named range:** a name given to a cell or range, used in formulas instead of its address.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_02_03',
          section_id: 'sec_xls_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of formulas and references.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_06',
              lesson_id: 'les_xls_02_03',
              question: 'What does =(2+3)*4 give?',
              options: [
                '20',
                '14',
                '24',
                '9',
              ],
              position: 1,
            },
            {
              id: 'q_xls_07',
              lesson_id: 'les_xls_02_03',
              question: 'Which formula counts how many cells in B2:B13 are not empty, even if they hold text?',
              options: [
                '=COUNTNUM(B2:B13)',
                '=COUNTA(B2:B13)',
                '=COUNT(B2:B13)',
                '=SUM(B2:B13)',
              ],
              position: 2,
            },
            {
              id: 'q_xls_08',
              lesson_id: 'les_xls_02_03',
              question: 'You copy =G2*$J$1 from row 2 to row 5. What does it become?',
              options: [
                '=G5*$J$4',
                '=G2*$J$1',
                '=G5*J4',
                '=G5*$J$1',
              ],
              position: 3,
            },
            {
              id: 'q_xls_09',
              lesson_id: 'les_xls_02_03',
              question: 'A cell shows #NAME?. What is the most likely cause?',
              options: [
                'A lookup that could not find its value',
                'A column too narrow to show the number',
                'A formula that divided by an empty cell',
                'A misspelled function, such as =SUMM(G2:G13)',
              ],
              position: 4,
            },
            {
              id: 'q_xls_10',
              lesson_id: 'les_xls_02_03',
              question: 'Why is a formula that silently multiplies by an empty cell more dangerous than a #REF! error?',
              options: [
                'It deletes the cells it refers to',
                'It cannot be undone with Ctrl + Z afterwards',
                'It gives wrong numbers with no warning',
                'It stops the whole workbook from saving',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_03',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 3: Decisions and lookups',
      position: 4,
      lessons: [
        {
          id: 'les_xls_03_01',
          section_id: 'sec_xls_03',
          title: '3.1 Making decisions: IF, AND, OR, IFS and IFERROR',
          type: 'article',
          summary: 'Labels and calculations with IF, more conditions with AND and OR, several outcomes with IFS, and IFERROR.',
          implementation_tip: 'Keep targets and rates in cells, not inside formulas.',
          content: `### Making decisions: IF, AND, OR, IFS and IFERROR

So far your formulas calculate. Now they'll **decide**. With \`IF\` a formula can label an order as large or small, give a bonus only when a target is met, or show a friendly message instead of an error.

#### 1. The IF function

\`IF\` asks a yes-or-no question and gives one answer for yes and another for no:

\`\`\`
=IF(test, value_if_true, value_if_false)
\`\`\`

Kemi wants to label each order. Orders of ₦20,000 or more are **Large**; the rest are **Small**. In H2:

\`\`\`
=IF(G2>=20000, "Large", "Small")
\`\`\`

Copied down, 4 orders are labelled *Large* and 8 are *Small*.

**Comparison operators** you can use in the test:

| Operator | Meaning |
|---|---|
| \`=\` | Equal to |
| \`<>\` | Not equal to |
| \`>\` / \`<\` | Greater than / less than |
| \`>=\` / \`<=\` | At least / at most |

**Text goes in double quotes:** \`"Large"\`, and the test \`C2="Ikeja"\`. Numbers don't: \`20000\`. Capital letters don't matter when comparing text, so \`"ikeja"\` matches *Ikeja*.

![How IF decides: the formula checks whether the total in G2 is at least 20,000; if yes it shows Large, if no it shows Small.](/lesson-images/excel-sheets/if-decision.svg)

#### 2. IF with calculations

The answers don't have to be words. Sunrise pays staff a bonus: **5%** of large orders and **2%** of the rest.

\`\`\`
=IF(G2>=20000, G2*5%, G2*2%)
\`\`\`

For order S-1001 (₦14,000) that's **₦280**; for S-1004 (₦24,000) it's **₦1,200**. Across all 12 orders the bonuses add up to **₦7,990**.

**Better: keep the numbers in cells.** If the target (20000) and the rates live in cells such as \`$L$1\`, \`$L$2\` and \`$L$3\`, you can change them without editing any formula: \`=IF(G2>=$L$1, G2*$L$2, G2*$L$3)\`.

#### 3. AND and OR: more than one condition

- \`AND(test1, test2)\` is TRUE only if **all** tests are true.
- \`OR(test1, test2)\` is TRUE if **any** test is true.

Put them inside \`IF\`:

\`\`\`
=IF(AND(C2="Ikeja", E2>=3), "Priority", "")
\`\`\`

This flags Ikeja orders of 3 or more items. The \`""\` (two quote marks with nothing between) means "show nothing".

\`\`\`
=IF(OR(D2="Power bank", D2="Earbuds"), "High value", "Standard")
\`\`\`

This labels the two most expensive products.

#### 4. Several outcomes: nested IF and IFS

Kemi wants three bands: **Large** (₦20,000 or more), **Medium** (₦12,000 or more) and **Small** (anything else). One way is to put an \`IF\` inside another:

\`\`\`
=IF(G2>=20000, "Large", IF(G2>=12000, "Medium", "Small"))
\`\`\`

The neater way is \`IFS\`, which checks each test in order and returns the answer for the first true one:

\`\`\`
=IFS(G2>=20000, "Large", G2>=12000, "Medium", TRUE, "Small")
\`\`\`

The final \`TRUE, "Small"\` is a catch-all: if nothing above matched, use *Small*.

**Order matters.** Tests are checked top to bottom. If you put \`G2>=12000\` first, a ₦36,000 order would stop there and be labelled *Medium*.

> **Changes often (last checked December 2026).** \`IFS\` works in Google Sheets and in Excel 2019, 2021 and Microsoft 365. Very old versions of Excel need nested IFs instead. For the current details, see [Microsoft: IFS function](https://support.microsoft.com/en-us/office/ifs-function-36329a26-37b2-467c-972b-4a39bd951d45).

#### 5. IFERROR: a friendly answer instead of an error

Kemi works out the average price per item with \`=G2/E2\`. If a quantity is blank, the cell shows \`#DIV/0!\`. \`IFERROR\` replaces any error with something you choose:

\`\`\`
=IFERROR(G2/E2, "Check qty")
\`\`\`

**Use IFERROR carefully.** It hides *every* error, including real mistakes such as a misspelled name. Add it only after the formula works, and choose a message that tells someone what to check, rather than hiding problems with \`0\` or \`""\`.

![A Sunrise worksheet where column H labels each order Large or Small using IF, and the selected cell shows the formula =IF(G4>=20000,"Large","Small").](/lesson-images/excel-sheets/if-results.svg)

#### A real example

The manager wants to see which orders earned a bonus and how much. Kemi adds two columns: *Size* with \`IF\`, and *Bonus* with the rates kept in cells. When the manager later says "make the target ₦25,000", Kemi changes one cell and every row updates.

#### Your turn

1. Add a *Size* column that shows Large or Small. Do you get 4 large orders?
2. Add a *Bonus* column using the 5% and 2% rates, with the target and rates kept in cells. Is the total ₦7,990?
3. Use \`IFS\` to sort orders into Large, Medium and Small.
4. Flag Ikeja orders with 3 or more items using \`IF\` and \`AND\`. How many are flagged?

#### Official pages

- [Microsoft: IF function](https://support.microsoft.com/en-us/office/if-function-69aed7c9-4e8a-4755-a9bc-aa8bbff73be2)
- [Microsoft: IFS function](https://support.microsoft.com/en-us/office/ifs-function-36329a26-37b2-467c-972b-4a39bd951d45)
- [Microsoft: IFERROR function](https://support.microsoft.com/en-us/office/iferror-function-c526fd07-caeb-47b8-8bb6-63f3e417f611)
- [Google Sheets function list](https://support.google.com/docs/table/25273)`,
          lecture_notes: `#### Key points
- IF(test, value_if_true, value_if_false) returns one of two results.
- Text in formulas goes in double quotes; numbers do not.
- AND is true only when all tests are true; OR when any test is true.
- IFS checks tests in order and returns the first match; end with TRUE as a catch-all.
- IFERROR replaces errors with your own message, but use it only once the formula works.

#### Words to know
- **Logical test:** a comparison that is either TRUE or FALSE, such as G2>=20000.
- **Nested IF:** an IF inside another IF, used for more than two outcomes.
- **Catch-all:** a final condition (TRUE) that matches anything not matched earlier.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_03_02',
          section_id: 'sec_xls_03',
          title: '3.2 Looking up values: XLOOKUP and VLOOKUP',
          type: 'article',
          summary: 'Bringing information from another table, exact matches, and fixing #N/A.',
          implementation_tip: 'Lock lookup ranges with $ before copying the formula down.',
          content: `### Looking up values: XLOOKUP and VLOOKUP

Your sales sheet says *Earbuds*, but not which **category** earbuds belong to. That information lives on the *Products* sheet. Copying it across by hand is slow and error-prone. A **lookup** finds a value in one table and brings back the matching information from another, for every row at once.

#### 1. The Products table

On your *Products* sheet:

![The Products sheet: five products in column A with their category in column B and price in column C.](/lesson-images/excel-sheets/products-table.svg)

#### 2. XLOOKUP: the modern lookup

\`\`\`
=XLOOKUP(lookup_value, lookup_range, return_range, [if_not_found])
\`\`\`

In plain words: "Find *this* in *that column* and give me what's next to it in *this other column*."

In H2 of the *Sales* sheet, to get each order's category:

\`\`\`
=XLOOKUP(D2, Products!$A$2:$A$6, Products!$B$2:$B$6, "Not found")
\`\`\`

- \`D2\`: the product to look for (*Phone case*).
- \`Products!$A$2:$A$6\`: where to look (the product names). \`Products!\` means "on the Products sheet".
- \`Products!$B$2:$B$6\`: what to bring back (the categories).
- \`"Not found"\`: what to show if there's no match.

The ranges are **absolute** (\`$\`) so they don't slide down when you copy the formula. Copy it down and every order gets its category: *Cases*, *Charging*, *Audio*...

**You don't have to type the sheet name.** While writing the formula, click across to the *Products* tab and select the range with your mouse; the spreadsheet fills in \`Products!A2:A6\`. Then press F4 to add the \`$\` signs.

To bring back the **price** instead, just change the return range to \`Products!$C$2:$C$6\`.

![How XLOOKUP works: it takes Earbuds from the sales row, finds Earbuds in the product list, and returns Audio from the category column next to it.](/lesson-images/excel-sheets/xlookup-flow.svg)

> **Changes often (last checked December 2026).** \`XLOOKUP\` is available in Google Sheets and in Excel 2021, Excel 2024 and Microsoft 365, including Excel for the web. Older Excel versions only have VLOOKUP. For the current details, see [Google Sheets: XLOOKUP](https://support.google.com/docs/answer/12405947).

#### 3. VLOOKUP: the classic you'll still meet

Millions of existing spreadsheets use \`VLOOKUP\`, so you need to read it:

\`\`\`
=VLOOKUP(D2, Products!$A$2:$C$6, 2, FALSE)
\`\`\`

- \`D2\`: what to look for.
- \`Products!$A$2:$C$6\`: the whole table. VLOOKUP **always searches the first column** of this range.
- \`2\`: return the value from the **2nd column** of the range (Category). Use \`3\` for Price.
- \`FALSE\`: find an **exact match**. Always include it for names and codes.

**Why XLOOKUP is better:**

| | XLOOKUP | VLOOKUP |
|---|---|---|
| Exact match | By default | Only if you add FALSE |
| Look left | Yes, any column | No: the lookup column must be first |
| Inserting a column | Still works | The column number can point at the wrong column |
| If not found | Built-in message | Needs IFERROR around it |

**The forgotten FALSE.** If you leave out \`FALSE\`, VLOOKUP does an *approximate* match and can return a wrong answer with no warning. This one mistake causes a lot of wrong reports.

#### 4. When lookups fail: #N/A

\`#N/A\` means "no match found". The usual causes:

- **Spelling and spaces:** *Earbuds* versus *Ear buds*, or *Earbuds* with a hidden space at the end. Module 5 shows how to clean this with \`TRIM\`.
- **Numbers stored as text:** looking up the number 1001 in a column where codes are stored as text.
- **Wrong range:** the lookup range doesn't include the row you need, often because it wasn't locked with \`$\` and slid down when copied.

Use the \`if_not_found\` argument (or \`IFERROR\` around VLOOKUP) to show a clear message such as *"Not found"*, and then go and fix the cause.

#### 5. Lookups plus maths

You can use a lookup inside a bigger formula. To check that each order's unit price matches the official price list:

\`\`\`
=IF(F2=XLOOKUP(D2, Products!$A$2:$A$6, Products!$C$2:$C$6), "OK", "Price differs")
\`\`\`

Every Sunrise order shows *OK*, so nobody was charged the wrong price.

#### A real example

The manager asks, "How much did we sell in each **category**?" The sales sheet has no category column, so Kemi adds one with XLOOKUP and copies it down. In Module 4 she'll total it with SUMIFS: Charging (chargers and power banks) turns out to be the biggest category.

#### Your turn

1. Add a *Category* column to the *Sales* sheet with XLOOKUP and copy it down.
2. Write the same lookup with VLOOKUP. Then delete \`FALSE\` and compare. The product list isn't sorted, so an approximate match may return wrong categories, or it may happen to look right, which is exactly why the mistake is dangerous.
3. Type \`Earbud\` (without the s) in one product cell. What does your lookup show? Fix it back.
4. Use XLOOKUP inside IF to check every order's price against the price list.

#### Official pages

- [Microsoft: XLOOKUP function](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929)
- [Microsoft: VLOOKUP function](https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1)
- [Google Sheets: XLOOKUP](https://support.google.com/docs/answer/12405947)`,
          lecture_notes: `#### Key points
- A lookup finds a value in one table and returns matching information from another.
- XLOOKUP(lookup_value, lookup_range, return_range, if_not_found) is exact by default and can look in any direction.
- VLOOKUP searches the first column of a range and needs FALSE for an exact match.
- Lock lookup ranges with $ so they don’t slide when copied.
- #N/A means no match: check spelling, hidden spaces, text versus numbers and the range.

#### Words to know
- **Lookup value:** the value you are searching for.
- **Lookup range:** the column you search in.
- **Return range:** the column you bring an answer back from.
- **Exact match:** only an identical value counts as a match.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_03_03',
          section_id: 'sec_xls_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of IF and lookups.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_11',
              lesson_id: 'les_xls_03_03',
              question: 'What does =IF(G2>=20000, "Large", "Small") show when G2 is 15,000?',
              options: [
                'FALSE',
                'Large',
                'Small',
                '#VALUE!',
              ],
              position: 1,
            },
            {
              id: 'q_xls_12',
              lesson_id: 'les_xls_03_03',
              question: 'Which formula is TRUE only when the branch is Ikeja AND the quantity is at least 3?',
              options: [
                '=AND(C2="Ikeja", E2>=3)',
                '=AND(C2=Ikeja, E2=>3)',
                '=IF(C2="Ikeja", E2>=3)',
                '=OR(C2="Ikeja", E2>=3)',
              ],
              position: 2,
            },
            {
              id: 'q_xls_13',
              lesson_id: 'les_xls_03_03',
              question: 'In =IFS(G2>=12000,"Medium", G2>=20000,"Large", TRUE,"Small"), what is wrong?',
              options: [
                'Text results such as "Medium" are not allowed in IFS',
                'IFS needs a separate formula for each size band',
                'IFS cannot use TRUE as one of its tests at all',
                'The tests are in the wrong order, so ₦36,000 shows Medium',
              ],
              position: 3,
            },
            {
              id: 'q_xls_14',
              lesson_id: 'les_xls_03_03',
              question: 'In =XLOOKUP(D2, Products!$A$2:$A$6, Products!$B$2:$B$6), what is Products!$B$2:$B$6?',
              options: [
                'The value being searched for in the list',
                'The message shown when nothing is found',
                'The column that is searched for the match',
                'The column the answer is brought back from',
              ],
              position: 4,
            },
            {
              id: 'q_xls_15',
              lesson_id: 'les_xls_03_03',
              question: 'Why should you always put FALSE at the end of a VLOOKUP for product names?',
              options: [
                'Without it, VLOOKUP returns the whole row instead',
                'Without it, VLOOKUP may silently return a wrong match',
                'FALSE lets the lookup work on other sheets too',
                'FALSE switches on the built-in not-found message',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_04',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 4: Summarising data',
      position: 5,
      lessons: [
        {
          id: 'les_xls_04_01',
          section_id: 'sec_xls_04',
          title: '4.1 SUMIFS, COUNTIFS and AVERAGEIFS',
          type: 'article',
          summary: 'Totals, counts and averages for matching rows, summary tables, and conditions with operators and dates.',
          implementation_tip: 'Check the parts add up to the grand total.',
          content: `### SUMIFS, COUNTIFS and AVERAGEIFS: totals that answer questions

\`SUM\` adds up everything. Managers rarely ask for everything: they ask "How much did **Ikeja** sell?" or "How many **Lekki** orders were over ₦15,000?". The **-IFS** functions add, count or average only the rows that match your conditions.

#### 1. SUMIFS: add up the rows that match

\`\`\`
=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)
\`\`\`

Read it as: "Add up *this column*, but only where *that column* equals *this value*."

\`\`\`
=SUMIFS(G2:G13, C2:C13, "Ikeja")
\`\`\`

- \`G2:G13\`: the numbers to add (*Total*).
- \`C2:C13\`: the column to check (*Branch*).
- \`"Ikeja"\`: the condition.

The answer is **₦104,000**. Add more pairs for more conditions. Ikeja orders with **3 or more items**:

\`\`\`
=SUMIFS(G2:G13, C2:C13, "Ikeja", E2:E13, ">=3")
\`\`\`

That's **₦74,000**. Every condition must be true for a row to count.

**Conditions with operators go in quotes:** \`">=3"\`, \`"<>Lekki"\` (not Lekki), \`">20000"\`. A plain value needs no operator: \`"Ikeja"\` means "equal to Ikeja".

You may also meet the older \`SUMIF\` (no S), which takes one condition and puts the sum range **last**: \`=SUMIF(C2:C13, "Ikeja", G2:G13)\`. \`SUMIFS\` puts the sum range **first**. Learn \`SUMIFS\`: it handles one condition or many.

#### 2. A summary table that fills itself in

Typing "Ikeja", "Lekki" and "Yaba" into three formulas is slow. Put the branch names in cells and point at them:

![A branch summary: branch names in column J and a SUMIFS formula in column K that adds up the Total column for the branch in its row. The selected formula is =SUMIFS($G$2:$G$13,$C$2:$C$13,J3).](/lesson-images/excel-sheets/sumifs-summary.svg)

In K2:

\`\`\`
=SUMIFS($G$2:$G$13, $C$2:$C$13, J2)
\`\`\`

Copy it down. The data ranges are **absolute** so they stay put, and \`J2\` is **relative** so each row uses its own branch name. Ikeja **₦104,000**, Lekki **₦58,000**, Yaba **₦66,500**. Check: they add up to **₦228,500**, the grand total. **Always check that the parts add up to the whole**; if they don't, a branch name is misspelled somewhere.

#### 3. COUNTIFS: count the rows that match

\`COUNTIFS\` works the same way, but counts rows instead of adding them. There's no sum range:

\`\`\`
=COUNTIFS(C2:C13, "Lekki", G2:G13, ">=15000")
\`\`\`

That counts Lekki orders of ₦15,000 or more: **3**. In the summary table above, the *Orders* column uses \`=COUNTIFS($C$2:$C$13, J2)\`.

#### 4. AVERAGEIFS: the average of the rows that match

\`\`\`
=AVERAGEIFS(G2:G13, C2:C13, "Yaba")
\`\`\`

Yaba's average order is **₦16,625**. Comparing averages tells a different story from totals: Ikeja's average order (₦26,000) is much bigger than Lekki's (₦14,500), even though both had 4 orders.

#### 5. Conditions from a cell, and dates

To let someone change the threshold without editing formulas, keep it in a cell (say \`M1\`) and join it to the operator with \`&\`:

\`\`\`
=COUNTIFS(G2:G13, ">="&M1)
\`\`\`

Dates work the same way. Sales from 15 November onwards:

\`\`\`
=SUMIFS(G2:G13, A2:A13, ">="&DATE(2026,11,15))
\`\`\`

That's **₦119,000** from 6 orders, against **₦109,500** in the first half of the month. \`DATE(year, month, day)\` builds a date that works whatever your date format is.

**Wildcards** help with text: \`"*bank*"\` matches any product containing *bank*, so \`=COUNTIFS(D2:D13, "*bank*")\` counts the 3 power bank orders.

![A cheat sheet of conditions for SUMIFS and COUNTIFS: equal to text, not equal, greater than or equal, a value from a cell, a date, and a wildcard.](/lesson-images/excel-sheets/criteria-cheatsheet.svg)

#### A real example

The manager wants a weekly email: sales by branch, the number of orders and the average order. Kemi builds the summary table once with \`SUMIFS\`, \`COUNTIFS\` and \`AVERAGEIFS\` pointing at branch names. Each week she pastes new orders into the data, and the summary updates. She always checks the branch totals add up to the grand total before sending.

#### Your turn

1. Build the branch summary table with SUMIFS and COUNTIFS. Do the branches add up to ₦228,500?
2. Add an *Average order* column with AVERAGEIFS.
3. Using the *Category* column you made with XLOOKUP, total sales by category. Which is biggest?
4. Total the sales from 15 November onwards, using \`DATE\`.

#### Official pages

- [Microsoft: SUMIFS function](https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b)
- [Microsoft: COUNTIFS function](https://support.microsoft.com/en-us/office/countifs-function-dda3dc6e-f74e-4aee-88bc-aa8c2a866842)
- [Microsoft: AVERAGEIFS function](https://support.microsoft.com/en-us/office/averageifs-function-48910c45-1fc0-4389-a028-f7c5c3001690)
- [Google Sheets: SUMIFS](https://support.google.com/docs/answer/3238496)
- [Google Sheets: COUNTIFS](https://support.google.com/docs/answer/3256550)`,
          lecture_notes: `#### Key points
- SUMIFS(sum_range, criteria_range, criteria, ...) adds only the rows that meet every condition.
- COUNTIFS counts matching rows; AVERAGEIFS averages them.
- Put operators in quotes (">=3") and join cell values with & (">="&M1).
- Point at a cell holding the category name, lock the data ranges with $, and copy down.
- Always check that the parts add up to the grand total.

#### Words to know
- **Criteria:** the conditions a row must meet to be included.
- **Criteria range:** the column checked against a condition.
- **Wildcard:** * stands for any characters, so "*bank*" matches anything containing bank.
- **Concatenate (&):** join pieces of text, such as ">=" and a cell value.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_04_02',
          section_id: 'sec_xls_04',
          title: '4.2 Pivot tables: summaries in a few clicks',
          type: 'article',
          summary: 'Building pivot tables in Excel and Sheets, rearranging fields, percentages, refreshing and grouping dates.',
          implementation_tip: 'Refresh Excel pivot tables after the data changes.',
          content: `### Pivot tables: summaries in a few clicks

\`SUMIFS\` is precise, but every new question needs a new formula. A **pivot table** answers questions like "sales by branch", "sales by product" or "branch by category" in seconds, by dragging fields around. It's the single most useful skill for summarising data, and it's in both Excel and Google Sheets.

#### 1. What a pivot table does

A pivot table takes your tidy data and **groups** it:

- **Rows:** the groups down the side, such as each *Branch*.
- **Columns:** optional groups across the top, such as each *Category*.
- **Values:** what to calculate for each group, usually the **SUM** of *Total* or the **COUNT** of orders.
- **Filters:** limit the whole table, such as only November or only one branch.

Your data stays untouched. The pivot table is a separate summary that you can rearrange as often as you like.

#### 2. Make one

**Before you start:** your data must be tidy (Module 1): one header row, no blank rows, no totals in the middle.

**In Excel:**
1. Click any cell in the data.
2. **Insert** tab, **PivotTable**, then **From Table/Range**. Choose **New Worksheet** and click OK.
3. In the *PivotTable Fields* pane, drag **Branch** to **Rows** and **Total** to **Values**.

**In Google Sheets:**
1. Click any cell in the data.
2. **Insert** menu, **Pivot table**. Choose **New sheet** and click Create.
3. In the editor on the right, next to **Rows** click *Add* and choose **Branch**; next to **Values** click *Add* and choose **Total** (summarised by SUM).

![A pivot table field layout: Branch in Rows, Category in Columns, SUM of Total in Values, and no filter.](/lesson-images/excel-sheets/pivot-layout.svg)

You get the same answer as your SUMIFS table, without writing a formula:

![The finished pivot table: Ikeja 104,000, Lekki 58,000 and Yaba 66,500, with a grand total of 228,500. The Ikeja row lights up as the biggest.](/lesson-images/excel-sheets/pivot-branches.svg)

#### 3. Ask new questions by dragging

- **Sales by product:** replace *Branch* with **Product** in Rows. Earbuds lead with **₦72,000**.
- **Branch by category:** keep *Branch* in Rows and add **Category** to Columns (if you added the column with XLOOKUP and included it in the source range). Each cell now shows one branch's sales in one category.
- **Number of orders:** add **Order** to Values and change *Sum* to **Count** (in Excel: *Value Field Settings*; in Sheets: *Summarise by COUNTA*).
- **Share of the total:** show *Total* as a percentage of the grand total (Excel: *Show Values As, % of Grand Total*; Sheets: *Show as, % of grand total*). Ikeja is **45.5%**.
- **Sort:** sort the rows by the value, largest first, to see the leader at the top.

#### 4. Keep it up to date

- **Google Sheets** updates the pivot table automatically when the data changes, as long as the new rows are inside the source range.
- **Excel** does **not** update automatically. After changing the data, right-click the pivot table and choose **Refresh** (or Data tab, **Refresh All**).

**Make new rows count.** If your source is \`A1:H13\` and you add a 13th order in row 14, it's left out. Two fixes: turn the data into an **Excel table** (Module 1) and use it as the source, so new rows are included automatically; or in Sheets, use whole columns such as \`A1:H\` as the source.

#### 5. Grouping dates

Both apps can group a date field by month, quarter or year: in Excel, right-click a date in the pivot table and choose **Group**; in Sheets, right-click a date and choose **Create pivot date group**. With a year of data, that gives you monthly sales in one step.

> **Changes often (last checked December 2026).** Pivot table menus and options move between versions, and Excel for the web has a slightly simpler pane than the desktop app. For the current details, see [Microsoft: create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576).

#### A real example

At the monthly meeting, the manager keeps asking follow-up questions: "And by product? And just Lekki? How many orders was that?" Kemi answers each one live by dragging fields in a pivot table, instead of writing a new formula every time. She uses SUMIFS for the weekly email, where the layout never changes, and pivot tables for exploring.

#### Your turn

1. Make a pivot table of **SUM of Total by Branch**. Do the numbers match your SUMIFS table?
2. Change it to sales by **Product**, sorted largest first. Which product sells the most by value? Which sells the most items (use *Qty*)?
3. Add **Category** as columns (include your Category column in the source range first).
4. Show each branch as a **% of grand total**.
5. Excel users: change one order's quantity, then refresh the pivot table and watch it update.

#### Official pages

- [Microsoft: create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)
- [Google Sheets: create and use pivot tables](https://support.google.com/docs/answer/1272900)
- [Microsoft: overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c): use a table as the source so new rows are included`,
          lecture_notes: `#### Key points
- A pivot table groups tidy data into Rows, Columns, Values and Filters without formulas.
- Insert, Pivot table works in both Excel and Google Sheets.
- Drag different fields to answer new questions; change Sum to Count or % of grand total.
- Sheets pivot tables update automatically; in Excel you must Refresh.
- Use an Excel table or whole columns as the source so new rows are included.

#### Words to know
- **Pivot table:** an interactive summary that groups and calculates data.
- **Field:** a column of your data, such as Branch or Total, used in a pivot table.
- **Values area:** the part of a pivot table that does the calculation, such as SUM of Total.
- **Refresh:** recalculating a pivot table after the source data changes.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_04_03',
          section_id: 'sec_xls_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of SUMIFS and pivot tables.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_16',
              lesson_id: 'les_xls_04_03',
              question: 'Which formula adds up the Total column (G) for Lekki orders only?',
              options: [
                '=SUM(G2:G13, "Lekki")',
                '=COUNTIFS(G2:G13, C2:C13, "Lekki")',
                '=SUMIFS(C2:C13, G2:G13, "Lekki")',
                '=SUMIFS(G2:G13, C2:C13, "Lekki")',
              ],
              position: 1,
            },
            {
              id: 'q_xls_17',
              lesson_id: 'les_xls_04_03',
              question: 'How do you count orders of ₦15,000 or more with COUNTIFS?',
              options: [
                '=COUNTIFS(G2:G13, >=15000)',
                '=COUNTIFS(G2:G13, ">=15000")',
                '=COUNTIFS(">=15000", G2:G13)',
                '=COUNT(G2:G13 >= 15000)',
              ],
              position: 2,
            },
            {
              id: 'q_xls_18',
              lesson_id: 'les_xls_04_03',
              question: 'Your branch totals from SUMIFS add up to less than the grand total. What is the most likely cause?',
              options: [
                'A branch name is spelled differently in some rows',
                'SUMIFS always rounds every total down slightly',
                'SUMIFS cannot add up more than ten rows at once',
                'The grand total also includes VAT on each order',
              ],
              position: 3,
            },
            {
              id: 'q_xls_19',
              lesson_id: 'les_xls_04_03',
              question: 'In a pivot table of sales by branch, where does Branch go?',
              options: [
                'Values',
                'Filters',
                'Rows',
                'The source range only',
              ],
              position: 4,
            },
            {
              id: 'q_xls_20',
              lesson_id: 'les_xls_04_03',
              question: 'You change an order in your data. What must you do to update an Excel pivot table?',
              options: [
                'Save and reopen the workbook',
                'Nothing: Excel updates it instantly',
                'Refresh the pivot table',
                'Delete it and build a new one',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_05',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 5: Clean data and dates',
      position: 6,
      lessons: [
        {
          id: 'les_xls_05_01',
          section_id: 'sec_xls_05',
          title: '5.1 Cleaning data: text, duplicates and drop-down lists',
          type: 'article',
          summary: 'TRIM, PROPER and LEN, splitting and joining text, paste values, removing duplicates and drop-down lists.',
          implementation_tip: 'Clean first, then remove duplicates on a copy.',
          content: `### Cleaning data: text, duplicates and drop-down lists

Real data is messy. Names arrive in capitals, with extra spaces, typed three different ways. Customers appear twice. Someone types "Ikeja " with a space and your SUMIFS misses it. Cleaning data is a big part of real spreadsheet work, and a few functions do most of it.

#### 1. Why tiny differences matter

To a spreadsheet, \`Ikeja\`, \`ikeja \` (with a trailing space) and \`Ikeja.\` are different values. A pivot table shows them as three branches; a lookup returns \`#N/A\`; SUMIFS leaves rows out. Cleaning means making equal things **exactly** equal.

#### 2. Text-cleaning functions

Kemi has a customer list exported from the shop's WhatsApp orders, and the names are a mess. In column B she cleans each name from column A:

| Function | What it does | Example | Result |
|---|---|---|---|
| \`TRIM\` | Removes spaces at the start and end, and extra spaces between words | \`=TRIM(A2)\` | \`kemi ADEYEMI\` |
| \`PROPER\` | Capitalises Each Word (but keeps the spaces) | \`=PROPER(A2)\` | Kemi Adeyemi, still with its extra spaces |
| \`UPPER\` / \`LOWER\` | ALL CAPITALS / all small letters | \`=UPPER(C2)\` | \`IKEJA\` |
| \`LEN\` | Counts characters, including spaces | \`=LEN(A2)\` | 15 |

Combine them, working from the inside out:

\`\`\`
=PROPER(TRIM(A2))
\`\`\`

![Cleaning names: messy names with extra spaces and mixed capitals in column A, and the cleaned versions from =PROPER(TRIM(A3)) in column B.](/lesson-images/excel-sheets/clean-names.svg)

**LEN finds hidden spaces.** If \`=LEN(C2)\` on a cell that says *Ikeja* gives 6 instead of 5, there's a space hiding somewhere.

#### 3. Taking text apart and putting it together

- \`LEFT(text, n)\`, \`RIGHT(text, n)\` and \`MID(text, start, n)\` pull out characters. For the order code *S-1001*, \`=RIGHT(B2,4)\` gives \`1001\` and \`=LEFT(B2,1)\` gives \`S\`.
- The result is **text**. To turn \`1001\` into a number you can calculate with, wrap it in \`VALUE\`: \`=VALUE(RIGHT(B2,4))\`.
- The \`&\` sign joins text: \`=C2&" - "&D2\` gives **Ikeja - Phone case**.
- **Split a column** into several: *Kemi Adeyemi* into first and last name.
  - **Excel:** Data tab, **Text to Columns**, choose *Delimited*, tick *Space*.
  - **Sheets:** Data menu, **Split text to columns**, or the formula \`=SPLIT(A2, " ")\`.

#### 4. Keep the clean version, drop the formulas

Your cleaned names live in formulas that depend on the messy column. To keep just the clean text:

1. Select the cleaned column and copy it (**Ctrl + C**).
2. Paste **values only**: Excel **Ctrl + Alt + V**, then *Values*; Sheets **Ctrl + Shift + V**.
3. Now you can delete the messy column.

#### 5. Removing duplicates

The same customer typed twice inflates your counts.

- **Excel:** select the data, Data tab, **Remove Duplicates**, and tick the columns that define a duplicate.
- **Sheets:** Data menu, **Data cleanup**, **Remove duplicates**. The same menu has **Trim whitespace**, which does TRIM to a whole range at once.

**Clean first, then remove duplicates.** *Kemi Adeyemi* and *kemi adeyemi * aren't duplicates until you've trimmed and fixed the capitals. Also **work on a copy**: duplicate removal deletes rows.

To *see* the unique values without deleting anything, use \`=UNIQUE(C2:C13)\`. It lists Ikeja, Lekki and Yaba once each.

> **Changes often (last checked December 2026).** \`UNIQUE\` works in Google Sheets and in Excel 2021, Excel 2024 and Microsoft 365. Older Excel versions can use Remove Duplicates on a copy instead. For the current details, see [Microsoft: UNIQUE function](https://support.microsoft.com/en-us/office/unique-function-c5ab87fd-30a3-4ce9-9d1a-40204fb85e1e).

#### 6. Stop mess at the source: drop-down lists

The best cleaning is the cleaning you never have to do. A **drop-down list** lets people pick *Ikeja*, *Lekki* or *Yaba* instead of typing it.

- **Excel:** select the *Branch* cells, Data tab, **Data Validation**, *Allow: List*, and type \`Ikeja,Lekki,Yaba\` as the source (or point at a range holding the names).
- **Sheets:** select the cells, **Insert** menu, **Dropdown**, and add the options.

You can also use data validation to accept only whole numbers in *Qty*, or only dates in November.

![A data-cleaning checklist: trim spaces, fix capitals, split combined columns, convert text numbers, remove duplicates on a copy, and add drop-down lists.](/lesson-images/excel-sheets/cleaning-checklist.svg)

#### A real example

Kemi's pivot table showed four branches: *Ikeja*, *Lekki*, *Yaba* and *Ikeja* again. \`=LEN()\` revealed the second one had a trailing space. She cleaned the column with TRIM, pasted the values back, and added a drop-down list so it can't happen again.

#### Your turn

1. Type the four messy names from the picture into column A of a new sheet and clean them with \`=PROPER(TRIM(A2))\`.
2. Use \`LEN\` before and after to prove the spaces are gone.
3. Pull the number out of each order code with \`=VALUE(RIGHT(B2,4))\`.
4. Add a drop-down list to the *Branch* column with the three branch names, then try typing *Ikija*.

#### Official pages

- [Microsoft: TRIM function](https://support.microsoft.com/en-us/office/trim-function-410388fa-c5df-49c6-b16c-9e5630b479f9)
- [Microsoft: find and remove duplicates](https://support.microsoft.com/en-us/office/find-and-remove-duplicates-00e35bea-b46a-4d5d-b28e-66a552dc138d)
- [Microsoft: split text into columns](https://support.microsoft.com/en-us/office/split-text-into-different-columns-with-the-convert-text-to-columns-wizard-30b14928-5550-41f5-97ca-7a3e9c363ed7)
- [Google Sheets: SPLIT](https://support.google.com/docs/answer/3094136)
- [Microsoft: apply data validation](https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249)
- [Google Sheets: drop-down lists](https://support.google.com/docs/answer/186103)`,
          lecture_notes: `#### Key points
- Tiny differences such as a trailing space make values unequal, breaking lookups, SUMIFS and pivot tables.
- TRIM removes extra spaces; PROPER, UPPER and LOWER fix capitals; LEN reveals hidden characters.
- LEFT, RIGHT and MID take text apart; & joins it; VALUE turns number-text into numbers.
- Paste values to keep cleaned results, then remove duplicates on a copy.
- Drop-down lists and data validation stop mess at the source.

#### Words to know
- **Whitespace:** spaces (and similar invisible characters) in text.
- **Paste values:** pasting results without the formulas behind them.
- **Duplicate:** a row that repeats another row exactly.
- **Data validation:** rules limiting what can be typed into cells.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_05_02',
          section_id: 'sec_xls_05',
          title: '5.2 Working with dates and times',
          type: 'article',
          summary: 'Date maths, TODAY, TEXT, EOMONTH, WEEKDAY and NETWORKDAYS, sums by month and the date-format trap.',
          implementation_tip: 'Use year-month-day dates whenever you can.',
          content: `### Working with dates and times

Sales by month, overdue invoices, days until a delivery, weekend versus weekday trade: dates are everywhere in business data. Once you know how spreadsheets store them, they're easy.

#### 1. A date is a number in disguise

Behind every date is a **serial number**: the count of days since a starting date. That's why you can do maths with dates:

\`\`\`
=A2+14
\`\`\`

Order S-1001 was placed on 2 November 2026; 14 days later is **16 November 2026**, which could be a payment due date.

\`\`\`
=A13-A2
\`\`\`

The first and last orders of November are **27** days apart.

**If a date turns into a strange number** like 46328, it's just showing the serial number. Change the cell's format back to a date.

#### 2. Useful date functions

| Function | What it gives | Example | Result |
|---|---|---|---|
| \`TODAY()\` | Today's date, updated every time the sheet recalculates | \`=TODAY()\` | Today |
| \`NOW()\` | Today's date and the current time | \`=NOW()\` | Now |
| \`DATE(y, m, d)\` | A date from three numbers | \`=DATE(2026,11,15)\` | 15 Nov 2026 |
| \`YEAR\`, \`MONTH\`, \`DAY\` | Part of a date | \`=MONTH(A2)\` | 11 |
| \`TEXT(date, format)\` | A date as text in any style | \`=TEXT(A2,"dddd")\` | Monday |
| \`EOMONTH(date, months)\` | The last day of the month | \`=EOMONTH(A2,0)\` | 30 November 2026 |
| \`WEEKDAY(date, 2)\` | Day of the week, Monday = 1 to Sunday = 7 | \`=WEEKDAY(A2,2)\` | 1 |
| \`NETWORKDAYS(start, end)\` | Working days (Monday to Friday) between two dates | \`=NETWORKDAYS(A2,A13)\` | 20 |

![Date maths on the Sunrise sheet: an order date in column A, a due date 14 days later, the weekday name from TEXT, and whether it was a weekend order.](/lesson-images/excel-sheets/date-maths.svg)

**TODAY changes every day.** That's what you want for "days overdue" (\`=TODAY()-A2\`), but not for recording when something happened. To stamp today's date as a fixed value, press **Ctrl + ;** (semicolon) in either app.

#### 3. Weekend or weekday?

\`WEEKDAY(A2, 2)\` numbers the days Monday = 1 to Sunday = 7, so anything above 5 is a weekend:

\`\`\`
=IF(WEEKDAY(A2,2)>5, "Weekend", "Weekday")
\`\`\`

**4** of Sunrise's 12 orders were at the weekend (S-1004, S-1007, S-1009, S-1012). The manager wonders whether to open longer on Saturdays.

**Holidays:** \`NETWORKDAYS\` can skip public holidays too. List the holiday dates in a range and add it as a third argument: \`=NETWORKDAYS(A2, A13, Holidays!A2:A20)\`.

#### 4. Summing by month

With a year of orders, sales by month is a common question. Three ways:

- A **pivot table** with the date grouped by month (Module 4), the easiest.
- A **helper column** with \`=TEXT(A2,"yyyy-mm")\` (for example *2026-11*), then SUMIFS on that column.
- **SUMIFS with a date range**: from the first of the month to the end of the month:

\`\`\`
=SUMIFS(G2:G13, A2:A13, ">="&DATE(2026,11,1), A2:A13, "<="&EOMONTH(DATE(2026,11,1),0))
\`\`\`

That gives November's **₦228,500**.

#### 5. The date-format trap

Is \`03/11/2026\` the 3rd of November or the 11th of March? In Nigeria, Ghana, the UK and most of the world it's 3 November; in the United States it's 11 March. Spreadsheets read dates using your **region (locale)** setting, so a file from abroad can turn days into months, or leave dates as text that won't calculate.

- **Sheets:** File, **Settings**, **Locale** controls how dates are read.
- **Excel** uses your computer's region settings.
- **The safest format** is the international **year-month-day** style, \`2026-11-03\`, which every spreadsheet reads the same way. The practice file uses it.

**Check your dates are real dates:** they sit on the right of the cell, and \`=YEAR(A2)\` gives 2026 rather than an error.

![A timeline of key November dates for Sunrise: the first order on Monday 2 November, the middle of the month on 15 November, the last order on Sunday 29 November, and the month end on 30 November.](/lesson-images/excel-sheets/november-timeline.svg)

#### A real example

Sunrise lets business customers pay within 14 days. Kemi adds a *Due date* column (\`=A2+14\`) and a *Days overdue* column (\`=MAX(0, TODAY()-H2)\`), which shows 0 until the due date passes and then counts up. Conditional formatting (next module) will turn overdue rows red.

#### Your turn

1. Add a *Day* column with \`=TEXT(A2,"dddd")\`. Which day was the last order?
2. Count the weekend orders with a helper column and \`COUNTIF\`. Do you get 4?
3. Work out the working days between the first and last order with \`NETWORKDAYS\`.
4. Add a due date 14 days after each order, and the last day of each order's month with \`EOMONTH\`.

#### Official pages

- [Microsoft: TEXT function](https://support.microsoft.com/en-us/office/text-function-20d5ac4d-7b94-49fd-bb38-93d29371225c)
- [Microsoft: EOMONTH function](https://support.microsoft.com/en-us/office/eomonth-function-7314ffa1-2bc9-4005-9d66-f49db127d628)
- [Microsoft: NETWORKDAYS function](https://support.microsoft.com/en-us/office/networkdays-function-48e717bf-a7a3-495f-969e-5005e3eb18e7)
- [Google Sheets: set a spreadsheet’s locale](https://support.google.com/docs/answer/58515)
- [Google Sheets function list](https://support.google.com/docs/table/25273): search for any date function`,
          lecture_notes: `#### Key points
- Dates are stored as day numbers, so you can add and subtract them.
- TODAY and NOW update automatically; Ctrl + ; stamps a fixed date.
- TEXT, YEAR, MONTH, DAY, EOMONTH, WEEKDAY and NETWORKDAYS cover most date questions.
- Sum by month with a pivot table, a TEXT helper column, or SUMIFS between two dates.
- Date formats depend on the locale; the year-month-day style (2026-11-03) is the safest.

#### Words to know
- **Serial number:** the day count a spreadsheet stores behind each date.
- **Locale:** the region setting that controls date and number formats.
- **Working days:** Monday to Friday, optionally excluding holidays.
- **Helper column:** an extra column that prepares data for another formula.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_05_03',
          section_id: 'sec_xls_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of cleaning data and dates.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_21',
              lesson_id: 'les_xls_05_03',
              question: 'A cell contains "  ikeja " with extra spaces. Which formula gives "Ikeja"?',
              options: [
                '=TRIM(UPPER(A2))',
                '=PROPER(TRIM(A2))',
                '=LEN(PROPER(A2))',
                '=LEFT(A2,5)',
              ],
              position: 1,
            },
            {
              id: 'q_xls_22',
              lesson_id: 'les_xls_05_03',
              question: 'Why might a lookup for "Lekki" return #N/A even though you can see Lekki in the list?',
              options: [
                'Lookups only ever work on numbers, not names',
                'The list entry has a hidden space after Lekki',
                'Lookups need the list sorted from A to Z first',
                'The list is stored on a different sheet',
              ],
              position: 2,
            },
            {
              id: 'q_xls_23',
              lesson_id: 'les_xls_05_03',
              question: 'What is the best way to stop people typing branch names in different ways?',
              options: [
                'Add a drop-down list using data validation',
                'Protect the sheet so nobody can edit anything',
                'Ask everyone to type branch names in capitals',
                'Remove duplicates from the sheet every week',
              ],
              position: 3,
            },
            {
              id: 'q_xls_24',
              lesson_id: 'les_xls_05_03',
              question: 'A1 holds the date 2 November 2026. What does =A1+14 give?',
              options: [
                '14 February 2026',
                '2 November 2040',
                '16 November 2026',
                'An error, because dates cannot be added to',
              ],
              position: 4,
            },
            {
              id: 'q_xls_25',
              lesson_id: 'les_xls_05_03',
              question: 'A colleague abroad sends dates like 03/11/2026 and some become 11 March. What format avoids this?',
              options: [
                'Dates typed as words',
                'Dates stored as text in quotes',
                'Day/month/year typed with dots',
                'Year-month-day, such as 2026-11-03',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_06',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 6: Charts, sharing and AI',
      position: 7,
      lessons: [
        {
          id: 'les_xls_06_01',
          section_id: 'sec_xls_06',
          title: '6.1 Charts, conditional formatting and a simple dashboard',
          type: 'article',
          summary: 'Choosing and tidying charts, conditional formatting, sparklines and a one-page dashboard.',
          implementation_tip: 'Give every chart a title that states its main point.',
          content: `### Charts, conditional formatting and a simple dashboard

Numbers prove a point; pictures make people notice it. In this lesson you'll choose the right chart, make important cells stand out automatically, and put the month's key numbers on one page.

#### 1. Pick the right chart

| Question | Chart | Example |
|---|---|---|
| Compare a few categories | **Column** (or **bar** if labels are long) | Sales by branch |
| Show change over time | **Line** | Daily or monthly sales |
| Show parts of a whole (few parts) | **Pie** or **doughnut**, sparingly | Share of sales by category |
| Show a relationship between two numbers | **Scatter** | Price versus quantity sold |

**A column chart is almost always a safe choice.** People compare lengths more accurately than angles, so a column chart of four categories is clearer than a pie.

![A column chart of November sales by branch: Ikeja 104,000, Lekki 58,000 and Yaba 66,500 naira.](/lesson-images/excel-sheets/branch-chart.svg)

#### 2. Make a chart

Start from a **small summary table**, not the raw data: your branch summary from Module 4 (branch names and totals) is ideal.

- **Excel:** select the summary, **Insert** tab, **Recommended Charts** (or pick *Clustered Column*).
- **Sheets:** select the summary, **Insert** menu, **Chart**. Change the type in the *Chart editor* on the right.

Then tidy it:

- **A title that says the point:** "Ikeja made almost half of November's sales" beats "Chart 1".
- **Label values directly** (Excel: *Data Labels*; Sheets: *Customise, Series, Data labels*) so readers don't squint at the axis.
- **Start the value axis at zero** for column and bar charts, or small differences look huge.
- **Remove clutter:** heavy gridlines, 3D effects and a legend for a single series.

#### 3. Conditional formatting: cells that colour themselves

**Conditional formatting** changes a cell's look when a rule is true, and it updates as the data changes.

- **Excel:** select G2:G13, **Home** tab, **Conditional Formatting**, *Highlight Cells Rules*, *Greater Than*, type \`19999\` and choose a fill.
- **Sheets:** select G2:G13, **Format** menu, **Conditional formatting**, *Format cells if: Greater than or equal to*, type \`20000\` and choose a colour.

Now the 4 large orders stand out. Other useful rules:

- **Colour scales:** shade cells from light to dark by value, like a heat map.
- **Data bars** (Excel): a small bar inside each cell showing its size.
- **Custom formula rules** to colour a whole row. Select A2:G13 and use the formula \`=$C2="Ikeja"\` to highlight every Ikeja order. The \`$\` locks the column so every cell in the row checks column C.

**Use colour for meaning, not decoration.** One highlight colour for "needs attention" is clearer than a rainbow. And don't rely on colour alone: some readers are colour-blind, so pair it with a label such as *Large*.

#### 4. Sparklines: tiny charts in a cell

A **sparkline** is a mini line chart inside one cell, great for showing a trend next to each row.

- **Excel:** **Insert** tab, **Sparklines**, *Line*.
- **Sheets:** the formula \`=SPARKLINE(B2:M2)\`.

#### 5. Build a one-page dashboard

A **dashboard** puts the answers your manager asks for every month on one screen. Make a new sheet called **Dashboard**:

1. **Headline numbers** at the top, each in a big, bold cell with a label: *Total sales* (\`=SUM(Sales!G2:G13)\`), *Orders* (\`=COUNTA(Sales!B2:B13)\`), *Average order* and *Best branch*.
2. **The branch summary** table with its column chart.
3. **Sales by category** (from SUMIFS or a pivot table) with a second chart.
4. **A note** of the date range and where the data came from.

Because every number is a formula pointing at the *Sales* sheet, next month's dashboard updates when you paste in new orders (extend the ranges or use a table).

![A plan for a one-page dashboard: four headline numbers across the top, a branch chart and a category chart in the middle, and a data note at the bottom.](/lesson-images/excel-sheets/dashboard-plan.svg)

**Find the best branch with a formula.** \`=INDEX(J2:J4, MATCH(MAX(K2:K4), K2:K4, 0))\` returns the branch name next to the biggest total, so it stays right when the numbers change. \`INDEX\` and \`MATCH\` work in every version; with XLOOKUP you can write \`=XLOOKUP(MAX(K2:K4), K2:K4, J2:J4)\`.

#### A real example

The manager used to get a 12-row list and a paragraph of numbers. Now Kemi sends a one-page dashboard: four headline numbers, two charts and the large orders highlighted. The meeting starts with decisions instead of everyone working out the totals.

#### Your turn

1. Make a column chart of sales by branch from your summary table. Give it a title that states the main point.
2. Highlight orders of ₦20,000 or more with conditional formatting.
3. Highlight every Ikeja row using a custom formula rule.
4. Build a *Dashboard* sheet with four headline numbers and two charts, all as formulas.

#### Official pages

- [Microsoft: create a chart](https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2)
- [Google Sheets: add and edit a chart](https://support.google.com/docs/answer/63824)
- [Microsoft: conditional formatting](https://support.microsoft.com/en-us/office/use-conditional-formatting-to-highlight-information-in-excel-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f)
- [Google Sheets: conditional formatting](https://support.google.com/docs/answer/78413)`,
          lecture_notes: `#### Key points
- Column or bar charts compare categories; line charts show change over time; use pie charts sparingly.
- Chart a small summary table, give the chart a title that states the point and start the axis at zero.
- Conditional formatting colours cells automatically when a rule is true; custom formulas can colour whole rows.
- Use colour for meaning and pair it with labels.
- A dashboard shows the key numbers and charts on one page, all built from formulas.

#### Words to know
- **Conditional formatting:** formatting that applies only when a rule is met.
- **Sparkline:** a tiny chart inside a single cell.
- **Dashboard:** a one-page summary of key numbers and charts.
- **INDEX and MATCH:** functions that together find a value by its position.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_06_02',
          section_id: 'sec_xls_06',
          title: '6.2 Sharing, protecting and using AI with spreadsheets',
          type: 'article',
          summary: 'Sharing roles, protection, version history, personal data, and asking AI for formulas then checking them.',
          implementation_tip: 'Test every AI formula on numbers you can check by hand.',
          content: `### Sharing, protecting and using AI with spreadsheets

Your spreadsheet is useful; now other people need it. This lesson covers sharing safely, protecting formulas from accidents, keeping customer data private, and using AI to write and explain formulas without trusting it blindly.

#### 1. Sharing the right way

**Google Sheets:** click **Share** (top right), add people's emails and choose a role:

- **Viewer:** can only look.
- **Commenter:** can add comments but not change cells.
- **Editor:** can change anything.

**Excel:** save the workbook to **OneDrive** or **SharePoint**, then click **Share**. You can choose whether people can edit, and several people can work in the file at once.

**Give the least access that does the job.** The manager reading the dashboard needs *Viewer*; the branch staff entering orders need *Editor*. Be careful with "Anyone with the link": anyone the link is forwarded to gets in too.

**Comments, not edits:** to ask a question about a number, add a comment (right-click the cell, then **Comment** or **New Comment**) instead of typing in the cell.

#### 2. Protecting your work

- **Protect formulas:** lock the cells and sheets that hold formulas so nobody overwrites them by accident.
  - **Excel:** select the cells people *should* type in, press **Ctrl + 1**, *Protection* tab, untick *Locked*. Then **Review** tab, **Protect Sheet**.
  - **Sheets:** **Data** menu, **Protect sheets and ranges**, and choose who can edit.
- **Version history** is your safety net: **File, Version history** in Sheets; in Excel files on OneDrive, **File, Info, Version History**. You can go back to yesterday's version if something breaks.
- **Export a snapshot** to send outside the team: **File, Download, PDF** (Sheets) or **File, Export, PDF** (Excel). A PDF can't be accidentally edited.

**Sheet protection is not security.** It stops accidents, not determined people, and anyone with edit access to a Google Sheet can copy it. Keep truly sensitive data out of shared spreadsheets altogether.

#### 3. Keep personal data private

Sales sheets often hold customers' names, phone numbers and addresses. Treat them carefully:

- **Share only what's needed.** The dashboard doesn't need phone numbers: build it from a summary, or remove personal columns before sharing.
- **Don't paste customer details into public AI tools** or post screenshots of them in group chats.
- **Follow your country's rules.** In Nigeria, personal data is protected by the Nigeria Data Protection Act 2023, overseen by the Nigeria Data Protection Commission. Other countries have similar laws. Your employer's policy comes first.

#### 4. AI built into spreadsheets

Both apps now include AI assistants that can write formulas, explain them, summarise data and suggest charts when you describe what you want in plain words.

> **Changes often (last checked December 2026).** **Copilot in Excel** and **Gemini in Google Sheets** are available on some paid plans, and their features, names and availability change often. For the current details, see [Microsoft: get started with Copilot in Excel](https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a).

> **Free route:** use any free AI chat assistant. Describe your columns in words and ask for a formula, then paste the formula into your sheet yourself. You don’t need to share your data at all.

#### 5. Asking AI for a formula

The secret is to **describe your sheet precisely**: which columns hold what, where the data starts and ends, and exactly what you want.

> My Google Sheet has orders in rows 2 to 13. Column C is Branch (Ikeja, Lekki or Yaba), column E is Qty and column G is Total in naira. Write a formula for cell K2 that totals column G for the branch named in J2, so I can copy it down to K4. Explain each part.

![A conversation with an AI assistant: the user describes the sheet layout and asks for a formula; the assistant replies with a SUMIFS formula with locked ranges and explains each part.](/lesson-images/excel-sheets/ai-formula-chat.svg)

**Use AI as a tutor, too:** paste a formula you don't understand and ask "Explain this formula step by step". That's one of the best ways to learn from other people's spreadsheets.

#### 6. Check everything AI gives you

AI tools can produce formulas that run perfectly and answer the **wrong question**: the wrong column, a missing \`$\`, a range that stops a row short, or an approximate VLOOKUP. Before you trust a result:

![Checking an AI formula: describe the sheet, get the formula, test it on rows you can work out by hand, check the ranges and dollar signs, and only then use it.](/lesson-images/excel-sheets/check-ai-formula.svg)

1. **Test on numbers you know.** Ikeja's total should be ₦104,000; check it against a filter and the status bar.
2. **Check the parts add up** to the grand total.
3. **Read the ranges:** do they cover every row? Are the right parts locked with \`$\`?
4. **Copy it down** and spot-check a second row.

#### A real example

Kemi asked an AI assistant for "a formula to count large orders". It gave \`=COUNTIF(G2:G12, ">20000")\`. She tested it: it returned 4, which looked right, but she noticed two problems. The range stopped at row 12, missing the last order, and \`>20000\` would leave out an order of exactly ₦20,000. She fixed it to \`=COUNTIF(G2:G13, ">=20000")\`. The answer happened to stay the same this month, but next month it might not.

#### Your turn

1. Share your practice file with a friend or a second account as a **Viewer**, then change them to **Commenter** and add a comment.
2. Protect the formula cells on your dashboard so only you can edit them.
3. Ask a free AI assistant for a formula that counts Lekki orders of ₦15,000 or more, describing your columns in words. Test it: do you get 3?
4. Paste one of your own formulas into the AI and ask it to explain each part. Was the explanation correct?

#### Official pages

- [Google Drive: share files](https://support.google.com/drive/answer/2494822)
- [Google Sheets: protect a range or sheet](https://support.google.com/docs/answer/1218656)
- [Google Sheets: version history](https://support.google.com/docs/answer/190843)
- [Microsoft: protect a worksheet](https://support.microsoft.com/en-us/office/protect-a-worksheet-3179efdb-1285-4d49-a9c3-f4ca36276de6)
- [Microsoft: work on a workbook together (co-authoring)](https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104)
- [Microsoft: Copilot in Excel](https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a)
- [Nigeria Data Protection Commission](https://ndpc.gov.ng/)`,
          lecture_notes: `#### Key points
- Share with the least access needed: Viewer, Commenter or Editor; be careful with link sharing.
- Protect formula cells against accidents and rely on version history to undo mistakes.
- Sheet protection stops accidents, not determined people; keep sensitive data out of shared files.
- Describe your sheet precisely when asking AI for a formula, and never paste customers’ personal data.
- Test every AI formula on numbers you know, check ranges and $ signs, and make sure parts add up.

#### Words to know
- **Permission:** the level of access someone has to a shared file.
- **Protected range:** cells that only chosen people can edit.
- **Version history:** saved earlier versions of a file you can restore.
- **Copilot / Gemini:** AI assistants built into Excel and Google Sheets.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_06_03',
          section_id: 'sec_xls_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of charts, sharing and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_xls_26',
              lesson_id: 'les_xls_06_03',
              question: 'You want to compare sales across three branches. Which chart is usually clearest?',
              options: [
                'A line chart with one point per branch',
                'A pie chart with 3D effects',
                'A scatter chart',
                'A column chart',
              ],
              position: 1,
            },
            {
              id: 'q_xls_27',
              lesson_id: 'les_xls_06_03',
              question: 'Which custom formula, applied to A2:G13, highlights every row where column C is Ikeja?',
              options: [
                '=C$2="Ikeja"',
                '=C2:C13="Ikeja"',
                '=$C2="Ikeja"',
                '=$C$2="Ikeja"',
              ],
              position: 2,
            },
            {
              id: 'q_xls_28',
              lesson_id: 'les_xls_06_03',
              question: 'Your manager only needs to read the dashboard. Which sharing role should you give?',
              options: [
                'Anyone with the link can edit',
                'Editor',
                'Owner',
                'Viewer',
              ],
              position: 3,
            },
            {
              id: 'q_xls_29',
              lesson_id: 'les_xls_06_03',
              question: 'What should you do before asking a public AI assistant for help with a customer sheet?',
              options: [
                'Paste the whole sheet so that the answer is accurate',
                'Describe the columns in words, without customers’ details',
                'Remove the formulas so the AI only sees the values',
                'Share the file publicly so the AI can read all of it',
              ],
              position: 4,
            },
            {
              id: 'q_xls_30',
              lesson_id: 'les_xls_06_03',
              question: 'An AI formula returns a believable number. What is the best next step?',
              options: [
                'Test it on rows you can check and check the ranges',
                'Format the result as currency so it looks right',
                'Ask the AI whether it is sure about the answer',
                'Use it straight away, since it ran without errors',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_xls_07',
      course_id: 'crs_excel_sheets_53',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_xls_07_01',
          section_id: 'sec_xls_07',
          title: '7.1 Capstone: Sunrise’s November report',
          type: 'article',
          summary: 'Build a full monthly report: clean data, formula columns, summaries, a pivot table, a dashboard and a written summary.',
          implementation_tip: 'Check that branches, categories and month halves all add up to the total.',
          content: `### Capstone: Sunrise's November report

Time to put everything together. You'll build a complete monthly report for Sunrise Mobile Accessories, the way you would at work: clean data, formulas, a summary, a pivot table, a chart, a dashboard and a short written summary. Use the [practice sales file](/course-files/excel-and-google-sheets/sunrise-sales.csv) and the [products file](/course-files/excel-and-google-sheets/sunrise-products.csv), starting from a fresh copy if your practice file has lots of experiments in it.

![The six capstone steps: prepare the data, add formula columns, build a branch summary, make a pivot table, create a dashboard, and write the summary.](/lesson-images/excel-sheets/capstone-steps.svg)

#### Part 1: Prepare the data

1. Import both files into one workbook as **Sales** and **Products**.
2. Format money columns with thousands separators, bold and freeze the header row.
3. Turn the sales data into a table (Excel: Ctrl + T; Sheets: Convert to table) or check it's tidy.
4. Check: 12 orders, every number on the right of its cell.

#### Part 2: Add calculated columns

On the *Sales* sheet, add:

5. **Category** with \`XLOOKUP\` from the *Products* sheet.
6. **Size**: Large for ₦20,000 or more, otherwise Small, with \`IF\`.
7. **Bonus**: 5% for large orders and 2% for the rest, with the target and rates in cells.
8. **Day** with \`TEXT(A2,"dddd")\`, and **Weekend?** with \`WEEKDAY\`.

#### Part 3: Answer the manager's questions with formulas

Build a *Summary* sheet that answers these, each with a formula:

9. Total sales, number of orders, items sold and average order.
10. Sales, orders and average order for each branch.
11. Sales for each category.
12. Sales in the first half (before 15 November) and second half of the month.
13. Total staff bonuses.

#### Part 4: Explore with a pivot table

14. Make a pivot table of sales by **Product**, sorted largest first, then switch it to show quantity.
15. Add **Branch** as rows and **Category** as columns.

#### Part 5: Build the dashboard

16. A *Dashboard* sheet with four headline numbers, a branch column chart, a category chart and conditional formatting on large orders. Every number must be a formula.

#### Part 6: Write the summary

17. Write **five sentences** for the manager: the headline total, the best branch, the best product, one thing that surprised you and one suggestion. Use only numbers from your sheet.

#### Check your numbers

Compare your results with these. If one differs, use the skills from the course to find out why: a range that's too short, a missing \`$\`, a misspelled name or a number stored as text.

![Answers to check against: total sales 228,500 naira from 12 orders and 34 items; Ikeja 104,000, Lekki 58,000, Yaba 66,500; Charging is the biggest category at 100,000; bonuses total 7,990.](/lesson-images/excel-sheets/capstone-answers.svg)

A few more to check: the best product by value is **Earbuds** (₦72,000), but the best by items sold is the **Screen protector** (10 items). Ikeja made **45.5%** of all sales, and **4** orders were placed at the weekend.

#### An example summary

> In November Sunrise sold **₦228,500** across 12 orders, an average of about ₦19,042 per order. **Ikeja** led with ₦104,000 (45.5% of sales), helped by two large earbud and power bank orders. **Earbuds** brought in the most money (₦72,000), while screen protectors sold the most units but earned the least. Sales were slightly higher in the second half of the month (₦119,000 against ₦109,500). Suggestion: Lekki's average order (₦14,500) is the lowest, so it could try bundling screen protectors with cases and chargers.

Notice how every sentence uses a number from the sheet, and how the suggestion follows from the evidence.

#### Check your work like a professional

- **Show formulas** (Ctrl + \`) and scan for typed-in numbers that should be formulas.
- **Parts add up:** branches, categories and month halves all add up to ₦228,500.
- **Change one order** (say, S-1001's quantity from 4 to 5) and watch every summary, the pivot table (after refreshing in Excel) and the dashboard update. Then change it back.

#### Your turn

Complete all six parts. Share the finished workbook with a friend as a *Viewer* and ask them: "What's the main message?" If they can answer in one sentence from the dashboard alone, you've done it.

#### Official pages

- [Google Sheets function list](https://support.google.com/docs/table/25273)
- [Microsoft: XLOOKUP function](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929)
- [Microsoft: create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)
- [Google Sheets: create and use pivot tables](https://support.google.com/docs/answer/1272900)`,
          lecture_notes: `#### Key points
- A full report has clean data, calculated columns, formula summaries, a pivot table, a dashboard and a written summary.
- Every number in a report should be a formula that updates with the data.
- Check your work: show formulas, make sure parts add up to the total, and test by changing one value.
- A good summary uses numbers from the sheet and makes a suggestion that follows from them.

#### Words to know
- **Capstone:** a final project that uses everything from the course.
- **Sanity check:** a quick test that a result is believable, such as parts adding up to the whole.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_xls_07_02',
          section_id: 'sec_xls_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've gone from your first cell to a full monthly report. This lesson pulls the big ideas together, gives you ten self-test questions, and explains how the final test works.

#### 1. The big ideas, module by module

![A recap of the six modules: spreadsheet basics, formulas, decisions and lookups, summarising data, clean data and dates, and charts, sharing and AI.](/lesson-images/excel-sheets/course-recap.svg)

**Module 1: Spreadsheet basics.** Cells are addressed by column then row (C5). Numbers sit on the right, text on the left. Formatting changes the look, not the value. Sort the whole table, never one column. Tidy data has one row per record, one header row and no blank rows.

**Module 2: Formulas.** Formulas start with \`=\` and point at cells. \`SUM\`, \`AVERAGE\`, \`MAX\`, \`MIN\`, \`COUNT\` and \`COUNTA\` answer everyday questions. Relative references move when copied; \`$\` makes them absolute. Error codes tell you what's wrong: \`#DIV/0!\`, \`#NAME?\`, \`#VALUE!\`, \`#REF!\`, \`#N/A\`.

**Module 3: Decisions and lookups.** \`IF(test, yes, no)\`; \`AND\` needs everything true, \`OR\` needs anything true; \`IFS\` checks in order. \`IFERROR\` replaces errors but can hide mistakes. \`XLOOKUP\` finds a match and returns a value from another column; \`VLOOKUP\` needs \`FALSE\` for an exact match.

**Module 4: Summarising data.** \`SUMIFS\`, \`COUNTIFS\` and \`AVERAGEIFS\` work only on matching rows; put the sum range first and operators in quotes. Pivot tables group data by dragging fields; refresh them in Excel.

**Module 5: Clean data and dates.** \`TRIM\` and \`PROPER\` fix spaces and capitals; remove duplicates on a copy; drop-down lists stop mess at the source. Dates are numbers, so you can add and subtract them; \`TEXT\`, \`EOMONTH\`, \`WEEKDAY\` and \`NETWORKDAYS\` answer date questions; prefer year-month-day.

**Module 6: Charts, sharing and AI.** Column charts compare; line charts show time. Conditional formatting highlights what matters. Share with the least access needed and protect formulas. Describe your sheet to AI in words, and test every AI formula on numbers you know.

#### 2. Ten self-test questions

Answer these without notes, then check below.

1. What's the difference between \`COUNT\` and \`COUNTA\`?
2. You copy \`=G2*$J$1\` from row 2 to row 9. What does it become?
3. What does \`#REF!\` usually mean?
4. Write a formula that shows "Large" if G2 is at least 20,000, otherwise "Small".
5. Why should a VLOOKUP for product names end with \`FALSE\`?
6. Write a SUMIFS that totals column G where column C is "Yaba".
7. In Excel, what must you do after changing the data behind a pivot table?
8. Which function removes extra spaces from text?
9. Which date format is read the same way in every country?
10. An AI gives you a formula that returns a believable number. Name two things to check.

![A timeline for the final test: read each question fully, answer the ones you know first, flag hard ones to come back to, and review flagged questions before time runs out.](/lesson-images/excel-sheets/test-tips.svg)

#### 3. Answers

1. \`COUNT\` counts only numbers; \`COUNTA\` counts every non-empty cell, text included.
2. \`=G9*$J$1\`: the relative part moves, the absolute part stays.
3. The formula points at a cell that no longer exists, usually because a row or column was deleted.
4. \`=IF(G2>=20000, "Large", "Small")\`
5. Without \`FALSE\` it does an approximate match and can return a wrong answer with no warning.
6. \`=SUMIFS(G2:G13, C2:C13, "Yaba")\`, which gives ₦66,500.
7. Refresh it (right-click, Refresh).
8. \`TRIM\`.
9. Year-month-day, such as 2026-11-03.
10. Any two of: test it on rows you can check by hand; make sure the ranges cover every row; check the \`$\` signs; make sure the parts add up to the total.

#### 4. How the final test works

- **30 multiple-choice questions in 45 minutes.** You need **21 correct (70%)** to pass.
- Questions cover all six modules, including reading formulas and working out what they return using the Sunrise data.
- The timer submits automatically when time runs out. You can move between questions and flag any to come back to.
- Keep the [practice sales file](/course-files/excel-and-google-sheets/sunrise-sales.csv) open if it helps you think, but the questions don't need a spreadsheet.

**Tips:** read every option before choosing; watch for small details such as \`>\` versus \`>=\`, a missing \`$\`, or a range that stops a row short; and when a question asks what a formula returns, work it out step by step from the inside out.

Good luck. When you pass, your certificate appears on your dashboard, and the [Data Analyst career path](/career-paths/data-analyst) shows what to learn next.

#### Official pages

- [Google Sheets function list](https://support.google.com/docs/table/25273)
- [Microsoft: relative, absolute and mixed references](https://support.microsoft.com/en-us/office/switch-between-relative-absolute-and-mixed-references-dfec08cd-ae65-4f56-839e-5f0d8d0baca9)
- [Microsoft: IFERROR function](https://support.microsoft.com/en-us/office/iferror-function-c526fd07-caeb-47b8-8bb6-63f3e417f611)`,
          lecture_notes: `#### Key points
- Review the big ideas from each module and answer the ten self-test questions without notes.
- The final test has 30 questions in 45 minutes; you need 21 correct (70%).
- Watch small details: > versus >=, missing $ signs and ranges that stop short.
- Work out formulas from the inside out.

#### Words to know
- **Flag:** marking a test question to come back to later.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
