import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** SQL for Beginners. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const SQL_BEGINNERS_COURSE: Course = {
  id: 'crs_sql_beginners_52',
  instructor_id: 'usr_instructor_001',
  title: 'SQL for Beginners',
  slug: 'sql-for-beginners',
  description: 'Learn SQL, the language used to ask questions of databases, from your very first query. Understand tables, rows, columns and keys; write SELECT queries; filter and sort with WHERE and ORDER BY; summarise data with COUNT, SUM, AVG, GROUP BY and HAVING; combine tables with INNER and LEFT JOIN; break big questions into subqueries and common table expressions; work with dates and messy text; create and safely change data; and use AI to write and explain SQL while checking every result. You practise on a ready-made bookshop database in a free tool that runs in your browser. No coding experience needed. Ends with a capstone analysis and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Get exact answers from databases yourself, instead of waiting for someone else to pull the numbers.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'SELECT Queries',
    'Filtering & Sorting',
    'Aggregates & GROUP BY',
    'Joining Tables',
    'Subqueries & CTEs',
    'Dates & Text Functions',
    'Creating & Changing Data Safely',
    'Using AI to Write and Check SQL',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/sql-for-beginners.svg',
  is_published: true,
  created_at: '2026-12-25T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_sql_beginners_52',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_sqb_00',
      course_id: 'crs_sql_beginners_52',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_sqb_00_00',
          section_id: 'sec_sqb_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set up your free SQL tool in Module 1 before you start practising.',
          content: `### Welcome to SQL for Beginners

Almost every app, shop, bank, school and hospital keeps its information in a **database**. When someone asks "How many customers ordered last month?" or "Which product sells best in each city?", the answer is usually sitting in that database, waiting for someone to ask the right question.

**SQL** (often said "sequel" or "S-Q-L") is the language for asking those questions. It is one of the most useful skills in tech and business: data analysts, developers, product managers, marketers and operations staff all use it. And it reads almost like English:

\`\`\`sql
SELECT title, price
FROM books
WHERE price < 100;
\`\`\`

That asks for the title and price of every book that costs less than 100. By the end of this course you'll write questions like that, and much bigger ones, with confidence.

![How SQL works: you write a question in SQL, the database finds the matching rows in its tables, and it returns a small table of answers.](/lesson-images/sql-beginners/what-sql-does.svg)

#### 1. What you'll be able to do by the end

- Explain tables, rows, columns, primary keys and foreign keys, and read a database diagram.
- Write \`SELECT\` queries that pick, rename and calculate columns.
- Filter and sort results with \`WHERE\`, \`ORDER BY\`, \`LIMIT\` and \`DISTINCT\`, and handle missing values (\`NULL\`) correctly.
- Summarise data with \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`, \`GROUP BY\` and \`HAVING\`.
- Combine tables with \`INNER JOIN\` and \`LEFT JOIN\`, and avoid the common join mistakes.
- Break big questions into steps with subqueries and \`WITH\` (common table expressions).
- Work with dates, clean messy text and label data with \`CASE\`.
- Create tables and add, change and delete data safely.
- Use AI to write and explain SQL, and check every result before you trust it.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No coding or database experience needed |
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

**A running example.** You'll follow *Amara*, a made-up assistant at **Harbour Lane Books**, a small chain of three bookshops in Accra and Tema, Ghana. Her manager keeps asking questions: "What sold best last month?", "Which customers haven't come back?", "Is the new Tema branch doing well?". Amara has never used a database before. You'll learn alongside her, using the same practice database. Prices are in Ghana cedis (GH₵), but SQL works the same with any currency, in any country.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Databases and your first query** | Tables, keys and your practice database; SELECT and FROM | About 1 hour 15 minutes |
| **2. Filtering and sorting** | WHERE, AND, OR, IN, LIKE and NULL; ORDER BY, LIMIT, DISTINCT, calculations and CASE | About 1 hour 30 minutes |
| **3. Summarising data** | COUNT, SUM, AVG, MIN and MAX; GROUP BY and HAVING | About 1 hour 15 minutes |
| **4. Combining tables** | INNER JOIN; LEFT JOIN, missing matches and join mistakes | About 1 hour 30 minutes |
| **5. Bigger questions** | Subqueries and WITH; dates, text and ranking | About 1 hour 30 minutes |
| **6. SQL in real work** | Creating and changing data safely; SQL with AI, security and good habits | About 1 hour 15 minutes |
| **7. Capstone and final test** | A full analysis of the bookshop data, then revision | About 2 hours |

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

- **A computer** with a modern web browser. A large screen makes writing queries much easier than a phone.
- **A free SQL tool.** Module 1 shows you how to set one up in a few minutes, with nothing to install if you use a browser-based tool.
- **About 3 hours a week**, ideally in short sessions where you type the examples yourself.

**Type every example yourself.** Copying and pasting is tempting, but typing builds the habit of writing SQL. When something doesn't work, read the error message: it usually tells you exactly what's wrong.

#### 6. Which "SQL" does this course teach?

There are several database systems (SQLite, PostgreSQL, MySQL, SQL Server, BigQuery and others). They all use SQL, with small differences, a bit like British and American English. This course practises on **SQLite** because it is free and runs in your browser, and it points out the main differences as you go. About 90% of what you learn works everywhere.

#### 7. Related ReactJav courses

- [Data Analysis with AI](/courses/data-analysis-with-ai): spreadsheets, charts and reports, a natural partner to SQL.
- [Python 1: Beginner](/courses/python-1-beginner): the next step for working with bigger data.
- The [Data Analyst career path](/career-paths/data-analyst) shows how these courses fit together.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- SQL is the language for asking questions of databases, and it reads almost like English.
- You practise on a made-up bookshop database in a free SQLite tool.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).
- Type the examples yourself and read error messages carefully.

#### Words to know
- **Database:** an organised collection of data, usually stored in tables.
- **SQL:** Structured Query Language, used to read and change data in a database.
- **Query:** a question written in SQL.
- **SQLite:** a free, lightweight database system used for practice in this course.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_sqb_00_01',
          section_id: 'sec_sqb_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_pre_1',
              lesson_id: 'les_sqb_00_01',
              question: 'What is SQL mainly used for?',
              options: [
                'Editing photos and videos on a computer',
                'Sending emails to many people at once',
                'Asking questions of data stored in databases',
                'Designing the colours and layout of websites',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_pre_2',
              lesson_id: 'les_sqb_00_01',
              question: 'In a database table, what is a row?',
              options: [
                'One type of information, such as every email address',
                'The name of the whole database',
                'One record, such as one customer or one order',
                'A rule that stops wrong data being saved',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_pre_3',
              lesson_id: 'les_sqb_00_01',
              question: 'Which SQL keyword keeps only the rows that match a condition?',
              options: [
                'SELECT',
                'WHERE',
                'GROUP BY',
                'ORDER BY',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_pre_4',
              lesson_id: 'les_sqb_00_01',
              question: 'What does NULL mean in a database?',
              options: [
                'The value is the number zero',
                'The row has been deleted',
                'The value is an empty line of text',
                'The value is missing or unknown',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_pre_5',
              lesson_id: 'les_sqb_00_01',
              question: 'You want the total sales for each branch. Which feature do you need?',
              options: [
                'GROUP BY with SUM',
                'WHERE with BETWEEN',
                'ORDER BY with LIMIT',
                'DISTINCT with LIKE',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_sqb_pre_6',
              lesson_id: 'les_sqb_00_01',
              question: 'What does a JOIN do?',
              options: [
                'Sorts one table by two of its columns at once',
                'Copies a whole table across to another database',
                'Deletes any rows that appear in both of two tables',
                'Combines rows from two tables that are related',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_sqb_pre_7',
              lesson_id: 'les_sqb_00_01',
              question: 'An AI assistant writes a SQL query for you. What should you do before trusting the result?',
              options: [
                'Check the query and test the numbers against something you know',
                'Only check it when the AI itself says that it is unsure',
                'Nothing, because AI tools are better at SQL than people',
                'Run it twice to make sure it gives the same answer both times',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_sqb_pre_8',
              lesson_id: 'les_sqb_00_01',
              question: 'Before running a query that deletes rows, what is the safest first step?',
              options: [
                'Run it on the real data quickly before anyone else notices',
                'Run the same condition as a SELECT to see which rows match',
                'Delete everything first, then add back the rows you still need',
                'Turn off the database’s safety checks so nothing blocks it',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_01',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 1: Databases and your first query',
      position: 2,
      lessons: [
        {
          id: 'les_sqb_01_01',
          section_id: 'sec_sqb_01',
          title: '1.1 Databases, tables and your practice database',
          type: 'article',
          summary: 'Tables, rows, columns and keys, and setting up the Harbour Lane Books practice database.',
          implementation_tip: 'Run the setup script once and check you see 8 books.',
          content: `### Databases, tables and your practice database

Before writing any SQL, it helps to picture how a database stores information. The good news: if you've used a spreadsheet, you already understand most of it.

#### 1. Tables, rows and columns

A database holds **tables**. Each table is about one kind of thing: customers, books, orders.

- Each **row** is one record: one customer, one book, one order.
- Each **column** is one piece of information about every record: a name, a price, a date.
- Every value in a column has the same **type**: text, a whole number, a decimal number or a date.

![A static table called customers with columns customer_id, name, city and email, and four rows of made-up customers. One row is a record; one column is a type of information.](/lesson-images/sql-beginners/table-anatomy.svg)

#### 2. How a database differs from a spreadsheet

| | Spreadsheet | Database |
|---|---|---|
| **Size** | Slows down after tens of thousands of rows | Handles millions of rows easily |
| **Rules** | Anyone can type anything anywhere | Each column has a type and rules |
| **Many users** | Edits can clash | Many people and apps can use it at once |
| **Questions** | Formulas, filters and pivot tables | SQL queries |

Databases split information into several related tables instead of one huge sheet. A customer's name is stored **once**, in the customers table, not copied onto every order. That keeps data consistent: change it once and it's right everywhere.

#### 3. Keys: how tables connect

- A **primary key** is a column that uniquely identifies each row, such as \`customer_id\`. No two customers share one, and it is never empty.
- A **foreign key** is a column in one table that points to the primary key of another. The orders table has a \`customer_id\` column saying *which* customer placed each order.

![The five tables of the Harbour Lane Books practice database: branches, books, customers, orders and order_items, with arrows showing that orders point to customers and branches, and order items point to orders and books.](/lesson-images/sql-beginners/bookshop-tables.svg)

In our bookshop database, **orders** links to **customers** and **branches**, and **order_items** links each order to the **books** in it. You'll use these links in Module 4.

#### 4. Set up your practice database

You need a tool where you can type SQL and see the results. Pick one:

- **SQLite Online** runs in your web browser, with nothing to install. Open the site, make sure **SQLite** is selected, paste the script below into the editor and press **Run**.
- **DB Browser for SQLite** is a free desktop app for Windows, Mac and Linux. Create a new database file, open the **Execute SQL** tab, paste the script and run it.

> **Free route:** Both tools are free. You don’t need an account for either, and everything in this course works in both.

> **Changes often (last checked December 2026).** Browser tools sometimes change their layout or menus. For the current details, see [SQLite Online](https://sqliteonline.com/).

**Copy this whole script and run it once.** It creates the five tables and fills them with made-up data:

\`\`\`sql
-- Harbour Lane Books: practice database for SQL for Beginners
-- Made-up data. Paste all of this into your SQL tool and run it once.

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS branches;

CREATE TABLE branches (
  branch_id INTEGER PRIMARY KEY,
  name      TEXT NOT NULL,
  city      TEXT NOT NULL,
  opened_on TEXT
);

CREATE TABLE books (
  book_id INTEGER PRIMARY KEY,
  title   TEXT NOT NULL,
  author  TEXT NOT NULL,
  genre   TEXT,
  price   REAL NOT NULL
);

CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  city        TEXT,
  email       TEXT,
  joined_on   TEXT
);

CREATE TABLE orders (
  order_id    INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(customer_id),
  branch_id   INTEGER REFERENCES branches(branch_id),
  order_date  TEXT NOT NULL,
  status      TEXT NOT NULL
);

CREATE TABLE order_items (
  order_id   INTEGER REFERENCES orders(order_id),
  book_id    INTEGER REFERENCES books(book_id),
  quantity   INTEGER NOT NULL,
  unit_price REAL NOT NULL
);

INSERT INTO branches VALUES
  (1, 'Osu', 'Accra', '2019-03-01'),
  (2, 'East Legon', 'Accra', '2021-07-15'),
  (3, 'Tema Harbour', 'Tema', '2024-02-10');

INSERT INTO books VALUES
  (1, 'The River Between Us', 'Abena Mensah', 'Fiction', 85.00),
  (2, 'Cooking with Grandma', 'Kwame Boateng', 'Cookery', 120.00),
  (3, 'Code for Everyone', 'Lina Haddad', 'Technology', 150.00),
  (4, 'Stars Over Kumasi', 'Abena Mensah', 'Fiction', 70.00),
  (5, 'Little Lion Learns to Swim', 'Efua Owusu', 'Children', 45.00),
  (6, 'Money Basics', 'Daniel Ofori', 'Business', 95.00),
  (7, 'The Quiet Garden', 'Sara Lindqvist', 'Fiction', 60.00),
  (8, 'Data Made Simple', 'Lina Haddad', 'Technology', 130.00);

INSERT INTO customers VALUES
  (1, 'Kofi Asante', 'Accra', 'kofi@example.com', '2023-01-12'),
  (2, 'Esi Quaye', 'Accra', NULL, '2023-05-30'),
  (3, 'Ama Darko', 'Tema', 'ama@example.com', '2024-02-11'),
  (4, 'Yaw Mensah', 'Kumasi', 'yaw@example.com', '2024-06-03'),
  (5, 'Akosua Badu', 'Accra', 'akosua@example.com', '2025-01-20'),
  (6, 'Kwesi Arthur', 'Tema', NULL, '2025-03-08'),
  (7, 'Nana Adjei', 'Accra', 'nana@example.com', '2025-11-02'),
  (8, 'Efia Sarpong', 'Cape Coast', 'efia@example.com', '2026-04-18');

INSERT INTO orders VALUES
  (101, 1, 1, '2026-01-05', 'completed'),
  (102, 2, 1, '2026-01-09', 'completed'),
  (103, 3, 3, '2026-01-14', 'completed'),
  (104, 1, 2, '2026-02-02', 'completed'),
  (105, 4, 2, '2026-02-11', 'cancelled'),
  (106, 5, 1, '2026-02-20', 'completed'),
  (107, 3, 3, '2026-03-03', 'completed'),
  (108, 6, 3, '2026-03-15', 'completed'),
  (109, 2, 2, '2026-03-28', 'completed'),
  (110, 5, 2, '2026-04-06', 'completed'),
  (111, 7, 1, '2026-04-19', 'completed'),
  (112, 1, 1, '2026-05-02', 'pending');

INSERT INTO order_items VALUES
  (101, 1, 1, 85.00),
  (101, 5, 2, 45.00),
  (102, 3, 1, 150.00),
  (103, 2, 1, 120.00),
  (103, 4, 1, 70.00),
  (104, 8, 1, 130.00),
  (104, 3, 1, 150.00),
  (105, 6, 2, 95.00),
  (106, 1, 1, 85.00),
  (106, 4, 2, 70.00),
  (107, 5, 3, 45.00),
  (108, 2, 1, 120.00),
  (108, 6, 1, 95.00),
  (109, 1, 1, 85.00),
  (110, 3, 1, 150.00),
  (110, 8, 1, 130.00),
  (111, 4, 1, 70.00),
  (111, 1, 1, 85.00),
  (112, 2, 2, 120.00);
\`\`\`

Then run this to check it worked:

\`\`\`sql
SELECT * FROM books;
\`\`\`

You should see 8 books. If you see an error, make sure you copied the whole script, from the first line to the last. If you close the browser tool, you may need to run the script again next time: that's normal, and it always gives you a fresh copy of the data.

#### 5. Amara's first look

Amara opens the practice database and runs \`SELECT * FROM customers;\`. She sees 8 customers, two of them with no email address (shown as NULL). "So every customer has an ID, and orders refer to that ID," she notes. "That's how the database knows who bought what."

#### Your turn

1. Set up the practice database in one of the tools above.
2. Run \`SELECT * FROM\` for each of the five tables. How many rows does each have?
3. In the orders table, find the column that links to customers, and the one that links to branches.

#### Official pages

- [SQLite Online](https://sqliteonline.com/): browser-based SQL tool
- [DB Browser for SQLite](https://sqlitebrowser.org/): free desktop app
- [SQLite data types](https://www.sqlite.org/datatype3.html): how SQLite stores text, numbers and dates`,
          lecture_notes: `#### Key points
- A database stores data in tables; each row is a record and each column is one kind of information.
- Related data is split into several tables, and each fact is stored once.
- A primary key uniquely identifies each row; a foreign key points to a row in another table.
- The practice database has five tables: branches, books, customers, orders and order_items.

#### Words to know
- **Table:** a set of rows and columns about one kind of thing.
- **Row (record):** one item in a table, such as one customer.
- **Column (field):** one piece of information stored for every row.
- **Primary key:** a column whose value is unique for every row.
- **Foreign key:** a column that refers to the primary key of another table.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_sqb_01_02',
          section_id: 'sec_sqb_01',
          title: '1.2 SELECT and FROM: your first queries',
          type: 'article',
          summary: 'Choosing columns, SELECT *, aliases, calculations, LIMIT, comments and error messages.',
          implementation_tip: 'Type every example yourself instead of pasting it.',
          content: `### SELECT and FROM: your first queries

Every question you ask in SQL starts the same way: **which columns** do you want, and **from which table**?

#### 1. The shape of a query

\`\`\`sql
SELECT title, author
FROM books;
\`\`\`

- \`SELECT\` lists the columns you want, separated by commas.
- \`FROM\` names the table.
- The semicolon \`;\` marks the end of the query.

SQL keywords aren't case-sensitive: \`select\` works as well as \`SELECT\`. Writing keywords in capitals is a common habit because it makes queries easier to read.

![An animated table of books where only the title and author columns light up, showing that SELECT picks columns.](/lesson-images/sql-beginners/select-columns.svg)

#### 2. Every column: SELECT *

\`SELECT *\` means "every column":

\`\`\`sql
SELECT * FROM customers;
\`\`\`

It's handy for a first look at a table. In real work, list the columns you need instead: it's clearer, faster on big tables, and doesn't break when someone adds a column.

#### 3. Renaming columns with AS

Use \`AS\` to give a column a clearer name in the results. This is called an **alias**:

\`\`\`sql
SELECT title AS book_title,
       price AS price_ghs
FROM books;
\`\`\`

The table itself doesn't change; only the heading in your results does.

#### 4. Calculations in SELECT

You can calculate new columns from existing ones:

\`\`\`sql
SELECT title,
       price,
       price * 0.9 AS price_after_10_percent_off
FROM books;
\`\`\`

SQL understands \`+\`, \`-\`, \`*\` (multiply) and \`/\` (divide). One trap: in SQLite and some other systems, dividing two whole numbers gives a whole number, so \`7 / 2\` gives \`3\`. Write \`7.0 / 2\` to get \`3.5\`.

#### 5. Just a few rows: LIMIT

Big tables can have millions of rows. Add \`LIMIT\` to see only the first few:

\`\`\`sql
SELECT * FROM orders
LIMIT 5;
\`\`\`

> **Changes often (last checked December 2026).** SQLite, PostgreSQL and MySQL use LIMIT. SQL Server uses SELECT TOP 5 instead, and some systems also accept FETCH FIRST 5 ROWS ONLY. For the current details, see [the SQLite SELECT reference](https://www.sqlite.org/lang_select.html).

#### 6. Comments and layout

Anything after \`--\` on a line is a **comment**: the database ignores it. Use comments to explain why a query exists:

\`\`\`sql
-- Books for the January price review
SELECT title, price
FROM books;
\`\`\`

Spaces and line breaks don't matter to the database, so lay queries out to be easy to read: one clause per line, columns lined up.

#### 7. Reading error messages

Mistakes are normal. Common ones:

- **"no such column"**: a column name is misspelled, or it's in a different table.
- **"no such table"**: the table name is misspelled, or the setup script didn't run.
- **"syntax error near ..."**: often a missing comma between columns, or a comma after the last column.

#### 8. Amara's first report

Her manager asks for a price list. Amara writes:

\`\`\`sql
SELECT title, author, price AS price_ghs
FROM books;
\`\`\`

Eight rows, three columns, done in a minute. Before, someone would have exported everything to a spreadsheet and deleted columns by hand.

#### Your turn

1. List every customer's name and city.
2. Show each book's title and its price with 15% sales tax added, named \`price_with_tax\`.
3. Show the first 3 rows of order_items.
4. Make a deliberate mistake (misspell a column) and read the error message.

#### Official pages

- [SQLite: SELECT](https://www.sqlite.org/lang_select.html)
- [SQLBolt: interactive SQL lessons](https://sqlbolt.com/): extra practice in the browser
- [PostgreSQL tutorial: the SQL language](https://www.postgresql.org/docs/current/tutorial-sql.html)`,
          lecture_notes: `#### Key points
- A query names the columns (SELECT) and the table (FROM), and ends with a semicolon.
- SELECT * returns every column; listing columns is clearer in real work.
- AS gives a column a new name in the results; calculations create new columns.
- LIMIT shows only the first few rows. Comments start with --.

#### Words to know
- **Clause:** one part of a query, such as SELECT or FROM.
- **Alias:** a temporary name given with AS.
- **Result set:** the table of rows a query returns.
- **Syntax error:** a mistake in how a query is written.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_sqb_01_03',
          section_id: 'sec_sqb_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of tables, keys and SELECT.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_01',
              lesson_id: 'les_sqb_01_03',
              question: 'What is a primary key?',
              options: [
                'The first column that was typed into a new table',
                'A column that is allowed to be left empty on any row',
                'A password that protects the database from outsiders',
                'A column whose value is different for every row',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_02',
              lesson_id: 'les_sqb_01_03',
              question: 'The orders table has a customer_id column that refers to the customers table. What is it called?',
              options: [
                'A primary key',
                'A foreign key',
                'An alias',
                'A comment',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_03',
              lesson_id: 'les_sqb_01_03',
              question: 'Why do databases store a customer’s name only once, in the customers table?',
              options: [
                'So it stays consistent: change it once and it is right everywhere',
                'To make every query run more slowly, but much more safely',
                'Because databases cannot store the same piece of text twice',
                'Because names are not allowed in an orders table by law',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_04',
              lesson_id: 'les_sqb_01_03',
              question: 'What does SELECT title AS book_title FROM books; change?',
              options: [
                'The titles of every book in the table',
                'Only the column heading in the results',
                'The column name in the books table itself',
                'The name of the books table',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_05',
              lesson_id: 'les_sqb_01_03',
              question: 'In SQLite, 7 / 2 gives 3. How do you get 3.5?',
              options: [
                'Add LIMIT 2 to the query',
                'Write 7 // 2',
                'Write 7.0 / 2',
                'Write SELECT 7 AS 3.5',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_02',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 2: Filtering and sorting',
      position: 3,
      lessons: [
        {
          id: 'les_sqb_02_01',
          section_id: 'sec_sqb_02',
          title: '2.1 WHERE: choosing the rows you need',
          type: 'article',
          summary: 'Comparisons, AND, OR and NOT, IN, BETWEEN, LIKE and finding NULLs.',
          implementation_tip: 'Use IS NULL, never = NULL.',
          content: `### WHERE: choosing the rows you need

\`SELECT\` chooses columns. \`WHERE\` chooses **rows**. It's how you go from "all orders" to "completed orders from the Osu branch in March".

#### 1. A simple condition

\`\`\`sql
SELECT title, price
FROM books
WHERE price < 100;
\`\`\`

The database checks every row and keeps those where the condition is true.

![An animated books table where the rows with a price under 100 light up and the others fade, showing WHERE keeping matching rows.](/lesson-images/sql-beginners/where-filter.svg)

**Comparison operators:**

| Operator | Means | Example |
|---|---|---|
| \`=\` | equal to | \`city = 'Accra'\` |
| \`<>\` or \`!=\` | not equal to | \`status <> 'cancelled'\` |
| \`<\`, \`>\` | less than, greater than | \`price > 100\` |
| \`<=\`, \`>=\` | at most, at least | \`quantity >= 2\` |

Text goes in **single quotes**: \`'Accra'\`. Numbers don't need quotes.

#### 2. Combining conditions: AND, OR, NOT

\`\`\`sql
SELECT order_id, branch_id, status
FROM orders
WHERE branch_id = 1 AND status = 'completed';
\`\`\`

- \`AND\`: both conditions must be true.
- \`OR\`: at least one must be true.
- \`NOT\`: reverses a condition.

When you mix \`AND\` and \`OR\`, **use brackets**. SQL does \`AND\` first, which often isn't what you meant:

\`\`\`sql
-- Fiction or Children's books that cost under 80
SELECT title, genre, price
FROM books
WHERE (genre = 'Fiction' OR genre = 'Children')
  AND price < 80;
\`\`\`

Without the brackets, you'd get every Fiction book at any price, plus cheap Children's books.

#### 3. Lists and ranges: IN and BETWEEN

\`\`\`sql
SELECT name, city
FROM customers
WHERE city IN ('Tema', 'Kumasi');

SELECT order_id, order_date
FROM orders
WHERE order_date BETWEEN '2026-02-01' AND '2026-02-28';
\`\`\`

\`IN\` is a tidy way to write several \`OR\` conditions. \`BETWEEN\` **includes** both ends.

#### 4. Patterns in text: LIKE

\`LIKE\` matches patterns. \`%\` means "any characters (or none)" and \`_\` means "exactly one character":

\`\`\`sql
SELECT title FROM books WHERE title LIKE 'The%';     -- starts with "The"
SELECT title FROM books WHERE title LIKE '%Data%';   -- contains "Data"
\`\`\`

> **Changes often (last checked December 2026).** In SQLite, LIKE ignores upper and lower case for English letters. In PostgreSQL, LIKE is case-sensitive and ILIKE ignores case. For the current details, see [the SQLite expression reference](https://www.sqlite.org/lang_expr.html).

#### 5. Missing values: NULL

\`NULL\` means a value is **missing or unknown**. It is not zero and not empty text. Because NULL is "unknown", **\`= NULL\` never matches anything**. Use \`IS NULL\` and \`IS NOT NULL\`:

\`\`\`sql
-- Customers we can't email
SELECT name
FROM customers
WHERE email IS NULL;
\`\`\`

![A comparison: on the left, WHERE email = NULL returns no rows because NULL is unknown; on the right, WHERE email IS NULL correctly returns the two customers with no email.](/lesson-images/sql-beginners/null-trap.svg)

This is one of the most common SQL mistakes, because the wrong version gives no error. It just quietly returns nothing.

#### 6. Amara's filters

Her manager asks: "Which completed orders came from the Tema Harbour branch?" Amara checks the branches table (Tema Harbour is branch 3) and writes:

\`\`\`sql
SELECT order_id, customer_id, order_date
FROM orders
WHERE branch_id = 3 AND status = 'completed';
\`\`\`

Three orders. She also lists customers with no email so the team can ask for one at the till.

#### Your turn

1. List books by Abena Mensah.
2. List orders that are **not** completed.
3. List customers from Accra who joined in 2025 or later. (Dates are stored as text like \`'2025-01-20'\`, so \`joined_on >= '2025-01-01'\` works.)
4. Find every book whose title contains the word "Garden".
5. Try \`WHERE email = NULL\`, then \`WHERE email IS NULL\`. Compare the results.

#### Official pages

- [SQLite: expressions and operators](https://www.sqlite.org/lang_expr.html)
- [SQLBolt: lessons 2 and 3 on queries with constraints](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- WHERE keeps only the rows where a condition is true.
- Text values go in single quotes; numbers don't.
- Use brackets when you mix AND with OR.
- IN matches a list; BETWEEN matches a range and includes both ends; LIKE matches patterns with % and _.
- NULL means missing: use IS NULL or IS NOT NULL, never = NULL.

#### Words to know
- **Condition:** a test that is true or false for each row.
- **Operator:** a symbol or word that compares values, such as =, <, IN or LIKE.
- **Wildcard:** % (any characters) or _ (one character) in a LIKE pattern.
- **NULL:** a missing or unknown value.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_02_02',
          section_id: 'sec_sqb_02',
          title: '2.2 Sorting, unique values, calculations and CASE',
          type: 'article',
          summary: 'ORDER BY, LIMIT, DISTINCT, calculated columns, CASE and COALESCE.',
          implementation_tip: 'If order matters, always use ORDER BY.',
          content: `### Sorting, unique values, calculations and CASE

Now that you can pick rows, let's put them in order, remove repeats and add labels.

#### 1. Sorting with ORDER BY

\`\`\`sql
SELECT title, price
FROM books
ORDER BY price DESC;
\`\`\`

- \`ASC\` (the default) sorts from smallest to largest, A to Z, oldest to newest.
- \`DESC\` sorts from largest to smallest.
- Sort by several columns: \`ORDER BY genre, price DESC\` sorts by genre, then by price within each genre.

Without \`ORDER BY\`, the database can return rows in **any** order, and the order can change. If order matters, always say so.

#### 2. Top results: ORDER BY with LIMIT

\`\`\`sql
-- The three most expensive books
SELECT title, price
FROM books
ORDER BY price DESC
LIMIT 3;
\`\`\`

![The order you write the parts of a query: SELECT, FROM, WHERE, ORDER BY, then LIMIT.](/lesson-images/sql-beginners/clause-order.svg)

#### 3. Removing repeats: DISTINCT

\`DISTINCT\` removes duplicate rows from the results:

\`\`\`sql
SELECT DISTINCT genre
FROM books
ORDER BY genre;
\`\`\`

That gives each genre once: Business, Children, Cookery, Fiction, Technology.

#### 4. Calculated columns

You met calculations in Module 1. Combine them with sorting:

\`\`\`sql
SELECT order_id, book_id, quantity, unit_price,
       quantity * unit_price AS line_total
FROM order_items
ORDER BY line_total DESC;
\`\`\`

You can sort by an alias you defined in \`SELECT\`, as here with \`line_total\`.

**Rounding:** \`ROUND(price * 1.15, 2)\` rounds to 2 decimal places.

#### 5. Labels with CASE

\`CASE\` works like "if this, then that" inside a query. It's perfect for putting rows into groups:

\`\`\`sql
SELECT title, price,
       CASE
         WHEN price < 60  THEN 'Budget'
         WHEN price < 100 THEN 'Standard'
         ELSE 'Premium'
       END AS price_band
FROM books
ORDER BY price;
\`\`\`

The database checks each \`WHEN\` from top to bottom and uses the **first** one that's true. \`ELSE\` catches everything else. If you leave out \`ELSE\`, rows that match nothing get NULL.

![An animated chart sorting books into price bands with CASE: Budget under 60, Standard from 60 to under 100, and Premium at 100 or more, with the number of books in each band.](/lesson-images/sql-beginners/case-bands.svg)

#### 6. Replacing NULLs: COALESCE

\`COALESCE\` returns the first value that isn't NULL. It's useful for friendlier output:

\`\`\`sql
SELECT name,
       COALESCE(email, 'no email on file') AS email
FROM customers;
\`\`\`

#### 7. Amara's price review

Her manager wants every book in a price band, most expensive first, with a 10% discount price for a sale. Amara combines everything:

\`\`\`sql
SELECT title, price,
       ROUND(price * 0.9, 2) AS sale_price,
       CASE WHEN price >= 100 THEN 'Premium' ELSE 'Standard' END AS band
FROM books
ORDER BY price DESC;
\`\`\`

#### Your turn

1. List customers sorted by the date they joined, newest first.
2. List each city that has at least one customer, once each.
3. Show the 5 order lines with the highest line totals.
4. Label each order as 'Done' if completed, 'Waiting' if pending and 'Stopped' otherwise.

#### Official pages

- [SQLite: SELECT, including ORDER BY and LIMIT](https://www.sqlite.org/lang_select.html)
- [SQLite: core functions such as ROUND and COALESCE](https://www.sqlite.org/lang_corefunc.html)
- [SQLBolt: lesson 4 on filtering and sorting](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- ORDER BY sorts results; ASC is the default and DESC reverses it.
- Without ORDER BY, row order is not guaranteed.
- ORDER BY with LIMIT gives "top N" lists.
- DISTINCT removes duplicate rows. ROUND rounds numbers.
- CASE labels rows using the first WHEN that is true; COALESCE replaces NULLs.

#### Words to know
- **ASC / DESC:** ascending (smallest first) or descending (largest first).
- **DISTINCT:** keeps each different row only once.
- **CASE expression:** an "if, then, else" inside a query.
- **COALESCE:** returns the first value that is not NULL.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_02_03',
          section_id: 'sec_sqb_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of filtering and sorting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_06',
              lesson_id: 'les_sqb_02_03',
              question: 'Which query correctly finds customers with no email address?',
              options: [
                'SELECT name FROM customers WHERE email = NULL;',
                'SELECT name FROM customers WHERE email = 0;',
                'SELECT name FROM customers WHERE email IS NULL;',
                'SELECT name FROM customers WHERE email = \'NULL\';',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_07',
              lesson_id: 'les_sqb_02_03',
              question: 'What does WHERE price BETWEEN 50 AND 100 include?',
              options: [
                'Prices from 50 to 100, including 50 and 100',
                'Only the two prices that are exactly 50 and 100',
                'Prices above 50 and below 100, but not 50 or 100',
                'Every price except the ones from 50 up to 100',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_08',
              lesson_id: 'les_sqb_02_03',
              question: 'You want Fiction or Children’s books under 80. Which WHERE clause is correct?',
              options: [
                'WHERE genre = \'Fiction\' OR genre = \'Children\' AND price < 80',
                'WHERE genre = \'Fiction\' AND genre = \'Children\' AND price < 80',
                'WHERE genre IN (\'Fiction\', \'Children\') OR price < 80 OR price = 0',
                'WHERE (genre = \'Fiction\' OR genre = \'Children\') AND price < 80',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_09',
              lesson_id: 'les_sqb_02_03',
              question: 'Why add ORDER BY to a query whose order matters?',
              options: [
                'Without it, the database can return rows in any order',
                'It removes duplicate rows from the results',
                'It is required before you can use WHERE',
                'It makes the database find rows that would otherwise be missed',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_10',
              lesson_id: 'les_sqb_02_03',
              question: 'In a CASE expression, what happens to a row that matches none of the WHEN conditions and there is no ELSE?',
              options: [
                'It is removed from the results',
                'It gets NULL',
                'The query stops with an error',
                'It gets the value of the first WHEN',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_03',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 3: Summarising data',
      position: 4,
      lessons: [
        {
          id: 'les_sqb_03_01',
          section_id: 'sec_sqb_03',
          title: '3.1 Counting and totals: aggregate functions',
          type: 'article',
          summary: 'COUNT, SUM, AVG, MIN and MAX, NULLs in aggregates, and checking your numbers.',
          implementation_tip: 'Count the rows before you add them up.',
          content: `### Counting and totals: aggregate functions

So far every query has returned rows from a table. Often, though, you want **one number**: how many orders, the total sales, the average price. That's what aggregate functions do.

#### 1. The five you'll use most

| Function | Gives | Example |
|---|---|---|
| \`COUNT(*)\` | the number of rows | how many orders |
| \`SUM(column)\` | the total | total books sold |
| \`AVG(column)\` | the average | average price |
| \`MIN(column)\` | the smallest value | cheapest book, earliest date |
| \`MAX(column)\` | the largest value | most expensive book, latest date |

\`\`\`sql
SELECT COUNT(*)            AS number_of_books,
       MIN(price)          AS cheapest,
       MAX(price)          AS most_expensive,
       ROUND(AVG(price), 2) AS average_price
FROM books;
\`\`\`

![Many rows go into an aggregate function and one summary row comes out: eight books become one row with the count, cheapest, most expensive and average price.](/lesson-images/sql-beginners/aggregate-collapse.svg)

#### 2. Aggregates with WHERE

\`WHERE\` filters rows **before** they are counted or added up:

\`\`\`sql
-- How many orders were completed?
SELECT COUNT(*) AS completed_orders
FROM orders
WHERE status = 'completed';
\`\`\`

#### 3. Totals that need a calculation

Sales value isn't stored in one column: it's quantity times price for every line. You can put the calculation inside \`SUM\`:

\`\`\`sql
SELECT SUM(quantity * unit_price) AS total_sales_ghs
FROM order_items;
\`\`\`

This includes lines from cancelled and pending orders. In Module 4 you'll join to the orders table to count completed sales only.

#### 4. COUNT and NULLs

- \`COUNT(*)\` counts **rows**.
- \`COUNT(column)\` counts rows where that column is **not NULL**.
- \`COUNT(DISTINCT column)\` counts **different** values.

\`\`\`sql
SELECT COUNT(*)              AS customers,
       COUNT(email)          AS with_email,
       COUNT(DISTINCT city)  AS cities
FROM customers;
\`\`\`

This gives 8 customers, 6 with an email, in 4 different cities.

![A static comparison of three kinds of count on the customers table: COUNT star gives 8 rows, COUNT email gives 6 because two emails are NULL, and COUNT DISTINCT city gives 4 different cities.](/lesson-images/sql-beginners/count-variants.svg)

**SUM, AVG, MIN and MAX also ignore NULLs.** That's usually what you want, but be careful with averages: if missing values should count as zero, the average will be too high. Decide what a NULL means in your data before you summarise it.

#### 5. Check your numbers

Aggregates are where silent mistakes hide. Simple checks:

- **Count first.** Before summing, \`COUNT(*)\` with the same \`WHERE\` shows how many rows you're adding up.
- **Sanity check.** Is the total plausible? An average book price of GH₵ 9,000 means something is wrong.
- **Cross-check.** Compare with a number you already know, such as last month's report.

#### 6. Amara's numbers

Her manager asks for the number of completed orders and the average book price. Amara runs two queries and gets 10 completed orders and an average price of GH₵ 94.38. Before reporting, she counts all orders (12) and checks that 12 minus 1 cancelled minus 1 pending gives 10. It does.

#### Your turn

1. How many customers live in Accra?
2. What's the total number of books sold (the sum of quantity) across all order lines?
3. What are the earliest and latest order dates?
4. How many different authors are there in the books table?

#### Official pages

- [SQLite: aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
- [SQLBolt: lesson 10 on aggregates](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- Aggregate functions turn many rows into one value: COUNT, SUM, AVG, MIN, MAX.
- WHERE filters rows before they are aggregated.
- COUNT(*) counts rows; COUNT(column) skips NULLs; COUNT(DISTINCT column) counts different values.
- SUM, AVG, MIN and MAX ignore NULLs: decide what a missing value means.
- Check totals by counting first and comparing with known numbers.

#### Words to know
- **Aggregate function:** a function that summarises many rows into one value.
- **Average (mean):** the total divided by the number of values.
- **Sanity check:** a quick test of whether a result is plausible.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_03_02',
          section_id: 'sec_sqb_03',
          title: '3.2 GROUP BY and HAVING: summaries for every group',
          type: 'article',
          summary: 'One row per group, the golden rule, grouping by dates, and filtering groups.',
          implementation_tip: 'Every SELECT column is grouped or aggregated.',
          content: `### GROUP BY and HAVING: summaries for every group

One total is useful. A total **for each branch**, **each month** or **each genre** is far more useful. That's what \`GROUP BY\` does.

#### 1. One row per group

\`\`\`sql
SELECT branch_id, COUNT(*) AS orders
FROM orders
GROUP BY branch_id;
\`\`\`

The database puts rows with the same \`branch_id\` into a group, then counts each group. You get one result row per branch.

![An animated diagram of GROUP BY: twelve orders are sorted into three groups by branch, and each group is counted, giving 5 orders for branch 1, 4 for branch 2 and 3 for branch 3.](/lesson-images/sql-beginners/group-by.svg)

#### 2. The golden rule of GROUP BY

Every column in \`SELECT\` must be **either** in the \`GROUP BY\` **or** inside an aggregate function.

\`\`\`sql
-- Correct: genre is grouped, price is aggregated
SELECT genre, COUNT(*) AS books, ROUND(AVG(price), 2) AS avg_price
FROM books
GROUP BY genre
ORDER BY books DESC;
\`\`\`

If you add \`title\` to that \`SELECT\`, which title should the database show for the Fiction group? There are three. PostgreSQL and SQL Server refuse with an error. SQLite and some MySQL settings return a title from somewhere in the group without warning, which is worse because it looks fine. Follow the rule and you'll be correct everywhere.

#### 3. Grouping by more than one column

\`\`\`sql
SELECT branch_id, status, COUNT(*) AS orders
FROM orders
GROUP BY branch_id, status
ORDER BY branch_id, status;
\`\`\`

That gives one row for each combination, such as "branch 2, cancelled: 1".

#### 4. Grouping by a calculation

You can group by an expression. Dates are stored as text like \`'2026-03-15'\`, so the first 7 characters are the year and month:

\`\`\`sql
SELECT substr(order_date, 1, 7) AS month,
       COUNT(*) AS orders
FROM orders
GROUP BY month
ORDER BY month;
\`\`\`

#### 5. Filtering groups: HAVING

\`WHERE\` filters **rows** before grouping. \`HAVING\` filters **groups** after they've been summarised:

\`\`\`sql
-- Customers who have placed more than one order
SELECT customer_id, COUNT(*) AS orders
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 1;
\`\`\`

![A comparison of WHERE and HAVING: WHERE filters individual rows before grouping, such as only completed orders; HAVING filters whole groups after counting, such as customers with more than one order.](/lesson-images/sql-beginners/where-vs-having.svg)

You can use both in one query:

\`\`\`sql
SELECT customer_id, COUNT(*) AS completed_orders
FROM orders
WHERE status = 'completed'
GROUP BY customer_id
HAVING COUNT(*) >= 2
ORDER BY completed_orders DESC;
\`\`\`

**The full order of clauses** is now: \`SELECT\`, \`FROM\`, \`WHERE\`, \`GROUP BY\`, \`HAVING\`, \`ORDER BY\`, \`LIMIT\`.

#### 6. Amara's branch report

Her manager asks: "How many completed orders has each branch had, and which branches had at least three?" Amara writes:

\`\`\`sql
SELECT branch_id, COUNT(*) AS completed_orders
FROM orders
WHERE status = 'completed'
GROUP BY branch_id
HAVING COUNT(*) >= 3
ORDER BY completed_orders DESC;
\`\`\`

Osu has 4, Tema Harbour 3 and East Legon 3. The new Tema branch is keeping up, which is exactly what the manager hoped to hear.

#### Your turn

1. Count customers in each city, largest first.
2. Find the number of books and the average price for each author.
3. Count orders in each month of 2026.
4. List genres whose average price is over GH₵ 90.

#### Official pages

- [SQLite: SELECT, including GROUP BY and HAVING](https://www.sqlite.org/lang_select.html)
- [SQLBolt: lessons 10 and 11 on aggregates and query order](https://sqlbolt.com/)
- [PostgreSQL tutorial: aggregate functions](https://www.postgresql.org/docs/current/tutorial-agg.html)`,
          lecture_notes: `#### Key points
- GROUP BY makes one group per different value and returns one row per group.
- Every SELECT column must be grouped or inside an aggregate function.
- You can group by several columns or by a calculation.
- WHERE filters rows before grouping; HAVING filters groups after.
- Clause order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.

#### Words to know
- **Group:** a set of rows that share the same value in the grouping column.
- **HAVING:** a filter applied to groups after aggregation.
- **substr:** a function that takes part of a text value.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_03_03',
          section_id: 'sec_sqb_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of aggregates and grouping.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_11',
              lesson_id: 'les_sqb_03_03',
              question: 'What does COUNT(email) count?',
              options: [
                'The number of letters in each email',
                'Rows where email is not NULL',
                'The number of different email addresses',
                'Every row, including those with no email',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_12',
              lesson_id: 'les_sqb_03_03',
              question: 'Which query gives the number of books in each genre?',
              options: [
                'SELECT DISTINCT genre, COUNT(*) FROM books;',
                'SELECT genre, COUNT(*) FROM books ORDER BY genre;',
                'SELECT genre, COUNT(*) FROM books GROUP BY genre;',
                'SELECT genre, COUNT(*) FROM books WHERE genre;',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_13',
              lesson_id: 'les_sqb_03_03',
              question: 'Why is SELECT genre, title, COUNT(*) FROM books GROUP BY genre; a problem?',
              options: [
                'title is not grouped or aggregated, so there is no single title per group',
                'GROUP BY only works on number columns, never on text like genre',
                'genre must always come last in the SELECT list when grouping',
                'COUNT(*) cannot be used together with GROUP BY in the same query',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_14',
              lesson_id: 'les_sqb_03_03',
              question: 'You want only customers with more than one order. Where does COUNT(*) > 1 go?',
              options: [
                'In the WHERE clause, before the GROUP BY',
                'Inside the FROM clause, next to the table',
                'In the ORDER BY clause, after the grouping',
                'In a HAVING clause after GROUP BY customer_id',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_15',
              lesson_id: 'les_sqb_03_03',
              question: 'An average looks too high, and some values are NULL. What is a likely reason?',
              options: [
                'NULLs are counted twice by AVG, which pushes it upwards',
                'AVG counts every NULL as the largest value in the column',
                'AVG always rounds up to the next whole number it finds',
                'AVG ignores NULLs, so missing values were not counted as zero',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_04',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 4: Combining tables',
      position: 5,
      lessons: [
        {
          id: 'les_sqb_04_01',
          section_id: 'sec_sqb_04',
          title: '4.1 INNER JOIN: combining tables',
          type: 'article',
          summary: 'Matching rows with ON, table aliases, chaining joins and joins with GROUP BY.',
          implementation_tip: 'Sketch the tables and keys before you write a join.',
          content: `### INNER JOIN: combining tables

The orders table says customer **1** placed order 101. But who is customer 1? To answer questions like "Which customers placed orders?" you need data from two tables at once. That's what a **join** does.

#### 1. Your first join

\`\`\`sql
SELECT orders.order_id,
       customers.name,
       orders.order_date
FROM orders
INNER JOIN customers
  ON orders.customer_id = customers.customer_id;
\`\`\`

- \`FROM orders\` starts with the orders table.
- \`INNER JOIN customers\` brings in the customers table.
- \`ON ...\` says how rows match: the order's \`customer_id\` equals the customer's \`customer_id\`.

For every order, the database finds the matching customer and puts their columns side by side.

![An animated INNER JOIN: customers Kofi, Esi and Efia on the left, orders 101, 102 and 104 on the right. Kofi matches orders 101 and 104 and Esi matches 102, so the result has three rows. Efia has no orders, so she is left out.](/lesson-images/sql-beginners/inner-join.svg)

#### 2. Short table names (aliases)

Writing \`orders.\` and \`customers.\` gets long. Give each table a short alias:

\`\`\`sql
SELECT o.order_id, c.name, o.order_date
FROM orders AS o
INNER JOIN customers AS c
  ON o.customer_id = c.customer_id
ORDER BY o.order_date;
\`\`\`

When two tables have a column with the same name (both have \`customer_id\`), you **must** say which one you mean, such as \`o.customer_id\`. Otherwise you'll get an "ambiguous column" error.

Many people write just \`JOIN\`: it means the same as \`INNER JOIN\`.

#### 3. Joining more than two tables

Joins chain together. To see which **books** each customer bought, go from customers to orders to order_items to books:

\`\`\`sql
SELECT c.name, b.title, oi.quantity
FROM customers AS c
JOIN orders AS o       ON o.customer_id = c.customer_id
JOIN order_items AS oi ON oi.order_id   = o.order_id
JOIN books AS b        ON b.book_id     = oi.book_id
ORDER BY c.name;
\`\`\`

![The chain of joins from customers to orders to order items to books, each step matching on a shared ID column.](/lesson-images/sql-beginners/join-chain.svg)

**Tip:** sketch the tables and their key columns on paper first. Then each join is just "follow the arrow".

#### 4. Joins with WHERE, GROUP BY and everything else

A join builds a bigger table; everything you've learned works on it. Completed sales for each branch, by name:

\`\`\`sql
SELECT br.name AS branch,
       SUM(oi.quantity * oi.unit_price) AS sales_ghs
FROM orders AS o
JOIN branches AS br    ON br.branch_id = o.branch_id
JOIN order_items AS oi ON oi.order_id  = o.order_id
WHERE o.status = 'completed'
GROUP BY br.name
ORDER BY sales_ghs DESC;
\`\`\`

#### 5. Amara's best sellers

Her manager wants the best-selling books by copies sold, in completed orders only:

\`\`\`sql
SELECT b.title, SUM(oi.quantity) AS copies_sold
FROM order_items AS oi
JOIN orders AS o ON o.order_id = oi.order_id
JOIN books AS b  ON b.book_id  = oi.book_id
WHERE o.status = 'completed'
GROUP BY b.title
ORDER BY copies_sold DESC;
\`\`\`

*Little Lion Learns to Swim* tops the list with 5 copies. Amara double-checks by looking at the order_items rows for book 5: 2 copies in order 101 and 3 in order 107. Correct.

#### Your turn

1. List every order with the customer's name and the branch name.
2. List each book title with the total value sold (quantity times unit price) in completed orders.
3. Which customers have bought a Technology book?

#### Official pages

- [PostgreSQL tutorial: joins between tables](https://www.postgresql.org/docs/current/tutorial-join.html): a clear explanation with diagrams
- [SQLite: SELECT, including joins](https://www.sqlite.org/lang_select.html)
- [SQLBolt: lesson 6 on multi-table queries](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- A join combines rows from two tables where a condition, usually matching keys, is true.
- INNER JOIN (or just JOIN) keeps only rows that have a match in both tables.
- Use table aliases, and say which table a shared column comes from.
- Joins chain: follow the foreign keys from table to table.
- WHERE, GROUP BY and ORDER BY all work on joined results.

#### Words to know
- **Join:** combining rows from two tables based on a related column.
- **ON:** the part of a join that says how rows match.
- **Table alias:** a short name for a table, such as o for orders.
- **Ambiguous column:** a column name found in more than one joined table.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_04_02',
          section_id: 'sec_sqb_04',
          title: '4.2 LEFT JOIN, missing matches and join mistakes',
          type: 'article',
          summary: 'Keeping unmatched rows, finding what is missing, and three mistakes to avoid.',
          implementation_tip: 'Check the row count before and after every join.',
          content: `### LEFT JOIN, missing matches and join mistakes

An INNER JOIN quietly drops rows with no match. Sometimes those missing rows are exactly what you need: customers who never ordered, books that never sold.

#### 1. LEFT JOIN keeps everything on the left

\`\`\`sql
SELECT c.name, o.order_id
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.customer_id
ORDER BY c.name;
\`\`\`

Every customer appears. Where a customer has no orders, the order columns are **NULL**.

![An animated LEFT JOIN: every customer is kept. Kofi and Esi match their orders, and Efia, who has no orders, still appears with NULL in the order column.](/lesson-images/sql-beginners/left-join.svg)

"Left" means the table written first, in \`FROM\`. The order you write the tables matters with a LEFT JOIN.

#### 2. Finding rows with no match

Combine \`LEFT JOIN\` with \`WHERE ... IS NULL\` to find what's missing:

\`\`\`sql
-- Customers who have never ordered
SELECT c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;

-- Books that have never sold
SELECT b.title
FROM books AS b
LEFT JOIN order_items AS oi ON oi.book_id = b.book_id
WHERE oi.book_id IS NULL;
\`\`\`

These answer real business questions: who to send a welcome offer, which stock isn't moving. (The answers: Efia Sarpong, and *The Quiet Garden*.)

#### 3. Counting with a LEFT JOIN

To count orders **for every customer, including zero**, count a column from the right-hand table, not \`*\`:

\`\`\`sql
SELECT c.name, COUNT(o.order_id) AS orders
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
GROUP BY c.name
ORDER BY orders DESC;
\`\`\`

\`COUNT(*)\` would give Efia 1, because her row exists. \`COUNT(o.order_id)\` skips the NULL and correctly gives 0.

#### 4. Other kinds of join

| Join | Keeps |
|---|---|
| \`INNER JOIN\` | only rows that match in both tables |
| \`LEFT JOIN\` | every row from the left table, plus matches |
| \`RIGHT JOIN\` | every row from the right table, plus matches |
| \`FULL OUTER JOIN\` | every row from both tables |

In practice, most people use INNER and LEFT almost all the time. A RIGHT JOIN can always be rewritten as a LEFT JOIN by swapping the tables.

> **Changes often (last checked December 2026).** RIGHT JOIN and FULL OUTER JOIN were added to SQLite in version 3.39 (2022); older tools may not support them. PostgreSQL, SQL Server and BigQuery support all four. For the current details, see [the SQLite SELECT reference](https://www.sqlite.org/lang_select.html).

#### 5. Three join mistakes to avoid

![Three common join mistakes: a missing ON condition that pairs every row with every row, totals inflated by joining to a table with several rows per item, and a WHERE condition on the right-hand table that turns a LEFT JOIN back into an INNER JOIN.](/lesson-images/sql-beginners/join-mistakes.svg)

**1. A missing or wrong ON condition.** Without the right \`ON\`, every row pairs with every row. If your result has far more rows than you expected, check the \`ON\`.

**2. Double counting.** One order has several order lines. Join orders to order_items and each order appears once **per line**. \`COUNT(*)\` then counts lines, not orders. Use \`COUNT(DISTINCT o.order_id)\` when you mean orders:

\`\`\`sql
SELECT COUNT(*)                   AS order_lines,
       COUNT(DISTINCT o.order_id) AS orders
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id;
\`\`\`

**3. A WHERE that undoes a LEFT JOIN.** A condition on the right-hand table in \`WHERE\` removes the NULL rows, turning your LEFT JOIN back into an INNER JOIN. Put it in the \`ON\` instead:

\`\`\`sql
-- Every customer, with their COMPLETED orders (or NULL)
SELECT c.name, o.order_id
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.customer_id AND o.status = 'completed';
\`\`\`

**Always check the row count.** Before and after a join, ask: how many rows should this give? It's the best defence against all three mistakes.

#### 6. Amara's follow-up list

The manager wants a list of every customer with their number of completed orders, including those with none, to plan a "welcome back" email. Amara uses a LEFT JOIN with the status in the \`ON\`, counts \`o.order_id\`, and checks the total: 8 customers, as expected.

#### Your turn

1. List every book with the number of copies sold, including books with zero.
2. Find branches with no pending orders.
3. Run a join between customers and orders **without** an ON condition (\`FROM customers, orders\`). How many rows do you get, and why?

#### Official pages

- [PostgreSQL tutorial: joins, including outer joins](https://www.postgresql.org/docs/current/tutorial-join.html)
- [SQLBolt: lesson 7 on outer joins](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- LEFT JOIN keeps every row from the left table; missing matches become NULL.
- LEFT JOIN with WHERE right_column IS NULL finds rows with no match.
- When counting with a LEFT JOIN, count a right-table column, not *.
- Watch for missing ON conditions, double counting and WHERE clauses that undo a LEFT JOIN.
- Check the expected row count before and after every join.

#### Words to know
- **LEFT JOIN:** keeps all rows from the first table, plus matches from the second.
- **Outer join:** any join that keeps unmatched rows (LEFT, RIGHT or FULL).
- **Cartesian product:** every row paired with every row, usually from a missing ON.
- **Double counting:** counting the same thing more than once after a join.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_04_03',
          section_id: 'sec_sqb_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of joins.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_16',
              lesson_id: 'les_sqb_04_03',
              question: 'What does an INNER JOIN between customers and orders return?',
              options: [
                'Every order, plus every customer listed twice over',
                'Every customer, even the ones who have no orders',
                'Only the customers table, sorted by its order dates',
                'Only customers and orders that match each other',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_17',
              lesson_id: 'les_sqb_04_03',
              question: 'You want every customer, including those who have never ordered. Which join do you use?',
              options: [
                'customers LEFT JOIN orders',
                'customers JOIN orders WHERE order_id IS NOT NULL',
                'customers INNER JOIN orders',
                'orders LEFT JOIN customers',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_18',
              lesson_id: 'les_sqb_04_03',
              question: 'A join between customers and orders returns 96 rows when you expected about 12. What is the most likely cause?',
              options: [
                'There are 96 orders hidden in the table that you could not see',
                'The database added extra copies of rows to keep the data safe',
                'The ON condition is missing or wrong, so every row paired with every row',
                'LIMIT was not used, so the database repeated rows to fill space',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_19',
              lesson_id: 'les_sqb_04_03',
              question: 'After joining orders to order_items, COUNT(*) gives 19 but there are only 12 orders. How do you count orders?',
              options: [
                'COUNT(DISTINCT o.order_id)',
                'COUNT(oi.quantity) AS orders',
                'COUNT(*) / 2 AS orders',
                'SUM(o.order_id) AS orders',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_20',
              lesson_id: 'les_sqb_04_03',
              question: 'Why might customers LEFT JOIN orders ... WHERE o.status = \'completed\' lose customers with no orders?',
              options: [
                'status cannot be used in a WHERE clause after any kind of join',
                'The WHERE removes rows where status is NULL, undoing the LEFT JOIN',
                'WHERE always runs before the join is made, so nothing is joined',
                'LEFT JOIN never keeps unmatched rows, whatever the WHERE says',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_05',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 5: Bigger questions',
      position: 6,
      lessons: [
        {
          id: 'les_sqb_05_01',
          section_id: 'sec_sqb_05',
          title: '5.1 Subqueries and WITH: answering questions in steps',
          type: 'article',
          summary: 'Subqueries for values, lists and tables, and naming steps with WITH.',
          implementation_tip: 'Test each step on its own before adding the next.',
          content: `### Subqueries and WITH: answering questions in steps

Some questions need more than one step. "Which books cost more than the average price?" First you find the average, then compare each book with it. SQL lets you put one query inside another, or name steps with \`WITH\`.

#### 1. A subquery that returns one value

\`\`\`sql
SELECT title, price
FROM books
WHERE price > (SELECT AVG(price) FROM books)
ORDER BY price DESC;
\`\`\`

The part in brackets runs first and returns one number (about 94.38). The outer query then uses it like any other value.

#### 2. A subquery that returns a list

\`\`\`sql
-- Customers who have placed at least one completed order
SELECT name
FROM customers
WHERE customer_id IN (
  SELECT customer_id FROM orders WHERE status = 'completed'
);
\`\`\`

\`NOT IN\` finds the opposite. **Careful:** if the list could contain NULL, \`NOT IN\` returns nothing at all. A LEFT JOIN with \`IS NULL\`, as in Module 4, is safer for "has no match" questions.

#### 3. A subquery as a table

You can use a subquery in \`FROM\` as if it were a table. It must have an alias:

\`\`\`sql
SELECT AVG(order_total) AS average_order_value
FROM (
  SELECT order_id, SUM(quantity * unit_price) AS order_total
  FROM order_items
  GROUP BY order_id
) AS totals;
\`\`\`

#### 4. WITH: naming your steps

Nested brackets get hard to read. A **common table expression** (CTE), written with \`WITH\`, gives each step a name, so the query reads top to bottom:

\`\`\`sql
WITH order_totals AS (
  SELECT oi.order_id,
         SUM(oi.quantity * oi.unit_price) AS order_total
  FROM order_items AS oi
  JOIN orders AS o ON o.order_id = oi.order_id
  WHERE o.status = 'completed'
  GROUP BY oi.order_id
)
SELECT ROUND(AVG(order_total), 2) AS average_order_value,
       MAX(order_total)           AS biggest_order
FROM order_totals;
\`\`\`

![A query built in steps with WITH: step one totals each completed order, step two averages those totals, and the final SELECT returns the average and biggest order.](/lesson-images/sql-beginners/cte-steps.svg)

You can define several steps, separated by commas, and each can use the ones before it:

\`\`\`sql
WITH customer_spend AS (
  SELECT o.customer_id, SUM(oi.quantity * oi.unit_price) AS spend
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY o.customer_id
),
big_spenders AS (
  SELECT customer_id, spend FROM customer_spend WHERE spend >= 250
)
SELECT c.name, b.spend
FROM big_spenders AS b
JOIN customers AS c ON c.customer_id = b.customer_id
ORDER BY b.spend DESC;
\`\`\`

**Test each step.** Run the first CTE's query on its own, check the rows, then add the next step. Building in small, checked steps is how professionals write long queries without mistakes.

#### 5. Subquery or CTE?

They do the same job. Use whichever is clearer: a short subquery for a single value, a CTE for anything with two or more steps. CTEs work in SQLite, PostgreSQL, MySQL 8 and later, SQL Server and BigQuery.

#### 6. Amara's average order

The manager asks: "What does a typical completed order spend, and who are our biggest customers?" Amara writes the two CTE queries above. She tests the first step on its own (10 completed orders), then finishes the query. The biggest spender is Akosua Badu, with GH₵ 505.

#### Your turn

1. List books cheaper than the cheapest Technology book.
2. Use a CTE to find each branch's total completed sales, then show only branches above the average branch total.
3. Rewrite one of your Module 4 queries using \`WITH\` to make it easier to read.

#### Official pages

- [SQLite: the WITH clause](https://www.sqlite.org/lang_with.html)
- [PostgreSQL: WITH queries](https://www.postgresql.org/docs/current/queries-with.html)`,
          lecture_notes: `#### Key points
- A subquery is a query inside another query, in brackets.
- Subqueries can return one value, a list (with IN) or a table (in FROM, with an alias).
- NOT IN returns nothing if the list contains NULL; prefer LEFT JOIN ... IS NULL.
- WITH names each step (a CTE), so long queries read top to bottom.
- Test each step on its own before adding the next.

#### Words to know
- **Subquery:** a query nested inside another query.
- **Common table expression (CTE):** a named step defined with WITH.
- **Derived table:** a subquery used in FROM as if it were a table.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_05_02',
          section_id: 'sec_sqb_05',
          title: '5.2 Dates, text and ranking',
          type: 'article',
          summary: 'Date functions, cleaning text, and ranking and running totals with window functions.',
          implementation_tip: 'Clean text before you group by it.',
          content: `### Dates, text and ranking

Real data is messy: dates in different formats, names with stray spaces, inconsistent capital letters. This lesson covers the functions you'll use to clean and shape it, and a first look at ranking.

#### 1. Working with dates

In the practice database, dates are stored as text in the **ISO format** \`YYYY-MM-DD\`, such as \`'2026-03-15'\`. That format sorts correctly and works with SQLite's date functions:

\`\`\`sql
SELECT order_id,
       order_date,
       strftime('%Y', order_date)      AS year,
       strftime('%m', order_date)      AS month,
       date(order_date, '+30 days')    AS follow_up_date
FROM orders;
\`\`\`

- \`strftime('%Y-%m', order_date)\` gives the year and month, handy for grouping.
- \`date('now')\` gives today's date.
- \`julianday(a) - julianday(b)\` gives the number of days between two dates.

\`\`\`sql
-- Days between each customer joining and their first order
SELECT c.name,
       MIN(o.order_date) AS first_order,
       CAST(julianday(MIN(o.order_date)) - julianday(c.joined_on) AS INTEGER) AS days_to_first_order
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.customer_id
GROUP BY c.name, c.joined_on
ORDER BY days_to_first_order;
\`\`\`

> **Changes often (last checked December 2026).** Date functions differ the most between databases. SQLite uses strftime and date; PostgreSQL uses EXTRACT, DATE_TRUNC and intervals; SQL Server uses DATEPART and DATEADD; BigQuery uses EXTRACT and DATE_ADD. The ideas are the same; the names change. For the current details, see [the SQLite date and time functions](https://www.sqlite.org/lang_datefunc.html).

**Store dates as ISO text or a proper date type, never as "15/03/2026".** Day-first text sorts wrongly ("02/04" before "15/03") and is ambiguous: is 02/04 the 2nd of April or the 4th of February?

#### 2. Cleaning text

| Function | Does | Example |
|---|---|---|
| \`UPPER()\`, \`LOWER()\` | change case | \`LOWER(email)\` |
| \`TRIM()\` | remove spaces at both ends | \`TRIM(name)\` |
| \`REPLACE(text, a, b)\` | swap a for b | \`REPLACE(phone, ' ', '')\` |
| \`SUBSTR(text, start, length)\` | take part of the text | \`SUBSTR(order_date, 1, 4)\` |
| \`LENGTH()\` | count characters | \`LENGTH(title)\` |
| \`||\` | join text together | \`name || ' (' || city || ')'\` |

\`\`\`sql
SELECT LOWER(TRIM(email))       AS clean_email,
       name || ' from ' || city AS label
FROM customers
WHERE email IS NOT NULL;
\`\`\`

Cleaning matters for grouping: " Accra", "accra" and "Accra" are three different groups unless you clean them first with \`TRIM\` and a consistent case.

![A comparison of grouping messy text: before cleaning, three spellings of Accra make three separate groups; after TRIM and a consistent case, they become one group with the right total.](/lesson-images/sql-beginners/messy-city.svg)

> **Changes often (last checked December 2026).** PostgreSQL and SQLite join text with ||. SQL Server uses + or CONCAT(), and MySQL uses CONCAT(). For the current details, see [the SQLite core functions](https://www.sqlite.org/lang_corefunc.html).

#### 3. Ranking with window functions

Sometimes you want a total **and** the detail rows together, or a rank within each group. **Window functions** do this without collapsing rows the way \`GROUP BY\` does. Here's the most common one:

\`\`\`sql
SELECT title, genre, price,
       RANK() OVER (PARTITION BY genre ORDER BY price DESC) AS rank_in_genre
FROM books
ORDER BY genre, rank_in_genre;
\`\`\`

- \`OVER (...)\` makes it a window function.
- \`PARTITION BY genre\` restarts the ranking for each genre.
- \`ORDER BY price DESC\` ranks the most expensive first.

A running total works the same way:

\`\`\`sql
SELECT order_date,
       order_id,
       COUNT(*) OVER (ORDER BY order_date) AS orders_so_far
FROM orders
ORDER BY order_date;
\`\`\`

![An animated table of Fiction books ranked by price within the genre: The River Between Us ranked 1, Stars Over Kumasi 2 and The Quiet Garden 3, while every row is kept.](/lesson-images/sql-beginners/window-rank.svg)

Window functions are a big topic; this is just a taste. The ones beginners use most are \`ROW_NUMBER()\`, \`RANK()\`, and \`SUM() OVER (...)\` for running totals.

#### 4. Amara's monthly trend

The manager wants completed sales by month. Amara groups by \`strftime('%Y-%m', o.order_date)\`, joins order_items for the values, and adds a running total with \`SUM(...) OVER (ORDER BY month)\` in a CTE. The trend is steady, with no worrying dips.

\`\`\`sql
WITH monthly AS (
  SELECT strftime('%Y-%m', o.order_date) AS month,
         SUM(oi.quantity * oi.unit_price) AS sales
  FROM orders AS o
  JOIN order_items AS oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY month
)
SELECT month, sales,
       SUM(sales) OVER (ORDER BY month) AS running_total
FROM monthly
ORDER BY month;
\`\`\`

#### Your turn

1. Count orders by month name or number using \`strftime\`.
2. Show each customer's email in lower case, or 'missing' if it's NULL.
3. Rank the books in each genre by price, cheapest first.
4. For each customer, how many days passed between their first and last order?

#### Official pages

- [SQLite: date and time functions](https://www.sqlite.org/lang_datefunc.html)
- [SQLite: core functions such as TRIM, UPPER and REPLACE](https://www.sqlite.org/lang_corefunc.html)
- [SQLite: window functions](https://www.sqlite.org/windowfunctions.html)`,
          lecture_notes: `#### Key points
- Store dates in ISO format (YYYY-MM-DD) or a proper date type; it sorts and compares correctly.
- SQLite date tools: strftime, date and julianday. Other databases use different names.
- Clean text with TRIM, UPPER or LOWER and REPLACE before grouping.
- Window functions such as RANK() OVER (PARTITION BY ... ORDER BY ...) add a column without collapsing rows.

#### Words to know
- **ISO date:** a date written YYYY-MM-DD, such as 2026-03-15.
- **Concatenate:** join pieces of text together.
- **Window function:** a function that calculates across related rows while keeping every row.
- **PARTITION BY:** splits rows into groups for a window function.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_05_03',
          section_id: 'sec_sqb_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of subqueries, dates, text and ranking.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_21',
              lesson_id: 'les_sqb_05_03',
              question: 'What does this find? SELECT title FROM books WHERE price > (SELECT AVG(price) FROM books);',
              options: [
                'Only books priced exactly at the average price',
                'The single most expensive book in the table',
                'Books priced above the average price',
                'The average price of every book in the table',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_22',
              lesson_id: 'les_sqb_05_03',
              question: 'Why do many people prefer WITH (a CTE) over deeply nested subqueries?',
              options: [
                'WITH stores the results permanently in a new table',
                'Subqueries are no longer allowed in modern SQL tools',
                'Each step has a name and the query reads from top to bottom',
                'WITH queries always run at least ten times faster',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_23',
              lesson_id: 'les_sqb_05_03',
              question: 'Which date format sorts correctly as text?',
              options: [
                '2026-03-15',
                '03/15/2026',
                '15/03/2026',
                '15 March 2026',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_24',
              lesson_id: 'les_sqb_05_03',
              question: 'A city column contains "Accra", " Accra" and "accra". What should you do before grouping by city?',
              options: [
                'Nothing, because GROUP BY ignores spaces and capital letters',
                'Clean it with TRIM and a consistent case such as UPPER',
                'Delete every row whose city is not exactly "Accra"',
                'Sort by city first, so the different groups merge together',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_25',
              lesson_id: 'les_sqb_05_03',
              question: 'How does RANK() OVER (PARTITION BY genre ORDER BY price DESC) differ from GROUP BY genre?',
              options: [
                'It sorts the whole table by price but adds no new column',
                'It deletes the cheaper books in each genre from the table',
                'It returns just one row per genre, like GROUP BY',
                'It keeps every row and adds a rank within each genre',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_06',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 6: SQL in real work',
      position: 7,
      lessons: [
        {
          id: 'les_sqb_06_01',
          section_id: 'sec_sqb_06',
          title: '6.1 Creating and changing data safely',
          type: 'article',
          summary: 'CREATE TABLE, constraints, INSERT, UPDATE, DELETE and transactions.',
          implementation_tip: 'Preview with SELECT before any UPDATE or DELETE.',
          content: `### Creating and changing data safely

So far you've only **read** data. SQL can also create tables and add, change and remove rows. These commands are powerful, and mistakes can be hard to undo, so this lesson is as much about safe habits as about syntax.

#### 1. Creating a table

\`\`\`sql
CREATE TABLE suppliers (
  supplier_id INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  country     TEXT,
  email       TEXT UNIQUE
);
\`\`\`

**Constraints** are rules the database enforces:

- \`PRIMARY KEY\`: unique and not empty.
- \`NOT NULL\`: a value is required.
- \`UNIQUE\`: no two rows can share the value.
- \`REFERENCES other_table(column)\`: a foreign key; the value must exist in the other table.
- \`CHECK (price >= 0)\`: any rule you write.

Constraints stop bad data at the door, which is far easier than cleaning it later.

> **Changes often (last checked December 2026).** SQLite only enforces foreign keys after you run PRAGMA foreign_keys = ON; in each session. PostgreSQL, SQL Server and MySQL (with InnoDB) enforce them automatically. For the current details, see [the SQLite foreign key page](https://www.sqlite.org/foreignkeys.html).

#### 2. Adding rows: INSERT

\`\`\`sql
INSERT INTO suppliers (supplier_id, name, country, email)
VALUES (1, 'Lakeside Publishing', 'Ghana', 'orders@lakeside.example'),
       (2, 'Northwind Books', 'Kenya', NULL);
\`\`\`

List the columns explicitly. Then your insert still works if someone adds a column, and it's clear which value goes where.

#### 3. Changing rows: UPDATE

\`\`\`sql
UPDATE books
SET price = 80.00
WHERE book_id = 4;
\`\`\`

**The WHERE clause is everything.** \`UPDATE books SET price = 80.00;\` without \`WHERE\` changes **every** book's price.

#### 4. Removing rows: DELETE

\`\`\`sql
DELETE FROM suppliers
WHERE supplier_id = 2;
\`\`\`

The same warning applies: \`DELETE FROM suppliers;\` with no \`WHERE\` empties the whole table.

![Four steps for changing data safely: preview the rows with SELECT, start a transaction, run the UPDATE or DELETE with the same WHERE, then check the result before committing or rolling back.](/lesson-images/sql-beginners/safe-change.svg)

#### 5. The safe way to change data

1. **Preview.** Run a \`SELECT\` with exactly the same \`WHERE\`. Are these the rows you mean to change? How many?
2. **Use a transaction.** \`BEGIN;\` starts one. Your changes aren't final until you \`COMMIT;\`. If something looks wrong, \`ROLLBACK;\` undoes everything since \`BEGIN\`.
3. **Change.** Run the \`UPDATE\` or \`DELETE\`.
4. **Check.** Run the \`SELECT\` again. Did the right number of rows change?
5. **Commit or roll back.**

\`\`\`sql
BEGIN;

SELECT book_id, title, price FROM books WHERE genre = 'Children';

UPDATE books SET price = ROUND(price * 1.10, 2) WHERE genre = 'Children';

SELECT book_id, title, price FROM books WHERE genre = 'Children';

COMMIT;   -- or ROLLBACK; if the check looked wrong
\`\`\`

#### 6. Working on real databases

- **Practise on a copy**, never on live company data.
- **Ask for read-only access** if you only need to run reports. You can't break what you can't change.
- **Back up before big changes**, and know how to restore.
- **Never delete to "tidy up"** without permission. Many organisations mark rows as inactive instead of deleting them, so history is kept.

> **Free route:** Everything in this lesson works on your practice database. If you break it, just run the setup script from Module 1 again.

#### 7. Amara's price change

The manager approves a 10% price rise on Children's books. Amara previews the rows (one book), starts a transaction, runs the update, checks the new price (GH₵ 49.50), and commits. Then she writes a note of what she changed and when.

#### Your turn

1. Create the suppliers table above and insert two suppliers.
2. Use a transaction to raise the price of every Technology book by 5%. Check the result, then \`ROLLBACK;\` and confirm the prices are back to normal.
3. Try to insert a book with no title. What does the \`NOT NULL\` constraint do?

#### Official pages

- [SQLite: CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
- [SQLite: INSERT](https://www.sqlite.org/lang_insert.html)
- [SQLite: UPDATE](https://www.sqlite.org/lang_update.html)
- [SQLite: DELETE](https://www.sqlite.org/lang_delete.html)
- [SQLite: transactions](https://www.sqlite.org/lang_transaction.html)`,
          lecture_notes: `#### Key points
- CREATE TABLE defines columns, types and constraints such as PRIMARY KEY, NOT NULL, UNIQUE and CHECK.
- INSERT adds rows; list the columns explicitly.
- UPDATE and DELETE without WHERE change or remove every row.
- Preview with SELECT, use a transaction, check, then COMMIT or ROLLBACK.
- Practise on copies, use read-only access for reports, and back up before big changes.

#### Words to know
- **Constraint:** a rule the database enforces on a column or table.
- **Transaction:** a group of changes that are saved together (COMMIT) or undone together (ROLLBACK).
- **COMMIT:** makes the changes in a transaction permanent.
- **ROLLBACK:** undoes the changes in a transaction.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_06_02',
          section_id: 'sec_sqb_06',
          title: '6.2 SQL with AI, security and good habits',
          type: 'article',
          summary: 'Asking AI for SQL, checking its queries, protecting data, SQL injection and readable SQL.',
          implementation_tip: 'If you can’t explain a query, don’t report its numbers.',
          content: `### SQL with AI, security and good habits

AI assistants are very good at SQL. They can write a query from a plain-English question, explain an unfamiliar query line by line, and spot errors. They can also write queries that run perfectly and answer the wrong question. This lesson is about using AI well, keeping data safe, and writing SQL that others can trust.

#### 1. Asking AI for SQL: give it the schema

AI can't see your database. Tell it the tables and columns, which database system you use, and exactly what you want:

\`\`\`text
I'm using SQLite. Tables:
orders(order_id, customer_id, branch_id, order_date, status)
order_items(order_id, book_id, quantity, unit_price)
branches(branch_id, name, city)
Write a query for total sales value per branch name, completed
orders only, highest first. Explain each part briefly.
\`\`\`

Share **table and column names**, not real customer data.

#### 2. Check every AI query

![A cycle for using AI to write SQL: describe the tables and question, get a query, read and understand it, test it on known numbers, and fix or ask again.](/lesson-images/sql-beginners/ai-check-cycle.svg)

AI-written queries often contain these mistakes:

- **The wrong question.** It forgot your "completed orders only" filter, or counted order lines instead of orders.
- **Invented columns or tables** that don't exist in your database.
- **The wrong dialect**, such as \`TOP\` in SQLite or \`DATE_TRUNC\` in SQL Server.
- **Join problems**: double counting, or an INNER JOIN where you needed a LEFT JOIN.
- **NULL handling**: \`= NULL\`, or \`COUNT(*)\` where \`COUNT(column)\` was needed.

**How to check:** read every line and make sure you understand it; run parts separately; compare with a number you can work out another way; and check the row count. If you can't explain a query, don't put its numbers in a report.

AI is also an excellent tutor. Paste a query and ask "Explain this line by line for a beginner" or "Why does this give more rows than I expected?".

> **Changes often (last checked December 2026).** AI assistants and the database features built into tools (such as natural-language query helpers) change quickly, and their limits and data policies differ. For the current details, see [the ReactJav Claude for Work course for one example of using an assistant at work](/courses/claude-2-claude-for-work-and-power-users).

#### 3. Keeping data safe

- **Never paste real personal data** (names, emails, phone numbers, health or payment details) into an AI tool your organisation hasn't approved. Describe the structure, or use made-up sample rows.
- **Least privilege:** use an account with only the access you need. Analysts usually need read-only access.
- **Share results carefully.** A query result is still personal data if it contains people's details.

#### 4. SQL injection: why apps never build SQL from user input

If an app glues text typed by a user straight into a query, an attacker can type SQL instead of a name and change what the query does. This is **SQL injection**, one of the oldest and most damaging security flaws.

![A comparison: on the left, an app glues user input into the SQL text, so input containing SQL changes the query; on the right, a parameterised query sends the input separately, so it is only ever treated as a value.](/lesson-images/sql-beginners/injection.svg)

The fix is **parameterised queries** (also called prepared statements): the app sends the SQL with placeholders, such as \`WHERE email = ?\`, and the user's input separately. Every programming language and database library supports them. If you go on to build apps, use them every time.

#### 5. Write SQL people can read

- **One clause per line**, keywords in capitals, columns lined up.
- **Meaningful aliases**: \`o\` for orders and \`c\` for customers, not \`a\`, \`b\`, \`c\` for everything.
- **Comment the why**: \`-- Excludes cancelled orders, as finance requested\`.
- **Name results clearly**: \`total_sales_ghs\`, not \`x\`.
- **Save queries you reuse** with a note of what they answer and when they were last checked.

#### 6. Different databases, same skills

| Task | SQLite | PostgreSQL | SQL Server |
|---|---|---|---|
| First 5 rows | \`LIMIT 5\` | \`LIMIT 5\` | \`SELECT TOP 5\` |
| Join text | \`a || b\` | \`a || b\` | \`a + b\` or \`CONCAT(a, b)\` |
| Year from a date | \`strftime('%Y', d)\` | \`EXTRACT(YEAR FROM d)\` | \`YEAR(d)\` |

Everything else in this course, including SELECT, WHERE, GROUP BY, joins, subqueries and CTEs, works almost identically everywhere. When you move to a new system, look up these differences once and you're ready.

#### 7. Amara and the AI assistant

Amara asks an AI assistant for "sales per branch". Its query runs, but the Osu total looks high. She reads it line by line and spots that it includes cancelled and pending orders. She adds \`WHERE o.status = 'completed'\`, re-runs it and checks one branch by hand. Now the numbers match.

#### Your turn

1. Describe the practice database's tables to an AI assistant (names and columns only) and ask for a query: "the three customers who spent the most on completed orders".
2. Check its query: run it, read every line, and verify the top customer's total by hand.
3. Ask the AI to explain one of your own queries from Module 5, line by line.
4. Rewrite one of your earlier queries following the readability tips above.

#### Official pages

- [OWASP: SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [SQL Style Guide](https://www.sqlstyle.guide/): one widely shared style guide
- [SQL Server: SELECT](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql)
- [BigQuery: query syntax](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax)`,
          lecture_notes: `#### Key points
- Give AI your table and column names, your database system and the exact question; never real personal data.
- Check AI queries for the wrong question, invented columns, wrong dialect, join errors and NULL mistakes.
- Use least-privilege, read-only access for reporting.
- SQL injection happens when apps glue user input into SQL; parameterised queries prevent it.
- Write readable SQL: one clause per line, clear aliases and names, comments that explain why.

#### Words to know
- **Schema:** the structure of a database: its tables, columns and types.
- **Dialect:** one database system's version of SQL.
- **SQL injection:** an attack that inserts SQL through user input.
- **Parameterised query:** a query that sends user input separately from the SQL.
- **Least privilege:** giving each account only the access it needs.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_06_03',
          section_id: 'sec_sqb_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of changing data, AI and security.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_sqb_26',
              lesson_id: 'les_sqb_06_03',
              question: 'What happens if you run UPDATE books SET price = 80; with no WHERE clause?',
              options: [
                'The database asks which book you meant',
                'Only the first book’s price changes',
                'Every book’s price is changed to 80',
                'Nothing, because WHERE is required',
              ],
              position: 1,
            },
            {
              id: 'q_sqb_27',
              lesson_id: 'les_sqb_06_03',
              question: 'What does ROLLBACK do inside a transaction?',
              options: [
                'Saves every change permanently to disk',
                'Deletes the whole table and starts again',
                'Repeats the last command one more time',
                'Undoes every change made since BEGIN',
              ],
              position: 2,
            },
            {
              id: 'q_sqb_28',
              lesson_id: 'les_sqb_06_03',
              question: 'What should you give an AI assistant when asking it to write SQL?',
              options: [
                'Your database password so it can log in and run the query itself',
                'A copy of the real customer data so it can see the actual values',
                'Your database system, the table and column names, and the question',
                'Only the word "SQL" and the name of one table, nothing more',
              ],
              position: 3,
            },
            {
              id: 'q_sqb_29',
              lesson_id: 'les_sqb_06_03',
              question: 'An AI-written query runs without errors. What should you still do?',
              options: [
                'Read every line and check the result against numbers you know',
                'Add LIMIT 1 to the end so the query becomes safer to report',
                'Run it again in a different browser to see if the result changes',
                'Nothing, because a query that runs without errors must be correct',
              ],
              position: 4,
            },
            {
              id: 'q_sqb_30',
              lesson_id: 'les_sqb_06_03',
              question: 'How do apps prevent SQL injection?',
              options: [
                'They ask users politely not to type any SQL into forms',
                'They use parameterised queries that send user input separately',
                'They run every query twice and compare the two results',
                'They delete any input that is longer than ten letters',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_sqb_07',
      course_id: 'crs_sql_beginners_52',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_sqb_07_01',
          section_id: 'sec_sqb_07',
          title: '7.1 Capstone: a full analysis of the bookshop',
          type: 'article',
          summary: 'Answer ten business questions, check every number and write a short summary.',
          implementation_tip: 'Cross-check totals that should agree.',
          content: `### Capstone: a full analysis of the bookshop

Time to put everything together. You'll answer a set of real business questions for Harbour Lane Books, check your numbers, and write a short summary for the manager.

![The capstone steps: understand the questions, explore the tables, write and check one query per question, then write a short summary with your findings and caveats.](/lesson-images/sql-beginners/capstone-flow.svg)

#### 1. The brief

The manager writes:

> "Before our planning meeting, I'd like to understand how we're doing. Please answer the questions below from the database, and send me a short note with the numbers and anything that surprised you."

#### 2. The questions

**Sales overview**

1. How many orders are there of each status (completed, pending, cancelled)?
2. What is the total value of completed sales, and what is the average completed order value?
3. What are completed sales for each branch, highest first?

**Products**

4. Which three books sold the most copies in completed orders?
5. What are completed sales by genre?
6. Which books have never been sold?

**Customers**

7. How many customers have placed at least one completed order, and how many have never ordered?
8. Who are the top three customers by completed spend?
9. Which customers have ordered from more than one branch?

**Trends**

10. What are completed sales by month, with a running total?

![A static checklist for each capstone answer: the query is saved with a comment, the row count makes sense, at least one number is checked another way, NULLs and cancelled orders are handled on purpose, and the result is written in plain words.](/lesson-images/sql-beginners/capstone-checklist.svg)

#### 3. How to work

- **One query per question**, saved in a file with a comment above each.
- **Build big queries in steps** with \`WITH\`, testing each step.
- **Decide on purpose** what to do with cancelled and pending orders. For "sales", most businesses count completed orders only; say so in your note.
- **Cross-check.** For example, the branch totals in question 3 should add up to the total in question 2.

#### 4. Write the summary

Write a note of about 150 to 250 words:

- **The headline numbers**: total completed sales, average order value, best branch.
- **Three findings**, each with the number behind it, such as "Fiction sold the most copies: 8 in completed orders".
- **One recommendation**, such as following up with customers who haven't ordered.
- **Caveats**: what the data can't tell you. Here it's a small, made-up sample covering a few months.

#### 5. Check yourself

Some answers to check your work against:

- Question 1: 10 completed, 1 pending, 1 cancelled.
- Question 2: completed sales total GH₵ 1,890, and an average completed order of GH₵ 189.
- Question 6: one book has never sold, *The Quiet Garden*.
- Question 7: 6 customers with a completed order; 1 has never ordered (Efia Sarpong).

If your numbers differ, look for the usual suspects: a missing status filter, double counting after a join, or an INNER JOIN where you needed a LEFT JOIN.

#### 6. Go further (optional)

- **Use AI to review your work.** Paste one of your queries (not data) and ask: "What could be wrong with this query? What edge cases might I have missed?"
- **Try a real dataset.** Many public data portals let you download data as CSV files. DB Browser for SQLite can import a CSV file as a table (File, then Import, then Table from CSV file), so you can practise the same skills on real numbers.

#### Your turn

Complete the ten questions, the checks and the summary. Keep your query file: it's a useful example for job applications, showing you can turn business questions into SQL and check your own work.

#### Official pages

- [DB Browser for SQLite](https://sqlitebrowser.org/): including importing CSV files
- [SQLBolt: extra practice](https://sqlbolt.com/)`,
          lecture_notes: `#### Key points
- Turn each business question into one saved, commented query.
- Build large queries in steps with WITH and test each step.
- Decide deliberately how to treat cancelled and pending orders, and say so.
- Cross-check totals that should agree, and check row counts.
- Summarise with headline numbers, findings, a recommendation and caveats.

#### Words to know
- **Brief:** the request that describes what to find out.
- **Caveat:** a limit on what the results can show.
- **Cross-check:** comparing two results that should agree.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_sqb_07_02',
          section_id: 'sec_sqb_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: first queries, filtering and sorting, summarising, joins, bigger questions, and SQL in real work.](/lesson-images/sql-beginners/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: First queries.** Tables hold rows (records) and columns (fields). Primary keys identify rows; foreign keys link tables. SELECT picks columns, FROM names the table, AS renames, LIMIT shows a few rows.

**Module 2: Filtering and sorting.** WHERE keeps matching rows; brackets when mixing AND and OR; IN, BETWEEN (inclusive) and LIKE. NULL means missing: use IS NULL. ORDER BY sorts (order isn't guaranteed without it); DISTINCT removes repeats; CASE labels rows; COALESCE replaces NULLs.

**Module 3: Summarising.** COUNT, SUM, AVG, MIN and MAX; COUNT(*) counts rows, COUNT(column) skips NULLs. GROUP BY gives one row per group; every SELECT column is grouped or aggregated. WHERE filters rows before grouping, HAVING filters groups after.

**Module 4: Joins.** INNER JOIN keeps matches; LEFT JOIN keeps every left row, with NULLs where there's no match. LEFT JOIN plus IS NULL finds missing matches. Watch for missing ON conditions, double counting, and WHERE clauses that undo a LEFT JOIN. Check row counts.

**Module 5: Bigger questions.** Subqueries return a value, a list or a table. WITH names steps; test each one. ISO dates sort correctly; date functions differ by database. Clean text before grouping. Window functions add ranks and running totals without collapsing rows.

**Module 6: Real work.** Constraints protect data. UPDATE and DELETE need WHERE; preview, use transactions, check, then commit. Give AI the schema, not personal data, and check every query. Parameterised queries prevent SQL injection. Write readable SQL.

#### 2. Ten questions to test yourself

1. What's the difference between a primary key and a foreign key?
2. Why does \`WHERE email = NULL\` return no rows?
3. In which order are SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY and LIMIT written?
4. What's the difference between COUNT(*) and COUNT(email)?
5. When do you use HAVING instead of WHERE?
6. What does a LEFT JOIN do that an INNER JOIN doesn't?
7. Why might a total be too big after a join, and how do you fix it?
8. When would you use WITH instead of a nested subquery?
9. What are the safe steps before running an UPDATE or DELETE?
10. What should you check in a query written by AI?

#### 3. Test tips

- Read each query in a question slowly, clause by clause. Look for missing WHERE, = NULL, and join problems.
- Several options may look plausible: pick the one that's correct in every case, not just sometimes.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Practise little and often**, for example with SQLBolt or on a public dataset you find interesting.
- **Next steps at ReactJav:** [Data Analysis with AI](/courses/data-analysis-with-ai), [Python 1: Beginner](/courses/python-1-beginner) and the [Data Analyst career path](/career-paths/data-analyst).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: first queries, filtering and sorting, summarising, joins, bigger questions, real work.
- Use the ten self-test questions to check you're ready.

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
