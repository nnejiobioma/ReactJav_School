import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Python for Data Analysis: pandas and Charts. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const PYTHON_DATA_ANALYSIS_COURSE: Course = {
  id: 'crs_python_data_analysis_60',
  instructor_id: 'usr_instructor_001',
  title: 'Python for Data Analysis: pandas and Charts',
  slug: 'python-for-data-analysis',
  description: 'Turn messy spreadsheets and CSV files into clear answers with Python. Load a year of real-looking sales data into pandas, find and fix the problems in it (missing values, duplicates, text that should be numbers, inconsistent spelling and impossible values), then select, filter, group, pivot, join and summarise it. Work with dates and months, compare results with targets, draw honest charts with matplotlib and export a tidy Excel report. Ends with a full year-in-review analysis for a small Lagos retailer and a 30-question final test. You need basic Python first (variables, lists, dictionaries, loops and functions).',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Clean, analyse and chart real business data with Python, pandas and matplotlib.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Jupyter & Google Colab Notebooks',
    'Loading CSV & Excel Files',
    'Selecting & Filtering Data',
    'Cleaning Messy Data',
    'Grouping & Summarising',
    'Pivot Tables & Cross-tabs',
    'Merging & Combining Tables',
    'Dates & Time Series',
    'Charts with matplotlib',
    'Reporting & Exporting Results',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/python-for-data-analysis.svg',
  is_published: true,
  created_at: '2026-12-29T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_python_data_analysis_60',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_pda_00',
      course_id: 'crs_python_data_analysis_60',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_pda_00_00',
          section_id: 'sec_pda_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Sunrise running example, quizzes and the final test, and what you need.',
          implementation_tip: 'Download the practice files and open Google Colab before Module 1.',
          content: `### Welcome to Python for Data Analysis

Spreadsheets are great until the data gets big, messy or repetitive. When the same report has to be rebuilt every month, when a file has thousands of rows, or when you need to combine three files and check every number, analysts reach for **Python** and its data library **pandas**. Write the steps once, and you can run them again on next month's file in seconds, with every step written down for anyone to check.

In this course you'll learn the everyday pandas skills that data analyst jobs ask for: loading data, finding and fixing problems, filtering, grouping, pivoting, joining tables, working with dates, drawing honest charts with **matplotlib** and exporting a report people can use.

![The data analysis workflow in six steps: ask a clear question, load the data, check and clean it, analyse it with filters and groups, chart the results, and report what you found and what to do next.](/lesson-images/python-data-analysis/analysis-workflow.svg)

#### 1. What you'll be able to do by the end

- Set up a free notebook (Google Colab or Jupyter) and load CSV and Excel files into pandas.
- Explore a new dataset quickly and list the problems in it.
- Select columns, filter rows, sort and add calculated columns.
- Clean messy data: missing values, duplicates, wrong data types, inconsistent text, dates and impossible values.
- Summarise data with \`groupby\`, pivot tables and cross-tabs.
- Combine tables with \`merge\` and \`concat\`, and compare results with targets.
- Work with dates: months, weekdays, monthly totals and moving averages.
- Draw clear, honest charts with matplotlib and export a tidy Excel report.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. You need basic Python (variables, lists, dictionaries, loops and functions) |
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

**A running example.** In ReactJav's Excel and Google Sheets course you met **Sunrise Mobile Accessories**, a phone-accessories shop with branches in **Ikeja**, **Lekki** and **Yaba** in Lagos. Sunrise has grown: it opened a fourth branch in **Wuse, Abuja** in July 2026 and started selling smartwatches in September. The owner, **Mrs Bello**, has asked the shop's new analyst, **Chidi**, for a full review of 2026. The sales file has over 2,000 rows, and like most real files it has problems: duplicate rows, prices typed as text, missing values and inconsistent spelling. You'll work through it with Chidi, lesson by lesson.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Getting started with pandas** | Notebooks, Series and DataFrames; loading data and a first look | About 1 hour 30 minutes |
| **2. Selecting and calculating** | Selecting and filtering rows; sorting and new columns | About 1 hour 30 minutes |
| **3. Cleaning data** | Missing values, duplicates and types; text, dates and impossible values | About 2 hours |
| **4. Summarising data** | groupby; pivot tables and cross-tabs | About 2 hours |
| **5. Combining tables and dates** | merge and concat; dates, months and moving averages | About 2 hours |
| **6. Charts and reports** | Honest charts with matplotlib; exporting results and using AI safely | About 2 hours |
| **7. Capstone and final test** | Sunrise's 2026 review, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Modules 4 and 5 | 4 hours |
| **Week 4** | Module 6 | 3 hours |
| **Week 5** | The capstone, revision and the final test | 4 hours |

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

- **A computer**, or a tablet with a keyboard, and a web browser. You can do the whole course in **Google Colab**, which runs in the browser.
- **A Google account** for Colab, or Python installed on your computer if you prefer Jupyter or VS Code (Lesson 1 shows both).
- **The practice files**, free to download:
  - [sunrise-sales-2026.csv](/course-files/python-for-data-analysis/sunrise-sales-2026.csv): every 2026 order (2,036 rows, with problems to fix)
  - [sunrise-products.csv](/course-files/python-for-data-analysis/sunrise-products.csv): the product list with categories and prices
  - [sunrise-targets-2026.csv](/course-files/python-for-data-analysis/sunrise-targets-2026.csv): each branch's monthly sales target
  - [sunrise-sales-2026-clean.csv](/course-files/python-for-data-analysis/sunrise-sales-2026-clean.csv): the cleaned file you'll make in Module 3, in case you get stuck
- **Basic Python.** If variables, lists, dictionaries, loops and functions are new to you, take [Python 1: Beginner](/courses/python-1-beginner) first.

The data is made up for practice, but it behaves like a real shop's: busy Decembers, quiet Sundays (the shops are closed), a new branch and a new product.

> **Free route:** Google Colab, Python, pandas, matplotlib, Jupyter and VS Code are all free. Everything in this course works on Colab’s free plan.

The course was tested with **pandas 3.1** and **matplotlib 3.11**. Almost everything also works on pandas 2.2; where pandas 3 behaves differently, the lesson says so.

#### 6. Related ReactJav courses

- [Excel and Google Sheets: Zero to Pro](/courses/excel-and-google-sheets): where you first met Sunrise.
- [Data Analysis with AI](/courses/data-analysis-with-ai): the full analysis process, including statistics traps and reports.
- [SQL for Beginners](/courses/sql-for-beginners): ask the same kinds of questions of a database.
- [Python 2: Intermediate](/courses/python-2-intermediate): write cleaner, tested Python.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- pandas lets you load, clean, analyse and chart data with written steps you can rerun on next month’s file.
- You can do the whole course in Google Colab, in the browser, for free.
- The running example is a year of sales for Sunrise Mobile Accessories, with real-world problems to fix.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **pandas:** the most widely used Python library for working with tables of data.
- **DataFrame:** a pandas table with named columns and numbered (or labelled) rows.
- **CSV file:** a plain-text table where commas separate the columns.
- **Notebook:** a document that mixes runnable code, its output and written notes.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pda_00_01',
          section_id: 'sec_pda_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_pre_1',
              lesson_id: 'les_pda_00_01',
              question: 'What is pandas mainly used for?',
              options: [
                'Drawing 3D games, animations and cartoons with Python code',
                'Designing logos, posters and slides for presentations',
                'Sending bulk emails and text messages from a website',
                'Loading, cleaning and analysing tables of data in Python',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_pda_pre_2',
              lesson_id: 'les_pda_00_01',
              question: 'What is a DataFrame?',
              options: [
                'A table with named columns and labelled rows',
                'A single number stored in the computer’s memory',
                'A password that protects a database from hackers',
                'A picture frame that holds charts on a dashboard',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_pda_pre_3',
              lesson_id: 'les_pda_00_01',
              question: 'A price column contains values such as “₦15,000”. What problem does that cause?',
              options: [
                'pandas quietly deletes every row that contains a ₦ sign or comma',
                'pandas reads the column as text, so it can’t do sums with it',
                'All the prices turn negative when you add them together',
                'The whole file refuses to open until the column is removed',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_pda_pre_4',
              lesson_id: 'les_pda_00_01',
              question: 'What does grouping data by branch and summing revenue give you?',
              options: [
                'A list of every single order, sorted by its date',
                'One total revenue figure for each branch',
                'An exact copy of the data with nothing changed',
                'The number of columns in the original table',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_pda_pre_5',
              lesson_id: 'les_pda_00_01',
              question: 'You have a sales table and a products table that both have a product column. What joins them?',
              options: [
                'Sorting both tables by price',
                'A histogram of the product column',
                'A merge on the product column',
                'Deleting the product column',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_pda_pre_6',
              lesson_id: 'les_pda_00_01',
              question: 'Why should a bar chart’s value axis usually start at zero?',
              options: [
                'So the axis labels always fit on a single line',
                'So the chart can use more colours for each bar',
                'Because charts can’t show small numbers otherwise',
                'So the bar lengths fairly show the differences',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_pda_pre_7',
              lesson_id: 'les_pda_00_01',
              question: 'What is a missing value?',
              options: [
                'A value that is exactly zero in the table',
                'A number too large for pandas to display',
                'An empty cell where no data was recorded',
                'A column with a very long name',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_pda_pre_8',
              lesson_id: 'les_pda_00_01',
              question: 'Before pasting company data into an AI chatbot, what should you check first?',
              options: [
                'That it has no personal or confidential data you’re not allowed to share',
                'That the file is smaller than 1 MB, so the chatbot can read all of it',
                'That the columns are sorted alphabetically, so the AI understands them',
                'That the chatbot is set to dark mode, so the data stays hidden on screen',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_01',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 1: Getting started with pandas',
      position: 2,
      lessons: [
        {
          id: 'les_pda_01_01',
          section_id: 'sec_pda_01',
          title: '1.1 Notebooks, pandas, Series and DataFrames',
          type: 'article',
          summary: 'Why analysts use pandas, setting up Colab or Jupyter, Series, DataFrames and notebook habits.',
          implementation_tip: 'Run all cells from the top whenever results look strange.',
          content: `### Notebooks, pandas, Series and DataFrames

Chidi's first job is simple: get a working place to write Python, load pandas and understand the two things pandas is built on, the **Series** and the **DataFrame**. In this lesson you'll set up a notebook, run your first pandas code and build a small table by hand.

#### 1. Why analysts use pandas

![Spreadsheet versus pandas: a spreadsheet is best for small tables you look at and edit by hand; pandas is best for large files, repeated reports, combining several files and keeping a written record of every step.](/lesson-images/python-data-analysis/sheet-vs-pandas.svg)

Spreadsheets and pandas aren't rivals; analysts use both. pandas shines when a task is big, repeated or needs checking. Your code becomes a recipe: next month, Chidi runs the same notebook on the new file and gets the new report in seconds. And because every step is written down, a colleague can check exactly what was done to the data.

#### 2. Choose where to write your code

A **notebook** mixes code, its output and your notes in one document. It's made of **cells**: you type code into a cell, run it with **Shift + Enter**, and the output appears underneath.

![Three free places to run notebooks: Google Colab in the browser with pandas already installed; Jupyter on your own computer; and VS Code with its Jupyter extension.](/lesson-images/python-data-analysis/notebook-options.svg)

**The easiest start: Google Colab.**

1. Go to [colab.research.google.com](https://colab.research.google.com/) and sign in with a Google account.
2. Choose **New notebook**. You'll see an empty code cell.
3. Type \`print("Hello, Sunrise")\` and press **Shift + Enter**.
4. To use the practice files, click the **folder icon** on the left, then the **upload** icon, and choose the three CSV files. Uploaded files are deleted when the session ends, so upload them again next time, or connect Google Drive from the same panel.

**On your own computer.** Install Python from [python.org](https://www.python.org/downloads/), create a virtual environment, then install the libraries:

\`\`\`bash
python -m venv .venv
# Windows:            .venv\\Scripts\\activate
# macOS and Linux:    source .venv/bin/activate
pip install pandas matplotlib openpyxl jupyterlab
jupyter lab
\`\`\`

\`openpyxl\` lets pandas read and write Excel files, and \`jupyter lab\` opens Jupyter in your browser. Put the CSV files in the same folder as your notebook.

#### 3. Import pandas and check the version

Every notebook starts by importing pandas. Analysts everywhere shorten it to \`pd\`:

\`\`\`python
import pandas as pd
pd.__version__
\`\`\`

Output:

\`\`\`text
'3.1.2'
\`\`\`

You may see a different version. This course was tested on pandas 3.1; on Colab you may have pandas 2.2 or newer, which works for nearly everything here.

> **pandas 3 in one sentence.** pandas 3.0 (January 2026) made text columns a proper text type called \`str\` (pandas 2 shows them as \`object\`) and turned on **Copy-on-Write**, which makes changing data more predictable. You'll meet both later. See [What's new in pandas 3.0](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html).

#### 4. A Series: one column of values

A **Series** is a single column of values with an **index** (labels for each row). Here are Sunrise's four branches and how many staff each has:

\`\`\`python
staff = pd.Series([6, 5, 4, 3], index=["Ikeja", "Lekki", "Yaba", "Wuse"], name="staff")
staff
\`\`\`

Output:

\`\`\`text
Ikeja    6
Lekki    5
Yaba     4
Wuse     3
Name: staff, dtype: int64
\`\`\`

You can do maths on a whole Series at once, with no loop:

\`\`\`python
print(staff.sum(), staff.mean(), staff["Lekki"])
\`\`\`

Output:

\`\`\`text
18 4.5 5
\`\`\`

That ability to work on a whole column at once is called **vectorisation**, and it's why pandas is fast.

#### 5. A DataFrame: a whole table

A **DataFrame** is a table: several Series side by side, sharing one index. You can build one from a dictionary, where each key becomes a column name:

\`\`\`python
branches = pd.DataFrame({
    "branch": ["Ikeja", "Lekki", "Yaba", "Wuse"],
    "city": ["Lagos", "Lagos", "Lagos", "Abuja"],
    "opened": ["2019-03-01", "2021-06-15", "2023-01-09", "2026-07-01"],
    "staff": [6, 5, 4, 3],
})
branches
\`\`\`

Output:

\`\`\`text
  branch   city      opened  staff
0  Ikeja  Lagos  2019-03-01      6
1  Lekki  Lagos  2021-06-15      5
2   Yaba  Lagos  2023-01-09      4
3   Wuse  Abuja  2026-07-01      3
\`\`\`

![The parts of a DataFrame: the column names along the top, the index on the left numbering the rows from 0, each column holding one kind of value, and each row holding one record.](/lesson-images/python-data-analysis/dataframe-parts.svg)

- The **columns** have names: \`branch\`, \`city\`, \`opened\`, \`staff\`.
- The **index** on the left numbers the rows from 0.
- Each column holds one kind of data, and each row is one record.

Ask a DataFrame about itself:

\`\`\`python
print(branches.shape)        # (rows, columns)
print(list(branches.columns))
print(branches["staff"].sum())
\`\`\`

Output:

\`\`\`text
(4, 4)
['branch', 'city', 'opened', 'staff']
18
\`\`\`

Notice the \`#\`: anything after it is a **comment** for humans. Good notebooks explain *why* each step is done.

#### 6. Notebook habits that save hours

- **Run cells from top to bottom.** A notebook remembers everything you've run, in the order you ran it. If you change an early cell, rerun everything after it. In Colab use **Runtime → Run all**; in Jupyter, **Run → Run All Cells**.
- **Restart when confused.** If results look strange, restart the kernel (Colab: **Runtime → Restart session**) and run all cells again. If it still works, your notebook is reliable.
- **One idea per cell**, with a short text cell above explaining it. Text cells use Markdown, like this course.
- **Keep the original data file unchanged.** Your notebook reads it and saves cleaned versions under new names.

#### A real example

Chidi opens Colab, uploads the three Sunrise files and runs \`import pandas as pd\`. They build the small \`branches\` table by hand to practise, then check that the total staff is 18. Their first text cell reads: “Goal: a full review of Sunrise's 2026 sales for Mrs Bello.”

#### Your turn

1. Open a new notebook in Colab (or Jupyter) and print your pandas version.
2. Upload the three practice files.
3. Create a Series of five numbers with your own labels and print its sum and mean.
4. Build the \`branches\` DataFrame above, then add a fifth branch of your own and check \`.shape\` again.

#### Official pages

- [Google Colab](https://colab.research.google.com/)
- [Colab: frequently asked questions](https://research.google.com/colaboratory/faq.html)
- [pandas: Installation](https://pandas.pydata.org/docs/getting_started/install.html)
- [pandas: 10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
- [pandas: Intro to data structures](https://pandas.pydata.org/docs/user_guide/dsintro.html)
- [Jupyter: Install](https://jupyter.org/install)
- [VS Code: Jupyter notebooks](https://code.visualstudio.com/docs/datascience/jupyter-notebooks)
- [Python: Virtual environments](https://docs.python.org/3/tutorial/venv.html)`,
          lecture_notes: `#### Key points
- pandas is best for big, repeated or checkable tasks; spreadsheets for small hand-edited tables. Analysts use both.
- A notebook has cells; run one with Shift + Enter, and run all cells from top to bottom to be sure results are reliable.
- A Series is one column with an index; a DataFrame is a table of Series sharing an index.
- Maths on a whole column at once (vectorisation) replaces loops and is fast.
- pandas 3 shows text columns as str (pandas 2 shows object) and uses Copy-on-Write.

#### Words to know
- **Cell:** one block of code or text in a notebook.
- **Kernel:** the running Python behind a notebook that remembers your variables.
- **Index:** the labels down the left side of a Series or DataFrame.
- **Vectorisation:** doing an operation on a whole column at once.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pda_01_02',
          section_id: 'sec_pda_01',
          title: '1.2 Loading data and taking a first look',
          type: 'article',
          summary: 'read_csv, head, shape, info, describe and value_counts, and writing a data issues list.',
          implementation_tip: 'Look before you change anything: ten minutes of exploring saves hours later.',
          content: `### Loading data and taking a first look

Before analysing anything, a good analyst spends ten minutes just *looking*. How many rows are there? What does each column hold? Are any values missing? Is anything stored as the wrong type? In this lesson Chidi loads the Sunrise sales file and writes a list of everything that looks wrong.

#### 1. Read a CSV file

\`\`\`python
import pandas as pd

sales = pd.read_csv("sunrise-sales-2026.csv")
sales.head()
\`\`\`

Output:

\`\`\`text
         date order_id branch           product  qty unit_price   payment
0  2026-01-01   S-0001  Ikeja        Phone case  3.0       3500  Transfer
1  2026-01-01   S-0002  Lekki  Screen protector  5.0       2500  Transfer
2  2026-01-01   S-0003  Lekki      Fast charger  3.0       8000  Transfer
3  2026-01-01   S-0004   Yaba      Fast charger  1.0       8000      Card
4  2026-01-01   S-0005   Yaba  Screen protector  5.0       2500      Cash
\`\`\`

\`pd.read_csv()\` reads the file into a DataFrame, and \`.head()\` shows the first five rows (\`.head(10)\` shows ten). \`.tail()\` shows the last rows, and \`.sample(5, random_state=1)\` shows five random rows; the \`random_state\` makes it pick the same rows every time, so your results can be repeated.

If the file is somewhere else, give its path, such as \`pd.read_csv("data/sunrise-sales-2026.csv")\`. pandas can also read straight from a web address.

#### 2. How big is it, and what's in it?

\`\`\`python
sales.shape
\`\`\`

Output:

\`\`\`text
(2036, 7)
\`\`\`

That's **2,036 rows** and 7 columns. Next, \`.info()\` is the single most useful first-look command:

\`\`\`python
sales.info()
\`\`\`

Output:

\`\`\`text
<class 'pandas.DataFrame'>
RangeIndex: 2036 entries, 0 to 2035
Data columns (total 7 columns):
 #   Column      Non-Null Count  Dtype  
---  ------      --------------  -----  
 0   date        2036 non-null   str    
 1   order_id    2036 non-null   str    
 2   branch      2036 non-null   str    
 3   product     2036 non-null   str    
 4   qty         2029 non-null   float64
 5   unit_price  2036 non-null   str    
 6   payment     2025 non-null   str    
dtypes: float64(1), str(6)
memory usage: 111.5 KB
\`\`\`

![How to read info(): the file has 2,036 rows; qty has only 2,029 non-null values so 7 are missing; payment has 2,025 so 11 are missing; unit_price is stored as text (str) even though it should be a number; date is text too and needs converting.](/lesson-images/python-data-analysis/info-reading.svg)

Read it line by line:

- **Non-Null Count** tells you how many values each column actually has. \`qty\` has 2,029 of 2,036, so **7 quantities are missing**. \`payment\` is missing **11**.
- **Dtype** is the data type. \`float64\` means decimal numbers. \`str\` means text. (On pandas 2 you'll see \`object\` instead of \`str\`.)
- \`unit_price\` is **text**, but prices should be numbers. Something in that column isn't a plain number.
- \`qty\` is \`float64\` (decimals) even though quantities are whole numbers. That's because pandas stores missing numbers as \`NaN\` ("not a number"), which is a decimal value.
- \`date\` is text too. You'll convert it to real dates in Module 3.

#### 3. Summary statistics

\`\`\`python
sales.describe()
\`\`\`

Output:

\`\`\`text
               qty
count  2029.000000
mean      2.911779
std       1.798697
min       1.000000
25%       2.000000
50%       3.000000
75%       4.000000
max      40.000000
\`\`\`

\`.describe()\` summarises the number columns: count, mean, standard deviation (\`std\`, how spread out the values are), minimum, quartiles and maximum. Look at \`qty\`: the middle half of orders are between 2 and 4 items, but the **maximum is 40**. A phone-accessories shop selling 40 of something in one order is possible, but it's worth checking. Notice too that \`unit_price\` isn't summarised, because it's text.

To summarise text columns, add \`include="str"\` (on pandas 2, \`include="object"\`):

\`\`\`python
sales.describe(include="str")
\`\`\`

Output:

\`\`\`text
              date order_id branch     product unit_price   payment
count         2036     2036   2036        2036       2036      2025
unique         312     2030     11           6         11         3
top     2026-12-09   S-0183  Ikeja  Phone case       3500  Transfer
freq            17        2    677         587        585       943
\`\`\`

\`unique\` counts the different values. There should be **4 branches**, but pandas finds more. And \`order_id\` has fewer unique values than there are rows, which means some order numbers appear twice.

#### 4. Look at one column

Use square brackets with the column name. One column comes back as a Series:

\`\`\`python
sales["branch"].value_counts()
\`\`\`

Output:

\`\`\`text
branch
Ikeja     677
Lekki     564
Yaba      490
Wuse      291
Ikeja       3
 ikeja      3
Yaba        3
 Lekki      2
IKEJA       1
wuse        1
WUSE        1
Name: count, dtype: int64
\`\`\`

\`.value_counts()\` counts each different value, most common first. Now the branch problem is clear: the same branch is typed in different ways, with capital letters and spaces at the start or end (\`"Ikeja "\` has a space at the end). To pandas, \`"Ikeja"\`, \`"IKEJA"\` and \`" ikeja"\` are three different branches.

To select **several columns**, pass a list, which gives you a DataFrame (note the double brackets):

\`\`\`python
sales[["date", "branch", "product", "qty"]].tail(3)
\`\`\`

Output:

\`\`\`text
            date branch           product  qty
2033  2026-12-31   Wuse           Earbuds  1.0
2034  2026-12-31   Wuse  Screen protector  6.0
2035  2026-12-31   Wuse        Phone case  1.0
\`\`\`

#### 5. Find the odd values in unit_price

Why is \`unit_price\` text? Look at the values that aren't plain digits:

\`\`\`python
prices = sales["unit_price"]
prices[~prices.str.isdigit()].unique()
\`\`\`

Output:

\`\`\`text
<StringArray>
['₦3,500', '₦2,500', '₦12,000', '₦8,000']
Length: 4, dtype: str
\`\`\`

\`.str.isdigit()\` checks each value: are all the characters digits? The \`~\` means "not", so this finds the values that **aren't** pure digits: some prices were typed with the naira sign and a comma. You'll fix them in Module 3.

#### 6. Write down what you found

Good analysts keep a **data issues list** before changing anything:

![Chidi’s data issues list for the Sunrise file: some rows look duplicated; branch names are spelled in different ways; some prices are text with the naira sign and commas; 7 quantities and 11 payment methods are missing; one quantity of 40 looks suspicious; and dates are stored as text.](/lesson-images/python-data-analysis/issues-list.svg)

This list becomes your cleaning plan for Module 3. It also goes in your final report, because Mrs Bello should know how reliable the data is.

#### 7. Other file types

pandas reads many formats with similar functions:

| File | Function | Note |
|---|---|---|
| CSV | \`pd.read_csv("file.csv")\` | Add \`sep=";"\` if columns are split by semicolons |
| Excel | \`pd.read_excel("file.xlsx", sheet_name="Sales")\` | Needs \`openpyxl\` installed (already on Colab) |
| JSON | \`pd.read_json("file.json")\` | Common for data from APIs |
| A database | \`pd.read_sql(query, connection)\` | Runs SQL and returns a DataFrame |

#### A real example

Chidi loads the file and runs \`.shape\`, \`.info()\`, \`.describe()\` and \`.value_counts()\` on the branch column. In ten minutes they've found six issues, and they write them in a text cell at the top of the notebook before touching any data.

#### Your turn

1. Load \`sunrise-sales-2026.csv\` and show the first 10 rows and 5 random rows (use \`random_state=1\`).
2. Run \`.info()\` and write down which columns have missing values.
3. Run \`.value_counts()\` on the \`product\` and \`payment\` columns. Which product appears most often?
4. Load \`sunrise-products.csv\` and \`sunrise-targets-2026.csv\` and check their shape and columns.
5. Start your own data issues list in a text cell.

#### Official pages

- [pandas: read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
- [pandas: read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html)
- [pandas: IO tools (all file types)](https://pandas.pydata.org/docs/user_guide/io.html)
- [pandas: Getting started tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)
- [pandas: Essential basic functionality](https://pandas.pydata.org/docs/user_guide/basics.html)`,
          lecture_notes: `#### Key points
- Load a CSV with pd.read_csv(); look with head(), tail() and sample(random_state=…).
- info() shows row count, non-null counts (so missing values) and each column’s type.
- describe() summarises number columns; describe(include="str") summarises text columns.
- value_counts() counts each different value and quickly shows spelling problems.
- Keep a data issues list before you change anything.

#### Words to know
- **dtype:** a column’s data type, such as float64 (decimals), int64 (whole numbers) or str (text).
- **NaN:** “not a number”, pandas’ marker for a missing value.
- **Non-null count:** how many values in a column are not missing.
- **random_state:** a number that makes random choices repeatable.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_pda_01_03',
          section_id: 'sec_pda_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of notebooks, DataFrames and exploring data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_01',
              lesson_id: 'les_pda_01_03',
              question: 'What is the main difference between a Series and a DataFrame?',
              options: [
                'A Series is saved on disk; a DataFrame lives only in memory',
                'A Series is sorted by date; a DataFrame is never sorted',
                'A Series holds only text; a DataFrame holds only numbers',
                'A Series is one column; a DataFrame is a table of columns',
              ],
              position: 1,
            },
            {
              id: 'q_pda_02',
              lesson_id: 'les_pda_01_03',
              question: 'In a notebook, why should you rerun all cells from the top after changing an early cell?',
              options: [
                'Rerunning every cell makes the saved file much smaller',
                'pandas can only be imported again in the very first cell',
                'Notebooks automatically delete any cell that hasn’t been rerun recently',
                'Later cells may still use old results from before the change',
              ],
              position: 2,
            },
            {
              id: 'q_pda_03',
              lesson_id: 'les_pda_01_03',
              question: 'info() shows qty with 2,029 non-null values in a 2,036-row table. What does that tell you?',
              options: [
                'Seven quantity values are missing',
                'The column has seven different values',
                'Seven rows are duplicates',
                'qty is stored as text',
              ],
              position: 3,
            },
            {
              id: 'q_pda_04',
              lesson_id: 'les_pda_01_03',
              question: 'A price column shows the dtype str. What does that mean?',
              options: [
                'The prices have all been rounded to the nearest naira',
                'pandas has read the prices as text, not numbers',
                'The column is empty, so pandas guessed a text type',
                'The prices are too large to store as ordinary numbers',
              ],
              position: 4,
            },
            {
              id: 'q_pda_05',
              lesson_id: 'les_pda_01_03',
              question: 'Which command counts how many times each branch name appears?',
              options: [
                'sales["branch"].describe(include="all")',
                'sales["branch"].shape[0]',
                'sales["branch"].value_counts()',
                'sales["branch"].head(10)',
              ],
              position: 5,
            },
            {
              id: 'q_pda_06',
              lesson_id: 'les_pda_01_03',
              question: 'Why does sales[["date", "qty"]] use double square brackets?',
              options: [
                'The inner brackets make a list of columns, giving a DataFrame',
                'Double brackets sort the two columns into alphabetical order',
                'Single brackets are not allowed at all when selecting columns',
                'They make both columns read-only, so they can’t be changed',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_02',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 2: Selecting and calculating',
      position: 3,
      lessons: [
        {
          id: 'les_pda_02_01',
          section_id: 'sec_pda_02',
          title: '2.1 Selecting rows and filtering',
          type: 'article',
          summary: 'Boolean filters, & and |, isin and between, loc and iloc, query and copies.',
          implementation_tip: 'Put every condition in its own brackets.',
          content: `### Selecting rows and filtering

Mrs Bello asks Chidi quick questions all day: “How many smartwatches did we sell?” “Show me the big orders.” “What happened at Wuse in its first week?” Each one means **picking out some rows and columns** from the table. In this lesson you'll learn to select by position and by label, and to filter rows with conditions.

Start each lesson's notebook by loading the data:

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026.csv")
\`\`\`

#### 1. Filter rows with a condition

A comparison on a column gives a Series of \`True\` and \`False\` values, one per row:

\`\`\`python
is_watch = sales["product"] == "Smartwatch"
is_watch.head()
\`\`\`

Output:

\`\`\`text
0    False
1    False
2    False
3    False
4    False
Name: product, dtype: bool
\`\`\`

Put that inside square brackets to keep only the \`True\` rows. This is called **boolean filtering**:

\`\`\`python
watches = sales[sales["product"] == "Smartwatch"]
watches.head(3)
\`\`\`

Output:

\`\`\`text
            date order_id branch     product  qty unit_price   payment
1134  2026-09-04   S-1133  Ikeja  Smartwatch  2.0      45000      Card
1137  2026-09-04   S-1136   Wuse  Smartwatch  1.0      45000      Cash
1145  2026-09-07   S-1144  Ikeja  Smartwatch  1.0      45000  Transfer
\`\`\`

![Boolean filtering animated: six real orders from early September, where only the Smartwatch rows light up and are kept, while the other rows fade out.](/lesson-images/python-data-analysis/boolean-filter.svg)

How many smartwatch orders were there, and how many watches?

\`\`\`python
print(len(watches), "orders,", int(watches["qty"].sum()), "watches")
\`\`\`

Output:

\`\`\`text
52 orders, 80 watches
\`\`\`

Comparison operators you'll use: \`==\` (equal), \`!=\` (not equal), \`>\`, \`>=\`, \`<\`, \`<=\`.

#### 2. Combine conditions with & and |

To combine conditions, use \`&\` (and), \`|\` (or) and \`~\` (not), and **put each condition in brackets**:

\`\`\`python
big_lekki = sales[(sales["branch"] == "Lekki") & (sales["qty"] >= 5)]
len(big_lekki)
\`\`\`

Output:

\`\`\`text
84
\`\`\`

![And versus or: with the ampersand both conditions must be true, so you get fewer rows; with the vertical bar either condition can be true, so you get more rows. Each condition needs its own brackets.](/lesson-images/python-data-analysis/and-or.svg)

Python's own \`and\` and \`or\` words don't work here, because they compare whole objects, not row by row. If you forget the brackets, you'll get a confusing error, because \`&\` is worked out before \`==\`.

Here's an "or" filter, and a shorter way to write it with \`.isin()\`:

\`\`\`python
audio_or_watch = sales[(sales["product"] == "Earbuds") | (sales["product"] == "Smartwatch")]
same_thing = sales[sales["product"].isin(["Earbuds", "Smartwatch"])]
print(len(audio_or_watch), len(same_thing))
\`\`\`

Output:

\`\`\`text
319 319
\`\`\`

\`.between()\` checks a range (both ends included):

\`\`\`python
mid_sized = sales[sales["qty"].between(3, 4)]
len(mid_sized)
\`\`\`

Output:

\`\`\`text
684
\`\`\`

#### 3. A warning about messy data

Try counting Ikeja's orders:

\`\`\`python
exact = (sales["branch"] == "Ikeja").sum()
loose = sales["branch"].str.strip().str.lower().eq("ikeja").sum()
print(exact, loose)
\`\`\`

Output:

\`\`\`text
677 684
\`\`\`

The exact filter misses the rows typed as \`"IKEJA"\`, \`" ikeja"\` and \`"Ikeja "\`. **Summing True values counts them**, because True counts as 1. This is why cleaning comes before analysis: a filter on dirty data quietly gives wrong answers, with no error message. You'll clean the branch names properly in Module 3.

#### 4. Select by label with .loc

\`.loc[rows, columns]\` selects by **labels**: index labels for rows, names for columns. Combined with a condition, it filters rows and picks columns in one step:

\`\`\`python
sales.loc[sales["qty"] >= 6, ["order_id", "branch", "product", "qty"]].head()
\`\`\`

Output:

\`\`\`text
   order_id branch           product  qty
21   S-0022  Ikeja        Phone case  6.0
29   S-0030  Ikeja  Screen protector  6.0
35   S-0036  Ikeja        Phone case  6.0
73   S-0074   Yaba        Phone case  6.0
76   S-0077  Ikeja  Screen protector  6.0
\`\`\`

You can also give a range of labels. With \`.loc\`, **both ends are included**:

\`\`\`python
sales.loc[0:2, "branch":"qty"]
\`\`\`

Output:

\`\`\`text
  branch           product  qty
0  Ikeja        Phone case  3.0
1  Lekki  Screen protector  5.0
2  Lekki      Fast charger  3.0
\`\`\`

#### 5. Select by position with .iloc

\`.iloc[rows, columns]\` selects by **position** (counting from 0), like Python lists. The end is **not** included:

\`\`\`python
sales.iloc[0:2, 0:3]
\`\`\`

Output:

\`\`\`text
         date order_id branch
0  2026-01-01   S-0001  Ikeja
1  2026-01-01   S-0002  Lekki
\`\`\`

![loc versus iloc: loc uses labels and includes both ends, so loc[0:2] gives three rows; iloc uses positions and stops before the end, so iloc[0:2] gives two rows.](/lesson-images/python-data-analysis/loc-vs-iloc.svg)

Use \`.loc\` most of the time: labels and conditions make code easier to read. Use \`.iloc\` when you really mean a position, such as "the last row": \`sales.iloc[-1]\`.

#### 6. query(): filters that read like sentences

\`.query()\` lets you write a filter as a string:

\`\`\`python
sales.query("product == 'Power bank' and qty >= 3").shape
\`\`\`

Output:

\`\`\`text
(73, 7)
\`\`\`

Inside \`query()\` you can write \`and\`, \`or\` and \`not\`. Use whichever style your team finds clearer; this course mostly uses square brackets because they work everywhere.

#### 7. Save a filtered result as its own table

When you filter and then plan to change the result, make an explicit copy:

\`\`\`python
wuse = sales[sales["branch"] == "Wuse"].copy()
print(wuse["date"].min(), len(wuse))
\`\`\`

Output:

\`\`\`text
2026-07-02 291
\`\`\`

\`.copy()\` makes it clear that \`wuse\` is a separate table. On pandas 2 it also prevents the confusing **SettingWithCopyWarning** when you later change \`wuse\`. Wuse opened on 1 July and made its first sale the next day.

#### A real example

Mrs Bello asks for Lekki's large orders. Chidi writes \`sales.loc[(sales["branch"] == "Lekki") & (sales["qty"] >= 5), ["date", "product", "qty"]]\` and sends the table. They add a note that a few Lekki rows are spelled differently and will be included after cleaning.

#### Your turn

1. How many orders were paid by \`"Cash"\`?
2. Show all orders of 5 or more phone cases.
3. Use \`.isin()\` to keep only the Charging products (\`"Fast charger"\` and \`"Power bank"\`) and count the rows.
4. Use \`.iloc\` to show the last 3 rows.
5. Compare an exact filter for \`"Lekki"\` with a loose one using \`.str.strip().str.lower()\`. How many rows does the exact filter miss?

#### Official pages

- [pandas: Indexing and selecting data](https://pandas.pydata.org/docs/user_guide/indexing.html)
- [pandas: DataFrame.query](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html)
- [pandas: Getting started, selecting a subset](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)`,
          lecture_notes: `#### Key points
- A condition such as sales["qty"] >= 5 gives True/False per row; sales[condition] keeps the True rows.
- Combine conditions with & (and), | (or) and ~ (not), each condition in its own brackets.
- isin() checks against a list of values; between() checks a range, both ends included.
- .loc selects by label and includes both ends; .iloc selects by position and stops before the end.
- Filters on messy data give wrong answers without any error, so clean first.

#### Words to know
- **Boolean filtering:** keeping rows where a True/False condition is True.
- **Mask:** another name for the Series of True and False values used to filter.
- **.loc:** selection by labels and conditions.
- **.iloc:** selection by position number.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_02_02',
          section_id: 'sec_pda_02',
          title: '2.2 Sorting, new columns and calculations',
          type: 'article',
          summary: 'Converting text to numbers, calculated columns, safe changes with loc, renaming and sorting.',
          implementation_tip: 'Change values with one .loc[rows, column] = value.',
          content: `### Sorting, new columns and calculations

The most important number in a sales file isn't in it yet: **revenue**, the money each order brought in. In this lesson Chidi adds calculated columns, discovers what happens when a "number" column is really text, and sorts the results to find the biggest orders.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026.csv")
\`\`\`

#### 1. Try the obvious calculation

Revenue is quantity times unit price. Try it:

\`\`\`python
try:
    sales["qty"] * sales["unit_price"]
except TypeError as error:
    print("TypeError:", error)
\`\`\`

Output:

\`\`\`text
TypeError: can't multiply sequence by non-int of type 'float'
\`\`\`

The calculation fails because \`unit_price\` is text. The message is Python's way of saying it can't multiply text (a “sequence” of characters) by a decimal number. (The \`try\` and \`except\` here just let us show the error neatly; normally you'd see a longer error message.) Reading errors carefully is a core analyst skill: the last line usually names the problem.

#### 2. Convert text to numbers, carefully

\`pd.to_numeric()\` turns text into numbers. With \`errors="coerce"\`, any value it can't convert becomes \`NaN\` instead of stopping with an error, which lets you **find** the bad values:

\`\`\`python
price_try = pd.to_numeric(sales["unit_price"], errors="coerce")
print(price_try.isna().sum(), "values could not be converted")
sales.loc[price_try.isna(), ["order_id", "unit_price"]]
\`\`\`

Output:

\`\`\`text
9 values could not be converted
     order_id unit_price
88     S-0089     ₦3,500
210    S-0210     ₦2,500
224    S-0224     ₦2,500
778    S-0777    ₦12,000
841    S-0840     ₦8,000
1068   S-1067     ₦3,500
1590   S-1589     ₦2,500
1757   S-1753     ₦8,000
1951   S-1946    ₦12,000
\`\`\`

Nine prices were typed with \`₦\` and a comma. **Don't just leave them as NaN**: that would quietly drop real sales from your totals. Remove the extra characters first, then convert:

\`\`\`python
sales["unit_price"] = pd.to_numeric(
    sales["unit_price"].str.replace("₦", "").str.replace(",", "")
)
sales["unit_price"].dtype
\`\`\`

Output:

\`\`\`text
dtype('int64')
\`\`\`

\`int64\` means whole numbers. Every price converted, and none were lost. In Module 3 this step goes into your full cleaning routine.

#### 3. Add a calculated column

Assign to a new column name and pandas calculates it for every row at once:

\`\`\`python
sales["revenue"] = sales["qty"] * sales["unit_price"]
sales[["order_id", "qty", "unit_price", "revenue"]].head()
\`\`\`

Output:

\`\`\`text
  order_id  qty  unit_price  revenue
0   S-0001  3.0        3500  10500.0
1   S-0002  5.0        2500  12500.0
2   S-0003  3.0        8000  24000.0
3   S-0004  1.0        8000   8000.0
4   S-0005  5.0        2500  12500.0
\`\`\`

![Adding a calculated column: the code multiplies the qty column by the unit_price column and stores the result in a new revenue column, calculated for every row at once.](/lesson-images/python-data-analysis/new-column.svg)

Revenue is \`float64\` because \`qty\` has missing values (NaN times a price is NaN). Those 7 orders will be handled in Module 3.

Some more calculated columns:

\`\`\`python
sales["vat"] = (sales["revenue"] * 0.075).round(2)        # Nigeria's VAT rate is 7.5%
sales["big_order"] = sales["revenue"] >= 30000
sales[["revenue", "vat", "big_order"]].head(3)
\`\`\`

Output:

\`\`\`text
   revenue     vat  big_order
0  10500.0   787.5      False
1  12500.0   937.5      False
2  24000.0  1800.0      False
\`\`\`

- Arithmetic works with single numbers (\`* 0.075\`) or other columns.
- \`.round(2)\` rounds to 2 decimal places.
- A comparison makes a True/False column, which is handy for counting: \`sales["big_order"].sum()\`.

> **Rates change.** The 7.5% VAT rate is just an example calculation here. Always check current tax rules with official sources before using them for real.

#### 4. Change values with .loc (the safe way)

To change some values, filter with \`.loc\` and assign in **one step**:

\`\`\`python
sales["size"] = "regular"
sales.loc[sales["revenue"] >= 30000, "size"] = "large"
sales["size"].value_counts()
\`\`\`

Output:

\`\`\`text
size
regular    1666
large       370
Name: count, dtype: int64
\`\`\`

**Don't** do it in two steps, like \`sales[sales["revenue"] >= 30000]["size"] = "large"\`. That's called **chained assignment**. The first part makes a temporary table, and the change is made to that temporary table, not to \`sales\`. With pandas 3's Copy-on-Write it **never** changes \`sales\` (pandas warns you); on pandas 2 it sometimes worked and sometimes didn't. Always use a single \`.loc[rows, column] = value\`.

For two choices, the \`.where()\` method or NumPy's \`np.where\` also work, but \`.loc\` is the clearest.

#### 5. Rename and drop columns

\`\`\`python
sales = sales.drop(columns=["vat", "big_order", "size"])
sales = sales.rename(columns={"qty": "quantity"})
list(sales.columns)
\`\`\`

Output:

\`\`\`text
['date', 'order_id', 'branch', 'product', 'quantity', 'unit_price', 'payment', 'revenue']
\`\`\`

Most pandas methods **return a new DataFrame** and leave the original unchanged, so you assign the result back (\`sales = sales.drop(...)\`). Let's change the name back to keep things consistent with the rest of the course:

\`\`\`python
sales = sales.rename(columns={"quantity": "qty"})
\`\`\`

#### 6. Sort the data

\`\`\`python
sales.sort_values("revenue", ascending=False).head()
\`\`\`

Output:

\`\`\`text
            date order_id branch     product   qty  unit_price   payment   revenue
1009  2026-08-13   S-1008  Ikeja  Phone case  40.0        3500  Transfer  140000.0
1204  2026-09-16   S-1203   Yaba  Smartwatch   2.0       45000      Cash   90000.0
1196  2026-09-15   S-1195  Ikeja  Smartwatch   2.0       45000      Card   90000.0
1180  2026-09-12   S-1179  Ikeja  Smartwatch   2.0       45000  Transfer   90000.0
1914  2026-12-19   S-1909  Ikeja  Smartwatch   2.0       45000  Transfer   90000.0
\`\`\`

The biggest "order" is **S-1008**: 40 phone cases for ₦140,000. That's the suspicious value from Lesson 2, and it's distorting the results. You'll investigate it in Module 3.

Sort by several columns by passing lists. Here: branch A to Z, then biggest revenue first within each branch:

\`\`\`python
sales.sort_values(["branch", "revenue"], ascending=[True, False]).head(4)
\`\`\`

Output:

\`\`\`text
            date order_id  branch           product  qty  unit_price   payment  revenue
558   2026-05-18   S-0557   Lekki        Power bank  2.0       15000  Transfer  30000.0
851   2026-07-18   S-0850   Lekki      Fast charger  2.0        8000      Card  16000.0
686   2026-06-17   S-0685   ikeja      Fast charger  2.0        8000  Transfer  16000.0
1226  2026-09-19   S-1225   ikeja  Screen protector  5.0        2500      Card  12500.0
\`\`\`

The messy \`" Lekki"\` (with a leading space) sorts first, because a space comes before letters. Messy data shows up everywhere.

Shortcuts for top and bottom rows:

\`\`\`python
sales.nlargest(3, "revenue")[["order_id", "product", "qty", "revenue"]]
\`\`\`

Output:

\`\`\`text
     order_id     product   qty   revenue
1009   S-1008  Phone case  40.0  140000.0
1134   S-1133  Smartwatch   2.0   90000.0
1164   S-1163  Smartwatch   2.0   90000.0
\`\`\`

#### 7. Quick totals

\`\`\`python
print("Total revenue:", sales["revenue"].sum())
print("Average order:", round(sales["revenue"].mean()))
print("Orders:", sales["order_id"].nunique())
\`\`\`

Output:

\`\`\`text
Total revenue: 35451000.0
Average order: 17472
Orders: 2030
\`\`\`

These numbers **aren't trustworthy yet**: they include duplicate rows and the suspicious 40-item order, and they skip the orders with missing quantities. Never send numbers to anyone before the data is cleaned and checked.

#### A real example

Chidi adds a \`revenue\` column, finds the nine text prices with \`errors="coerce"\`, fixes them by removing \`₦\` and commas, and sorts by revenue. The top order, 40 phone cases, goes on the issues list with a question for the Ikeja branch manager.

#### Your turn

1. Find the nine text prices with \`pd.to_numeric(..., errors="coerce")\`, then fix them by removing \`₦\` and commas.
2. Add the \`revenue\` column and show the 5 smallest orders with \`.nsmallest()\`.
3. Add a column \`price_band\` that is \`"premium"\` when \`unit_price\` is at least 12,000, otherwise \`"standard"\`, using \`.loc\`.
4. Sort by \`date\` (newest first), then by \`revenue\` (biggest first).
5. Explain in your own words why chained assignment is a mistake.

#### Official pages

- [pandas: to_numeric](https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html)
- [pandas: Copy-on-Write](https://pandas.pydata.org/docs/user_guide/copy_on_write.html)
- [pandas: Essential basic functionality (sorting and more)](https://pandas.pydata.org/docs/user_guide/basics.html)
- [pandas: Indexing and selecting data](https://pandas.pydata.org/docs/user_guide/indexing.html)`,
          lecture_notes: `#### Key points
- Maths on a text column fails with a TypeError; convert it to numbers first.
- pd.to_numeric(…, errors="coerce") turns unconvertible values into NaN, which helps you find them, but fix them rather than losing real data.
- New columns are calculated for every row at once: sales["revenue"] = sales["qty"] * sales["unit_price"].
- Change values with one .loc[rows, column] = value. Chained assignment doesn’t change the original (never, with pandas 3).
- Most methods return a new DataFrame, so assign the result back. Sort with sort_values(); use nlargest() for the top rows.

#### Words to know
- **Calculated column:** a new column worked out from other columns.
- **Coerce:** force a conversion, turning failures into NaN.
- **Chained assignment:** changing data through two indexing steps in a row; it changes a temporary copy.
- **Copy-on-Write:** pandas 3 behaviour where every result acts like a separate copy.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_02_03',
          section_id: 'sec_pda_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of filtering, selecting and calculated columns.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_07',
              lesson_id: 'les_pda_02_03',
              question: 'Which line keeps only the rows where the product is Earbuds?',
              options: [
                'sales[sales["Earbuds"] == True].copy()',
                'sales.loc["product" == "Earbuds", :]',
                'sales[sales["product"] == "Earbuds"]',
                'sales["product"] == "Earbuds"',
              ],
              position: 1,
            },
            {
              id: 'q_pda_08',
              lesson_id: 'les_pda_02_03',
              question: 'Why must each condition be in brackets in (sales["branch"] == "Lekki") & (sales["qty"] >= 5)?',
              options: [
                'Because brackets make the filter run faster',
                'Because pandas can only read one condition',
                'Because & only works on text',
                'Because & is worked out before == and >=',
              ],
              position: 2,
            },
            {
              id: 'q_pda_09',
              lesson_id: 'les_pda_02_03',
              question: 'How many rows does sales.loc[0:2] return, and how many does sales.iloc[0:2]?',
              options: [
                'Three rows with loc and two rows with iloc',
                'Two rows with loc and three rows with iloc',
                'Three rows with both',
                'Two rows with both',
              ],
              position: 3,
            },
            {
              id: 'q_pda_10',
              lesson_id: 'les_pda_02_03',
              question: 'What does pd.to_numeric(prices, errors="coerce") do with a value like “₦15,000”?',
              options: [
                'It changes the whole column into dates instead of numbers',
                'It turns it into NaN instead of stopping with an error',
                'It converts it to 15000 by removing the ₦ sign and comma',
                'It deletes the whole row so the column stays numeric',
              ],
              position: 4,
            },
            {
              id: 'q_pda_11',
              lesson_id: 'les_pda_02_03',
              question: 'Which is the safe way to set size to "large" for big orders?',
              options: [
                'sales["size"][sales["revenue"] >= 30000] == "large"',
                'sales.where(sales["revenue"] >= 30000)["size"] = "large"',
                'sales[sales["revenue"] >= 30000]["size"] = "large"',
                'sales.loc[sales["revenue"] >= 30000, "size"] = "large"',
              ],
              position: 5,
            },
            {
              id: 'q_pda_12',
              lesson_id: 'les_pda_02_03',
              question: 'An exact filter for "Ikeja" finds fewer rows than you expect. What is the most likely cause?',
              options: [
                'pandas limits every filter to the first 100 matching rows in a file',
                'Ikeja has no sales recorded anywhere in the file',
                'Some rows spell the branch differently, such as “IKEJA” or “ ikeja”',
                'The filter only checks the first column of the table, not the branch',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_03',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 3: Cleaning data',
      position: 4,
      lessons: [
        {
          id: 'les_pda_03_01',
          section_id: 'sec_pda_03',
          title: '3.1 Missing values, duplicates and data types',
          type: 'article',
          summary: 'Counting missing values, removing duplicates, fixing types and deciding what to drop or fill.',
          implementation_tip: 'Keep a cleaning log with row counts before and after each step.',
          content: `### Missing values, duplicates and data types

Real data is messy, and analysts often spend more time cleaning than analysing. Cleaning isn't about making data look tidy; it's about making sure every number in your report is **right**. In this lesson Chidi works through the first half of the issues list: duplicate rows, text prices and missing values, keeping a record of every change.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026.csv")
len(sales)
\`\`\`

Output:

\`\`\`text
2036
\`\`\`

#### 1. Count the missing values

\`\`\`python
sales.isna().sum()
\`\`\`

Output:

\`\`\`text
date           0
order_id       0
branch         0
product        0
qty            7
unit_price     0
payment       11
dtype: int64
\`\`\`

\`.isna()\` gives True for every missing value, and \`.sum()\` counts the True values in each column. To see the rows themselves:

\`\`\`python
sales[sales["qty"].isna()].head(3)
\`\`\`

Output:

\`\`\`text
           date order_id branch     product  qty unit_price   payment
6    2026-01-02   S-0007  Ikeja  Phone case  NaN       3500      Card
360  2026-04-04   S-0360  Ikeja  Phone case  NaN       3500  Transfer
748  2026-06-29   S-0747  Ikeja  Power bank  NaN      15000      Card
\`\`\`

#### 2. Find and remove duplicate rows

A **duplicate** is a row that appears more than once. These usually come from a file being exported or pasted twice.

\`\`\`python
print(sales.duplicated().sum(), "exact duplicate rows")
sales[sales.duplicated(keep=False)].sort_values("order_id").head(4)
\`\`\`

Output:

\`\`\`text
6 exact duplicate rows
           date order_id branch           product  qty unit_price   payment
182  2026-02-20   S-0183   Yaba        Phone case  4.0       3500  Transfer
183  2026-02-20   S-0183   Yaba        Phone case  4.0       3500  Transfer
451  2026-04-27   S-0451   Yaba  Screen protector  2.0       2500  Transfer
452  2026-04-27   S-0451   Yaba  Screen protector  2.0       2500  Transfer
\`\`\`

- \`.duplicated()\` marks each row that's an exact copy of an **earlier** row.
- \`keep=False\` marks **every** copy, so you can see the pairs side by side.

Each pair is identical in every column, including the order number, so they're the same order recorded twice. Remove the extra copies:

\`\`\`python
sales = sales.drop_duplicates()
print(len(sales), "rows left")
print(sales["order_id"].duplicated().sum(), "repeated order numbers")
\`\`\`

Output:

\`\`\`text
2030 rows left
0 repeated order numbers
\`\`\`

Now every order number appears once. Always **check the result**: count rows before and after, and confirm the order numbers are unique.

> **Be careful with partial duplicates.** Two orders can have the same date, branch, product and quantity and both be real; two customers buying the same thing on the same day is normal. Only remove rows you're sure are copies, such as rows with the same order number.

#### 3. Fix the price column for good

You found the text prices in Module 2. Now it becomes a permanent cleaning step:

\`\`\`python
sales["unit_price"] = pd.to_numeric(
    sales["unit_price"].str.replace("₦", "", regex=False).str.replace(",", "", regex=False)
)
sales["unit_price"].describe()
\`\`\`

Output:

\`\`\`text
count     2030.000000
mean      7468.177340
std       7513.987753
min       2500.000000
25%       2500.000000
50%       3500.000000
75%      12000.000000
max      45000.000000
Name: unit_price, dtype: float64
\`\`\`

\`regex=False\` tells pandas to treat \`"₦"\` and \`","\` as plain characters, not as patterns. It's a good habit: some characters, such as \`.\` and \`$\`, have special meanings in patterns.

Check that each price matches the official product list. Here's a quick way, using a dictionary of prices:

\`\`\`python
official = {"Phone case": 3500, "Screen protector": 2500, "Fast charger": 8000,
            "Power bank": 15000, "Earbuds": 12000, "Smartwatch": 45000}
odd = sales[sales["unit_price"] != sales["product"].map(official)]
odd[["date", "order_id", "branch", "product", "unit_price"]]
\`\`\`

Output:

\`\`\`text
            date order_id branch  product  unit_price
1720  2026-11-28   S-1717  Ikeja  Earbuds       10800
1724  2026-11-28   S-1721  Lekki  Earbuds       10800
1731  2026-11-30   S-1727  Ikeja  Earbuds       10800
\`\`\`

\`.map()\` looks each product up in the dictionary. Only three rows differ: earbuds sold at ₦10,800 over the **Black Friday weekend** (27 to 30 November). Chidi checks with Mrs Bello: it was a planned 10% discount, so the prices are correct and stay as they are. **Not every unusual value is an error.** Check before you change.

#### 4. Decide what to do with missing values

There are three choices, and the right one depends on the column and the question:

![Three ways to handle missing values: drop the rows when the value can’t be recovered and the rows are few; fill with a label such as Unknown for text categories; fill with a calculated value only when you can justify it, and say so in your report.](/lesson-images/python-data-analysis/missing-choices.svg)

**Missing quantities.** Without the quantity, Chidi can't know the revenue, and guessing would put made-up sales into the report. There are only 7 rows, so they're removed, and the report will say so:

\`\`\`python
missing_qty = sales[sales["qty"].isna()]
print(len(missing_qty), "orders without a quantity, at", missing_qty["branch"].str.strip().str.title().unique().tolist())
sales = sales.dropna(subset=["qty"])
len(sales)
\`\`\`

Output:

\`\`\`text
7 orders without a quantity, at ['Ikeja', 'Lekki']
2023
\`\`\`

\`dropna(subset=["qty"])\` drops rows only where \`qty\` is missing. Plain \`dropna()\` would drop rows missing **anything**, including the payment method, which would throw away good sales.

**Missing payment methods.** The sale still happened, so the row stays. Mark it clearly instead:

\`\`\`python
sales["payment"] = sales["payment"].fillna("Unknown")
sales["payment"].value_counts()
\`\`\`

Output:

\`\`\`text
payment
Transfer    935
Card        612
Cash        465
Unknown      11
Name: count, dtype: int64
\`\`\`

> **Filling numbers with the average.** You'll see tutorials fill missing numbers with the column's mean. Sometimes that's reasonable, for example with a missing temperature reading between two known ones. For sales it would invent orders that may never have happened. If you ever estimate a value, keep a column that marks which values were estimated, and say so in your report.

#### 5. Set the right data types

Now that no quantities are missing, they can be whole numbers:

\`\`\`python
sales["qty"] = sales["qty"].astype("int64")
sales.dtypes
\`\`\`

Output:

\`\`\`text
date            str
order_id        str
branch          str
product         str
qty           int64
unit_price    int64
payment         str
dtype: object
\`\`\`

\`.astype()\` converts a column to another type. If any \`NaN\` were still there, converting to \`int64\` would fail, which is a useful safety check.

#### 6. Keep a cleaning log

![The cleaning steps so far shrink the table from 2,036 rows: removing 6 exact duplicates leaves 2,030, and dropping 7 orders with no quantity leaves 2,023 rows.](/lesson-images/python-data-analysis/cleaning-funnel.svg)

Write down every change, with numbers. Chidi's log so far:

| Step | Rows before | Rows after | Note |
|---|---|---|---|
| Remove exact duplicates | 2,036 | 2,030 | 6 orders recorded twice |
| Convert prices to numbers | 2,030 | 2,030 | 9 prices typed as text; none lost |
| Drop missing quantities | 2,030 | 2,023 | 7 orders; revenue unknown |
| Fill missing payments | 2,023 | 2,023 | 11 marked “Unknown” |

A log like this lets anyone check your work, and it goes into the final report's notes on data quality.

#### A real example

Chidi finds 6 exact duplicates and checks two of them by hand. Both are the same order exported twice, so they're removed. The 7 missing quantities are dropped and listed in the log, and Chidi emails the branch managers to ask whether they can find those 7 receipts.

#### Your turn

1. Count the missing values in each column.
2. Show all copies of the duplicated rows with \`keep=False\`, then remove the duplicates and check the order numbers are now unique.
3. Clean \`unit_price\` and compare it with the official prices using \`.map()\`. Which dates had different prices, and why?
4. Drop the rows with missing quantities, fill missing payments with \`"Unknown"\` and convert \`qty\` to \`int64\`.
5. Write your own cleaning log with row counts.

#### Official pages

- [pandas: Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- [pandas: drop_duplicates](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html)
- [pandas: to_numeric](https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html)
- [pandas: Essential basic functionality (astype and more)](https://pandas.pydata.org/docs/user_guide/basics.html)`,
          lecture_notes: `#### Key points
- sales.isna().sum() counts missing values per column.
- duplicated() marks repeated rows; keep=False shows every copy. Remove exact copies with drop_duplicates(), then check order numbers are unique.
- Not every unusual value is an error (the Black Friday price was real); check before changing.
- Choose per column: drop rows you can’t recover (dropna(subset=…)), fill categories with a label (fillna("Unknown")), and only estimate numbers when justified and labelled.
- Convert types with astype() once missing values are dealt with, and keep a cleaning log with row counts.

#### Words to know
- **Duplicate:** a row that is an exact copy of an earlier row.
- **dropna:** removes rows (or columns) with missing values.
- **fillna:** replaces missing values with a value you choose.
- **Cleaning log:** a record of each cleaning step and how many rows it affected.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_03_02',
          section_id: 'sec_pda_03',
          title: '3.2 Cleaning text, dates and impossible values',
          type: 'article',
          summary: 'Text methods, converting dates, investigating outliers, assert checks and a reusable cleaning function.',
          implementation_tip: 'Never delete a value just because it is big; check the source.',
          content: `### Cleaning text, dates and impossible values

Chidi has three issues left: branch names typed in different ways, dates stored as text, and one suspicious order of 40 phone cases. In this lesson you'll fix them, add checks that prove the data is clean, and wrap every step into one reusable function.

Start from where the last lesson ended:

\`\`\`python
import pandas as pd

sales = pd.read_csv("sunrise-sales-2026.csv").drop_duplicates()
sales["unit_price"] = pd.to_numeric(
    sales["unit_price"].str.replace("₦", "", regex=False).str.replace(",", "", regex=False)
)
sales = sales.dropna(subset=["qty"])
sales["payment"] = sales["payment"].fillna("Unknown")
sales["qty"] = sales["qty"].astype("int64")
\`\`\`

#### 1. Clean text with the .str methods

Every text column has a \`.str\` accessor with string methods that work on every row at once:

| Method | What it does | Example result |
|---|---|---|
| \`.str.strip()\` | Removes spaces at the start and end | \`" ikeja "\` → \`"ikeja"\` |
| \`.str.lower()\` / \`.str.upper()\` | Changes case | \`"IKEJA"\` → \`"ikeja"\` |
| \`.str.title()\` | Capital first letter of each word | \`"ikeja"\` → \`"Ikeja"\` |
| \`.str.replace(a, b)\` | Replaces text | \`"₦3,500"\` → \`"3500"\` |
| \`.str.contains(x)\` | True if the text contains x | Find all "charger" products |
| \`.str[:7]\` | Slices each value | \`"2026-11-27"\` → \`"2026-11"\` |

Fix the branch names by chaining two of them:

\`\`\`python
print(sales["branch"].nunique(), "different spellings before")
sales["branch"] = sales["branch"].str.strip().str.title()
sales["branch"].value_counts()
\`\`\`

Output:

\`\`\`text
11 different spellings before
branch
Ikeja    677
Lekki    563
Yaba     490
Wuse     293
Name: count, dtype: int64
\`\`\`

![Text cleaning in two steps: messy values such as space-ikeja, IKEJA and Ikeja-space are stripped of spaces, then changed to title case, so all of them become Ikeja.](/lesson-images/python-data-analysis/text-cleaning.svg)

Exactly four branches now. Check other text columns the same way, even if they look fine:

\`\`\`python
sales["product"].value_counts()
\`\`\`

Output:

\`\`\`text
product
Phone case          582
Screen protector    551
Fast charger        345
Earbuds             266
Power bank          227
Smartwatch           52
Name: count, dtype: int64
\`\`\`

#### 2. Convert dates

Dates stored as text can't be sorted reliably, grouped by month or used for "days between" calculations. Convert them with \`pd.to_datetime()\`:

\`\`\`python
sales["date"] = pd.to_datetime(sales["date"], format="%Y-%m-%d")
print(sales["date"].dtype)
print(sales["date"].min(), "to", sales["date"].max())
\`\`\`

Output:

\`\`\`text
datetime64[us]
2026-01-01 00:00:00 to 2026-12-31 00:00:00
\`\`\`

\`format="%Y-%m-%d"\` says exactly how the dates are written: a 4-digit year, then month, then day. Giving the format is faster and safer than letting pandas guess. Guessing can be dangerous: is \`03/04/2026\` the 3rd of April (as in Nigeria and the UK) or the 4th of March (as in the US)? If your dates use day first, write \`format="%d/%m/%Y"\`.

The range checks out: every date is in 2026. Now date parts are easy to get, through the \`.dt\` accessor:

\`\`\`python
sales["date"].dt.day_name().value_counts()
\`\`\`

Output:

\`\`\`text
date
Saturday     394
Friday       335
Thursday     334
Wednesday    322
Monday       321
Tuesday      317
Name: count, dtype: int64
\`\`\`

There are no Sundays, which matches the shops being closed on Sundays. A check like this builds confidence in the data. You'll do much more with dates in Module 5.

#### 3. Investigate impossible or unlikely values

Back to the 40 phone cases:

\`\`\`python
sales["qty"].describe()
\`\`\`

Output:

\`\`\`text
count    2023.000000
mean        2.910529
std         1.799110
min         1.000000
25%         2.000000
50%         3.000000
75%         4.000000
max        40.000000
Name: qty, dtype: float64
\`\`\`

\`\`\`python
sales.sort_values("qty", ascending=False).head(4)
\`\`\`

Output:

\`\`\`text
           date order_id branch           product  qty  unit_price   payment
1009 2026-08-13   S-1008  Ikeja        Phone case   40        3500  Transfer
2034 2026-12-31   S-2029   Wuse  Screen protector    6        2500  Transfer
1053 2026-08-21   S-1052  Ikeja        Phone case    6        3500      Cash
1055 2026-08-21   S-1054  Ikeja        Phone case    6        3500  Transfer
\`\`\`

The next biggest order is 6 items, and phone-case orders are always between 1 and 6. An order of 40 is almost seven times bigger than any other order. Chidi asks the Ikeja manager, who checks the receipt: it was **4** phone cases, and an extra 0 was typed. Fix that one value, using the order number so nothing else can change by accident:

\`\`\`python
sales.loc[sales["order_id"] == "S-1008", "qty"] = 4
sales.loc[sales["order_id"] == "S-1008", ["order_id", "product", "qty"]]
\`\`\`

Output:

\`\`\`text
     order_id     product  qty
1009   S-1008  Phone case    4
\`\`\`

![How to handle a suspicious value: spot it in describe or a sort, compare it with similar records, ask someone who can check the source, then fix it by its ID or keep it, and record the decision in the cleaning log.](/lesson-images/python-data-analysis/outlier-steps.svg)

**Don't delete a value just because it's big.** Sometimes the big order is real, such as a school buying 40 chargers, and it's the most interesting sale of the year. Check the source when you can. When you can't, keep the value, run your analysis with and without it, and say so in the report.

#### 4. Add checks that prove the data is clean

An \`assert\` statement stops with an error if something isn't true. Use them to check your cleaning worked, every time you run the notebook:

\`\`\`python
assert sales["order_id"].is_unique, "Repeated order numbers"
assert sales["qty"].between(1, 10).all(), "Quantity outside 1 to 10"
assert sales["unit_price"].gt(0).all(), "Price not positive"
assert set(sales["branch"]) == {"Ikeja", "Lekki", "Yaba", "Wuse"}, "Unexpected branch"
assert sales["date"].dt.year.eq(2026).all(), "Date outside 2026"
assert sales.notna().all().all(), "Missing values remain"
print("All checks passed")
\`\`\`

Output:

\`\`\`text
All checks passed
\`\`\`

If next month's file has a new problem, such as a fifth spelling of Yaba, the notebook will stop and tell you, instead of quietly giving wrong totals.

#### 5. Add revenue and save the clean file

\`\`\`python
sales["revenue"] = sales["qty"] * sales["unit_price"]
sales = sales.sort_values(["date", "order_id"]).reset_index(drop=True)
sales.to_csv("sunrise-sales-2026-clean.csv", index=False)
sales.shape
\`\`\`

Output:

\`\`\`text
(2023, 8)
\`\`\`

- \`.reset_index(drop=True)\` renumbers the rows 0, 1, 2 … after the removals.
- \`index=False\` stops pandas writing the row numbers into the file as an extra column.
- Save under a **new name**. Never overwrite the original data file.

The clean file has **2,023 orders** and total revenue of **₦35,256,500**. This is the file the rest of the course uses. (It's also in the downloads list, in case your version differs.)

#### 6. Put it all in one function

When the same steps will run every month, put them in a **function**. Here's Chidi's complete cleaning routine:

\`\`\`python
def clean_sales(path):
    """Load a Sunrise sales file and return a clean DataFrame with revenue."""
    df = pd.read_csv(path).drop_duplicates()
    df["unit_price"] = pd.to_numeric(
        df["unit_price"].str.replace("₦", "", regex=False).str.replace(",", "", regex=False)
    )
    df = df.dropna(subset=["qty"])
    df["payment"] = df["payment"].fillna("Unknown")
    df["qty"] = df["qty"].astype("int64")
    df["branch"] = df["branch"].str.strip().str.title()
    df["date"] = pd.to_datetime(df["date"], format="%Y-%m-%d")
    df.loc[df["order_id"] == "S-1008", "qty"] = 4      # confirmed typo, see cleaning log
    df["revenue"] = df["qty"] * df["unit_price"]
    assert df["order_id"].is_unique and df.notna().all().all()
    return df.sort_values(["date", "order_id"]).reset_index(drop=True)

check = clean_sales("sunrise-sales-2026.csv")
check.equals(sales)
\`\`\`

Output:

\`\`\`text
True
\`\`\`

\`True\` means the function gives exactly the same table as the step-by-step version. Next month, Chidi runs \`clean_sales("sunrise-sales-2027-01.csv")\`, and the checks will flag anything new.

#### A real example

Chidi strips and title-cases the branch names (four branches, as expected), converts the dates and confirms there are no Sunday sales. The Ikeja manager confirms the 40 phone cases were a typo for 4. After the checks pass, Chidi saves \`sunrise-sales-2026-clean.csv\` and writes the cleaning log into the notebook.

#### Your turn

1. Clean the branch names and confirm there are exactly four.
2. Convert \`date\` with \`format="%Y-%m-%d"\`, then count orders by \`.dt.month\`.
3. Find the order with the largest quantity and fix it by its order number.
4. Add the six \`assert\` checks. Then break one on purpose (for example, set one price to 0) and see what happens.
5. Write your own \`clean_sales()\` function and check it with \`.equals()\`.

#### Official pages

- [pandas: Working with text data](https://pandas.pydata.org/docs/user_guide/text.html)
- [pandas: Series.str.strip](https://pandas.pydata.org/docs/reference/api/pandas.Series.str.strip.html)
- [pandas: to_datetime](https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html)
- [pandas: IO tools (to_csv and more)](https://pandas.pydata.org/docs/user_guide/io.html)`,
          lecture_notes: `#### Key points
- .str methods (strip, lower, title, replace, contains) clean text on every row at once; check with value_counts().
- pd.to_datetime() with an explicit format turns text into real dates; day-first and month-first dates are easy to mix up.
- The .dt accessor gives date parts such as day_name() and month.
- Investigate suspicious values: compare, check the source, fix by ID or keep and report. Never delete just because a value is big.
- assert checks prove the data is clean every time the notebook runs. Save clean data under a new name with index=False, and put the steps in a function.

#### Words to know
- **.str accessor:** string methods that work on a whole text column.
- **.dt accessor:** date methods that work on a whole date column.
- **Outlier:** a value far from the others; it may be an error or a real, important event.
- **assert:** a statement that stops with an error if a condition is false.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_03_03',
          section_id: 'sec_pda_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of cleaning data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_13',
              lesson_id: 'les_pda_03_03',
              question: 'Which line removes exact duplicate rows?',
              options: [
                'sales = sales.drop_duplicates()',
                'sales = sales.dropna()',
                'sales.duplicated() = False',
                'sales = sales.unique(axis=0).reset_index()',
              ],
              position: 1,
            },
            {
              id: 'q_pda_14',
              lesson_id: 'les_pda_03_03',
              question: 'Seven orders have no quantity, so their revenue is unknown. What is the best choice for a sales report?',
              options: [
                'Fill them with the average quantity silently',
                'Drop those rows and say so in the report',
                'Fill them with 100 so they stand out',
                'Delete the qty column',
              ],
              position: 2,
            },
            {
              id: 'q_pda_15',
              lesson_id: 'les_pda_03_03',
              question: 'Why use dropna(subset=["qty"]) instead of plain dropna()?',
              options: [
                'Plain dropna() only works on text columns, so it would skip the qty column entirely',
                'Plain dropna() deletes whole columns with gaps instead of rows',
                'subset makes it run faster, but both versions give the same rows',
                'Plain dropna() would also drop rows missing other values, such as payment',
              ],
              position: 3,
            },
            {
              id: 'q_pda_16',
              lesson_id: 'les_pda_03_03',
              question: 'What does sales["branch"].str.strip().str.title() do to “ LEKKI ”?',
              options: [
                'It turns it into “lekki ”',
                'It turns it into “LEKKI”',
                'It turns it into “Lekki”',
                'It deletes the value',
              ],
              position: 4,
            },
            {
              id: 'q_pda_17',
              lesson_id: 'les_pda_03_03',
              question: 'Why give format="%Y-%m-%d" to pd.to_datetime()?',
              options: [
                'So pandas reads the dates exactly as written instead of guessing',
                'So the dates are shown in a different colour and font in the notebook',
                'Because pandas can’t read any date at all without a format',
                'So the dates are saved as text that Excel can open easily',
              ],
              position: 5,
            },
            {
              id: 'q_pda_18',
              lesson_id: 'les_pda_03_03',
              question: 'An order shows 40 phone cases when every other order is 1 to 6 items. What should you do first?',
              options: [
                'Change it to the average quantity of all orders',
                'Check it against the source, such as the receipt',
                'Delete it at once, because it is far too big to be real',
                'Ignore it, since big numbers are always real',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_04',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 4: Summarising data',
      position: 5,
      lessons: [
        {
          id: 'les_pda_04_01',
          section_id: 'sec_pda_04',
          title: '4.1 Grouping and summarising with groupby',
          type: 'article',
          summary: 'Split-apply-combine, named aggregation, two-level groups, shares and transform.',
          implementation_tip: 'Compare like with like before ranking anything.',
          content: `### Grouping and summarising with groupby

Mrs Bello's first real question is: “Which branch made the most money?” Questions like “per branch”, “per product” or “per month” all have the same shape, and pandas answers them with one tool: **\`groupby\`**. In this lesson you'll use it to build the summaries behind almost every business report.

From now on, every lesson starts by loading the **clean** file you saved in Module 3. \`parse_dates=["date"]\` turns the date column into real dates as it loads:

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Split, apply, combine

![Split, apply, combine: groupby splits the sales rows into one group per branch, applies a calculation such as sum to each group, and combines the answers into one small table with one row per branch.](/lesson-images/python-data-analysis/split-apply-combine.svg)

\`groupby\` does three things: it **splits** the rows into groups, **applies** a calculation to each group, and **combines** the answers into a new, smaller table. You write it in one line:

\`\`\`python
sales.groupby("branch")["revenue"].sum()
\`\`\`

Output:

\`\`\`text
branch
Ikeja    12288700
Lekki     9431300
Wuse      5137000
Yaba      8399500
Name: revenue, dtype: int64
\`\`\`

Read it from left to right: *group the sales by branch, take the revenue column, and add it up*. The groups come out in alphabetical order. Sort them to answer the question:

\`\`\`python
by_branch = sales.groupby("branch")["revenue"].sum().sort_values(ascending=False)
by_branch
\`\`\`

Output:

\`\`\`text
branch
Ikeja    12288700
Lekki     9431300
Yaba      8399500
Wuse      5137000
Name: revenue, dtype: int64
\`\`\`

![Revenue by branch in 2026: Ikeja about 12.3 million naira, Lekki about 9.4 million, Yaba about 8.4 million and Wuse about 5.1 million, though Wuse only opened in July.](/lesson-images/python-data-analysis/branch-revenue.svg)

**Ikeja** made the most, ₦12,288,700. But be careful before calling Wuse the weakest: it only opened in July. Comparing six months with twelve isn't fair, which is exactly the kind of thing a good analyst points out. You'll compare fairly by month in Module 5.

#### 2. Other calculations

Swap \`.sum()\` for any of these:

| Method | Gives |
|---|---|
| \`.sum()\` | Total |
| \`.mean()\` / \`.median()\` | Average / middle value |
| \`.count()\` | Number of non-missing values |
| \`.size()\` | Number of rows in each group |
| \`.min()\` / \`.max()\` | Smallest / largest |
| \`.nunique()\` | Number of different values |

\`\`\`python
sales.groupby("product")["qty"].sum().sort_values(ascending=False)
\`\`\`

Output:

\`\`\`text
product
Phone case          2046
Screen protector    1915
Fast charger         842
Earbuds              519
Power bank           450
Smartwatch            80
Name: qty, dtype: int64
\`\`\`

Phone cases sold the most **units**. Units and revenue tell different stories: a few expensive items can earn more than many cheap ones.

#### 3. Several calculations at once with .agg()

\`.agg()\` runs several calculations together. **Named aggregation** lets you choose a clear name for each result column:

\`\`\`python
summary = sales.groupby("branch").agg(
    revenue=("revenue", "sum"),
    orders=("order_id", "count"),
    avg_order=("revenue", "mean"),
    units=("qty", "sum"),
).sort_values("revenue", ascending=False)
summary["avg_order"] = summary["avg_order"].round()
summary
\`\`\`

Output:

\`\`\`text
         revenue  orders  avg_order  units
branch                                    
Ikeja   12288700     677    18152.0   1963
Lekki    9431300     563    16752.0   1555
Yaba     8399500     490    17142.0   1466
Wuse     5137000     293    17532.0    868
\`\`\`

Each name is written as \`new_name=("column", "calculation")\`. This table already answers several questions: Ikeja has the most orders **and** the biggest average order.

#### 4. Group by two columns

Pass a list to group by two things at once:

\`\`\`python
sales.groupby(["branch", "payment"])["order_id"].count().head(8)
\`\`\`

Output:

\`\`\`text
branch  payment 
Ikeja   Card        206
        Cash        157
        Transfer    311
        Unknown       3
Lekki   Card        161
        Cash        131
        Transfer    267
        Unknown       4
Name: order_id, dtype: int64
\`\`\`

The result has a two-level index (branch, then payment). Add \`.unstack()\` to turn the inner level into columns, which is much easier to read:

\`\`\`python
sales.groupby(["branch", "payment"])["order_id"].count().unstack()
\`\`\`

Output:

\`\`\`text
payment  Card  Cash  Transfer  Unknown
branch                                
Ikeja     206   157       311        3
Lekki     161   131       267        4
Wuse       93    72       127        1
Yaba      152   105       230        3
\`\`\`

#### 5. Shares and percentages

Managers often want shares rather than totals: “What percentage of revenue came from each product?”

\`\`\`python
product_rev = sales.groupby("product")["revenue"].sum().sort_values(ascending=False)
share = (product_rev / product_rev.sum() * 100).round(1)
share
\`\`\`

Output:

\`\`\`text
product
Phone case          20.3
Power bank          19.1
Fast charger        19.1
Earbuds             17.6
Screen protector    13.6
Smartwatch          10.2
Name: revenue, dtype: float64
\`\`\`

Phone cases bring in the biggest share, but the top four products are close together. For counts, \`.value_counts(normalize=True)\` gives shares directly:

\`\`\`python
sales["payment"].value_counts(normalize=True).round(3)
\`\`\`

Output:

\`\`\`text
payment
Transfer    0.462
Card        0.303
Cash        0.230
Unknown     0.005
Name: proportion, dtype: float64
\`\`\`

Almost half of all orders were paid by bank transfer.

#### 6. Keep the group column as a normal column

By default the grouped column becomes the index. Add \`as_index=False\` (or call \`.reset_index()\` afterwards) to keep it as an ordinary column, which is handy when you save or join the result:

\`\`\`python
sales.groupby("product", as_index=False)["revenue"].sum().head(3)
\`\`\`

Output:

\`\`\`text
        product  revenue
0       Earbuds  6222000
1  Fast charger  6736000
2    Phone case  7161000
\`\`\`

#### 7. Add a group figure to every row with transform

Sometimes you want each row to know its group's total, for example to work out what share of its **branch's** revenue each order was. \`.transform()\` returns one value per row instead of one per group:

\`\`\`python
sales["branch_total"] = sales.groupby("branch")["revenue"].transform("sum")
sales["share_of_branch"] = (sales["revenue"] / sales["branch_total"] * 100).round(3)
sales[["order_id", "branch", "revenue", "branch_total", "share_of_branch"]].head(3)
\`\`\`

Output:

\`\`\`text
  order_id branch  revenue  branch_total  share_of_branch
0   S-0001  Ikeja    10500      12288700            0.085
1   S-0002  Lekki    12500       9431300            0.133
2   S-0003  Lekki    24000       9431300            0.254
\`\`\`

#### A real example

Chidi builds the branch summary with \`.agg()\` and sends it with one sentence of caution: “Wuse looks smallest, but it has traded for only six months. Its average order is in line with the other branches.” Mrs Bello replies asking for a monthly comparison, which Chidi plans for Module 5.

#### Your turn

1. Find total revenue for each product, sorted from largest to smallest.
2. Use \`.agg()\` to show, for each payment method, the number of orders and the average order value.
3. Count orders by branch and product, then \`.unstack()\` the result.
4. What percentage of all units sold were phone cases?
5. Add a column with each order's share of its product's total revenue, using \`transform\`.

#### Official pages

- [pandas: Group by: split-apply-combine](https://pandas.pydata.org/docs/user_guide/groupby.html)
- [pandas: Series.value_counts](https://pandas.pydata.org/docs/reference/api/pandas.Series.value_counts.html)`,
          lecture_notes: `#### Key points
- groupby splits rows into groups, applies a calculation and combines the answers: sales.groupby("branch")["revenue"].sum().
- Swap in mean, median, count, size, min, max or nunique for other summaries.
- .agg() with named aggregation (new_name=("column", "calculation")) builds a clear summary table.
- Group by a list for two levels; .unstack() turns the inner level into columns.
- Shares: divide by the total, or use value_counts(normalize=True). transform() gives each row its group’s figure.
- Compare fairly: a branch open for six months can’t be compared with twelve-month totals.

#### Words to know
- **Aggregation:** a calculation that turns many values into one, such as a sum or mean.
- **Named aggregation:** .agg(name=("column", "function")) with your own result names.
- **unstack:** moves an index level into columns.
- **transform:** returns a group calculation for every row, keeping the original shape.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_04_02',
          section_id: 'sec_pda_04',
          title: '4.2 Pivot tables and cross-tabs',
          type: 'article',
          summary: 'pivot_table with totals, counts and averages, crosstab percentages and top items per group.',
          implementation_tip: 'Scale big numbers and say so in the table title.',
          content: `### Pivot tables and cross-tabs

If you've used pivot tables in Excel or Google Sheets, you'll feel at home here. A **pivot table** puts one category down the side, another across the top and a summary in each cell, which is the most common table in business reports. In this lesson Chidi builds Sunrise's branch-by-product table, a payment-mix table and a top-products list.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Your first pivot table

\`\`\`python
pivot = sales.pivot_table(
    index="branch",        # down the side
    columns="product",     # across the top
    values="revenue",      # what goes in the cells
    aggfunc="sum",         # how to combine them
)
pivot
\`\`\`

Output:

\`\`\`text
product  Earbuds  Fast charger  Phone case  Power bank  Screen protector  Smartwatch
branch                                                                              
Ikeja    1831200       2232000     2320500     2085000           1705000     2115000
Lekki    1894800       2056000     1725500     2055000           1250000      450000
Wuse     1116000        896000     1120000      765000            700000      540000
Yaba     1380000       1552000     1995000     1845000           1132500      495000
\`\`\`

![The four parts of pivot_table: index chooses the rows (branch), columns chooses the columns (product), values chooses the number to summarise (revenue) and aggfunc chooses how to combine it (sum).](/lesson-images/python-data-analysis/pivot-parts.svg)

It's the same as grouping by two columns and unstacking, written in a way that's easier to read.

#### 2. Totals, missing cells and tidier numbers

\`\`\`python
pivot = sales.pivot_table(index="branch", columns="product", values="revenue",
                          aggfunc="sum", fill_value=0, margins=True, margins_name="Total")
(pivot / 1000).round(1)
\`\`\`

Output:

\`\`\`text
product  Earbuds  Fast charger  Phone case  Power bank  Screen protector  Smartwatch    Total
branch                                                                                       
Ikeja     1831.2        2232.0      2320.5      2085.0            1705.0      2115.0  12288.7
Lekki     1894.8        2056.0      1725.5      2055.0            1250.0       450.0   9431.3
Wuse      1116.0         896.0      1120.0       765.0             700.0       540.0   5137.0
Yaba      1380.0        1552.0      1995.0      1845.0            1132.5       495.0   8399.5
Total     6222.0        6736.0      7161.0      6750.0            4787.5      3600.0  35256.5
\`\`\`

- \`margins=True\` adds a **Total** row and column.
- \`fill_value=0\` puts 0 in any cell with no sales, instead of \`NaN\`.
- Dividing by 1,000 shows thousands of naira, which is easier to scan. Say so in the table title: “Revenue, ₦ thousands”.

Read across a row and you see each branch's product mix. Read down a column and you see where each product sells best.

#### 3. Counts and averages

Change \`values\` and \`aggfunc\` to ask different questions. How many orders of each product did each branch take?

\`\`\`python
sales.pivot_table(index="branch", columns="product", values="order_id", aggfunc="count")
\`\`\`

Output:

\`\`\`text
product  Earbuds  Fast charger  Phone case  Power bank  Screen protector  Smartwatch
branch                                                                              
Ikeja         84           114         184          73               193          29
Lekki         81           101         151          70               153           7
Wuse          43            47          90          27                77           9
Yaba          58            83         157          57               128           7
\`\`\`

Smartwatches launched in September, so their counts are small. Small numbers swing a lot, so don't draw big conclusions from them yet.

#### 4. Cross-tabs: counting combinations

\`pd.crosstab()\` counts how often each combination appears. With \`normalize="index"\`, each row becomes percentages that add up to 100%:

\`\`\`python
mix = pd.crosstab(sales["branch"], sales["payment"], normalize="index")
(mix * 100).round(1)
\`\`\`

Output:

\`\`\`text
payment  Card  Cash  Transfer  Unknown
branch                                
Ikeja    30.4  23.2      45.9      0.4
Lekki    28.6  23.3      47.4      0.7
Wuse     31.7  24.6      43.3      0.3
Yaba     31.0  21.4      46.9      0.6
\`\`\`

![Payment mix by branch as row percentages: in every branch transfers are the most common at about 43 to 47 percent, cards about 29 to 32 percent and cash about 21 to 25 percent, with under 1 percent unknown.](/lesson-images/python-data-analysis/payment-mix.svg)

All four branches look alike: transfers lead everywhere. That's a useful finding even though it's "boring": Mrs Bello can make one payment policy for all branches.

\`normalize="columns"\` would give column percentages instead, and \`normalize="all"\` gives shares of the grand total.

#### 5. Top items per group

“What are the top two products in each branch?” Sort first, then take the first rows of each group with \`.head()\`:

\`\`\`python
top2 = (
    sales.groupby(["branch", "product"], as_index=False)["revenue"].sum()
         .sort_values(["branch", "revenue"], ascending=[True, False])
         .groupby("branch")
         .head(2)
)
top2
\`\`\`

Output:

\`\`\`text
   branch       product  revenue
2   Ikeja    Phone case  2320500
1   Ikeja  Fast charger  2232000
7   Lekki  Fast charger  2056000
9   Lekki    Power bank  2055000
14   Wuse    Phone case  1120000
12   Wuse       Earbuds  1116000
20   Yaba    Phone case  1995000
21   Yaba    Power bank  1845000
\`\`\`

Writing the steps on separate lines inside brackets, one method per line, is called **method chaining**. It reads like a recipe: group, sum, sort, take the top two.

#### 6. Rank within groups

\`.rank()\` numbers the items from best to worst inside each group:

\`\`\`python
branch_product = sales.groupby(["branch", "product"], as_index=False)["revenue"].sum()
branch_product["rank"] = (branch_product.groupby("branch")["revenue"]
                                        .rank(ascending=False).astype(int))
branch_product[branch_product["branch"] == "Wuse"].sort_values("rank")
\`\`\`

Output:

\`\`\`text
   branch           product  revenue  rank
14   Wuse        Phone case  1120000     1
12   Wuse           Earbuds  1116000     2
13   Wuse      Fast charger   896000     3
15   Wuse        Power bank   765000     4
16   Wuse  Screen protector   700000     5
17   Wuse        Smartwatch   540000     6
\`\`\`

#### 7. groupby, pivot_table or crosstab?

![Which summary tool to use: groupby for one or more categories and any calculation; pivot_table for a two-way table with categories down the side and across the top; value_counts for how often each value appears; crosstab for counts or percentages of two categories together.](/lesson-images/python-data-analysis/which-summary.svg)

They overlap a lot, and all are correct. Pick the one that makes your code easiest to read.

#### A real example

Chidi sends Mrs Bello a branch-by-product pivot in thousands of naira, with totals, plus a one-line finding: “Transfers are the top payment method at every branch (about 43–47% of orders).” Mrs Bello decides to make sure every branch has a working transfer account and a printed account-number sign.

#### Your turn

1. Build a pivot table of **units** (\`qty\`) by branch and product, with totals.
2. Build a pivot of **average order value** by branch and payment method.
3. Use \`pd.crosstab()\` to show the percentage of each product's orders by payment method (\`normalize="index"\` with product as the rows).
4. List the top three products by revenue in each branch.
5. Which branch sells the highest share of smartwatches? Explain why the answer may not be reliable yet.

#### Official pages

- [pandas: pivot_table](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot_table.html)
- [pandas: crosstab](https://pandas.pydata.org/docs/reference/api/pandas.crosstab.html)
- [pandas: Reshaping and pivot tables](https://pandas.pydata.org/docs/user_guide/reshaping.html)
- [pandas: Group by](https://pandas.pydata.org/docs/user_guide/groupby.html)`,
          lecture_notes: `#### Key points
- pivot_table(index=…, columns=…, values=…, aggfunc=…) builds a two-way summary table.
- margins=True adds totals; fill_value=0 replaces empty cells; scale big numbers and say so in the title.
- pd.crosstab counts combinations; normalize="index" gives row percentages.
- Top n per group: sort, then groupby(…).head(n). rank() numbers items within groups.
- Small counts swing a lot, so be cautious with new products or short periods.

#### Words to know
- **Pivot table:** a table with one category down the side, another across the top and a summary in each cell.
- **Cross-tab:** a table counting how often each pair of categories appears.
- **Margins:** the total row and column of a pivot table.
- **Method chaining:** writing several methods one after another, one per line.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_04_03',
          section_id: 'sec_pda_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of groupby, pivot tables and cross-tabs.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_19',
              lesson_id: 'les_pda_04_03',
              question: 'What does sales.groupby("branch")["revenue"].sum() return?',
              options: [
                'Every order sorted by branch',
                'The revenue of the first order in each branch',
                'The number of branches',
                'Total revenue for each branch',
              ],
              position: 1,
            },
            {
              id: 'q_pda_20',
              lesson_id: 'les_pda_04_03',
              question: 'In .agg(orders=("order_id", "count")), what is “orders”?',
              options: [
                'A filter applied to the data',
                'The column that is being counted',
                'The name of the result column',
                'The name of the DataFrame',
              ],
              position: 2,
            },
            {
              id: 'q_pda_21',
              lesson_id: 'les_pda_04_03',
              question: 'Wuse made less revenue than Ikeja in 2026. Why is that not a fair comparison on its own?',
              options: [
                'Abuja shops are not allowed to sell smartwatches',
                'Wuse opened in July, so it traded for only six months',
                'Wuse records its sales in a different currency from Lagos',
                'Wuse sells the same products at lower prices',
              ],
              position: 3,
            },
            {
              id: 'q_pda_22',
              lesson_id: 'les_pda_04_03',
              question: 'Which pivot_table option adds a Total row and column?',
              options: [
                'index="Total"',
                'fill_value=0',
                'margins=True',
                'aggfunc="total"',
              ],
              position: 4,
            },
            {
              id: 'q_pda_23',
              lesson_id: 'les_pda_04_03',
              question: 'What does pd.crosstab(sales["branch"], sales["payment"], normalize="index") show?',
              options: [
                'The total revenue for each payment method, across all branches',
                'The order IDs grouped by payment method and sorted by date',
                'The number of branches that accept cash, card and transfers',
                'For each branch, the percentage of orders paid each way',
              ],
              position: 5,
            },
            {
              id: 'q_pda_24',
              lesson_id: 'les_pda_04_03',
              question: 'What does .transform("sum") give that .sum() does not?',
              options: [
                'The group total repeated on every row',
                'A list of totals sorted from big to small',
                'A chart of each group’s total revenue',
                'Only the total of the largest group',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_05',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 5: Combining tables and dates',
      position: 6,
      lessons: [
        {
          id: 'les_pda_05_01',
          section_id: 'sec_pda_05',
          title: '5.1 Combining tables with merge and concat',
          type: 'article',
          summary: 'Joining on keys, join types, checking joins with indicator and validate, targets and stacking files.',
          implementation_tip: 'Compare row counts before and after every merge.',
          content: `### Combining tables with merge and concat

The sales file doesn't say which **category** each product belongs to, and it doesn't include the branches' **targets**. Those live in other files. Combining tables is one of the most important analyst skills, and one of the easiest to get quietly wrong. In this lesson Chidi joins the product list and the targets to the sales, and checks every join.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Look at both tables first

\`\`\`python
products = pd.read_csv("sunrise-products.csv")
products
\`\`\`

Output:

\`\`\`text
            product    category  price    launched
0        Phone case       Cases   3500  2026-01-01
1  Screen protector  Protection   2500  2026-01-01
2      Fast charger    Charging   8000  2026-01-01
3        Power bank    Charging  15000  2026-01-01
4           Earbuds       Audio  12000  2026-01-01
5        Smartwatch   Wearables  45000  2026-09-01
\`\`\`

Both tables have a \`product\` column, spelled the same way in both. That shared column is the **key** you join on.

#### 2. Merge on a shared column

\`\`\`python
with_cat = sales.merge(products[["product", "category"]], on="product", how="left")
with_cat[["order_id", "product", "category", "revenue"]].head()
\`\`\`

Output:

\`\`\`text
  order_id           product    category  revenue
0   S-0001        Phone case       Cases    10500
1   S-0002  Screen protector  Protection    12500
2   S-0003      Fast charger    Charging    24000
3   S-0004      Fast charger    Charging     8000
4   S-0005  Screen protector  Protection    12500
\`\`\`

![An animated merge: sales rows on the left and the products table on the right are matched on the product column, so each sale gains its category, such as Phone case matching Cases and Fast charger matching Charging.](/lesson-images/python-data-analysis/merge-products.svg)

- \`on="product"\` names the key column.
- \`how="left"\` keeps **every row of the left table** (the sales), whether or not it finds a match.

Now revenue by category is one line:

\`\`\`python
with_cat.groupby("category")["revenue"].sum().sort_values(ascending=False)
\`\`\`

Output:

\`\`\`text
category
Charging      13486000
Cases          7161000
Audio          6222000
Protection     4787500
Wearables      3600000
Name: revenue, dtype: int64
\`\`\`

Charging (fast chargers and power banks together) is Sunrise's biggest category.

#### 3. The four kinds of join

![The four join types: inner keeps only rows that match in both tables; left keeps every row of the left table; right keeps every row of the right table; outer keeps every row from both, filling gaps with NaN.](/lesson-images/python-data-analysis/join-types.svg)

These are the same joins you meet in SQL (\`INNER JOIN\`, \`LEFT JOIN\` and so on). For adding details to a main table, \`how="left"\` is the usual choice, because it never silently drops rows from your main table.

#### 4. Check every join

A join that goes wrong doesn't usually give an error. It gives **wrong numbers**. Two checks catch most problems.

**Check 1: did anything fail to match?** \`indicator=True\` adds a \`_merge\` column saying where each row came from:

\`\`\`python
check = sales.merge(products, on="product", how="left", indicator=True)
check["_merge"].value_counts()
\`\`\`

Output:

\`\`\`text
_merge
both          2023
left_only        0
right_only       0
Name: count, dtype: int64
\`\`\`

Every sale found its product (\`both\`). If a product were spelled differently in the two files, those rows would show \`left_only\`, with \`NaN\` for the category.

**Check 2: did the number of rows change?** Joining to a lookup table should never add rows. \`validate=\` makes pandas stop with an error if the relationship isn't what you expect:

\`\`\`python
merged = sales.merge(products, on="product", how="left", validate="many_to_one")
print(len(sales), len(merged))
\`\`\`

Output:

\`\`\`text
2023 2023
\`\`\`

\`"many_to_one"\` means *many sales rows can match one product row, but each product appears only once in the products table*. If someone accidentally added "Earbuds" twice to the product list, every earbud sale would be **doubled** in the result, and your revenue would be wrong. With \`validate\`, pandas refuses instead.

#### 5. Merge on two columns: sales against targets

Targets are set per branch **per month**. First make a month column in the same format as the targets file, then total the sales by branch and month:

\`\`\`python
targets = pd.read_csv("sunrise-targets-2026.csv")
sales["month"] = sales["date"].dt.strftime("%Y-%m")
monthly = sales.groupby(["branch", "month"], as_index=False)["revenue"].sum()
monthly.head(3)
\`\`\`

Output:

\`\`\`text
  branch    month  revenue
0  Ikeja  2026-01   709000
1  Ikeja  2026-02   433500
2  Ikeja  2026-03   832000
\`\`\`

Now join on **both** columns, by passing a list:

\`\`\`python
vs_target = monthly.merge(targets, on=["branch", "month"], how="left", validate="one_to_one")
vs_target["hit"] = vs_target["revenue"] >= vs_target["target"]
vs_target["pct_of_target"] = (vs_target["revenue"] / vs_target["target"] * 100).round(1)
vs_target.tail(4)
\`\`\`

Output:

\`\`\`text
   branch    month  revenue   target    hit  pct_of_target
38   Yaba  2026-09   583000   740000  False           78.8
39   Yaba  2026-10   675000   710000  False           95.1
40   Yaba  2026-11   855000   850000   True          100.6
41   Yaba  2026-12  1303000  1080000   True          120.6
\`\`\`

How often did each branch hit its target?

\`\`\`python
vs_target.groupby("branch")["hit"].agg(months_hit="sum", months="count")
\`\`\`

Output:

\`\`\`text
        months_hit  months
branch                    
Ikeja            6      12
Lekki            6      12
Wuse             2       6
Yaba             6      12
\`\`\`

Branches hit their target in **20 of 42 branch-months**, a little under half. Wuse hit its monthly target only 2 times in its 6 months, but its December was so strong that, as you'll see in the capstone, it still beat its six-month total. This is the **fair comparison** promised in Lesson 7: per month, against each branch's own target.

#### 6. Stack tables with concat

\`merge\` puts tables **side by side**, matching on keys. \`pd.concat()\` stacks tables **on top of each other**, which is what you need when the same kind of data arrives in several files, such as one file per quarter:

\`\`\`python
q1 = sales[sales["date"] < "2026-04-01"]
q2 = sales[(sales["date"] >= "2026-04-01") & (sales["date"] < "2026-07-01")]
first_half = pd.concat([q1, q2], ignore_index=True)
print(len(q1), "+", len(q2), "=", len(first_half))
\`\`\`

Output:

\`\`\`text
337 + 412 = 749
\`\`\`

\`ignore_index=True\` renumbers the rows. The tables should have the same columns; any missing columns are filled with \`NaN\`.

When files arrive monthly, a short loop combines them all:

\`\`\`python
from pathlib import Path

files = sorted(Path("monthly").glob("sales-2026-*.csv"))
year = pd.concat([pd.read_csv(f) for f in files], ignore_index=True)
\`\`\`

#### A real example

Chidi joins the targets on branch and month with \`validate="one_to_one"\`, then checks that no target is missing with \`vs_target["target"].isna().sum()\`. The result: Ikeja, Lekki and Yaba each hit their target in 6 of 12 months, and Wuse in 2 of 6.

#### Your turn

1. Merge the product categories onto the sales and find revenue by category for each branch with a pivot table.
2. Use \`indicator=True\` to confirm every sale matched a product.
3. Build the sales-versus-target table and find the month where each branch did best against its target.
4. Make a copy of \`products\` with one product listed twice, merge with \`validate="many_to_one"\` and read the error message.
5. Split the sales into four quarters and stack them back together with \`pd.concat()\`. Check the row count.

#### Official pages

- [pandas: Merge, join, concatenate and compare](https://pandas.pydata.org/docs/user_guide/merging.html)
- [pandas: merge](https://pandas.pydata.org/docs/reference/api/pandas.merge.html)
- [pandas: concat](https://pandas.pydata.org/docs/reference/api/pandas.concat.html)`,
          lecture_notes: `#### Key points
- merge puts tables side by side, matching rows on a key column: sales.merge(products, on="product", how="left").
- inner keeps matches only; left keeps every left row; right every right row; outer everything.
- Joins go wrong silently. Use indicator=True to find unmatched rows and validate= to stop duplicate keys multiplying rows.
- Join on several columns with on=["branch", "month"].
- pd.concat stacks tables with the same columns on top of each other; ignore_index=True renumbers rows.

#### Words to know
- **Key:** the column (or columns) used to match rows between tables.
- **Left join:** keeps every row of the left table.
- **validate:** a merge option that checks the relationship, such as many_to_one.
- **concat:** stacks DataFrames on top of each other (or side by side by index).`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_05_02',
          section_id: 'sec_pda_05',
          title: '5.2 Working with dates and time',
          type: 'article',
          summary: 'Date parts, monthly totals with resample, growth, weekday patterns, rolling averages and melt.',
          implementation_tip: 'Use "ME" for month-end totals in pandas 2.2 and later.',
          content: `### Working with dates and time

“How did we do month by month? Which days are busiest? Is the trend going up?” Time questions are everywhere in business. Because Chidi converted the dates in Module 3, pandas can now answer them easily. In this lesson you'll pull out date parts, total by month, find weekly patterns and smooth noisy daily figures.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Date parts with .dt

\`\`\`python
parts = pd.DataFrame({
    "date": sales["date"],
    "year": sales["date"].dt.year,
    "month": sales["date"].dt.month,
    "month_name": sales["date"].dt.month_name(),
    "weekday": sales["date"].dt.day_name(),
    "quarter": sales["date"].dt.quarter,
})
parts.head(3)
\`\`\`

Output:

\`\`\`text
        date  year  month month_name   weekday  quarter
0 2026-01-01  2026      1    January  Thursday        1
1 2026-01-01  2026      1    January  Thursday        1
2 2026-01-01  2026      1    January  Thursday        1
\`\`\`

You can filter on dates directly, writing the date as text:

\`\`\`python
december = sales[sales["date"] >= "2026-12-01"]
print(len(december), "orders in December, revenue", december["revenue"].sum())
\`\`\`

Output:

\`\`\`text
297 orders in December, revenue 5613000
\`\`\`

#### 2. Total by month with resample

\`resample()\` groups rows by **time period**. It needs the dates as the index, so set that first:

\`\`\`python
monthly = sales.set_index("date")["revenue"].resample("ME").sum()
monthly
\`\`\`

Output:

\`\`\`text
date
2026-01-31    1804000
2026-02-28    1558500
2026-03-31    2235500
2026-04-30    2216000
2026-05-31    2241000
2026-06-30    1999500
2026-07-31    3000500
2026-08-31    2921000
2026-09-30    3583500
2026-10-31    4000500
2026-11-30    4083500
2026-12-31    5613000
Freq: ME, Name: revenue, dtype: int64
\`\`\`

![Common resample codes in pandas 3: D for day, W for week ending Sunday, ME for month end, QE for quarter end and YE for year end.](/lesson-images/python-data-analysis/resample-codes.svg)

\`"ME"\` means **month end**: each total is labelled with the last day of its month. (Before pandas 2.2 the code was \`"M"\`; newer versions warn or stop if you use the old code.)

**December** was the best month, ₦5,613,000, and **February** the quietest, ₦1,558,500: December brought in about 3.6 times as much as February. Part of the growth after June comes from the new Wuse branch, and from September the new smartwatches.

#### 3. Change from month to month

\`.pct_change()\` gives the change from one period to the next as a fraction. Multiply by 100 for percentages:

\`\`\`python
growth = (monthly.pct_change() * 100).round(1)
growth.tail(4)
\`\`\`

Output:

\`\`\`text
date
2026-09-30    22.7
2026-10-31    11.6
2026-11-30     2.1
2026-12-31    37.5
Freq: ME, Name: revenue, dtype: float64
\`\`\`

December was up 38% on November. \`.diff()\` gives the change in naira instead.

#### 4. Group by date parts for patterns

To find the busiest **day of the week**, group by the weekday name, then put the days in calendar order with \`.reindex()\`:

\`\`\`python
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
by_day = sales.groupby(sales["date"].dt.day_name())["revenue"].sum().reindex(days)
(by_day / 1e6).round(2)
\`\`\`

Output:

\`\`\`text
date
Monday       5.61
Tuesday      5.57
Wednesday    5.62
Thursday     5.59
Friday       6.17
Saturday     6.70
Name: revenue, dtype: float64
\`\`\`

![Revenue by day of the week in millions of naira: Monday to Thursday each about 5.6 million, Friday about 6.2 million and Saturday the highest at about 6.7 million. The shops are closed on Sundays.](/lesson-images/python-data-analysis/weekday-revenue.svg)

Saturdays are the busiest day, with Fridays second. That's useful for planning staff rotas.

#### 5. Compare branches over time

Combine \`groupby\` and \`resample\`, or use a pivot table with a month column:

\`\`\`python
sales["month"] = sales["date"].dt.to_period("M")
by_month = sales.pivot_table(index="month", columns="branch", values="revenue", aggfunc="sum")
(by_month / 1000).round(0).tail(6)
\`\`\`

Output:

\`\`\`text
branch    Ikeja   Lekki    Wuse    Yaba
month                                  
2026-07   927.0   688.0   743.0   643.0
2026-08   876.0   759.0   676.0   610.0
2026-09  1288.0   964.0   750.0   583.0
2026-10  1680.0   966.0   680.0   675.0
2026-11  1487.0   903.0   839.0   855.0
2026-12  1684.0  1176.0  1450.0  1303.0
\`\`\`

\`.dt.to_period("M")\` turns each date into its month, such as \`2026-12\`. Wuse's column is empty (\`NaN\`) before July, because it hadn't opened.

#### 6. Smooth noisy figures with a rolling average

Daily sales jump up and down. A **rolling average** (or moving average) averages each day with the days before it, which shows the trend:

\`\`\`python
daily = sales.set_index("date")["revenue"].resample("D").sum()
trend = daily.rolling(7).mean()
pd.DataFrame({"daily": daily, "7-day average": trend.round()}).loc["2026-12-20":"2026-12-26"]
\`\`\`

Output:

\`\`\`text
             daily  7-day average
date                             
2026-12-20       0       207357.0
2026-12-21  182500       208643.0
2026-12-22  211500       204000.0
2026-12-23  282000       201000.0
2026-12-24  208000       195429.0
2026-12-25  272000       199286.0
2026-12-26  188500       192071.0
\`\`\`

\`rolling(7)\` uses the latest 7 days, including the current one. The first 6 days of the year have no average, because there aren't 7 days yet.

Notice that Sundays show **0**. \`resample("D")\` creates a row for every calendar day, and Sundays had no sales because the shops were closed. That's correct here, but think about it: a 7-day window always includes one Sunday, so the average is a fair "per calendar day" figure. If a 0 meant "the till was broken", you would treat it as missing instead.

#### 7. Reshape between wide and long with melt

The \`by_month\` table is **wide**: one column per branch. Some tools, and many charts, prefer **long** data: one row per month **and** branch. \`.melt()\` converts wide to long, and \`.pivot()\` converts back:

\`\`\`python
long = by_month.reset_index().melt(id_vars="month", var_name="branch", value_name="revenue")
long.dropna().tail(4)
\`\`\`

Output:

\`\`\`text
      month branch    revenue
44  2026-09   Yaba   583000.0
45  2026-10   Yaba   675000.0
46  2026-11   Yaba   855000.0
47  2026-12   Yaba  1303000.0
\`\`\`

#### A real example

Chidi totals sales by month with \`resample("ME")\`: steady from January to June, then rising every month from July, with December the biggest. The weekday table shows Saturdays are busiest, so Chidi suggests putting an extra staff member on at each branch on Saturdays in November and December.

#### Your turn

1. Total revenue by quarter with \`resample("QE")\`. Which quarter was strongest?
2. Find the busiest **month** for each branch.
3. Work out month-on-month growth for Ikeja only.
4. Make a 7-day rolling average of daily **orders** (not revenue).
5. Find the first date each product was sold. (Hint: group by product and take the minimum date.)

#### Official pages

- [pandas: Time series and date functionality](https://pandas.pydata.org/docs/user_guide/timeseries.html)
- [pandas: resample](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.resample.html)
- [pandas: rolling](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rolling.html)
- [pandas: melt](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.melt.html)`,
          lecture_notes: `#### Key points
- The .dt accessor gives year, month, month_name(), day_name(), quarter and more.
- resample() totals by time period and needs a date index: set_index("date")["revenue"].resample("ME").sum(). Codes: D, W, ME, QE, YE.
- pct_change() and diff() show change from one period to the next.
- Group by date parts for patterns such as busiest weekday; reindex() puts the days in calendar order.
- rolling(7).mean() smooths noisy daily data; think about what zeros mean.
- melt() turns wide tables long; pivot() turns long tables wide.

#### Words to know
- **resample:** grouping time-indexed data into periods such as days or months.
- **Period:** a span of time such as a month (2026-12), from .dt.to_period().
- **Rolling average:** the average over a moving window, such as the last 7 days.
- **Wide and long data:** one column per category, or one row per category and period.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_05_03',
          section_id: 'sec_pda_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of merging, concat and dates.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_25',
              lesson_id: 'les_pda_05_03',
              question: 'Why is how="left" the usual choice when adding product details to a sales table?',
              options: [
                'It is the only kind of join that pandas supports for two tables',
                'It keeps every sale, even any that find no matching product',
                'It sorts the result by product name, so the table is tidier',
                'It removes any duplicate sales before the two tables are joined',
              ],
              position: 1,
            },
            {
              id: 'q_pda_26',
              lesson_id: 'les_pda_05_03',
              question: 'What does validate="many_to_one" protect you from?',
              options: [
                'A duplicated key in the lookup table multiplying your rows',
                'Charts that use too many colours for the products',
                'Missing values in the date column after the join',
                'Typing the wrong file name when loading the product list from disk',
              ],
              position: 2,
            },
            {
              id: 'q_pda_27',
              lesson_id: 'les_pda_05_03',
              question: 'After a merge with indicator=True, some rows show left_only. What does that mean?',
              options: [
                'Those rows appear only once in the whole merged table',
                'Those rows were deleted from the left table',
                'Those rows came only from the right-hand table',
                'Those rows found no match in the right-hand table',
              ],
              position: 3,
            },
            {
              id: 'q_pda_28',
              lesson_id: 'les_pda_05_03',
              question: 'What is the difference between merge and concat?',
              options: [
                'concat only works with tables of text columns',
                'merge stacks tables; concat joins rows on keys',
                'merge joins rows on keys; concat stacks tables',
                'They do exactly the same thing in every case',
              ],
              position: 4,
            },
            {
              id: 'q_pda_29',
              lesson_id: 'les_pda_05_03',
              question: 'What does sales.set_index("date")["revenue"].resample("ME").sum() give?',
              options: [
                'The revenue of the last order each month',
                'The number of months in the data',
                'Revenue sorted from largest to smallest',
                'Total revenue for each month',
              ],
              position: 5,
            },
            {
              id: 'q_pda_30',
              lesson_id: 'les_pda_05_03',
              question: 'Why use a 7-day rolling average on daily sales?',
              options: [
                'To convert all of the dates into text for printing',
                'To make the daily numbers look larger in the report',
                'To smooth out day-to-day jumps and show the trend',
                'To remove every Sunday from the data before charting',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_06',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 6: Charts and reports',
      position: 7,
      lessons: [
        {
          id: 'les_pda_06_01',
          section_id: 'sec_pda_06',
          title: '6.1 Honest charts with matplotlib',
          type: 'article',
          summary: 'Choosing a chart, line, bar and histogram charts, direct labels and the rules for honest charts.',
          implementation_tip: 'Write the finding in the chart title.',
          content: `### Honest charts with matplotlib

A good chart makes one point obvious in five seconds. A bad one confuses people, or worse, misleads them. In this lesson Chidi draws the four charts Mrs Bello needs, using **matplotlib**, Python's standard charting library, and follows a few rules that keep charts clear and honest.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Set up a clean style once

Put this at the top of your notebook. It removes clutter (the box and heavy grid) so the data stands out:

\`\`\`python
import matplotlib.pyplot as plt

plt.rcParams.update({
    "axes.spines.top": False,      # remove the box around the chart
    "axes.spines.right": False,
    "axes.grid": True,             # light grid lines behind the data
    "grid.color": "#e6e6e6",
    "axes.axisbelow": True,
    "axes.titlelocation": "left",
    "axes.titleweight": "bold",
    "font.size": 11,
})
BLUE = "#257de0"
\`\`\`

\`plt\` is the usual short name for matplotlib's plotting module. \`BLUE\` is one strong colour you'll use for single-series charts. One colour is enough when every bar or point is the same kind of thing.

#### 2. Pick the chart that fits the question

![Choosing a chart: a line chart for change over time; a bar chart for comparing categories; a histogram for how values are spread; a scatter plot for the relationship between two numbers.](/lesson-images/python-data-analysis/chart-choice.svg)

#### 3. A line chart: revenue by month

\`\`\`python
monthly = sales.set_index("date")["revenue"].resample("ME").sum() / 1e6
months = monthly.index.strftime("%b")          # Jan, Feb, Mar ...

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(months, monthly.values, color=BLUE, linewidth=2, marker="o", markersize=5)
ax.set_title("Sunrise revenue grew in the second half of 2026")
ax.set_ylabel("Revenue (₦ millions)")
ax.set_ylim(0, None)
ax.annotate(f"December: ₦{monthly.iloc[-1]:.1f}m", xy=(months[-1], monthly.iloc[-1]),
            xytext=(-120, 0), textcoords="offset points", va="center")
plt.show()
\`\`\`

![Line chart of Sunrise revenue by month in 2026, starting at zero: about 1.6 to 2.2 million naira a month from January to June, then rising from July to a peak of 5.6 million naira in December.](/lesson-images/python-data-analysis/chart-monthly-line.svg)

- \`fig, ax = plt.subplots()\` creates a **figure** (the whole picture) and an **axes** (the chart area). You draw on \`ax\`.
- \`figsize=(8, 4)\` sets the size in inches: wide charts suit time series.
- \`strftime("%b")\` turns each month-end date into a short month name for the labels. (Otherwise the last month-end tick can show up as January of the next year.)
- The **title states the finding**, not just the topic. "Revenue grew in the second half" tells the reader what to see.
- \`set_ylim(0, None)\` starts the axis at zero, so the size of the growth isn't exaggerated.
- One label on the most important point (December) is clearer than a number on every point.

#### 4. A bar chart: revenue by product

Bars compare categories. Horizontal bars leave room for long names, and sorting them makes the ranking obvious:

\`\`\`python
by_product = sales.groupby("product")["revenue"].sum().sort_values() / 1e6

fig, ax = plt.subplots(figsize=(8, 4))
bars = ax.barh(by_product.index, by_product.values, color=BLUE, height=0.6)
ax.bar_label(bars, labels=[f"₦{v:.1f}m" for v in by_product.values], padding=4)
ax.set_title("Phone cases earned the most; smartwatches sold only from September")
ax.set_xlabel("Revenue, 2026 (₦ millions)")
ax.grid(axis="y", visible=False)
plt.show()
\`\`\`

![Horizontal bar chart of 2026 revenue by product, sorted: phone cases 7.2 million naira, power banks 6.8 million, fast chargers 6.7 million, earbuds 6.2 million, screen protectors 4.8 million and smartwatches 3.6 million.](/lesson-images/python-data-analysis/chart-product-bars.svg)

- \`ax.barh()\` draws horizontal bars; \`ax.bar()\` draws vertical ones.
- \`ax.bar_label()\` writes each value at the end of its bar, so readers don't have to guess from the grid.
- Bars **always** start at zero in matplotlib, and they should: a bar's length is its value.
- Turning off the horizontal grid lines (\`ax.grid(axis="y", visible=False)\`) removes clutter between the bars.

#### 5. A histogram: how big are orders?

A histogram groups values into ranges (**bins**) and shows how many fall in each:

\`\`\`python
fig, ax = plt.subplots(figsize=(8, 4))
ax.hist(sales["revenue"] / 1000, bins=range(0, 95, 5), color=BLUE, edgecolor="white", linewidth=1.5)
ax.set_title("Most orders are under ₦20,000")
ax.set_xlabel("Order value (₦ thousands, bins of 5)")
ax.set_ylabel("Number of orders")
plt.show()
\`\`\`

![Histogram of order values in thousands of naira, in bins of 5,000: most orders are under 20,000 naira, with the tallest bar at 10,000 to 15,000 naira and a long, thin tail of larger orders up to 90,000 naira.](/lesson-images/python-data-analysis/chart-order-hist.svg)

The chart shows a **long tail**: most orders are small, and a few big ones (smartwatches, several power banks) pull the **mean** above the **median**:

\`\`\`python
print("mean:", round(sales["revenue"].mean()), " median:", sales["revenue"].median())
\`\`\`

Output:

\`\`\`text
mean: 17428  median: 14000.0
\`\`\`

When data has a long tail, the median is the better "typical order" figure.

#### 6. Several lines with direct labels: branches by month

\`\`\`python
by_branch = sales.pivot_table(index=sales["date"].dt.to_period("M").dt.to_timestamp(),
                            columns="branch", values="revenue", aggfunc="sum") / 1e6
colours = {"Ikeja": "#257de0", "Lekki": "#f47230", "Yaba": "#00b894", "Wuse": "#f2a600"}

fig, ax = plt.subplots(figsize=(8, 4.5))
for branch, colour in colours.items():
    line = by_branch[branch]
    ax.plot(line.index, line.values, color=colour, linewidth=2)
    ax.annotate(branch, xy=(line.index[-1], line.iloc[-1]), xytext=(6, 0),
                textcoords="offset points", va="center", color="#333333")
ax.set_title("Every branch peaked in December; Wuse grew fast after opening in July")
ax.set_ylabel("Revenue (₦ millions)")
ax.set_ylim(0, None)
plt.show()
\`\`\`

![Line chart of monthly revenue for each branch with labels at the end of each line: Ikeja highest, ending near 1.7 million naira in December; Lekki, Yaba and Wuse between about 0.5 and 1.0 million for most months, all rising in December; Wuse starts in July.](/lesson-images/python-data-analysis/chart-branch-lines.svg)

- Name each line **at its end** instead of using a legend, so readers don't have to look back and forth. The text is dark grey and the coloured line carries the colour.
- Four lines is about the limit. With more, pick out the one or two that matter and show the rest in grey, or draw small separate charts.
- The colours are chosen to be distinguishable for most people with colour-vision differences, and the names on the lines mean colour isn't the only clue.

#### 7. Rules for honest charts

![Honest versus misleading charts: honest charts start bars at zero, use one value axis, label units and the period, and state the finding in the title; misleading charts cut off the bottom of the axis, use two different axes, use 3D effects or leave units out.](/lesson-images/python-data-analysis/honest-charts.svg)

- **Start bars at zero.** Cutting the axis makes small differences look huge.
- **One value axis per chart.** Two y-axes with different scales let you make any two lines look related. Draw two charts instead.
- **No 3D, no pie charts with many slices.** People judge lengths far better than angles or volumes.
- **Label units and the time period:** "₦ millions", "2026".
- **Say what you see in the title**, and keep the chart about one point.
- **Don't rely on colour alone.** Add labels so everyone can read it, including people with colour-vision differences and anyone printing in black and white.

#### A real example

Chidi first draws all four branches in one bar chart per month: 48 bars, impossible to read. They switch to the four-line chart with names at the ends and a title that states the finding. Mrs Bello understands it in seconds and asks only one question: “What happened in December?”

#### Your turn

1. Draw the monthly revenue line chart and change the title to your own finding.
2. Draw a sorted horizontal bar chart of revenue by **branch**, with value labels.
3. Draw a histogram of \`qty\`. What's the most common order size?
4. Draw a bar chart of orders by weekday (Monday to Saturday in order).
5. Find a chart in the news that breaks one of the honest-chart rules and explain how you'd fix it.

#### Official pages

- [matplotlib: Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html)
- [matplotlib: Pyplot tutorial](https://matplotlib.org/stable/tutorials/pyplot.html)
- [matplotlib: Examples gallery](https://matplotlib.org/stable/gallery/index.html)
- [matplotlib: Axes.bar_label](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar_label.html)
- [matplotlib: Customising styles](https://matplotlib.org/stable/users/explain/customizing.html)
- [pandas: Chart visualisation](https://pandas.pydata.org/docs/user_guide/visualization.html)`,
          lecture_notes: `#### Key points
- Match the chart to the question: line for time, bars for categories, histogram for spread, scatter for relationships.
- fig, ax = plt.subplots() creates a chart; draw on ax with plot, barh, bar or hist.
- State the finding in the title, label units and period, and start bar and most line axes at zero.
- Sort bars, label values with bar_label, and name lines at their ends instead of a legend.
- Avoid two y-axes, 3D effects and colour as the only clue. With long tails, report the median.

#### Words to know
- **Figure and axes:** the whole picture, and the chart area you draw on.
- **Bins:** the value ranges a histogram counts.
- **Long tail:** many small values and a few very large ones.
- **Direct label:** a name or value written next to the data instead of in a legend.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_06_02',
          section_id: 'sec_pda_06',
          title: '6.2 Reports: exporting results and using AI safely',
          type: 'article',
          summary: 'Saving charts, exporting Excel workbooks, structuring a report notebook and using AI assistants safely.',
          implementation_tip: 'Put the key findings at the top, each with a number.',
          content: `### Reports: exporting results and using AI safely

Analysis only matters if someone acts on it. Mrs Bello doesn't want a notebook full of code: she wants a short summary, a few charts and a spreadsheet she can open. In this lesson Chidi saves charts as image files, exports an Excel workbook with several sheets, structures the notebook as a readable report and uses AI assistants without risking anyone's data.

\`\`\`python
import pandas as pd
sales = pd.read_csv("sunrise-sales-2026-clean.csv", parse_dates=["date"])
\`\`\`

#### 1. Save a chart as an image

Call \`fig.savefig()\` before \`plt.show()\`:

\`\`\`python
by_branch = sales.groupby("branch")["revenue"].sum().sort_values() / 1e6

fig, ax = plt.subplots(figsize=(7, 3.5))
bars = ax.barh(by_branch.index, by_branch.values, color=BLUE, height=0.6)
ax.bar_label(bars, labels=[f"₦{v:.1f}m" for v in by_branch.values], padding=4)
ax.set_title("Revenue by branch, 2026 (Wuse opened in July)")
ax.grid(axis="y", visible=False)
fig.savefig("revenue-by-branch.png", dpi=200, bbox_inches="tight")
plt.show()
\`\`\`

- \`dpi=200\` (dots per inch) gives a sharp image for slides and documents.
- \`bbox_inches="tight"\` trims empty space and stops labels being cut off.
- Save as \`.png\` for documents and slides, or \`.svg\` for web pages, where it stays sharp at any size.
- In Colab, saved files appear in the **Files** panel; right-click a file and choose **Download**.

#### 2. Export tables to Excel

\`pd.ExcelWriter\` writes several tables into one workbook, each on its own sheet:

\`\`\`python
summary = sales.groupby("branch").agg(
    revenue=("revenue", "sum"), orders=("order_id", "count"), avg_order=("revenue", "mean")
).round(0).sort_values("revenue", ascending=False)
monthly = sales.pivot_table(index=sales["date"].dt.strftime("%Y-%m"), columns="branch",
                            values="revenue", aggfunc="sum", fill_value=0)

with pd.ExcelWriter("sunrise-2026-report.xlsx") as writer:
    summary.to_excel(writer, sheet_name="Branch summary")
    monthly.to_excel(writer, sheet_name="Monthly by branch")
    sales.to_excel(writer, sheet_name="Clean data", index=False)

pd.ExcelFile("sunrise-2026-report.xlsx").sheet_names
\`\`\`

Output:

\`\`\`text
['Branch summary', 'Monthly by branch', 'Clean data']
\`\`\`

![The exported Excel workbook sunrise-2026-report.xlsx with three sheets: Branch summary with revenue, orders and average order for each branch; Monthly by branch with one row per month; and Clean data with all 2,023 cleaned orders.](/lesson-images/python-data-analysis/excel-report.svg)

- \`index=False\` leaves out the row numbers where they mean nothing.
- Writing Excel files needs \`openpyxl\`, which Colab already has. Elsewhere, \`pip install openpyxl\`.
- Including the clean data lets anyone check your totals in Excel themselves.
- For a single table, \`df.to_csv("file.csv", index=False)\` is simpler and opens anywhere.

#### 3. Structure the notebook as a report

![A notebook report in five parts: the question and a short summary of findings first, then the data and its quality, the analysis with charts, recommendations, and finally notes on method and limitations.](/lesson-images/python-data-analysis/report-structure.svg)

Use **text cells** (Markdown) for headings and explanations, and keep code cells short. Put the **findings first**: busy managers often read only the opening lines. A good findings section is three to five sentences, each with a number:

> **Key findings, 2026.** Sunrise made ₦35.3m from 2,023 orders. Revenue rose every month from July, with December the best month (₦5.6m). Ikeja earned the most (₦12.3m); Wuse made ₦5.1m in its first six months. Branches hit their monthly target 20 times out of 42.

To share a notebook, use Colab's **Share** button (choose who can view), or download it (**File → Download → .ipynb**). For readers without Python, **File → Print** in Colab or **File → Save and Export Notebook As → HTML** in Jupyter makes a read-only copy. You can hide the code cells first if you like.

#### 4. Make it repeatable

A report you can rerun next month is worth far more than one you can't:

- Put the file name in **one variable** at the top: \`SALES_FILE = "sunrise-sales-2026.csv"\`.
- Use your \`clean_sales()\` function and the \`assert\` checks from Module 3.
- **Restart and run all** before sharing, to prove the notebook works from top to bottom.
- Write dates and totals in the text using code (for example an f-string), so they update automatically.

#### 5. Using AI assistants safely

AI assistants, such as the one built into Colab or a chatbot, are good at writing pandas code and explaining errors. Used well, they save a lot of time:

![Using AI with data safely: describe the columns instead of uploading real data; ask for code you can read and run; check results against a total you worked out yourself; and never paste personal or confidential data into a tool your organisation hasn’t approved.](/lesson-images/python-data-analysis/ai-safely.svg)

- **Describe your data instead of uploading it.** Give the column names and types and a few **made-up** example rows. That's usually enough for the AI to write correct code.
- **Ask for code, and read it.** If you don't understand a line, ask the AI to explain it, or look it up in the pandas documentation.
- **Check the results.** AI can write code that runs but answers a slightly different question, such as counting rows when you wanted the sum of quantities. Compare at least one figure with a total you worked out another way.
- **Protect personal data.** Customer names, phone numbers and addresses are personal data. Laws such as Nigeria's **Data Protection Act 2023**, Kenya's **Data Protection Act 2019** and the EU's **GDPR** control how it may be used and shared. Follow your organisation's rules about which AI tools are approved, and if in doubt, leave the data out.

A good prompt looks like this:

\`\`\`text
I have a pandas DataFrame called sales with columns: date (datetime), branch (text),
product (text), qty (int), unit_price (int), revenue (int).
Write code that shows, for each branch, the month with the highest revenue
and that month's revenue. Explain each step in one short comment.
\`\`\`

#### A real example

Chidi exports the three-sheet workbook and two charts, and writes a five-sentence findings section at the top of the notebook. They use Colab's AI assistant to suggest code for the "best month per branch" table, but only after describing the columns. They check its answer against the pivot table from Lesson 10 before sending anything.

#### Your turn

1. Save one of your charts as a PNG at 200 dpi and download it.
2. Export a workbook with at least two sheets: a summary and the clean data.
3. Write a five-sentence findings section for Sunrise, each sentence with a number.
4. Write an AI prompt describing the \`sales\` columns (with no real data) that asks for a table of revenue by product and quarter. Run the code it gives you and check one figure by hand.
5. Restart your notebook and run all cells. Fix anything that breaks.

#### Official pages

- [pandas: to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html)
- [pandas: IO tools](https://pandas.pydata.org/docs/user_guide/io.html)
- [openpyxl documentation](https://openpyxl.readthedocs.io/en/stable/)
- [matplotlib: savefig](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html)
- [pandas: Table styling](https://pandas.pydata.org/docs/user_guide/style.html)
- [Colab: frequently asked questions](https://research.google.com/colaboratory/faq.html)
- [Nigeria Data Protection Commission](https://ndpc.gov.ng/)
- [Office of the Data Protection Commissioner, Kenya](https://www.odpc.go.ke/)
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)`,
          lecture_notes: `#### Key points
- fig.savefig("file.png", dpi=200, bbox_inches="tight") saves a sharp chart; call it before plt.show().
- pd.ExcelWriter writes several tables to one workbook, one sheet each (needs openpyxl).
- Structure the notebook like a report: findings first, then data quality, analysis, recommendations and method notes.
- Make it repeatable: one file-name variable, a cleaning function, checks, and Restart and run all before sharing.
- With AI: describe columns instead of uploading data, ask for code, check results, and never share personal data in unapproved tools.

#### Words to know
- **dpi:** dots per inch, the sharpness of a saved image.
- **ExcelWriter:** a pandas tool for writing several sheets to one Excel file.
- **Key findings:** a short opening summary of the most important results, each with a number.
- **Personal data:** information about an identifiable person, such as a name or phone number.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_06_03',
          section_id: 'sec_pda_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of charts, reports and using AI safely.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_pda_31',
              lesson_id: 'les_pda_06_03',
              question: 'Which chart best shows how monthly revenue changed through the year?',
              options: [
                'A 3D bar chart',
                'A pie chart',
                'A histogram',
                'A line chart',
              ],
              position: 1,
            },
            {
              id: 'q_pda_32',
              lesson_id: 'les_pda_06_03',
              question: 'Why should a bar chart’s value axis start at zero?',
              options: [
                'So the chart needs fewer colours to stay readable',
                'Because matplotlib can’t draw short bars at all',
                'Because every chart title must sit next to zero',
                'Because each bar’s length represents its value',
              ],
              position: 2,
            },
            {
              id: 'q_pda_33',
              lesson_id: 'les_pda_06_03',
              question: 'What is wrong with putting two measures on one chart with two different y-axes?',
              options: [
                'matplotlib cannot draw two different y-axes on one chart, so it crashes',
                'It makes the saved image file far too large to share',
                'The scales can be chosen to make any two lines look related',
                'It always hides the title and the labels of both lines',
              ],
              position: 3,
            },
            {
              id: 'q_pda_34',
              lesson_id: 'les_pda_06_03',
              question: 'A histogram of order values has a long tail to the right. Which figure best describes a typical order?',
              options: [
                'The total',
                'The median',
                'The mean',
                'The maximum',
              ],
              position: 4,
            },
            {
              id: 'q_pda_35',
              lesson_id: 'les_pda_06_03',
              question: 'What does bbox_inches="tight" do in fig.savefig()?',
              options: [
                'Saves the data behind the chart as a CSV',
                'Doubles the size of the chart for printing',
                'Trims empty space so labels are not cut off',
                'Turns the image black and white to save ink',
              ],
              position: 5,
            },
            {
              id: 'q_pda_36',
              lesson_id: 'les_pda_06_03',
              question: 'You want an AI assistant to help write pandas code for customer data. What is the safest approach?',
              options: [
                'Describe the columns using made-up example rows',
                'Share your login so it can open and edit the notebook',
                'Paste customer phone numbers so it can check the format',
                'Upload the full customer file so the answer is accurate',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_pda_07',
      course_id: 'crs_python_data_analysis_60',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_pda_07_01',
          section_id: 'sec_pda_07',
          title: '7.1 Capstone: Sunrise’s 2026 year in review',
          type: 'article',
          summary: 'Clean the raw file, analyse the year, compare branches with targets, assess Wuse and the smartwatches, and report.',
          implementation_tip: 'Try each step yourself before reading the worked solution.',
          content: `### Capstone: Sunrise's 2026 year in review

Time to put everything together. Mrs Bello wants a full review of 2026 before she plans next year: how the business did, how each branch did against its targets, whether the new Wuse branch and the smartwatches were worth it, and what to do next. You'll start from the **original messy file** and finish with a report she can act on.

#### The brief

Answer these questions, each with numbers and, where useful, a chart:

1. How much did Sunrise make in 2026, from how many orders, and what was the typical order?
2. How did revenue change month by month?
3. How did each branch do, fairly compared, including against its targets?
4. Was the Wuse branch a good decision so far?
5. Were the smartwatches worth adding?
6. What should Mrs Bello do in 2027? Give two or three recommendations.

Deliver: a notebook with findings first, at least three charts, an Excel workbook, and a short data-quality note.

![The capstone in six steps: clean the raw file with your function and checks, work out the headline figures, look at monthly trends, compare branches with their targets, assess Wuse and the smartwatches, then write findings and recommendations.](/lesson-images/python-data-analysis/capstone-steps.svg)

Try it yourself first. Then compare with the worked solution below; your code can differ, but your numbers should match.

#### Step 1: Load and clean the raw file

Use your \`clean_sales()\` function from Lesson 6:

\`\`\`python
import pandas as pd

def clean_sales(path):
    """Load a Sunrise sales file and return a clean DataFrame with revenue."""
    df = pd.read_csv(path).drop_duplicates()
    df["unit_price"] = pd.to_numeric(
        df["unit_price"].str.replace("₦", "", regex=False).str.replace(",", "", regex=False)
    )
    df = df.dropna(subset=["qty"])
    df["payment"] = df["payment"].fillna("Unknown")
    df["qty"] = df["qty"].astype("int64")
    df["branch"] = df["branch"].str.strip().str.title()
    df["date"] = pd.to_datetime(df["date"], format="%Y-%m-%d")
    df.loc[df["order_id"] == "S-1008", "qty"] = 4      # confirmed typo
    df["revenue"] = df["qty"] * df["unit_price"]
    assert df["order_id"].is_unique and df.notna().all().all()
    return df.sort_values(["date", "order_id"]).reset_index(drop=True)

raw = pd.read_csv("sunrise-sales-2026.csv")
sales = clean_sales("sunrise-sales-2026.csv")
print(len(raw), "rows loaded,", len(sales), "clean orders")
\`\`\`

Output:

\`\`\`text
2036 rows loaded, 2023 clean orders
\`\`\`

#### Step 2: Headline figures

\`\`\`python
total = sales["revenue"].sum()
orders = len(sales)
print(f"Revenue: ₦{total:,}")
print(f"Orders: {orders:,}")
print(f"Average order: ₦{total / orders:,.0f}   Median order: ₦{sales['revenue'].median():,.0f}")
print(f"Units sold: {sales['qty'].sum():,}")
\`\`\`

Output:

\`\`\`text
Revenue: ₦35,256,500
Orders: 2,023
Average order: ₦17,428   Median order: ₦14,000
Units sold: 5,852
\`\`\`

#### Step 3: The monthly trend

\`\`\`python
monthly = sales.set_index("date")["revenue"].resample("ME").sum()
h1, h2 = monthly.iloc[:6].sum(), monthly.iloc[6:].sum()
print(f"First half: ₦{h1:,}   Second half: ₦{h2:,}   Growth: {(h2 / h1 - 1) * 100:.0f}%")
print("Best month:", monthly.idxmax().strftime("%B"), f"₦{monthly.max():,}")
\`\`\`

Output:

\`\`\`text
First half: ₦12,054,500   Second half: ₦23,202,000   Growth: 92%
Best month: December ₦5,613,000
\`\`\`

The second half of the year brought in far more than the first. But some of that growth is simply the new branch and the new product, so separate them out:

\`\`\`python
h2_sales = sales[sales["date"] >= "2026-07-01"]
from_wuse = h2_sales.loc[h2_sales["branch"] == "Wuse", "revenue"].sum()
from_watches = h2_sales.loc[(h2_sales["product"] == "Smartwatch") & (h2_sales["branch"] != "Wuse"), "revenue"].sum()
old_business = h2 - from_wuse - from_watches
print(f"Second half without Wuse and without smartwatches elsewhere: ₦{old_business:,}")
print(f"Growth of the original business: {(old_business / h1 - 1) * 100:.0f}%")
\`\`\`

Output:

\`\`\`text
Second half without Wuse and without smartwatches elsewhere: ₦15,005,000
Growth of the original business: 24%
\`\`\`

Even without the new branch and the smartwatches, the original three branches grew by about a quarter in the second half, helped by the busy end-of-year season.

#### Step 4: Branches against their targets

\`\`\`python
targets = pd.read_csv("sunrise-targets-2026.csv")
sales["month"] = sales["date"].dt.strftime("%Y-%m")
vs = (sales.groupby(["branch", "month"], as_index=False)["revenue"].sum()
           .merge(targets, on=["branch", "month"], how="left", validate="one_to_one"))
assert vs["target"].notna().all()
vs["hit"] = vs["revenue"] >= vs["target"]

scorecard = vs.groupby("branch").agg(
    months=("month", "count"),
    months_hit=("hit", "sum"),
    revenue=("revenue", "sum"),
    target=("target", "sum"),
)
scorecard["pct_of_target"] = (scorecard["revenue"] / scorecard["target"] * 100).round(1)
scorecard.sort_values("pct_of_target", ascending=False)
\`\`\`

Output:

\`\`\`text
        months  months_hit   revenue    target  pct_of_target
branch                                                       
Wuse         6           2   5137000   4760000          107.9
Lekki       12           6   9431300   8870000          106.3
Ikeja       12           6  12288700  11570000          106.2
Yaba        12           6   8399500   8230000          102.1
\`\`\`

\`\`\`python
pct = scorecard["pct_of_target"].sort_values()

fig, ax = plt.subplots(figsize=(8, 3.5))
bars = ax.barh(pct.index, pct.values, color=BLUE, height=0.6)
ax.bar_label(bars, labels=[f"{v:.0f}%" for v in pct.values], padding=4)
ax.axvline(100, color="#333333", linewidth=1, linestyle="--")
ax.text(100, len(pct) - 0.45, " target", va="bottom", color="#333333")
ax.set_xlim(0, 125)
ax.set_title("Every branch beat its full-year target")
ax.set_xlabel("2026 revenue as % of target")
ax.grid(axis="y", visible=False)
plt.show()
\`\`\`

![Horizontal bar chart of each branch’s 2026 revenue as a percentage of its target, with a dashed line at 100 percent: all four branches are above 100 percent, from about 102 percent for Yaba to about 108 percent for Wuse.](/lesson-images/python-data-analysis/chart-target-bars.svg)

#### Step 5: Wuse and the smartwatches

\`\`\`python
h2_months = sales[sales["date"] >= "2026-07-01"].groupby("branch")["revenue"].sum() / 6
print("Average monthly revenue, July to December (₦):")
print(h2_months.round(0).sort_values(ascending=False).to_string())
\`\`\`

Output:

\`\`\`text
Average monthly revenue, July to December (₦):
branch
Ikeja    1323367.0
Lekki     909300.0
Wuse      856167.0
Yaba      778167.0
\`\`\`

From July to December, **Wuse's average month sat between Lekki's and Yaba's**, in its first six months of trading. It hit its monthly target only twice, yet beat its six-month total, thanks to a very strong December.

\`\`\`python
watches = sales[sales["product"] == "Smartwatch"]
w_monthly = watches.groupby(watches["date"].dt.strftime("%b"), sort=False)["revenue"].sum()
share = watches["revenue"].sum() / sales.loc[sales["date"] >= "2026-09-01", "revenue"].sum() * 100
print(w_monthly.to_string())
print(f"Smartwatches: ₦{watches['revenue'].sum():,} from {watches['qty'].sum()} watches, "
      f"{share:.1f}% of revenue since September")
\`\`\`

Output:

\`\`\`text
date
Sep     765000
Oct    1035000
Nov     585000
Dec    1215000
Smartwatches: ₦3,600,000 from 80 watches, 20.8% of revenue since September
\`\`\`

\`\`\`python
fig, ax = plt.subplots(figsize=(7, 3.5))
bars = ax.bar(w_monthly.index, w_monthly.values / 1e6, color=BLUE, width=0.6)
ax.bar_label(bars, labels=[f"₦{v / 1e6:.2f}m" for v in w_monthly.values], padding=3)
ax.set_title("Smartwatch revenue since the September launch")
ax.set_ylabel("Revenue (₦ millions)")
ax.set_ylim(0, w_monthly.max() / 1e6 * 1.2)      # room for the labels
ax.grid(axis="x", visible=False)
plt.show()
\`\`\`

![Bar chart of smartwatch revenue for each month from the September 2026 launch to December, in millions of naira, with the value written above each bar.](/lesson-images/python-data-analysis/chart-watch-bars.svg)

#### Step 6: Export the workbook

\`\`\`python
with pd.ExcelWriter("sunrise-2026-review.xlsx") as writer:
    scorecard.to_excel(writer, sheet_name="Branch scorecard")
    vs.to_excel(writer, sheet_name="Monthly vs target", index=False)
    monthly.rename("revenue").to_frame().to_excel(writer, sheet_name="Monthly total")
    sales.to_excel(writer, sheet_name="Clean data", index=False)
print("Saved sunrise-2026-review.xlsx")
\`\`\`

Output:

\`\`\`text
Saved sunrise-2026-review.xlsx
\`\`\`

#### Step 7: Write the findings and recommendations

Here's how Chidi's report opens. Yours should use your own words, but the numbers should match:

![Sunrise 2026 headline figures: revenue 35.3 million naira, 2,023 orders, average order 17,428 naira with a median of 14,000 naira, the best month December at 5.6 million naira, and monthly targets hit 20 times out of 42.](/lesson-images/python-data-analysis/capstone-kpis.svg)

> **Key findings.** Sunrise made **₦35,256,500** from **2,023 orders** in 2026. Revenue grew every month from July, and December was the best month at **₦5,613,000**. Ikeja is the largest branch (₦12,288,700). The new Wuse branch made ₦5,137,000 in six months, averaging about the same per month as Lekki and Yaba in the second half. Smartwatches added ₦3,600,000 (20.8% of revenue since September). Branches hit their monthly target 20 times out of 42.
>
> **Recommendations.** (1) Add Saturday staff at every branch in November and December, the busiest days of the busiest months. (2) Keep smartwatches and stock them at every branch before the next festive season, but watch the sales for a few more months before ordering large stock. (3) Wuse's start supports opening in other cities; review again after 12 months of trading.
>
> **Data quality.** The original file had 2,036 rows. We removed 6 duplicates and 7 orders with no quantity (revenue unknown), fixed 9 prices typed as text, standardised 14 branch spellings, marked 11 missing payment methods as "Unknown" and corrected one confirmed typo (40 phone cases → 4).

#### Checklist: do your numbers match?

| Check | Expected |
|---|---|
| Clean orders | 2,023 |
| Total revenue | ₦35,256,500 |
| Median order | ₦14,000 |
| Best month | December, ₦5,613,000 |
| Ikeja revenue | ₦12,288,700 |
| Months on target | 20 of 42 |
| Smartwatches sold | 80 watches, ₦3,600,000 |

If a number is different, check your cleaning steps first: most differences come from duplicates, the text prices or the typo.

#### Make it your own

- **Use different data.** Many governments and organisations publish open data as CSV files. Pick a dataset that interests you and follow the same steps: question, clean, analyse, chart, report.
- **Go further with Sunrise.** Which product grew fastest? Do some branches sell more of certain products? Does payment method change with order size?
- **Share it.** Put your notebook on GitHub (see ReactJav's Git, GitHub and Teamwork course) and link to it from your CV. A clean, well-explained analysis is a strong portfolio piece for analyst jobs. Use only data you're allowed to share, never your employer's real customer data.

#### Official pages

- [pandas: Getting started tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)
- [pandas: User guide](https://pandas.pydata.org/docs/user_guide/index.html)
- [matplotlib: Examples gallery](https://matplotlib.org/stable/gallery/index.html)
- [pandas: to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html)`,
          lecture_notes: `#### Key points
- Start from the raw file and your cleaning function, so the whole analysis can be rerun.
- Separate growth from new branches and products from growth of the existing business.
- Compare branches fairly: per month and against their own targets.
- Report findings first, each with a number, then recommendations and a data-quality note.
- Check your numbers against a checklist or a second method before sharing.

#### Words to know
- **Headline figures:** the few key numbers that summarise performance.
- **Scorecard:** a table comparing each unit (such as a branch) against its targets.
- **Recommendation:** a specific action the reader can take, supported by the data.
- **Data-quality note:** a short record of the problems found and how they were handled.`,
          duration_seconds: 10800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_pda_07_02',
          section_id: 'sec_pda_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The workflow, the commands you use most, common mistakes, practice questions and test tips.',
          implementation_tip: 'Answer the practice questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've learned the core pandas workflow that analysts use every day. This lesson brings it together for revision before the final test.

#### 1. The workflow, one more time

![The analysis cycle reviewed: question, load, clean, analyse, chart and report, then the next question starts the cycle again.](/lesson-images/python-data-analysis/review-cycle.svg)

#### 2. The commands you'll use most

| Task | Code |
|---|---|
| Load a CSV | \`pd.read_csv("file.csv", parse_dates=["date"])\` |
| First look | \`.head()\`, \`.shape\`, \`.info()\`, \`.describe()\`, \`.value_counts()\` |
| Filter rows | \`df[df["qty"] >= 5]\`, with \`&\`, \`|\`, \`~\` and brackets |
| Select | \`df.loc[rows, ["col1", "col2"]]\`, \`df.iloc[0:5]\` |
| New column | \`df["revenue"] = df["qty"] * df["unit_price"]\` |
| Change some values | \`df.loc[condition, "col"] = value\` (never chained) |
| Missing values | \`.isna().sum()\`, \`.dropna(subset=[...])\`, \`.fillna("Unknown")\` |
| Duplicates | \`.duplicated()\`, \`.drop_duplicates()\` |
| Types | \`pd.to_numeric()\`, \`.astype("int64")\`, \`pd.to_datetime(format=...)\` |
| Text | \`.str.strip()\`, \`.str.title()\`, \`.str.replace(a, b, regex=False)\` |
| Summarise | \`.groupby("col")["val"].sum()\`, \`.agg(name=("col", "func"))\` |
| Two-way table | \`.pivot_table(index=, columns=, values=, aggfunc=)\`, \`pd.crosstab()\` |
| Combine | \`.merge(other, on=, how="left", validate=)\`, \`pd.concat([...])\` |
| Time | \`.dt.month\`, \`.resample("ME").sum()\`, \`.rolling(7).mean()\` |
| Charts | \`fig, ax = plt.subplots()\`, \`ax.plot\`, \`ax.barh\`, \`ax.hist\`, \`ax.bar_label\` |
| Export | \`.to_csv(index=False)\`, \`pd.ExcelWriter\`, \`fig.savefig(dpi=200)\` |

#### 3. Common mistakes and how to avoid them

![Common pandas mistakes and their fixes: missing brackets in filters give an error; joins that multiply rows need validate= and row counts; chained assignment needs a single .loc; and text must be cleaned before filtering.](/lesson-images/python-data-analysis/common-mistakes.svg)

- **Filtering before cleaning:** "Ikeja" misses "IKEJA" and " ikeja". Clean text first and check with \`value_counts()\`.
- **Silent join errors:** compare row counts before and after, and use \`validate=\` and \`indicator=True\`.
- **Chained assignment:** \`df[cond]["col"] = x\` changes a copy. Use \`df.loc[cond, "col"] = x\`.
- **Dropping too much:** plain \`dropna()\` removes rows missing **any** value. Use \`subset=\`.
- **Unfair comparisons:** compare like with like, such as per month or against each branch's own target.
- **Misleading averages:** with a long tail, report the median too.
- **Misleading charts:** bars start at zero, one y-axis per chart, labelled units.

#### 4. Practice questions

1. A column of prices shows the dtype \`str\`. Give two ways to find the values that aren't plain numbers.
2. Write a filter for Lekki orders of at least 3 items, paid in cash.
3. What's the difference between \`.count()\` and \`.size()\` after a \`groupby\`?
4. Why might a merge make your total revenue bigger than it should be, and how do you prevent it?
5. Which resample code gives quarterly totals?
6. Name three rules for honest charts.

#### 5. About the final test

The final test has **30 multiple-choice questions** and a **45-minute** time limit. You need **70% (21 correct)** to pass. Questions come from every module, and many show a short piece of pandas code and ask what it does or what's wrong with it. Read each option carefully: several often look similar.

Before you start, answer the six practice questions above without notes, and re-read the **Key points** at the end of any lesson you found hard.

#### 6. Where to go next

- [SQL for Beginners](/courses/sql-for-beginners): many companies keep their data in databases, and pandas can read SQL results with \`pd.read_sql()\`.
- [Machine Learning Essentials](/courses/machine-learning-essentials): use your pandas skills to prepare data for predictions.
- [Data Analysis with AI](/courses/data-analysis-with-ai): statistics traps, dashboards and decision memos.
- The [Data Analyst career path](/career-paths/data-analyst): the full set of courses for analyst jobs.

Well done for reaching the end. When you're ready, take the final test.`,
          lecture_notes: `#### Key points
- The workflow: question, load, check and clean, analyse, chart, report.
- Clean before you filter or group; check joins with validate= and row counts; never use chained assignment.
- Compare fairly, report medians for long-tailed data and follow the honest-chart rules.
- The final test has 30 questions in 45 minutes; 21 correct answers pass.

#### Words to know
- **pandas:** Python’s main library for tables of data.
- **Cleaning:** fixing duplicates, missing values, types, text and impossible values.
- **groupby:** split rows into groups, calculate, combine.
- **merge:** join two tables on a shared key.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
