import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** JavaScript Fundamentals. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const JS_FUNDAMENTALS_COURSE: Course = {
  id: 'crs_javascript_fundamentals_54',
  instructor_id: 'usr_instructor_001',
  title: 'JavaScript Fundamentals',
  slug: 'javascript-fundamentals',
  description: 'Learn JavaScript, the language of the web, from your very first line of code. Run code in your browser; store information in variables; make decisions with if and else; repeat work with loops; write functions; organise data with arrays and objects and transform it with map, filter and reduce; read and write JSON; make web pages respond with the DOM, events and forms; save data in the browser; load data with fetch, promises and async/await; and debug, write clean code and use AI as a coding partner while checking everything it writes. You build a small food-ordering page step by step. No coding experience needed. Ends with a capstone project and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Write real JavaScript that makes web pages work, the first step to becoming a web developer.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Variables & Data Types',
    'Conditions & Loops',
    'Functions',
    'Arrays & Objects',
    'map, filter & reduce',
    'JSON',
    'DOM & Events',
    'Async, Promises & fetch',
    'Debugging & AI-Assisted Coding',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/javascript-fundamentals.svg',
  is_published: true,
  created_at: '2026-12-25T15:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_javascript_fundamentals_54',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_jsf_00',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_jsf_00_00',
          section_id: 'sec_jsf_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Open the IDE Sandbox once before Module 1 so you know where it is.',
          content: `### Welcome to JavaScript Fundamentals

Every time a website responds to you, such as a menu that opens, a basket total that updates or a form that warns you before you submit it, **JavaScript** is usually doing the work. It's the programming language that runs in every web browser, and it's one of the most used languages in the world. It also runs on servers, in mobile apps and in tools you use every day.

This course takes you from your very first line of code to building a small, working web page. You don't need any experience: just a computer, a browser and curiosity.

![What JavaScript adds to a web page: HTML gives the content, CSS gives the look, and JavaScript makes it respond to what the user does.](/lesson-images/javascript-fundamentals/what-js-does.svg)

#### 1. What you'll be able to do by the end

- Run JavaScript in your browser and read what the console tells you.
- Store information in variables and work with text, numbers and true/false values.
- Make decisions with \`if\` and \`else\`, and repeat work with loops.
- Write your own functions and understand where variables can be used.
- Organise data in arrays and objects, and transform it with \`map\`, \`filter\` and \`reduce\`.
- Read and write **JSON**, the format almost every app uses to send data.
- Change a web page with the **DOM**, respond to clicks and forms, and save data in the browser.
- Load data from the internet with \`fetch\`, promises and \`async\`/\`await\`, and handle errors.
- Debug your code, write it cleanly, and use AI as a coding partner while checking everything it writes.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No coding experience needed |
| **Length** | About 16 hours: 5 weeks at about 3 to 4 hours a week |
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

**A running example.** You'll follow *Tolu*, a made-up trainee developer helping **Chop Corner**, a small restaurant in Ibadan, Nigeria. The owner wants customers to order online: see the menu, add dishes to a basket, see the total and send the order. Each module adds a piece, and in the capstone you put the whole ordering page together.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. First steps** | Running JavaScript, the console and errors; variables, text and numbers | About 1 hour 30 minutes |
| **2. Decisions and loops** | Comparisons, if and else, and logic; for, while and for...of loops | About 2 hours |
| **3. Functions and arrays** | Writing functions and arrow functions; arrays, map, filter and reduce | About 2 hours 15 minutes |
| **4. Objects and data** | Objects, destructuring and spread; JSON and working with data | About 2 hours |
| **5. JavaScript in the browser** | The DOM; events, forms and saving data | About 2 hours 15 minutes |
| **6. Async code and good habits** | Promises, async/await and fetch; debugging, clean code and AI | About 2 hours 15 minutes |
| **7. Capstone and final test** | The Chop Corner ordering page, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 2 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 2 hours |
| **Week 4** | Modules 5 and 6 | 4 hours 30 minutes |
| **Week 5** | The capstone, revision and the final test | 3 to 4 hours |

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

- **A computer** (Windows, Mac, Linux or a Chromebook) with a modern browser such as Chrome, Edge, Firefox or Safari. A phone isn't enough for writing code comfortably.
- **Somewhere to run code.** Module 1 shows two free options with nothing to install:
  - the **ReactJav IDE Sandbox** (in the menu under *Intranet*, then *IDE Sandbox*), which runs JavaScript and small web pages;
  - your browser's own **developer console**.
- **Optional:** a free code editor such as **Visual Studio Code** for the browser lessons and the capstone.
- **About 3 to 4 hours a week**, in short sessions where you type the examples yourself.

> **Free route:** everything in this course runs in the ReactJav IDE Sandbox or your browser, with free tools only.

**Type every example yourself.** Copying and pasting is tempting, but typing builds the habit, and the small mistakes you make (and fix) teach you more than reading ever can. When something breaks, read the error message: it usually tells you exactly what's wrong and on which line.

#### 6. Every example has been run

Each code example in this course has been run, and when a lesson shows what the console prints, that's the real output. Comments like \`// → 5\` show what a line prints. Your console may format arrays and objects a little differently, such as \`(3) [1, 2, 3]\` instead of \`[1, 2, 3]\`, but the values are the same.

#### 7. Related ReactJav courses

- [Website Development with AI](/courses/website-development-with-ai): HTML, CSS and building full websites, the natural next step.
- [Coding with AI](/courses/coding-with-ai): using AI assistants to write, test and review code.
- [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript): where JavaScript skills lead.
- The [Web Developer career path](/career-paths/web-developer-ai) shows how these courses fit together.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- JavaScript is the programming language of web browsers; it makes pages respond to users.
- HTML gives content, CSS gives the look, and JavaScript gives behaviour.
- You can run every example free in the ReactJav IDE Sandbox or your browser’s console.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Programming language:** a precise way of giving instructions to a computer.
- **Browser:** the app you use to visit websites, such as Chrome or Firefox.
- **Console:** a panel where code can print messages and you can type JavaScript.
- **Code editor:** an app for writing code, such as Visual Studio Code.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_jsf_00_01',
          section_id: 'sec_jsf_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_pre_1',
              lesson_id: 'les_jsf_00_01',
              question: 'Where does JavaScript most often run?',
              options: [
                'In web browsers, making pages interactive',
                'Only on big company servers',
                'Only on games consoles',
                'Only inside spreadsheets',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_pre_2',
              lesson_id: 'les_jsf_00_01',
              question: 'What does console.log("Hi") do?',
              options: [
                'Sends Hi to the server',
                'Shows Hi as a pop-up box',
                'Prints Hi in the console',
                'Saves Hi to a file',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_pre_3',
              lesson_id: 'les_jsf_00_01',
              question: 'Which keyword creates a variable whose value cannot be reassigned?',
              options: [
                'fixed',
                'const',
                'var',
                'static',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_pre_4',
              lesson_id: 'les_jsf_00_01',
              question: 'What does 2 + "2" give in JavaScript?',
              options: [
                '"4" (text)',
                '4',
                'An error',
                '"22" (text)',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_pre_5',
              lesson_id: 'les_jsf_00_01',
              question: 'What is a function?',
              options: [
                'A file that stores web page styles',
                'A named block of code you can run whenever you need it',
                'A list of values in square brackets',
                'A type of error message',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_jsf_pre_6',
              lesson_id: 'les_jsf_00_01',
              question: 'Which array method keeps only the items that pass a test?',
              options: [
                'length',
                'push',
                'filter',
                'join',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_jsf_pre_7',
              lesson_id: 'les_jsf_00_01',
              question: 'What is the DOM?',
              options: [
                'The page structure that JavaScript can read and change',
                'The company that makes browsers',
                'A tool for drawing images',
                'A database for storing passwords',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_jsf_pre_8',
              lesson_id: 'les_jsf_00_01',
              question: 'An AI assistant writes some JavaScript for you. What should you do before using it?',
              options: [
                'Paste your passwords in so it can test them',
                'Use it straight away because AI code is always right',
                'Delete the comments so it runs faster',
                'Read it, run it and test it with inputs you can check',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_01',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 1: First steps',
      position: 2,
      lessons: [
        {
          id: 'les_jsf_01_01',
          section_id: 'sec_jsf_01',
          title: '1.1 Running JavaScript: the console, your first program and errors',
          type: 'article',
          summary: 'Where to run code, console.log, comments, and how to read error messages.',
          implementation_tip: 'Read the error message and go to its line number before changing anything.',
          content: `### Running JavaScript: the console, your first program and errors

Programming is giving a computer instructions precise enough that it can follow them without guessing. In this lesson you'll find two places to run JavaScript, write your first lines, and learn to read error messages, the most useful skill a beginner can have.

#### 1. Two places to run code

**The ReactJav IDE Sandbox.** Sign in, open the menu and choose **Intranet**, then **IDE Sandbox**. Choose **JavaScript** from the language list, type your code in the editor and click **Run**. Anything your code prints appears in the output panel. Later, for web pages, you'll use the **Web App (HTML/CSS)** option.

**Your browser's developer console.** Every desktop browser has one:

- **Chrome or Edge:** press **F12** (or **Ctrl + Shift + J**; on a Mac, **Cmd + Option + J**) and click the **Console** tab.
- **Firefox:** **Ctrl + Shift + K** (Mac: **Cmd + Option + K**).
- **Safari:** first turn on *Show features for web developers* in Settings, Advanced, then press **Cmd + Option + C**.

Type a line and press **Enter**, and it runs straight away. The console is perfect for trying one line; the sandbox is better for programs of several lines.

**Paste warning.** Some browsers ask you to type *allow pasting* before you can paste into the console. That's a safety feature: scammers sometimes trick people into pasting code that steals their accounts. **Never paste code from someone you don't trust into a console**, especially on a site where you're signed in.

#### 2. Your first program

\`\`\`js
console.log('Hello, Chop Corner!'); // → Hello, Chop Corner!
console.log(2 + 3); // → 5
console.log(1500 * 2); // → 3000
\`\`\`

\`console.log(...)\` prints whatever you put between the brackets. Text goes inside quotes; numbers don't.

![An editor with three lines of JavaScript beside a console that prints Hello, Chop Corner!, then 5, then 3000, one line at a time.](/lesson-images/javascript-fundamentals/first-program.svg)

**Computers run code in order, top to bottom,** one statement at a time. Each statement usually ends with a semicolon (\`;\`). JavaScript can often work without them, but this course always uses them so the end of each instruction is clear.

#### 3. Comments

A **comment** is a note for humans; JavaScript ignores it.

\`\`\`js
// A single-line comment starts with two slashes.
console.log('Menu loaded'); // → Menu loaded

/* A multi-line comment
   goes between these markers. */
\`\`\`

Use comments to explain *why* you did something, not to repeat what the code already says.

#### 4. Reading error messages

You will make mistakes, and that's normal. JavaScript tells you what went wrong:

\`\`\`js
// (error example)
console.log(menuu);
// ReferenceError: menuu is not defined
\`\`\`

An error message has three useful parts:

1. **The type**, such as \`ReferenceError\` (a name JavaScript doesn't know) or \`SyntaxError\` (the code is written wrongly, like a missing bracket).
2. **The message**: *menuu is not defined*. Here, a typo.
3. **The line number**, shown beside the message in the console or sandbox.

![A reference card of common beginner errors: SyntaxError for code written wrongly, ReferenceError for an unknown name, and TypeError for using a value the wrong way.](/lesson-images/javascript-fundamentals/error-types.svg)

**Errors stop the program** at the line where they happen; nothing after it runs. So when you see an error, fix it first, then run again.

#### 5. JavaScript is picky about details

- **Capital letters matter.** \`console.log\` works; \`Console.Log\` doesn't.
- **Brackets and quotes come in pairs.** Every \`(\` needs a \`)\`, and every opening quote needs a closing one.
- **Quotes must match.** \`'Hello'\` and \`"Hello"\` both work, but \`'Hello"\` doesn't.

#### A real example

Tolu's first task is to print a welcome message and the price of two plates of jollof rice. They type three lines into the sandbox, misspell \`console\` as \`consle\`, read the error (\`consle is not defined\`), fix it and run again. Two minutes, one bug found and fixed: that's what programming looks like every day.

#### Your turn

1. Open the IDE Sandbox (or your browser's console) and print your name.
2. Print the result of \`1500 * 3\` and of \`2000 + 500\`.
3. Add a comment above your code explaining what it does.
4. Make a deliberate mistake (misspell \`log\`) and read the error. Then fix it.

#### Official pages

- [MDN: What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript): Mozilla’s beginner guide
- [MDN: console.log()](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static)
- [Chrome DevTools: run JavaScript in the console](https://developer.chrome.com/docs/devtools/console/javascript)
- [The Modern JavaScript Tutorial](https://javascript.info/): a free, detailed companion`,
          lecture_notes: `#### Key points
- Run JavaScript in the ReactJav IDE Sandbox or your browser’s developer console.
- console.log() prints a value; code runs top to bottom, one statement at a time.
- Comments (// or /* */) are notes for humans that JavaScript ignores.
- Error messages give a type, a message and a line number; errors stop the program.
- Capital letters, brackets and quotes must be exactly right.

#### Words to know
- **Statement:** one instruction, usually ending with a semicolon.
- **Console:** where code prints messages and errors.
- **Comment:** text that JavaScript ignores.
- **Syntax:** the rules for how code must be written.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_jsf_01_02',
          section_id: 'sec_jsf_01',
          title: '1.2 Variables, text and numbers',
          type: 'article',
          summary: 'let and const, data types, arithmetic, template literals, string methods and converting text to numbers.',
          implementation_tip: 'Use const by default and let only when the value changes.',
          content: `### Variables, text and numbers

Programs need to remember things: a dish name, a price, how many plates someone ordered. A **variable** is a named box that holds a value. In this lesson you'll create variables and work with the main types of data: text, numbers and true/false values.

#### 1. Creating variables with let and const

\`\`\`js
const dish = 'Jollof rice';
let quantity = 2;

console.log(dish); // → Jollof rice
console.log(quantity); // → 2

quantity = 3; // let can change
console.log(quantity); // → 3
\`\`\`

- \`const\` creates a variable that **can't be reassigned**. Use it by default.
- \`let\` creates a variable that **can** be reassigned. Use it when the value needs to change, like a running total.
- You'll see the older \`var\` in old code and tutorials. It has confusing rules; this course doesn't use it.

Trying to change a \`const\` gives an error:

\`\`\`js
// (error example)
const price = 1500;
price = 1600; // TypeError: Assignment to constant variable.
\`\`\`

![Variables as labelled boxes: a const box named dish holding Jollof rice, a let box named quantity whose value changes from 2 to 3.](/lesson-images/javascript-fundamentals/variables-boxes.svg)

**Naming variables.** Names can contain letters, digits, \`_\` and \`$\`, but can't start with a digit, and can't be words JavaScript reserves (like \`const\`). JavaScript developers write multi-word names in **camelCase**: \`totalPrice\`, \`deliveryFee\`. Choose names that say what's inside: \`price\` beats \`p\`.

#### 2. The main data types

| Type | Examples | Notes |
|---|---|---|
| **String** (text) | \`'Jollof rice'\`, \`"Zobo"\` | In single quotes, double quotes or backticks |
| **Number** | \`1500\`, \`2.5\`, \`-10\` | Whole numbers and decimals are the same type |
| **Boolean** | \`true\`, \`false\` | Yes or no |
| **Undefined** | \`undefined\` | A variable that hasn't been given a value |
| **Null** | \`null\` | Deliberately "nothing" |

\`typeof\` tells you a value's type:

\`\`\`js
console.log(typeof 'Zobo'); // → string
console.log(typeof 400); // → number
console.log(typeof true); // → boolean
let note;
console.log(note); // → undefined
\`\`\`

#### 3. Working with numbers

\`\`\`js
const price = 1500;
const plates = 3;
console.log(price * plates); // → 4500
console.log(10 / 4); // → 2.5
console.log(10 % 4); // → 2
console.log(2 ** 3); // → 8
\`\`\`

\`%\` gives the **remainder** after dividing (useful for "every third order"), and \`**\` is "to the power of". Brackets work as in maths: \`(2 + 3) * 4\` is 20.

You can update a variable using its current value:

\`\`\`js
let total = 0;
total = total + 1500;
total += 500; // shorthand for total = total + 500
console.log(total); // → 2000
\`\`\`

**Decimals can surprise you.** Computers store decimals in binary, so \`0.1 + 0.2\` gives \`0.30000000000000004\`. For money, Module 4 shows how to avoid this by working in whole numbers.

#### 4. Working with text

Join strings with \`+\`, or, much more readable, use a **template literal** with backticks and \`\${...}\`:

\`\`\`js
const dish = 'Fried rice';
const price = 1600;
console.log('One ' + dish + ' costs ' + price); // → One Fried rice costs 1600
console.log(\`One \${dish} costs ₦\${price}\`); // → One Fried rice costs ₦1600
\`\`\`

Anything inside \`\${...}\` is worked out and dropped into the text, even calculations: \`\` \`Total: \${price * 2}\` \`\`.

Strings have **properties** and **methods** (built-in actions):

\`\`\`js
const name = '  tolu  ';
console.log(name.length); // → 8
console.log(name.trim()); // → tolu
console.log('zobo'.toUpperCase()); // → ZOBO
console.log('Jollof rice'.includes('rice')); // → true
console.log('Jollof rice'.replace('Jollof', 'Fried')); // → Fried rice
\`\`\`

Methods return a **new** string; they never change the original. \`name\` is still \`'  tolu  '\` after \`name.trim()\`.

#### 5. Text that looks like a number

Data typed into a web form always arrives as **text**, even if it's a number. That causes a classic bug:

\`\`\`js
console.log('2' + '3'); // → 23
console.log(Number('2') + Number('3')); // → 5
console.log(Number('abc')); // → NaN
\`\`\`

\`Number(...)\` converts text to a number. \`NaN\` means "Not a Number": the conversion failed. You'll check for it in Module 2.

#### A real example

Tolu stores the menu prices in \`const\` variables, because they don't change while the page runs, and the customer's plate count in a \`let\`. Then they print a line for the receipt with a template literal: \`\` \`2 x Jollof rice = ₦3000\` \`\`.

#### Your turn

1. Create \`const\` variables for a dish name and its price, and a \`let\` for the quantity.
2. Print a receipt line using a template literal, such as \`3 x Zobo = ₦1200\`.
3. Change the quantity and print the line again.
4. Use \`typeof\` on each variable, and try \`Number('1500') + 1\`.

#### Official pages

- [MDN: storing information in variables](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables)
- [MDN: grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- [MDN: handling text (strings)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Strings)
- [MDN: template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)`,
          lecture_notes: `#### Key points
- const creates a variable that can’t be reassigned; let creates one that can. Prefer const.
- The main types are string, number, boolean, undefined and null; typeof shows the type.
- Arithmetic uses + - * / % ** and brackets; += updates a variable.
- Template literals (backticks and \${}) build text with values inside.
- Form input arrives as text: convert with Number() and watch for NaN.

#### Words to know
- **Variable:** a named container for a value.
- **String:** a piece of text.
- **Template literal:** a string in backticks that can include \${values}.
- **Method:** an action a value can do, such as text.toUpperCase().
- **NaN:** “Not a Number”, the result of a failed number conversion.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_jsf_01_03',
          section_id: 'sec_jsf_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of first steps in JavaScript.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_01',
              lesson_id: 'les_jsf_01_03',
              question: 'What does console.log(2 * 3) print?',
              options: [
                '23',
                '5',
                '2 * 3',
                '6',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_02',
              lesson_id: 'les_jsf_01_03',
              question: 'An error says "ReferenceError: totl is not defined". What is the most likely cause?',
              options: [
                'A typo in a variable name',
                'A missing closing bracket',
                'The browser is out of date',
                'A number divided by zero',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_03',
              lesson_id: 'les_jsf_01_03',
              question: 'Which line creates a variable you plan to change later?',
              options: [
                'let total = 0;',
                'variable total = 0;',
                'total := 0;',
                'const total = 0;',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_04',
              lesson_id: 'les_jsf_01_03',
              question: 'const dish = "Zobo"; What does console.log(`I want ${dish}`) print?',
              options: [
                'I want ${dish}',
                'I want Zobo',
                'I want dish',
                'An error',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_05',
              lesson_id: 'les_jsf_01_03',
              question: 'What does "5" + "5" give?',
              options: [
                '10',
                '"10"',
                '"55"',
                'NaN',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_02',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 2: Decisions and loops',
      position: 3,
      lessons: [
        {
          id: 'les_jsf_02_01',
          section_id: 'sec_jsf_02',
          title: '2.1 Comparisons, if and else, and logic',
          type: 'article',
          summary: 'Comparison operators, if / else if / else, &&, || and !, truthy and falsy values, ?? and checking input.',
          implementation_tip: 'Always compare with === and !==.',
          content: `### Comparisons, if and else, and logic

Programs make decisions all the time: "If the order is over ₦10,000, delivery is free." In this lesson you'll compare values, make decisions with \`if\` and \`else\`, and combine conditions with "and", "or" and "not".

#### 1. Comparison operators

A comparison gives \`true\` or \`false\`:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`===\` | Equal (same value and type) | \`1500 === 1500\` | \`true\` |
| \`!==\` | Not equal | \`'Zobo' !== 'Tea'\` | \`true\` |
| \`>\` / \`<\` | Greater / less than | \`2000 > 1500\` | \`true\` |
| \`>=\` / \`<=\` | At least / at most | \`10000 >= 10000\` | \`true\` |

**Always use three equals signs.** JavaScript also has \`==\` (two signs), which converts types before comparing and gives surprising results:

\`\`\`js
console.log(5 === '5'); // → false
console.log(5 == '5'); // → true
console.log(0 == ''); // → true
\`\`\`

\`===\` is strict: a number and a string are never equal. This course always uses \`===\` and \`!==\`, and so do most professional teams.

**One \`=\` assigns; three compare.** \`x = 5\` puts 5 in \`x\`. \`x === 5\` asks "is \`x\` 5?". Mixing them up is a common beginner bug.

#### 2. if, else if and else

\`\`\`js
const total = 12000;

if (total >= 10000) {
  console.log('Free delivery!'); // → Free delivery!
} else {
  console.log('Delivery costs ₦800');
}
\`\`\`

The condition goes in round brackets; the code to run goes in curly braces. For more than two outcomes, chain \`else if\`:

\`\`\`js
const plates = 7;
let size;
if (plates >= 10) {
  size = 'Party order';
} else if (plates >= 4) {
  size = 'Family order';
} else {
  size = 'Small order';
}
console.log(size); // → Family order
\`\`\`

JavaScript checks each condition **in order** and runs the first block whose condition is true. Put the most specific (largest) condition first.

![How if, else if and else decide: check whether plates is at least 10, then at least 4, otherwise it is a small order.](/lesson-images/javascript-fundamentals/if-else-flow.svg)

#### 3. Combining conditions: &&, || and !

- \`&&\` means **and**: true only if both sides are true.
- \`||\` means **or**: true if either side is true.
- \`!\` means **not**: flips true and false.

\`\`\`js
const total = 8000;
const isMember = true;

if (total >= 10000 || isMember) {
  console.log('Free delivery'); // → Free delivery
}

const isOpen = true;
const hasStock = false;
console.log(isOpen && hasStock); // → false
console.log(!hasStock); // → true
\`\`\`

#### 4. Truthy and falsy

In a condition, JavaScript treats some values as false even though they aren't the boolean \`false\`. These are **falsy**: \`false\`, \`0\`, \`''\` (empty text), \`null\`, \`undefined\` and \`NaN\`. Everything else is **truthy**, including \`'0'\` and \`'false'\` as text.

\`\`\`js
const note = '';
if (note) {
  console.log('Note added');
} else {
  console.log('No note'); // → No note
}
\`\`\`

This is handy for "did the user type anything?" but can bite you: a quantity of \`0\` is falsy, so \`if (quantity)\` treats zero as "missing".

**A default with ??.** The \`??\` operator gives a fallback only when a value is \`null\` or \`undefined\`:

\`\`\`js
const savedName = null;
console.log(savedName ?? 'Guest'); // → Guest
const plates = 0;
console.log(plates ?? 1); // → 0
console.log(plates || 1); // → 1
\`\`\`

\`||\` would replace the \`0\` with \`1\` because \`0\` is falsy; \`??\` keeps it. Use \`??\` for defaults.

#### 5. Checking user input

Remember that form input is text. Convert it, then check it:

\`\`\`js
const input = '3';
const qty = Number(input);

if (Number.isNaN(qty) || qty < 1) {
  console.log('Please enter a number of plates');
} else {
  console.log(\`You ordered \${qty} plates\`); // → You ordered 3 plates
}
\`\`\`

\`Number.isNaN(...)\` is the reliable way to check for \`NaN\` (because \`NaN === NaN\` is, oddly, \`false\`).

#### 6. The ternary operator

For a quick either/or value, the **ternary operator** fits on one line: \`condition ? valueIfTrue : valueIfFalse\`.

\`\`\`js
const total = 12000;
const delivery = total >= 10000 ? 0 : 800;
console.log(delivery); // → 0
\`\`\`

Use it for simple choices; use \`if\` when there's more than one thing to do.

#### A real example

Chop Corner's rule: delivery costs ₦800, free for orders of ₦10,000 or more, and always free for loyalty members. Tolu writes \`const delivery = total >= 10000 || isMember ? 0 : 800;\` and tests three cases by hand: ₦12,000 (free), ₦5,000 for a member (free) and ₦5,000 for a non-member (₦800).

#### Your turn

1. Write an \`if\`/\`else\` that prints "Free delivery" for totals of ₦10,000 or more, otherwise the delivery fee.
2. Add an \`else if\` for orders of ₦20,000 or more that prints "Free delivery and a free drink".
3. Predict, then check: \`'10' === 10\`, \`0 || 'none'\`, \`0 ?? 'none'\`.
4. Check user input: convert \`'abc'\` with \`Number\` and print a friendly message if it's \`NaN\`.

#### Official pages

- [MDN: making decisions with conditionals](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals)
- [MDN: equality comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)
- [The Modern JavaScript Tutorial](https://javascript.info/): see the chapters on comparisons and logical operators`,
          lecture_notes: `#### Key points
- Comparisons (===, !==, >, <, >=, <=) give true or false; always use === and !==.
- if / else if / else runs the first block whose condition is true, checked in order.
- && is and, || is or, ! is not.
- Falsy values are false, 0, '', null, undefined and NaN; everything else is truthy.
- ?? gives a default only for null or undefined; use Number.isNaN to check conversions.

#### Words to know
- **Condition:** an expression that is true or false.
- **Boolean:** the type with only true and false.
- **Truthy / falsy:** values treated as true or false in a condition.
- **Ternary operator:** condition ? a : b, a one-line if/else for values.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_02_02',
          section_id: 'sec_jsf_02',
          title: '2.2 Loops: repeating work',
          type: 'article',
          summary: 'for, for...of and while loops, running totals, break and continue, and nested loops.',
          implementation_tip: 'Make sure something inside every while loop changes its condition.',
          content: `### Loops: repeating work

A menu has many dishes, an order has many items, and a day has many orders. **Loops** repeat code so you don't have to write it again and again. In this lesson you'll use the three loops you'll need most.

#### 1. The for loop

A \`for\` loop repeats a set number of times:

\`\`\`js
for (let i = 1; i <= 3; i++) {
  console.log(\`Order number \${i}\`);
}
// Output:
// Order number 1
// Order number 2
// Order number 3
\`\`\`

The three parts in the brackets, separated by semicolons:

1. **Start:** \`let i = 1\` creates a counter.
2. **Condition:** \`i <= 3\`: keep going while this is true.
3. **Step:** \`i++\` adds 1 to \`i\` after each round.

![A for loop counting from 1 to 3: the editor shows the loop and the console prints Order number 1, 2 and 3 one after another.](/lesson-images/javascript-fundamentals/for-loop.svg)

**Counting from 0.** Programmers often start at 0, because positions in lists start at 0 (Module 3). A loop that runs 5 times is usually written \`for (let i = 0; i < 5; i++)\`.

#### 2. Adding up in a loop

A very common pattern: start a total at 0 and add to it each round.

\`\`\`js
let total = 0;
for (let plates = 1; plates <= 4; plates++) {
  total += 1500;
}
console.log(total); // → 6000
\`\`\`

#### 3. The for...of loop: one item at a time

When you have a list, \`for...of\` gives you each item in turn. You'll learn about arrays properly in Module 3, but here's a taste:

\`\`\`js
const dishes = ['Jollof rice', 'Fried rice', 'Dodo'];
for (const dish of dishes) {
  console.log(\`- \${dish}\`);
}
// Output:
// - Jollof rice
// - Fried rice
// - Dodo
\`\`\`

No counter to manage, no off-by-one mistakes. When you just need each item, \`for...of\` is the clearest choice.

It also works on text, one character at a time:

\`\`\`js
let count = 0;
for (const letter of 'jollof') {
  if (letter === 'o') count++;
}
console.log(count); // → 2
\`\`\`

#### 4. The while loop

A \`while\` loop repeats **as long as** a condition is true, when you don't know in advance how many rounds you need:

\`\`\`js
let budget = 5000;
let plates = 0;
while (budget >= 1500) {
  budget -= 1500;
  plates++;
}
console.log(\`\${plates} plates, ₦\${budget} left\`); // → 3 plates, ₦500 left
\`\`\`

**Beware the infinite loop.** If the condition never becomes false (say you forget \`budget -= 1500\`), the loop runs forever and the page freezes. If that happens, close the tab or reload, then check that something inside the loop changes the condition.

#### 5. break and continue

- \`break\` stops the loop completely.
- \`continue\` skips the rest of this round and moves to the next.

\`\`\`js
const prices = [1500, 0, 2000, 500];
for (const price of prices) {
  if (price === 0) continue; // skip free items
  if (price > 1800) break; // stop at the first expensive item
  console.log(price);
}
// Output:
// 1500
\`\`\`

The \`0\` is skipped, then \`2000\` stops the loop, so only \`1500\` is printed.

![Choosing a loop: for when you know how many times, for...of for each item in a list, and while when you repeat until something changes.](/lesson-images/javascript-fundamentals/which-loop.svg)

#### 6. Loops inside loops

You can put a loop inside another. For a little times-table of plates and prices:

\`\`\`js
for (let plates = 1; plates <= 2; plates++) {
  for (const price of [500, 1500]) {
    console.log(\`\${plates} x ₦\${price} = ₦\${plates * price}\`);
  }
}
// Output:
// 1 x ₦500 = ₦500
// 1 x ₦1500 = ₦1500
// 2 x ₦500 = ₦1000
// 2 x ₦1500 = ₦3000
\`\`\`

The inner loop runs completely for each round of the outer loop.

#### A real example

The owner wants a quick price list for 1 to 5 plates of jollof rice, to print and stick on the counter. Tolu writes a five-line \`for\` loop that prints each line with a template literal, instead of working out five prices by hand, and changing the price later means changing one number.

#### Your turn

1. Print the numbers 1 to 10 with a \`for\` loop, then only the even ones (hint: \`i % 2 === 0\`).
2. Print a price list for 1 to 5 plates of fried rice at ₦1,600 each.
3. Use \`for...of\` to print each dish in \`['Chicken', 'Zobo', 'Dodo']\` in capitals.
4. With a \`while\` loop, work out how many ₦400 drinks fit in a ₦3,000 budget.

#### Official pages

- [MDN: looping code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops)
- [The Modern JavaScript Tutorial](https://javascript.info/): see the chapter on loops`,
          lecture_notes: `#### Key points
- for loops repeat a set number of times using a start, a condition and a step.
- for...of gives each item of a list (or character of text) in turn.
- while repeats as long as a condition is true; make sure something changes it.
- break stops a loop; continue skips to the next round.
- The pattern “start at 0 and add each round” builds totals.

#### Words to know
- **Loop:** code that repeats.
- **Iteration:** one round of a loop.
- **Counter:** a variable that tracks how many rounds have run.
- **Infinite loop:** a loop whose condition never becomes false.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_02_03',
          section_id: 'sec_jsf_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of decisions and loops.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_06',
              lesson_id: 'les_jsf_02_03',
              question: 'What does 5 === "5" give?',
              options: [
                'true',
                '"5"',
                'An error',
                'false',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_07',
              lesson_id: 'les_jsf_02_03',
              question: 'const total = 9000; Which message does this print? if (total >= 10000) { "Free" } else { "₦800" }',
              options: [
                'Free',
                '₦800',
                'Both messages',
                'Nothing',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_08',
              lesson_id: 'les_jsf_02_03',
              question: 'Which value is falsy?',
              options: [
                '0',
                '"0"',
                '[] (an empty list)',
                '"false"',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_09',
              lesson_id: 'les_jsf_02_03',
              question: 'How many times does this print? for (let i = 0; i < 4; i++) { console.log(i); }',
              options: [
                '3',
                'Forever',
                '5',
                '4',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_10',
              lesson_id: 'les_jsf_02_03',
              question: 'Why might a while loop never stop?',
              options: [
                'It was written inside a function body',
                'Its counter was created with let instead of const',
                'Nothing inside it ever makes the condition false',
                'It prints a message with console.log each round',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_03',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 3: Functions and arrays',
      position: 4,
      lessons: [
        {
          id: 'les_jsf_03_01',
          section_id: 'sec_jsf_03',
          title: '3.1 Functions: reusable blocks of code',
          type: 'article',
          summary: 'Declaring and calling functions, parameters and return values, defaults, arrow functions and scope.',
          implementation_tip: 'Give each function one job and a name that says what it returns.',
          content: `### Functions: reusable blocks of code

Tolu has written the code to work out an order's total three times already: for the basket, the receipt and the email. When the delivery rule changed, they had to fix it in three places and missed one. **Functions** solve this: write the code once, give it a name, and run it whenever you need it.

#### 1. Declaring and calling a function

\`\`\`js
function greet() {
  console.log('Welcome to Chop Corner!');
}

greet(); // → Welcome to Chop Corner!
greet(); // → Welcome to Chop Corner!
\`\`\`

Declaring the function doesn't run it; **calling** it with \`greet()\` does. The brackets matter: \`greet\` on its own is the function itself, not a call.

#### 2. Parameters and return values

Functions become useful when you give them information (**parameters**) and they give you an answer back (**return**):

\`\`\`js
function lineTotal(price, quantity) {
  return price * quantity;
}

const jollof = lineTotal(1500, 2);
console.log(jollof); // → 3000
console.log(lineTotal(400, 3)); // → 1200
\`\`\`

- \`price\` and \`quantity\` are **parameters**: names for the values passed in.
- \`1500\` and \`2\` are **arguments**: the actual values in this call.
- \`return\` sends a value back to wherever the function was called, and **stops** the function.

![A function as a machine: the arguments 1500 and 2 go in, the function multiplies price by quantity, and 3000 comes out as the return value.](/lesson-images/javascript-fundamentals/function-machine.svg)

**return versus console.log.** \`console.log\` only *shows* a value; \`return\` *hands it back* so other code can use it. A function without \`return\` gives back \`undefined\`:

\`\`\`js
function showTotal(a, b) {
  console.log(a + b); // → 5
}
const result = showTotal(2, 3);
console.log(result); // → undefined
\`\`\`

#### 3. Default parameters

Give a parameter a default value for when the caller leaves it out:

\`\`\`js
function deliveryFee(total, fee = 800) {
  return total >= 10000 ? 0 : fee;
}
console.log(deliveryFee(5000)); // → 800
console.log(deliveryFee(5000, 1200)); // → 1200
console.log(deliveryFee(15000)); // → 0
\`\`\`

#### 4. Arrow functions

**Arrow functions** are a shorter way to write functions, and you'll see them everywhere in modern JavaScript:

\`\`\`js
const lineTotal = (price, quantity) => price * quantity;
console.log(lineTotal(2000, 2)); // → 4000

const shout = (text) => text.toUpperCase() + '!';
console.log(shout('order ready')); // → ORDER READY!
\`\`\`

When the body is a single expression, the arrow function **returns it automatically**: no braces, no \`return\`. With braces, you need \`return\` again:

\`\`\`js
const withVat = (amount) => {
  const vat = amount * 0.075;
  return amount + vat;
};
console.log(withVat(2000)); // → 2150
\`\`\`

Both kinds of function do the same job. This course uses \`function\` for named, standalone functions and arrows for short functions passed to other functions (next lesson).

#### 5. Scope: where variables live

A variable created inside a function (or inside any \`{ }\` block) only exists there. That's called **scope**:

\`\`\`js
const shopName = 'Chop Corner'; // outside: usable everywhere below

function receiptHeader() {
  const line = '----------'; // inside: only usable in here
  return \`\${shopName}
\${line}\`;
}

console.log(receiptHeader());
// Output:
// Chop Corner
// ----------
\`\`\`

Outside the function, \`line\` doesn't exist; using it gives a \`ReferenceError\`. Scope is a good thing: each function keeps its own working variables without clashing with others.

#### 6. Small functions, good names

- **One job per function.** \`lineTotal\`, \`deliveryFee\` and \`formatNaira\` are easier to test and reuse than one giant \`doEverything\`.
- **Name them with a verb** for actions (\`calculateTotal\`, \`showMenu\`) and make the name say what comes back.
- **Test them on their own** with values you can check in your head.

\`\`\`js
function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}
console.log(formatNaira(12500)); // → ₦12,500
\`\`\`

\`toLocaleString('en-NG')\` adds thousands separators in the Nigerian English style.

#### A real example

Tolu replaces the three copies of the total code with two small functions, \`lineTotal(price, quantity)\` and \`deliveryFee(total)\`. When the owner raises the delivery fee to ₦1,000, Tolu changes one default value, and the basket, receipt and email all update.

#### Your turn

1. Write \`lineTotal(price, quantity)\` and test it with three calls you can check in your head.
2. Write \`deliveryFee(total)\` that returns 0 for totals of ₦10,000 or more, otherwise 800.
3. Rewrite \`lineTotal\` as an arrow function.
4. Write \`formatNaira(amount)\` and use it to print \`₦3,000\`.

#### Official pages

- [MDN: functions, reusable blocks of code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions)
- [MDN: arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [The Modern JavaScript Tutorial](https://javascript.info/): see the chapters on functions`,
          lecture_notes: `#### Key points
- Declare a function once and call it with name() whenever you need it.
- Parameters name the inputs; arguments are the values passed in; return hands a value back.
- A function without return gives back undefined; console.log only displays.
- Arrow functions (x) => x * 2 return a single expression automatically.
- Variables declared inside a function or block exist only there (scope).

#### Words to know
- **Function:** a named, reusable block of code.
- **Parameter / argument:** the input’s name / the actual value passed in.
- **Return value:** what a function hands back.
- **Arrow function:** a short function syntax using =>.
- **Scope:** where in the code a variable can be used.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_03_02',
          section_id: 'sec_jsf_03',
          title: '3.2 Arrays: lists and the methods that transform them',
          type: 'article',
          summary: 'Indexes, push and pop, includes, map, filter, reduce, find, some, every and sorting safely.',
          implementation_tip: 'Copy an array before sorting it, and give numbers a compare function.',
          content: `### Arrays: lists and the methods that transform them

A menu is a list. An order is a list. Every set of search results is a list. In JavaScript, lists are **arrays**, and their built-in methods, especially \`map\`, \`filter\` and \`reduce\`, are some of the most useful tools in the language.

#### 1. Creating and reading arrays

\`\`\`js
const dishes = ['Jollof rice', 'Fried rice', 'Dodo', 'Chicken'];
console.log(dishes.length); // → 4
console.log(dishes[0]); // → Jollof rice
console.log(dishes[3]); // → Chicken
console.log(dishes[dishes.length - 1]); // → Chicken
console.log(dishes[10]); // → undefined
\`\`\`

**Positions start at 0.** The first item is \`dishes[0]\`, and the last is \`dishes[dishes.length - 1]\`. Asking for a position that doesn't exist gives \`undefined\`, not an error.

![An array of four dishes with their positions: Jollof rice at 0, Fried rice at 1, Dodo at 2 and Chicken at 3; the length is 4.](/lesson-images/javascript-fundamentals/array-index.svg)

#### 2. Adding, removing and finding

\`\`\`js
const order = ['Jollof rice'];
order.push('Zobo'); // add to the end
order.push('Dodo');
console.log(order); // → ['Jollof rice', 'Zobo', 'Dodo']
order.pop(); // remove the last item
console.log(order); // → ['Jollof rice', 'Zobo']
console.log(order.includes('Zobo')); // → true
console.log(order.indexOf('Zobo')); // → 1
console.log(order.indexOf('Tea')); // → -1
console.log(order.join(', ')); // → Jollof rice, Zobo
\`\`\`

\`indexOf\` gives \`-1\` when the item isn't found. \`join\` turns an array into one piece of text.

**const arrays can still change.** \`const order = [...]\` means \`order\` always points to the same array, but you can still add and remove items with \`push\` and \`pop\`. What you can't do is \`order = somethingElse\`.

#### 3. map: transform every item

\`map\` runs a function on every item and gives you a **new array** of the results:

\`\`\`js
const prices = [1500, 1600, 500];
const doubled = prices.map((price) => price * 2);
console.log(doubled); // → [3000, 3200, 1000]
console.log(prices); // → [1500, 1600, 500]
\`\`\`

The original array is unchanged. The arrow function is called once per item, with the item as its argument.

#### 4. filter: keep only some items

\`filter\` keeps the items for which your function returns \`true\`:

\`\`\`js
const prices = [1500, 1600, 500, 2000, 400];
const cheap = prices.filter((price) => price < 1000);
console.log(cheap); // → [500, 400]
\`\`\`

#### 5. reduce: combine everything into one value

\`reduce\` walks through the array, carrying a running result:

\`\`\`js
const prices = [1500, 1600, 500];
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(total); // → 3600
\`\`\`

\`0\` is the starting value. On each item, the function gets the running \`sum\` and the current \`price\`, and returns the new sum: 0 + 1500, then 1500 + 1600, then 3100 + 500.

![The three array methods on the prices 1500, 1600 and 500: map doubles each one, filter keeps those under 1000, and reduce adds them all to 3600.](/lesson-images/javascript-fundamentals/map-filter-reduce.svg)

**Chaining.** Because \`map\` and \`filter\` return arrays, you can chain them. The total of items over ₦1,000, each with 7.5% VAT added:

\`\`\`js
const prices = [1500, 1600, 500, 2000];
const total = prices
  .filter((p) => p > 1000)
  .map((p) => p * 1.075)
  .reduce((sum, p) => sum + p, 0);
console.log(total); // → 5482.5
\`\`\`

#### 6. find, some, every and sort

\`\`\`js
const prices = [1500, 1600, 500, 2000];
console.log(prices.find((p) => p > 1550)); // → 1600
console.log(prices.some((p) => p > 1800)); // → true
console.log(prices.every((p) => p > 1000)); // → false

const sorted = [...prices].sort((a, b) => a - b);
console.log(sorted); // → [500, 1500, 1600, 2000]
\`\`\`

- \`find\` returns the **first** matching item (or \`undefined\`).
- \`some\` asks "does any item pass?"; \`every\` asks "do all items pass?".
- \`sort\` **changes the original array**, so copy it first with \`[...prices]\` (Module 4 explains the \`...\`). And always give numbers a compare function, \`(a, b) => a - b\`: without it, \`sort\` compares them as text and puts \`1000\` before \`500\`.

#### A real example

Tolu stores the basket as an array of prices. \`reduce\` gives the subtotal, \`filter\` finds items over a price for a promotion, and \`map\` builds the list of receipt lines. Each is one line of code, and none of them changes the original basket by accident.

#### Your turn

1. Create an array of five dish names. Print the first, the last and the length.
2. Use \`map\` to make an array of the names in capitals.
3. Given \`[1500, 1600, 500, 2000, 400]\`, use \`filter\` to keep prices of ₦1,500 or more, and \`reduce\` to add up all five.
4. Sort the prices from highest to lowest without changing the original array.

#### Official pages

- [MDN: arrays](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays)
- [MDN: Array reference (every method)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [The Modern JavaScript Tutorial](https://javascript.info/): see the chapters on arrays and array methods`,
          lecture_notes: `#### Key points
- Arrays hold ordered lists; positions start at 0 and length counts the items.
- push and pop add and remove at the end; includes and indexOf search; join makes text.
- map transforms every item, filter keeps some, reduce combines all into one value; they return new values.
- find returns the first match; some and every test the items.
- sort changes the original array: copy first, and use (a, b) => a - b for numbers.

#### Words to know
- **Array:** an ordered list of values in square brackets.
- **Index:** an item’s position, starting at 0.
- **Callback:** a function passed to another function, such as the arrow function given to map.
- **Chaining:** calling one method on the result of another.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_03_03',
          section_id: 'sec_jsf_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of functions and arrays.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_11',
              lesson_id: 'les_jsf_03_03',
              question: 'What does this print? function add(a, b) { return a + b; } console.log(add(2, 3));',
              options: [
                '23',
                'undefined',
                'a + b',
                '5',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_12',
              lesson_id: 'les_jsf_03_03',
              question: 'A function uses console.log but has no return. What does calling it give back?',
              options: [
                'An error',
                'null',
                'undefined',
                'The value it printed',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_13',
              lesson_id: 'les_jsf_03_03',
              question: 'Which arrow function returns its input doubled?',
              options: [
                'function double = n * 2;',
                'const double = (n) => n * 2;',
                'const double => (n) n * 2;',
                'const double = (n) => { n * 2 };',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_14',
              lesson_id: 'les_jsf_03_03',
              question: 'const dishes = ["Rice", "Dodo", "Zobo"]; What is dishes[1]?',
              options: [
                '"Dodo"',
                'undefined',
                '"Rice"',
                '"Zobo"',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_15',
              lesson_id: 'les_jsf_03_03',
              question: 'What does [1500, 500, 2000].filter((p) => p > 1000) return?',
              options: [
                '[500]',
                '[1500, 2000]',
                '3500',
                'true',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_04',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 4: Objects and data',
      position: 5,
      lessons: [
        {
          id: 'les_jsf_04_01',
          section_id: 'sec_jsf_04',
          title: '4.1 Objects: grouping related information',
          type: 'article',
          summary: 'Properties, arrays of objects, methods, destructuring, spread and optional chaining.',
          implementation_tip: 'Treat an array of objects like a table: each object is a row.',
          content: `### Objects: grouping related information

A dish isn't just a name. It has a name, a price, a category and whether it's available today. Keeping those in four separate variables gets messy fast. An **object** groups related values under one name, each with its own label.

#### 1. Creating an object

\`\`\`js
const dish = {
  name: 'Jollof rice',
  price: 1500,
  category: 'Mains',
  available: true,
};

console.log(dish.name); // → Jollof rice
console.log(dish.price); // → 1500
console.log(dish['category']); // → Mains
console.log(dish.spicy); // → undefined
\`\`\`

Each entry is a **property**: a **key** (the label, like \`name\`) and a **value** (like \`'Jollof rice'\`). Read a property with a dot, \`dish.name\`, or with square brackets and the key as text, \`dish['name']\`. A property that doesn't exist gives \`undefined\`.

![An object for a dish with four properties, each a key and a value: name is Jollof rice, price is 1500, category is Mains and available is true.](/lesson-images/javascript-fundamentals/object-anatomy.svg)

**Square brackets are for keys held in a variable:**

\`\`\`js
const dish = { name: 'Dodo', price: 500 };
const field = 'price';
console.log(dish[field]); // → 500
\`\`\`

#### 2. Changing, adding and removing properties

\`\`\`js
const dish = { name: 'Chicken', price: 2000 };
dish.price = 2200; // change
dish.spicy = true; // add
delete dish.spicy; // remove
console.log(dish); // → { name: 'Chicken', price: 2200 }
\`\`\`

As with arrays, \`const\` stops you replacing the whole object, not changing what's inside it.

#### 3. Arrays of objects: real data

Most real data is an **array of objects**: a list of dishes, orders or customers. Everything from Module 3 works on it:

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
];

const mains = menu.filter((d) => d.category === 'Mains');
console.log(mains.length); // → 3

const names = menu.map((d) => d.name);
console.log(names.join(', ')); // → Jollof rice, Fried rice, Dodo, Chicken, Zobo

const zobo = menu.find((d) => d.name === 'Zobo');
console.log(zobo.price); // → 400

const priciest = [...menu].sort((a, b) => b.price - a.price)[0];
console.log(priciest.name); // → Chicken
\`\`\`

![The Chop Corner menu as an array of objects shown as a table: five dishes with name, price and category. The three mains light up, as filter keeps them.](/lesson-images/javascript-fundamentals/menu-table.svg)

Each object is like a row in a table, and each key is like a column. That's why JavaScript data and spreadsheets feel so similar.

#### 4. Functions inside objects: methods

A property can hold a function. It's then called a **method**, and \`this\` inside it means "the object the method belongs to":

\`\`\`js
const basket = {
  items: [1500, 400],
  total() {
    return this.items.reduce((sum, p) => sum + p, 0);
  },
};
console.log(basket.total()); // → 1900
\`\`\`

You've been using methods all along: \`console.log\`, \`'text'.toUpperCase()\` and \`prices.map(...)\` are all methods.

#### 5. Destructuring: unpacking values

**Destructuring** pulls properties out into variables in one line:

\`\`\`js
const dish = { name: 'Fried rice', price: 1600, category: 'Mains' };
const { name, price } = dish;
console.log(\`\${name}: ₦\${price}\`); // → Fried rice: ₦1600

const [first, second] = ['Jollof rice', 'Dodo', 'Zobo'];
console.log(second); // → Dodo
\`\`\`

It's especially neat in function parameters:

\`\`\`js
function receiptLine({ name, price }, quantity) {
  return \`\${quantity} x \${name} = ₦\${price * quantity}\`;
}
console.log(receiptLine({ name: 'Zobo', price: 400 }, 3)); // → 3 x Zobo = ₦1200
\`\`\`

#### 6. Spread: copying and combining

The **spread** operator \`...\` copies the contents of an object or array into a new one:

\`\`\`js
const dish = { name: 'Dodo', price: 500 };
const updated = { ...dish, price: 600 };
console.log(updated); // → { name: 'Dodo', price: 600 }
console.log(dish.price); // → 500

const mains = ['Jollof rice', 'Fried rice'];
const all = [...mains, 'Dodo'];
console.log(all); // → ['Jollof rice', 'Fried rice', 'Dodo']
\`\`\`

Later properties win, so \`{ ...dish, price: 600 }\` keeps everything but replaces the price. The original is untouched, which avoids bugs where one part of a program changes data another part is still using.

**Copies are shallow.** Spread copies the top level only. If an object contains another object or array, the copy shares that inner part. For simple data like the menu, that doesn't matter.

#### 7. Optional chaining: ?.

When something might be missing, \`?.\` stops with \`undefined\` instead of crashing:

\`\`\`js
const order = { customer: { name: 'Ada' } };
console.log(order.customer?.name); // → Ada
console.log(order.delivery?.address); // → undefined
\`\`\`

Without \`?.\`, \`order.delivery.address\` would throw a \`TypeError\`, because \`order.delivery\` is \`undefined\`. Combine it with \`??\` for a default: \`order.delivery?.address ?? 'Pick-up'\`.

#### A real example

Tolu turns the menu into an array of objects. Now the page can list every dish, show only drinks, find a dish by name and sort by price, each in one line, and adding a new dish means adding one object to the array, not changing code in five places.

#### Your turn

1. Create an object for your favourite dish with a name, price and category. Print each property.
2. Build the five-dish menu above. Print the names of all dishes under ₦1,000.
3. Use destructuring to get \`name\` and \`price\` from the first dish.
4. Make a copy of a dish with spread and a new price, and check the original hasn't changed.

#### Official pages

- [MDN: JavaScript object basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics)
- [MDN: destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [MDN: spread syntax (...)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [MDN: optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)`,
          lecture_notes: `#### Key points
- Objects group related values as key–value pairs; read them with obj.key or obj["key"].
- Properties can be changed, added and removed; a missing property is undefined.
- Arrays of objects are how most real data looks, and map, filter, find and sort work on them.
- Destructuring unpacks properties or items into variables.
- Spread (...) copies and combines objects and arrays; ?. avoids crashes on missing parts.

#### Words to know
- **Object:** a collection of named values.
- **Property:** one key and its value.
- **Method:** a function stored in an object.
- **Destructuring:** unpacking values into variables.
- **Spread:** ... to copy the contents of an array or object.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_04_02',
          section_id: 'sec_jsf_04',
          title: '4.2 JSON and working with data',
          type: 'article',
          summary: 'JSON.stringify and JSON.parse, try...catch, looping through objects, grouping with reduce, and money in kobo.',
          implementation_tip: 'Store money in whole kobo and format it only for display.',
          content: `### JSON and working with data

Apps constantly send data to each other: a menu from a server, an order to a payment service, settings saved in the browser. Almost all of it travels as **JSON**. In this lesson you'll convert to and from JSON, loop through objects, and handle money safely.

#### 1. What JSON is

**JSON** (JavaScript Object Notation) is a text format that looks almost exactly like JavaScript objects and arrays:

\`\`\`json
{
  "name": "Jollof rice",
  "price": 1500,
  "available": true,
  "tags": ["rice", "spicy"]
}
\`\`\`

The rules are stricter than JavaScript:

- Keys **must** be in double quotes.
- Text uses **double quotes** only.
- No functions, no \`undefined\`, no comments and no trailing comma after the last item.

Because it's just text, any language, Python, PHP, Java or anything else, can read and write it.

#### 2. JSON.stringify and JSON.parse

\`\`\`js
const dish = { name: 'Dodo', price: 500, available: true };

const text = JSON.stringify(dish);
console.log(text); // → {"name":"Dodo","price":500,"available":true}
console.log(typeof text); // → string

const back = JSON.parse(text);
console.log(back.price); // → 500
\`\`\`

- \`JSON.stringify(value)\` turns a value into JSON **text**.
- \`JSON.parse(text)\` turns JSON text back into a **value**.

![JSON round trip: a JavaScript object becomes text with JSON.stringify, travels or is saved, and becomes an object again with JSON.parse.](/lesson-images/javascript-fundamentals/json-roundtrip.svg)

For readable output, add spacing: \`JSON.stringify(dish, null, 2)\` indents by two spaces.

**Bad JSON throws an error**, so wrap \`JSON.parse\` in \`try...catch\` when the text comes from outside your program:

\`\`\`js
const broken = "{name: 'Dodo'}"; // keys and text not in double quotes
try {
  JSON.parse(broken);
} catch (error) {
  console.log('Could not read the data'); // → Could not read the data
}
\`\`\`

\`try\` runs the code; if anything inside throws an error, the \`catch\` block runs instead of the program crashing. You'll use this again for loading data in Module 6.

#### 3. Looping through an object

\`Object.keys\`, \`Object.values\` and \`Object.entries\` turn an object into arrays you can loop through:

\`\`\`js
const stock = { 'Jollof rice': 20, Dodo: 35, Zobo: 12 };

console.log(Object.keys(stock)); // → ['Jollof rice', 'Dodo', 'Zobo']
console.log(Object.values(stock)); // → [20, 35, 12]

for (const [dish, count] of Object.entries(stock)) {
  console.log(\`\${dish}: \${count} left\`);
}
// Output:
// ['Jollof rice', 'Dodo', 'Zobo']
// [20, 35, 12]
// Jollof rice: 20 left
// Dodo: 35 left
// Zobo: 12 left
\`\`\`

\`Object.entries\` gives \`[key, value]\` pairs, and destructuring unpacks each pair.

#### 4. Counting and grouping with reduce

A common job: count or total things by group. \`reduce\` can build an object:

\`\`\`js
const orders = [
  { dish: 'Jollof rice', qty: 2 },
  { dish: 'Zobo', qty: 3 },
  { dish: 'Jollof rice', qty: 1 },
  { dish: 'Dodo', qty: 2 },
];

const plates = orders.reduce((totals, o) => {
  totals[o.dish] = (totals[o.dish] ?? 0) + o.qty;
  return totals;
}, {});
console.log(plates); // → { 'Jollof rice': 3, Zobo: 3, Dodo: 2 }
\`\`\`

The starting value is an empty object \`{}\`. For each order, it adds the quantity to that dish's running total, starting from \`0\` the first time with \`??\`. (Node prints \`'Jollof rice'\` in quotes because the key has a space; browsers may show it differently.)

#### 5. Money: work in whole numbers

Remember \`0.1 + 0.2\`? Decimal money in JavaScript can be slightly off:

\`\`\`js
console.log(0.1 + 0.2); // → 0.30000000000000004
console.log(19.99 * 3); // → 59.97
console.log(1.1 * 3); // → 3.3000000000000003
\`\`\`

The fix that payment companies use: store money as **whole numbers of the smallest unit**: kobo for naira, cents for dollars. ₦1,500.50 becomes \`150050\` kobo. Add and multiply in whole numbers, and divide by 100 only when you **display** it:

\`\`\`js
const pricesKobo = [150050, 40000];
const totalKobo = pricesKobo.reduce((s, p) => s + p, 0);
console.log(totalKobo); // → 190050
console.log((totalKobo / 100).toFixed(2)); // → 1900.50
\`\`\`

\`toFixed(2)\` shows exactly two decimal places (it returns text). For whole-naira prices like Chop Corner's, plain whole numbers already work.

![Why to store money in kobo: decimals can drift, for example 1.1 times 3 gives 3.3000000000000003, while whole kobo values add exactly and are divided by 100 only for display.](/lesson-images/javascript-fundamentals/money-kobo.svg)

#### 6. Formatting numbers for people

\`Intl.NumberFormat\` formats numbers the way people expect in a given country:

\`\`\`js
const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });
console.log(naira.format(12500)); // → ₦12,500.00
\`\`\`

Use the format only for display, never for calculations: \`'₦12,500.00'\` is text, not a number.

#### A real example

The owner keeps the menu in a JSON file so a staff member can edit prices without touching the code. Tolu's page reads that JSON, turns it into an array of objects, and uses \`reduce\` to count how many plates of each dish were ordered today, all formatted in naira for the owner's daily summary.

#### Your turn

1. Turn a dish object into JSON with \`JSON.stringify\`, then back with \`JSON.parse\`.
2. Try to parse \`"{name: 'Dodo'}"\` inside \`try...catch\` and print a friendly message.
3. Loop through a stock object with \`Object.entries\` and print each line.
4. Given the orders array above, use \`reduce\` to count orders per dish, then format a total of \`12500\` in naira with \`Intl.NumberFormat\`.

#### Official pages

- [MDN: working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)
- [MDN: Object.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
- [MDN: Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [The Modern JavaScript Tutorial](https://javascript.info/): see the chapter on JSON methods`,
          lecture_notes: `#### Key points
- JSON is text that looks like JavaScript data, with double quotes and no functions or comments.
- JSON.stringify turns a value into text; JSON.parse turns text back into a value.
- Wrap JSON.parse in try...catch when the text comes from outside your program.
- Object.keys, Object.values and Object.entries let you loop through objects; reduce can group and count.
- Store money in whole kobo or cents; format only for display with toFixed or Intl.NumberFormat.

#### Words to know
- **JSON:** a text format for sending and saving data.
- **Parse:** read text and turn it into data.
- **try...catch:** run code and handle any error it throws.
- **Kobo / cents:** the smallest unit of a currency; storing money in it avoids decimal errors.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_04_03',
          section_id: 'sec_jsf_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of objects and JSON.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_16',
              lesson_id: 'les_jsf_04_03',
              question: 'const dish = { name: "Dodo", price: 500 }; What is dish.price?',
              options: [
                '{ price: 500 }',
                '"price"',
                'undefined',
                '500',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_17',
              lesson_id: 'les_jsf_04_03',
              question: 'What does const { name } = { name: "Zobo", price: 400 }; do?',
              options: [
                'Creates a variable name holding "Zobo"',
                'Creates a new object called name',
                'Deletes the price property from it',
                'Throws an error because of the braces',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_18',
              lesson_id: 'les_jsf_04_03',
              question: 'What does JSON.stringify({ a: 1 }) give?',
              options: [
                'The number 1',
                'The text {"a":1}',
                'An array ["a", 1]',
                'The object { a: 1 }',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_19',
              lesson_id: 'les_jsf_04_03',
              question: 'Why do payment systems store ₦1,500.50 as 150050?',
              options: [
                'It takes up less storage space in the browser',
                'Naira amounts cannot include a decimal point',
                'Whole numbers avoid tiny decimal errors in sums',
                'JSON does not allow numbers with decimals',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_20',
              lesson_id: 'les_jsf_04_03',
              question: 'const order = {}; What does order.delivery?.address give?',
              options: [
                '""',
                'undefined',
                'A TypeError',
                'null',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_05',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 5: JavaScript in the browser',
      position: 6,
      lessons: [
        {
          id: 'les_jsf_05_01',
          section_id: 'sec_jsf_05',
          title: '5.1 The DOM: changing the web page',
          type: 'article',
          summary: 'Finding elements, changing text, styles and classes, building the page from data, and textContent versus innerHTML.',
          implementation_tip: 'Use textContent for anything a user typed.',
          content: `### The DOM: changing the web page

So far your code has printed to the console. Now it's time to change what customers actually see. When a browser loads a web page, it builds a model of every element on it: the **DOM** (Document Object Model). JavaScript can read and change the DOM, and the page updates instantly.

#### 1. Practise in the Web App sandbox

In the IDE Sandbox, choose **Web App (HTML/CSS)**. You can write HTML with a \`<script>\` at the end, and the preview shows the page. Or save a file called \`index.html\` on your computer and open it in your browser, with the console open to see errors.

#### 2. A page and its DOM

\`\`\`html
<h1 id="title">Chop Corner</h1>
<p class="tagline">Fresh food, fast.</p>
<ul id="menu"></ul>
<script>
  // JavaScript goes here, after the HTML it uses
</script>
\`\`\`

The browser turns this into a **tree** of objects: the document contains the body, which contains the heading, the paragraph and the list. Each element is a **node** that JavaScript can find and change.

![The DOM tree of a small page: the document contains the body, which contains a heading, a paragraph and an empty list that JavaScript fills.](/lesson-images/javascript-fundamentals/dom-tree.svg)

**Put your script at the end of the body** (or add \`defer\` to a script in the head), so the HTML elements exist before your code looks for them. A script that runs too early finds nothing, a very common beginner bug.

#### 3. Finding elements

\`\`\`js
const title = document.querySelector('#title'); // by id: #
const tagline = document.querySelector('.tagline'); // by class: .
const items = document.querySelectorAll('li'); // all matches
\`\`\`

\`querySelector\` uses the same selectors as CSS and returns the **first** match, or \`null\` if nothing matches. \`querySelectorAll\` returns all matches as a list you can loop through with \`for...of\`.

#### 4. Changing text, styles and classes

\`\`\`js
const title = document.querySelector('#title');
title.textContent = 'Chop Corner, Ibadan';

const tagline = document.querySelector('.tagline');
tagline.style.color = 'darkgreen';
tagline.classList.add('highlight');
tagline.classList.remove('highlight');
tagline.classList.toggle('hidden');
\`\`\`

- \`textContent\` sets the text inside an element.
- \`style\` changes one CSS property; property names are camelCase (\`backgroundColor\`).
- \`classList\` adds, removes and toggles CSS classes. It's usually better than \`style\`, because the look stays in your CSS.

#### 5. Creating elements: building the menu from data

Here's the real power: generate the page from your data. This loops through the menu array and adds a list item for each dish:

\`\`\`html
<ul id="menu"></ul>
<script>
  const menu = [
    { name: 'Jollof rice', price: 1500 },
    { name: 'Fried rice', price: 1600 },
    { name: 'Zobo', price: 400 },
  ];

  const list = document.querySelector('#menu');
  for (const dish of menu) {
    const li = document.createElement('li');
    li.textContent = \`\${dish.name}: ₦\${dish.price}\`;
    list.append(li);
  }
</script>
\`\`\`

\`createElement\` makes a new element, you set its content, and \`append\` puts it on the page. Add a dish to the array, and the page shows it, with no HTML to edit.

![An editor rendering the menu: a loop creates a list item for each dish, and the page shows Jollof rice 1500, Fried rice 1600 and Zobo 400 appearing one by one.](/lesson-images/javascript-fundamentals/render-menu.svg)

#### 6. textContent versus innerHTML: a security rule

\`innerHTML\` sets HTML instead of plain text, so tags inside it become real elements:

\`\`\`js
const box = document.querySelector('#menu');
box.innerHTML = '<li><strong>Special:</strong> Jollof rice</li>';
\`\`\`

That's handy, but **dangerous with anything a user typed**. If a customer types \`<img src=x onerror="stealCookies()">\` as their name and you put it on the page with \`innerHTML\`, the browser runs their code. This attack is called **cross-site scripting (XSS)** and is one of the most common website security holes.

**The rule:** use \`textContent\` for anything that comes from users or other websites. Use \`innerHTML\` only for HTML you wrote yourself.

![textContent versus innerHTML for user input: textContent shows a typed tag as harmless text, while innerHTML turns it into a real element that can run an attacker’s code.](/lesson-images/javascript-fundamentals/textcontent-vs-innerhtml.svg)

#### 7. Reading values from the page

Form inputs have a \`.value\`, which is always **text**:

\`\`\`html
<input id="qty" type="number" value="2">
<script>
  const qty = Number(document.querySelector('#qty').value);
  console.log(qty * 1500);
</script>
\`\`\`

Convert with \`Number(...)\` before doing maths, as you learned in Module 1.

#### A real example

Tolu replaces the hand-written menu HTML with an empty \`<ul id="menu">\` and a loop over the menu array. When the owner adds *Moi moi* to the array, it appears on the page automatically, with the right price, and customer notes are shown with \`textContent\`, so nobody can sneak code onto the page.

#### Your turn

1. In the Web App sandbox, make a page with a heading and change its text with JavaScript.
2. Build the menu list from an array of five dishes with \`createElement\` and \`append\`.
3. Add a CSS class \`.cheap { color: green; }\` and add it to dishes under ₦1,000 with \`classList\`.
4. Put \`<b>hi</b>\` on the page once with \`textContent\` and once with \`innerHTML\`, and compare.

#### Official pages

- [MDN: DOM scripting introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)
- [MDN: querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [OWASP: preventing cross-site scripting](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html): the security community’s guide`,
          lecture_notes: `#### Key points
- The DOM is the browser’s tree of page elements, which JavaScript can read and change.
- Run scripts after the HTML they use: at the end of the body or with defer.
- querySelector finds the first match (or null); querySelectorAll finds all.
- textContent, style and classList change elements; createElement and append add new ones.
- Use textContent for anything users typed; innerHTML with user input allows XSS attacks.

#### Words to know
- **DOM:** Document Object Model, the page as objects JavaScript can change.
- **Element / node:** one part of the page, such as a heading or list item.
- **Selector:** a pattern such as #id or .class that finds elements.
- **XSS:** cross-site scripting, an attack that gets a site to run someone else’s code.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_05_02',
          section_id: 'sec_jsf_05',
          title: '5.2 Events, forms and saving data',
          type: 'article',
          summary: 'addEventListener, the event object, forms and preventDefault, event delegation and localStorage.',
          implementation_tip: 'Listen for submit on the form, not click on the button.',
          content: `### Events, forms and saving data

A page that changes on its own is nice; a page that **responds to the customer** is an app. In this lesson you'll react to clicks and typing, handle forms properly, and save the basket so it's still there when the customer comes back.

#### 1. Listening for events

An **event** is something that happens: a click, a key press, a form being submitted. \`addEventListener\` runs a function every time that event happens on an element:

\`\`\`html
<button id="add">Add Jollof rice</button>
<p id="count">Plates: 0</p>
<script>
  let plates = 0;
  const button = document.querySelector('#add');
  const count = document.querySelector('#count');

  button.addEventListener('click', () => {
    plates++;
    count.textContent = \`Plates: \${plates}\`;
  });
</script>
\`\`\`

The function is **not** run straight away: the browser keeps it and calls it on each click. Pass the function itself, not a call: \`addEventListener('click', addPlate)\`, not \`addPlate()\`.

![How an event works: the customer clicks, the browser creates an event, your listener function runs, it updates the data, and the page changes.](/lesson-images/javascript-fundamentals/event-flow.svg)

Common events:

| Event | When it happens |
|---|---|
| \`click\` | An element is clicked or tapped |
| \`input\` | The value of a text box changes, on every key |
| \`change\` | A select box, checkbox or finished text box changes |
| \`submit\` | A form is submitted |
| \`keydown\` | A key is pressed |

#### 2. The event object

Your function receives an **event object** with details of what happened:

\`\`\`js
const input = document.querySelector('#search');
input.addEventListener('input', (event) => {
  console.log(event.target.value); // what's in the box now
});
\`\`\`

\`event.target\` is the element the event happened on.

#### 3. Forms: preventDefault

By default, submitting a form reloads the page (an old behaviour from before JavaScript apps). To handle the form in JavaScript, stop that with \`event.preventDefault()\`:

\`\`\`html
<form id="order-form">
  <input id="name" placeholder="Your name" required>
  <input id="phone" placeholder="Phone number" required>
  <button>Place order</button>
</form>
<p id="message"></p>
<script>
  const form = document.querySelector('#order-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const phone = document.querySelector('#phone').value.trim();
    const message = document.querySelector('#message');

    if (phone.length < 11) {
      message.textContent = 'Please enter a full phone number.';
      return;
    }
    message.textContent = \`Thanks, \${name}! We'll call \${phone} to confirm.\`;
  });
</script>
\`\`\`

Listen for \`submit\` on the **form**, not \`click\` on the button, so pressing Enter works too. The \`required\` attribute makes the browser check for empty boxes first.

**Checking in the browser isn't security.** Anyone can switch off or change JavaScript in their own browser. Browser checks are for helping honest customers; a real shop must check orders again on its **server** before charging or cooking.

#### 4. One listener for many buttons: data attributes

The menu has a button per dish. Instead of a listener on each, put one on the list and read which button was clicked. Store the dish in a \`data-\` attribute:

\`\`\`html
<ul id="menu">
  <li>Jollof rice <button data-dish="Jollof rice">Add</button></li>
  <li>Zobo <button data-dish="Zobo">Add</button></li>
</ul>
<script>
  const basket = [];
  document.querySelector('#menu').addEventListener('click', (event) => {
    const dish = event.target.dataset.dish;
    if (!dish) return; // clicked the list, not a button
    basket.push(dish);
    console.log(basket);
  });
</script>
\`\`\`

\`data-dish="..."\` in HTML becomes \`element.dataset.dish\` in JavaScript. One listener on the parent catching clicks from its children is called **event delegation**, and it keeps working for buttons you add later.

#### 5. Saving data in the browser: localStorage

Variables disappear when the page reloads. \`localStorage\` keeps small amounts of data in the browser, on that device, until it's cleared. It only stores **text**, so use JSON:

\`\`\`js
const basket = ['Jollof rice', 'Zobo'];
localStorage.setItem('basket', JSON.stringify(basket));

const saved = JSON.parse(localStorage.getItem('basket') ?? '[]');
console.log(saved); // ['Jollof rice', 'Zobo']

localStorage.removeItem('basket');
\`\`\`

\`getItem\` returns \`null\` when nothing is saved, so \`?? '[]'\` gives an empty list the first time.

![Saving the basket with localStorage: save it as JSON text with setItem, reload the page, then read it back with getItem and JSON.parse.](/lesson-images/javascript-fundamentals/localstorage.svg)

**Practising in the IDE Sandbox?** The sandbox shows your page in a protected preview that blocks \`localStorage\`, so code using it throws a *SecurityError* there. Try this part in a file opened in your browser, and wrap storage code in \`try...catch\`, as the capstone does, so a page keeps working wherever storage is blocked.

**Never store secrets in localStorage.** Any script on the page can read it, so passwords, card numbers and private keys don't belong there. A basket, a theme choice or a name are fine.

#### A real example

Tolu adds an *Add* button next to every dish with one listener on the menu list, saves the basket to \`localStorage\` after every change, and loads it when the page opens. A customer who closes the tab by mistake comes back to find their order still waiting, and the order form refuses a phone number that's too short before it's sent.

#### Your turn

1. Make a button that counts clicks and shows the count on the page.
2. Build a form with name and phone fields that shows a thank-you message without reloading.
3. Make an Add button for three dishes with \`data-dish\`, using one listener on the list.
4. Save the basket to \`localStorage\`, reload the page, and load it back.

#### Official pages

- [MDN: introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events)
- [MDN: sending forms through JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_forms_through_JavaScript)
- [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)`,
          lecture_notes: `#### Key points
- addEventListener runs a function each time an event (click, input, submit) happens.
- The event object’s target is the element involved; pass the function, don’t call it.
- On form submit, call event.preventDefault() and check the values; checks must be repeated on a server.
- Event delegation: one listener on a parent, using data- attributes to tell buttons apart.
- localStorage keeps text between visits: save with JSON.stringify, load with JSON.parse; never store secrets.

#### Words to know
- **Event:** something that happens on the page, such as a click.
- **Listener (handler):** the function that runs when an event happens.
- **preventDefault:** stops the browser’s default action, such as reloading on submit.
- **Event delegation:** one listener on a parent handling its children’s events.
- **localStorage:** simple storage in the browser that survives reloads.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_05_03',
          section_id: 'sec_jsf_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of the DOM and events.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_21',
              lesson_id: 'les_jsf_05_03',
              question: 'What does document.querySelector("#total") return?',
              options: [
                'The text of the total element',
                'A new element called total',
                'The first element with the id total, or null',
                'Every element with the class total',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_22',
              lesson_id: 'les_jsf_05_03',
              question: 'A customer types a message that will be shown on the page. Which is safest?',
              options: [
                'element.textContent = message',
                'element.outerHTML = message',
                'document.write(message)',
                'element.innerHTML = message',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_23',
              lesson_id: 'les_jsf_05_03',
              question: 'Why call event.preventDefault() in a form’s submit listener?',
              options: [
                'To send the form to the server faster than normal',
                'To check each answer in the form for spelling mistakes',
                'To stop the page reloading so your code can handle the form',
                'To clear everything the customer typed into the form',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_24',
              lesson_id: 'les_jsf_05_03',
              question: 'What does localStorage store?',
              options: [
                'Any JavaScript value, including functions',
                'Encrypted passwords for the user',
                'Only numbers',
                'Text, so other data is saved with JSON.stringify',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_25',
              lesson_id: 'les_jsf_05_03',
              question: 'Your script can’t find an element that is in the HTML. What is a likely cause?',
              options: [
                'Browsers block scripts until the page is printed',
                'The script runs before the element has been created',
                'querySelector only works on buttons and links',
                'The element contains too much text to be found',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_06',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 6: Async code and good habits',
      position: 7,
      lessons: [
        {
          id: 'les_jsf_06_01',
          section_id: 'sec_jsf_06',
          title: '6.1 Async code: timers, promises, async/await and fetch',
          type: 'article',
          summary: 'setTimeout, promises, async and await, Promise.all, loading data with fetch and handling errors.',
          implementation_tip: 'Always check response.ok after fetch.',
          content: `### Async code: timers, promises, async/await and fetch

Some things take time: waiting for a timer, loading the menu from a server, sending an order. JavaScript doesn't freeze while it waits. It carries on and comes back when the result is ready. That's **asynchronous** (async) code, and in this lesson you'll learn to work with it.

#### 1. Code that finishes later

\`\`\`js
console.log('1. Order received');
setTimeout(() => {
  console.log('3. Order ready!');
}, 1000);
console.log('2. Cooking...');
// Output:
// 1. Order received
// 2. Cooking...
// 3. Order ready!
\`\`\`

\`setTimeout(fn, ms)\` runs a function after a delay in milliseconds (1000 ms is one second). JavaScript doesn't wait for it: it moves on to the next line straight away, which is why *2* prints before *3*.

![Async order of events: line 1 prints straight away, setTimeout is set for later, line 2 prints, and one second later the timer prints line 3.](/lesson-images/javascript-fundamentals/async-order.svg)

#### 2. Promises

A **promise** is an object that stands for a result that isn't ready yet. It will either be **fulfilled** (it worked, with a value) or **rejected** (it failed, with an error). Real-world code mostly *uses* promises that other functions give you, like \`fetch\`. Here's a pretend kitchen that returns one, so you can see how it works:

\`\`\`js
function cook(dish) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (dish === 'Pizza') reject(new Error('Not on the menu'));
      else resolve(\`\${dish} is ready\`);
    }, 500);
  });
}

cook('Jollof rice')
  .then((message) => console.log(message))
  .catch((error) => console.log(\`Problem: \${error.message}\`));

cook('Pizza')
  .then((message) => console.log(message))
  .catch((error) => console.log(\`Problem: \${error.message}\`));
// Output:
// Jollof rice is ready
// Problem: Not on the menu
\`\`\`

\`.then\` runs when the promise is fulfilled; \`.catch\` runs when it's rejected.

#### 3. async and await: promises that read like normal code

\`async\` and \`await\` let you write the same thing top to bottom. Inside an \`async\` function, \`await\` pauses **that function** until the promise settles (the rest of the page keeps working):

\`\`\`js
function cook(dish) {
  return new Promise((resolve) => setTimeout(() => resolve(\`\${dish} is ready\`), 300));
}

async function serveOrder() {
  console.log('Cooking...');
  const first = await cook('Jollof rice');
  console.log(first);
  const second = await cook('Dodo');
  console.log(second);
  return 'All served';
}

serveOrder().then((result) => console.log(result));
// Output:
// Cooking...
// Jollof rice is ready
// Dodo is ready
// All served
\`\`\`

An \`async\` function always returns a promise. Use \`try...catch\` around \`await\` to handle failures, as you did with \`JSON.parse\`.

**Waiting for several things at once.** \`await\` one after the other takes as long as all of them added up. If they don't depend on each other, start them together with \`Promise.all\`:

\`\`\`js
function cook(dish, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(dish), ms));
}
const ready = await Promise.all([cook('Rice', 300), cook('Chicken', 200), cook('Zobo', 100)]);
console.log(ready); // → ['Rice', 'Chicken', 'Zobo']
\`\`\`

The results come back in the order you listed them, and the whole thing takes as long as the slowest one.

#### 4. fetch: loading data from the internet

\`fetch(url)\` asks a server for data and returns a promise. The usual pattern:

\`\`\`js
async function loadMenu() {
  try {
    const response = await fetch('/menu.json');
    if (!response.ok) {
      throw new Error(\`Server said \${response.status}\`);
    }
    const menu = await response.json();
    console.log(\`Loaded \${menu.length} dishes\`);
    return menu;
  } catch (error) {
    console.log(\`Could not load the menu: \${error.message}\`);
    return [];
  }
}
\`\`\`

Step by step:

1. \`await fetch(url)\` waits for the server's **response**.
2. \`response.ok\` is \`true\` for success codes (200 to 299). A *404 Not Found* does **not** reject the promise, so you must check \`ok\` yourself.
3. \`await response.json()\` reads the body and parses the JSON (it's a promise too).
4. \`catch\` handles network failures and the error you threw.

![The fetch pattern in four steps: request the URL, check response.ok, read the JSON, and catch any error to show a friendly message.](/lesson-images/javascript-fundamentals/fetch-steps.svg)

**Show the customer what's happening.** While data loads, show *Loading menu...*; if it fails, show a friendly message and a *Try again* button, not a blank page.

**Other websites may refuse.** For security, browsers only let a page read data from another website if that website allows it (a rule called **CORS**). If you see a CORS error, it's the other server's setting, not a bug in your loop.

#### 5. Sending data with fetch

To send an order, use the \`POST\` method with a JSON body:

\`\`\`js
async function sendOrder(order) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  return response.ok;
}
\`\`\`

In this course you won't have a real ordering server, so the capstone saves orders in the browser instead. When you learn backend development, this is exactly how the page will talk to your server.

#### A real example

The menu moves into a \`menu.json\` file on the website. Tolu's page shows *Loading menu...*, fetches the file with \`async\`/\`await\`, checks \`response.ok\`, and builds the list. When Tolu tests it with the wrong file name, the page shows *Sorry, the menu didn't load. Please try again.* instead of an empty screen.

#### Your turn

1. Predict the order of three \`console.log\` lines with a \`setTimeout\` in the middle, then run it.
2. Write the pretend \`cook\` function and use it with \`.then\` and \`.catch\`.
3. Rewrite your code with \`async\`, \`await\` and \`try...catch\`.
4. In the Web App sandbox, fetch \`https://jsonplaceholder.typicode.com/todos/1\` (a free practice API) and print the title, checking \`response.ok\` first.

#### Official pages

- [MDN: introducing asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing)
- [MDN: how to use promises](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises)
- [MDN: using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)`,
          lecture_notes: `#### Key points
- Async code finishes later; JavaScript carries on and handles the result when it’s ready.
- setTimeout runs a function after a delay without stopping other code.
- A promise is fulfilled or rejected; handle it with .then/.catch or with await inside an async function.
- fetch returns a promise; check response.ok, then await response.json(), inside try...catch.
- Promise.all runs independent tasks together; always show loading and error messages.

#### Words to know
- **Asynchronous:** finishing later, without blocking other code.
- **Promise:** an object for a result that isn’t ready yet.
- **async / await:** keywords that let you wait for promises in a readable way.
- **fetch:** the browser function for loading or sending data over the internet.
- **CORS:** the browser rule controlling which websites a page may read data from.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_06_02',
          section_id: 'sec_jsf_06',
          title: '6.2 Debugging, clean code and coding with AI',
          type: 'article',
          summary: 'A debugging routine, console tools and breakpoints, clean-code habits, front-end security and using AI safely.',
          implementation_tip: 'Test AI-written code with cases you can check by hand.',
          content: `### Debugging, clean code and coding with AI

Every developer, however experienced, writes bugs. What makes someone good is how quickly they find and fix them, and how they write code that's easy to read and hard to break. This lesson covers debugging tools, clean-code habits, security basics, and how to use AI assistants without getting caught out.

#### 1. A debugging routine

1. **Read the error message** and go to the line number.
2. **Reproduce it**: find the exact steps that make the bug happen.
3. **Check your assumptions** by printing values: is \`total\` what you think it is?
4. **Change one thing at a time** and test again.
5. **When it's fixed, understand why**, so you don't make the same mistake again.

![The debugging cycle: read the error, reproduce the bug, inspect the values, change one thing, and test again until it is fixed.](/lesson-images/javascript-fundamentals/debug-cycle.svg)

#### 2. Console tools beyond console.log

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500 },
  { name: 'Zobo', price: 400 },
];
console.table(menu); // shows arrays of objects as a table
console.error('Something went wrong'); // shown in red
console.log({ menu }); // labels the value with its name
\`\`\`

\`console.table\` is brilliant for arrays of objects, and wrapping a variable in \`{ }\` prints its name as well as its value.

#### 3. Breakpoints: pausing your code

In Chrome or Edge DevTools, open the **Sources** tab, find your file and click a line number to set a **breakpoint**. When the code reaches that line, it pauses, and you can hover over variables to see their values and step through one line at a time. Writing \`debugger;\` in your code does the same when DevTools is open. Breakpoints beat adding twenty \`console.log\`s.

#### 4. Bugs you'll meet again and again

| Symptom | Likely cause |
|---|---|
| \`'15004'\` instead of 1504 | Adding text and a number: convert with \`Number()\` |
| \`Cannot read properties of null\` | \`querySelector\` found nothing: wrong selector, or script ran too early |
| \`Cannot read properties of undefined\` | A missing property or array item: check the data, or use \`?.\` |
| A condition is always true | \`=\` (assign) used instead of \`===\` (compare) |
| The last item is missed or extra | Loop condition off by one: \`<\` versus \`<=\` |
| A total shows \`NaN\` | Some value wasn't a number: check every input |
| \`[object Object]\` on the page | An object put into text: use a property or \`JSON.stringify\` |

#### 5. Clean code habits

- **Good names:** \`deliveryFee\` beats \`df\`; \`isOpen\` beats \`flag\`.
- **Small functions** with one job each, which you can test on their own.
- **const by default**, \`let\` only when a value really changes; never \`var\`.
- **Always use \`===\`**, never \`==\`.
- **No magic numbers:** \`const FREE_DELIVERY_FROM = 10000;\` explains itself; a bare \`10000\` doesn't.
- **Consistent formatting:** a code formatter such as Prettier does this for you.
- **Comments say why**, not what.

\`\`\`js
// Before: hard to read and easy to break
function f(a) { let t = 0; for (let i = 0; i < a.length; i++) { t = t + a[i].p * a[i].q; } if (t >= 10000) { return t; } return t + 800; }

// After: same result, easy to read
const FREE_DELIVERY_FROM = 10000;
const DELIVERY_FEE = 800;

function orderTotal(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return subtotal + delivery;
}

console.log(orderTotal([{ price: 1500, qty: 2 }, { price: 400, qty: 1 }])); // → 4200
\`\`\`

#### 6. Security basics for front-end code

- **Everything in the browser is public.** Anyone can open DevTools and read your JavaScript, so **never put API keys, passwords or secret tokens in front-end code**. Services that need a secret key must be called from a server.
- **Use textContent for user input** to prevent XSS (Module 5).
- **Check data again on the server.** Browser checks help users but can be bypassed.
- **Don't store secrets in localStorage.**
- **Be careful with code you copy**, from forums or AI, especially anything that sends data somewhere.

#### 7. Coding with an AI assistant

AI assistants such as ChatGPT, Claude, Gemini and GitHub Copilot are genuinely useful for learners: they explain errors, suggest fixes and show other ways to write something. They also make mistakes confidently: code that runs but does the wrong thing, functions that don't exist, or outdated approaches.

![A safe way to code with AI: describe the task clearly, read every line of the answer, run it, test it with cases you can check, and ask the AI to explain anything you don’t understand.](/lesson-images/javascript-fundamentals/ai-coding-loop.svg)

**Good habits:**

- **Give context:** "I'm a beginner learning JavaScript. Here's my function and the error message. Explain what's wrong before fixing it."
- **Ask for an explanation**, not just code. If you can't explain the code, you can't fix it later.
- **Test with cases you can check by hand:** for example, an order of ₦9,999 (pays delivery), ₦10,000 (free) and an empty basket.
- **Never paste secrets** (API keys, passwords, customer data) into an AI chat.
- **Try it yourself first.** Struggling for ten minutes with a bug teaches more than an instant answer. Use AI as a tutor, not a replacement.

A good prompt for this course: *"Review this JavaScript function for bugs and edge cases. Don't rewrite it; list problems and explain each one."*

#### A real example

Tolu asks an AI assistant for a function to total the basket. It looks fine and runs, but Tolu tests it with an order of exactly ₦10,000 and gets a delivery fee: the AI used \`>\` instead of \`>=\`. One test case caught a bug that would have annoyed real customers. Tolu fixes it, then asks the AI to explain the difference so they remember it.

#### Your turn

1. Use \`console.table\` on the menu array.
2. Set a breakpoint inside a loop in DevTools and watch a variable change.
3. Rewrite the "before" function in section 5 yourself, without looking.
4. Ask an AI assistant to review one of your functions for edge cases, and test every case it lists.

#### Official pages

- [MDN: what went wrong? Troubleshooting JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript)
- [Chrome DevTools: debug JavaScript](https://developer.chrome.com/docs/devtools/javascript)
- [MDN: strict equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)
- [OWASP: preventing cross-site scripting](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)`,
          lecture_notes: `#### Key points
- Debug in a routine: read the error, reproduce, inspect values, change one thing, test again.
- console.table, console.error and breakpoints (or debugger;) show what your code is really doing.
- Clean code: clear names, small functions, const, ===, named constants instead of magic numbers.
- Front-end code is public: never put API keys or secrets in it, and check data again on the server.
- Use AI as a tutor: read, run and test everything it writes, and never paste secrets into it.

#### Words to know
- **Bug:** a mistake that makes code behave wrongly.
- **Breakpoint:** a place where the debugger pauses your code.
- **Edge case:** an unusual input at the limits, such as an empty basket or exactly ₦10,000.
- **Magic number:** an unexplained number in code.
- **API key:** a secret that identifies your account to a service.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_06_03',
          section_id: 'sec_jsf_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of async code, debugging and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_jsf_26',
              lesson_id: 'les_jsf_06_03',
              question: 'What order does this print? console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");',
              options: [
                'A, C, B',
                'A, B, C',
                'C, B, A',
                'B, A, C',
              ],
              position: 1,
            },
            {
              id: 'q_jsf_27',
              lesson_id: 'les_jsf_06_03',
              question: 'What does await do inside an async function?',
              options: [
                'Pauses that function until the promise settles',
                'Freezes the whole web page until data arrives',
                'Turns a number into a promise',
                'Makes the code run twice as fast',
              ],
              position: 2,
            },
            {
              id: 'q_jsf_28',
              lesson_id: 'les_jsf_06_03',
              question: 'A fetch request returns 404 Not Found. What happens?',
              options: [
                'The browser shows an error page',
                'fetch retries until it gets 200',
                'The promise rejects and catch runs automatically',
                'The promise still fulfils, so you must check response.ok',
              ],
              position: 3,
            },
            {
              id: 'q_jsf_29',
              lesson_id: 'les_jsf_06_03',
              question: 'Where should a secret API key for a paid service go?',
              options: [
                'In an HTML comment',
                'On a server, never in front-end JavaScript',
                'In a JavaScript variable with an unusual name',
                'In localStorage',
              ],
              position: 4,
            },
            {
              id: 'q_jsf_30',
              lesson_id: 'les_jsf_06_03',
              question: 'An AI assistant gives you a function that runs without errors. What should you do next?',
              options: [
                'Ask a second AI and use whichever answer is longer',
                'Delete your own version and stop learning that topic',
                'Test it with cases you can check by hand',
                'Use it straight away, since it runs without errors',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_jsf_07',
      course_id: 'crs_javascript_fundamentals_54',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_jsf_07_01',
          section_id: 'sec_jsf_07',
          title: '7.1 Capstone: the Chop Corner ordering page',
          type: 'article',
          summary: 'Build a working ordering page: menu from data, basket, totals with the delivery rule, saved basket and order form.',
          implementation_tip: 'Test the totals with exactly ₦10,000, just below it and an empty basket.',
          content: `### Capstone: the Chop Corner ordering page

Time to put everything together. You'll build a working ordering page for Chop Corner: a menu generated from data, a basket with quantities, live totals with the delivery rule, a basket that survives a reload, and an order form that checks what customers type. It uses almost every idea from the course.

![The capstone in six steps: set up the data, show the menu, build the basket, calculate totals, save the basket, and handle the order form.](/lesson-images/javascript-fundamentals/capstone-steps.svg)

#### How to work

- Use the IDE Sandbox in **Web App (HTML/CSS)** mode, or a file called \`index.html\` opened in your browser with the console open. Everything works in both, except that the basket is only kept after a reload in the browser file (the sandbox blocks saving).
- **Build it step by step**, testing as you go. Try writing each part yourself before looking at the finished code at the end of this lesson.
- If you get stuck, read the error, print values, and compare with the finished code.

#### Step 1: The data

Create the \`MENU\` array of five dish objects, each with an \`id\`, a \`name\` and a \`price\` (Jollof rice ₦1,500, Fried rice ₦1,600, Plantain ₦500, Chicken ₦2,000, Zobo ₦400). Add the constants \`FREE_DELIVERY_FROM = 10000\` and \`DELIVERY_FEE = 800\`.

The basket is an **object** from dish id to quantity: \`{ jollof: 2, zobo: 1 }\`. That makes adding easy: \`basket[id] = (basket[id] ?? 0) + 1\`.

#### Step 2: Show the menu

Write \`renderMenu()\` that loops through \`MENU\`, creates a row for each dish with its name, its price formatted with \`formatNaira\`, and an **Add** button with \`data-id\`. Use \`textContent\`, not \`innerHTML\`.

#### Step 3: The basket

- One click listener on the menu adds a dish (event delegation).
- \`renderBasket()\` clears the list and shows a line per dish, such as *2 x Jollof rice = ₦3,000*, with a **−** button to remove one.
- An **Empty basket** button clears everything.

#### Step 4: The totals

Write a **pure function** (one that only uses its inputs and returns a result, without touching the page) called \`calculateTotals(items)\` that returns \`{ subtotal, delivery, total }\`:

- Subtotal: each dish's price times its quantity, added with \`reduce\`.
- Delivery: ₦800, but **free** for ₦10,000 or more, and ₦0 when the basket is empty.

Because it's pure, you can test it in the console:

\`\`\`js
const MENU = [
  { id: 'jollof', name: 'Jollof rice', price: 1500 },
  { id: 'fried', name: 'Fried rice', price: 1600 },
  { id: 'dodo', name: 'Plantain (dodo)', price: 500 },
  { id: 'chicken', name: 'Chicken', price: 2000 },
  { id: 'zobo', name: 'Zobo drink', price: 400 },
];
const FREE_DELIVERY_FROM = 10000;
const DELIVERY_FEE = 800;

function calculateTotals(items) {
  const subtotal = Object.entries(items).reduce((sum, [id, qty]) => {
    const dish = MENU.find((d) => d.id === id);
    return dish ? sum + dish.price * qty : sum;
  }, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

console.log(calculateTotals({ jollof: 2, zobo: 1 })); // → { subtotal: 3400, delivery: 800, total: 4200 }
console.log(calculateTotals({ chicken: 5 })); // → { subtotal: 10000, delivery: 0, total: 10000 }
console.log(calculateTotals({ fried: 6 })); // → { subtotal: 9600, delivery: 800, total: 10400 }
console.log(calculateTotals({})); // → { subtotal: 0, delivery: 0, total: 0 }
\`\`\`

Notice the third case: ₦9,600 of food pays ₦800 delivery and costs **more** in total than ₦10,000 of food. The owner might want to know that. Spotting things like this is part of a developer's job.

![Test cases for the totals: 2 jollof and 1 zobo give 3,400 plus 800 delivery; 5 chicken give exactly 10,000 with free delivery; 6 fried rice give 9,600 plus 800; an empty basket gives 0.](/lesson-images/javascript-fundamentals/capstone-tests.svg)

#### Step 5: Save the basket

After every change, save with \`localStorage.setItem('chop-basket', JSON.stringify(basket))\`. When the page loads, read it back with \`JSON.parse(localStorage.getItem('chop-basket') ?? '{}')\`.

Wrap both in \`try...catch\`, in two small functions called \`save()\` and \`loadBasket()\`. Then the page still works where storage is blocked, such as the IDE Sandbox preview, and a damaged saved basket can't break it. To test saving, open your page as a file in your browser: add dishes, reload, and check they're still there.

#### Step 6: The order form

On \`submit\`: call \`preventDefault()\`, then check that the basket isn't empty and that the phone number has 11 digits starting with 0. Show errors in red. If everything's fine, show a thank-you message with the customer's name and the total, then empty the basket and reset the form.

The phone check uses a **regular expression**, a pattern for matching text: \`/^0\\d{10}$/\` means "starts with 0, then exactly 10 more digits, then ends". You don't need to master regular expressions yet; just know they exist for checking patterns like phone numbers.

#### Check your page

Work through this list; every item should behave as described:

1. The menu shows five dishes with prices like *₦1,500*.
2. Adding 2 Jollof rice and 1 Zobo shows a subtotal of ₦3,400, delivery ₦800 and total ₦4,200.
3. Adding 5 Chicken (and nothing else) shows ₦10,000 with **Free** delivery.
4. The **−** button removes one plate, and the line disappears at zero.
5. After a reload, the basket is still there (when the page is opened as a file in your browser).
6. Ordering with an empty basket, or with the phone number *12345*, shows a red error.
7. A valid order shows a thank-you message with the right total and empties the basket.
8. Typing \`<b>Ada</b>\` as the name shows the tags as text, not bold, because you used \`textContent\`.

#### The finished code

Here's one complete solution. Yours can differ: if it passes the checks above, it works.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Chop Corner: order online</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 640px; margin: 2rem auto; padding: 0 1rem; color: #1f2937; }
    h1 { color: #15803d; margin-bottom: 0.2rem; }
    .dish { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb; }
    button { background: #15803d; color: white; border: none; border-radius: 6px; padding: 0.4rem 0.8rem; cursor: pointer; }
    button.secondary { background: #e5e7eb; color: #1f2937; }
    #basket li { display: flex; justify-content: space-between; gap: 0.5rem; padding: 0.25rem 0; }
    .totals p { margin: 0.2rem 0; }
    .error { color: #b91c1c; }
    .success { color: #15803d; font-weight: 600; }
    form { display: grid; gap: 0.5rem; margin-top: 1rem; }
    input { padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Chop Corner</h1>
  <p>Fresh food in Ibadan. Free delivery on orders of ₦10,000 or more.</p>

  <h2>Menu</h2>
  <div id="menu"></div>

  <h2>Your basket</h2>
  <ul id="basket"></ul>
  <div class="totals">
    <p>Subtotal: <strong id="subtotal">₦0</strong></p>
    <p>Delivery: <strong id="delivery">₦0</strong></p>
    <p>Total: <strong id="total">₦0</strong></p>
  </div>
  <button id="clear" class="secondary">Empty basket</button>

  <form id="order-form">
    <input id="name" placeholder="Your name" required>
    <input id="phone" placeholder="Phone number (11 digits)" required>
    <input id="address" placeholder="Delivery address" required>
    <button>Place order</button>
  </form>
  <p id="message"></p>

  <script>
    const MENU = [
      { id: 'jollof', name: 'Jollof rice', price: 1500 },
      { id: 'fried', name: 'Fried rice', price: 1600 },
      { id: 'dodo', name: 'Plantain (dodo)', price: 500 },
      { id: 'chicken', name: 'Chicken', price: 2000 },
      { id: 'zobo', name: 'Zobo drink', price: 400 },
    ];
    const FREE_DELIVERY_FROM = 10000;
    const DELIVERY_FEE = 800;

    // The basket is an object: dish id -> quantity, e.g. { jollof: 2 }
    let basket = loadBasket();

    function formatNaira(amount) {
      return '₦' + amount.toLocaleString('en-NG');
    }

    function calculateTotals(items) {
      const subtotal = Object.entries(items).reduce((sum, [id, qty]) => {
        const dish = MENU.find((d) => d.id === id);
        return dish ? sum + dish.price * qty : sum;
      }, 0);
      const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
      return { subtotal, delivery, total: subtotal + delivery };
    }

    function loadBasket() {
      try {
        return JSON.parse(localStorage.getItem('chop-basket') ?? '{}');
      } catch (error) {
        return {}; // storage blocked (such as in a sandboxed preview) or bad data
      }
    }

    function save() {
      try {
        localStorage.setItem('chop-basket', JSON.stringify(basket));
      } catch (error) {
        // storage blocked: the basket still works until the page reloads
      }
    }

    function renderMenu() {
      const menu = document.querySelector('#menu');
      for (const dish of MENU) {
        const row = document.createElement('div');
        row.className = 'dish';
        const label = document.createElement('span');
        label.textContent = \`\${dish.name} · \${formatNaira(dish.price)}\`;
        const add = document.createElement('button');
        add.textContent = 'Add';
        add.dataset.id = dish.id;
        row.append(label, add);
        menu.append(row);
      }
    }

    function renderBasket() {
      const list = document.querySelector('#basket');
      list.textContent = '';
      for (const [id, qty] of Object.entries(basket)) {
        const dish = MENU.find((d) => d.id === id);
        if (!dish) continue;
        const li = document.createElement('li');
        const text = document.createElement('span');
        text.textContent = \`\${qty} x \${dish.name} = \${formatNaira(dish.price * qty)}\`;
        const remove = document.createElement('button');
        remove.textContent = '−';
        remove.className = 'secondary';
        remove.dataset.remove = id;
        li.append(text, remove);
        list.append(li);
      }
      const { subtotal, delivery, total } = calculateTotals(basket);
      document.querySelector('#subtotal').textContent = formatNaira(subtotal);
      document.querySelector('#delivery').textContent = delivery === 0 && subtotal > 0 ? 'Free' : formatNaira(delivery);
      document.querySelector('#total').textContent = formatNaira(total);
    }

    document.querySelector('#menu').addEventListener('click', (event) => {
      const id = event.target.dataset.id;
      if (!id) return;
      basket[id] = (basket[id] ?? 0) + 1;
      save();
      renderBasket();
    });

    document.querySelector('#basket').addEventListener('click', (event) => {
      const id = event.target.dataset.remove;
      if (!id) return;
      basket[id] -= 1;
      if (basket[id] <= 0) delete basket[id];
      save();
      renderBasket();
    });

    document.querySelector('#clear').addEventListener('click', () => {
      basket = {};
      save();
      renderBasket();
    });

    document.querySelector('#order-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const message = document.querySelector('#message');
      const name = document.querySelector('#name').value.trim();
      const phone = document.querySelector('#phone').value.replace(/\\s/g, '');
      const { total } = calculateTotals(basket);

      if (total === 0) {
        message.className = 'error';
        message.textContent = 'Your basket is empty.';
        return;
      }
      if (!/^0\\d{10}$/.test(phone)) {
        message.className = 'error';
        message.textContent = 'Please enter an 11-digit phone number starting with 0.';
        return;
      }
      message.className = 'success';
      message.textContent = \`Thank you, \${name}! Your order of \${formatNaira(total)} is on its way. We'll call \${phone} to confirm.\`;
      basket = {};
      save();
      renderBasket();
      event.target.reset();
    });

    renderMenu();
    renderBasket();
  </script>
</body>
</html>
\`\`\`

#### Ideas to go further

- Add a **category** to each dish and filter buttons for Mains, Sides and Drinks.
- Show a **search box** that filters the menu as the customer types (the \`input\` event).
- Load the menu from a \`menu.json\` file with \`fetch\`, showing *Loading...* and an error message.
- Show how much more the customer needs to spend for free delivery.
- Ask an AI assistant to **review your code** for bugs and edge cases, then test what it finds.

**Share it.** Put your page online for free with a service such as GitHub Pages or Netlify, and add it to your CV or portfolio. A working project you can show and explain is worth more to an employer than a list of courses.`,
          lecture_notes: `#### Key points
- The capstone combines data (arrays and objects), functions, the DOM, events, localStorage and form checks.
- Keep calculations in pure functions such as calculateTotals so you can test them in the console.
- Test edge cases: exactly ₦10,000, just below it, and an empty basket.
- Use textContent for anything the customer types.
- A working, shareable project is strong evidence of your skills.

#### Words to know
- **Pure function:** a function that only uses its inputs and returns a result, without changing anything else.
- **Regular expression:** a pattern for matching text, such as a phone number format.
- **Portfolio:** a collection of projects that shows what you can build.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_jsf_07_02',
          section_id: 'sec_jsf_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've gone from your first \`console.log\` to a working ordering page. This lesson sums up the big ideas from every module and gives you ten questions to test yourself before the final test.

![The course in seven steps: first steps, decisions and loops, functions and arrays, objects and data, the browser, async and good habits, and the capstone.](/lesson-images/javascript-fundamentals/course-map.svg)

#### The big ideas

**Module 1: First steps.** Code runs top to bottom. \`console.log\` prints values. Error messages give a type, a message and a line number. \`const\` by default, \`let\` when the value changes. Strings, numbers and booleans; template literals with \`\${}\`. Form input is text: convert with \`Number()\` and check for \`NaN\`.

**Module 2: Decisions and loops.** Always \`===\` and \`!==\`. \`if\`/\`else if\`/\`else\` runs the first true branch. \`&&\`, \`||\` and \`!\`. Falsy values: \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\`. \`??\` for defaults. \`for\` for counting, \`for...of\` for each item, \`while\` until something changes.

**Module 3: Functions and arrays.** Functions take parameters and \`return\` a value (or \`undefined\`). Arrow functions with one expression return it automatically. Variables live in their scope. Arrays start at index 0. \`map\` transforms, \`filter\` keeps, \`reduce\` combines, \`find\` gets the first match; copy before \`sort\` and give numbers \`(a, b) => a - b\`.

**Module 4: Objects and data.** Objects hold key–value pairs; arrays of objects are tables. Destructuring unpacks, spread copies, \`?.\` avoids crashes. JSON is text: \`JSON.stringify\` and \`JSON.parse\` (in \`try...catch\`). \`Object.entries\` to loop. Store money in whole kobo.

**Module 5: The browser.** \`querySelector\` finds elements; \`textContent\`, \`classList\`, \`createElement\` and \`append\` change the page. **Use \`textContent\` for user input** to prevent XSS. \`addEventListener\`, \`preventDefault\` on forms, event delegation with \`data-\` attributes, \`localStorage\` with JSON.

**Module 6: Async and good habits.** \`setTimeout\` and other async code finish later. Promises with \`.then\`/\`.catch\`, or \`async\`/\`await\` with \`try...catch\`. \`fetch\`, then check \`response.ok\`, then \`response.json()\`. Debug with a routine and breakpoints. Never put secrets in front-end code. Read, run and test all AI-written code.

#### Ten questions to test yourself

Answer these without notes. The answers follow.

1. What's the difference between \`let\` and \`const\`?
2. What does \`'3' + 4\` give, and how do you get 7?
3. Which values are falsy?
4. What's the difference between \`return\` and \`console.log\` in a function?
5. What do \`map\`, \`filter\` and \`reduce\` each return?
6. Why use \`[...prices].sort((a, b) => a - b)\` rather than \`prices.sort()\`?
7. What do \`JSON.stringify\` and \`JSON.parse\` do?
8. Why should text typed by users be shown with \`textContent\`?
9. Why must you check \`response.ok\` after \`fetch\`?
10. What should you do with code an AI assistant writes for you?

**Answers:**

1. \`const\` can't be reassigned; \`let\` can.
2. \`'34'\` (text); use \`Number('3') + 4\`.
3. \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\` and \`NaN\`.
4. \`return\` hands a value back for other code to use; \`console.log\` only displays it.
5. \`map\`: a new array of the same length, transformed. \`filter\`: a new array of the items that pass. \`reduce\`: one combined value.
6. \`sort\` changes the original array and sorts numbers as text without a compare function.
7. \`stringify\` turns a value into JSON text; \`parse\` turns JSON text back into a value.
8. \`innerHTML\` would turn typed tags into real elements, letting attackers run code (XSS).
9. \`fetch\` only rejects for network failures; errors like 404 still fulfil the promise.
10. Read it, run it, test it with cases you can check, and understand it before using it.

#### Final test tips

- **30 questions, 45 minutes, 70% to pass** (at least 21 correct).
- Many questions show a few lines of code and ask what they print. **Work through the code line by line**, writing down variable values as you go.
- Watch for the classic traps: text versus numbers, \`=\` versus \`===\`, positions starting at 0, \`return\` versus \`console.log\`, and what \`sort\` does to the original.
- Flag questions you're unsure of and come back to them.
- You can retake the test if you need to, so treat the first attempt as practice if you're nervous.

#### What next?

- [Website Development with AI](/courses/website-development-with-ai) to build full websites with HTML, CSS and JavaScript.
- [Coding with AI](/courses/coding-with-ai) to use AI assistants well across a whole project.
- The [Web Developer career path](/career-paths/web-developer-ai) to see the full route to a junior developer job.
- Keep building: small projects, every week, are how developers grow.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Review the big ideas from each module and answer the ten self-test questions without notes.
- In code questions, trace the code line by line and write down variable values.
- Watch for text versus numbers, = versus ===, index 0, return versus console.log, and sort changing the original.
- The final test has 30 questions in 45 minutes; 70% (21 correct) passes.

#### Words to know
- **Trace:** follow code line by line, tracking each variable’s value.
- **Edge case:** an unusual input at the limits of what code expects.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
