import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** SQL Level 2: Intermediate Queries and Analysis. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const SQL_LEVEL2_COURSE: Course = {
  id: 'crs_sql_level2_68',
  instructor_id: 'usr_instructor_001',
  title: 'SQL Level 2: Intermediate Queries and Analysis',
  slug: 'sql-level-2',
  description: 'Take your SQL beyond the basics. Read and write longer queries with confidence; handle NULLs properly; pivot data with conditional aggregation; use window functions for rankings, top-N per group, running totals, moving averages and month-on-month growth; master self-joins, anti-joins, set operations and gap-free reports; break problems into chained and recursive CTEs; analyse customers with cohorts, retention and RFM scores; design sound tables with keys and constraints; speed queries up with indexes and query plans; change data safely with transactions and upserts; and use SQL from Python and with AI helpers without opening security holes. You practise on a year of made-up bookshop data in free tools. Ends with a capstone business review and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Answer the harder business questions in SQL yourself: rankings, trends, retention and clean, fast, safe queries.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Window Functions',
    'Running Totals & Growth',
    'Advanced Joins & Set Operations',
    'Chained & Recursive CTEs',
    'Cohort & Retention Analysis',
    'Keys, Constraints & Design',
    'Indexes & Query Plans',
    'Transactions & Safe Changes',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/sql-level-2.svg',
  is_published: true,
  created_at: '2027-01-06T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_sql_level2_68',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_s2_00',
      course_id: 'crs_sql_level2_68',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_s2_00_00',
          section_id: 'sec_s2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Harbour Lane 2026 database, what you need, quizzes and the final test.',
          implementation_tip: 'Download and run the practice database before Module 1.',
          content: `### Welcome to SQL Level 2

In [SQL for Beginners](/courses/sql-for-beginners) you learned to ask a database questions: SELECT, WHERE, ORDER BY, GROUP BY, JOIN, subqueries and simple CTEs. That's enough for most everyday lookups. **Level 2** is about the questions businesses actually ask next: *Which three books sell best in each branch? Is December really better than November, and by how much? How many January customers came back? Why is this query slow? How do I change hundreds of rows without breaking anything?*

![From Level 1 to Level 2: totals per group become rankings and running totals; joining two tables becomes self-joins, anti-joins and complete reports; one query becomes step-by-step CTEs; and "it works" becomes "it is correct, fast and safe".](/lesson-images/sql-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Read and write **long queries** with confidence, knowing the order a database actually runs each part.
- Handle **NULLs** correctly with COALESCE, NULLIF and safe comparisons, and turn rows into columns with **conditional aggregation**.
- Use **window functions**: ROW_NUMBER, RANK, DENSE_RANK, NTILE, running totals, moving averages, LAG and LEAD.
- Use **self-joins**, **anti-joins**, **EXISTS**, **UNION**, **INTERSECT** and **EXCEPT**, and build reports with no missing months.
- Break hard problems into **chained CTEs**, and walk hierarchies and calendars with **recursive CTEs**.
- Analyse customers with **cohorts**, **retention** and **RFM** scores.
- Design sound tables with **keys** and **constraints**, and know when a design is causing your problems.
- Create **views** and **indexes**, and read a **query plan** to see why a query is slow.
- Change data safely with **transactions**, **upserts** and **RETURNING**.
- Use SQL from **Python**, protect against **SQL injection**, and use **AI helpers** without trusting them blindly.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. SQL for Beginners or the same basics |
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

**What you should know first.** You should be comfortable with SELECT, WHERE, ORDER BY, LIMIT, COUNT and SUM, GROUP BY and HAVING, INNER and LEFT JOIN, simple subqueries and a basic WITH clause, as taught in [SQL for Beginners](/courses/sql-for-beginners). If any of those feel shaky, revise them first; this course builds straight on top.

**A running example.** In Level 1 you used a small database for **Harbour Lane Books**, a made-up bookshop in Accra. It has grown. In 2026 it opened a fourth branch, **Kumasi Adum**, in July; it now records which member of staff served each order; and it tracks **returns** and **stock**. You'll play the shop's analyst, preparing the **2026 business review** for the owner, *Adwoa Mensah*.

| Table | What's in it |
|---|---|
| \`branches\` | The 4 branches and when each opened |
| \`staff\` | 11 staff, each with a role and the manager they report to |
| \`books\` | 12 books with genre, selling price and cost |
| \`customers\` | 24 customers and the date each joined |
| \`orders\` | 146 orders from January to December 2026, with branch, staff member and status |
| \`order_items\` | 279 order lines: which book, how many, at what price |
| \`returns\` | 9 returned books, with the reason |
| \`stock\` | How many copies of each book each branch has on hand |

Download the practice database here: [harbour-lane-books-2026.sql](/course-files/sql-level-2/harbour-lane-books-2026.sql). All names and numbers are made up, and amounts are in Ghana cedis (GH₵).

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Reading and shaping data** | The bigger database and how queries run; NULLs, CASE and conditional aggregation | About 2 hours 30 minutes |
| **2. Window functions** | Rankings and top-N per group; running totals, moving averages, LAG and LEAD | About 2 hours 30 minutes |
| **3. Combining data** | Self-joins, anti-joins and EXISTS; set operations and gap-free reports | About 2 hours 30 minutes |
| **4. Step-by-step analysis** | Chained and recursive CTEs; cohorts, retention and RFM | About 2 hours 30 minutes |
| **5. Design and speed** | Keys, constraints and good table design; views, indexes and query plans | About 2 hours 30 minutes |
| **6. Changing data and real work** | Transactions, upserts and RETURNING; SQL from Python, security and AI | About 2 hours 30 minutes |
| **7. Capstone and final test** | The 2026 business review, then revision | About 3 hours |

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

- **A SQL tool that runs SQLite.** [SQLite Online](https://sqliteonline.com/) works in your web browser with nothing to install; [DB Browser for SQLite](https://sqlitebrowser.org/) is a free desktop app. Open the practice file, copy everything, paste it into the tool and run it once. That creates all eight tables.
- **A computer** is best. Phones are fine for reading, but awkward for writing queries.
- **Optional:** Python 3 for one section of Module 6. It's free from python.org, and the lesson shows the few lines you need.

> **Changes often (last checked December 2026).** Browser tools sometimes change their layout or menus. For the current details, see [SQLite Online](https://sqliteonline.com/).

**Why SQLite?** It's free, needs no setup and follows standard SQL closely. Everything in this course also works in PostgreSQL, and nearly all of it in MySQL and SQL Server. Where they differ, Module 6 shows the differences side by side.

> **Free route:** Everything in this course is free: SQLite Online or DB Browser for SQLite, the practice database, and the official documentation linked in each lesson.

#### 6. Related ReactJav courses

- [SQL for Beginners](/courses/sql-for-beginners): Level 1, if you need a refresher.
- [Python for Data Analysis](/courses/python-for-data-analysis): analyse query results with pandas and charts.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): turn your queries into live dashboards.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): use SQL inside a real web application.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 covers the questions that come after totals: rankings, trends, who never ordered, retention, slow queries and safe changes.
- You need the Level 1 skills first: SELECT, WHERE, GROUP BY, HAVING, INNER and LEFT JOIN, subqueries and simple WITH clauses.
- The running example is Harbour Lane Books' 2026 business review, with four branches, staff, returns and stock.
- Everything runs free in SQLite Online or DB Browser for SQLite, and almost all of it works in PostgreSQL, MySQL and SQL Server too.

#### Words to know
- **Analyst:** someone who turns data into answers that help people decide.
- **Business review:** a summary of how a business did over a period, with the numbers behind it.
- **SQLite:** a small, free database engine that keeps a whole database in one file.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_s2_00_01',
          section_id: 'sec_s2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_pre_1',
              lesson_id: 'les_s2_00_01',
              question: 'What does a window function add that GROUP BY does not?',
              options: [
                'A faster way to join two tables without any keys',
                'A chart drawn automatically from the result rows',
                'A way to remove duplicate rows from every table you query',
                'A calculation across rows while keeping every row',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_s2_pre_2',
              lesson_id: 'les_s2_00_01',
              question: 'Which function returns the first value that is not NULL?',
              options: [
                'FIRST',
                'COALESCE',
                'NULLIF',
                'ISNULL_FIRST',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_s2_pre_3',
              lesson_id: 'les_s2_00_01',
              question: 'What does LAG(revenue) give you in each row?',
              options: [
                'The revenue from the previous row in the window',
                'The revenue of the slowest-selling month in the table',
                'The revenue rounded down to the nearest whole number',
                'The total revenue of every row in the whole window',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_s2_pre_4',
              lesson_id: 'les_s2_00_01',
              question: 'An anti-join finds:',
              options: [
                'Rows that are sorted backwards by their primary key',
                'Rows that have a matching row in both of the tables',
                'Rows in one table with no match in another',
                'Every possible pairing of rows from the two tables',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_s2_pre_5',
              lesson_id: 'les_s2_00_01',
              question: 'A recursive CTE is useful for:',
              options: [
                'Walking a hierarchy such as an org chart',
                'Encrypting the database so nobody else can read it',
                'Emailing query results to a list of people each day',
                'Drawing charts of query results inside the SQL tool',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_s2_pre_6',
              lesson_id: 'les_s2_00_01',
              question: 'What is an index mainly for?',
              options: [
                'Making an automatic backup copy of the table every night',
                'Hiding sensitive columns from users who should not see them',
                'Finding rows faster without reading the whole table',
                'Checking the spelling of words stored in text columns',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_s2_pre_7',
              lesson_id: 'les_s2_00_01',
              question: 'What does ROLLBACK do inside a transaction?',
              options: [
                'Saves every change permanently so it can never be undone',
                'Sorts the changed rows back into their original order',
                'Deletes the whole database file and starts a new empty one',
                'Undoes the changes made since the transaction began',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_s2_pre_8',
              lesson_id: 'les_s2_00_01',
              question: 'What is the safest way to put a user’s input into a SQL query from code?',
              options: [
                'Convert the input to capital letters before adding it to the SQL',
                'Use a parameterised query with placeholders',
                'Ask the user to type carefully and avoid any special characters',
                'Join the text straight into the SQL string before running it',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_01',
      course_id: 'crs_sql_level2_68',
      title: 'Module 1: Reading and shaping data',
      position: 2,
      lessons: [
        {
          id: 'les_s2_01_01',
          section_id: 'sec_s2_01',
          title: '1.1 The bigger bookshop database and reading long queries',
          type: 'article',
          summary: 'Loading the database, the eight tables, the order a query runs in, grain, and readable formatting.',
          implementation_tip: 'Ask: what does one row mean after the joins?',
          content: `### The bigger bookshop database and reading long queries

Level 2 queries are longer. Before writing them, you need two things: the new database loaded and understood, and a reliable way to **read** a long query, including ones written by colleagues or by an AI helper.

#### 1. Load the practice database

1. Download [harbour-lane-books-2026.sql](/course-files/sql-level-2/harbour-lane-books-2026.sql) and open it in any text editor.
2. Open [SQLite Online](https://sqliteonline.com/) (check **SQLite** is selected) or DB Browser for SQLite.
3. Paste the whole file into the SQL editor and run it once. It starts by dropping any old tables with the same names, so it's safe to run again.
4. Check it worked:

\`\`\`sql
SELECT 'orders' AS table_name, COUNT(*) AS row_count FROM orders
UNION ALL SELECT 'order_items', COUNT(*) FROM order_items
UNION ALL SELECT 'customers', COUNT(*) FROM customers
UNION ALL SELECT 'returns', COUNT(*) FROM returns;
\`\`\`

Result:

| table_name | row_count |
|---|---|
| orders | 146 |
| order_items | 279 |
| customers | 24 |
| returns | 9 |

If your numbers match, you're ready.

#### 2. A tour of the tables

![The Harbour Lane Books 2026 database: orders sit in the middle, linked to customers, branches and staff; order_items link each order to books; returns point back to an order and a book; stock records copies of each book in each branch; and each staff member points to their manager.](/lesson-images/sql-level-2/schema.svg)

Three things are new compared with Level 1:

- **\`staff.manager_id\`** points to another row in the *same* table. That's how an organisation chart is stored. You'll use it in Modules 3 and 4.
- **\`order_items.unit_price\`** is the price actually charged. In November, Fiction books by Abena Mensah were 10% off, so this can differ from \`books.price\`. Always use \`unit_price\` for revenue.
- **\`orders.status\`** is \`completed\`, \`cancelled\` or \`pending\`. In this course, **revenue means completed orders only**: 136 of the 146 orders.

#### 3. The order a query really runs in

You *write* a query starting with SELECT, but the database *runs* it in a different order. Knowing that order explains most confusing errors.

![The order a query is processed: FROM and JOIN, then WHERE, then GROUP BY, then HAVING, then SELECT, then ORDER BY, then LIMIT.](/lesson-images/sql-level-2/logical-order.svg)

This explains three classic puzzles:

| Puzzle | Why |
|---|---|
| You can't use a SELECT alias in WHERE | WHERE runs before SELECT, so the alias doesn't exist yet |
| You can't use SUM() in WHERE | Groups don't exist until GROUP BY; filter totals with HAVING |
| You *can* use a SELECT alias in ORDER BY | ORDER BY runs after SELECT |

SQLite is relaxed and allows a SELECT alias in WHERE and HAVING; PostgreSQL and SQL Server don't. Write queries that would work everywhere and you'll never be caught out.

#### 4. Reading a long query: a method

Take this query:

\`\`\`sql
SELECT b.name AS branch,
       COUNT(*) AS orders,
       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue
FROM orders AS o
JOIN branches AS b ON b.branch_id = o.branch_id
JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY b.name
HAVING COUNT(*) > 20
ORDER BY revenue DESC
LIMIT 3;
\`\`\`

Result:

| branch | orders | revenue |
|---|---|---|
| Osu | 102 | 14,701.50 |
| East Legon | 97 | 14,513.00 |
| Tema Harbour | 32 | 5,206.00 |

Read it in processing order, not top to bottom:

1. **FROM / JOIN:** orders, with their branch and their order lines. One row per *order line*, not per order.
2. **WHERE:** completed orders only.
3. **GROUP BY:** one group per branch.
4. **HAVING:** branches with more than 20 rows in the group.
5. **SELECT:** branch name, a count and revenue.
6. **ORDER BY / LIMIT:** highest revenue first, top 3.

Step 1 reveals a bug. Because the join to \`order_items\` makes one row per order line, **\`COUNT(*)\` counts order lines, not orders**. The column is labelled \`orders\`, but Osu had 52 completed orders, not the number shown. The fix is \`COUNT(DISTINCT o.order_id)\`. Always ask: *what does one row mean after the joins?* This is called the **grain** of the result.

#### 5. Habits that make long queries readable

- **Short, meaningful aliases:** \`o\` for orders, \`oi\` for order_items, \`b\` for branches. Write \`AS\` so the alias stands out.
- **Prefix every column** with its table alias once there's a join: \`o.order_date\`, not \`order_date\`.
- **One clause per line**, and one column per line when there are many.
- **Comments:** \`-- like this\` for one line, or \`/* like this */\` across lines. Explain *why*, not *what*.
- **Name results** in business words: \`revenue\`, \`orders\`, \`avg_order_value\`.

Here's a well-formatted query you'll build on all course: the revenue of each completed order.

\`\`\`sql
SELECT o.order_id, o.order_date, b.name AS branch,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders AS o
JOIN branches AS b ON b.branch_id = o.branch_id
JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY o.order_id
ORDER BY o.order_date
LIMIT 5;
\`\`\`

Result:

| order_id | order_date | branch | revenue |
|---|---|---|---|
| 1001 | 2026-01-01 | Tema Harbour | 205.00 |
| 1002 | 2026-01-03 | East Legon | 345.00 |
| 1003 | 2026-01-04 | East Legon | 200.00 |
| 1004 | 2026-01-11 | Osu | 220.00 |
| 1005 | 2026-01-13 | East Legon | 250.00 |

Completed revenue for the whole year is **GH₵38,984.50**.

#### 6. Your turn

1. Fix the bug in section 4 with \`COUNT(DISTINCT o.order_id)\`. Osu should show **52** orders.
2. Write a query that lists each branch with the number of staff who work there (hint: LEFT JOIN from branches to staff). The owner and operations manager have no branch.
3. Count the orders in each status. You should get 136 completed, 7 cancelled and 3 pending.

#### 7. Learn more

- [SQLite: the SELECT statement](https://www.sqlite.org/lang_select.html)
- [SQLite Online](https://sqliteonline.com/): browser tool
- [DB Browser for SQLite](https://sqlitebrowser.org/): desktop app
- [PostgreSQL: joins between tables](https://www.postgresql.org/docs/current/tutorial-join.html)`,
          lecture_notes: `#### Key points
- Load the practice file once; it creates eight tables, including staff (with manager_id), returns and stock.
- Revenue means completed orders only, using order_items.unit_price: GH₵38,984.50 for 2026.
- Queries run in the order FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.
- Always know the grain: what one row means after the joins. Joining order lines makes COUNT(*) count lines, not orders.
- Use aliases, prefix columns, one clause per line, and comment the why.

#### Words to know
- **Grain:** what one row of a result represents, such as one order or one order line.
- **Alias:** a short name for a table or column, given with AS.
- **Self-reference:** a column that points to another row in the same table, like manager_id.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_s2_01_02',
          section_id: 'sec_s2_01',
          title: '1.2 NULLs, CASE and conditional aggregation',
          type: 'article',
          summary: 'NULL logic, COALESCE, NULLIF, the NOT IN trap, CASE buckets and turning rows into columns.',
          implementation_tip: 'Never write = NULL; write IS NULL.',
          content: `### NULLs, CASE and conditional aggregation

Real data has gaps, and real reports need rows turned into columns. This lesson covers both: handling **NULL** properly, and **conditional aggregation**, one of the most useful tricks in SQL.

#### 1. NULL means "unknown"

NULL isn't zero or an empty string. It means *we don't know*. So any comparison with NULL gives an unknown answer, which WHERE treats as false:

| Expression | Result |
|---|---|
| \`email = NULL\` | NULL (unknown), so no rows match. Always wrong. |
| \`email IS NULL\` | true for missing emails |
| \`NULL + 5\` | NULL |
| \`COUNT(email)\` | counts only non-NULL emails |
| \`COUNT(*)\` | counts every row |

\`\`\`sql
SELECT COUNT(*) AS customers, COUNT(email) AS with_email,
       COUNT(*) - COUNT(email) AS missing_email
FROM customers;
\`\`\`

Result:

| customers | with_email | missing_email |
|---|---|---|
| 24 | 19 | 5 |

#### 2. COALESCE: a fallback value

\`COALESCE(a, b, c)\` returns the first value that isn't NULL. Use it to show something readable instead of a gap:

\`\`\`sql
SELECT name, COALESCE(email, 'no email on file') AS contact
FROM customers
WHERE city = 'Tema';
\`\`\`

Result:

| name | contact |
|---|---|
| Ama Darko | ama@example.com |
| Kwesi Arthur | no email on file |
| Adjoa Kyei | adjoa@example.com |
| Kobby Osei | kobby@example.com |
| Ekow Mends | ekow@example.com |
| Elikem Tay | elikem@example.com |

It's also how you turn a missing total into zero after a LEFT JOIN. That matters in Module 3, where branches or months with no sales must show 0, not a blank.

#### 3. NULLIF: avoiding division by zero

\`NULLIF(a, b)\` returns NULL when a equals b, otherwise a. Its main use is safe division: \`x / NULLIF(y, 0)\` gives NULL instead of an error or a misleading number when y is 0.

\`\`\`sql
SELECT b.name AS branch,
       COUNT(r.return_id) AS returns,
       COUNT(DISTINCT o.order_id) AS orders,
       ROUND(100.0 * COUNT(r.return_id) / NULLIF(COUNT(DISTINCT o.order_id), 0), 1) AS return_rate_pct
FROM branches AS b
LEFT JOIN orders AS o ON o.branch_id = b.branch_id AND o.status = 'completed'
LEFT JOIN returns AS r ON r.order_id = o.order_id
GROUP BY b.name
ORDER BY b.name;
\`\`\`

Result:

| branch | returns | orders | return_rate_pct |
|---|---|---|---|
| East Legon | 1 | 49 | 2.00 |
| Kumasi Adum | 2 | 19 | 10.50 |
| Osu | 3 | 52 | 5.80 |
| Tema Harbour | 3 | 16 | 18.80 |

Two details to notice. The \`o.status = 'completed'\` condition sits in the **ON** clause, not in WHERE, so branches are kept even if they had no completed orders. And \`100.0\` (not \`100\`) forces decimal division; in SQLite and SQL Server, \`3 / 52\` with whole numbers gives 0.

#### 4. The NOT IN trap

This looks reasonable: *customers whose email is not in a list of bounced emails.* But if the list contains a single NULL, **NOT IN returns no rows at all**, because "x is not equal to unknown" is itself unknown.

\`\`\`sql
SELECT COUNT(*) AS customers_found
FROM customers
WHERE email NOT IN ('kofi@example.com', NULL);
\`\`\`

Result:

| customers_found |
|---|
| 0 |

Zero, even though most customers clearly aren't Kofi. Use \`NOT EXISTS\` (Module 3) or filter NULLs out of the list. To compare two values where either could be NULL, SQLite and PostgreSQL offer \`a IS NOT b\` / \`a IS DISTINCT FROM b\`, which treats two NULLs as equal.

![An animated table of three comparisons. Kofi’s email equals kofi@example.com: true, row kept. Esi’s email is NULL, compared with kofi@example.com: unknown, row dropped. Ama’s email does not equal it: true for not-equal, row kept, unless the list contains a NULL.](/lesson-images/sql-level-2/null-logic.svg)

#### 5. CASE: labels and buckets

You met CASE in Level 1. A reminder, with order-size buckets:

\`\`\`sql
SELECT CASE
         WHEN revenue >= 400 THEN 'Large'
         WHEN revenue >= 150 THEN 'Medium'
         ELSE 'Small'
       END AS order_size,
       COUNT(*) AS orders,
       ROUND(SUM(revenue), 2) AS revenue
FROM (SELECT o.order_id, o.order_date, o.branch_id, o.customer_id, o.staff_id,
             SUM(oi.quantity * oi.unit_price) AS revenue
      FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
      WHERE o.status = 'completed'
      GROUP BY o.order_id) AS s
GROUP BY order_size
ORDER BY MIN(revenue);
\`\`\`

Result:

| order_size | orders | revenue |
|---|---|---|
| Small | 29 | 2,691.00 |
| Medium | 73 | 18,848.50 |
| Large | 34 | 17,445.00 |

CASE checks conditions **in order** and stops at the first true one, so put the biggest threshold first.

#### 6. Conditional aggregation: rows into columns

The owner wants **one row per branch** and **one column per quarter**. Put a CASE *inside* SUM: only the rows that match add their revenue; the rest add 0.

\`\`\`sql
SELECT b.name AS branch,
       ROUND(SUM(CASE WHEN s.order_date < '2026-04-01' THEN s.revenue ELSE 0 END), 2) AS q1,
       ROUND(SUM(CASE WHEN s.order_date >= '2026-04-01' AND s.order_date < '2026-07-01' THEN s.revenue ELSE 0 END), 2) AS q2,
       ROUND(SUM(CASE WHEN s.order_date >= '2026-07-01' AND s.order_date < '2026-10-01' THEN s.revenue ELSE 0 END), 2) AS q3,
       ROUND(SUM(CASE WHEN s.order_date >= '2026-10-01' THEN s.revenue ELSE 0 END), 2) AS q4
FROM (SELECT o.order_id, o.order_date, o.branch_id,
             SUM(oi.quantity * oi.unit_price) AS revenue
      FROM orders AS o JOIN order_items AS oi ON oi.order_id = o.order_id
      WHERE o.status = 'completed'
      GROUP BY o.order_id) AS s
JOIN branches AS b ON b.branch_id = s.branch_id
GROUP BY b.name
ORDER BY b.branch_id;
\`\`\`

Result:

| branch | q1 | q2 | q3 | q4 |
|---|---|---|---|---|
| Osu | 3,665.00 | 3,425.00 | 2,560.00 | 5,051.50 |
| East Legon | 3,120.00 | 3,960.00 | 3,615.00 | 3,818.00 |
| Tema Harbour | 415.00 | 555.00 | 2,470.00 | 1,766.00 |
| Kumasi Adum | 0.00 | 0.00 | 2,195.00 | 2,369.00 |

Kumasi Adum shows 0 for Q1 and Q2 because it opened in July: a true zero, not a gap. This pattern works in every database. Spreadsheet users will recognise it as a pivot table written in SQL.

![An animated table showing conditional aggregation: order rows for Osu in different quarters feed into separate Q1, Q2, Q3 and Q4 columns, because each CASE lets only its own quarter through.](/lesson-images/sql-level-2/conditional-agg.svg)

**A shorter form.** SQLite (3.30 and later) and PostgreSQL also support the standard **FILTER** clause: \`SUM(revenue) FILTER (WHERE order_date < '2026-04-01')\`. It reads more clearly, but MySQL and SQL Server don't have it, so CASE is the version to know.

#### 7. Your turn

1. List customers with their email, showing \`'no email on file'\` where it's missing. There are **5** of them.
2. Build a table with one row per **genre** and columns \`completed_qty\` and \`cancelled_qty\` using conditional aggregation on \`orders.status\`.
3. Work out each branch's average order value as revenue divided by orders, using NULLIF to protect the division.

#### 8. Learn more

- [SQLite: NULL handling](https://www.sqlite.org/nulls.html)
- [SQLite: core functions (coalesce, nullif, iif)](https://www.sqlite.org/lang_corefunc.html)
- [SQLite: aggregate functions and the FILTER clause](https://www.sqlite.org/lang_aggfunc.html)
- [PostgreSQL: conditional expressions (CASE, COALESCE, NULLIF)](https://www.postgresql.org/docs/current/functions-conditional.html)
- [SQLite: expressions, including IS and IS NOT](https://www.sqlite.org/lang_expr.html)`,
          lecture_notes: `#### Key points
- NULL means unknown. Use IS NULL, never = NULL; COUNT(column) skips NULLs.
- COALESCE gives a fallback; NULLIF(y, 0) makes division safe.
- NOT IN returns nothing if the list contains a NULL; prefer NOT EXISTS.
- Put conditions for the right-hand table of a LEFT JOIN in ON, not WHERE, to keep unmatched rows.
- SUM(CASE WHEN … THEN value ELSE 0 END) turns rows into columns: conditional aggregation.

#### Words to know
- **Three-valued logic:** SQL comparisons can be TRUE, FALSE or UNKNOWN.
- **Conditional aggregation:** an aggregate with a CASE inside, so only some rows count.
- **Integer division:** dividing whole numbers, which drops the decimals in some databases.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_s2_01_03',
          section_id: 'sec_s2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of query order, grain, NULLs and conditional aggregation.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_01',
              lesson_id: 'les_s2_01_03',
              question: 'Why can’t you use SUM(revenue) inside a WHERE clause?',
              options: [
                'SUM needs a LIMIT clause before it can be used',
                'WHERE runs before the groups are formed',
                'SUM is only allowed inside an ORDER BY clause',
                'WHERE is not allowed to use any functions at all',
              ],
              position: 1,
            },
            {
              id: 'q_s2_02',
              lesson_id: 'les_s2_01_03',
              question: 'After joining orders to order_items, what does COUNT(*) count?',
              options: [
                'Customers, because COUNT(*) counts the people who bought',
                'Orders, because a join removes any repeated order rows',
                'Books in the catalogue, whether or not they were sold',
                'Order lines, because there is one row per line',
              ],
              position: 2,
            },
            {
              id: 'q_s2_03',
              lesson_id: 'les_s2_01_03',
              question: 'Which condition finds customers with no email?',
              options: [
                'email == 0 OR email = FALSE',
                'email = NULL',
                'email IS NULL',
                'email = \'NULL\' OR email = \'\'',
              ],
              position: 3,
            },
            {
              id: 'q_s2_04',
              lesson_id: 'les_s2_01_03',
              question: 'What does NULLIF(orders, 0) return when orders is 0?',
              options: [
                'The number 1, so the division returns the original value',
                'NULL, so a division by it gives NULL instead of an error',
                '0, so any division by it simply returns zero as the answer',
                'An error message that stops the whole query from running',
              ],
              position: 4,
            },
            {
              id: 'q_s2_05',
              lesson_id: 'les_s2_01_03',
              question: 'Why can WHERE email NOT IN (\'a@x.com\', NULL) return no rows?',
              options: [
                'The list must contain at least three values to work at all',
                'NOT IN only works with lists of numbers, never with text',
                'Email columns cannot be compared with text values in SQL',
                'Comparing with NULL gives UNKNOWN, so no row passes',
              ],
              position: 5,
            },
            {
              id: 'q_s2_06',
              lesson_id: 'les_s2_01_03',
              question: 'In a LEFT JOIN, where should a condition on the right-hand table go to keep unmatched left rows?',
              options: [
                'In the ON clause',
                'In the WHERE clause',
                'In ORDER BY',
                'In the SELECT list',
              ],
              position: 6,
            },
            {
              id: 'q_s2_07',
              lesson_id: 'les_s2_01_03',
              question: 'What does SUM(CASE WHEN month = 3 THEN revenue ELSE 0 END) give?',
              options: [
                'The revenue for month 3 only, in its own column',
                'An error, because CASE is not allowed inside SUM at all',
                'The number of rows in month 3, rather than their revenue',
                'The revenue for every month except month 3 added together',
              ],
              position: 7,
            },
            {
              id: 'q_s2_08',
              lesson_id: 'les_s2_01_03',
              question: 'Why write 100.0 * returns / orders rather than 100 * returns / orders in SQLite?',
              options: [
                'To round the final answer to exactly one decimal place',
                'To make the query run faster on large tables of orders',
                'To force decimal division instead of whole-number division',
                'Because 100 on its own is a reserved word in SQLite queries',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_02',
      course_id: 'crs_sql_level2_68',
      title: 'Module 2: Window functions',
      position: 3,
      lessons: [
        {
          id: 'les_s2_02_01',
          section_id: 'sec_s2_02',
          title: '2.1 Window functions: rankings and top-N per group',
          type: 'article',
          summary: 'OVER and PARTITION BY, share of total, ROW_NUMBER, RANK, DENSE_RANK, top-N per group and NTILE.',
          implementation_tip: 'Rank in a CTE, then filter outside it.',
          content: `### Window functions: rankings and top-N per group

**Window functions** are the biggest step up in this course. They let each row see other rows, to rank it, compare it or total it, **without collapsing the rows** the way GROUP BY does.

#### 1. GROUP BY versus a window

![GROUP BY collapses many rows into one row per group; a window function keeps every row and adds a new column calculated from the rows around it.](/lesson-images/sql-level-2/group-vs-window.svg)

Here each book keeps its own row, and gains the **total for its genre** alongside:

\`\`\`sql
SELECT title, genre, price,
       COUNT(*) OVER (PARTITION BY genre) AS books_in_genre,
       ROUND(AVG(price) OVER (PARTITION BY genre), 2) AS genre_avg_price
FROM books
ORDER BY genre, price DESC;
\`\`\`

Result:

| title | genre | price | books_in_genre | genre_avg_price |
|---|---|---|---|---|
| Start Your Own Business | Business | 110.00 | 2 | 102.50 |
| Money Basics | Business | 95.00 | 2 | 102.50 |
| Market Day Maths | Children | 55.00 | 2 | 50.00 |
| Little Lion Learns to Swim | Children | 45.00 | 2 | 50.00 |
| Cooking with Grandma | Cookery | 120.00 | 2 | 105.00 |
| Jollof Wars | Cookery | 90.00 | 2 | 105.00 |
| The River Between Us | Fiction | 85.00 | 3 | 71.67 |
| Stars Over Kumasi | Fiction | 70.00 | 3 | 71.67 |
| The Quiet Garden | Fiction | 60.00 | 3 | 71.67 |
| Poems for the Rainy Season | Poetry | 65.00 | 1 | 65.00 |
| Code for Everyone | Technology | 150.00 | 2 | 140.00 |
| Data Made Simple | Technology | 130.00 | 2 | 140.00 |

The parts of a window function:

- **\`OVER (...)\`** makes it a window function.
- **\`PARTITION BY genre\`** splits the rows into groups. Each row only "sees" its own genre. Leave it out and the window is the whole result.
- **\`ORDER BY\`** inside OVER (used below) sets the order within each partition. It's separate from the query's final ORDER BY.

#### 2. Share of the total

Divide each row by a window total to get its share. An empty \`OVER ()\` means "all rows":

\`\`\`sql
SELECT b.name AS branch,
       ROUND(SUM(s.revenue), 2) AS revenue,
       ROUND(100.0 * SUM(s.revenue) / SUM(SUM(s.revenue)) OVER (), 1) AS pct_of_total
FROM (SELECT o.order_id, o.order_date, o.branch_id, o.customer_id, o.staff_id,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY o.order_id) AS s
JOIN branches AS b ON b.branch_id = s.branch_id
GROUP BY b.name
ORDER BY revenue DESC;
\`\`\`

Result:

| branch | revenue | pct_of_total |
|---|---|---|
| Osu | 14,701.50 | 37.70 |
| East Legon | 14,513.00 | 37.20 |
| Tema Harbour | 5,206.00 | 13.40 |
| Kumasi Adum | 4,564.00 | 11.70 |

\`SUM(SUM(s.revenue)) OVER ()\` looks odd but is common: the inner SUM is the GROUP BY total for each branch; the outer SUM ... OVER () adds those branch totals across all rows. Window functions run **after** GROUP BY, so they can use grouped results.

#### 3. Three ways to rank

| Function | Ties | Example: copies 77, 54, 48, 48, 45 |
|---|---|---|
| \`ROW_NUMBER()\` | Always 1, 2, 3, 4… (ties broken arbitrarily unless you add a tie-breaker) | 1, 2, 3, 4, 5 |
| \`RANK()\` | Ties share a rank, then it skips | 1, 2, 3, 3, 5 |
| \`DENSE_RANK()\` | Ties share a rank, no gaps | 1, 2, 3, 3, 4 |

\`\`\`sql
SELECT bk.title, SUM(oi.quantity) AS copies,
       ROW_NUMBER() OVER (ORDER BY SUM(oi.quantity) DESC, bk.title) AS row_num,
       RANK()       OVER (ORDER BY SUM(oi.quantity) DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY SUM(oi.quantity) DESC) AS dense_rnk
FROM order_items AS oi
JOIN orders AS o ON o.order_id = oi.order_id
JOIN books AS bk ON bk.book_id = oi.book_id
WHERE o.status = 'completed'
GROUP BY bk.title
ORDER BY copies DESC
LIMIT 6;
\`\`\`

Result:

| title | copies | row_num | rnk | dense_rnk |
|---|---|---|---|---|
| Little Lion Learns to Swim | 77 | 1 | 1 | 1 |
| Market Day Maths | 54 | 2 | 2 | 2 |
| Stars Over Kumasi | 48 | 3 | 3 | 3 |
| The River Between Us | 48 | 4 | 3 | 3 |
| Code for Everyone | 45 | 5 | 5 | 4 |
| Cooking with Grandma | 42 | 6 | 6 | 5 |

*The River Between Us* and *Stars Over Kumasi* both sold 48 copies. RANK gives both 3 and skips to 5; DENSE_RANK gives both 3 and continues with 4. Notice the tie-breaker \`bk.title\` in ROW_NUMBER: without it, which of the tied books comes first could change from run to run.

#### 4. Top-N per group: the classic pattern

*"The three best-selling books in each branch"* can't be done with LIMIT, because LIMIT applies to the whole result. Instead: rank within each branch, then filter. You can't use a window function in WHERE (it runs before windows are calculated), so wrap it in a CTE:

\`\`\`sql
WITH book_sales AS (
  SELECT b.name AS branch, bk.title,
         SUM(oi.quantity) AS copies
  FROM orders AS o
  JOIN branches AS b ON b.branch_id = o.branch_id
  JOIN order_items AS oi ON oi.order_id = o.order_id
  JOIN books AS bk ON bk.book_id = oi.book_id
  WHERE o.status = 'completed'
  GROUP BY b.name, bk.title
),
ranked AS (
  SELECT branch, title, copies,
         ROW_NUMBER() OVER (PARTITION BY branch ORDER BY copies DESC, title) AS rn
  FROM book_sales
)
SELECT branch, rn AS position, title, copies
FROM ranked
WHERE rn <= 3
ORDER BY branch, rn;
\`\`\`

Result:

| branch | position | title | copies |
|---|---|---|---|
| East Legon | 1 | Little Lion Learns to Swim | 31 |
| East Legon | 2 | Market Day Maths | 24 |
| East Legon | 3 | Stars Over Kumasi | 22 |
| Kumasi Adum | 1 | Little Lion Learns to Swim | 11 |
| Kumasi Adum | 2 | Cooking with Grandma | 8 |
| Kumasi Adum | 3 | Market Day Maths | 7 |
| Osu | 1 | Little Lion Learns to Swim | 28 |
| Osu | 2 | Code for Everyone | 22 |
| Osu | 3 | Market Day Maths | 22 |
| Tema Harbour | 1 | The River Between Us | 11 |
| Tema Harbour | 2 | Stars Over Kumasi | 9 |
| Tema Harbour | 3 | Data Made Simple | 8 |

![An animated table of book sales ranked within each branch. The rows numbered 1 to 3 in each branch light up; the rest fade, showing top 3 per branch.](/lesson-images/sql-level-2/top-n.svg)

Use ROW_NUMBER for exactly three rows per branch; use RANK or DENSE_RANK if tied books should all be included, which may give more than three.

#### 5. NTILE: splitting into equal bands

\`NTILE(4)\` puts rows into 4 roughly equal groups (quartiles) in the given order. Here are customers by total spend, band 1 being the top quarter:

\`\`\`sql
SELECT c.name, ROUND(SUM(s.revenue), 2) AS spend,
       NTILE(4) OVER (ORDER BY SUM(s.revenue) DESC) AS spend_band
FROM (SELECT o.order_id, o.order_date, o.branch_id, o.customer_id, o.staff_id,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY o.order_id) AS s
JOIN customers AS c ON c.customer_id = s.customer_id
GROUP BY c.name
ORDER BY spend DESC
LIMIT 8;
\`\`\`

Result:

| name | spend | spend_band |
|---|---|---|
| Kofi Asante | 4,215.00 | 1 |
| Nana Adjei | 3,115.00 | 1 |
| Abena Pokua | 3,075.00 | 1 |
| Afua Agyeman | 3,051.00 | 1 |
| Mawuli Dzah | 2,850.00 | 1 |
| Kwesi Arthur | 2,355.00 | 2 |
| Kwabena Sarfo | 2,331.00 | 2 |
| Fiifi Coleman | 2,178.00 | 2 |

You'll use NTILE for RFM customer scores in Module 4.

#### 6. Your turn

1. Rank the staff by the revenue of the orders they served, with RANK. Who is first?
2. For each **genre**, show the most expensive book using ROW_NUMBER and a CTE.
3. Show each book's share of its own genre's copies sold: \`copies / SUM(copies) OVER (PARTITION BY genre)\`.

#### 7. Learn more

- [SQLite: window functions](https://www.sqlite.org/windowfunctions.html)
- [PostgreSQL: window functions tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
- [PostgreSQL: window function reference](https://www.postgresql.org/docs/current/functions-window.html)
- [Microsoft: the OVER clause in SQL Server](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-over-clause-transact-sql)`,
          lecture_notes: `#### Key points
- A window function (OVER) adds a calculation to each row without collapsing rows.
- PARTITION BY splits rows into groups; ORDER BY inside OVER orders each group.
- Share of total: value / SUM(value) OVER (). Windows run after GROUP BY.
- ROW_NUMBER never ties; RANK ties then skips; DENSE_RANK ties without gaps. Add a tie-breaker to ROW_NUMBER.
- Top-N per group: rank in a CTE, then WHERE rn <= N outside it.

#### Words to know
- **Window:** the set of rows a window function can see for the current row.
- **Partition:** one group of rows inside a window.
- **Quartile:** one of four equal bands, as made by NTILE(4).`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_02_02',
          section_id: 'sec_s2_02',
          title: '2.2 Running totals, moving averages, LAG and LEAD',
          type: 'article',
          summary: 'Running totals, window frames, moving averages, month-on-month growth and days between orders.',
          implementation_tip: 'Write ROWS when tied dates matter.',
          content: `### Running totals, moving averages, LAG and LEAD

Owners want to see **trends**: year-to-date revenue, a smoothed line that ignores one-off spikes, and "up or down on last month". Window functions with an ORDER BY do all three.

#### 1. Monthly revenue, as a starting point

Every query in this lesson starts from the same CTE: completed revenue per month. \`substr(order_date, 1, 7)\` turns \`2026-03-14\` into \`2026-03\`.

\`\`\`sql
WITH monthly AS (
  SELECT substr(o.order_date, 1, 7) AS month,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY month
)
SELECT * FROM monthly;
\`\`\`

![An animated bar chart of Harbour Lane Books completed revenue for each month of 2026, from about GH₵2,100 in February to GH₵5,780 in December, with a jump in July when Kumasi opened.](/lesson-images/sql-level-2/monthly-revenue.svg)

#### 2. Running totals

Add \`ORDER BY\` inside OVER and SUM becomes **cumulative**: each row adds itself to everything before it.

\`\`\`sql
WITH monthly AS (
  SELECT substr(o.order_date, 1, 7) AS month,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY month
)
SELECT month, revenue,
       SUM(revenue) OVER (ORDER BY month) AS running_total
FROM monthly
ORDER BY month;
\`\`\`

Result:

| month | revenue | running_total |
|---|---|---|
| 2026-01 | 2,305.00 | 2,305.00 |
| 2026-02 | 2,100.00 | 4,405.00 |
| 2026-03 | 2,795.00 | 7,200.00 |
| 2026-04 | 2,370.00 | 9,570.00 |
| 2026-05 | 2,845.00 | 12,415.00 |
| 2026-06 | 2,725.00 | 15,140.00 |
| 2026-07 | 4,565.00 | 19,705.00 |
| 2026-08 | 3,420.00 | 23,125.00 |
| 2026-09 | 2,855.00 | 25,980.00 |
| 2026-10 | 3,435.00 | 29,415.00 |
| 2026-11 | 3,789.50 | 33,204.50 |
| 2026-12 | 5,780.00 | 38,984.50 |

The last row equals the year's total, **GH₵38,984.50**: a quick check that nothing went missing. Add \`PARTITION BY branch\` to get a separate running total per branch.

#### 3. Window frames: moving averages

With ORDER BY, a window can also have a **frame**: which nearby rows count. \`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` means "this row and the two before it", giving a **3-month moving average** that smooths out spikes.

\`\`\`sql
WITH monthly AS (
  SELECT substr(o.order_date, 1, 7) AS month,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY month
)
SELECT month, ROUND(revenue, 2) AS revenue,
       ROUND(AVG(revenue) OVER (ORDER BY month
             ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3m
FROM monthly
ORDER BY month;
\`\`\`

Result:

| month | revenue | moving_avg_3m |
|---|---|---|
| 2026-01 | 2,305.00 | 2,305.00 |
| 2026-02 | 2,100.00 | 2,202.50 |
| 2026-03 | 2,795.00 | 2,400.00 |
| 2026-04 | 2,370.00 | 2,421.67 |
| 2026-05 | 2,845.00 | 2,670.00 |
| 2026-06 | 2,725.00 | 2,646.67 |
| 2026-07 | 4,565.00 | 3,378.33 |
| 2026-08 | 3,420.00 | 3,570.00 |
| 2026-09 | 2,855.00 | 3,613.33 |
| 2026-10 | 3,435.00 | 3,236.67 |
| 2026-11 | 3,789.50 | 3,359.83 |
| 2026-12 | 5,780.00 | 4,334.83 |

![An animated window frame sliding down a list of months: for each month, the frame covers that month and the two before it, and their average is the moving average.](/lesson-images/sql-level-2/window-frame.svg)

January and February average fewer than three months, because there aren't two earlier rows. Keep that in mind when you present the first values.

**A trap to know.** With ORDER BY but **no frame**, the default frame is \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. RANGE treats rows with the *same* ORDER BY value as one block, so if two rows share a date, a running total jumps by both at once. Order by something unique, or write \`ROWS\` explicitly, when that matters.

#### 4. LAG and LEAD: comparing with neighbours

\`LAG(x)\` returns x from the **previous** row in the window; \`LEAD(x)\` returns x from the **next** row. That makes month-on-month growth a single query:

\`\`\`sql
WITH monthly AS (
  SELECT substr(o.order_date, 1, 7) AS month,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY month
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_month,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM monthly
ORDER BY month;
\`\`\`

Result:

| month | revenue | prev_month | growth_pct |
|---|---|---|---|
| 2026-01 | 2,305.00 | NULL | NULL |
| 2026-02 | 2,100.00 | 2,305.00 | -8.90 |
| 2026-03 | 2,795.00 | 2,100.00 | 33.10 |
| 2026-04 | 2,370.00 | 2,795.00 | -15.20 |
| 2026-05 | 2,845.00 | 2,370.00 | 20.00 |
| 2026-06 | 2,725.00 | 2,845.00 | -4.20 |
| 2026-07 | 4,565.00 | 2,725.00 | 67.50 |
| 2026-08 | 3,420.00 | 4,565.00 | -25.10 |
| 2026-09 | 2,855.00 | 3,420.00 | -16.50 |
| 2026-10 | 3,435.00 | 2,855.00 | 20.30 |
| 2026-11 | 3,789.50 | 3,435.00 | 10.30 |
| 2026-12 | 5,780.00 | 3,789.50 | 52.50 |

- January has no previous month, so \`prev_month\` and growth are NULL. That's correct: don't replace it with 0, which would claim 0% growth.
- July grew **67.5%** on June, mostly from the new Kumasi branch.
- December grew **52.5%** on November.

Both functions take extra arguments: \`LAG(revenue, 12)\` looks 12 rows back (last year's same month, once you have two years of data), and \`LAG(revenue, 1, 0)\` returns 0 instead of NULL when there's no previous row.

#### 5. LAG within each customer: days between orders

Partition by customer and order by date, and LAG gives each order the customer's previous order date. \`julianday()\` turns a date into a day number, so subtracting gives days:

\`\`\`sql
SELECT c.name, o.order_date,
       LAG(o.order_date) OVER (PARTITION BY o.customer_id ORDER BY o.order_date) AS previous_order,
       CAST(julianday(o.order_date)
            - julianday(LAG(o.order_date) OVER (PARTITION BY o.customer_id ORDER BY o.order_date)) AS INTEGER) AS days_since
FROM orders AS o
JOIN customers AS c ON c.customer_id = o.customer_id
WHERE o.status = 'completed' AND o.customer_id = 1
ORDER BY o.order_date;
\`\`\`

Result:

| name | order_date | previous_order | days_since |
|---|---|---|---|
| Kofi Asante | 2026-01-03 | NULL | NULL |
| Kofi Asante | 2026-01-21 | 2026-01-03 | 18 |
| Kofi Asante | 2026-01-26 | 2026-01-21 | 5 |
| Kofi Asante | 2026-02-20 | 2026-01-26 | 25 |
| Kofi Asante | 2026-03-29 | 2026-02-20 | 37 |
| Kofi Asante | 2026-05-22 | 2026-03-29 | 54 |
| Kofi Asante | 2026-06-05 | 2026-05-22 | 14 |
| Kofi Asante | 2026-06-06 | 2026-06-05 | 1 |
| Kofi Asante | 2026-08-08 | 2026-06-06 | 63 |
| Kofi Asante | 2026-10-16 | 2026-08-08 | 69 |
| Kofi Asante | 2026-10-18 | 2026-10-16 | 2 |
| Kofi Asante | 2026-11-24 | 2026-10-18 | 37 |
| Kofi Asante | 2026-12-14 | 2026-11-24 | 20 |

Average gaps like this tell the shop how often regulars come back, and who's overdue.

#### 6. FIRST_VALUE and LAST_VALUE

\`FIRST_VALUE(x) OVER (PARTITION BY ... ORDER BY ...)\` gives the first value in each partition, for example each customer's first order date. LAST_VALUE has a surprise: with the default frame it only sees up to the current row. Use \`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\` if you need the true last value.

#### 7. Your turn

1. Make a running total of **copies sold** by month.
2. Show each branch's monthly revenue with its own running total, using \`PARTITION BY branch\`.
3. Use LEAD to show, for each of customer 2's orders, the date of their *next* order.

#### 8. Learn more

- [SQLite: window functions, frames and LAG/LEAD](https://www.sqlite.org/windowfunctions.html)
- [SQLite: date and time functions](https://www.sqlite.org/lang_datefunc.html)
- [PostgreSQL: window function reference](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL: window functions tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)`,
          lecture_notes: `#### Key points
- SUM(...) OVER (ORDER BY month) is a running total; its last value equals the grand total.
- A frame such as ROWS BETWEEN 2 PRECEDING AND CURRENT ROW gives a moving average.
- The default frame with ORDER BY is RANGE … CURRENT ROW, which groups tied values; write ROWS when that matters.
- LAG looks back, LEAD looks forward; partition by customer for per-customer comparisons.
- December 2026 grew 52.5% on November; January growth is NULL, not 0.

#### Words to know
- **Running total:** a total that adds each new row to all the rows before it.
- **Frame:** the range of rows, relative to the current row, that a window function uses.
- **Moving average:** the average of the last few values, recalculated for each row.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_02_03',
          section_id: 'sec_s2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of window functions.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_09',
              lesson_id: 'les_s2_02_03',
              question: 'What is the key difference between a window function and GROUP BY?',
              options: [
                'GROUP BY keeps every row',
                'A window function deletes duplicates',
                'A window function keeps every row',
                'There is no difference',
              ],
              position: 1,
            },
            {
              id: 'q_s2_10',
              lesson_id: 'les_s2_02_03',
              question: 'What does PARTITION BY branch do inside OVER?',
              options: [
                'Creates a separate new table for each of the branches',
                'Sorts the final query result alphabetically by branch',
                'Restarts the calculation for each branch',
                'Deletes the rows that belong to the other branches',
              ],
              position: 2,
            },
            {
              id: 'q_s2_11',
              lesson_id: 'les_s2_02_03',
              question: 'Copies sold are 77, 54, 48, 48, 45. What does RANK() give the last book?',
              options: [
                '6',
                '4',
                '3',
                '5',
              ],
              position: 3,
            },
            {
              id: 'q_s2_12',
              lesson_id: 'les_s2_02_03',
              question: 'Why do you need a CTE (or subquery) for top-3 books per branch?',
              options: [
                'Window functions cannot be used in WHERE, so filter on their result outside',
                'ROW_NUMBER is only allowed inside a CTE and nowhere else in a SQL query',
                'CTEs make ROW_NUMBER run faster than it does in an ordinary query on the same tables',
                'LIMIT 3 already returns three rows per branch, so the CTE is only a matter of style',
              ],
              position: 4,
            },
            {
              id: 'q_s2_13',
              lesson_id: 'les_s2_02_03',
              question: 'What does SUM(revenue) OVER (ORDER BY month) produce?',
              options: [
                'A running total',
                'The total for each month only',
                'The average revenue',
                'The grand total on every row',
              ],
              position: 5,
            },
            {
              id: 'q_s2_14',
              lesson_id: 'les_s2_02_03',
              question: 'Which frame gives a 3-month moving average?',
              options: [
                'RANGE 3 MONTHS ONLY',
                'ROWS BETWEEN 2 PRECEDING AND CURRENT ROW',
                'ROWS BETWEEN 3 FOLLOWING AND CURRENT ROW',
                'PARTITION BY 3',
              ],
              position: 6,
            },
            {
              id: 'q_s2_15',
              lesson_id: 'les_s2_02_03',
              question: 'Why is January’s month-on-month growth NULL?',
              options: [
                'January had no completed sales at any of the branches',
                'LAG only starts working from the second month of a year',
                'NULL is how SQL writes zero growth in a percentage column',
                'There is no previous month for LAG to return',
              ],
              position: 7,
            },
            {
              id: 'q_s2_16',
              lesson_id: 'les_s2_02_03',
              question: 'What does LAG(revenue, 1, 0) return on the first row?',
              options: [
                'The first revenue value',
                '0',
                'An error',
                'NULL',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_03',
      course_id: 'crs_sql_level2_68',
      title: 'Module 3: Combining data',
      position: 4,
      lessons: [
        {
          id: 'les_s2_03_01',
          section_id: 'sec_s2_03',
          title: '3.1 Self-joins, anti-joins and EXISTS',
          type: 'article',
          summary: 'Joining a table to itself, finding rows with no match, semi-joins, fan-out and outer joins.',
          implementation_tip: 'Prefer NOT EXISTS to NOT IN.',
          content: `### Self-joins, anti-joins and EXISTS

In Level 1 you joined two different tables. Real questions also need a table joined **to itself**, rows that **don't** have a match, and joins that **multiply** rows by accident. This lesson covers all three.

#### 1. Self-joins: a table joined to itself

Each staff member's \`manager_id\` points to another row in \`staff\`. To show each person with their manager's name, join \`staff\` to \`staff\`, giving each copy its own alias:

\`\`\`sql
SELECT e.name AS employee, e.role,
       m.name AS reports_to
FROM staff AS e
LEFT JOIN staff AS m ON m.staff_id = e.manager_id
ORDER BY e.staff_id;
\`\`\`

Result:

| employee | role | reports_to |
|---|---|---|
| Adwoa Mensah | Owner | NULL |
| Kojo Owusu | Operations manager | Adwoa Mensah |
| Abena Tetteh | Branch manager | Kojo Owusu |
| Yaw Boakye | Branch manager | Kojo Owusu |
| Esi Nyarko | Branch manager | Kojo Owusu |
| Kwame Asare | Branch manager | Kojo Owusu |
| Afia Owusu | Bookseller | Abena Tetteh |
| Kofi Annan-Ayeh | Bookseller | Yaw Boakye |
| Selorm Agbeko | Bookseller | Esi Nyarko |
| Akua Frimpong | Bookseller | Kwame Asare |
| Nii Lartey | Bookseller | Abena Tetteh |

![An animated self-join: the staff table appears twice, once as employees and once as managers. Abena Tetteh’s manager_id 2 matches Kojo Owusu’s staff_id 2, and Kojo’s manager_id 1 matches Adwoa Mensah.](/lesson-images/sql-level-2/self-join.svg)

A LEFT JOIN keeps Adwoa, who has no manager. With an INNER JOIN she would disappear. Self-joins also answer questions like *"customers from the same city"* or *"orders placed on the same day by the same customer"*.

#### 2. Anti-joins: rows with no match

*"Which customers signed up but never ordered?"* is an **anti-join**. There are two good ways to write it:

\`\`\`sql
SELECT c.customer_id, c.name, c.joined_on
FROM customers AS c
WHERE NOT EXISTS (
  SELECT 1 FROM orders AS o
  WHERE o.customer_id = c.customer_id
);
\`\`\`

Result:

| customer_id | name | joined_on |
|---|---|---|
| 8 | Efia Sarpong | 2026-04-18 |
| 22 | Kojo Badu | 2026-11-16 |
| 23 | Elikem Tay | 2026-12-01 |
| 24 | Maame Esi Hagan | 2026-12-10 |

The same with LEFT JOIN, keeping only rows where the right side is missing:

\`\`\`sql
SELECT c.customer_id, c.name, c.joined_on
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
\`\`\`

Both give the same two customers. Prefer **NOT EXISTS**: it states the intent clearly, it's safe with NULLs (unlike NOT IN, from Module 1), and databases run it efficiently. \`SELECT 1\` inside EXISTS is a convention: EXISTS only checks whether any row comes back, not what's in it.

**Semi-joins.** \`EXISTS\` (without NOT) keeps rows that **have** a match, *once each*, however many matches there are. *"Customers who returned at least one book"* is a semi-join, and unlike a plain JOIN it never duplicates customers.

#### 3. Which books has Kumasi never sold?

Anti-joins can carry conditions. Here are books with no completed sale at the Kumasi branch (branch 4):

\`\`\`sql
SELECT bk.title
FROM books AS bk
WHERE NOT EXISTS (
  SELECT 1
  FROM order_items AS oi
  JOIN orders AS o ON o.order_id = oi.order_id
  WHERE oi.book_id = bk.book_id
    AND o.branch_id = 4
    AND o.status = 'completed'
)
ORDER BY bk.title;
\`\`\`

Result:

| title |
|---|
| Data Made Simple |
| Poems for the Rainy Season |
| The Quiet Garden |

*Poems for the Rainy Season* hasn't sold anywhere. The other two simply aren't selling in Kumasi, which is useful for the stock buyer.

#### 4. Join fan-out: the double-counting bug

Joining a table with **many** rows per key multiplies the rows on the other side. Join orders to order lines *and* to returns at the same time, then add up revenue, and every order with a return is counted more than once. That isn't a SQL error: you just get a wrong number, silently.

\`\`\`sql
SELECT 'correct' AS version, ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue
FROM orders AS o JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
UNION ALL
SELECT 'with returns joined', ROUND(SUM(oi.quantity * oi.unit_price), 2)
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id
JOIN returns AS r ON r.order_id = o.order_id
WHERE o.status = 'completed';
\`\`\`

Result:

| version | revenue |
|---|---|
| correct | 38,984.50 |
| with returns joined | 2,125.00 |

The second number only covers orders that *had* a return, and even then each line is repeated once per return. The rule: **aggregate each "many" table separately** (in a CTE or subquery) down to one row per key, *then* join. You'll do exactly that for net revenue in the next lesson.

![An animated diagram of fan-out: one order joined to three order lines and two returns produces six rows, so its revenue is counted twice.](/lesson-images/sql-level-2/fan-out.svg)

#### 5. RIGHT and FULL OUTER JOIN

- **RIGHT JOIN** is a LEFT JOIN written the other way round. Most people swap the tables and use LEFT JOIN instead, because it's easier to read.
- **FULL OUTER JOIN** keeps unmatched rows from **both** sides, for example comparing two lists to see what's only in one, only in the other, or in both.

SQLite supports both from version 3.39 (2022), as do PostgreSQL and SQL Server. MySQL has no FULL OUTER JOIN; there you combine a LEFT and a RIGHT JOIN with UNION, covered next lesson.

#### 6. Your turn

1. List each branch manager with the number of staff who report to them (self-join plus GROUP BY).
2. Find customers who placed orders **only** in the first half of 2026 (an anti-join on orders from July onward).
3. Find books that have been returned at least once, using EXISTS so each appears only once.

#### 7. Learn more

- [SQLite: the SELECT statement and joins](https://www.sqlite.org/lang_select.html)
- [SQLite: EXISTS and other expressions](https://www.sqlite.org/lang_expr.html)
- [PostgreSQL: joins between tables (including self-joins and outer joins)](https://www.postgresql.org/docs/current/tutorial-join.html)`,
          lecture_notes: `#### Key points
- A self-join uses two aliases for one table, such as staff AS e and staff AS m.
- Anti-join: NOT EXISTS (or LEFT JOIN … WHERE right.key IS NULL) finds rows with no match. Prefer NOT EXISTS.
- Semi-join: EXISTS keeps matching rows once each, with no duplicates.
- Joining two "many" tables at once multiplies rows (fan-out). Aggregate each separately first, then join.
- RIGHT JOIN mirrors LEFT JOIN; FULL OUTER JOIN keeps unmatched rows from both sides (SQLite 3.39+, not MySQL).

#### Words to know
- **Anti-join:** keeping rows that have no match in another table.
- **Semi-join:** keeping rows that have at least one match, without duplicating them.
- **Fan-out:** extra rows created when one row joins to many rows.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_03_02',
          section_id: 'sec_s2_03',
          title: '3.2 Set operations and complete reports',
          type: 'article',
          summary: 'UNION, UNION ALL, INTERSECT, EXCEPT, a ledger, net revenue without fan-out, and gap-free grids.',
          implementation_tip: 'Aggregate each "many" table first, then join.',
          content: `### Set operations and complete reports

Joins put tables **side by side**. **Set operations** stack results **on top of each other**, or compare two lists. This lesson also tackles a problem every report meets: months or branches with **no data**, which silently vanish.

#### 1. UNION and UNION ALL

\`UNION ALL\` stacks the rows of two queries. \`UNION\` does the same and then **removes duplicates**, which takes extra work. Both queries must return the same number of columns, with compatible types; the column names come from the first query.

![Four ways to combine two lists of cities, customers’ cities and branch cities: UNION ALL keeps everything including repeats, UNION keeps each city once, INTERSECT keeps cities in both lists, and EXCEPT keeps cities only in the first.](/lesson-images/sql-level-2/set-ops.svg)

\`\`\`sql
SELECT city FROM customers
UNION
SELECT city FROM branches
ORDER BY city;
\`\`\`

Result:

| city |
|---|
| Accra |
| Cape Coast |
| Kumasi |
| Tema |

With \`UNION ALL\` you'd get one row per customer and branch, 28 rows in all. Use UNION ALL unless you actually need duplicates removed: it's faster and it never hides rows you meant to keep.

#### 2. A ledger with UNION ALL

UNION ALL is perfect for putting different kinds of events into one list. Here sales and refunds become a single money ledger for the last week of July, with refunds negative:

\`\`\`sql
SELECT o.order_date AS day, 'sale' AS kind, o.order_id,
       oi.quantity * oi.unit_price AS amount
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed' AND o.order_date BETWEEN '2026-07-25' AND '2026-07-31'
UNION ALL
SELECT r.returned_on, 'refund', r.order_id,
       -r.quantity * oi.unit_price
FROM returns AS r
JOIN order_items AS oi ON oi.order_id = r.order_id AND oi.book_id = r.book_id
WHERE r.returned_on BETWEEN '2026-07-25' AND '2026-07-31'
ORDER BY day, kind;
\`\`\`

Result:

| day | kind | order_id | amount |
|---|---|---|---|
| 2026-07-27 | sale | 1065 | 55.00 |
| 2026-07-27 | sale | 1065 | 255.00 |
| 2026-07-27 | sale | 1065 | 70.00 |
| 2026-07-27 | sale | 1066 | 360.00 |
| 2026-07-27 | sale | 1066 | 90.00 |
| 2026-07-29 | refund | 1066 | -120.00 |
| 2026-07-29 | sale | 1067 | 150.00 |
| 2026-07-29 | sale | 1067 | 45.00 |
| 2026-07-29 | sale | 1067 | 130.00 |
| 2026-07-29 | sale | 1068 | 260.00 |
| 2026-07-29 | sale | 1068 | 140.00 |
| 2026-07-29 | sale | 1069 | 130.00 |
| 2026-07-29 | sale | 1069 | 135.00 |
| 2026-07-29 | sale | 1069 | 300.00 |
| 2026-07-30 | sale | 1070 | 260.00 |
| 2026-07-30 | sale | 1070 | 300.00 |
| 2026-07-30 | sale | 1070 | 85.00 |
| 2026-07-31 | refund | 1067 | -150.00 |
| 2026-07-31 | refund | 1070 | -130.00 |

The ORDER BY at the end sorts the combined result. It's written once, after the last query.

#### 3. INTERSECT and EXCEPT

\`\`\`sql
SELECT city FROM customers
INTERSECT
SELECT city FROM branches;
\`\`\`

Cities with both customers and a branch:

| city |
|---|
| Accra |
| Kumasi |
| Tema |

\`\`\`sql
SELECT city FROM customers
EXCEPT
SELECT city FROM branches;
\`\`\`

Customer cities with no branch:

| city |
|---|
| Cape Coast |

Cape Coast has customers but no branch: a hint for where branch number five might go. EXCEPT is a compact anti-join for whole rows; NOT EXISTS is more flexible when you need other columns.

#### 4. Net revenue: aggregate first, then join

In the last lesson, joining returns directly caused fan-out. The safe way is to aggregate sales and refunds **separately**, then join the two summaries:

\`\`\`sql
WITH sales AS (
  SELECT oi.book_id, SUM(oi.quantity * oi.unit_price) AS gross
  FROM order_items AS oi
  JOIN orders AS o ON o.order_id = oi.order_id
  WHERE o.status = 'completed'
  GROUP BY oi.book_id
),
refunds AS (
  SELECT r.book_id, SUM(r.quantity * oi.unit_price) AS refunded
  FROM returns AS r
  JOIN order_items AS oi ON oi.order_id = r.order_id AND oi.book_id = r.book_id
  GROUP BY r.book_id
)
SELECT bk.title,
       ROUND(COALESCE(s.gross, 0), 2) AS gross,
       ROUND(COALESCE(f.refunded, 0), 2) AS refunded,
       ROUND(COALESCE(s.gross, 0) - COALESCE(f.refunded, 0), 2) AS net
FROM books AS bk
LEFT JOIN sales AS s ON s.book_id = bk.book_id
LEFT JOIN refunds AS f ON f.book_id = bk.book_id
ORDER BY net DESC;
\`\`\`

Result:

| title | gross | refunded | net |
|---|---|---|---|
| Code for Everyone | 6,750.00 | 150.00 | 6,600.00 |
| Cooking with Grandma | 5,040.00 | 120.00 | 4,920.00 |
| Data Made Simple | 4,420.00 | 130.00 | 4,290.00 |
| The River Between Us | 4,054.50 | 170.00 | 3,884.50 |
| Little Lion Learns to Swim | 3,465.00 | 45.00 | 3,420.00 |
| Stars Over Kumasi | 3,325.00 | 0.00 | 3,325.00 |
| Money Basics | 3,230.00 | 0.00 | 3,230.00 |
| Market Day Maths | 2,970.00 | 55.00 | 2,915.00 |
| Start Your Own Business | 2,310.00 | 0.00 | 2,310.00 |
| Jollof Wars | 2,160.00 | 90.00 | 2,070.00 |
| The Quiet Garden | 1,260.00 | 60.00 | 1,200.00 |
| Poems for the Rainy Season | 0.00 | 0.00 | 0.00 |

Net revenue for 2026 is **GH₵38,164.50**, after **GH₵820.00** of refunds. Each CTE has one row per book, so the joins can't multiply anything. COALESCE turns "no sales" or "no refunds" into 0, so *Poems for the Rainy Season* appears with zeros instead of disappearing.

#### 5. Complete reports: no missing months

Kumasi opened in July. Ask for its revenue by month and you'll get rows from July only, which is fine. But in a branch-by-month **grid**, a month with no sales simply has *no row*, so charts skip it and averages come out too high.

The fix: build every combination first with a **CROSS JOIN** (every row of one table paired with every row of the other), then LEFT JOIN the real numbers and COALESCE the gaps to 0.

\`\`\`sql
WITH months AS (
  SELECT DISTINCT substr(order_date, 1, 7) AS month FROM orders
),
branch_sales AS (
  SELECT o.branch_id, substr(o.order_date, 1, 7) AS month,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY o.branch_id, month
)
SELECT b.name AS branch, m.month,
       ROUND(COALESCE(bs.revenue, 0), 2) AS revenue
FROM branches AS b
CROSS JOIN months AS m
LEFT JOIN branch_sales AS bs
       ON bs.branch_id = b.branch_id AND bs.month = m.month
WHERE b.branch_id = 4
ORDER BY m.month;
\`\`\`

Result:

| branch | month | revenue |
|---|---|---|
| Kumasi Adum | 2026-01 | 0.00 |
| Kumasi Adum | 2026-02 | 0.00 |
| Kumasi Adum | 2026-03 | 0.00 |
| Kumasi Adum | 2026-04 | 0.00 |
| Kumasi Adum | 2026-05 | 0.00 |
| Kumasi Adum | 2026-06 | 0.00 |
| Kumasi Adum | 2026-07 | 450.00 |
| Kumasi Adum | 2026-08 | 710.00 |
| Kumasi Adum | 2026-09 | 1,035.00 |
| Kumasi Adum | 2026-10 | 750.00 |
| Kumasi Adum | 2026-11 | 594.00 |
| Kumasi Adum | 2026-12 | 1,025.00 |

![An animated grid of the Kumasi branch by month: January to June show 0.00 after the CROSS JOIN and LEFT JOIN fill the gaps; July to December show real revenue.](/lesson-images/sql-level-2/gap-fill.svg)

Here the months come from the orders table itself, which works because *some* branch sold something every month. In Module 4 you'll generate a calendar from nothing with a recursive CTE, so even months with no orders at all appear.

**CROSS JOIN with care.** It returns rows × rows: 4 branches × 12 months is 48 rows, which is fine, but two tables of 10,000 rows each would give 100 million. Only cross join small lists.

#### 6. Your turn

1. Use UNION ALL to list every person in the database, customers and staff, with a column saying which they are.
2. Use EXCEPT to find book IDs that are in \`stock\` at Osu (branch 1) with 0 copies, but sold at least once at Osu.
3. Change the gap-filling query to show **all four branches**. How many rows should you get?

#### 7. Learn more

- [PostgreSQL: combining queries (UNION, INTERSECT, EXCEPT)](https://www.postgresql.org/docs/current/queries-union.html)
- [SQLite: compound SELECT statements](https://www.sqlite.org/lang_select.html)
- [SQLite: core functions (coalesce)](https://www.sqlite.org/lang_corefunc.html)`,
          lecture_notes: `#### Key points
- UNION ALL stacks results; UNION also removes duplicates (slower). Columns must line up in number and type.
- INTERSECT keeps rows in both; EXCEPT keeps rows only in the first.
- To combine "many" tables, aggregate each to one row per key in a CTE, then join. Net revenue 2026: GH₵38,164.50.
- For complete grids: CROSS JOIN all combinations, LEFT JOIN the facts, COALESCE gaps to 0.
- Cross joins multiply row counts; use them only on small lists.

#### Words to know
- **Set operation:** combining whole query results by stacking or comparing their rows.
- **Ledger:** a list of money movements in date order, in and out.
- **Cross join:** pairing every row of one table with every row of another.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_03_03',
          section_id: 'sec_s2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of joins and set operations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_17',
              lesson_id: 'les_s2_03_03',
              question: 'How do you join the staff table to itself to show each person’s manager?',
              options: [
                'Use two aliases, such as staff AS e and staff AS m',
                'Use the same alias twice so SQL knows it is one table',
                'Use UNION to stack the staff table on top of itself',
                'It cannot be done in SQL without copying the table first',
              ],
              position: 1,
            },
            {
              id: 'q_s2_18',
              lesson_id: 'les_s2_03_03',
              question: 'Why use LEFT JOIN rather than INNER JOIN in the manager query?',
              options: [
                'To make it faster',
                'INNER JOIN cannot join a table to itself',
                'To remove duplicate managers',
                'To keep the owner, who has no manager',
              ],
              position: 2,
            },
            {
              id: 'q_s2_19',
              lesson_id: 'les_s2_03_03',
              question: 'Which query pattern finds customers who never ordered?',
              options: [
                'INNER JOIN orders ON orders.customer_id = c.customer_id',
                'WHERE NOT EXISTS (SELECT 1 FROM orders WHERE …)',
                'UNION SELECT customer_id FROM orders',
                'WHERE EXISTS (SELECT 1 FROM orders WHERE …)',
              ],
              position: 3,
            },
            {
              id: 'q_s2_20',
              lesson_id: 'les_s2_03_03',
              question: 'What is join fan-out?',
              options: [
                'Rows multiplying when one row joins to many',
                'A type of index that spreads rows across several files',
                'A join that the database runs on several processors at once',
                'Rows quietly disappearing when a join finds no match',
              ],
              position: 4,
            },
            {
              id: 'q_s2_21',
              lesson_id: 'les_s2_03_03',
              question: 'What is the safe way to combine sales and returns into net revenue?',
              options: [
                'Use UNION, then subtract the totals without any GROUP BY',
                'Use a CROSS JOIN so every sale meets every return once',
                'Aggregate each to one row per book, then join',
                'Join all three tables together first, then SUM everything',
              ],
              position: 5,
            },
            {
              id: 'q_s2_22',
              lesson_id: 'les_s2_03_03',
              question: 'What is the difference between UNION and UNION ALL?',
              options: [
                'UNION only works on numbers; UNION ALL works on text',
                'UNION removes duplicate rows; UNION ALL keeps them',
                'UNION ALL removes duplicates; UNION keeps every row',
                'There is no difference; they are two names for one thing',
              ],
              position: 6,
            },
            {
              id: 'q_s2_23',
              lesson_id: 'les_s2_03_03',
              question: 'Which operation returns cities that have customers but no branch?',
              options: [
                'Customer cities UNION branch cities',
                'Customer cities CROSS JOIN branch cities',
                'Customer cities EXCEPT branch cities',
                'Customer cities INTERSECT branch cities',
              ],
              position: 7,
            },
            {
              id: 'q_s2_24',
              lesson_id: 'les_s2_03_03',
              question: 'How do you make months with no sales appear as 0 in a branch-by-month grid?',
              options: [
                'Use SELECT DISTINCT on the month column so every month is listed',
                'Use an INNER JOIN between sales and months, then ORDER BY month',
                'Add LIMIT 12 so the result always has exactly twelve months in it',
                'CROSS JOIN branches and months, LEFT JOIN sales, COALESCE to 0',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_04',
      course_id: 'crs_sql_level2_68',
      title: 'Module 4: Step-by-step analysis',
      position: 5,
      lessons: [
        {
          id: 'les_s2_04_01',
          section_id: 'sec_s2_04',
          title: '4.1 Chained and recursive CTEs',
          type: 'article',
          summary: 'Chaining CTEs, how recursion works, building a calendar, walking the org chart and rolling up a team.',
          implementation_tip: 'Every recursive CTE needs a stopping condition.',
          content: `### Chained and recursive CTEs

You used one WITH clause in Level 1. Here you'll **chain** several, so a hard question becomes a series of small, checkable steps, and use **recursive** CTEs to walk hierarchies and build calendars.

#### 1. Chained CTEs: one step at a time

*"Which customers spend more than the average customer, and by how much?"* needs three steps: total each order, total each customer, then find the average. Each CTE can use the ones before it:

\`\`\`sql
WITH order_totals AS (
  SELECT o.order_id, o.customer_id,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY o.order_id
),
customer_totals AS (
  SELECT customer_id, COUNT(*) AS orders, SUM(revenue) AS spend
  FROM order_totals
  GROUP BY customer_id
),
overall AS (
  SELECT AVG(spend) AS avg_spend FROM customer_totals
)
SELECT c.name, ct.orders, ROUND(ct.spend, 2) AS spend,
       ROUND(ct.spend - ov.avg_spend, 2) AS vs_average
FROM customer_totals AS ct
JOIN customers AS c ON c.customer_id = ct.customer_id
CROSS JOIN overall AS ov
WHERE ct.spend > ov.avg_spend
ORDER BY ct.spend DESC;
\`\`\`

Result:

| name | orders | spend | vs_average |
|---|---|---|---|
| Kofi Asante | 13 | 4,215.00 | 2,265.78 |
| Nana Adjei | 11 | 3,115.00 | 1,165.78 |
| Abena Pokua | 8 | 3,075.00 | 1,125.78 |
| Afua Agyeman | 9 | 3,051.00 | 1,101.78 |
| Mawuli Dzah | 10 | 2,850.00 | 900.78 |
| Kwesi Arthur | 8 | 2,355.00 | 405.78 |
| Kwabena Sarfo | 9 | 2,331.00 | 381.78 |
| Fiifi Coleman | 9 | 2,178.00 | 228.78 |
| Serwaa Amoah | 6 | 2,021.50 | 72.28 |
| Yaw Mensah | 10 | 1,955.00 | 5.78 |

![An animated chain of three CTEs: order_totals feeds customer_totals, which feeds overall, and the final SELECT compares each customer with the average.](/lesson-images/sql-level-2/cte-chain.svg)

Why this beats one giant nested query:

- **Each step has a name** that says what it holds.
- **You can test each step** by temporarily writing \`SELECT * FROM customer_totals;\` as the final query.
- **The grain is clear at every step**: per order, then per customer, then one row.

\`CROSS JOIN overall\` attaches the single average row to every customer. Cross joining a one-row CTE is a common, safe way to bring in a constant.

#### 2. Recursive CTEs: how they work

A recursive CTE refers to **itself**. It has two parts joined by UNION ALL:

1. The **anchor**: a normal query that gives the starting rows.
2. The **recursive part**: a query that uses the CTE's own name to make the next rows from the previous ones.

The database runs the anchor, then keeps running the recursive part on the newest rows until it returns nothing.

![A recursive CTE as a cycle: start with the anchor rows, run the recursive part on the newest rows, add what it returns, and repeat until no new rows appear.](/lesson-images/sql-level-2/recursive-steps.svg)

#### 3. A calendar from nothing

\`\`\`sql
WITH RECURSIVE calendar(month_start) AS (
  SELECT '2026-01-01'
  UNION ALL
  SELECT date(month_start, '+1 month')
  FROM calendar
  WHERE month_start < '2026-12-01'
)
SELECT month_start FROM calendar;
\`\`\`

Result:

| month_start |
|---|
| 2026-01-01 |
| 2026-02-01 |
| 2026-03-01 |
| 2026-04-01 |

*First 4 of 12 rows shown.*

The anchor gives January 1; each step adds a month with \`date(month_start, '+1 month')\`; the WHERE stops it after December. This gives you a full list of months even if **no** branch sold anything in one of them, which is more robust than the gap-filling in Module 3. Always include a stopping condition: a recursive CTE without one runs until the database gives up.

**In other databases:** PostgreSQL and MySQL use \`WITH RECURSIVE\` too. SQL Server writes just \`WITH\` but works the same way. Date maths differs: PostgreSQL uses \`month_start + INTERVAL '1 month'\`, and PostgreSQL also has \`generate_series()\` for calendars.

#### 4. Walking the organisation chart

Start from the person with no manager, then repeatedly add anyone whose \`manager_id\` is in the rows found so far. A \`level\` counter and a \`path\` of names show the structure:

\`\`\`sql
WITH RECURSIVE chain AS (
  SELECT staff_id, name, role, manager_id,
         0 AS level, name AS path
  FROM staff
  WHERE manager_id IS NULL
  UNION ALL
  SELECT s.staff_id, s.name, s.role, s.manager_id,
         c.level + 1, c.path || ' > ' || s.name
  FROM staff AS s
  JOIN chain AS c ON s.manager_id = c.staff_id
)
SELECT level, name, role, path
FROM chain
ORDER BY path;
\`\`\`

Result:

| level | name | role | path |
|---|---|---|---|
| 0 | Adwoa Mensah | Owner | Adwoa Mensah |
| 1 | Kojo Owusu | Operations manager | Adwoa Mensah > Kojo Owusu |
| 2 | Abena Tetteh | Branch manager | Adwoa Mensah > Kojo Owusu > Abena Tetteh |
| 3 | Afia Owusu | Bookseller | Adwoa Mensah > Kojo Owusu > Abena Tetteh > Afia Owusu |
| 3 | Nii Lartey | Bookseller | Adwoa Mensah > Kojo Owusu > Abena Tetteh > Nii Lartey |
| 2 | Esi Nyarko | Branch manager | Adwoa Mensah > Kojo Owusu > Esi Nyarko |
| 3 | Selorm Agbeko | Bookseller | Adwoa Mensah > Kojo Owusu > Esi Nyarko > Selorm Agbeko |
| 2 | Kwame Asare | Branch manager | Adwoa Mensah > Kojo Owusu > Kwame Asare |
| 3 | Akua Frimpong | Bookseller | Adwoa Mensah > Kojo Owusu > Kwame Asare > Akua Frimpong |
| 2 | Yaw Boakye | Branch manager | Adwoa Mensah > Kojo Owusu > Yaw Boakye |
| 3 | Kofi Annan-Ayeh | Bookseller | Adwoa Mensah > Kojo Owusu > Yaw Boakye > Kofi Annan-Ayeh |

![The Harbour Lane Books organisation chart: Adwoa Mensah, the owner, at the top; Kojo Owusu, operations manager, below; four branch managers below Kojo; and booksellers below each branch manager.](/lesson-images/sql-level-2/org-chart.svg)

\`||\` joins text in SQLite and PostgreSQL (SQL Server uses \`+\` or CONCAT). Sorting by \`path\` lists each manager just above their team.

#### 5. Rolling up a team

Recursion really pays off when you ask about *everyone under* someone. Abena Tetteh manages Osu. Orders served by her or anyone in her team:

\`\`\`sql
WITH RECURSIVE team AS (
  SELECT staff_id FROM staff WHERE staff_id = 3
  UNION ALL
  SELECT s.staff_id FROM staff AS s JOIN team AS t ON s.manager_id = t.staff_id
)
SELECT COUNT(DISTINCT o.order_id) AS orders,
       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
  AND o.staff_id IN (SELECT staff_id FROM team);
\`\`\`

Result:

| orders | revenue |
|---|---|
| 52 | 14,701.50 |

Her team served **52** completed orders worth **GH₵14,701.50**. If someone joins her team next year, the query still works with no changes.

**Guarding against loops.** If bad data made two people each other's manager, the recursion would never end. Add a depth limit in the recursive part, such as \`WHERE c.level < 20\`, when you don't fully trust the data.

#### 6. Your turn

1. Rewrite the calendar to list every **Monday** in December 2026 (\`date(d, '+7 days')\`).
2. Using the calendar CTE, LEFT JOIN monthly revenue and show all 12 months for the Kumasi branch, with zeros.
3. Change the team query to Kojo Owusu (staff_id 2). Does the total equal all completed revenue? Why?

#### 7. Learn more

- [SQLite: the WITH clause and recursive CTEs](https://www.sqlite.org/lang_with.html)
- [PostgreSQL: WITH queries (common table expressions)](https://www.postgresql.org/docs/current/queries-with.html)
- [SQLite: date and time functions](https://www.sqlite.org/lang_datefunc.html)`,
          lecture_notes: `#### Key points
- Chain CTEs so each step has one clear grain; test a step by selecting from it.
- CROSS JOIN a one-row CTE to bring a constant, such as an average, into every row.
- A recursive CTE has an anchor and a recursive part joined by UNION ALL, and must have a stopping condition.
- Recursive CTEs build calendars and walk hierarchies such as manager chains.
- Abena Tetteh's Osu team: 52 completed orders, GH₵14,701.50.

#### Words to know
- **Anchor member:** the starting query of a recursive CTE.
- **Recursive member:** the part that refers to the CTE itself to produce more rows.
- **Hierarchy:** data where items have parents, like staff and managers.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_04_02',
          section_id: 'sec_s2_04',
          title: '4.2 Customer analysis: cohorts, retention and RFM',
          type: 'article',
          summary: 'Repeat purchase rate, cohorts by first purchase, retention tables, RFM scores and responsible use.',
          implementation_tip: 'Show counts beside every percentage.',
          content: `### Customer analysis: cohorts, retention and RFM

Revenue tells you *how much*; customer analysis tells you *who* and *whether they come back*. Keeping a customer is usually far cheaper than finding a new one, so these are among the most valued SQL reports in any business.

#### 1. Repeat purchase rate

Start simple: what share of buyers ordered more than once?

\`\`\`sql
WITH per_customer AS (
  SELECT customer_id, COUNT(*) AS orders
  FROM orders
  WHERE status = 'completed'
  GROUP BY customer_id
)
SELECT COUNT(*) AS buyers,
       SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) AS repeat_buyers,
       ROUND(100.0 * SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_rate_pct
FROM per_customer;
\`\`\`

Result:

| buyers | repeat_buyers | repeat_rate_pct |
|---|---|---|
| 20 | 19 | 95.00 |

**95.0%** of the 20 customers who bought in 2026 came back at least once. Note the definitions: only completed orders count, and the two customers who never ordered are excluded, since they never became buyers.

#### 2. Cohorts: grouping customers by when they started

A **cohort** is a group of customers who started at the same time. Comparing cohorts shows whether retention is getting better or worse. Here each customer's cohort is the **quarter** of their first completed order, and the columns count how many of them bought in each quarter:

\`\`\`sql
WITH firsts AS (
  SELECT customer_id,
         'Q' || ((CAST(substr(MIN(order_date), 6, 2) AS INTEGER) + 2) / 3) AS cohort
  FROM orders
  WHERE status = 'completed'
  GROUP BY customer_id
),
activity AS (
  SELECT DISTINCT customer_id,
         'Q' || ((CAST(substr(order_date, 6, 2) AS INTEGER) + 2) / 3) AS active_q
  FROM orders
  WHERE status = 'completed'
)
SELECT f.cohort,
       COUNT(DISTINCT f.customer_id) AS customers,
       COUNT(DISTINCT CASE WHEN a.active_q = 'Q2' THEN a.customer_id END) AS active_q2,
       COUNT(DISTINCT CASE WHEN a.active_q = 'Q3' THEN a.customer_id END) AS active_q3,
       COUNT(DISTINCT CASE WHEN a.active_q = 'Q4' THEN a.customer_id END) AS active_q4
FROM firsts AS f
JOIN activity AS a ON a.customer_id = f.customer_id
GROUP BY f.cohort
ORDER BY f.cohort;
\`\`\`

Result:

| cohort | customers | active_q2 | active_q3 | active_q4 |
|---|---|---|---|---|
| Q1 | 11 | 11 | 9 | 8 |
| Q2 | 1 | 1 | 0 | 1 |
| Q3 | 6 | 0 | 6 | 6 |
| Q4 | 2 | 0 | 0 | 2 |

How to read it: the Q1 row has **11** customers who first bought in January to March. Of them, 11 bought again in Q2, 9 in Q3 and 8 in Q4. A cohort's own quarter always shows all its members as active (Q2's row in Q2, and so on), because that's when they first bought.

![An animated cohort table: rows are the quarter customers first bought, columns are later quarters, and each cell shows how many from that cohort bought again. The Q1 cohort row lights up as an example.](/lesson-images/sql-level-2/cohort-grid.svg)

The trick inside: \`(month + 2) / 3\` with whole numbers turns months 1 to 3 into 1, 4 to 6 into 2, and so on. It's integer division used on purpose. To show percentages, divide each column by \`customers\`.

**Be careful with small numbers.** With a few customers per cohort, one person changes the percentage a lot. Harbour Lane's data is small; a real shop with thousands of customers gives steadier patterns. Always show the counts next to any percentage.

#### 3. RFM: recency, frequency and monetary value

**RFM** scores each customer on three things:

- **Recency:** how recently they bought (more recent is better).
- **Frequency:** how often they buy.
- **Monetary:** how much they spend.

NTILE splits customers into bands for each measure, here 3 (low, middle, high). The bands are combined into a code like \`333\` (best on all three):

\`\`\`sql
WITH stats AS (
  SELECT s.customer_id,
         CAST(julianday('2026-12-31') - julianday(MAX(s.order_date)) AS INTEGER) AS recency_days,
         COUNT(*) AS frequency,
         SUM(s.revenue) AS monetary
  FROM (SELECT o.order_id, o.customer_id, o.order_date,
               SUM(oi.quantity * oi.unit_price) AS revenue
        FROM orders AS o JOIN order_items AS oi ON oi.order_id = o.order_id
        WHERE o.status = 'completed'
        GROUP BY o.order_id) AS s
  GROUP BY s.customer_id
),
scored AS (
  SELECT customer_id, recency_days, frequency, ROUND(monetary, 2) AS monetary,
         NTILE(3) OVER (ORDER BY recency_days DESC) AS r,
         NTILE(3) OVER (ORDER BY frequency) AS f,
         NTILE(3) OVER (ORDER BY monetary) AS m
  FROM stats
)
SELECT c.name, recency_days, frequency, monetary,
       r || f || m AS rfm,
       CASE WHEN r = 3 AND f = 3 THEN 'Champion'
            WHEN r = 1 AND f >= 2 THEN 'At risk'
            WHEN r = 3 AND f = 1 THEN 'New or occasional'
            ELSE 'Regular' END AS segment
FROM scored
JOIN customers AS c ON c.customer_id = scored.customer_id
ORDER BY rfm DESC, monetary DESC
LIMIT 8;
\`\`\`

Result:

| name | recency_days | frequency | monetary | rfm | segment |
|---|---|---|---|---|---|
| Afua Agyeman | 11 | 9 | 3,051.00 | 333 | Champion |
| Yaw Mensah | 8 | 10 | 1,955.00 | 332 | Champion |
| Esi Quaye | 11 | 6 | 1,835.00 | 322 | Regular |
| Adjoa Kyei | 4 | 6 | 1,755.00 | 312 | New or occasional |
| Kobby Osei | 11 | 4 | 1,230.00 | 311 | New or occasional |
| Yaa Asantewaa | 7 | 2 | 748.00 | 311 | New or occasional |
| Kofi Asante | 17 | 13 | 4,215.00 | 233 | Regular |
| Kwabena Sarfo | 14 | 9 | 2,331.00 | 232 | Regular |

![Four RFM customer segments as cards: Champions buy recently and often; At risk used to buy often but haven’t recently; New or occasional bought recently but rarely; Regulars are everyone in between.](/lesson-images/sql-level-2/rfm.svg)

Notes on the method:

- Recency is ordered \`DESC\`, so the *longest* gap gets band 1 and the most recent gets band 3, making 3 "good" for all three measures.
- \`'2026-12-31'\` is the date of the analysis. In live systems use \`date('now')\`, but fixing the date makes results repeatable, so you can check your work.
- Segment rules are business decisions, not SQL facts. Agree them with the people who'll use them.

#### 4. Turning analysis into action, responsibly

Customer analysis uses personal data. Use only what you need, keep results inside the business, and follow your country's data protection law (for example Ghana's Data Protection Act, Nigeria's NDPA, Kenya's Data Protection Act or the EU's GDPR). Marketing messages need the customer's agreement. The [Virtual Assistant](/courses/virtual-assistant-and-remote-work-skills) and [Cybersecurity Fundamentals](/courses/cybersecurity-fundamentals) courses cover this in more depth.

#### 5. Your turn

1. Change the repeat-rate query to count customers with **3 or more** orders.
2. Change the cohort query to use the **month** of the first order instead of the quarter.
3. In the RFM query, list everyone in the *At risk* segment (remove the LIMIT).

#### 6. Learn more

- [SQLite: window functions (NTILE)](https://www.sqlite.org/windowfunctions.html)
- [SQLite: date and time functions (julianday)](https://www.sqlite.org/lang_datefunc.html)
- [PostgreSQL: window function reference](https://www.postgresql.org/docs/current/functions-window.html)`,
          lecture_notes: `#### Key points
- Repeat purchase rate: buyers with 2+ completed orders divided by all buyers (95.0% in 2026).
- A cohort groups customers by when they first bought; read across a row to see retention.
- (month + 2) / 3 with whole numbers gives the quarter.
- RFM scores recency, frequency and monetary value with NTILE; segments are business rules.
- Fix the analysis date for repeatable results; show counts beside percentages; respect data protection law.

#### Words to know
- **Cohort:** customers who started in the same period.
- **Retention:** how many customers keep buying over time.
- **RFM:** recency, frequency and monetary value, a way to segment customers.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_04_03',
          section_id: 'sec_s2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of CTEs and customer analysis.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_25',
              lesson_id: 'les_s2_04_03',
              question: 'Why chain several CTEs instead of nesting subqueries?',
              options: [
                'Subqueries are not allowed to use GROUP BY or HAVING',
                'CTEs remove the need to write any joins between tables',
                'Each step gets a name and can be tested on its own',
                'Chained CTEs always run faster than any nested subquery',
              ],
              position: 1,
            },
            {
              id: 'q_s2_26',
              lesson_id: 'les_s2_04_03',
              question: 'What are the two parts of a recursive CTE?',
              options: [
                'An anchor query and a recursive query, joined by UNION ALL',
                'Two CROSS JOINs that pair each row with itself repeatedly',
                'A SELECT statement and an UPDATE statement joined by a COMMIT',
                'A view that stores the rows and an index that speeds them up',
              ],
              position: 2,
            },
            {
              id: 'q_s2_27',
              lesson_id: 'les_s2_04_03',
              question: 'What stops a recursive calendar CTE from running for ever?',
              options: [
                'A LIMIT placed in the anchor query and nowhere else',
                'Nothing is needed; recursion always stops by itself',
                'An ORDER BY clause in the final SELECT of the query',
                'A WHERE condition in the recursive part',
              ],
              position: 3,
            },
            {
              id: 'q_s2_28',
              lesson_id: 'les_s2_04_03',
              question: 'In the org-chart query, how does each new row find its manager?',
              options: [
                'It reads each manager’s name from a separate text file on the computer',
                'It joins staff.manager_id to the staff_id of rows already found',
                'It sorts the staff table alphabetically by each person’s name and role',
                'It uses NTILE to split the staff into levels of roughly equal size',
              ],
              position: 4,
            },
            {
              id: 'q_s2_29',
              lesson_id: 'les_s2_04_03',
              question: 'What is a cohort in customer analysis?',
              options: [
                'Customers grouped by when they first bought',
                'The biggest-spending customers, and no one else',
                'Customers grouped alphabetically by their surname',
                'A type of index used to find customers quickly',
              ],
              position: 5,
            },
            {
              id: 'q_s2_30',
              lesson_id: 'les_s2_04_03',
              question: 'Using whole numbers, what does (month + 2) / 3 give for month 8?',
              options: [
                '4',
                '3',
                '2',
                '3.33',
              ],
              position: 6,
            },
            {
              id: 'q_s2_31',
              lesson_id: 'les_s2_04_03',
              question: 'What do the letters RFM stand for?',
              options: [
                'Refund, follow-up and marketing messages',
                'Rank, filter and merge, three SQL steps',
                'Recency, frequency and monetary value',
                'Revenue, forecast and margin for the year',
              ],
              position: 7,
            },
            {
              id: 'q_s2_32',
              lesson_id: 'les_s2_04_03',
              question: 'Why fix the analysis date (such as 2026-12-31) instead of using today’s date?',
              options: [
                'So the query runs faster',
                'To hide recent orders',
                'Because date(\'now\') is not allowed in SQLite',
                'So results can be repeated and checked',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_05',
      course_id: 'crs_sql_level2_68',
      title: 'Module 5: Design and speed',
      position: 6,
      lessons: [
        {
          id: 'les_s2_05_01',
          section_id: 'sec_s2_05',
          title: '5.1 Good table design: keys, constraints and normalisation',
          type: 'article',
          summary: 'Primary, foreign and composite keys, constraints, foreign keys in SQLite, normalisation, types and dates.',
          implementation_tip: 'Switch on foreign keys in SQLite.',
          content: `### Good table design: keys, constraints and normalisation

Many "SQL problems" are really **design problems**: duplicated data that drifts out of step, missing links, and values that should never have been allowed in. This lesson shows what a sound design looks like, so you can spot trouble and design small databases yourself.

#### 1. Keys

- A **primary key** uniquely identifies each row: \`order_id\`, \`book_id\`. It can't be NULL or repeated.
- A **foreign key** is a column that points to a primary key in another table: \`orders.customer_id\` points to \`customers.customer_id\`.
- A **composite key** uses more than one column: \`stock\` is keyed on \`(branch_id, book_id)\`, because each book appears once *per branch*.

#### 2. Constraints: rules the database enforces

![Five constraints as cards: PRIMARY KEY makes each row unique; FOREIGN KEY makes links point to real rows; NOT NULL forbids blanks; UNIQUE forbids repeats; CHECK enforces a rule such as quantity greater than zero.](/lesson-images/sql-level-2/constraints.svg)

Here's a better-protected version of the order lines table:

\`\`\`sql
CREATE TABLE order_items_v2 (
  order_id   INTEGER NOT NULL REFERENCES orders(order_id),
  book_id    INTEGER NOT NULL REFERENCES books(book_id),
  quantity   INTEGER NOT NULL CHECK (quantity > 0),
  unit_price REAL    NOT NULL CHECK (unit_price >= 0),
  PRIMARY KEY (order_id, book_id)
);
\`\`\`

Now a quantity of 0, a negative price or the same book twice in one order is **rejected** with an error, instead of quietly spoiling every report later.

#### 3. Foreign keys in SQLite: switch them on

For historical reasons, SQLite **doesn't enforce foreign keys unless you ask**, once per connection:

\`\`\`sql
PRAGMA foreign_keys = ON;

INSERT INTO orders VALUES (2001, 999, 1, 3, '2027-01-02', 'completed');
-- Error: FOREIGN KEY constraint failed (there is no customer 999)
\`\`\`

PostgreSQL, SQL Server and MySQL (with its default InnoDB engine) always enforce them. Foreign keys can also say what happens when the parent row is deleted: \`ON DELETE CASCADE\` deletes the children too; \`ON DELETE RESTRICT\` blocks the delete. Choose deliberately: cascading deletes of orders is rarely what a business wants.

#### 4. Normalisation: each fact in one place

Imagine orders stored in one wide table with the customer's name and city repeated on every order:

| order_id | customer_name | customer_city | book_title | price |
|---|---|---|---|---|
| 1001 | Kofi Asante | Accra | The River Between Us | 85.00 |
| 1009 | Kofi Asante | Accra | Code for Everyone | 150.00 |
| 1020 | Kofi Asante | Acra | Money Basics | 95.00 |

Kofi's city is stored three times, and one copy has a typo. If he moves, every row must change. That's the problem **normalisation** solves: **store each fact once**, and link to it by key.

![Before and after normalisation: one wide table repeating customer and book details on every order becomes separate customers, books, orders and order_items tables linked by keys.](/lesson-images/sql-level-2/normalise.svg)

The usual rules, in plain words:

- **First normal form:** one value per cell. No \`"Fiction, Poetry"\` in a genre column, and no \`book1\`, \`book2\`, \`book3\` columns. A many-to-many relationship (orders contain many books; books appear in many orders) gets its own linking table, like \`order_items\`.
- **Second and third normal form:** every column describes the whole key and nothing else. The author's details belong with the book, not with the order line.

**Deliberate exceptions.** \`order_items.unit_price\` copies a price on purpose, because it records the price **at the time of sale**. If \`books.price\` changes next year, past revenue mustn't change. Reporting databases also often store wide, pre-joined tables for speed. Break the rules knowingly, not by accident.

#### 5. Types and dates

- SQLite is flexible about types ("type affinity"): it will store text in an INTEGER column unless you add a CHECK or declare the table \`STRICT\` (SQLite 3.37+). PostgreSQL rejects the wrong type outright.
- Store dates as ISO text \`YYYY-MM-DD\` in SQLite. That format sorts correctly and works with \`date()\` and \`strftime()\`. Other databases have real DATE and TIMESTAMP types; use them.
- Money: SQLite has no exact decimal type, so REAL can show tiny rounding errors. Round results for display, or store whole pesewas as INTEGER. PostgreSQL and SQL Server have exact \`NUMERIC\`/\`DECIMAL\` types for money.

#### 6. Your turn

1. Run \`PRAGMA foreign_keys = ON;\` then try to insert an order for customer 999. Read the error.
2. Create \`order_items_v2\` as above and try inserting a line with quantity 0.
3. Sketch tables for a book club: members, meetings and which members attended which meeting. What's the linking table and its key?

#### 7. Learn more

- [SQLite: foreign key support](https://www.sqlite.org/foreignkeys.html)
- [SQLite: CREATE TABLE and constraints](https://www.sqlite.org/lang_createtable.html)
- [SQLite: datatypes and type affinity](https://www.sqlite.org/datatype3.html)
- [PostgreSQL: constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Microsoft: primary and foreign key constraints](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints)`,
          lecture_notes: `#### Key points
- Primary keys identify rows; foreign keys link tables; composite keys use several columns.
- NOT NULL, UNIQUE and CHECK reject bad data before it spoils reports.
- SQLite enforces foreign keys only after PRAGMA foreign_keys = ON.
- Normalise: store each fact once and link by key; many-to-many needs a linking table.
- Copying unit_price into order_items is a deliberate exception: it records the price at the time of sale.

#### Words to know
- **Constraint:** a rule the database enforces on every insert and update.
- **Normalisation:** organising tables so each fact is stored once.
- **Linking table:** a table that connects two others in a many-to-many relationship.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_05_02',
          section_id: 'sec_s2_05',
          title: '5.2 Views, indexes and query plans',
          type: 'article',
          summary: 'Creating views, how indexes work, EXPLAIN QUERY PLAN, index-friendly conditions and when to index.',
          implementation_tip: 'Filter dates with ranges, not functions.',
          content: `### Views, indexes and query plans

As queries get longer and tables get bigger, two things matter: **not repeating yourself**, and **not waiting**. Views help with the first; indexes and query plans help with the second.

#### 1. Views: saved queries with a name

You've written "revenue per completed order" in almost every lesson. A **view** saves it once:

\`\`\`sql
CREATE VIEW IF NOT EXISTS order_revenue AS
SELECT o.order_id, o.order_date, o.branch_id, o.customer_id, o.staff_id,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY o.order_id;
\`\`\`

Now it behaves like a table:

\`\`\`sql
SELECT branch_id, COUNT(*) AS orders, ROUND(SUM(revenue), 2) AS revenue
FROM order_revenue
GROUP BY branch_id
ORDER BY branch_id;
\`\`\`

Result:

| branch_id | orders | revenue |
|---|---|---|
| 1 | 52 | 14,701.50 |
| 2 | 49 | 14,513.00 |
| 3 | 16 | 5,206.00 |
| 4 | 19 | 4,564.00 |

Things to know about views:

- A view stores the **query**, not the data. It always shows current data, and it runs the query each time it's used.
- Views give everyone **one definition** of a business number. If "revenue" changes to exclude something, fix the view and every report follows.
- Views can **limit access**: give a colleague a view without the email column instead of the whole customers table.
- Some databases also have **materialised views**, which store the results for speed and need refreshing. SQLite doesn't.

#### 2. What an index is

Without an index, finding customer 5's orders means reading **every row** of \`orders\`, like finding a topic in a book with no index by reading every page. An **index** is a sorted list of a column's values with pointers to the rows, so the database can jump straight to them.

\`\`\`sql
CREATE INDEX idx_orders_customer ON orders(customer_id);
\`\`\`

#### 3. Reading a query plan

Put \`EXPLAIN QUERY PLAN\` in front of a query and SQLite tells you **how** it would run it, without running it:

\`\`\`sql
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 5;
\`\`\`

| Before the index | After the index |
|---|---|
| \`SCAN orders\` | \`SEARCH orders USING INDEX idx_orders_customer (customer_id=?)\` |

![SCAN versus SEARCH: without an index the database reads every row of orders, one after another; with an index on customer_id it jumps straight to the matching rows.](/lesson-images/sql-level-2/scan-vs-search.svg)

**SCAN** means every row is read; **SEARCH … USING INDEX** means the index is used. With 146 orders you won't feel the difference; with 10 million you will. Your tool may show the plan slightly differently, but the words SCAN and SEARCH are the same. PostgreSQL's equivalent is \`EXPLAIN\` (and \`EXPLAIN ANALYZE\` to actually run it and time each step).

#### 4. Write conditions the index can use

Indexes work when the database can compare the **column itself**. Wrapping the column in a function usually hides it from the index:

| Condition (with an index on order_date) | Plan |
|---|---|
| \`WHERE order_date >= '2026-12-01'\` | \`SEARCH orders USING INDEX idx_orders_date (order_date>?)\` |
| \`WHERE substr(order_date, 1, 7) = '2026-12'\` | \`SCAN orders\` |

Both ask for December, but only the first can use the index. So for date filters, prefer **ranges**: \`order_date >= '2026-12-01' AND order_date < '2027-01-01'\`. The same goes for \`WHERE LOWER(email) = …\` (store emails in lower case instead, or use an expression index) and \`WHERE price * 1.1 > 100\` (write \`price > 100 / 1.1\`).

#### 5. When to add an index, and when not to

Good candidates:

- **Foreign key columns** you join on: \`orders.customer_id\`, \`order_items.order_id\`.
- Columns you **filter or sort** on often: \`orders.order_date\`.
- A **composite index** for combined filters: \`(branch_id, order_date)\` serves \`WHERE branch_id = 4 AND order_date >= …\`. Column order matters: it also serves filters on \`branch_id\` alone, but not on \`order_date\` alone.

Costs:

- Every index takes space and makes **inserts, updates and deletes slower**, because the index must be updated too.
- Small tables don't need them; the database may ignore an index if scanning is cheaper.
- Primary keys and UNIQUE columns are indexed automatically.

The rule: add an index to fix a **measured** slow query, check the plan changes from SCAN to SEARCH, and remove indexes nobody uses.

#### 6. Your turn

1. Create the \`order_revenue\` view and rewrite last lesson's repeat-rate query to use it.
2. Run EXPLAIN QUERY PLAN on a query filtering \`order_items\` by \`book_id\`. Add an index and run it again.
3. Rewrite \`WHERE strftime('%m', order_date) = '11'\` as a range that could use an index.

#### 7. Learn more

- [SQLite: CREATE VIEW](https://www.sqlite.org/lang_createview.html)
- [SQLite: CREATE INDEX](https://www.sqlite.org/lang_createindex.html)
- [SQLite: EXPLAIN QUERY PLAN](https://www.sqlite.org/eqp.html)
- [SQLite: how the query planner works](https://www.sqlite.org/queryplanner.html)
- [PostgreSQL: introduction to indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
- [PostgreSQL: using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [Use The Index, Luke: a free guide to SQL indexing](https://use-the-index-luke.com/)`,
          lecture_notes: `#### Key points
- A view is a saved query with a name; it stores no data and always shows current results.
- Views give one shared definition of a business number and can limit access to columns.
- An index lets the database SEARCH instead of SCAN; check with EXPLAIN QUERY PLAN.
- Functions on a column usually stop an index being used; filter with ranges instead.
- Index join and filter columns; indexes cost space and slow writes, so add them for measured needs.

#### Words to know
- **View:** a named, saved query that can be used like a table.
- **Index:** a sorted structure that helps find rows quickly.
- **Query plan:** the database's description of how it will run a query.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_05_03',
          section_id: 'sec_s2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of design, views and indexes.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_33',
              lesson_id: 'les_s2_05_03',
              question: 'What does a FOREIGN KEY constraint do?',
              options: [
                'Makes sure no two rows in a column share a value',
                'Encrypts the column so outsiders cannot read it',
                'Sorts the table by that column whenever it changes',
                'Makes sure a link points to a row that exists',
              ],
              position: 1,
            },
            {
              id: 'q_s2_34',
              lesson_id: 'les_s2_05_03',
              question: 'In SQLite, what must you run for foreign keys to be enforced?',
              options: [
                'SET STRICT = TRUE;',
                'PRAGMA foreign_keys = ON;',
                'Nothing; they are always enforced',
                'ENABLE KEYS;',
              ],
              position: 2,
            },
            {
              id: 'q_s2_35',
              lesson_id: 'les_s2_05_03',
              question: 'Which constraint rejects an order line with quantity 0?',
              options: [
                'NOT NULL on quantity',
                'CHECK (quantity > 0)',
                'UNIQUE (quantity)',
                'PRIMARY KEY (quantity)',
              ],
              position: 3,
            },
            {
              id: 'q_s2_36',
              lesson_id: 'les_s2_05_03',
              question: 'What is the main goal of normalisation?',
              options: [
                'Store each fact once and link to it by key',
                'Put all of the data into one wide table for speed',
                'Make every column a text column so anything fits',
                'Remove all of the keys so tables are independent',
              ],
              position: 4,
            },
            {
              id: 'q_s2_37',
              lesson_id: 'les_s2_05_03',
              question: 'Why does order_items store unit_price when books already has price?',
              options: [
                'SQLite requires every table to have a price column',
                'So that joins to the books table run a little faster',
                'To keep the price charged at the time of sale',
                'It is a design mistake that should be removed at once',
              ],
              position: 5,
            },
            {
              id: 'q_s2_38',
              lesson_id: 'les_s2_05_03',
              question: 'What does a view store?',
              options: [
                'A backup of the database',
                'An index',
                'A saved query, not a copy of the data',
                'A copy of the data that never changes',
              ],
              position: 6,
            },
            {
              id: 'q_s2_39',
              lesson_id: 'les_s2_05_03',
              question: 'In a query plan, what does SEARCH … USING INDEX mean compared with SCAN?',
              options: [
                'The query failed, and the database is searching the log for the cause',
                'The whole table was copied into a temporary index before being read',
                'The index was deleted, so every row must now be searched one at a time',
                'The database jumps to matching rows instead of reading every row',
              ],
              position: 7,
            },
            {
              id: 'q_s2_40',
              lesson_id: 'les_s2_05_03',
              question: 'Which date filter can use an index on order_date?',
              options: [
                'order_date >= \'2026-12-01\' AND order_date < \'2027-01-01\'',
                'order_date LIKE \'%-12-%\' AND order_date LIKE \'2026-%\'',
                'strftime(\'%m\', order_date) = \'12\' AND strftime(\'%Y\', order_date) = \'2026\'',
                'substr(order_date, 1, 7) = \'2026-12\' AND order_date IS NOT NULL',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_06',
      course_id: 'crs_sql_level2_68',
      title: 'Module 6: Changing data and real work',
      position: 7,
      lessons: [
        {
          id: 'les_s2_06_01',
          section_id: 'sec_s2_06',
          title: '6.1 Transactions, upserts and safe changes',
          type: 'article',
          summary: 'BEGIN, COMMIT and ROLLBACK, the safe-change routine, upserts, RETURNING, UPDATE from another table and soft deletes.',
          implementation_tip: 'SELECT first, then BEGIN.',
          content: `### Transactions, upserts and safe changes

Reading data can't break anything. **Changing** it can. This lesson shows how professionals change data so that either everything works or nothing changes, and how to undo a mistake before it's permanent.

#### 1. Transactions: all or nothing

Moving 2 copies of *Little Lion Learns to Swim* from Osu to Kumasi is **two** changes: subtract at Osu, add at Kumasi. If the power fails between them, two books vanish from the records. A **transaction** groups changes so they all happen, or none do:

\`\`\`sql
BEGIN;

UPDATE stock SET on_hand = on_hand - 2
WHERE branch_id = 1 AND book_id = 5;

UPDATE stock SET on_hand = on_hand + 2
WHERE branch_id = 4 AND book_id = 5;

COMMIT;
\`\`\`

![A transaction as a flow: BEGIN, then the changes, then a check; if everything is right, COMMIT makes it permanent; if not, ROLLBACK undoes every change since BEGIN.](/lesson-images/sql-level-2/transaction.svg)

- **BEGIN** starts the transaction (BEGIN TRANSACTION in SQL Server).
- **COMMIT** makes all the changes permanent.
- **ROLLBACK** undoes every change since BEGIN.

The guarantees are often called **ACID**: changes are **A**tomic (all or nothing), keep the database **C**onsistent (constraints hold), are **I**solated from other people's half-finished work, and are **D**urable once committed.

#### 2. The safe-change routine

Before any UPDATE or DELETE on real data:

1. **SELECT first.** Write the WHERE clause in a SELECT and check exactly which rows it returns.
2. **BEGIN** a transaction.
3. Run the UPDATE or DELETE, and read the row count your tool reports. Is it what the SELECT showed?
4. **Check** the result with another SELECT.
5. **COMMIT** if it's right, **ROLLBACK** if it isn't.

An UPDATE without WHERE changes **every row**. A transaction is your safety net.

#### 3. Upserts: insert, or update if it exists

Receiving new stock means *add a row if this book isn't stocked at this branch yet, otherwise add to the count*. That's an **upsert**. SQLite and PostgreSQL write it as INSERT … ON CONFLICT:

\`\`\`sql
INSERT INTO stock (branch_id, book_id, on_hand)
VALUES (4, 7, 5)
ON CONFLICT (branch_id, book_id)
DO UPDATE SET on_hand = on_hand + excluded.on_hand;
\`\`\`

Kumasi had no row for book 7 (*The Quiet Garden*), so this inserts one with **5** copies. Run it again and the conflict on the primary key \`(branch_id, book_id)\` turns it into an update, giving 10. \`excluded\` means "the row you tried to insert". The conflict target must be a primary key or UNIQUE constraint.

![An upsert as a decision: try to insert the stock row; if no row exists for that branch and book, insert it; if one already exists, add the new copies to it instead.](/lesson-images/sql-level-2/upsert.svg)

**Other databases:** MySQL uses \`INSERT … ON DUPLICATE KEY UPDATE\`; SQL Server and Oracle use \`MERGE\`. Same idea, different words.

#### 4. RETURNING: see what you changed

SQLite (3.35+) and PostgreSQL can return the changed rows straight away:

\`\`\`sql
UPDATE books
SET price = ROUND(price * 1.05, 2)
WHERE genre = 'Children'
RETURNING book_id, title, price;
\`\`\`

Result:

| book_id | title | price |
|---|---|---|
| 5 | Little Lion Learns to Swim | 47.25 |
| 9 | Market Day Maths | 57.75 |

That's a 5% rise on the two children's books, and you can see the new prices immediately, inside the transaction, before you commit. SQL Server's equivalent is \`OUTPUT\`.

#### 5. Updating from another table

To set each stock row to zero for books that were returned as *Damaged*, use a subquery in the WHERE (works everywhere) or UPDATE … FROM (SQLite 3.33+, PostgreSQL, SQL Server):

\`\`\`sql
UPDATE stock
SET on_hand = 0
WHERE book_id IN (SELECT book_id FROM returns WHERE reason = 'Damaged')
  AND branch_id = 1;
\`\`\`

#### 6. Deleting safely, and not deleting at all

- Write the DELETE as a SELECT first, inside a transaction.
- Many businesses never delete orders or customers. They **soft delete** with a column like \`is_active = 0\` or \`cancelled_on\`, so history and reports stay correct. Harbour Lane does this with \`status = 'cancelled'\`.
- Back up before big changes. In SQLite, the database is one file: copy it.

**Triggers** (a brief mention): a trigger runs SQL automatically when rows change, for example writing every price change into an audit table. They're powerful but hidden, so use them sparingly and document them.

#### 7. Your turn

1. Do the stock transfer in section 1 inside BEGIN … ROLLBACK. Check that Osu still has **8** copies of book 5 afterwards.
2. Repeat with COMMIT. Osu should have **6** and Kumasi **14**.
3. Run the upsert for book 7 at Kumasi twice and check the count after each run.

#### 8. Learn more

- [SQLite: transactions](https://www.sqlite.org/lang_transaction.html)
- [SQLite: upsert (ON CONFLICT)](https://www.sqlite.org/lang_upsert.html)
- [SQLite: RETURNING](https://www.sqlite.org/lang_returning.html)
- [SQLite: UPDATE, including UPDATE FROM](https://www.sqlite.org/lang_update.html)
- [SQLite: CREATE TRIGGER](https://www.sqlite.org/lang_createtrigger.html)
- [PostgreSQL: transactions tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html)`,
          lecture_notes: `#### Key points
- A transaction (BEGIN … COMMIT) makes several changes happen all together or not at all; ROLLBACK undoes them.
- Safe-change routine: SELECT first, BEGIN, change, check the row count, COMMIT or ROLLBACK.
- Upsert: INSERT … ON CONFLICT (key) DO UPDATE; excluded is the row you tried to insert.
- RETURNING shows the rows you changed (OUTPUT in SQL Server).
- Prefer soft deletes for business records; back up before big changes.

#### Words to know
- **Transaction:** a group of changes treated as one unit.
- **ACID:** atomic, consistent, isolated and durable, the guarantees of a transaction.
- **Upsert:** insert a row, or update it if it already exists.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_06_02',
          section_id: 'sec_s2_06',
          title: '6.2 SQL in real work: other databases, Python, security and AI',
          type: 'article',
          summary: 'Dialect differences, SQL from Python, SQL injection and placeholders, least privilege and working with AI.',
          implementation_tip: 'Never join user input into SQL.',
          content: `### SQL in real work: other databases, Python, security and AI

You can now write serious SQL. This lesson is about using it at work: moving between database products, running SQL from code safely, protecting data, and getting real help from AI without being misled.

#### 1. Same ideas, different dialects

Everything in this course is standard SQL, but each product has its own spelling for some things:

| Task | SQLite | PostgreSQL | MySQL | SQL Server |
|---|---|---|---|---|
| First 5 rows | \`LIMIT 5\` | \`LIMIT 5\` | \`LIMIT 5\` | \`SELECT TOP 5 …\` or \`OFFSET … FETCH\` |
| Join text | \`a \\|\\| b\` | \`a \\|\\| b\` | \`CONCAT(a, b)\` | \`a + b\` or \`CONCAT(a, b)\` |
| Month of a date | \`strftime('%m', d)\` | \`EXTRACT(MONTH FROM d)\` | \`MONTH(d)\` | \`MONTH(d)\` |
| Upsert | \`ON CONFLICT\` | \`ON CONFLICT\` | \`ON DUPLICATE KEY UPDATE\` | \`MERGE\` |
| Recursive CTE | \`WITH RECURSIVE\` | \`WITH RECURSIVE\` | \`WITH RECURSIVE\` | \`WITH\` |
| Case-insensitive match | \`LIKE\` (for English letters) | \`ILIKE\` | \`LIKE\` (usually) | \`LIKE\` (usually) |

Window functions, CTEs, joins, CASE, GROUP BY and HAVING work the same in all four. When you join a new team, spend an hour on their product's date functions and you'll be productive.

#### 2. Running SQL from Python

Python includes SQLite. This short program asks for a branch name and prints its completed orders and revenue:

![A Python program that connects to the Harbour Lane database, asks for a branch name, runs a parameterised query with a question-mark placeholder, and prints the order count and revenue for Osu.](/lesson-images/sql-level-2/python-sql.svg)

\`\`\`python
import sqlite3

con = sqlite3.connect("harbour_lane.db")
branch = input("Branch name: ")

rows = con.execute(
    """SELECT COUNT(*), ROUND(SUM(oi.quantity * oi.unit_price), 2)
       FROM orders o
       JOIN branches b ON b.branch_id = o.branch_id
       JOIN order_items oi ON oi.order_id = o.order_id
       WHERE o.status = 'completed' AND b.name = ?""",
    (branch,),
).fetchall()
print(rows)
con.close()
\`\`\`

The \`?\` is a **placeholder**, and \`(branch,)\` supplies the value. This is called a **parameterised query**. (To create \`harbour_lane.db\`, open the practice file in DB Browser for SQLite and save, or run it with Python's \`executescript\`.)

#### 3. SQL injection: the classic attack

Never build SQL by joining user input into a string, like \`"… WHERE b.name = '" + branch + "'"\`. If someone types:

\`\`\`text
x' OR '1'='1
\`\`\`

the query becomes \`WHERE b.name = 'x' OR '1'='1'\`, which is true for every row. Worse inputs can read other tables or delete data. This is **SQL injection**, still one of the most common causes of data breaches.

![Layers of defence against SQL injection: parameterised queries, least-privilege database accounts, input checks, and logging and monitoring.](/lesson-images/sql-level-2/injection.svg)

The defences:

1. **Always use parameterised queries** (placeholders). Every language and library supports them: \`?\` in SQLite and many others, \`%s\` in Python's PostgreSQL drivers, \`$1\` in Node.js's \`pg\`, \`@name\` in .NET.
2. **Least privilege:** the account an app or analyst uses should have only the rights it needs. A reporting account should be **read-only**, so even a bad query can't change data.
3. Validate input (length, type, allowed values), and never show raw database errors to users.

Placeholders work for **values**, not for table or column names. If users choose a column, compare their choice with an allowed list in your code.

#### 4. Working with AI helpers

AI assistants are genuinely useful for SQL: drafting a query from a description, explaining someone else's query, converting between dialects, and suggesting why one is slow. They also make confident mistakes: wrong column names, the fan-out bug, \`= NULL\`, a different database's functions.

![A conversation with an AI helper: the analyst shares the table structure, not real customer data, and asks for top 3 books per branch; the AI drafts a query with ROW_NUMBER; the analyst checks it against known totals before using it.](/lesson-images/sql-level-2/ai-sql.svg)

A routine that works:

1. **Give the structure, not the data:** paste the CREATE TABLE statements, not customer names and emails. Check your organisation's rules before sharing anything with an outside tool.
2. **Say which database** (SQLite, PostgreSQL…) and define your terms ("revenue means completed orders, from order_items").
3. **Read the query** using the processing order from Module 1. What's the grain after each join?
4. **Test it** against numbers you already know. Total revenue should still be GH₵38,984.50.
5. **Ask it to explain** any part you don't understand. Don't run what you can't read, especially UPDATE or DELETE.

Many tools now offer "talk to your data" features that write SQL for you. The same rules apply: it's a draft, and you're responsible for the answer.

#### 5. Your turn

1. Translate the top-3-books query (Module 2) into SQL Server style. What changes? (Hint: very little.)
2. Explain in your own words why \`?\` placeholders stop SQL injection.
3. Ask an AI helper to write the RFM query from Module 4 using only the table structure. Compare its answer with yours and list any differences.

#### 6. Learn more

- [Python: the sqlite3 module](https://docs.python.org/3/library/sqlite3.html)
- [OWASP: SQL injection](https://owasp.org/www-community/attacks/SQL_Injection)
- [OWASP: SQL injection prevention cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP: query parameterisation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html)
- [SQLite: JSON functions (for data from web apps)](https://www.sqlite.org/json1.html)`,
          lecture_notes: `#### Key points
- Core SQL is the same everywhere; dialects differ in LIMIT/TOP, text joining, dates and upserts.
- From code, always use parameterised queries with placeholders; never join user input into SQL.
- Use least-privilege, read-only accounts for reporting.
- With AI: share structure not personal data, name the database, read and test every query.
- Placeholders cover values only; check table or column names against an allowed list.

#### Words to know
- **Dialect:** one database product's version of SQL.
- **SQL injection:** an attack that sneaks SQL into a query through user input.
- **Parameterised query:** a query with placeholders whose values are passed separately.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_06_03',
          section_id: 'sec_s2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of transactions, security and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_s2_41',
              lesson_id: 'les_s2_06_03',
              question: 'What does ROLLBACK do?',
              options: [
                'Undoes every change since BEGIN',
                'Saves every change since BEGIN permanently',
                'Restarts the database server and the computer',
                'Deletes the table the changes were made to',
              ],
              position: 1,
            },
            {
              id: 'q_s2_42',
              lesson_id: 'les_s2_06_03',
              question: 'Why put a stock transfer in a transaction?',
              options: [
                'To make the two updates run faster than they would alone',
                'To hide the stock movement from every report and dashboard',
                'Because an UPDATE statement only works inside a transaction',
                'So both updates happen together or neither does',
              ],
              position: 2,
            },
            {
              id: 'q_s2_43',
              lesson_id: 'les_s2_06_03',
              question: 'What should you do before running an UPDATE on real data?',
              options: [
                'Run the same WHERE in a SELECT to see which rows it affects',
                'Delete the latest backup so there is space for the changes',
                'Turn off foreign keys so the update cannot be blocked by them',
                'Remove the WHERE clause so the update cannot miss any rows',
              ],
              position: 3,
            },
            {
              id: 'q_s2_44',
              lesson_id: 'les_s2_06_03',
              question: 'In INSERT … ON CONFLICT DO UPDATE, what does excluded refer to?',
              options: [
                'Rows that were filtered out by WHERE',
                'A special table called excluded',
                'The row you tried to insert',
                'The existing row that was deleted',
              ],
              position: 4,
            },
            {
              id: 'q_s2_45',
              lesson_id: 'les_s2_06_03',
              question: 'Which database uses MERGE (rather than ON CONFLICT) for upserts?',
              options: [
                'PostgreSQL',
                'SQL Server',
                'None of them',
                'SQLite',
              ],
              position: 5,
            },
            {
              id: 'q_s2_46',
              lesson_id: 'les_s2_06_03',
              question: 'How do you stop SQL injection in code that runs queries?',
              options: [
                'Join the user’s input straight into the SQL string',
                'Ask users politely not to type any quote marks',
                'Turn all input into capital letters before using it',
                'Use parameterised queries with placeholders',
              ],
              position: 6,
            },
            {
              id: 'q_s2_47',
              lesson_id: 'les_s2_06_03',
              question: 'What kind of database account should a reporting analyst use?',
              options: [
                'The administrator account, so no report is ever blocked',
                'A shared account with the password written on the wall',
                'A read-only account with only the rights needed',
                'Any account at all, since reports can never cause harm',
              ],
              position: 7,
            },
            {
              id: 'q_s2_48',
              lesson_id: 'les_s2_06_03',
              question: 'What should you share with an AI helper when asking for a query?',
              options: [
                'Nothing about the tables, so it has to guess the names',
                'The table structure, not real personal data',
                'Your database password so it can run the query itself',
                'A full copy of the customer table, with every email',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_s2_07',
      course_id: 'crs_sql_level2_68',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_s2_07_01',
          section_id: 'sec_s2_07',
          title: '7.1 Capstone: Harbour Lane’s 2026 business review',
          type: 'article',
          summary: 'Answer the owner’s seven questions with tested queries and present the findings in plain words.',
          implementation_tip: 'Check every answer against the test-case table.',
          content: `### Capstone: Harbour Lane's 2026 business review

Time to put it all together. Adwoa, the owner, wants a **2026 business review** on one page. You'll write the queries, check them against test cases, and present the answers in plain words.

#### 1. The brief

Adwoa's questions:

1. How much did we sell in 2026, and what was the **gross profit**?
2. How did **monthly revenue** trend, and what was the **month-on-month growth** in December?
3. What are the **top 3 books in each branch**?
4. How is **Kumasi** doing in its first six months?
5. What is our **net revenue** after returns?
6. How many customers **came back**, and who never bought at all?
7. Which **member of staff** served the most revenue, and how much did each manager's **whole team** bring in?

![A one-page business review dashboard for Harbour Lane Books 2026: key figures for revenue, gross profit, net revenue and repeat rate; a monthly revenue line; and bars for revenue by branch.](/lesson-images/sql-level-2/capstone.svg)

#### 2. Plan before you write

For each question, write down: **which tables**, **what one row means** in the answer, and **which technique**. For example: *Q3: orders, order_items, books, branches; one row per branch and position; ranking with ROW_NUMBER in a CTE.* Build each answer from small CTEs you can test on their own. The \`order_revenue\` view from Module 5 saves a lot of typing.

#### 3. The tasks

**Task 1: totals and profit.** Total completed revenue, and gross profit as \`SUM(quantity * (unit_price - cost))\`, joining \`books\` for cost. Show profit as a percentage of revenue (use NULLIF and 100.0).

**Task 2: the monthly trend.** Monthly revenue with a running total, a 3-month moving average and month-on-month growth with LAG. Round money to 2 decimal places and percentages to 1.

**Task 3: top books per branch.** Top 3 by copies with ROW_NUMBER (tie-breaker: title). Then try DENSE_RANK and note any branch where ties add extra rows.

**Task 4: Kumasi's first six months.** A gap-free table of Kumasi revenue for all 12 months using a recursive calendar CTE, LEFT JOIN and COALESCE. Add the branch's share of total revenue in each month from July.

**Task 5: net revenue.** Aggregate sales and refunds separately per book, then join, avoiding fan-out. Total the net column.

**Task 6: customers.** Repeat purchase rate; customers who never ordered (NOT EXISTS); and an RFM table listing the *Champions*.

**Task 7: staff and teams.** Revenue served by each staff member, ranked. Then, for each branch manager, use a recursive CTE to total their whole team's revenue.

#### 4. Test cases: check before you present

If your query gives these numbers, it's right. If not, check the status filter, the grain and fan-out first.

| Check | Expected |
|---|---|
| Completed orders | 136 |
| Total completed revenue | GH₵38,984.50 |
| Gross profit (and margin) | GH₵15,887.50 (40.8%) |
| Best month | 2026-12, GH₵5,780.00 |
| December growth on November | 52.5% |
| Osu's number 1 book | Little Lion Learns to Swim (28 copies) |
| Kumasi revenue, July to December | GH₵4,564.00 |
| Net revenue after returns | GH₵38,164.50 |
| Customers who never ordered | 4 |
| Top customer by spend | Kofi Asante, GH₵4,215.00 |
| Top staff member by revenue served | Kofi Annan-Ayeh, GH₵8,278.00 |
| Abena Tetteh's team (Osu) | GH₵14,701.50 |

#### 5. Present it

Adwoa doesn't read SQL. Write the review as **short findings with numbers**, then attach the queries for anyone who wants to check. For example:

> *2026 revenue was GH₵38,984.50, with a gross margin of 40.8%. December was our best month (GH₵5,780.00, up 52.5% on November). Kumasi brought in GH₵4,564.00 in its first six months. Returns cost us GH₵820.00…*

Good habits for the write-up:

- **State the definitions:** "revenue = completed orders, at the price charged".
- **Show counts beside percentages**, especially for small groups like cohorts.
- **Say what the data can't tell you**: one year of data can't show seasonality for certain; Kumasi's six months include its opening rush.
- **End with two or three suggestions**, for example stocking the books Kumasi hasn't sold, or a "we miss you" offer for At-risk customers.

#### 6. Stretch goals

- Save your key queries as **views** (\`monthly_revenue\`, \`book_net_revenue\`) so next year's review takes minutes.
- Add an **index** that would help Task 4 and check the query plan.
- Write a short **Python script** that runs one query with a parameter (the branch name) and prints the result.
- Ask an AI helper to review one of your queries for mistakes, and note whether its suggestions were right.

#### 7. Learn more

- [SQLite: window functions](https://www.sqlite.org/windowfunctions.html)
- [SQLite: the WITH clause](https://www.sqlite.org/lang_with.html)
- [SQLite: the SELECT statement](https://www.sqlite.org/lang_select.html)`,
          lecture_notes: `#### Key points
- Plan each question: tables, grain and technique; build answers from small, tested CTEs.
- Check against the test cases: 136 completed orders, GH₵38,984.50 revenue, GH₵38,164.50 net.
- Present findings in plain words with numbers, definitions and limits; attach the SQL.
- Save repeatable work as views.

#### Words to know
- **Gross profit:** revenue minus the cost of the goods sold.
- **Gross margin:** gross profit as a percentage of revenue.
- **Test case:** a known answer used to check a query is right.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_s2_07_02',
          section_id: 'sec_s2_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, quick reference, course numbers, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

You've covered a lot. This lesson pulls it together and helps you prepare for the final test.

![The big picture of SQL Level 2 as six cards: read and shape data; window functions; combining data; step-by-step analysis; design and speed; and safe changes in real work.](/lesson-images/sql-level-2/big-picture.svg)

#### 1. The ideas that matter most

- **Know the grain** after every join. Most wrong answers come from counting order lines as orders, or from fan-out.
- **Processing order:** FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Window functions run after GROUP BY, so filter on them in an outer query.
- **NULL is unknown:** use IS NULL, COALESCE and NULLIF; avoid NOT IN with lists that might contain NULL.
- **Windows keep rows:** PARTITION BY to group, ORDER BY to order, a frame to choose neighbours.
- **Aggregate, then join** when combining two "many" tables.
- **Change data safely:** SELECT first, BEGIN, check, COMMIT or ROLLBACK.

#### 2. Quick reference

| You want | Use |
|---|---|
| Rows into columns | \`SUM(CASE WHEN … THEN x ELSE 0 END)\` |
| Share of total | \`x / SUM(x) OVER ()\` |
| Top N per group | \`ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC)\` in a CTE, then \`WHERE rn <= N\` |
| Running total | \`SUM(x) OVER (ORDER BY d)\` |
| Moving average | \`AVG(x) OVER (ORDER BY d ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)\` |
| Change on last period | \`x - LAG(x) OVER (ORDER BY d)\` |
| Rows with no match | \`WHERE NOT EXISTS (SELECT 1 FROM … WHERE …)\` |
| Every combination | \`CROSS JOIN\`, then \`LEFT JOIN\` the facts and \`COALESCE\` |
| A calendar or hierarchy | \`WITH RECURSIVE\` |
| Insert or update | \`INSERT … ON CONFLICT (key) DO UPDATE\` |
| See a query's plan | \`EXPLAIN QUERY PLAN\` |

#### 3. Numbers from the course

- 2026 completed revenue: **GH₵38,984.50**; net after returns: **GH₵38,164.50**.
- December grew **52.5%** on November.
- Repeat purchase rate: **95.0%**; customers who never ordered: **4**.

#### 4. Common mistakes

| Mistake | Fix |
|---|---|
| \`WHERE email = NULL\` | \`WHERE email IS NULL\` |
| COUNT(*) after joining order lines | \`COUNT(DISTINCT o.order_id)\` |
| Window function in WHERE | Compute it in a CTE, filter outside |
| ROW_NUMBER without a tie-breaker | Add a second ORDER BY column |
| Right-table filter in WHERE after a LEFT JOIN | Move it into ON |
| Joining sales and returns, then SUM | Aggregate each first, then join |
| Recursive CTE with no stop | Add a WHERE condition or depth limit |
| UPDATE with no WHERE | SELECT first, inside a transaction |
| Joining user input into SQL | Parameterised queries |

#### 5. Preparing for the final test

- The test has **30 questions** in **45 minutes**, and you need **70%** to pass.
- Retake any module quiz where you scored less than full marks.
- Re-run a few queries from each module on the practice database. Being able to *predict* the result is the best preparation.
- Read each question carefully: many test the difference between similar ideas (RANK and DENSE_RANK, UNION and UNION ALL, WHERE and HAVING).

#### 6. Where next

- [Python for Data Analysis](/courses/python-for-data-analysis): take query results into pandas and charts.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): connect your queries to live dashboards.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): use SQL safely inside an application.
- The [Data Analyst career path](/career-paths/data-analyst) shows how these fit together.

Good luck with the final test.`,
          lecture_notes: `#### Key points
- Know the grain, the processing order and how NULL behaves.
- Windows keep rows; aggregate "many" tables separately before joining.
- Change data inside transactions, with SELECT first.
- The final test is 30 questions in 45 minutes; 70% to pass.

#### Words to know
- **Quick reference:** a short table of patterns to look up while you work.
- **Pass mark:** the score needed to pass the final test, here 70%.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
