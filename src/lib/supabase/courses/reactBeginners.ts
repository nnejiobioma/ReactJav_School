import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** React for Beginners. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const REACT_BEGINNERS_COURSE: Course = {
  id: 'crs_react_beginners_56',
  instructor_id: 'usr_instructor_001',
  title: 'React for Beginners',
  slug: 'react-for-beginners',
  description: 'Learn React, the most popular way to build interactive websites and web apps. Set up a React project with Vite; write JSX; build your page from small, reusable components; pass data with props; show lists and content that depends on conditions; respond to clicks and typing; give components memory with state; build forms; share state between components; load data and save it in the browser with effects; debug with React Developer Tools; build and publish your app; and use AI as a coding partner while checking its work. Ends with a capstone, the Chop Corner ordering app, and a 30-question final test. Best after JavaScript Fundamentals or with basic JavaScript experience.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Build and publish interactive web apps with React components, props, state and effects.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'React Components & JSX',
    'Props & Composition',
    'Lists, Keys & Conditional Rendering',
    'Events & State (useState)',
    'Forms & Controlled Inputs',
    'Sharing State Between Components',
    'Effects & Loading Data (useEffect)',
    'Debugging with React DevTools',
    'Building & Deploying with Vite',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/react-for-beginners.svg',
  is_published: true,
  created_at: '2026-12-25T21:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_react_beginners_56',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_rfb_00',
      course_id: 'crs_react_beginners_56',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_rfb_00_00',
          section_id: 'sec_rfb_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Install Node.js before Module 1 so you’re ready to create your first project.',
          content: `### Welcome to React for Beginners

Open almost any modern web app, such as an online shop, a banking dashboard or a social media feed, and there's a good chance it's built with **React**. React is a free JavaScript library, first made at Meta (Facebook) and now used by companies of every size. It lets you build a page out of small, reusable pieces called **components**, and it updates the screen for you when your data changes.

This course takes you from "What is React?" to building and publishing a small but real app. It's written for beginners to React: you should already know basic JavaScript (variables, functions, arrays, objects and the idea of events). If you don't yet, take [JavaScript Fundamentals](/courses/javascript-fundamentals) first.

![How React works: your data goes into components, React builds the screen from them, and when the data changes React updates only the parts of the screen that changed.](/lesson-images/react-for-beginners/what-react-does.svg)

#### 1. What you'll be able to do by the end

- Create a React project with Vite and run it on your computer.
- Write **JSX**, React's way of describing what the screen should show.
- Split a page into **components** and pass them data with **props**.
- Show **lists** with keys, and show or hide content with **conditions**.
- Respond to clicks and typing, and give components memory with **state** (\`useState\`).
- Build **forms** whose inputs React controls, and share state between components.
- Load data and save it in the browser with **effects** (\`useEffect\`).
- Find and fix bugs with **React Developer Tools**, build your app and publish it online.
- Use AI as a coding partner while checking everything it writes.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner to React. Basic JavaScript needed |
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

**A running example.** If you took JavaScript Fundamentals, you'll remember *Tolu*, the made-up trainee developer, and **Chop Corner**, a small restaurant in Ibadan, Nigeria. Chop Corner's online ordering page has grown, and the owner wants new features: a menu customers can filter, a basket that updates instantly, an order form that checks itself and a basket that's still there when the customer comes back. Tolu decides to rebuild it in React. Each module adds a piece, and in the capstone you put the whole app together.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Starting with React** | What React is, creating a project with Vite; JSX | About 1 hour 30 minutes |
| **2. Components and props** | Building with components; passing data with props | About 2 hours |
| **3. Lists and conditions** | Showing content conditionally; rendering lists with keys | About 1 hour 45 minutes |
| **4. Events and state** | Responding to events; state with useState | About 2 hours 15 minutes |
| **5. Forms and sharing state** | Controlled inputs and forms; lifting state up | About 2 hours 15 minutes |
| **6. Effects and shipping** | useEffect and loading data; debugging, deploying and AI | About 2 hours 15 minutes |
| **7. Capstone and final test** | The Chop Corner ordering app, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 2 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 2 hours 15 minutes |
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

- **A computer** (Windows, Mac or Linux) with a modern browser such as Chrome, Edge or Firefox. A phone or tablet isn't enough for this course.
- **Node.js**, a free program that runs the React tools on your computer. Module 1 shows you how to install it.
- **A code editor.** This course uses the free **Visual Studio Code**.
- **No install? There's a browser option.** Free online editors such as **StackBlitz** can run a React project in your browser. Module 1 explains both routes.
- **About 3 to 4 hours a week**, in short sessions where you type the examples yourself.

> **Free route:** Node.js, Vite, React, Visual Studio Code and React Developer Tools are all free, and Module 6 shows free ways to publish your app.

**Type every example yourself.** Typing builds the habit, and fixing your own small mistakes teaches you more than reading ever can. When something breaks, read the message in the browser or terminal: it usually says exactly what's wrong.

#### 6. Every example has been run

Each code example in this course has been run with React 19, the current version. When a lesson says what the page shows, that's what the code really displays. Small differences in fonts or spacing on your screen are normal.

#### 7. Related ReactJav courses

- [JavaScript Fundamentals](/courses/javascript-fundamentals): the JavaScript this course builds on.
- [Website Development with AI](/courses/website-development-with-ai): HTML, CSS and full websites, including Next.js.
- [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript): where React skills lead next.
- The [Web Developer career path](/career-paths/web-developer-ai) shows how these courses fit together.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- React is a free JavaScript library for building user interfaces out of components.
- You describe what the screen should show for your data, and React updates the page when the data changes.
- You need basic JavaScript first; JavaScript Fundamentals covers it.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Library:** ready-made code you add to your project to do a job.
- **User interface (UI):** everything a person sees and uses on a screen.
- **Component:** a reusable piece of a page, such as a menu card or a basket.
- **Node.js:** a program that runs JavaScript on your computer, used by React's tools.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_rfb_00_01',
          section_id: 'sec_rfb_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_pre_1',
              lesson_id: 'les_rfb_00_01',
              question: 'What is React mainly used for?',
              options: [
                'Building interactive user interfaces',
                'Storing customer records safely in a database on a server',
                'Designing logos, images and other brand graphics',
                'Sending marketing emails to lists of customers',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_pre_2',
              lesson_id: 'les_rfb_00_01',
              question: 'What is JSX?',
              options: [
                'A way of writing HTML-like markup inside JavaScript',
                'A database query language',
                'A new programming language that replaces JavaScript',
                'A file format for images',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_pre_3',
              lesson_id: 'les_rfb_00_01',
              question: 'In React, what is a component?',
              options: [
                'A browser extension that speeds up slow web pages',
                'A CSS file that sets the colours and fonts for the whole site',
                'A function that returns part of the user interface',
                'A server that hosts the website and stores its pages',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_pre_4',
              lesson_id: 'les_rfb_00_01',
              question: 'What are props?',
              options: [
                'Settings that control how the code editor formats files',
                'Values a parent passes to a child component',
                'Styles that make text bold, italic or underlined',
                'Error messages React prints in the browser’s developer console',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_pre_5',
              lesson_id: 'les_rfb_00_01',
              question: 'Why does React ask for a key when you show a list of items?',
              options: [
                'To encrypt the list so other websites cannot read it',
                'To sort the list into alphabetical order automatically',
                'So it can tell the items apart when the list changes',
                'To make the list load faster from the internet',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_rfb_pre_6',
              lesson_id: 'les_rfb_00_01',
              question: 'What does useState give a component?',
              options: [
                'A permanent connection to a database on the internet',
                'A remembered value and a function to change it',
                'A way to change the CSS colours of the page only',
                'A list of every page and route on the website',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_rfb_pre_7',
              lesson_id: 'les_rfb_00_01',
              question: 'What is useEffect for?',
              options: [
                'Writing CSS styles inside JavaScript files',
                'Creating new components automatically from a design',
                'Adding animations and transitions to every button on the page automatically',
                'Syncing a component with something outside React, such as loading data',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_rfb_pre_8',
              lesson_id: 'les_rfb_00_01',
              question: 'An AI assistant writes a React component for you. What should you do first?',
              options: [
                'Delete the keys from its lists so it runs faster',
                'Paste in your passwords so it can test the login properly',
                'Publish it straight away, because AI code is checked before you see it',
                'Read it, run it and test it with cases you can check',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_01',
      course_id: 'crs_react_beginners_56',
      title: 'Module 1: Starting with React',
      position: 2,
      lessons: [
        {
          id: 'les_rfb_01_01',
          section_id: 'sec_rfb_01',
          title: '1.1 What React is and creating your first app',
          type: 'article',
          summary: 'The problem React solves, components, creating a project with Vite, a tour of the files and your first change.',
          implementation_tip: 'Leave npm run dev running while you work, and watch the page update when you save.',
          content: `### What React is and creating your first app

In JavaScript Fundamentals, Tolu built Chop Corner's ordering page by finding elements and changing them one by one: update the basket, update the total, update the button. As the page grew, keeping every part in step became hard. React solves exactly this problem. In this lesson you'll see how, and you'll create and run your first React app.

#### 1. The problem React solves

With plain JavaScript, you write the **steps** to change the page: "find the total element, set its text, find the basket list, add a line...". This is called **imperative** code. Miss one step and the page shows the wrong thing, such as a basket with three items but a total for two.

With React, you describe **what the page should look like** for the current data, and React works out the steps. This is called **declarative** code. When the data changes, you don't touch the page yourself: you change the data, and React updates the screen to match.

![Imperative code lists every step to change the page; declarative React code describes the result for the current data and lets React make the changes.](/lesson-images/react-for-beginners/imperative-declarative.svg)

#### 2. Components: building a page from pieces

A React app is made of **components**: reusable pieces of the user interface. Chop Corner's app might have a \`Header\`, a \`Menu\` made of several \`MenuItem\` cards, a \`Basket\` and an \`OrderForm\`. Each one is a small JavaScript function. Build each piece once, then combine them, just like building with blocks.

![The Chop Corner app as a tree of components: App at the top, with Header, Menu, Basket and OrderForm below it, and MenuItem cards inside Menu.](/lesson-images/react-for-beginners/component-tree.svg)

#### 3. Two ways to start

React itself is just a library; you also need tools that turn your files into a website the browser can run. This course uses **Vite** (say "veet", French for "fast"), a free, popular build tool. The official React site also recommends frameworks such as Next.js for bigger projects; you'll meet those later, and everything you learn here works in them.

**Option A: on your own computer (recommended).**

1. Install **Node.js**: go to nodejs.org, download the version marked **LTS** (long-term support) and run the installer with the default options. This also installs **npm**, the tool that downloads JavaScript packages.
2. Install **Visual Studio Code** (VS Code), a free code editor.
3. Open a terminal. In VS Code: **Terminal**, then **New Terminal**.
4. Check Node.js works by typing \`node --version\` and pressing Enter. It should print a version number starting with **v**. Any current LTS version works.

Then create the project:

\`\`\`bash
npm create vite@latest chop-corner -- --template react
cd chop-corner
npm install
npm run dev
\`\`\`

- The first line creates a folder called \`chop-corner\` with a ready-made React project. If it asks extra questions, the default answers are fine.
- \`cd chop-corner\` moves into that folder.
- \`npm install\` downloads React and the other packages the project needs.
- \`npm run dev\` starts the **development server**. The terminal shows an address, usually \`http://localhost:5173\`. Open it in your browser to see your app.

Leave the terminal running while you work. Every time you save a file, the page in your browser updates by itself. To stop the server, click in the terminal and press **Ctrl + C**.

**Option B: in your browser.** If you can't install programs (for example on a school or work computer), go to **stackblitz.com** and start a new project with the **React** template, which uses Vite (signing in for free lets you save your work). You get the same files and a live preview, with nothing to install. Everything in this course works there too.

#### 4. A tour of the project

![The files in a new Vite React project: index.html with an empty root element, src/main.jsx which starts React, and src/App.jsx which holds the App component.](/lesson-images/react-for-beginners/project-files.svg)

React apps usually have **one HTML page**. React fills its empty \`root\` element with your components. Here is \`src/main.jsx\`, slightly simplified:

\`\`\`jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
\`\`\`

You rarely change this file. It finds the \`root\` element and tells React to show your \`App\` component there. \`StrictMode\` is a helper that warns you about common mistakes while you develop; it does nothing in the published app.

#### 5. Your first change

Open \`src/App.jsx\`, delete everything in it, and type this:

\`\`\`jsx
export default function App() {
  return <h1>Welcome to Chop Corner!</h1>;
}
\`\`\`

Save the file. The page in your browser now shows one heading: **Welcome to Chop Corner!** You've written your first React component: a function, whose name starts with a capital letter, that returns what to show.

#### 6. Install React Developer Tools

**React Developer Tools** is a free browser extension for Chrome, Edge and Firefox. It adds two tabs to your browser's developer tools, **Components** and **Profiler**, so you can see your component tree and its data. Install it now from your browser's extension store; Module 6 shows how to use it for debugging.

#### A real example

Tolu installs Node.js, creates the \`chop-corner\` project and runs \`npm run dev\`. The Vite welcome page appears at \`http://localhost:5173\`. They replace \`App.jsx\` with a one-line heading, save, and watch the browser update by itself in under a second. A new project, running, in ten minutes.

#### Your turn

1. Install Node.js and VS Code (or open StackBlitz) and create the \`chop-corner\` project.
2. Run it and open the address the terminal shows.
3. Replace \`App.jsx\` with your own heading and watch the page update when you save.
4. Stop the server with **Ctrl + C**, then start it again with \`npm run dev\`.

#### Official pages

- [React: Quick start](https://react.dev/learn): the official tutorial and reference
- [React: Build a React app from scratch](https://react.dev/learn/build-a-react-app-from-scratch): how to start with Vite
- [Vite: Getting started](https://vite.dev/guide/)
- [Node.js: download](https://nodejs.org/en/download): choose the LTS version
- [React Developer Tools](https://react.dev/learn/react-developer-tools)
- [StackBlitz](https://stackblitz.com/): run React in your browser`,
          lecture_notes: `#### Key points
- React lets you describe what the screen should look like for your data; it updates the page when the data changes.
- A React app is built from components: functions that return part of the page.
- Create a project with \`npm create vite@latest name -- --template react\`, then \`npm install\` and \`npm run dev\`.
- React apps usually have one HTML page; React fills its root element.
- Component names start with a capital letter; React Developer Tools shows your components in the browser.

#### Words to know
- **Declarative:** describing the result you want, not the steps to get there.
- **Vite:** a build tool that runs your React project and prepares it for publishing.
- **npm:** the tool that downloads JavaScript packages, installed with Node.js.
- **Development server:** a program that shows your app at a local address and reloads it when you save.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_rfb_01_02',
          section_id: 'sec_rfb_01',
          title: '1.2 JSX: describing the screen',
          type: 'article',
          summary: 'JSX rules, fragments, curly braces, formatting naira, attributes and styles, and why JSX keeps text safe.',
          implementation_tip: 'If you see “Adjacent JSX elements”, wrap them in a fragment.',
          content: `### JSX: describing the screen

The heading you wrote in the last lesson looked like HTML, but it was inside a JavaScript function. That's **JSX**: a way of writing markup inside JavaScript. In this lesson you'll learn its rules, how to put JavaScript values inside it, and why it keeps your app safe from a common attack.

#### 1. JSX looks like HTML, with a few rules

\`\`\`jsx
export default function App() {
  return (
    <div className="card">
      <h1>Chop Corner</h1>
      <p>Fresh food, delivered across Ibadan.</p>
      <img src="/logo.png" alt="Chop Corner logo" />
    </div>
  );
}
\`\`\`

When JSX takes more than one line, wrap it in brackets \`( )\` after \`return\`. Then follow three rules:

1. **Return one parent element.** A component returns one thing. To return several elements without adding an extra box, wrap them in a **fragment**: \`<>\` and \`</>\`.
2. **Close every tag.** Tags with no content close themselves: \`<img />\`, \`<br />\`, \`<input />\`.
3. **Use camelCase for most attributes.** \`class\` is a reserved word in JavaScript, so JSX uses \`className\`. \`for\` on labels becomes \`htmlFor\`, and \`onclick\` becomes \`onClick\`.

![Three rules of JSX: return one parent element or a fragment, close every tag including img and input, and use camelCase attributes such as className and htmlFor.](/lesson-images/react-for-beginners/jsx-rules.svg)

\`\`\`jsx
export default function App() {
  return (
    <>
      <h1>Chop Corner</h1>
      <label htmlFor="name">Your name</label>
      <input id="name" />
    </>
  );
}
\`\`\`

The fragment groups the heading, label and input without adding an extra element to the page.

#### 2. Putting JavaScript inside JSX with curly braces

Inside JSX, **curly braces \`{ }\` open a window back into JavaScript.** Put any expression inside, such as a variable, a calculation or a function call, and React shows the result.

\`\`\`jsx
const restaurant = 'Chop Corner';
const plates = 2;
const price = 1500;

export default function App() {
  return (
    <>
      <h1>Welcome to {restaurant}</h1>
      <p>{plates} plates of jollof rice cost ₦{plates * price}.</p>
      <p>{plates > 1 ? 'Sharing with a friend?' : 'Eating alone?'} Order now.</p>
    </>
  );
}
\`\`\`

The page shows **Welcome to Chop Corner**, then *2 plates of jollof rice cost ₦3000.* and *Sharing with a friend? Order now.*

Curly braces take **expressions** (anything that produces a value), not statements. \`{plates * price}\` works; \`{if (plates > 1) ...}\` doesn't. For choices inside JSX, use the ternary operator \`condition ? a : b\`, which Module 3 covers in detail.

#### 3. Formatting numbers

\`₦3000\` is hard to read. JavaScript's \`toLocaleString\` adds the separators for you:

\`\`\`jsx
function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

export default function App() {
  return <p>Total: {formatNaira(10400)}</p>;
}
\`\`\`

The page shows **Total: ₦10,400**. Giving the locale (\`'en-NG'\`, English in Nigeria) means every visitor sees the same format. You'll use \`formatNaira\` throughout the course.

#### 4. Attributes with values from JavaScript

Use curly braces instead of quotes to give an attribute a JavaScript value:

\`\`\`jsx
const logo = { src: '/logo.png', alt: 'Chop Corner logo', width: 120 };

export default function App() {
  return <img src={logo.src} alt={logo.alt} width={logo.width} />;
}
\`\`\`

**Inline styles** take a JavaScript object, so you'll see double braces: the outer pair opens JavaScript, the inner pair is the object. Style names are camelCase too.

\`\`\`jsx
export default function App() {
  return <p style={{ color: 'green', fontWeight: 'bold' }}>Open now</p>;
}
\`\`\`

For most styling, put your rules in a CSS file and use \`className\`; inline styles are handy for one-off values.

#### 5. Comments in JSX

Inside JSX, a comment goes in curly braces: \`{/* like this */}\`. Outside JSX, normal JavaScript comments work.

#### 6. JSX keeps text safe

Imagine a customer types \`<img src=x onerror="alert('hacked')">\` as their name. If a page inserted that as HTML, the browser would run the attacker's code. This kind of attack is called **cross-site scripting (XSS)**.

When you put a value in JSX with curly braces, **React always shows it as text**, never as HTML. So \`<p>Hello, {name}</p>\` is safe even if \`name\` contains tags. React has an escape hatch called \`dangerouslySetInnerHTML\` that turns this protection off; as the name warns, avoid it, especially for anything a user typed.

![A customer types an HTML tag as their name. React shows the tag as plain text instead of running it, which protects the page from cross-site scripting.](/lesson-images/react-for-beginners/jsx-safety.svg)

#### 7. What JSX really is

Browsers can't read JSX. When you save, Vite turns each JSX tag into a normal JavaScript function call that creates an object describing the element. You don't need to write those calls yourself, but it explains two things: JSX must be inside a \`.jsx\` file (or set up to be converted), and a JSX tag is a value you can store in a variable, return from a function or put in an array.

#### A real example

Tolu builds the Chop Corner welcome banner: the restaurant name in a heading, today's special from a variable, and the price formatted with \`formatNaira\`. Their first try fails with *Adjacent JSX elements must be wrapped in an enclosing tag*. They wrap the heading and paragraph in a fragment, save, and it works.

#### Your turn

1. In \`App.jsx\`, create variables for a dish name and its price, and show them in a sentence.
2. Use \`formatNaira\` to show a total of \`12500\`.
3. Return two paragraphs without a fragment, read the error, then fix it with \`<>\` and \`</>\`.
4. Give a paragraph an inline style using double braces.

#### Official pages

- [React: Writing markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [React: JavaScript in JSX with curly braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [MDN: Getting started with React](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_getting_started): Mozilla’s introduction`,
          lecture_notes: `#### Key points
- JSX lets you write HTML-like markup in JavaScript files.
- Return one parent element or a fragment (\`<>\` and \`</>\`); close every tag; use camelCase attributes such as \`className\`.
- Curly braces \`{ }\` put a JavaScript expression inside JSX; inline styles take an object, hence \`{{ }}\`.
- \`toLocaleString('en-NG')\` formats numbers with separators, such as ₦10,400.
- React shows values as text, which protects against cross-site scripting; avoid \`dangerouslySetInnerHTML\`.

#### Words to know
- **JSX:** markup written inside JavaScript, turned into normal JavaScript by your build tool.
- **Fragment:** \`<>\` and \`</>\`, used to group elements without adding a box to the page.
- **Expression:** code that produces a value, such as \`plates * price\`.
- **Cross-site scripting (XSS):** an attack where someone gets their code to run on your page.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_rfb_01_03',
          section_id: 'sec_rfb_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of React basics and JSX.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_01',
              lesson_id: 'les_rfb_01_03',
              question: 'Which command starts the development server in a Vite React project?',
              options: [
                'npm run dev',
                'node App.jsx',
                'npm start server',
                'npm create dev',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_02',
              lesson_id: 'les_rfb_01_03',
              question: 'What is the main difference between React and plain DOM code?',
              options: [
                'React only works on phones and tablets, while DOM code also works on laptops',
                'React replaces JavaScript with a new language',
                'In React you describe the screen for your data, and React updates it',
                'In React you must update every element by hand',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_03',
              lesson_id: 'les_rfb_01_03',
              question: 'Which JSX attribute sets an element’s CSS class?',
              options: [
                'className',
                'cssClass',
                'styleName',
                'class',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_04',
              lesson_id: 'les_rfb_01_03',
              question: 'A component returns <h1>Hi</h1><p>Bye</p> and shows an error. What is the simplest fix?',
              options: [
                'Rename the component so it starts with a lower-case letter',
                'Add a semicolon between the two tags',
                'Delete the paragraph so that only one element is returned',
                'Wrap both elements in a fragment: <> and </>',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_05',
              lesson_id: 'les_rfb_01_03',
              question: 'const name = "<b>Ada</b>"; What does <p>{name}</p> show?',
              options: [
                'Nothing at all, because React removes any value with tags',
                'The text <b>Ada</b>, with the tags visible',
                'Ada in bold, because React turns the tags into HTML',
                'An error message',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_02',
      course_id: 'crs_react_beginners_56',
      title: 'Module 2: Components and props',
      position: 3,
      lessons: [
        {
          id: 'les_rfb_02_01',
          section_id: 'sec_rfb_02',
          title: '2.1 Components: building blocks',
          type: 'article',
          summary: 'Writing and reusing components, the component tree, one component per file with export and import, and pure components.',
          implementation_tip: 'If a piece of the page has its own job or appears twice, make it a component.',
          content: `### Components: building blocks

So far your whole app has been one component. Real apps are made of many: a header, a menu, cards, a basket. In this lesson you'll create components, put them in their own files, and combine them into a page.

#### 1. A component is a function that returns JSX

\`\`\`jsx
function Header() {
  return (
    <header>
      <h1>Chop Corner</h1>
      <p>Open daily, 10am to 9pm</p>
    </header>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <p>Our menu is coming soon.</p>
    </>
  );
}
\`\`\`

The page shows the header (the name and opening hours) followed by *Our menu is coming soon.*

Three things make a function a component:

1. **Its name starts with a capital letter.** React treats \`<header>\` (lower case) as an HTML tag and \`<Header />\` (capital) as your component.
2. **It returns JSX** (or \`null\` to show nothing).
3. **You use it like a tag**: \`<Header />\`.

![The parts of a component: a function with a capital-letter name, a return statement, the JSX it returns, and the tag you use to show it.](/lesson-images/react-for-beginners/component-anatomy.svg)

#### 2. Reusing components

Write a component once and use it as many times as you like:

\`\`\`jsx
function OpenBadge() {
  return <span className="badge">Open now</span>;
}

export default function App() {
  return (
    <>
      <h2>Jollof rice <OpenBadge /></h2>
      <h2>Fried rice <OpenBadge /></h2>
    </>
  );
}
\`\`\`

Both headings get the same badge. If the owner wants the badge to say *Available* instead, Tolu changes one line and every badge updates. That's the main reason to use components: **one place to change things.**

#### 3. Components inside components

Components can show other components, which builds the **component tree**: \`App\` shows \`Header\` and \`Menu\`; \`Menu\` shows several \`MenuItem\` cards. A good rule: if a piece of the page has its own job or appears more than once, it's probably a component.

**Define components at the top level of a file, never inside another component.** A component defined inside another is recreated every time the outer one updates, which is slow and makes it lose its memory (state). Keep each one separate.

#### 4. One component per file: export and import

As an app grows, put each component in its own file inside \`src\`, named after the component:

\`\`\`jsx
// src/Header.jsx
export default function Header() {
  return (
    <header>
      <h1>Chop Corner</h1>
    </header>
  );
}
\`\`\`

\`\`\`jsx
// src/App.jsx
import Header from './Header.jsx';

export default function App() {
  return <Header />;
}
\`\`\`

![Default and named exports: Header.jsx uses export default and is imported without braces; prices.js uses named exports, imported with curly braces.](/lesson-images/react-for-beginners/export-import.svg)

There are two kinds of export:

- **Default export** (\`export default\`): one per file. Import it without braces, and you choose the name: \`import Header from './Header.jsx'\`.
- **Named export** (\`export function ...\`): as many as you like. Import with braces and the exact name: \`import { formatNaira } from './money.js'\`.

A common habit: each component file has one default export (the component), and helpers like \`formatNaira\` live in a \`.js\` file as named exports. The \`./\` at the start of the path means "in this same folder".

#### 5. Keep components pure

React expects a component to behave like a recipe: **the same inputs should always give the same output**, and the component shouldn't change anything outside itself while it's working out what to show. This is called being **pure**.

\`\`\`jsx
let ordersShown = 0;

function OrderNumber() {
  ordersShown = ordersShown + 1; // Don't: changes a variable outside the component
  return <p>Order #{ordersShown}</p>;
}
\`\`\`

This breaks the rule, because each time React shows it, the number changes. In development, \`StrictMode\` deliberately runs components twice to help you catch this kind of bug, so you might see numbers jump by two. Changes like this belong in event handlers and state, which Module 4 covers.

#### A real example

Tolu splits the Chop Corner page into \`Header.jsx\`, \`Menu.jsx\` and \`Footer.jsx\`, and \`App.jsx\` becomes four lines that show them in order. When the owner asks for the opening hours to change, Tolu opens \`Header.jsx\`, changes one line, and the job is done in seconds.

#### Your turn

1. Create a \`Footer\` component that shows Chop Corner's phone number and use it in \`App\`.
2. Move \`Footer\` into its own file, \`src/Footer.jsx\`, with a default export, and import it.
3. Create \`src/money.js\` with a named export \`formatNaira\`, and import it in \`App.jsx\`.
4. Try naming a component with a lower-case letter and see what happens.

#### Official pages

- [React: Your first component](https://react.dev/learn/your-first-component)
- [React: Importing and exporting components](https://react.dev/learn/importing-and-exporting-components)
- [React: Keeping components pure](https://react.dev/learn/keeping-components-pure)`,
          lecture_notes: `#### Key points
- A component is a function whose name starts with a capital letter and returns JSX; use it like a tag: \`<Header />\`.
- Components can be reused and can show other components, forming a component tree.
- Define components at the top level of a file, never inside another component.
- Put each component in its own file; use \`export default\` and import without braces, or named exports with braces.
- Components should be pure: the same inputs give the same output, with no changes to outside variables.

#### Words to know
- **Component tree:** how components contain other components, from App at the top downwards.
- **Default export:** the single main thing a file exports, imported without braces.
- **Named export:** one of possibly several exports, imported with braces and its exact name.
- **Pure function:** a function that always gives the same output for the same input and changes nothing outside itself.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_02_02',
          section_id: 'sec_rfb_02',
          title: '2.2 Props: passing data to components',
          type: 'article',
          summary: 'Passing and reading props, defaults, objects as props, children and composition, and why props are read-only.',
          implementation_tip: 'Numbers and other values go in curly braces, not quotes.',
          content: `### Props: passing data to components

A \`MenuItem\` card that always says *Jollof rice, ₦1,500* isn't much use: you need one card per dish. **Props** let a parent component pass information to a child, just like arguments to a function. In this lesson you'll pass, read and use props, including the special \`children\` prop.

#### 1. Passing and reading props

\`\`\`jsx
function MenuItem({ name, price }) {
  return (
    <div className="menu-item">
      <h3>{name}</h3>
      <p>₦{price.toLocaleString('en-NG')}</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <MenuItem name="Jollof rice" price={1500} />
      <MenuItem name="Chicken" price={2000} />
    </>
  );
}
\`\`\`

The page shows two cards: **Jollof rice** with *₦1,500*, and **Chicken** with *₦2,000*.

- **Passing:** write props like HTML attributes. Text can go in quotes (\`name="Jollof rice"\`); anything else, such as numbers, arrays, objects or functions, goes in curly braces (\`price={1500}\`).
- **Reading:** React collects all the props into one object and passes it as the component's first argument. Writing \`{ name, price }\` in the brackets **destructures** that object, pulling out the values you need.

![Examples of passing different kinds of prop values: text in quotes, a number in curly braces, an object, a function and children between the tags.](/lesson-images/react-for-beginners/prop-values.svg)

![Props flow down: App passes name and price to each MenuItem, and each card shows the values it receives.](/lesson-images/react-for-beginners/props-flow.svg)

A common mistake is \`price="1500"\` in quotes: that passes the **text** \`"1500"\`, not a number, so \`price.toLocaleString\` won't add separators and sums like \`price * 2\` give surprising results. Numbers go in curly braces.

#### 2. Default values

If a prop might be missing, give it a default value in the destructuring:

\`\`\`jsx
function MenuItem({ name, price, category = 'Mains' }) {
  return <p>{name} ({category}): ₦{price}</p>;
}

export default function App() {
  return (
    <>
      <MenuItem name="Jollof rice" price={1500} />
      <MenuItem name="Zobo" price={400} category="Drinks" />
    </>
  );
}
\`\`\`

The page shows *Jollof rice (Mains): ₦1500* and *Zobo (Drinks): ₦400*. The default is only used when the prop isn't passed.

#### 3. Passing an object

When a dish has many details, pass the whole object as one prop:

\`\`\`jsx
function MenuItem({ dish }) {
  return <p>{dish.name}: ₦{dish.price.toLocaleString('en-NG')}</p>;
}

const special = { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' };

export default function App() {
  return <MenuItem dish={special} />;
}
\`\`\`

The page shows *Jollof rice: ₦1,500*. Both styles are fine; choose whichever keeps your code clear.

#### 4. The children prop

Anything you put **between** a component's opening and closing tags arrives as a special prop called \`children\`. This lets you build wrapper components, such as a card with a border, that can hold anything:

\`\`\`jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card title="Today’s special">
      <p>Jollof rice with chicken</p>
      <p>Only ₦3,500</p>
    </Card>
  );
}
\`\`\`

The page shows a card with the heading **Today’s special** and the two paragraphs inside it. The same \`Card\` can wrap the basket, the order form or anything else. Building pages by nesting components like this is called **composition**.

![The children prop: the content written between the Card tags is passed in as children and shown inside the card.](/lesson-images/react-for-beginners/children-prop.svg)

#### 5. Props are read-only

A component **must never change its own props**. Writing \`price = price * 2\` inside \`MenuItem\` breaks React's rules, because the parent owns that data. If something needs to change over time, such as how many plates the customer chose, that's **state**, which you'll meet in Module 4.

#### 6. Passing functions as props

Props can also be functions. This is how a child tells its parent that something happened, such as "the customer clicked Add":

\`\`\`jsx
function AddButton({ onAdd }) {
  return <button onClick={onAdd}>Add to basket</button>;
}
\`\`\`

The parent decides what \`onAdd\` does; the button just calls it. You'll use this pattern a lot from Module 4 onwards. By convention, these props are named \`onSomething\`.

#### A real example

Tolu turns the hard-coded menu card into \`MenuItem({ dish })\` and shows five cards by passing a different dish to each. A card shows *₦1500* without a comma, and Tolu spots the cause: one dish had \`price="1500"\` in quotes. Curly braces fix it.

#### Your turn

1. Create a \`MenuItem\` component that takes \`name\` and \`price\` props, and show three dishes.
2. Add a \`category\` prop with the default \`'Mains'\`.
3. Create a \`Card\` component that uses \`children\`, and wrap two of your menu items in it.
4. Pass a price in quotes by mistake and see what changes.

#### Official pages

- [React: Passing props to a component](https://react.dev/learn/passing-props-to-a-component)
- [React: Thinking in React](https://react.dev/learn/thinking-in-react): how to split a design into components`,
          lecture_notes: `#### Key points
- Pass props like attributes: text in quotes, everything else in curly braces, such as \`price={1500}\`.
- A component receives all its props as one object; destructure what you need: \`function MenuItem({ name, price })\`.
- Give defaults in the destructuring: \`{ category = 'Mains' }\`.
- Content between a component’s tags arrives as the \`children\` prop, which enables composition.
- Props are read-only; data that changes over time belongs in state. Functions can be passed as props, usually named \`onSomething\`.

#### Words to know
- **Props:** the values a parent passes to a child component.
- **Destructuring:** pulling values out of an object into variables, such as \`{ name, price }\`.
- **children:** the special prop holding whatever is between a component’s opening and closing tags.
- **Composition:** building interfaces by putting components inside other components.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_02_03',
          section_id: 'sec_rfb_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of components and props.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_06',
              lesson_id: 'les_rfb_02_03',
              question: 'Why must a component’s name start with a capital letter?',
              options: [
                'So the browser loads it faster than lower-case components',
                'So it can be exported and imported from another file',
                'So React can tell it apart from an HTML tag',
                'Because every JavaScript function must start with a capital',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_07',
              lesson_id: 'les_rfb_02_03',
              question: 'How do you import a component exported with export default from Header.jsx?',
              options: [
                'import Header from \'./Header.jsx\';',
                'include Header from \'./Header.jsx\';',
                'import { Header } from \'./Header.jsx\';',
                'import default from \'./Header.jsx\';',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_08',
              lesson_id: 'les_rfb_02_03',
              question: '<MenuItem price="1500" /> passes the price as what?',
              options: [
                'An error, because props cannot use quotes',
                'Nothing: quotes are ignored in JSX',
                'The number 1500, because React converts it automatically',
                'The text "1500", not a number',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_09',
              lesson_id: 'les_rfb_02_03',
              question: 'What does the children prop contain?',
              options: [
                'A list of every child component anywhere in the whole app',
                'The component’s state and all of its saved values',
                'The names of the files it imports',
                'Whatever is written between the component’s tags',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_10',
              lesson_id: 'les_rfb_02_03',
              question: 'A child component needs to change a value it received as a prop. What is the right approach?',
              options: [
                'Rename the prop and change it',
                'Keep the value in state in the parent and pass down a function',
                'Change the prop directly inside the child, then re-render the child by hand',
                'Copy the prop into a global variable outside React and change that instead',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_03',
      course_id: 'crs_react_beginners_56',
      title: 'Module 3: Lists and conditions',
      position: 4,
      lessons: [
        {
          id: 'les_rfb_03_01',
          section_id: 'sec_rfb_03',
          title: '3.1 Showing content conditionally',
          type: 'article',
          summary: 'if and early returns, the ternary operator, &&, the zero trap, returning null and readable conditions.',
          implementation_tip: 'Write count > 0 &&, never count &&.',
          content: `### Showing content conditionally

Chop Corner's app needs to show different things in different situations: a *Sold out* label on some dishes, a *Free delivery* message only for big orders, and *Your basket is empty* when there's nothing in it. In this lesson you'll learn the ways to show content only when a condition is true.

#### 1. if statements with early returns

Because components are functions, you can use a normal \`if\` statement before the \`return\`:

\`\`\`jsx
function BasketSummary({ count }) {
  if (count === 0) {
    return <p>Your basket is empty.</p>;
  }
  return <p>You have {count} items in your basket.</p>;
}

export default function App() {
  return (
    <>
      <BasketSummary count={0} />
      <BasketSummary count={3} />
    </>
  );
}
\`\`\`

The page shows *Your basket is empty.* then *You have 3 items in your basket.* This is clearest when the whole component looks different in each case.

#### 2. The ternary operator: one thing or another

Inside JSX you can't use \`if\`, but you can use the **ternary operator**, \`condition ? valueIfTrue : valueIfFalse\`:

\`\`\`jsx
function MenuItem({ name, available }) {
  return (
    <p>
      {name}: {available ? 'Available' : 'Sold out'}
    </p>
  );
}

export default function App() {
  return (
    <>
      <MenuItem name="Jollof rice" available={true} />
      <MenuItem name="Chicken" available={false} />
    </>
  );
}
\`\`\`

The page shows *Jollof rice: Available* and *Chicken: Sold out*. A ternary can return JSX too, such as \`{available ? <button>Add</button> : <span>Sold out</span>}\`.

#### 3. The && operator: something or nothing

When you want to show something **or nothing**, use \`&&\`. If the left side is true, React shows the right side; if it's false, React shows nothing.

\`\`\`jsx
function DeliveryNote({ subtotal }) {
  return (
    <div>
      <p>Subtotal: ₦{subtotal.toLocaleString('en-NG')}</p>
      {subtotal >= 10000 && <p>You get free delivery!</p>}
    </div>
  );
}

export default function App() {
  return (
    <>
      <DeliveryNote subtotal={10000} />
      <DeliveryNote subtotal={3400} />
    </>
  );
}
\`\`\`

The first note shows *Subtotal: ₦10,000* and *You get free delivery!*; the second only shows *Subtotal: ₦3,400*. Chop Corner's rule is "free delivery for orders of ₦10,000 or more", so the comparison is \`>=\` and an order of exactly ₦10,000 qualifies.

![Choosing how to show content conditionally: if with an early return when the whole component changes, a ternary for one thing or another, and && for something or nothing.](/lesson-images/react-for-beginners/conditional-choices.svg)

#### 4. The && trap with zero

There's one common trap. React shows nothing for \`false\`, \`null\` and \`undefined\`, **but it does show the number \`0\`.** So this is wrong:

\`\`\`jsx
function BasketBadge({ count }) {
  return <div>{count && <span>{count} items</span>}</div>;
}
\`\`\`

With \`count\` of 0, the left side is \`0\`, which is falsy, so \`&&\` returns \`0\`, and React shows a stray **0** on the page. Fix it by making the left side a real true or false:

\`\`\`jsx
function BasketBadge({ count }) {
  return <div>{count > 0 && <span>{count} items</span>}</div>;
}
\`\`\`

![The zero trap: count && shows a stray 0 when count is zero; count > 0 && shows nothing, as intended.](/lesson-images/react-for-beginners/zero-trap.svg)

#### 5. Returning null

A component can return \`null\` to show nothing at all:

\`\`\`jsx
function PromoBanner({ show }) {
  if (!show) {
    return null;
  }
  return <p className="promo">Free zobo with every order today!</p>;
}
\`\`\`

Use this sparingly: often it's clearer for the parent to decide whether to show the component at all, with \`{showPromo && <PromoBanner />}\`.

#### 6. Keep conditions readable

When conditions get complicated, work out the result in a variable before the \`return\`, and keep the JSX simple:

\`\`\`jsx
function DeliveryLine({ subtotal, isMember }) {
  const free = subtotal >= 10000 || isMember;
  const label = free ? 'Free' : '₦800';
  return <p>Delivery: {label}</p>;
}

export default function App() {
  return (
    <>
      <DeliveryLine subtotal={9600} isMember={false} />
      <DeliveryLine subtotal={9600} isMember={true} />
    </>
  );
}
\`\`\`

The page shows *Delivery: ₦800* and then *Delivery: Free*, because loyalty members always get free delivery.

#### A real example

Tolu adds a free-delivery message with \`{subtotal >= 10000 && ...}\` and a basket badge with \`{count && ...}\`. Testing with an empty basket, they see a lonely **0** in the header. Remembering the zero trap, they change it to \`count > 0 &&\` and the stray zero disappears.

#### Your turn

1. Write a \`Greeting\` component that shows *Good morning* if a \`hour\` prop is less than 12, and *Good afternoon* otherwise.
2. Add a *Sold out* label with a ternary to a \`MenuItem\`.
3. Show a free-delivery message with \`&&\`, and test it with ₦9,999, ₦10,000 and ₦10,001.
4. Recreate the zero trap, then fix it.

#### Official pages

- [React: Conditional rendering](https://react.dev/learn/conditional-rendering)`,
          lecture_notes: `#### Key points
- Use \`if\` with an early \`return\` when the whole component looks different.
- Use the ternary \`a ? b : c\` inside JSX for one thing or another, and \`a && b\` for something or nothing.
- React shows nothing for \`false\`, \`null\` and \`undefined\`, but it shows \`0\`: write \`count > 0 &&\`, not \`count &&\`.
- A component can return \`null\` to show nothing.
- Work out complicated conditions in variables before the \`return\` to keep JSX readable.

#### Words to know
- **Conditional rendering:** showing different content depending on a condition.
- **Ternary operator:** \`condition ? valueIfTrue : valueIfFalse\`.
- **Falsy:** a value treated as false, such as \`0\`, \`''\`, \`null\` or \`undefined\`.
- **Early return:** returning from a function before the end when a condition is met.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_03_02',
          section_id: 'sec_rfb_03',
          title: '3.2 Rendering lists with keys',
          type: 'article',
          summary: 'map to JSX, choosing keys, mapping to components, filter then map, empty lists and sorting safely.',
          implementation_tip: 'Use an id from your data as the key, not the array index.',
          content: `### Rendering lists with keys

Chop Corner's menu has five dishes, and the owner adds more each month. Writing one \`<MenuItem />\` per dish by hand would mean changing code every time the menu changes. Instead, you keep the menu as data and turn it into components with \`map\`. In this lesson you'll render lists, give each item a **key**, and combine \`filter\` with \`map\`.

#### 1. From an array to a list with map

You met the array method \`map\` in JavaScript Fundamentals: it turns each item into something new. In React, you use it to turn each item into JSX:

\`\`\`jsx
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

export default function App() {
  return (
    <ul>
      {menu.map((dish) => (
        <li key={dish.id}>
          {dish.name}: ₦{dish.price.toLocaleString('en-NG')}
        </li>
      ))}
    </ul>
  );
}
\`\`\`

The page shows a list of five lines, from *Jollof rice: ₦1,500* to *Zobo: ₦400*. Add a sixth dish to the array and a sixth line appears, with no other changes.

![map turns each dish object in the menu array into a list item, one after another, to build the list on the page.](/lesson-images/react-for-beginners/map-to-list.svg)

Notice the brackets: \`(dish) => ( ... )\` with round brackets returns the JSX straight away. If you use curly braces, \`(dish) => { ... }\`, you must write \`return\`, or nothing appears. That's one of the most common beginner bugs.

#### 2. Keys: telling items apart

Every item in a list needs a \`key\` prop that's **unique among its siblings** and **stays the same** for that item. If you forget it, React warns you in the console: *Each child in a list should have a unique "key" prop.*

Why does React care? When the list changes, such as a dish being removed or the order changing, React compares the new list with the old one to decide what to update. The key is how it knows which item is which. With good keys, React updates only what changed and keeps each item's state with the right item.

![Why keys matter: with stable ids, React moves the right items when the list is re-ordered; with array indexes as keys, items can be mixed up and keep the wrong state.](/lesson-images/react-for-beginners/keys-matter.svg)

**Where do keys come from?**

![Where keys come from: ids from a database or server, ids you create with crypto.randomUUID() for new items, the index only for fixed lists, and never Math.random() while rendering.](/lesson-images/react-for-beginners/key-sources.svg)

- **Data from a database or server** usually has an id: use it (\`key={dish.id}\`).
- **Data you create in the app**, such as a new basket line, needs an id when you create it. \`crypto.randomUUID()\` gives a random, unique id in modern browsers.
- **Avoid the array index** (\`key={index}\`) if the list can be re-ordered, filtered or have items removed. It's acceptable only for a fixed list that never changes.
- **Never generate keys while rendering**, such as \`key={Math.random()}\`. A new key every time makes React throw away and rebuild every item.

The key goes on the **outermost element returned by \`map\`**. If you map to a \`MenuItem\` component, the key goes on \`<MenuItem key={dish.id} ... />\`, not inside the component. Keys aren't passed to your component as a prop; if the component needs the id, pass it separately.

#### 3. Mapping to components

\`\`\`jsx
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

function MenuItem({ dish }) {
  return (
    <div className="menu-item">
      <h3>{dish.name}</h3>
      <p>₦{dish.price.toLocaleString('en-NG')}</p>
    </div>
  );
}

export default function App() {
  return (
    <section>
      <h2>Menu</h2>
      {menu.map((dish) => (
        <MenuItem key={dish.id} dish={dish} />
      ))}
    </section>
  );
}
\`\`\`

The page shows the heading **Menu** and five cards, one per dish.

#### 4. filter, then map

To show only some items, \`filter\` first, then \`map\` what's left. Here's the menu showing only drinks and sides:

\`\`\`jsx
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

export default function App() {
  const extras = menu.filter((dish) => dish.category !== 'Mains');
  return (
    <ul>
      {extras.map((dish) => (
        <li key={dish.id}>{dish.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

The page shows two lines: *Dodo* and *Zobo*. In Module 4 you'll let the customer choose the category with buttons.

![filter keeps the dishes that pass a test, then map turns the remaining dishes into list items.](/lesson-images/react-for-beginners/filter-then-map.svg)

#### 5. Empty lists

Always think about what happens when the list is empty. A blank space confuses people; a message helps:

\`\`\`jsx
function DishList({ dishes }) {
  if (dishes.length === 0) {
    return <p>No dishes match your choice.</p>;
  }
  return (
    <ul>
      {dishes.map((dish) => (
        <li key={dish.id}>{dish.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

#### 6. Sorting without changing the original

\`sort\` changes the array it's called on, which would change your data while rendering and break the "pure components" rule. Copy first with the spread operator:

\`\`\`jsx
const cheapestFirst = [...menu].sort((a, b) => a.price - b.price);
\`\`\`

Modern browsers also have \`toSorted\`, which returns a sorted copy: \`menu.toSorted((a, b) => a.price - b.price)\`.

#### A real example

Tolu replaces five hand-written cards with \`menu.map\`. The console shows the key warning, so they add \`key={dish.id}\`. Later, the owner adds *Moi moi* to the menu array, and it appears on the page without Tolu touching any components.

#### Your turn

1. Render the Chop Corner menu as a list with \`map\` and \`key={dish.id}\`.
2. Remove the key and read the warning in the console. Then put it back.
3. Show only dishes under ₦1,000 with \`filter\` and \`map\`.
4. Show *No dishes match your choice.* when the filtered list is empty.

#### Official pages

- [React: Rendering lists](https://react.dev/learn/rendering-lists)
- [React: Keeping components pure](https://react.dev/learn/keeping-components-pure): why not to change data while rendering`,
          lecture_notes: `#### Key points
- Turn arrays into JSX with \`map\`; round brackets after \`=>\` return the JSX, curly braces need \`return\`.
- Every list item needs a \`key\` that is unique among its siblings and stays the same, usually an id from your data.
- Avoid the array index as a key if the list can change; never use \`Math.random()\` as a key.
- Put the key on the outermost element returned by \`map\`; it isn’t passed to your component as a prop.
- \`filter\` first, then \`map\`; show a message for empty lists; copy before sorting.

#### Words to know
- **map:** an array method that turns each item into something new.
- **Key:** a special prop that lets React tell list items apart between updates.
- **Sibling:** an element at the same level in a list as another element.
- **Spread operator:** \`...\`, used here to copy an array: \`[...menu]\`.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_03_03',
          section_id: 'sec_rfb_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of lists and conditions.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_11',
              lesson_id: 'les_rfb_03_03',
              question: 'count is 0. What does {count && <span>{count} items</span>} show?',
              options: [
                'A stray 0 on the page',
                'Nothing at all, because 0 is treated as false',
                'An error message about using numbers in JSX',
                '0 items, because the span is still shown',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_12',
              lesson_id: 'les_rfb_03_03',
              question: 'Which is the best key for a list of dishes loaded from a database?',
              options: [
                'Each dish’s id from the database',
                'A new Math.random() number each time it renders',
                'The dish’s price',
                'The position of the dish in the array (its index)',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_13',
              lesson_id: 'les_rfb_03_03',
              question: 'What does available ? "Available" : "Sold out" show when available is false?',
              options: [
                'Available',
                'Sold out',
                'Nothing',
                'false',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_14',
              lesson_id: 'les_rfb_03_03',
              question: 'A list renders nothing. The code is menu.map((dish) => { <li key={dish.id}>{dish.name}</li> }). Why?',
              options: [
                'map does not work inside JSX, so the list must be built with a for loop',
                'The key is in the wrong place and must go on the surrounding ul',
                'li elements need a className',
                'With curly braces, the arrow function needs return',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_15',
              lesson_id: 'les_rfb_03_03',
              question: 'Why copy an array before sorting it inside a component?',
              options: [
                'React cannot show an array that has been sorted in place on the screen at all',
                'Copying removes duplicate items before sorting them',
                'sort changes the original array, which components must not do while rendering',
                'Copies sort faster than the original array does',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_04',
      course_id: 'crs_react_beginners_56',
      title: 'Module 4: Events and state',
      position: 5,
      lessons: [
        {
          id: 'les_rfb_04_01',
          section_id: 'sec_rfb_04',
          title: '4.1 Responding to events',
          type: 'article',
          summary: 'Event handlers, passing versus calling, the event object, why normal variables don’t work, and your first useState.',
          implementation_tip: 'Pass the function: onClick={handleClick}, or wrap it: onClick={() => add(id)}.',
          content: `### Responding to events

Until now, Chop Corner's app has only shown information. Real apps respond to people: a click adds a dish to the basket, typing fills in a form. In this lesson you'll handle **events** in React, and discover why an ordinary variable can't make the page change, which leads to **state**.

#### 1. Event handlers

An **event handler** is a function React calls when something happens, such as a click. You pass it to an element with a prop like \`onClick\`:

\`\`\`jsx
export default function App() {
  function handleClick() {
    console.log('Jollof rice added');
  }

  return <button onClick={handleClick}>Add jollof rice</button>;
}
\`\`\`

Click the button and *Jollof rice added* appears in the browser's console. Notice:

- The prop name is camelCase: \`onClick\`, \`onChange\`, \`onSubmit\`, \`onMouseEnter\`.
- By convention, handlers are named \`handleSomething\`, and the props that receive them are named \`onSomething\`.

#### 2. Pass the function, don't call it

This is the most common event mistake:

![Passing a function versus calling it: onClick={handleClick} runs on click; onClick={handleClick()} runs straight away on every render.](/lesson-images/react-for-beginners/pass-vs-call.svg)

\`onClick={handleClick}\` hands React the function so it can call it **later**, on the click. \`onClick={handleClick()}\` calls it **now**, while React is drawing the component, and passes whatever it returns. To pass an argument, wrap the call in an arrow function:

\`\`\`jsx
export default function App() {
  function addDish(name) {
    console.log(name + ' added');
  }

  return (
    <>
      <button onClick={() => addDish('Dodo')}>Add dodo</button>
      <button onClick={() => addDish('Zobo')}>Add zobo</button>
    </>
  );
}
\`\`\`

#### 3. The event object

React passes an **event object** to your handler with details of what happened. The two things you'll use most:

- \`event.target\`: the element the event happened on. For inputs, \`event.target.value\` is what's been typed (Module 5).
- \`event.preventDefault()\`: stops the browser's default action, such as a form reloading the page when it's submitted.

\`\`\`jsx
export default function App() {
  function handleSubmit(event) {
    event.preventDefault();
    console.log('Order sent without reloading the page');
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Place order</button>
    </form>
  );
}
\`\`\`

#### 4. Why a normal variable doesn't work

Here's Tolu's first attempt at a plate counter:

\`\`\`jsx
export default function App() {
  let plates = 0;

  function handleAdd() {
    plates = plates + 1;
    console.log(plates);
  }

  return (
    <>
      <p>Plates: {plates}</p>
      <button onClick={handleAdd}>Add a plate</button>
    </>
  );
}
\`\`\`

Click the button and the console counts *1, 2, 3...*, but the page still shows **Plates: 0**. Two problems:

1. **Changing a normal variable doesn't tell React anything**, so React doesn't redraw the component.
2. **Even if it did, the variable would reset.** Every time React runs the component function, \`let plates = 0\` starts again from zero.

A component needs two things: a way to **remember** a value between draws, and a way to **tell React to draw again** when it changes. That's exactly what \`useState\` gives you.

#### 5. Your first state

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [plates, setPlates] = useState(0);

  return (
    <>
      <p>Plates: {plates}</p>
      <button onClick={() => setPlates(plates + 1)}>Add a plate</button>
    </>
  );
}
\`\`\`

Now each click adds one, and the page shows **Plates: 1**, **Plates: 2** and so on. \`useState(0)\` gives you two things in an array, which you destructure:

- \`plates\`: the **current value** (0 to start with).
- \`setPlates\`: a **setter function**. Calling it saves the new value and asks React to draw the component again.

![What happens on a click: the event handler runs, it calls the setter, React runs the component again with the new value, and the screen updates.](/lesson-images/react-for-beginners/event-to-render.svg)

React calls drawing a component **rendering**. Clicking doesn't change the page directly: it changes state, which causes a **re-render**, which updates the page. Module 4's next lesson looks at state in depth.

#### A real example

Tolu adds an *Add* button to each menu card. The first version uses \`onClick={addToBasket(dish.id)}\`, and every dish is added the moment the page loads, followed by a *Too many re-renders* error. Changing it to \`onClick={() => addToBasket(dish.id)}\` fixes both problems.

#### Your turn

1. Add a button that logs a message to the console when clicked.
2. Make two buttons that call the same function with different dish names.
3. Build the broken \`let plates\` counter, see that the page doesn't change, then fix it with \`useState\`.
4. Add a *Remove a plate* button that never goes below zero. (Hint: use a condition, or \`Math.max\`.)

#### Official pages

- [React: Responding to events](https://react.dev/learn/responding-to-events)
- [React: State, a component’s memory](https://react.dev/learn/state-a-components-memory)`,
          lecture_notes: `#### Key points
- Pass event handlers with props such as \`onClick\`, \`onChange\` and \`onSubmit\`.
- Pass the function (\`onClick={handleClick}\`), don’t call it; use an arrow function to pass arguments.
- The event object gives details such as \`event.target.value\`; \`event.preventDefault()\` stops a form reloading the page.
- Changing a normal variable doesn’t update the page, and it resets on every render.
- \`const [value, setValue] = useState(start)\` gives a remembered value and a setter that triggers a re-render.

#### Words to know
- **Event handler:** a function that runs when something happens, such as a click.
- **Event object:** information React passes to a handler about the event.
- **Render:** React running a component function to work out what to show.
- **State:** data a component remembers between renders; changing it updates the screen.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_04_02',
          section_id: 'sec_rfb_04',
          title: '4.2 State in depth: numbers, arrays and objects',
          type: 'article',
          summary: 'State as a snapshot, updater functions, never changing state directly, updating arrays and objects, and the rules of Hooks.',
          implementation_tip: 'Create a new array or object every time you update state.',
          content: `### State in depth: numbers, arrays and objects

You've seen \`useState\` count plates. Chop Corner's basket is harder: it's a list of dishes with quantities that change as the customer adds and removes things. In this lesson you'll learn how state updates really work, and how to update arrays and objects the React way.

#### 1. State is a snapshot

When React renders a component, the state value is **fixed for that render**, like a photo. Calling the setter doesn't change the variable you're holding; it schedules a new render with the new value.

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [plates, setPlates] = useState(0);

  function handleAddThree() {
    setPlates(plates + 1);
    setPlates(plates + 1);
    setPlates(plates + 1);
  }

  return (
    <>
      <p>Plates: {plates}</p>
      <button onClick={handleAddThree}>Add three plates</button>
    </>
  );
}
\`\`\`

Click once and the page shows **Plates: 1**, not 3. In this render \`plates\` is 0, so all three lines say "set it to 0 + 1".

#### 2. The updater function

When the new value depends on the old one, pass the setter a **function** that receives the latest value:

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [plates, setPlates] = useState(0);

  function handleAddThree() {
    setPlates((p) => p + 1);
    setPlates((p) => p + 1);
    setPlates((p) => p + 1);
  }

  return (
    <>
      <p>Plates: {plates}</p>
      <button onClick={handleAddThree}>Add three plates</button>
    </>
  );
}
\`\`\`

Now one click shows **Plates: 3**. React queues the three functions and runs them in order: 0 to 1, 1 to 2, 2 to 3.

![Why setPlates(plates + 1) three times adds only one, while the updater function setPlates(p => p + 1) adds three.](/lesson-images/react-for-beginners/state-snapshot.svg)

#### 3. Never change state directly

State must be treated as **read-only**. Don't write \`plates = 5\` or, for arrays and objects, \`basket.push(...)\` or \`dish.price = 0\`. React decides whether to re-render by checking if you gave it a **new** value; if you change the old one in place, React may not notice, and the screen goes out of date. Instead, always create a new value and pass it to the setter.

#### 4. Updating arrays

These patterns create a new array every time. Each item has an \`id\` so you can find it:

![How to update arrays in state without changing them: add with spread, remove with filter, change one item with map, and avoid push, splice and direct assignment.](/lesson-images/react-for-beginners/array-updates.svg)

Here's a basket with add and remove buttons:

\`\`\`jsx
import { useState } from 'react';

const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

export default function App() {
  const [basket, setBasket] = useState([]);

  function addDish(dish) {
    const found = basket.find((item) => item.id === dish.id);
    if (found) {
      setBasket(basket.map((item) => (item.id === dish.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setBasket([...basket, { id: dish.id, name: dish.name, qty: 1 }]);
    }
  }

  function removeDish(id) {
    setBasket(basket.filter((item) => item.id !== id));
  }

  return (
    <>
      {menu.map((dish) => (
        <button key={dish.id} onClick={() => addDish(dish)}>
          Add {dish.name}
        </button>
      ))}
      <ul>
        {basket.map((item) => (
          <li key={item.id}>
            {item.qty} x {item.name} <button onClick={() => removeDish(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

Click *Add Jollof rice* twice and *Add Zobo* once, and the basket shows *2 x Jollof rice* and *1 x Zobo*. Click *Remove* next to Zobo and only the jollof line is left.

#### 5. Updating objects

Objects work the same way: copy with the spread operator \`...\`, then overwrite the parts that change.

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [customer, setCustomer] = useState({ name: 'Ada', isMember: false });

  return (
    <>
      <p>
        {customer.name}: {customer.isMember ? 'loyalty member' : 'not a member'}
      </p>
      <button onClick={() => setCustomer({ ...customer, isMember: true })}>Join loyalty scheme</button>
    </>
  );
}
\`\`\`

After one click the page shows *Ada: loyalty member*. \`{ ...customer, isMember: true }\` copies every property, then replaces \`isMember\`. Writing \`customer.isMember = true\` would change the old object, and React might not update the screen.

#### 6. Each component has its own state

If you show \`<PlateCounter />\` twice, each copy has its own separate count. State belongs to that place in the component tree, not to the function. This is why two menu cards can each remember their own quantity.

#### 7. The rules of Hooks

Functions starting with \`use\`, such as \`useState\`, are called **Hooks**. They have two rules:

1. **Only call Hooks at the top level of a component**, never inside \`if\` statements, loops or nested functions. React matches each \`useState\` call to its value by the order they run in, so the order must be the same every render.
2. **Only call Hooks from React components** (or your own Hooks, which you'll meet in later courses).

#### A real example

Tolu's first basket used \`basket.push(newItem)\` followed by \`setBasket(basket)\`. Nothing appeared, because React received the same array and saw no change. Switching to \`setBasket([...basket, newItem])\` fixed it straight away.

#### Your turn

1. Build the snapshot example and confirm one click shows 1. Then switch to the updater function and confirm it shows 3.
2. Build the basket and add a *+* button that increases a line's quantity with \`map\`.
3. Add a *Clear basket* button that sets the basket to an empty array.
4. Show two separate \`PlateCounter\` components and check they count independently.

#### Official pages

- [React: State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [React: Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [React: Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
- [React: Updating objects in state](https://react.dev/learn/updating-objects-in-state)
- [React: Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)`,
          lecture_notes: `#### Key points
- State is a snapshot: within one render, the value doesn’t change after you call the setter.
- Use the updater function, \`setX((old) => ...)\`, when the new value depends on the old one.
- Never change state directly; always pass the setter a new value.
- Arrays: add with \`[...arr, item]\`, remove with \`filter\`, change one item with \`map\`. Objects: \`{ ...obj, key: value }\`.
- Each component copy has its own state. Call Hooks only at the top level of components.

#### Words to know
- **Snapshot:** the fixed state value for one render.
- **Updater function:** a function passed to a setter that receives the latest value and returns the next one.
- **Immutable update:** creating a new array or object instead of changing the old one.
- **Hook:** a special React function, starting with \`use\`, that gives components extra powers.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_04_03',
          section_id: 'sec_rfb_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of events and state.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_16',
              lesson_id: 'les_rfb_04_03',
              question: 'Which line correctly runs handleAdd when the button is clicked?',
              options: [
                '<button onclick="handleAdd">',
                '<button onClick={handleAdd()}>',
                '<button onClick={handleAdd}>',
                '<button click={handleAdd}>',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_17',
              lesson_id: 'les_rfb_04_03',
              question: 'A component uses let count = 0 and a button runs count = count + 1. Why does the page not change?',
              options: [
                'Changing a normal variable doesn’t trigger a re-render, and it resets',
                'The variable must be called state',
                'The button needs a className before React will listen for its clicks',
                'Numbers cannot be shown in JSX unless you convert them to text first',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_18',
              lesson_id: 'les_rfb_04_03',
              question: 'plates is 0. A handler calls setPlates(plates + 1) three times. What does the page show after one click?',
              options: [
                'Plates: 1',
                'An error',
                'Plates: 0',
                'Plates: 3',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_19',
              lesson_id: 'les_rfb_04_03',
              question: 'Which correctly adds newItem to a basket array in state?',
              options: [
                'basket = basket + newItem',
                'basket.push(newItem)',
                'setBasket(basket.push(newItem))',
                'setBasket([...basket, newItem])',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_20',
              lesson_id: 'les_rfb_04_03',
              question: 'Why must useState not be called inside an if statement?',
              options: [
                'useState only works when it is called inside a loop',
                'React relies on Hooks running in the same order every render',
                'if statements are never allowed anywhere inside a React component',
                'It makes the component load slowly on older phones and laptops',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_05',
      course_id: 'crs_react_beginners_56',
      title: 'Module 5: Forms and sharing state',
      position: 6,
      lessons: [
        {
          id: 'les_rfb_05_01',
          section_id: 'sec_rfb_05',
          title: '5.1 Forms and controlled inputs',
          type: 'article',
          summary: 'Controlled inputs, checkboxes, selects and number inputs, submitting with preventDefault, validation and labels.',
          implementation_tip: 'Give every controlled input both value and onChange.',
          content: `### Forms and controlled inputs

Chop Corner needs customers' names and phone numbers before it can send an order, and the owner wants the form to catch mistakes before they're sent. In this lesson you'll build forms where React is in charge of every input, and check what people type.

#### 1. Controlled inputs

A **controlled input** gets its value from state and tells React about every change:

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');

  return (
    <>
      <label htmlFor="name">Your name</label>
      <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
      <p>Hello, {name || 'friend'}!</p>
    </>
  );
}
\`\`\`

As you type *Ada*, the paragraph changes from *Hello, friend!* to *Hello, Ada!* letter by letter. The loop goes:

1. You type a letter.
2. \`onChange\` runs with the event; \`event.target.value\` is the new text.
3. \`setName\` saves it in state and React re-renders.
4. The input shows \`value={name}\`, the new text.

![The controlled input loop: typing triggers onChange, the handler saves the text in state, React re-renders, and the input shows the value from state.](/lesson-images/react-for-beginners/controlled-input.svg)

Because the text lives in state, you can use it anywhere: show it, check it, or clear the input by calling \`setName('')\`.

If you give an input \`value\` without \`onChange\`, React shows a warning and you can't type in it: the value is stuck. Always give a controlled input both.

#### 2. Different kinds of input

- **Text, email, phone and password inputs and \`<textarea>\`:** use \`value\` and \`onChange\`, reading \`event.target.value\`.
- **Checkboxes:** use \`checked\` (not \`value\`) and read \`event.target.checked\`, which is \`true\` or \`false\`.
- **\`<select>\` drop-downs:** put \`value\` and \`onChange\` on the \`<select>\` itself, not on the options.
- **Number inputs:** \`event.target.value\` is still **text**, such as \`"3"\`. Convert it with \`Number(...)\` before doing maths.

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [plates, setPlates] = useState(1);
  const [drink, setDrink] = useState('Zobo');
  const [isMember, setIsMember] = useState(false);

  return (
    <>
      <label>
        Plates: <input type="number" min="1" value={plates} onChange={(e) => setPlates(Number(e.target.value))} />
      </label>
      <label>
        Drink:{' '}
        <select value={drink} onChange={(e) => setDrink(e.target.value)}>
          <option>Zobo</option>
          <option>Chapman</option>
          <option>Water</option>
        </select>
      </label>
      <label>
        <input type="checkbox" checked={isMember} onChange={(e) => setIsMember(e.target.checked)} /> Loyalty member
      </label>
      <p>
        {plates} plates of jollof rice with {drink} cost ₦{(plates * 1500).toLocaleString('en-NG')}
        {isMember ? ', with free delivery' : ''}.
      </p>
    </>
  );
}
\`\`\`

At the start the page says *1 plates of jollof rice with Zobo cost ₦1,500.* Change plates to 4, choose Chapman and tick the box, and it says *4 plates of jollof rice with Chapman cost ₦6,000, with free delivery.* (Fixing "1 plates" is one of your tasks below.) \`{' '}\` adds a space that JSX would otherwise remove at the end of a line.

#### 3. Submitting a form

Handle the form's \`onSubmit\` event, not the button's click, so pressing Enter in an input also submits. Call \`event.preventDefault()\` first, or the browser reloads the page and your state is lost.

\`\`\`jsx
import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim() === '') {
      setError('Please enter your name.');
      return;
    }
    if (!/^0\\d{10}$/.test(phone.trim())) {
      setError('Please enter an 11-digit phone number starting with 0.');
      return;
    }
    setError('');
    setSent(true);
  }

  if (sent) {
    return <p>Thank you, {name.trim()}! We’ll call {phone.trim()} to confirm.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="phone">Phone</label>
      <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Send order</button>
    </form>
  );
}
\`\`\`

Submit with the name empty and *Please enter your name.* appears. Type *Ada* and the phone number *0801234567* (only 10 digits) and you get the phone message. With *08012345678* you see *Thank you, Ada! We’ll call 08012345678 to confirm.*

![The order form’s checks: an empty name, a phone number with the wrong number of digits, and a valid submission, with the message each one shows.](/lesson-images/react-for-beginners/form-checks.svg)

The phone check uses a **regular expression**, \`/^0\\d{10}$/\`: a pattern meaning "starts with 0, then exactly 10 more digits, then ends". \`role="alert"\` makes screen readers announce the error as soon as it appears.

#### 4. Checking in the browser is not enough

Checks in React give customers quick, friendly feedback, but anyone can get around them (for example with the browser's developer tools). When Chop Corner's orders go to a real server, **the server must check the data again** before trusting it. Front-end checks are for helpfulness; server checks are for safety.

#### 5. Labels and accessibility

Every input needs a label. Either link them with \`htmlFor\` and \`id\` (\`<label htmlFor="phone">\` and \`<input id="phone">\`), or put the input inside the label. Labels tell screen readers what each input is for, and clicking the label puts the cursor in the input, which helps everyone on small screens.

#### A real example

Tolu's first form forgot \`event.preventDefault()\`. Clicking *Send order* flashed the page and wiped everything typed. One line fixed it. Then a tester typed a name with a space at the end, and \`trim()\` stopped *Ada * looking odd in the thank-you message.

#### Your turn

1. Build the controlled name input and greeting.
2. Fix "1 plates": show "plate" when the number is 1 and "plates" otherwise.
3. Build the order form and test the three cases in the table above.
4. Add a delivery address field that must not be empty.

#### Official pages

- [React: <input>](https://react.dev/reference/react-dom/components/input): controlled inputs and every input type
- [React: Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state)`,
          lecture_notes: `#### Key points
- A controlled input takes \`value\` from state and updates state in \`onChange\` with \`event.target.value\`.
- Checkboxes use \`checked\` and \`event.target.checked\`; selects take \`value\` on the \`<select>\`; number inputs give text, so use \`Number()\`.
- Handle \`onSubmit\` on the form and call \`event.preventDefault()\` first.
- Check what people type and show clear error messages; \`trim()\` removes stray spaces.
- Browser checks help people; the server must check again. Give every input a label.

#### Words to know
- **Controlled input:** an input whose value comes from React state.
- **Validation:** checking that what someone typed is acceptable.
- **Regular expression:** a pattern for matching text, such as \`/^0\\d{10}$/\`.
- **Accessibility:** making apps usable by everyone, including people using screen readers.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_05_02',
          section_id: 'sec_rfb_05',
          title: '5.2 Sharing state between components',
          type: 'article',
          summary: 'Lifting state up, a single source of truth, calculating instead of storing, choosing where state lives, and context.',
          implementation_tip: 'If you can calculate it, don’t store it.',
          content: `### Sharing state between components

Chop Corner's menu and basket are separate components, but they need the same data: clicking *Add* in the menu must change the basket. In this lesson you'll learn how to share state by **lifting it up**, how to avoid storing the same thing twice, and how to decide where each piece of state should live.

#### 1. The problem: two components, one piece of data

If \`MenuList\` keeps the basket in its own state, \`Basket\` can't see it: state belongs to one component. And if each kept its own copy, the two copies would soon disagree.

#### 2. The solution: lift state up

Move the state to the **closest common parent**, here \`App\`, and pass it down:

- \`App\` owns \`basket\` and the functions that change it.
- \`MenuList\` receives a function prop, \`onAdd\`, and calls it when a button is clicked.
- \`Basket\` receives \`basket\` as a prop and shows it.

![Lifting state up: App holds the basket state, passes an onAdd function down to MenuList and the basket data down to Basket; a click in MenuList calls onAdd, which updates the state in App.](/lesson-images/react-for-beginners/lift-state.svg)

\`\`\`jsx
import { useState } from 'react';

const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

function MenuList({ onAdd }) {
  return (
    <ul>
      {menu.map((dish) => (
        <li key={dish.id}>
          {dish.name} <button onClick={() => onAdd(dish.id)}>Add</button>
        </li>
      ))}
    </ul>
  );
}

function Basket({ basket }) {
  const count = basket.reduce((sum, item) => sum + item.qty, 0);
  return <p>Basket: {count} items</p>;
}

export default function App() {
  const [basket, setBasket] = useState([]);

  function addDish(id) {
    setBasket((current) => {
      const found = current.find((item) => item.id === id);
      if (found) {
        return current.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...current, { id, qty: 1 }];
    });
  }

  return (
    <>
      <MenuList onAdd={addDish} />
      <Basket basket={basket} />
    </>
  );
}
\`\`\`

At first the page shows *Basket: 0 items*. Click *Add* next to Jollof rice twice and Zobo once and it shows *Basket: 3 items*. \`MenuList\` doesn't know how the basket works; it just reports clicks. \`App\` is the **single source of truth**.

#### 3. Don't store what you can work out

The basket's item count, subtotal and total can all be **calculated** from the basket. Don't keep them in state too:

![Storing a total in state as well as the basket means two values that can disagree; calculating the total from the basket during each render keeps one source of truth.](/lesson-images/react-for-beginners/derived-values.svg)

\`\`\`jsx
function getSubtotal(basket, menu) {
  return basket.reduce((sum, item) => {
    const dish = menu.find((d) => d.id === item.id);
    return sum + dish.price * item.qty;
  }, 0);
}
\`\`\`

Call it while rendering: \`const subtotal = getSubtotal(basket, menu);\`. For 2 jollof rice and 1 zobo, it returns 3400. React re-renders whenever the basket changes, so the subtotal is always right.

#### 4. Choosing where state lives

A few questions help you decide:

![Questions for deciding about state: does it change over time, can it be calculated from other data, and which components need it.](/lesson-images/react-for-beginners/state-questions.svg)

Notice that the basket stores \`{ id, qty }\`, not a copy of the whole dish. If the price changes in the menu, the basket uses the new price automatically, because there's only one copy of each dish.

#### 5. When props travel a long way

Sometimes a value is needed by components many levels down, and passing it through every level in between becomes tiring. This is called **prop drilling**. React's **context** feature lets a parent make a value available to everything below it. For a small app like Chop Corner, plain props are clearer; reach for context when you find yourself passing the same prop through three or more components that don't use it.

#### A real example

Tolu first kept the basket inside \`MenuList\`, then realised \`Basket\` and the order form couldn't see it. They moved \`useState\` up into \`App\`, passed \`onAdd\` to the menu and \`basket\` to the others, and deleted a separate \`total\` state that had been showing the wrong amount after removals.

#### Your turn

1. Build the lifted-basket example and check the count goes up as you click.
2. Add \`getSubtotal\` and show the subtotal in \`Basket\`, formatted with \`toLocaleString('en-NG')\`.
3. Add a *Remove* button in \`Basket\` that calls an \`onRemove\` function prop from \`App\`.
4. Look at your code: is anything stored in state that could be calculated? Remove it.

#### Official pages

- [React: Sharing state between components](https://react.dev/learn/sharing-state-between-components)
- [React: Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [React: Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
- [React: Thinking in React](https://react.dev/learn/thinking-in-react)`,
          lecture_notes: `#### Key points
- When two components need the same state, move it to their closest common parent ("lift it up").
- Pass data down as props and pass functions down so children can ask for changes.
- Keep one source of truth; calculate totals and counts while rendering instead of storing them.
- Store ids, such as \`{ id, qty }\`, rather than copies of objects.
- Context avoids passing a prop through many levels, but plain props are clearer in small apps.

#### Words to know
- **Lifting state up:** moving state to a parent so several children can use it.
- **Single source of truth:** keeping each piece of data in exactly one place.
- **Derived value:** a value calculated from state or props, such as a total.
- **Prop drilling:** passing a prop through components that don’t use it, to reach one that does.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_05_03',
          section_id: 'sec_rfb_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of forms and sharing state.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_21',
              lesson_id: 'les_rfb_05_03',
              question: 'A text input has value={name} but no onChange. What happens?',
              options: [
                'It works normally, because React adds the handler for you behind the scenes',
                'The input disappears from the page until onChange is added',
                'React warns you and you can’t type in it',
                'React adds an onChange for you',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_22',
              lesson_id: 'les_rfb_05_03',
              question: 'How do you read whether a checkbox is ticked in its onChange handler?',
              options: [
                'event.target.checked',
                'event.checked',
                'event.target.value, which is "on" or "off"',
                'event.target.ticked',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_23',
              lesson_id: 'les_rfb_05_03',
              question: 'Why call event.preventDefault() in a form’s onSubmit handler?',
              options: [
                'To send the form’s data to the server in the background',
                'To clear every input',
                'To check every input in the form for mistakes before it is sent',
                'To stop the browser reloading the page and losing state',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_24',
              lesson_id: 'les_rfb_05_03',
              question: 'MenuList and Basket both need the basket. Where should the basket state live?',
              options: [
                'In MenuList, then copied into Basket whenever the basket changes',
                'In their closest common parent, such as App',
                'In a separate copy in each component, kept in step by hand',
                'In a global variable outside React',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_25',
              lesson_id: 'les_rfb_05_03',
              question: 'Should the basket total be stored in its own state?',
              options: [
                'No: calculate it from the basket each render',
                'Yes, and keep it up to date with a useEffect that watches the basket',
                'Yes: every number that appears on the screen needs its own state',
                'Only if the basket is empty',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_06',
      course_id: 'crs_react_beginners_56',
      title: 'Module 6: Effects and shipping',
      position: 7,
      lessons: [
        {
          id: 'les_rfb_06_01',
          section_id: 'sec_rfb_06',
          title: '6.1 Effects: loading and saving data',
          type: 'article',
          summary: 'What effects are, dependency arrays, saving to localStorage, loading with fetch, cleanup, StrictMode and when not to use effects.',
          implementation_tip: 'List every value the effect uses in its dependency array.',
          content: `### Effects: loading and saving data

Chop Corner's owner wants two things: the menu should come from a file the team can update without touching code, and a customer's basket should still be there if they close the tab and come back. Both mean talking to something **outside React**: the network and the browser's storage. That's what **effects** are for.

#### 1. What an effect is

Most code in a component works out what to show. Event handlers respond to things the user does. **Effects** are for the rest: keeping a component **in sync with something outside React**, such as loading data, saving to storage, setting the page title or starting a timer. Effects run **after** React has updated the screen.

\`\`\`jsx
import { useEffect, useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = count === 0 ? 'Chop Corner' : \`Chop Corner (\${count})\`;
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Add to basket ({count})</button>;
}
\`\`\`

After two clicks, the browser tab says *Chop Corner (2)*. The page title is outside React's control, so an effect keeps it in step with \`count\`.

#### 2. The dependency array

The second argument to \`useEffect\`, the **dependency array**, says when the effect should run again:

![The dependency array controls when an effect runs: an empty array runs once after the first render, an array with values runs when they change, and no array runs after every render.](/lesson-images/react-for-beginners/dependencies.svg)

List **every** prop or state value the effect uses. If you leave one out, the effect works with an old value. The Vite template includes a code checker (ESLint) that warns you about missing dependencies; take its warnings seriously.

#### 3. Saving the basket in the browser

\`localStorage\` (from JavaScript Fundamentals) stores text in the browser, and it survives closing the tab. Save the basket whenever it changes, and load it once at the start:

\`\`\`jsx
import { useEffect, useState } from 'react';

function loadBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem('chop-corner-basket'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [basket, setBasket] = useState(loadBasket);

  useEffect(() => {
    try {
      localStorage.setItem('chop-corner-basket', JSON.stringify(basket));
    } catch {
      // If saving fails (for example, storage is turned off), the app still works.
    }
  }, [basket]);

  return (
    <>
      <p>Items saved: {basket.length}</p>
      <button onClick={() => setBasket([...basket, { id: 1, qty: 1 }])}>Add jollof rice</button>
    </>
  );
}
\`\`\`

Click the button twice, reload the page, and it still says *Items saved: 2*.

Two details matter:

- \`useState(loadBasket)\` passes the function itself, not \`loadBasket()\`. React calls it **only for the first render**, instead of reading storage every time the component renders. This is called a **lazy initial value**.
- **Both** reading and saving are wrapped in \`try...catch\`. Some browsers block storage (for example in some private-browsing modes and inside some preview tools), and saved text might not be valid JSON. The app should keep working either way.

#### 4. Loading data with fetch

Put the menu in \`public/menu.json\` (files in \`public\` are served as they are, at \`/menu.json\`). Then load it in an effect:

\`\`\`jsx
import { useEffect, useState } from 'react';

export default function App() {
  const [menu, setMenu] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let ignore = false;

    async function loadMenu() {
      try {
        const response = await fetch('/menu.json');
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        const data = await response.json();
        if (!ignore) {
          setMenu(data);
          setStatus('ready');
        }
      } catch {
        if (!ignore) {
          setStatus('error');
        }
      }
    }

    loadMenu();
    return () => {
      ignore = true;
    };
  }, []);

  if (status === 'loading') {
    return <p>Loading the menu…</p>;
  }
  if (status === 'error') {
    return <p>Sorry, we couldn’t load the menu. Please try again.</p>;
  }
  return (
    <ul>
      {menu.map((dish) => (
        <li key={dish.id}>{dish.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

![The three states of loading data: loading while the request is on its way, then either ready with the menu or an error message if it fails.](/lesson-images/react-for-beginners/fetch-states.svg)

The page first shows *Loading the menu…*, then the list of dishes, or the error message if the file is missing or the network fails. Always design all three states: people on slow connections see "loading" for a while, and networks do fail.

**Why \`ignore\`?** The function returned from an effect is its **cleanup**. React runs it before running the effect again and when the component disappears. If the component goes away before the data arrives, \`ignore\` becomes \`true\` and the late answer is thrown away instead of updating a component that's gone.

#### 5. Why effects run twice in development

With \`StrictMode\` (which the Vite template turns on), React runs every effect, its cleanup and the effect again when a component first appears, **in development only**. This is on purpose: it reveals effects that don't clean up properly. With the \`ignore\` flag, the first request's answer is ignored and everything works. Your published app runs effects once.

![The order of events for an effect: React renders, the screen updates, the effect runs; when dependencies change, cleanup runs, then the effect runs again; in development StrictMode runs effect, cleanup and effect at the start.](/lesson-images/react-for-beginners/effect-timeline.svg)

#### 6. You might not need an effect

Effects are for the outside world. Two common mistakes:

- **Calculating values in an effect.** Don't use an effect plus extra state to keep a total up to date; calculate it while rendering (Module 5).
- **Responding to a user's action in an effect.** If something should happen because the customer clicked *Place order*, do it in the click or submit handler, not in an effect that watches state.

A useful test: *"Does this code run because the component appeared or because of data changing (effect), or because the user did something (event handler)?"*

#### A real example

Tolu loads the menu from \`menu.json\` and it works on their computer. A tester on a slow phone connection sees a blank page for three seconds, so Tolu adds the loading message. Later the file is renamed by mistake, and instead of a crash customers see a polite error, which tells the team exactly where to look.

#### Your turn

1. Make the page title show the basket count with an effect.
2. Save and load the basket with \`localStorage\`, then reload the page to check it's still there.
3. Create \`public/menu.json\` with the five dishes and load it with \`fetch\`. Rename the file to test the error message.
4. Find one place in your code where an effect could be replaced by a calculation or an event handler.

#### Official pages

- [React: Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [React: You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [React: useEffect](https://react.dev/reference/react/useEffect)
- [React: <StrictMode>](https://react.dev/reference/react/StrictMode): why effects run twice in development`,
          lecture_notes: `#### Key points
- Effects keep a component in sync with something outside React; they run after the screen updates.
- The dependency array controls when an effect runs: \`[]\` once, \`[value]\` when it changes; list every value the effect uses.
- Load from \`localStorage\` with a lazy initial value, \`useState(loadBasket)\`, and wrap storage in \`try...catch\`.
- When fetching, check \`response.ok\`, show loading and error states, and use a cleanup with an \`ignore\` flag.
- StrictMode runs effects twice in development only. Don’t use effects for calculations or for responding to clicks.

#### Words to know
- **Effect:** code that synchronises a component with an outside system.
- **Dependency array:** the list of values that decides when an effect runs again.
- **Cleanup function:** the function an effect returns, run before the effect re-runs and when the component is removed.
- **Lazy initial value:** a function passed to \`useState\` that React calls only for the first render.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_06_02',
          section_id: 'sec_rfb_06',
          title: '6.2 Debugging, publishing and coding with AI',
          type: 'article',
          summary: 'React DevTools, a debugging routine, common errors, building and publishing for free, secrets and using AI safely.',
          implementation_tip: 'Check props and state in React DevTools before changing code.',
          content: `### Debugging, publishing and coding with AI

Tolu's app works on their computer. Now it needs to work for customers: bugs found and fixed, the app built and put online, and AI used safely along the way. In this lesson you'll learn a debugging routine for React, the errors you'll meet most often, how to publish a Vite app for free, and how to work with AI coding assistants.

#### 1. React Developer Tools

Open your app, press **F12** and choose the **Components** tab (added by the extension you installed in Module 1). You'll see your component tree. Click a component to see its **props** and **state** on the right, and edit them to test how the UI responds. Click the eye icon to find the matching element on the page.

![The Components tab in React Developer Tools: the component tree on the left, and the selected component’s props and state on the right.](/lesson-images/react-for-beginners/devtools.svg)

**A debugging routine:**

1. **Read the message** in the browser console or the error overlay. It usually names the component and line.
2. **Reproduce it**: find the exact steps that cause the bug.
3. **Check the data**: in the Components tab, are the props and state what you expect? Or add a temporary \`console.log\`.
4. **Change one thing**, test again, and remove your \`console.log\` lines when you're done.

#### 2. Errors you'll meet often

![Five common React errors and their usual causes: missing keys, too many re-renders, reading map of undefined, objects not valid as a React child, and Hooks called conditionally.](/lesson-images/react-for-beginners/common-errors.svg)

#### 3. Building your app

\`npm run dev\` is for developing. To publish, you need a **production build**: smaller, faster files with the development helpers removed.

\`\`\`bash
npm run build
npm run preview
\`\`\`

\`npm run build\` creates a \`dist\` folder containing everything the website needs. \`npm run preview\` serves that folder on your computer so you can check the real build before publishing.

#### 4. Publishing for free

Services such as **Vercel**, **Netlify** and **Cloudflare Pages** host Vite apps free for personal projects. The usual route:

![Publishing a Vite app: push your code to GitHub, connect the repository to a hosting service, it runs npm run build, and your app goes live at a public address; every new push updates it.](/lesson-images/react-for-beginners/deploy-flow.svg)

1. Put your project on **GitHub** (the \`.gitignore\` file from the template already leaves out \`node_modules\` and \`dist\`).
2. Sign in to the hosting service with GitHub and import the repository. It recognises Vite and fills in the build command (\`npm run build\`) and output folder (\`dist\`).
3. Click deploy. In a minute or two you get a public address to share.

**Never put secrets in front-end code.** Everything in your React app is downloaded to visitors' browsers, where anyone can read it. In Vite, environment variables whose names start with \`VITE_\` are deliberately copied into the app for the browser to use, so they're **public**. API keys, passwords and payment secrets belong on a server, never in a React app.

#### 5. Coding with AI

AI assistants are good at React: explaining errors, suggesting components, writing first drafts. They also make confident mistakes. Use them like a helpful but junior colleague:

- **Give context:** paste the component and the exact error, and say which React version and tool you use (React 19 with Vite).
- **Ask for explanations,** not just code: "Why does this cause too many re-renders?"
- **Check what you get.** Watch especially for:
  - missing or index-based keys;
  - state changed directly, such as \`push\`;
  - effects used for calculations;
  - \`dangerouslySetInnerHTML\` or secrets in front-end code;
  - outdated patterns such as class components or old setup tools, which still appear in AI answers.
- **Test it yourself** with cases you can check by hand, such as Chop Corner's totals.
- **Never paste secrets** (API keys, passwords, customers' details) into an AI chat.

You're responsible for every line you publish, whoever or whatever wrote it.

#### A real example

Tolu asks an AI assistant to add a *Remove* button. The answer works, but it uses \`basket.splice(index, 1)\` and then sets the same array. Tolu recognises the "never change state directly" rule, asks the assistant to use \`filter\` instead, tests with three items, and only then commits the change.

#### Your turn

1. Open React DevTools, select your \`Basket\` and check its props.
2. Cause and fix two errors from the table on purpose: a missing key and too many re-renders.
3. Run \`npm run build\` and \`npm run preview\`, and open the preview.
4. Publish your project on a free hosting service and open it on your phone.

#### Official pages

- [React Developer Tools](https://react.dev/learn/react-developer-tools)
- [Vite: Deploying a static site](https://vite.dev/guide/static-deploy)
- [Vercel: Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)`,
          lecture_notes: `#### Key points
- React DevTools’ Components tab shows each component’s props and state; check the data before changing code.
- Debug with a routine: read the message, reproduce, check the data, change one thing.
- \`npm run build\` creates the \`dist\` folder; \`npm run preview\` tests it; free hosts build and publish from GitHub.
- Everything in a React app is public, including \`VITE_\` environment variables: never put secrets there.
- Use AI with context, ask for explanations, check its code for common React mistakes and test it yourself.

#### Words to know
- **Production build:** optimised files ready to publish, made by \`npm run build\`.
- **dist folder:** where Vite puts the production build.
- **Environment variable:** a setting given to an app from outside its code.
- **Deploy:** to publish an app so others can use it.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_06_03',
          section_id: 'sec_rfb_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of effects, debugging and publishing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_rfb_26',
              lesson_id: 'les_rfb_06_03',
              question: 'What does useEffect(() => { ... }, []) with an empty array do?',
              options: [
                'Never runs the effect, because there is nothing to watch',
                'Runs the effect before the component renders',
                'Runs the effect after every single render of the component',
                'Runs the effect once, after the first render',
              ],
              position: 1,
            },
            {
              id: 'q_rfb_27',
              lesson_id: 'les_rfb_06_03',
              question: 'Why use useState(loadBasket) instead of useState(loadBasket())?',
              options: [
                'React calls it only for the first render',
                'It makes reading from localStorage much faster in every browser',
                'loadBasket() with brackets is not valid JavaScript inside a component',
                'It saves the basket automatically',
              ],
              position: 2,
            },
            {
              id: 'q_rfb_28',
              lesson_id: 'les_rfb_06_03',
              question: 'After fetch, why check response.ok?',
              options: [
                'It converts the response from text into JSON for you automatically',
                'fetch doesn’t throw for errors such as 404',
                'It makes the request faster by skipping the server’s checks',
                'It is required for every effect',
              ],
              position: 3,
            },
            {
              id: 'q_rfb_29',
              lesson_id: 'les_rfb_06_03',
              question: 'Your app shows "Too many re-renders". What is the most likely cause?',
              options: [
                'A list somewhere in the app is missing the key prop on its items',
                'The CSS file is too large for the browser to load in one go',
                'A setter is called while rendering, as in onClick={setCount(1)}',
                'An effect has an empty dependency array',
              ],
              position: 4,
            },
            {
              id: 'q_rfb_30',
              lesson_id: 'les_rfb_06_03',
              question: 'Where should an API key for a payment service go?',
              options: [
                'In localStorage',
                'In a comment in App.jsx where only developers will see it',
                'On a server, never in the React app',
                'In a VITE_ environment variable so the app can read it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_rfb_07',
      course_id: 'crs_react_beginners_56',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_rfb_07_01',
          section_id: 'sec_rfb_07',
          title: '7.1 Capstone: the Chop Corner ordering app',
          type: 'article',
          summary: 'Build the ordering app: menu with filters, basket with quantities, totals with the delivery rule, order form and saved basket.',
          implementation_tip: 'Test with exactly ₦10,000, an empty basket and a loyalty member.',
          content: `### Capstone: the Chop Corner ordering app

Time to put everything together. In this capstone you'll build the Chop Corner ordering app in React: a menu customers can filter, a basket with quantities, totals with the delivery rule, an order form that checks itself, and a basket that's saved in the browser. Build it step by step, testing as you go.

#### 1. The brief

Chop Corner's owner wants customers to be able to:

1. See the menu and filter it by category (All, Mains, Sides, Drinks).
2. Add dishes, and change quantities in the basket with *+* and *-* buttons.
3. See the subtotal, the delivery fee and the total. **Delivery costs ₦800, and it's free for orders of ₦10,000 or more and always free for loyalty members.**
4. Enter their name and phone number, tick a box if they're a loyalty member, and place the order.
5. Come back later and find their basket still there.

![The capstone’s component tree: App holds the basket, loyalty and confirmation state; MenuList has its own category state; Basket shows lines and totals; OrderForm holds the name, phone and error state.](/lesson-images/react-for-beginners/capstone-tree.svg)

#### 2. Plan the state

Before writing code, decide what state you need and where it lives (Module 5):

- **App:** \`basket\` (an array of \`{ id, qty }\`), \`isMember\` (true or false) and \`confirmation\` (the last order's details, or \`null\`). These are shared.
- **MenuList:** \`category\`. Only the menu needs it.
- **OrderForm:** \`name\`, \`phone\` and \`error\`. Only the form needs them.
- **Calculated, not stored:** the basket lines with names and prices, the subtotal, delivery and total.

#### 3. The data and the money rules

Start with two plain JavaScript files. Keeping the rules in their own file makes them easy to test and to change.

\`\`\`js
// src/menu.js
export const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];
\`\`\`

\`\`\`js
// src/money.js
export const DELIVERY_FEE = 800;
export const FREE_DELIVERY_FROM = 10000;

export function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

export function getTotals(lines, isMember) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const free = subtotal === 0 || isMember || subtotal >= FREE_DELIVERY_FROM;
  const delivery = free ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}
\`\`\`

\`getTotals\` puts the delivery rule in one place. An empty basket has no delivery fee, so it shows a total of ₦0.

#### 4. The menu

\`MenuList\` keeps its own \`category\` state and reports clicks with \`onAdd\`. \`aria-pressed\` tells screen readers which filter button is on.

\`\`\`jsx
// src/MenuList.jsx
import { useState } from 'react';
import { menu } from './menu.js';
import { formatNaira } from './money.js';

const CATEGORIES = ['All', 'Mains', 'Sides', 'Drinks'];

export default function MenuList({ onAdd }) {
  const [category, setCategory] = useState('All');
  const shown = category === 'All' ? menu : menu.filter((dish) => dish.category === category);

  return (
    <section>
      <h2>Menu</h2>
      <div className="filters">
        {CATEGORIES.map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul>
        {shown.map((dish) => (
          <li key={dish.id}>
            {dish.name}: {formatNaira(dish.price)}{' '}
            <button type="button" onClick={() => onAdd(dish.id)}>
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
\`\`\`

#### 5. The basket

\`Basket\` only displays what it receives, and reports *+* and *-* clicks through \`onChange\`. The \`aria-label\` gives each small button a clear name for screen readers, such as *One more Zobo*.

\`\`\`jsx
// src/Basket.jsx
import { formatNaira } from './money.js';

export default function Basket({ lines, totals, onChange }) {
  if (lines.length === 0) {
    return (
      <section>
        <h2>Your basket</h2>
        <p>Your basket is empty.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Your basket</h2>
      <ul>
        {lines.map((line) => (
          <li key={line.id}>
            {line.qty} x {line.name} = {formatNaira(line.price * line.qty)}{' '}
            <button type="button" aria-label={\`One less \${line.name}\`} onClick={() => onChange(line.id, -1)}>
              -
            </button>
            <button type="button" aria-label={\`One more \${line.name}\`} onClick={() => onChange(line.id, 1)}>
              +
            </button>
          </li>
        ))}
      </ul>
      <p>Subtotal: {formatNaira(totals.subtotal)}</p>
      <p>Delivery: {totals.delivery === 0 ? 'Free' : formatNaira(totals.delivery)}</p>
      <p>
        <strong>Total: {formatNaira(totals.total)}</strong>
      </p>
    </section>
  );
}
\`\`\`

#### 6. The order form

\`OrderForm\` controls its inputs, checks them, and passes the customer's details up with \`onPlaceOrder\`. The button is disabled while the basket is empty. The loyalty checkbox is controlled by \`App\`, because the totals need it.

\`\`\`jsx
// src/OrderForm.jsx
import { useState } from 'react';

export default function OrderForm({ canOrder, isMember, onMemberChange, onPlaceOrder }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim() === '') {
      setError('Please enter your name.');
      return;
    }
    if (!/^0\\d{10}$/.test(phone.trim())) {
      setError('Please enter an 11-digit phone number starting with 0.');
      return;
    }
    setError('');
    onPlaceOrder({ name: name.trim(), phone: phone.trim() });
    setName('');
    setPhone('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Your details</h2>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="phone">Phone</label>
      <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <label>
        <input type="checkbox" checked={isMember} onChange={(e) => onMemberChange(e.target.checked)} /> I’m a
        loyalty member
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={!canOrder}>
        Place order
      </button>
    </form>
  );
}
\`\`\`

#### 7. App: putting it together

\`App\` owns the shared state, saves the basket, works out the lines and totals, and passes everything down.

\`\`\`jsx
// src/App.jsx
import { useEffect, useState } from 'react';
import { menu } from './menu.js';
import { formatNaira, getTotals } from './money.js';
import MenuList from './MenuList.jsx';
import Basket from './Basket.jsx';
import OrderForm from './OrderForm.jsx';

const STORAGE_KEY = 'chop-corner-basket';

function loadBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [basket, setBasket] = useState(loadBasket);
  const [isMember, setIsMember] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
    } catch {
      // Saving is a bonus: the app still works without it.
    }
  }, [basket]);

  const lines = basket
    .map((item) => {
      const dish = menu.find((d) => d.id === item.id);
      return dish ? { ...dish, qty: item.qty } : null;
    })
    .filter(Boolean);
  const totals = getTotals(lines, isMember);

  function changeQty(id, change) {
    setConfirmation(null);
    setBasket((current) => {
      const found = current.find((item) => item.id === id);
      if (!found) {
        return change > 0 ? [...current, { id, qty: change }] : current;
      }
      return current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + change } : item))
        .filter((item) => item.qty > 0);
    });
  }

  function placeOrder(customer) {
    setConfirmation({ name: customer.name, total: totals.total });
    setBasket([]);
  }

  return (
    <main>
      <h1>Chop Corner</h1>
      {confirmation && (
        <p role="status">
          Thank you, {confirmation.name}! Your order of {formatNaira(confirmation.total)} is on its way.
        </p>
      )}
      <MenuList onAdd={(id) => changeQty(id, 1)} />
      <Basket lines={lines} totals={totals} onChange={changeQty} />
      <OrderForm
        canOrder={lines.length > 0}
        isMember={isMember}
        onMemberChange={setIsMember}
        onPlaceOrder={placeOrder}
      />
    </main>
  );
}
\`\`\`

How \`changeQty\` works: if the dish isn't in the basket, it's added with quantity 1. Otherwise its quantity goes up or down, and any line that reaches 0 is removed with \`filter\`. It uses the updater function, so fast clicks are never lost.

Because the basket stores only ids and quantities, \`lines\` is calculated each render by looking up each dish in the menu. If a saved basket contains an id that's no longer on the menu, that line is skipped instead of crashing.

#### 8. Test it

Test every rule with numbers you can check by hand:

![The capstone’s test cases with expected results: 2 jollof rice and 1 zobo total ₦4,200; 6 fried rice total ₦10,400; 5 chicken total ₦10,000 with free delivery; a loyalty member with 2 jollof and 1 zobo pays ₦3,400; an empty basket disables Place order.](/lesson-images/react-for-beginners/capstone-tests.svg)

Also test the edges: press *-* until a line disappears; place an order and check the thank-you message shows the right total and the basket empties; submit with a 10-digit phone number and check the error message.

![Steps for building the capstone: the data and money rules, the menu, the basket, the order form, App with saving, then testing every rule.](/lesson-images/react-for-beginners/capstone-steps.svg)

#### 9. Make it yours

When everything passes, try one or more of these:

- Load the menu from \`public/menu.json\` with an effect, with loading and error messages (Module 6).
- Add a delivery address field to the form.
- Show the basket count in the page title.
- Add CSS to make it look like a real restaurant app, and check it on your phone.
- Publish it on a free host and share the link (Module 6).

#### A real example

Tolu builds the app over two evenings. The test with 5 chicken first shows a delivery fee: the rule used \`>\` instead of \`>=\`. One character later, ₦10,000 gets free delivery as promised. They publish it, and the owner orders lunch from it the same day.

#### Your turn

1. Create a new Vite project (or use your \`chop-corner\` project) and build the app in the order shown.
2. Test all six cases in the table and the edge cases.
3. Add at least one improvement from *Make it yours*.
4. Publish it and open it on your phone.

#### Official pages

- [React: Thinking in React](https://react.dev/learn/thinking-in-react): the same plan-then-build approach
- [React: Tutorial: Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe): another project to practise with
- [Vite: Deploying a static site](https://vite.dev/guide/static-deploy)`,
          lecture_notes: `#### Key points
- Plan state first: shared state in App, local state in the component that needs it, and totals calculated, not stored.
- Keep data and business rules (menu, delivery) in plain JavaScript files that are easy to test.
- Children display data and report events through function props such as onAdd and onChange.
- Save the basket with an effect and load it with a lazy initial value, both inside try...catch.
- Test every rule with numbers you can check by hand, including exactly ₦10,000.

#### Words to know
- **Brief:** a short description of what the client wants.
- **Business rule:** a rule from the real business, such as when delivery is free.
- **Edge case:** an input at the limits, such as an empty basket or exactly ₦10,000.
- **aria-label / aria-pressed:** attributes that give screen readers extra information.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_rfb_07_02',
          section_id: 'sec_rfb_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, a quick reference and ten questions to test yourself.',
          implementation_tip: 'Build the capstone before the final test: writing the code makes the questions easier.',
          content: `### Course review and final test preparation

You've gone from your first component to a working, published ordering app. This lesson sums up the big ideas from every module and gives you ten questions to test yourself before the final test.

![The course in six steps: starting with React and JSX, components and props, lists and conditions, events and state, forms and shared state, and effects and publishing.](/lesson-images/react-for-beginners/course-map.svg)

#### The big ideas

**Module 1: Starting with React.** React is declarative: describe the screen for your data, and React updates the page. Create projects with Vite (\`npm create vite@latest\`, \`npm install\`, \`npm run dev\`). JSX: one parent or a fragment, close every tag, camelCase attributes such as \`className\`, curly braces for JavaScript expressions. React shows values as text, protecting against XSS.

**Module 2: Components and props.** Components are functions with capital-letter names that return JSX. One component per file with \`export default\`. Props pass data down: text in quotes, everything else in braces. Destructure props, give defaults, use \`children\` for composition. Props are read-only, and components should be pure.

**Module 3: Lists and conditions.** \`if\` with early return, ternaries and \`&&\`; beware \`0 &&\`. \`map\` turns arrays into JSX; every item needs a stable, unique \`key\`, usually an id, on the outermost element. \`filter\` then \`map\`; copy before sorting.

**Module 4: Events and state.** Pass handlers, don't call them: \`onClick={handleClick}\` or \`onClick={() => add(id)}\`. \`useState\` gives a remembered value and a setter that triggers a re-render. State is a snapshot; use updater functions when the next value depends on the last. Never change state directly: spread, \`filter\` and \`map\`. Hooks go at the top level.

![A quick reference to the main React patterns: useState, updating arrays, lists with keys, conditional rendering, controlled inputs and effects.](/lesson-images/react-for-beginners/cheat-sheet.svg)

**Module 5: Forms and sharing state.** Controlled inputs: \`value\` plus \`onChange\`; checkboxes use \`checked\`; number inputs give text. \`onSubmit\` with \`preventDefault\`. Check input and show clear errors, but servers must check again. Lift shared state to the closest common parent; pass data down and functions down; calculate derived values instead of storing them.

**Module 6: Effects and shipping.** Effects sync with the outside world and run after rendering; list every dependency. Lazy initial state and \`try...catch\` for \`localStorage\`. With \`fetch\`: check \`response.ok\`, show loading and error states, clean up with an \`ignore\` flag. StrictMode runs effects twice in development. Debug with React DevTools; \`npm run build\`; publish from GitHub; no secrets in front-end code; check AI-written code.

#### Ten questions to test yourself

Answer these without notes. The answers follow.

1. What does "React is declarative" mean?
2. Why does JSX use \`className\` instead of \`class\`?
3. How do you pass the number 1500 as a \`price\` prop?
4. What is the \`children\` prop?
5. Why does \`{count && <span>...</span>}\` sometimes show 0?
6. What makes a good key for a list item?
7. Why doesn't changing a normal variable update the page?
8. When should you pass a function to a state setter?
9. What does "lifting state up" mean?
10. Why does an effect that loads data return a cleanup function?

**Answers:**

1. You describe what the screen should look like for your data, and React works out how to update the page.
2. \`class\` is a reserved word in JavaScript.
3. In curly braces: \`price={1500}\`. In quotes it would be text.
4. Whatever is written between a component's opening and closing tags.
5. When \`count\` is 0, \`&&\` returns 0, and React shows numbers. Use \`count > 0 &&\`.
6. A value that's unique among its siblings and stays the same for that item, such as an id from the data.
7. React doesn't know it changed, and the variable resets on every render. Use state.
8. When the new value depends on the old one, such as \`setCount((c) => c + 1)\`.
9. Moving state to the closest common parent of the components that need it, and passing it down as props.
10. So a late answer is ignored if the component has gone or the effect is re-run, and so StrictMode's double run in development works correctly.

#### Before the final test

- The test has **30 questions**, takes **45 minutes**, and you need **70%** to pass. You can retake it.
- Revise any module whose quiz you found hard, and re-read its **Notes** tab.
- Make sure you've built the capstone: many questions are easier once you've written the code yourself.

#### Where to go next

- Keep building: a to-do app, a quiz, a budget tracker. Each one practises the same skills.
- Learn **TypeScript**, which most professional React teams use, and a framework such as **Next.js**: see [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript).
- Follow the [Web Developer career path](/career-paths/web-developer-ai) for the full route.

Good luck with the final test!

#### Official pages

- [React: Quick start](https://react.dev/learn)
- [React: Thinking in React](https://react.dev/learn/thinking-in-react)`,
          lecture_notes: `#### Key points
- Components, props and JSX describe the UI; state makes it interactive; effects connect it to the outside world.
- Keys, immutable updates and lifting state up prevent the most common React bugs.
- Calculate what you can; store only what you must.
- The final test has 30 questions, 45 minutes and a 70% pass mark.

#### Words to know
- **Declarative UI:** describing what the screen should show for the current data.
- **Re-render:** React running a component again because its state or props changed.
- **Production build:** the optimised version of your app that you publish.
- **Framework:** a larger toolkit built on React, such as Next.js.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
