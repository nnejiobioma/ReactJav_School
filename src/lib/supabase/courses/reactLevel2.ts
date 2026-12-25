import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** React Level 2: Intermediate Skills. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const REACT_LEVEL2_COURSE: Course = {
  id: 'crs_react_level2_70',
  instructor_id: 'usr_instructor_001',
  title: 'React Level 2: Intermediate Skills',
  slug: 'react-level-2',
  description: 'Take your React skills from single pages to real, multi-page apps. Design components with composition and children; manage complex state with useReducer; share data with context; write your own custom hooks; use refs; master effects, cleanup and race conditions; understand how React renders and when memo, useMemo and useCallback help; keep big lists responsive with transitions; add pages with React Router; load data with loading and error states, Suspense and error boundaries; test components with Vitest and React Testing Library; and build accessible forms with React 19 actions. You upgrade the Chop Corner ordering app from React for Beginners into a multi-page app, ending with a capstone and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Build multi-page React apps with shared state, custom hooks, routing, tests and accessible forms.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Component Composition & children',
    'useReducer & Context',
    'Custom Hooks',
    'Refs & Effects in Depth',
    'Rendering & Performance',
    'Routing with React Router',
    'Testing with React Testing Library',
    'Accessible Forms & React 19 Actions',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/react-level-2.svg',
  is_published: true,
  created_at: '2027-01-08T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_react_level2_70',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_r2_00',
      course_id: 'crs_react_level2_70',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_r2_00_00',
          section_id: 'sec_r2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Chop Corner version 3 project, what you need, quizzes and the final test.',
          implementation_tip: 'Revise any Level 1 topic that feels shaky first.',
          content: `### Welcome to React Level 2

In [React for Beginners](/courses/react-for-beginners) you built Chop Corner's first React app: components, props, lists, state with \`useState\`, forms, effects and publishing with Vite. That's enough for a single page. **Level 2** is about real apps with several pages, shared data, tests, and code that stays fast and readable as it grows.

![From React Level 1 to Level 2: one page becomes several routed pages; useState everywhere becomes useReducer and context for shared data; copy-pasted logic becomes custom hooks; and checking by clicking becomes automated component tests.](/lesson-images/react-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Design components with **composition** and \`children\`, and decide **where state should live**.
- Manage complex state with **\`useReducer\`**, and share it with **context**.
- Write your own **custom hooks**, following the rules of hooks.
- Use **refs** for focus and for values that shouldn't trigger a re-render.
- Write **effects** that clean up after themselves and avoid race conditions, and know when you don't need one.
- Explain **how React renders**, and use \`memo\`, \`useMemo\`, \`useCallback\` and **transitions** where they help.
- Add pages with **React Router**: links, URL parameters, nested layouts and a "not found" page.
- Handle **loading, errors and empty states**, with **Suspense**, lazy loading and **error boundaries**.
- **Test** components the way users use them, with Vitest and React Testing Library.
- Build **accessible forms** with React 19 **actions**, and keep your app safe.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. React for Beginners or the same basics |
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

**What you should know first.** You should be comfortable creating a React app with Vite, writing JSX, building components with props, rendering lists with keys, handling events, using \`useState\` (including arrays and objects), controlled inputs, lifting state up, and \`useEffect\` for loading data, as taught in [React for Beginners](/courses/react-for-beginners). Solid JavaScript helps a lot: destructuring, spread, \`map\`, \`filter\`, \`reduce\`, modules and promises. [JavaScript Level 2](/courses/javascript-level-2) covers all of these.

**A running example.** You'll continue with *Tolu*, the developer at **Chop Corner**, a restaurant in Ibadan. The React ordering app from Level 1 is a success, so the owner, *Mrs Adeyemi*, wants **version 3**: separate pages for the menu, each dish, the basket and checkout; a fast search; a basket that's remembered across visits; a checkout form that works for everyone, including people using screen readers; and fewer bugs.

The menu (prices in naira, ₦):

| id | Dish | Price | Category |
|---|---|---|---|
| 1 | Jollof rice | 1,500 | Mains |
| 2 | Fried rice | 1,600 | Mains |
| 3 | Chicken | 2,000 | Mains |
| 4 | Dodo | 500 | Sides |
| 5 | Moi moi | 700 | Sides |
| 6 | Zobo | 400 | Drinks |
| 7 | Chapman | 900 | Drinks |

The basket rules from Level 1 still apply: **delivery is ₦800, and free for orders of ₦10,000 or more, or for loyalty members.**

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Designing components and state** | Composition and children; useReducer | About 2 hours 30 minutes |
| **2. Sharing logic and data** | Context; custom hooks | About 2 hours 30 minutes |
| **3. Refs and effects in depth** | Refs and useId; effects, cleanup and race conditions | About 2 hours 30 minutes |
| **4. Rendering and performance** | How React renders, memo, useMemo, useCallback; transitions | About 2 hours 30 minutes |
| **5. Pages and data** | React Router; loading data, Suspense and error boundaries | About 2 hours 30 minutes |
| **6. Quality** | Testing components; forms, accessibility and safety | About 2 hours 30 minutes |
| **7. Capstone and final test** | Chop Corner version 3, then revision | About 3 hours |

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

- **Node.js** (the free LTS version from nodejs.org) and **Visual Studio Code**, as in Level 1.
- A **Vite React project**: \`npm create vite@latest chop-corner-v3\`, then choose **React** and **JavaScript**. Every example in this course runs inside it.
- **React Developer Tools**, the free browser extension for Chrome, Edge or Firefox.
- From Module 5: **React Router**; from Module 6: **Vitest** and **React Testing Library**. Each lesson shows the install command.

> **Free route:** Everything in this course is free: Node.js, Vite, React, React Router, Vitest, React Testing Library, React Developer Tools, Visual Studio Code and the documentation linked in each lesson.

#### 6. Related ReactJav courses

- [React for Beginners](/courses/react-for-beginners): Level 1, if you need a refresher.
- [JavaScript Level 2](/courses/javascript-level-2): the JavaScript that makes React easier.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): build the API your React app talks to.
- [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript): TypeScript and Next.js, the next step after this course.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about multi-page apps with shared data, reusable logic, tests and good performance.
- You need React Level 1 skills: components, props, lists, useState, forms and useEffect.
- The running example is Chop Corner version 3, with the same menu and delivery rules.
- You use a Vite React project, React Developer Tools, and later React Router, Vitest and React Testing Library, all free.

#### Words to know
- **Hook:** a function starting with use that lets a component use React features.
- **Route:** a page of the app, linked to a web address.
- **Component test:** code that renders a component and checks what users see.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_r2_00_01',
          section_id: 'sec_r2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_pre_1',
              lesson_id: 'les_r2_00_01',
              question: 'What is the children prop?',
              options: [
                'Whatever is written between a component’s opening and closing tags',
                'A special prop that React adds automatically to every list item',
                'A list of every component that the parent renders further down the page',
                'The state values that belong to the component’s child components',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_r2_pre_2',
              lesson_id: 'les_r2_00_01',
              question: 'What does a reducer function do?',
              options: [
                'Takes the current state and an action, and returns the next state',
                'Sends the latest state to the server and waits for it to confirm the change',
                'Watches the page for clicks and decides which component should re-render',
                'Removes components from the page when their state is no longer needed',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_r2_pre_3',
              lesson_id: 'les_r2_00_01',
              question: 'What problem does context solve?',
              options: [
                'Sharing styles between components without writing any CSS class names',
                'Keeping data saved in the browser after the page is closed and reopened',
                'Making components re-render less often by caching their results between renders',
                'Passing data through many layers of components that don’t use it',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_r2_pre_4',
              lesson_id: 'les_r2_00_01',
              question: 'What must the name of a custom hook start with?',
              options: [
                'custom',
                'get',
                'use',
                'hook',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_r2_pre_5',
              lesson_id: 'les_r2_00_01',
              question: 'Changing a ref’s current value…',
              options: [
                're-renders the component and all of its children',
                'does not cause a re-render',
                'reloads the page so the new value can be shown',
                'resets every state value in the component to its start',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_r2_pre_6',
              lesson_id: 'les_r2_00_01',
              question: 'What does useMemo do?',
              options: [
                'Stops a component from re-rendering when its parent re-renders',
                'Saves a value in localStorage so it is still there after the page reloads',
                'Remembers the result of a calculation between renders',
                'Runs a function after every render, like an effect without cleanup',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_r2_pre_7',
              lesson_id: 'les_r2_00_01',
              question: 'What does a URL parameter such as :id in /menu/:id let you do?',
              options: [
                'Hide the page from search engines until the user has signed in',
                'Password-protect each dish page with its own secret address',
                'Make the page work offline by saving each dish in the browser',
                'Use one page component for every dish',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_r2_pre_8',
              lesson_id: 'les_r2_00_01',
              question: 'Which is the best way for a test to find a button?',
              options: [
                'By reading the component’s internal state to find the button object',
                'By its role and visible name, as a user would',
                'By its position on the page, counting from the top of the screen',
                'By its CSS class name, because class names rarely change',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_01',
      course_id: 'crs_react_level2_70',
      title: 'Module 1: Designing components and state',
      position: 2,
      lessons: [
        {
          id: 'les_r2_01_01',
          section_id: 'sec_r2_01',
          title: '1.1 Composition, children and where state lives',
          type: 'article',
          summary: 'The children prop, slots, composition over configuration, placing state, derived values and resetting with keys.',
          implementation_tip: 'Don’t store what you can calculate.',
          content: `### Composition, children and where state lives

As Chop Corner's app grows, the hard questions aren't about syntax any more. They're about **design**: how to split the screen into components, how to make components flexible without dozens of props, and where each piece of state should live. Good answers make the rest of the course much easier.

#### 1. The children prop

Anything you write **between** a component's tags arrives as a prop called \`children\`:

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

\`Card\` doesn't know or care what's inside it. It provides the frame; the parent decides the content. This is **composition**: building bigger things by nesting flexible pieces, instead of making one component that handles every case with a pile of props.

![The children prop: Card draws the frame and heading, and whatever the parent writes between <Card> and </Card> appears inside it as children, whether a paragraph, a list or another component.](/lesson-images/react-level-2/children.svg)

#### 2. Slots: more than one "hole"

Sometimes a layout needs several places for content. Pass JSX as ordinary props:

\`\`\`jsx
function PageLayout({ header, sidebar, children }) {
  return (
    <div className="page">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <PageLayout header={<h1>Chop Corner</h1>} sidebar={<p>Open 09:00 to 21:00</p>}>
      <p>Our menu</p>
    </PageLayout>
  );
}
\`\`\`

Props can hold any value, including JSX. Names like \`header\` and \`sidebar\` make the layout's "slots" obvious.

#### 3. Composition beats configuration

Compare two ways to build a dish card that sometimes shows a discount badge, sometimes a "sold out" label, and sometimes a spice level:

- **Configuration:** \`<DishCard dish={d} showBadge badgeText="10% off" badgeColour="red" showSoldOut showSpice spiceLevel={2} />\`. Every new idea adds props, and the component fills with \`if\` statements.
- **Composition:** \`<DishCard dish={d}><Badge>10% off</Badge><Spice level={2} /></DishCard>\`. \`DishCard\` stays simple; new extras are new small components.

When a component has more than about six or seven props, or several props that only make sense together, consider composition.

#### 4. Where should state live?

React's rule: **put state in the closest common parent of every component that needs it**, and no higher.

![Finding a home for state: list every component that reads or changes the state; find their closest common parent; keep the state there; pass it down as props, or use context if it must travel through many layers.](/lesson-images/react-level-2/state-home.svg)

- The **search text** is only used by the menu page, so it lives in \`MenuPage\`.
- The **basket** is used by the header (item count), the menu (Add buttons) and the checkout, so it lives near the top, in \`App\`.
- Whether a dish's **description is expanded** only matters to that card, so it stays in \`DishCard\`.

Keeping state **low** means fewer components re-render when it changes, and the code is easier to follow.

#### 5. Don't store what you can calculate

A common Level 1 habit is keeping a \`total\` state next to the \`basket\` state, then forgetting to update it. If a value can be **calculated from other state or props, calculate it during rendering** instead:

\`\`\`jsx
function BasketSummary({ lines }) {
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return <p>{count} items, ₦{subtotal.toLocaleString('en-NG')}</p>;
}

export default function App() {
  const lines = [
    { id: 1, name: 'Jollof rice', price: 1500, qty: 2 },
    { id: 6, name: 'Zobo', price: 400, qty: 3 },
  ];
  return <BasketSummary lines={lines} />;
}
\`\`\`

\`count\` and \`subtotal\` can never be out of step with \`lines\`. Similarly, store the **id** of the selected dish rather than a copy of the dish object, then look it up: copies go stale when the original changes.

#### 6. Resetting state with a key

React keeps a component's state as long as it stays in the **same place** in the tree. Sometimes you want a fresh start: when Tolu's review form switches from one dish to another, the half-typed review shouldn't follow. Give the component a \`key\` that changes:

\`\`\`jsx
<ReviewForm key={dish.id} dish={dish} />
\`\`\`

When \`key\` changes, React treats it as a **different component**: it throws away the old one, with its state, and creates a new one.

#### 7. Your turn

1. Build a \`Modal\` component that takes \`title\` and \`children\`, and use it for a "Dish added" message.
2. Find a component in your Level 1 app with too many props. Rewrite it using \`children\`.
3. List every piece of state in your app and decide where each should live, using the steps above.

#### 8. Learn more

- [React: thinking in React](https://react.dev/learn/thinking-in-react)
- [React: passing props (including children)](https://react.dev/learn/passing-props-to-a-component)
- [React: choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [React: preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)`,
          lecture_notes: `#### Key points
- children is whatever is written between a component’s tags; it lets a component provide a frame for any content.
- Pass JSX in named props to create several slots, such as header and sidebar.
- Prefer composition to long lists of configuration props.
- Put state in the closest common parent of the components that use it, and no higher.
- Calculate values from state during rendering instead of storing them; change a key to reset a component’s state.

#### Words to know
- **Composition:** building components by nesting flexible pieces.
- **Slot:** a prop that holds JSX to be placed in a layout.
- **Derived value:** something calculated from existing state or props.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_r2_01_02',
          section_id: 'sec_r2_01',
          title: '1.2 useReducer: managing complex state',
          type: 'article',
          summary: 'Actions and reducers, dispatch, testing reducers, choosing between useState and useReducer, and nested state.',
          implementation_tip: 'Reducers must never change the old state.',
          content: `### useReducer: managing complex state

Tolu's basket is now changed in five places: Add buttons on the menu, plus and minus buttons in the basket, a Remove link, "Clear basket" after checkout, and "Reorder" from the order history. Each place has its own \`setBasket(...)\` code, and two of them have slightly different bugs. **\`useReducer\`** gathers all the ways the basket can change into **one function**.

#### 1. Actions and a reducer

Instead of telling React *how* to change the state everywhere, components describe **what happened** with an **action**, a plain object such as \`{ type: 'added', dish }\`. A **reducer** function decides the new state:

\`\`\`jsx
function basketReducer(lines, action) {
  switch (action.type) {
    case 'added': {
      const found = lines.find((l) => l.id === action.dish.id);
      if (found) return lines.map((l) => (l.id === action.dish.id ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { ...action.dish, qty: 1 }];
    }
    case 'qtyChanged':
      if (action.qty < 1) return lines.filter((l) => l.id !== action.id);
      return lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case 'removed':
      return lines.filter((l) => l.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}
\`\`\`

- A reducer takes \`(currentState, action)\` and **returns the next state**.
- It must be **pure**: no changing the old state (notice \`map\`, \`filter\` and spread, never \`push\` or \`l.qty++\`), no fetching, no random numbers. Same inputs, same output.
- Action names describe events in the past tense: \`added\`, \`removed\`, \`cleared\`.
- The \`default\` case throws, so a typo such as \`'addded'\` fails loudly instead of silently doing nothing.

![How useReducer works: a component calls dispatch with an action describing what happened; React passes the current state and the action to the reducer; the reducer returns the next state; React re-renders with it.](/lesson-images/react-level-2/reducer.svg)

#### 2. Using it in a component

\`\`\`jsx
function basketReducer(lines, action) {
  switch (action.type) {
    case 'added': {
      const found = lines.find((l) => l.id === action.dish.id);
      if (found) return lines.map((l) => (l.id === action.dish.id ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { ...action.dish, qty: 1 }];
    }
    case 'qtyChanged':
      if (action.qty < 1) return lines.filter((l) => l.id !== action.id);
      return lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case 'removed':
      return lines.filter((l) => l.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

export default function App() {
  const [lines, dispatch] = useReducer(basketReducer, []);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return (
    <>
      <button onClick={() => dispatch({ type: 'added', dish: { id: 1, name: 'Jollof rice', price: 1500 } })}>Add jollof rice</button>
      <button onClick={() => dispatch({ type: 'added', dish: { id: 6, name: 'Zobo', price: 400 } })}>Add zobo</button>
      <button onClick={() => dispatch({ type: 'cleared' })}>Clear basket</button>
      <p>Items: {count}</p>
      <ul>
        {lines.map((l) => (
          <li key={l.id}>{l.qty} x {l.name}</li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

\`useReducer(reducer, initialState)\` returns the current state and a **\`dispatch\`** function. Event handlers become one-liners that only describe what happened.

#### 3. Testing a reducer is easy

Because a reducer is a pure function, you can check it without React at all:

\`\`\`js
function basketReducer(lines, action) {
  switch (action.type) {
    case 'added': {
      const found = lines.find((l) => l.id === action.dish.id);
      if (found) return lines.map((l) => (l.id === action.dish.id ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { ...action.dish, qty: 1 }];
    }
    case 'qtyChanged':
      if (action.qty < 1) return lines.filter((l) => l.id !== action.id);
      return lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case 'removed':
      return lines.filter((l) => l.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

let lines = [];
lines = basketReducer(lines, { type: 'added', dish: { id: 1, name: 'Jollof rice', price: 1500 } });
lines = basketReducer(lines, { type: 'added', dish: { id: 1, name: 'Jollof rice', price: 1500 } });
lines = basketReducer(lines, { type: 'added', dish: { id: 6, name: 'Zobo', price: 400 } });
console.log(lines.map((l) => \`\${l.qty} x \${l.name}\`)); // → ['2 x Jollof rice', '1 x Zobo']

lines = basketReducer(lines, { type: 'qtyChanged', id: 6, qty: 0 });
console.log(lines.length); // → 1
\`\`\`

Setting a quantity below 1 removes the line: that rule now lives in one place, so every button follows it.

#### 4. useState or useReducer?

| Use \`useState\` when… | Use \`useReducer\` when… |
|---|---|
| The state is simple: a number, text, a true/false | The state is an array or object with several kinds of change |
| One or two places change it | Many event handlers change it |
| Each change is a single line | Changes follow rules you want to test |

Both are fine. Many components start with \`useState\` and switch to a reducer when the handlers get messy. The switch is mechanical: move each handler's logic into a \`case\`.

#### 5. Handling more complex state

The state can be an object holding several related values:

\`\`\`js
const initial = { lines: [], isMember: false, promoCode: '' };

function orderReducer(state, action) {
  switch (action.type) {
    case 'memberToggled':
      return { ...state, isMember: !state.isMember };
    case 'promoEntered':
      return { ...state, promoCode: action.code.trim().toUpperCase() };
    default:
      return { ...state, lines: basketReducer(state.lines, action) };
  }
}
\`\`\`

Reducers can call other reducers, which keeps each one small. (The \`default\` here passes anything else on to the basket reducer.)

#### 6. Your turn

1. Add a \`'qtyChanged'\` button pair (plus and minus) to the example, and check that minus on a quantity of 1 removes the line.
2. Add a \`'reordered'\` action that replaces the basket with the lines from a past order.
3. Write three \`console.log\` checks for your reducer, like section 3, including the unknown-action error.

#### 7. Learn more

- [React: extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [React: useReducer reference](https://react.dev/reference/react/useReducer)`,
          lecture_notes: `#### Key points
- Components dispatch actions that describe what happened; a reducer returns the next state.
- Reducers must be pure: never change the old state, no side effects; throw on unknown actions.
- useReducer(reducer, initialState) returns [state, dispatch].
- Pure reducers are easy to test without React.
- Use useState for simple state, useReducer when many handlers change complex state.

#### Words to know
- **Action:** a plain object describing an event, with a type.
- **Reducer:** a pure function (state, action) → next state.
- **Dispatch:** the function that sends an action to the reducer.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_r2_01_03',
          section_id: 'sec_r2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of composition, state placement and reducers.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_01',
              lesson_id: 'les_r2_01_03',
              question: 'In <Card title="Special"><p>Jollof</p></Card>, how does Card receive the paragraph?',
              options: [
                'It can’t; Card must create it',
                'As the children prop',
                'Through useState',
                'As the title prop',
              ],
              position: 1,
            },
            {
              id: 'q_r2_02',
              lesson_id: 'les_r2_01_03',
              question: 'A component has eleven props, several only used together. What does the lesson suggest?',
              options: [
                'Move every prop into one big context shared by the whole app',
                'Convert it to a class component so the props are easier to manage',
                'Add more props so every option is controlled from the parent',
                'Consider composition with children or slot props',
              ],
              position: 2,
            },
            {
              id: 'q_r2_03',
              lesson_id: 'les_r2_01_03',
              question: 'The header, menu and checkout all need the basket. Where should its state live?',
              options: [
                'In the header, since it appears first on every page of the app',
                'Copied into each of the three components so they stay independent',
                'In their closest common parent',
                'In a ref, so changing the basket never re-renders anything',
              ],
              position: 3,
            },
            {
              id: 'q_r2_04',
              lesson_id: 'les_r2_01_03',
              question: 'Why calculate the subtotal during rendering instead of storing it in state?',
              options: [
                'Calculations are not allowed in state, so React would throw an error',
                'Storing it in state makes the page reload whenever it changes',
                'It can never get out of step with the basket',
                'State cannot hold numbers, only strings, arrays and objects',
              ],
              position: 4,
            },
            {
              id: 'q_r2_05',
              lesson_id: 'les_r2_01_03',
              question: 'What does changing <ReviewForm key={dish.id} /> to a new id do?',
              options: [
                'Deletes the dish from the menu and its reviews from the server',
                'Saves the form’s current text before showing the next dish',
                'Nothing at all, because React ignores key outside of lists',
                'Creates a fresh component with fresh state',
              ],
              position: 5,
            },
            {
              id: 'q_r2_06',
              lesson_id: 'les_r2_01_03',
              question: 'What must a reducer return?',
              options: [
                'A JSX element',
                'The next state',
                'Nothing; it changes state directly',
                'An action',
              ],
              position: 6,
            },
            {
              id: 'q_r2_07',
              lesson_id: 'les_r2_01_03',
              question: 'Which line inside a reducer breaks the rules?',
              options: [
                'lines.push(action.dish); return lines;',
                'return [...lines, action.dish];',
                'return [];',
                'return lines.filter((l) => l.id !== action.id);',
              ],
              position: 7,
            },
            {
              id: 'q_r2_08',
              lesson_id: 'les_r2_01_03',
              question: 'When is useReducer a better choice than useState?',
              options: [
                'When many handlers change complex state',
                'Only in class components, since function components use useState',
                'Whenever a component has at least one button that changes state',
                'For a single true/false value such as whether a menu is open',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_02',
      course_id: 'crs_react_level2_70',
      title: 'Module 2: Sharing logic and data',
      position: 3,
      lessons: [
        {
          id: 'les_r2_02_01',
          section_id: 'sec_r2_02',
          title: '2.1 Context: sharing data without prop drilling',
          type: 'article',
          summary: 'Prop drilling, creating, providing and using context, a basket provider with a reducer, and when not to use context.',
          implementation_tip: 'Wrap useContext in a hook that checks for the provider.',
          content: `### Context: sharing data without prop drilling

The basket lives in \`App\`. The header needs the item count, the menu page needs the Add function, and the checkout needs everything. Passing \`lines\` and \`dispatch\` through \`App → Layout → MenuPage → DishList → DishCard → AddButton\` means four components carry props they never use. That's **prop drilling**, and **context** fixes it.

![Prop drilling versus context: without context, the basket is passed through Layout, MenuPage and DishList just to reach AddButton; with context, App provides the basket once and AddButton reads it directly.](/lesson-images/react-level-2/drilling.svg)

#### 1. Three steps

**1. Create** a context, with a default value used if there's no provider above:

\`\`\`jsx
const ThemeContext = createContext('light');
\`\`\`

**2. Provide** a value around part of the tree. In React 19 you render the context itself as the provider:

\`\`\`jsx
<ThemeContext value="dark">
  <Page />
</ThemeContext>
\`\`\`

(Older code writes \`<ThemeContext.Provider value="dark">\`, which still works.)

**3. Use** it in any component inside, however deep:

\`\`\`jsx
const theme = useContext(ThemeContext);
\`\`\`

#### 2. A full example

\`\`\`jsx
const ThemeContext = createContext('light');

function Header() {
  const theme = useContext(ThemeContext);
  return <h1 className={theme}>Chop Corner ({theme} mode)</h1>;
}

function Page() {
  return <Header />;
}

export default function App() {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext value={theme}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Switch theme</button>
      <Page />
    </ThemeContext>
  );
}
\`\`\`

\`Page\` passes nothing, yet \`Header\` gets the theme. When \`theme\` changes, **every component that uses the context re-renders** with the new value.

#### 3. Reducer plus context: the basket for the whole app

The most useful pattern combines Module 1's reducer with context. Put it in one file, \`BasketContext.jsx\`:

\`\`\`jsx
function basketReducer(lines, action) {
  switch (action.type) {
    case 'added': {
      const found = lines.find((l) => l.id === action.dish.id);
      if (found) return lines.map((l) => (l.id === action.dish.id ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { ...action.dish, qty: 1 }];
    }
    case 'qtyChanged':
      if (action.qty < 1) return lines.filter((l) => l.id !== action.id);
      return lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case 'removed':
      return lines.filter((l) => l.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

const BasketContext = createContext(null);

function BasketProvider({ children }) {
  const [lines, dispatch] = useReducer(basketReducer, []);
  return <BasketContext value={{ lines, dispatch }}>{children}</BasketContext>;
}

function useBasket() {
  const basket = useContext(BasketContext);
  if (basket === null) throw new Error('useBasket must be used inside <BasketProvider>');
  return basket;
}

function AddButton({ dish }) {
  const { dispatch } = useBasket();
  return <button onClick={() => dispatch({ type: 'added', dish })}>Add {dish.name}</button>;
}

function HeaderCount() {
  const { lines } = useBasket();
  return <p>Basket: {lines.reduce((n, l) => n + l.qty, 0)}</p>;
}

export default function App() {
  return (
    <BasketProvider>
      <HeaderCount />
      <AddButton dish={{ id: 1, name: 'Jollof rice', price: 1500 }} />
      <AddButton dish={{ id: 4, name: 'Dodo', price: 500 }} />
    </BasketProvider>
  );
}
\`\`\`

- \`BasketProvider\` owns the state; wrap your whole app in it once.
- \`useBasket\` is a small **custom hook** (more in the next lesson). It gives a clear error if someone forgets the provider, instead of a confusing "cannot read properties of null".
- \`HeaderCount\` and \`AddButton\` don't receive any basket props, but stay in sync.

![The basket provider at the top of the tree: BasketProvider wraps the whole app; Header, MenuPage and CheckoutPage sit inside it; deep components such as HeaderCount, AddButton and the checkout form call useBasket to read the basket or dispatch actions.](/lesson-images/react-level-2/provider-tree.svg)

#### 4. When to use context, and when not

Context is great for data that **many components at different depths** need: the signed-in user, the theme, the language, the basket. It's **not** a replacement for all props:

- If only one or two levels need the data, **pass props**. They're explicit and easy to follow.
- Try **composition** first: passing \`<AddButton />\` as \`children\` from a high component can avoid drilling entirely.
- Every component using a context re-renders when its value changes. For a value that changes on every keystroke, keep it out of a context that the whole app reads, or split it into a separate context.

For very large apps, teams sometimes use a state library such as Zustand or Redux Toolkit. Reducer plus context covers most small and medium apps.

#### 5. Your turn

1. Create a \`LanguageContext\` with \`'en'\` and \`'yo'\` (Yorùbá) values, and switch a greeting between "Welcome" and "Ẹ kú àbọ̀".
2. Move your Level 1 basket into a \`BasketProvider\` with \`useBasket\`, and delete the basket props from the components in between.
3. Use \`useBasket\` outside the provider on purpose and read the error message.

#### 6. Learn more

- [React: passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
- [React: useContext reference](https://react.dev/reference/react/useContext)
- [React: scaling up with reducer and context](https://react.dev/learn/scaling-up-with-reducer-and-context)`,
          lecture_notes: `#### Key points
- Prop drilling passes data through components that don’t use it; context avoids that.
- createContext(default), provide with <MyContext value={...}> (React 19) or .Provider, read with useContext.
- Every component that uses a context re-renders when its value changes.
- Reducer plus context gives app-wide state; wrap access in a custom hook that checks for the provider.
- Use props for one or two levels, try composition first, and keep fast-changing values out of app-wide contexts.

#### Words to know
- **Prop drilling:** passing props through layers that only forward them.
- **Context:** a way to make a value available to every component below a provider.
- **Provider:** the component that supplies a context value to its children.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_02_02',
          section_id: 'sec_r2_02',
          title: '2.2 Custom hooks: reusing logic',
          type: 'article',
          summary: 'useLocalStorage, useDebounce and useOnlineStatus, separate state per call, the rules of hooks, and when to write one.',
          implementation_tip: 'Custom hooks share logic, not state.',
          content: `### Custom hooks: reusing logic

Tolu notices the same code in three places: "save this state to localStorage and load it back". The search box and the review form both have "wait until the user stops typing" logic. Components share **UI** by being reused; they share **logic** through **custom hooks**.

#### 1. A custom hook is a function that uses hooks

\`\`\`jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default function App() {
  const [isMember, setIsMember] = useLocalStorage('chop-corner-member', false);
  return (
    <>
      <p>Loyalty member: {isMember ? 'yes' : 'no'}</p>
      <button onClick={() => setIsMember(!isMember)}>Toggle membership</button>
    </>
  );
}
\`\`\`

- Its name **starts with \`use\`**. That's how React and the linter know the rules of hooks apply.
- It can call \`useState\`, \`useEffect\` and other hooks, including other custom hooks.
- It returns whatever is useful, here the same \`[value, setter]\` pair as \`useState\`.
- \`useState(() => ...)\` with a function reads localStorage **only on the first render**, not every time.
- The \`try\`/\`catch\` means broken saved data falls back to the default instead of crashing the page.

![Three custom hooks for Chop Corner: useLocalStorage keeps state across visits; useDebounce gives a value only after typing pauses; useOnlineStatus tells whether the device is online. Each component that calls a hook gets its own separate state.](/lesson-images/react-level-2/custom-hooks.svg)

#### 2. Each call gets its own state

A custom hook shares **logic**, not **state**. If the header and the checkout both call \`useLocalStorage('chop-corner-member', false)\`, each has its own \`useState\` inside. They both save to the same key, but changing one doesn't instantly update the other. To share **one** value between components, use context (previous lesson), perhaps with a custom hook inside the provider.

#### 3. useDebounce

\`\`\`jsx
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function MenuSearch() {
  const [text, setText] = useState('');
  const search = useDebounce(text, 300);
  // fetch(\`/api/search?q=\${search}\`) runs only when \`search\` changes
  return <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Search the menu" />;
}
\`\`\`

Every keystroke changes \`text\`, which starts a new timer and **cancels the previous one** in the cleanup function (the function returned from the effect, explained in Module 3). Only when typing pauses for 300 ms does \`debounced\` update.

#### 4. useOnlineStatus

\`\`\`jsx
function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);
  return online;
}
\`\`\`

Now any component can write \`const online = useOnlineStatus();\` and show "You're offline: your order will be sent when you reconnect".

#### 5. The rules of hooks

Hooks rely on being called **in the same order on every render**. So:

1. **Only call hooks at the top level** of a component or custom hook: not inside \`if\`, loops, nested functions or after an early \`return\`.
2. **Only call hooks from React functions**: components and custom hooks, not ordinary functions or class components.

\`\`\`jsx
function DishCard({ dish }) {
  if (!dish) return null;                 // early return…
  const [open, setOpen] = useState(false); // …then a hook: breaks the rules
}
\`\`\`

Move the hook **above** the early return. The **ESLint React hooks plugin**, included in Vite's React template, warns about these mistakes as you type.

#### 6. When to write a custom hook

- When the **same hook logic** appears in two or more components.
- When a component's effect-and-state code is long and has a clear name, such as "useCountdown" or "useBasketTotals". Moving it out makes the component easier to read even if it's used once.
- **Not** for plain calculations with no hooks inside. A normal function such as \`getTotals(lines)\` is simpler; don't call it \`useTotals\`.

#### 7. Your turn

1. Use \`useLocalStorage\` to remember the user's last chosen menu category.
2. Write \`useDocumentTitle(title)\` that sets \`document.title\` in an effect.
3. Write \`useCountdown(seconds)\` for an "order arriving in…" timer, cleaning up its interval.

#### 8. Learn more

- [React: reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [React: rules of hooks](https://react.dev/reference/rules/rules-of-hooks)`,
          lecture_notes: `#### Key points
- A custom hook is a function starting with use that calls other hooks; it shares logic between components.
- Each component calling a custom hook gets its own separate state; use context to share one value.
- useState(() => …) runs the starting calculation only once; guard saved data with try/catch.
- Rules of hooks: call them at the top level, in the same order every render, only from components and hooks.
- Write a custom hook when hook logic repeats or deserves a name; plain calculations stay normal functions.

#### Words to know
- **Custom hook:** your own function that uses React hooks, named useSomething.
- **Rules of hooks:** the two rules that keep hooks in the same order on every render.
- **Lazy initial state:** passing a function to useState so the starting value is calculated once.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_02_03',
          section_id: 'sec_r2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of context and custom hooks.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_09',
              lesson_id: 'les_r2_02_03',
              question: 'What is prop drilling?',
              options: [
                'Testing every prop of a component one by one with a test tool',
                'Passing props through components that only forward them',
                'Deleting unused props from components to keep their code short',
                'Drawing borders around components so you can see the layout clearly',
              ],
              position: 1,
            },
            {
              id: 'q_r2_10',
              lesson_id: 'les_r2_02_03',
              question: 'In React 19, how can you provide a context value?',
              options: [
                'useContext(ThemeContext, "dark")',
                'createContext("dark") inside every component',
                '<ThemeContext.Consumer value="dark" />',
                '<ThemeContext value="dark">…</ThemeContext>',
              ],
              position: 2,
            },
            {
              id: 'q_r2_11',
              lesson_id: 'les_r2_02_03',
              question: 'What happens when a context’s value changes?',
              options: [
                'The whole page reloads so every component can read the new value',
                'Every component using that context re-renders',
                'Only the provider re-renders; the components using it keep their old value',
                'Nothing changes on screen until the user refreshes the browser tab',
              ],
              position: 3,
            },
            {
              id: 'q_r2_12',
              lesson_id: 'les_r2_02_03',
              question: 'Why does useBasket throw an error when there is no provider?',
              options: [
                'To stop the app from loading until a provider has been added',
                'Because every custom hook must throw at least once to be valid',
                'To give a clear message instead of a confusing null error',
                'Because a context can never have a default value in React 19',
              ],
              position: 4,
            },
            {
              id: 'q_r2_13',
              lesson_id: 'les_r2_02_03',
              question: 'What must a custom hook’s name start with?',
              options: [
                'get',
                'hook',
                'use',
                'custom',
              ],
              position: 5,
            },
            {
              id: 'q_r2_14',
              lesson_id: 'les_r2_02_03',
              question: 'Two components call useLocalStorage(\'member\', false). What do they share?',
              options: [
                'Their props, which the hook copies from one component to the other',
                'Nothing, because the second call fails while the first is running',
                'One single state value, so changing it in one updates the other',
                'The logic, but each has its own state',
              ],
              position: 6,
            },
            {
              id: 'q_r2_15',
              lesson_id: 'les_r2_02_03',
              question: 'Which breaks the rules of hooks?',
              options: [
                'Calling useState after an early return',
                'Calling useEffect at the top level',
                'Calling a custom hook from a component',
                'Calling useState at the top of a component',
              ],
              position: 7,
            },
            {
              id: 'q_r2_16',
              lesson_id: 'les_r2_02_03',
              question: 'getTotals(lines) does a calculation with no hooks inside. Should it be called useTotals?',
              options: [
                'No; it should stay a normal function',
                'Yes; every function in React must start with use',
                'Only if it returns a number',
                'Yes; otherwise it will not run',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_03',
      course_id: 'crs_react_level2_70',
      title: 'Module 3: Refs and effects in depth',
      position: 4,
      lessons: [
        {
          id: 'les_r2_03_01',
          section_id: 'sec_r2_03',
          title: '3.1 Refs: remembering without re-rendering',
          type: 'article',
          summary: 'useRef, refs versus state, focusing elements, ref as a prop, storing timer ids, and useId for labels.',
          implementation_tip: 'If it appears on screen, it’s state.',
          content: `### Refs: remembering without re-rendering

State is React's memory: change it and the component re-renders. But some things need remembering **without** updating the screen: a timer's id, the previous value of a prop, or the search box element you want to focus. That's what **refs** are for.

#### 1. useRef

\`\`\`jsx
const countRef = useRef(0);
countRef.current = countRef.current + 1; // no re-render
\`\`\`

\`useRef(initial)\` returns an object \`{ current: initial }\` that **stays the same object** for the component's whole life. You can read and change \`.current\` freely, and React **doesn't re-render** when you do.

![Ref versus state: changing state re-renders the component and updates the screen, and you must treat it as read-only; changing a ref’s current value does not re-render, you can change it directly, and it is meant for values the screen doesn’t show.](/lesson-images/react-level-2/ref-vs-state.svg)

**The rule:** if the value appears on the screen, it's **state**. If it's only used inside event handlers or effects, a **ref** may be right.

#### 2. Refs to page elements: focusing the search box

Pass a ref to a JSX element's \`ref\` attribute and React puts the real DOM element in \`.current\`:

\`\`\`jsx
export default function App() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} aria-label="Search the menu" />
      <button onClick={() => inputRef.current.focus()}>Search</button>
    </>
  );
}
\`\`\`

Clicking **Search** moves the keyboard focus into the box. Other good uses: scrolling a new message into view (\`scrollIntoView()\`), playing or pausing a video, measuring an element's size.

Use DOM refs for things React doesn't manage, like focus, scrolling and media. **Don't** use them to change text or add elements; let state and JSX do that, or React and your changes will fight.

#### 3. Passing a ref to your own component

In React 19, \`ref\` is an ordinary prop for function components:

\`\`\`jsx
function SearchBox({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}

// In the parent:
<SearchBox ref={inputRef} aria-label="Search the menu" />
\`\`\`

(Older code wraps the component in \`forwardRef\`; you'll still see it in tutorials and libraries.)

#### 4. Storing a timer id

\`\`\`jsx
export default function App() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  function start() {
    if (timerRef.current !== null) return;
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  }
  function stop() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  return (
    <>
      <p>Preparing your order: {seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}
\`\`\`

The interval id isn't shown on screen, and \`stop\` needs it later, so a ref is perfect. A normal \`let timer\` variable wouldn't work: it's recreated as \`undefined\` on every render.

#### 5. Don't read or write refs during rendering

React expects rendering to be **pure** (same props and state, same JSX). Reading \`ref.current\` while rendering can show stale values, because changing it doesn't re-render. Read and write refs in **event handlers and effects**. (The one common exception is setting it up once: \`if (ref.current === null) ref.current = createSomething();\`.)

#### 6. useId: labels that always match

Accessible forms connect each \`<label>\` to its input with matching \`htmlFor\` and \`id\`. If a component appears twice on a page, hard-coded ids clash. \`useId\` generates a unique id per component instance:

\`\`\`jsx
function QtyField({ label, value, onChange }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" min="1" value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export default function App() {
  const [jollof, setJollof] = useState(1);
  const [zobo, setZobo] = useState(2);
  return (
    <>
      <QtyField label="Jollof rice" value={jollof} onChange={setJollof} />
      <QtyField label="Zobo" value={zobo} onChange={setZobo} />
    </>
  );
}
\`\`\`

Clicking a label now focuses the right input, and screen readers announce the right name. Don't use \`useId\` for list \`key\`s: keys should come from your data.

#### 7. Your turn

1. When the basket page opens, focus its heading so keyboard and screen-reader users know where they are (hint: \`tabIndex={-1}\` and an effect).
2. Use a ref to count how many times the Add button is clicked, logging the count without showing it.
3. Replace every hard-coded \`id\` in your checkout form with \`useId\`.

#### 8. Learn more

- [React: referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [React: manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [React: useRef reference](https://react.dev/reference/react/useRef)
- [React: useId reference](https://react.dev/reference/react/useId)`,
          lecture_notes: `#### Key points
- useRef returns { current } that persists across renders; changing it doesn’t re-render.
- If a value appears on screen, use state; refs are for values used only in handlers and effects.
- A ref attribute gives you the DOM element: use it for focus, scrolling, media and measuring.
- In React 19, ref is a normal prop for function components; older code uses forwardRef.
- Don’t read or write refs during rendering; use useId to connect labels and inputs.

#### Words to know
- **Ref:** an object whose current value persists without causing re-renders.
- **DOM element:** the real browser element that React created from your JSX.
- **useId:** a hook that generates a unique, stable id for each component instance.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_03_02',
          section_id: 'sec_r2_03',
          title: '3.2 Effects in depth: cleanup, races and when not to use them',
          type: 'article',
          summary: 'What effects are for, dependencies, cleanup, StrictMode’s double run, race conditions and effects you don’t need.',
          implementation_tip: 'Anything an effect starts, its cleanup stops.',
          content: `### Effects in depth: cleanup, races and when not to use them

\`useEffect\` is the most misused hook. Level 1 used it to load the menu. This lesson explains what effects are really for, how dependencies and cleanup work, how to avoid a classic data-loading bug, and when an effect is the wrong tool.

#### 1. What effects are for

An effect **synchronises your component with something outside React**: the network, a timer, browser events, \`document.title\`, a chat connection, a map widget. The question to ask is: *"Does this code run because the component is on the screen, rather than because the user did something?"*

- Loading the menu when the menu page appears: **effect**.
- Sending the order when the user clicks "Place order": **event handler**, not an effect.

#### 2. Dependencies

\`\`\`jsx
useEffect(() => {
  document.title = \`Chop Corner (\${count})\`;
}, [count]);
\`\`\`

The array lists every value from the component that the effect **reads**. React runs the effect after the first render, then again **only when a dependency changes**.

| Dependency array | Effect runs |
|---|---|
| \`[count]\` | After the first render, and whenever \`count\` changes |
| \`[]\` | Once, after the first render |
| None at all | After **every** render (rarely what you want) |

Don't leave dependencies out to "stop it running too often": the effect will then use **stale** values. The ESLint hooks plugin tells you what's missing. If the effect runs too often, the real fix is usually to change what it depends on.

#### 3. Cleanup

An effect can return a **cleanup function**. React calls it **before the effect runs again** and when the component **leaves the screen**:

\`\`\`jsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id);
}, []);
\`\`\`

Without cleanup, leaving and returning to the page would start a second interval, then a third, each adding a second. Anything you **start** in an effect (timers, event listeners, connections, subscriptions), you **stop** in its cleanup.

![An effect’s life: the component renders; the effect runs and starts something; when a dependency changes, the cleanup stops the old one and the effect runs again with the new values; when the component leaves the screen, the cleanup runs one last time.](/lesson-images/react-level-2/effect-lifecycle.svg)

**Why does my effect run twice?** In development, React's \`<StrictMode>\` (which Vite's template uses) mounts every component, **unmounts it, and mounts it again**, on purpose. If your effect has correct cleanup, running it twice does no harm. If it causes a bug, such as two intervals, the bug is real: it would happen in production when users navigate away and back. This double run only happens in development.

#### 4. The race condition when loading data

The dish page loads reviews for the dish in the URL. A user clicks **Jollof rice**, then quickly **Zobo**. Two requests are now in flight. If the Jollof request answers **last**, the Zobo page shows Jollof's reviews.

![The data-loading race: the effect for Jollof rice starts a slow request; the user switches to Zobo and a second request starts; Zobo’s answer arrives first and is shown; then Jollof’s late answer arrives and overwrites it, unless the cleanup marked it as ignored.](/lesson-images/react-level-2/race.svg)

Fix it with a flag set by the cleanup:

\`\`\`jsx
function Reviews({ dishId }) {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    let ignore = false;
    setReviews(null);
    fetch(\`/api/dishes/\${dishId}/reviews\`)
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) setReviews(data);
      });
    return () => {
      ignore = true;
    };
  }, [dishId]);

  if (reviews === null) return <p>Loading reviews…</p>;
  return <p>{reviews.length} reviews</p>;
}

export default function App() {
  const [dishId, setDishId] = useState(1);
  return (
    <>
      <button onClick={() => setDishId(1)}>Jollof rice</button>
      <button onClick={() => setDishId(6)}>Zobo</button>
      <Reviews dishId={dishId} />
    </>
  );
}
\`\`\`

When \`dishId\` changes, the cleanup for the **old** effect sets its \`ignore\` to \`true\`, so the old answer is thrown away when it arrives. You can also cancel the request itself with an \`AbortController\` in the cleanup (\`controller.abort()\`), as in [JavaScript Level 2](/courses/javascript-level-2).

#### 5. You might not need an effect

Many effects in beginners' code shouldn't exist. They make apps slower (an extra render) and buggier. Common cases:

![Four jobs that don’t need an effect: calculating values from state, which you do during rendering; responding to a click, which belongs in the event handler; resetting state when a prop changes, which a key does; and sharing data between components, which lifting state up or context does.](/lesson-images/react-level-2/no-effect.svg)

\`\`\`jsx
// Avoid: an effect to keep \`total\` in sync with \`lines\`
const [total, setTotal] = useState(0);
useEffect(() => setTotal(getTotals(lines).total), [lines]);

// Better: calculate it while rendering
const total = getTotals(lines).total;
\`\`\`

\`\`\`jsx
// Avoid: an effect that reacts to a flag set by a click
useEffect(() => {
  if (submitted) sendOrder(lines);
}, [submitted]);

// Better: do it in the handler that caused it
function handlePlaceOrder() {
  sendOrder(lines);
}
\`\`\`

If a calculation is genuinely slow, \`useMemo\` (Module 4) is the tool, not an effect. For loading data, effects work, but in larger apps a data library or your framework's loader does it better (Module 5).

#### 6. Your turn

1. Add a \`console.log\` to an effect's body and its cleanup, switch dishes, and watch the order in the console (expect the double run in development).
2. Find an effect in your Level 1 app that only calculates something, and replace it with a calculation during rendering.
3. Add the \`ignore\` flag to your menu-loading effect.

#### 7. Learn more

- [React: synchronising with effects](https://react.dev/learn/synchronizing-with-effects)
- [React: you might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [React: lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)`,
          lecture_notes: `#### Key points
- Effects synchronise a component with outside systems; user actions belong in event handlers.
- List every value the effect reads as a dependency; [] means once after the first render.
- Return a cleanup that stops whatever the effect started; StrictMode runs effects twice in development to expose missing cleanup.
- Prevent loading races with an ignore flag (or AbortController) set in the cleanup.
- Don’t use effects to calculate from state, react to clicks, or sync two states: calculate, use handlers, or use a key.

#### Words to know
- **Effect:** code that runs after rendering to sync with something outside React.
- **Cleanup function:** the function an effect returns to undo its work.
- **Race condition:** a bug where the result depends on which slow task finishes first.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_03_03',
          section_id: 'sec_r2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of refs and effects.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_17',
              lesson_id: 'les_r2_03_03',
              question: 'What happens when you change ref.current?',
              options: [
                'The component re-renders straight away to show the new value',
                'The page reloads and the ref goes back to its starting value',
                'React throws an error because refs can only be set once',
                'The value updates but the component does not re-render',
              ],
              position: 1,
            },
            {
              id: 'q_r2_18',
              lesson_id: 'les_r2_03_03',
              question: 'A value is shown on the screen. Should it be a ref or state?',
              options: [
                'A CSS class',
                'State',
                'A global variable',
                'A ref',
              ],
              position: 2,
            },
            {
              id: 'q_r2_19',
              lesson_id: 'les_r2_03_03',
              question: 'Which is a good use of a DOM ref?',
              options: [
                'Moving keyboard focus into the search box',
                'Changing the text of a heading whenever the basket total changes',
                'Adding new items to a list by appending elements to the page',
                'Storing the basket so every component can read and update it',
              ],
              position: 3,
            },
            {
              id: 'q_r2_20',
              lesson_id: 'les_r2_03_03',
              question: 'Why use useId in a reusable form field?',
              options: [
                'To generate keys for every item when the field is used inside a list',
                'To store the input’s current value without using state',
                'So each instance gets a unique id linking label and input',
                'To mark the field as required so the form cannot be sent empty',
              ],
              position: 4,
            },
            {
              id: 'q_r2_21',
              lesson_id: 'les_r2_03_03',
              question: 'Which job belongs in an effect rather than an event handler?',
              options: [
                'Loading the menu when the menu page appears',
                'Sending the order when Place order is clicked',
                'Clearing the basket after a click',
                'Adding a dish when Add is clicked',
              ],
              position: 5,
            },
            {
              id: 'q_r2_22',
              lesson_id: 'les_r2_03_03',
              question: 'An effect starts an interval. What should its cleanup do?',
              options: [
                'Reload the page',
                'Start another interval',
                'Nothing; React clears it',
                'Clear the interval',
              ],
              position: 6,
            },
            {
              id: 'q_r2_23',
              lesson_id: 'les_r2_03_03',
              question: 'Why does an effect run twice in development?',
              options: [
                'Vite always runs every piece of code twice while you develop, to check for errors',
                'StrictMode mounts, unmounts and remounts to expose missing cleanup',
                'It is a known bug in React that the team has not fixed yet in version 19',
                'The dependency array is empty, which makes React run it twice',
              ],
              position: 7,
            },
            {
              id: 'q_r2_24',
              lesson_id: 'les_r2_03_03',
              question: 'What is the best way to keep total in step with lines?',
              options: [
                'A ref updated every second',
                'An effect that sets total when lines changes',
                'Calculate it during rendering',
                'A separate context for total',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_04',
      course_id: 'crs_react_level2_70',
      title: 'Module 4: Rendering and performance',
      position: 5,
      lessons: [
        {
          id: 'les_r2_04_01',
          section_id: 'sec_r2_04',
          title: '4.1 How React renders, and memo, useMemo and useCallback',
          type: 'article',
          summary: 'Render and commit, what causes re-renders, structural fixes, memo, useMemo, useCallback, React Compiler and the Profiler.',
          implementation_tip: 'Measure with the Profiler before optimising.',
          content: `### How React renders, and memo, useMemo and useCallback

Chop Corner's menu page now has 120 dishes after Mrs Adeyemi added the weekend menu, and typing in the search box feels sluggish on older phones. Before reaching for "performance hooks", Tolu needs to understand **when React re-renders** and why. Most slowness disappears once you know that.

#### 1. Render and commit

When something changes, React works in two steps:

1. **Render:** React calls your component functions to find out what the screen *should* look like.
2. **Commit:** React compares the result with last time and changes **only the parts of the page that are different**.

![What happens on a state change: a setter is called; React re-renders that component and its children by calling their functions; it compares the new JSX with the previous result; and it commits only the differences to the real page.](/lesson-images/react-level-2/render-commit.svg)

So "re-rendering" means **calling your function again**, not rebuilding the page. Usually that's fast. It only becomes a problem when a component does **slow work** while rendering, or **many** components re-render many times a second.

#### 2. What causes a re-render

A component re-renders when:

- **its own state changes**;
- **its parent re-renders** (by default, all children re-render too, even if their props didn't change);
- **a context it uses changes**.

Props changing isn't a separate cause: props only change because the parent re-rendered.

#### 3. Fix structure before adding hooks

The cheapest performance wins are design changes from Module 1:

- **Move state down.** If the search text lives in \`App\`, every keystroke re-renders the whole app. Move it into \`MenuPage\` and only the menu re-renders.
- **Pass expensive parts as children.** Content passed as \`children\` from a parent isn't re-rendered when the wrapper's own state changes.
- **Split contexts.** Don't put fast-changing values in a context the whole app reads.

#### 4. memo: skip re-rendering when props are the same

Wrapping a component in \`memo\` tells React: "if my props haven't changed, reuse my last result":

\`\`\`jsx
const DishCard = memo(function DishCard({ dish }) {
  console.log('DishCard rendered:', dish.name);
  return <li>{dish.name}</li>;
});

const dishes = [{ id: 1, name: 'Jollof rice' }, { id: 6, name: 'Zobo' }];

export default function App() {
  const [clicks, setClicks] = useState(0);
  return (
    <>
      <button onClick={() => setClicks(clicks + 1)}>Clicked {clicks}</button>
      <ul>{dishes.map((d) => <DishCard key={d.id} dish={d} />)}</ul>
    </>
  );
}
\`\`\`

Clicking the button re-renders \`App\`, but no new "DishCard rendered" messages appear in the console: the cards are skipped, because each receives the **same \`dish\` object** as before. (In development, StrictMode renders everything twice at the start, so expect four messages before you click.)

**The catch:** \`memo\` compares props with \`Object.is\`, which for objects and functions means "the same object", not "looks the same". If the parent creates a new object or function on every render, \`memo\` never skips:

\`\`\`jsx
// A new object on every render, so memo can't help:
const cardA = <DishCard dish={{ ...d }} />;

// A new function on every render, so memo can't help:
const cardB = <DishCard dish={d} onAdd={() => add(d)} />;
\`\`\`

#### 5. useMemo: remember a calculation

\`\`\`jsx
const visible = useMemo(
  () => dishes.filter((d) => d.name.toLowerCase().includes(search.toLowerCase())),
  [dishes, search],
);
\`\`\`

React runs the calculation on the first render, then reuses the result until \`dishes\` or \`search\` changes. Use it when:

- the calculation is **genuinely slow** (measure it: wrap it in \`console.time('filter')\` and \`console.timeEnd('filter')\`; under about 1 ms isn't worth it), or
- you need the **same object** each render to pass to a \`memo\` component or an effect's dependencies.

#### 6. useCallback: remember a function

\`\`\`jsx
const handleAdd = useCallback((dish) => dispatch({ type: 'added', dish }), [dispatch]);
\`\`\`

\`useCallback(fn, deps)\` returns the **same function** until a dependency changes. It's only useful when that function is passed to a \`memo\` component or used as an effect dependency. On its own, it doesn't make anything faster.

![Three memoisation tools: memo skips re-rendering a component whose props are unchanged; useMemo reuses a calculated value until its dependencies change; useCallback reuses a function until its dependencies change. React Compiler can add these automatically.](/lesson-images/react-level-2/memo-tools.svg)

#### 7. React Compiler

Getting \`memo\`, \`useMemo\` and \`useCallback\` right by hand is fiddly. **React Compiler** is an official build tool that analyses your components and **adds memoisation automatically**. New projects can enable it in Vite with a plugin. If your project uses it, you'll rarely write these hooks yourself, but understanding them helps you read existing code, which is full of them.

#### 8. Measure first: the Profiler

Open **React Developer Tools**, choose the **Profiler** tab, click record, type in the search box, then stop. It shows which components rendered, how often, and how long each took. Turn on **"Highlight updates when components render"** in its settings to watch re-renders flash on the page. **Optimise only what the Profiler shows is slow.**

#### 9. Your turn

1. Add \`console.log('render', dish.name)\` to a dish card, type in the search, and count the logs. Then move the search state down and count again.
2. Wrap the card in \`memo\` and check, in the Profiler, that cards are skipped when unrelated state changes.
3. Find a \`useCallback\` in a tutorial or project that isn't passed to a \`memo\` component or effect, and explain why it isn't helping.

#### 10. Learn more

- [React: memo](https://react.dev/reference/react/memo)
- [React: useMemo](https://react.dev/reference/react/useMemo)
- [React: useCallback](https://react.dev/reference/react/useCallback)
- [React: React Compiler](https://react.dev/learn/react-compiler)
- [React: Profiler](https://react.dev/reference/react/Profiler)`,
          lecture_notes: `#### Key points
- Rendering calls your components; committing changes only the differences on the page.
- A component re-renders when its state changes, its parent re-renders, or a context it uses changes.
- Fix structure first: move state down, pass expensive parts as children, split contexts.
- memo skips re-rendering when props are the same objects; useMemo reuses values; useCallback reuses functions.
- React Compiler can add memoisation automatically; always measure with the Profiler first.

#### Words to know
- **Render:** React calling your component to work out the UI.
- **Commit:** React applying the differences to the real page.
- **Memoisation:** remembering a result so the work isn’t repeated.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_04_02',
          section_id: 'sec_r2_04',
          title: '4.2 Transitions and keeping big pages responsive',
          type: 'article',
          summary: 'Urgent and non-urgent updates, useDeferredValue, useTransition, long lists and keys.',
          implementation_tip: 'Never defer the text in an input.',
          content: `### Transitions and keeping big pages responsive

Even with good structure, some updates are heavy: filtering hundreds of dishes with pictures, or switching to a page with a large table. React lets you mark some updates as **less urgent**, so typing and clicking stay smooth while the heavy part catches up.

#### 1. Urgent and non-urgent updates

When you type in the search box, two things change:

- the **text in the box**, which must update **instantly**, or typing feels broken;
- the **list of results**, which can lag a fraction of a second without anyone minding.

React's **transitions** let you say which is which. Urgent updates interrupt non-urgent ones, so the input never freezes.

![Without and with a deferred value: without it, every keystroke waits for the whole list to re-render, so typing lags; with useDeferredValue, the input updates immediately and the list re-renders in the background, catching up when typing pauses.](/lesson-images/react-level-2/transitions.svg)

#### 2. useDeferredValue

\`\`\`jsx
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 4, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 5, name: 'Moi moi', price: 700, category: 'Sides' },
  { id: 6, name: 'Zobo', price: 400, category: 'Drinks' },
  { id: 7, name: 'Chapman', price: 900, category: 'Drinks' },
];

function DishList({ search }) {
  const term = search.trim().toLowerCase();
  const found = menu.filter((d) => d.name.toLowerCase().includes(term));
  if (found.length === 0) return <p>No dishes match “{search}”.</p>;
  return <ul>{found.map((d) => <li key={d.id}>{d.name}</li>)}</ul>;
}

export default function App() {
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const isStale = search !== deferredSearch;
  return (
    <>
      <input aria-label="Search the menu" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div style={{ opacity: isStale ? 0.6 : 1 }}>
        <DishList search={deferredSearch} />
      </div>
    </>
  );
}
\`\`\`

- \`search\` updates immediately, so the input is always responsive.
- \`deferredSearch\` **lags behind** while React is busy, then catches up.
- When they differ, the old results are dimmed, a cheap "updating" hint.
- For the list to actually skip work while typing, \`DishList\` should be wrapped in \`memo\` (or the project should use React Compiler), so it only re-renders when \`deferredSearch\` changes.

#### 3. useTransition

\`useDeferredValue\` defers a **value**. \`useTransition\` marks a **state update** as non-urgent, and gives you an \`isPending\` flag:

\`\`\`jsx
function MenuTabs() {
  const [tab, setTab] = useState('Mains');
  const [isPending, startTransition] = useTransition();

  function selectTab(next) {
    startTransition(() => {
      setTab(next);
    });
  }

  return (
    <>
      {['Mains', 'Sides', 'Drinks'].map((t) => (
        <button key={t} onClick={() => selectTab(t)} aria-pressed={tab === t}>{t}</button>
      ))}
      {isPending && <p>Loading…</p>}
      <CategoryPage category={tab} />
    </>
  );
}
\`\`\`

If \`CategoryPage\` is slow to render, clicking a tab no longer freezes the page: the old tab stays visible with a "Loading…" note, and clicking another tab interrupts the first. **Don't** put input typing inside a transition: the text box itself must update urgently.

#### 4. Long lists

Rendering 1,000 rows at once is slow however clever your hooks are. Options, simplest first:

1. **Show fewer:** paginate ("Show 20 more") or filter by category first.
2. **Lighter rows:** remove heavy images or nested components from each row; use \`loading="lazy"\` on images so offscreen pictures load later.
3. **Virtualise:** only render the rows currently on screen, using a library such as **TanStack Virtual** or **react-window**. Worth it for hundreds or thousands of rows.

#### 5. Keys and performance

Stable **keys** from your data (\`key={dish.id}\`) let React move existing rows when a list is sorted or filtered. Using the array index as a key makes React re-render or mix up rows (and their state, such as a typed quantity) when items move. That's both a performance and a correctness problem.

#### 6. Your turn

1. Make a fake slow \`DishList\` by adding a loop that wastes 2 ms per dish, and feel the lag when typing.
2. Add \`useDeferredValue\` and \`memo\`, and compare.
3. Add "Show more" pagination that shows 20 dishes at a time.

#### 7. Learn more

- [React: useDeferredValue](https://react.dev/reference/react/useDeferredValue)
- [React: useTransition](https://react.dev/reference/react/useTransition)`,
          lecture_notes: `#### Key points
- Urgent updates (typing) should never wait for heavy, non-urgent updates (big lists).
- useDeferredValue gives a lagging copy of a value; compare it with the live value to show staleness.
- useTransition marks a state update as non-urgent and gives isPending; never wrap text input updates.
- Deferring helps most when the slow component is memoised (or React Compiler is used).
- For long lists: show fewer, lighten rows, lazy-load images, or virtualise; use stable data keys.

#### Words to know
- **Transition:** a state update marked as non-urgent.
- **Deferred value:** a copy of a value that updates after urgent work is done.
- **Virtualisation:** rendering only the list rows currently visible.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_04_03',
          section_id: 'sec_r2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of rendering and performance.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_25',
              lesson_id: 'les_r2_04_03',
              question: 'What does React do in the commit step?',
              options: [
                'Changes only the parts of the page that are different',
                'Saves the current state to localStorage so it survives a reload',
                'Rebuilds the whole page from scratch so nothing old is left on screen',
                'Calls every component in the app again to check for changes',
              ],
              position: 1,
            },
            {
              id: 'q_r2_26',
              lesson_id: 'les_r2_04_03',
              question: 'A parent re-renders. By default, what happens to its children?',
              options: [
                'Only children with state re-render',
                'Nothing; children never re-render',
                'They are removed',
                'They re-render too',
              ],
              position: 2,
            },
            {
              id: 'q_r2_27',
              lesson_id: 'les_r2_04_03',
              question: 'Typing in a search box in App re-renders the whole app. What is the first fix to try?',
              options: [
                'Add useCallback to every event handler in every component',
                'Use a ref for the search text so typing never causes a render',
                'Move the search state down into the menu page',
                'Wrap every component in the app in memo so none of them re-render',
              ],
              position: 3,
            },
            {
              id: 'q_r2_28',
              lesson_id: 'les_r2_04_03',
              question: 'A memo component receives dish={{ ...d }} from its parent. Why does memo not help?',
              options: [
                'memo needs a key prop before it can compare the old and new props',
                'memo only works when every prop is a string or a number',
                'Spread syntax switches memo off for the whole component',
                'A new object is created on every render',
              ],
              position: 4,
            },
            {
              id: 'q_r2_29',
              lesson_id: 'les_r2_04_03',
              question: 'When is useMemo worth using?',
              options: [
                'For every single value in every component, so that nothing is ever calculated twice on any page',
                'For a measurably slow calculation, or to keep the same object for memo or effects',
                'To store data permanently so it survives a page reload',
                'Instead of useState whenever a value changes after a click',
              ],
              position: 5,
            },
            {
              id: 'q_r2_30',
              lesson_id: 'les_r2_04_03',
              question: 'What does React Compiler do?',
              options: [
                'Converts React components to plain HTML files that need no JavaScript',
                'Removes all effects from components and replaces them with events',
                'Adds memoisation to components automatically',
                'Translates JavaScript files into TypeScript and adds types for you',
              ],
              position: 6,
            },
            {
              id: 'q_r2_31',
              lesson_id: 'les_r2_04_03',
              question: 'What does useDeferredValue give you?',
              options: [
                'A copy of a value that lags behind while React is busy',
                'A value that is saved in localStorage and loaded on the next visit',
                'A value that never changes after the first render of the component',
                'The state that the previous page had before the user moved away',
              ],
              position: 7,
            },
            {
              id: 'q_r2_32',
              lesson_id: 'les_r2_04_03',
              question: 'Which update should never be wrapped in startTransition?',
              options: [
                'Redrawing a slow chart when the user picks a new month',
                'Updating the text in an input as the user types',
                'Showing a large filtered list after the search text changes',
                'Switching to a heavy tab full of charts and long tables',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_05',
      course_id: 'crs_react_level2_70',
      title: 'Module 5: Pages and data',
      position: 6,
      lessons: [
        {
          id: 'les_r2_05_01',
          section_id: 'sec_r2_05',
          title: '5.1 Pages with React Router',
          type: 'article',
          summary: 'Installing, routes, URL parameters, layouts with Outlet, Link and NavLink, useNavigate, hosting and frameworks.',
          implementation_tip: 'Use Link for internal links, never a plain <a>.',
          content: `### Pages with React Router

Chop Corner version 3 needs real pages: the home page, the menu, a page for each dish, the basket and checkout. Each needs its own web address, so customers can share a link to a dish, use the browser's Back button, and bookmark the checkout. **React Router** is the most widely used library for this.

#### 1. Install and wrap the app

\`\`\`bash
npm install react-router
\`\`\`

\`\`\`jsx
// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
\`\`\`

\`BrowserRouter\` connects your app to the browser's address bar and history.

#### 2. Define the routes

\`\`\`jsx
// src/App.jsx
import { Routes, Route } from 'react-router';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import MenuPage from './pages/MenuPage.jsx';
import DishPage from './pages/DishPage.jsx';
import BasketPage from './pages/BasketPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="menu/:dishId" element={<DishPage />} />
        <Route path="basket" element={<BasketPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
\`\`\`

![Chop Corner’s routes: a Layout route wraps every page with the header and footer; inside it, the index route is the home page, then menu, menu/:dishId for each dish, basket, checkout, and an asterisk route that shows Not found for any other address.](/lesson-images/react-level-2/routes.svg)

- \`path="menu/:dishId"\` has a **URL parameter**: \`/menu/1\`, \`/menu/6\` and so on all show \`DishPage\`.
- \`index\` is the page shown at the parent's own address (\`/\`).
- \`path="*"\` matches anything not matched above: your **"page not found"**.

#### 3. A shared layout with Outlet

The route with \`element={<Layout />}\` and no path wraps every page. \`Layout\` decides where the current page appears with **\`<Outlet />\`**:

\`\`\`jsx
import { NavLink, Outlet } from 'react-router';

export default function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/basket">Basket</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Chop Corner, Ibadan</footer>
    </>
  );
}
\`\`\`

The header and footer stay put while \`<Outlet />\` swaps pages.

#### 4. Links, not \`<a href>\`

Use \`<Link to="/menu">\` or \`<NavLink to="/menu">\` for links **inside** your app. A plain \`<a href="/menu">\` makes the browser download the whole app again and **loses all state**, including the basket if it isn't saved. \`NavLink\` also marks the link for the current page (with an \`active\` class and \`aria-current="page"\`), so you can style it and screen readers announce it.

For links to **other** websites, a normal \`<a href="https://…">\` is right.

#### 5. Reading URL parameters

\`\`\`jsx
import { useParams, Link } from 'react-router';
import { menu } from '../menu.js';

export default function DishPage() {
  const { dishId } = useParams();
  const dish = menu.find((d) => d.id === Number(dishId));
  if (!dish) {
    return (
      <>
        <h1>Dish not found</h1>
        <Link to="/menu">Back to the menu</Link>
      </>
    );
  }
  return <h1>{dish.name}: ₦{dish.price.toLocaleString('en-NG')}</h1>;
}
\`\`\`

URL parameters are always **text**, so convert with \`Number(...)\` before comparing with numeric ids. Always handle the "not found" case: people mistype addresses and share old links.

Query strings such as \`/menu?category=Drinks\` are read and set with the **\`useSearchParams\`** hook. They're good for filters, because the filter survives a refresh and can be shared as a link.

#### 6. Moving the user in code

After a successful checkout, send the customer to a confirmation page:

\`\`\`jsx
import { useNavigate } from 'react-router';

function CheckoutButton() {
  const navigate = useNavigate();
  async function placeOrder() {
    const order = await sendOrder();
    navigate(\`/orders/\${order.id}\`, { replace: true });
  }
  return <button onClick={placeOrder}>Place order</button>;
}
\`\`\`

\`replace: true\` swaps the checkout page in the history, so pressing Back doesn't return to a form that's already been submitted.

#### 7. Hosting a routed app

When someone opens \`https://chopcorner.example/menu/6\` directly, the **server** receives a request for \`/menu/6\`, a file that doesn't exist. Static hosts must be told to serve \`index.html\` for every address, so React Router can show the right page. On Netlify that's a \`_redirects\` file with \`/* /index.html 200\`; Vercel, Cloudflare Pages and others have similar settings. Without it, refreshing any page except the home page shows the host's "404 not found".

#### 8. Frameworks

React Router can also run as a full **framework** (with data loading, server rendering and more), and **Next.js** is another popular React framework. React's own documentation recommends a framework for new production apps. What you learn here, routes, layouts, links and parameters, carries straight over.

#### 9. Your turn

1. Add React Router to your app with Home, Menu, Dish and Basket pages and a shared layout.
2. Make each dish card link to its dish page, and add a working "Dish not found" page.
3. Add a \`?category=\` filter to the menu page with \`useSearchParams\`.

#### 10. Learn more

- [React Router: installation](https://reactrouter.com/start/declarative/installation)
- [React Router: routing](https://reactrouter.com/start/declarative/routing)
- [React Router: navigating](https://reactrouter.com/start/declarative/navigating)
- [React Router: URL values](https://reactrouter.com/start/declarative/url-values)`,
          lecture_notes: `#### Key points
- npm install react-router; wrap the app in BrowserRouter; define pages with Routes and Route.
- :dishId is a URL parameter read with useParams (always text); path="*" is the not-found page.
- A layout route renders shared parts and an <Outlet /> where the current page appears.
- Use Link or NavLink inside the app (plain <a> reloads and loses state); useNavigate moves in code.
- Static hosts must serve index.html for every address; frameworks build on the same ideas.

#### Words to know
- **Route:** a rule linking a web address to a component.
- **URL parameter:** a changing part of an address, such as :dishId.
- **Outlet:** the place in a layout where the current child route appears.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_05_02',
          section_id: 'sec_r2_05',
          title: '5.2 Loading data, Suspense and error boundaries',
          type: 'article',
          summary: 'The four states, a useFetch hook, data libraries, lazy and Suspense, and error boundaries.',
          implementation_tip: 'Design loading, error, empty and success states.',
          content: `### Loading data, Suspense and error boundaries

Real apps wait for things: data from the server, code for a page, a slow connection. And sometimes things go wrong. This lesson covers how to show **loading, error and empty states** well, how to load page code only when it's needed, and how to stop one broken component from blanking the whole app.

#### 1. Every request has four states

![Every data request has four states to design for: loading, while waiting; error, when it fails, with a way to try again; empty, when it succeeds with no results; and success, showing the data.](/lesson-images/react-level-2/four-states.svg)

Beginners often build only the success state. Users on slow mobile data see a blank page, and when the server is down they see nothing at all.

#### 2. A useFetch custom hook

Combining Module 2 and Module 3, a reusable hook that handles all four states and avoids the race condition:

\`\`\`jsx
function useFetch(url) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState({ status: 'loading', data: null, error: null });
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then((data) => {
        if (!ignore) setState({ status: 'success', data, error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ status: 'error', data: null, error });
      });
    return () => {
      ignore = true;
    };
  }, [url, attempt]);

  return { ...state, retry: () => setAttempt((a) => a + 1) };
}

export default function App() {
  const { status, data, retry } = useFetch('/api/orders');
  if (status === 'loading') return <p>Loading your orders…</p>;
  if (status === 'error') {
    return (
      <>
        <p>Sorry, we couldn’t load your orders.</p>
        <button onClick={retry}>Try again</button>
      </>
    );
  }
  if (data.length === 0) return <p>No orders yet. Your first jollof is waiting!</p>;
  return <ul>{data.map((o) => <li key={o.id}>Order {o.id}</li>)}</ul>;
}
\`\`\`

Changing \`attempt\` re-runs the effect, so **Try again** works without reloading the page.

#### 3. Data libraries

A hand-written hook is great for learning. Production apps usually use a **data-fetching library** such as **TanStack Query**, which adds caching (going back to a page shows the data instantly), refetching when the user returns to the tab, retries, and updating the data after a change:

\`\`\`jsx
const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['orders'],
  queryFn: () => fetch('/api/orders').then((r) => r.json()),
});
\`\`\`

Frameworks (React Router's framework mode, Next.js) also provide their own data loading. The four states are the same whichever you use.

#### 4. Loading page code only when needed: lazy and Suspense

Vite puts your whole app into one JavaScript file by default. The checkout page, with its form library, isn't needed until the end, so why make every visitor download it first? **\`lazy\`** splits it into a separate file loaded on demand, and **\`<Suspense>\`** shows a fallback while it loads:

\`\`\`jsx
import { lazy, Suspense } from 'react';

const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));

<Route
  path="checkout"
  element={
    <Suspense fallback={<p>Loading checkout…</p>}>
      <CheckoutPage />
    </Suspense>
  }
/>
\`\`\`

- \`lazy\` takes a function returning a dynamic \`import()\`. Call it at the **top level** of a file, never inside a component.
- \`Suspense\` shows its \`fallback\` while anything inside it is still loading. Libraries such as TanStack Query can also use Suspense for data.
- Split by **page**, not by tiny component; each split is an extra network request.

![Lazy loading with Suspense: the visitor opens the checkout; Suspense shows “Loading checkout…”; the browser downloads the separate checkout file; the real page appears.](/lesson-images/react-level-2/suspense.svg)

#### 5. Error boundaries

If a component throws an error while rendering (say, \`order.items.map\` when \`items\` is missing), React **removes the whole app from the screen**. A blank white page is the worst possible experience. An **error boundary** catches errors from the components inside it and shows a fallback instead.

Error boundaries are one of the few things still written as **class components**:

\`\`\`jsx
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Send to an error-tracking service here
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Usage
<ErrorBoundary fallback={<p>Something went wrong with the reviews. The rest of the page still works.</p>}>
  <Reviews dishId={dish.id} />
</ErrorBoundary>
\`\`\`

You write it once and reuse it (or use the popular \`react-error-boundary\` package). Put one around the **whole app** as a last resort, and smaller ones around **risky sections** like reviews or a map, so the rest of the page keeps working.

Error boundaries catch errors **during rendering**. They don't catch errors in event handlers or in promises: handle those with \`try\`/\`catch\` and state, as in \`useFetch\`.

#### 6. Your turn

1. Load your menu with \`useFetch\`, and test all four states: slow (DevTools, Network, **Slow 4G**), offline, empty (\`[]\`) and normal.
2. Lazy-load the checkout page, run \`npm run build\`, and find the separate file in \`dist/assets\`.
3. Wrap the reviews in an error boundary, make the component throw on purpose, and check the rest of the page survives.

#### 7. Learn more

- [React: lazy](https://react.dev/reference/react/lazy)
- [React: Suspense](https://react.dev/reference/react/Suspense)
- [React: Component (catching rendering errors with an error boundary)](https://react.dev/reference/react/Component)
- [TanStack Query: overview](https://tanstack.com/query/latest/docs/framework/react/overview)`,
          lecture_notes: `#### Key points
- Design loading, error (with Try again), empty and success states for every request.
- A useFetch hook can handle all four states, check res.ok, ignore stale responses and retry.
- Data libraries such as TanStack Query add caching, refetching and retries.
- lazy plus Suspense splits page code into separate files loaded on demand, with a fallback.
- Error boundaries catch rendering errors and show a fallback; handle event and promise errors yourself.

#### Words to know
- **Code splitting:** dividing the app into files loaded only when needed.
- **Fallback:** what Suspense or an error boundary shows instead of the real content.
- **Error boundary:** a component that catches rendering errors in the components inside it.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_05_03',
          section_id: 'sec_r2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of routing and data loading.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_33',
              lesson_id: 'les_r2_05_03',
              question: 'Which component connects the app to the browser’s address bar?',
              options: [
                'Suspense, which waits for lazy pages',
                'BrowserRouter',
                'Outlet, which shows the current page',
                'NavLink, which highlights the active link',
              ],
              position: 1,
            },
            {
              id: 'q_r2_34',
              lesson_id: 'les_r2_05_03',
              question: 'What does path="menu/:dishId" match?',
              options: [
                'Every address in the app, because :dishId matches anything at all',
                'Only /menu/:dishId, typed in literally with the colon',
                'Addresses such as /menu/1 and /menu/6',
                'Only the address /menu, with nothing after it',
              ],
              position: 2,
            },
            {
              id: 'q_r2_35',
              lesson_id: 'les_r2_05_03',
              question: 'Why convert useParams().dishId with Number() before comparing with dish.id?',
              options: [
                'Numbers are faster to compare than text in every browser',
                'URL parameters are always text',
                'React Router requires every parameter to be converted first',
                'useParams returns an array, and Number() picks the first item',
              ],
              position: 3,
            },
            {
              id: 'q_r2_36',
              lesson_id: 'les_r2_05_03',
              question: 'Where does the current page appear in a layout route?',
              options: [
                'In a new browser tab that opens beside the current one',
                'Inside the <nav> element, next to the list of links',
                'At the bottom of every page, after the footer of the layout',
                'Wherever the layout renders <Outlet />',
              ],
              position: 4,
            },
            {
              id: 'q_r2_37',
              lesson_id: 'les_r2_05_03',
              question: 'Why use <Link to="/menu"> instead of <a href="/menu"> inside the app?',
              options: [
                'A plain link reloads the app and loses its state',
                'Link makes the text bold and adds the active styles automatically',
                'Link works offline, while a plain link always needs the internet',
                'Plain <a> links are not allowed anywhere in JSX code',
              ],
              position: 5,
            },
            {
              id: 'q_r2_38',
              lesson_id: 'les_r2_05_03',
              question: 'Refreshing /menu/6 on a static host shows a 404. What is missing?',
              options: [
                'A rule to serve index.html for every address',
                'A second BrowserRouter inside the first one for the dish pages',
                'A Suspense boundary around the routes so the page can load',
                'A useEffect in DishPage that loads the dish after the 404 appears',
              ],
              position: 6,
            },
            {
              id: 'q_r2_39',
              lesson_id: 'les_r2_05_03',
              question: 'What does lazy(() => import(\'./CheckoutPage.jsx\')) do?',
              options: [
                'Makes the checkout page load faster for search engines and crawlers',
                'Deletes the checkout code from the browser once the order is placed',
                'Delays rendering the checkout by one second so the menu shows first',
                'Loads the checkout code only when it is needed',
              ],
              position: 7,
            },
            {
              id: 'q_r2_40',
              lesson_id: 'les_r2_05_03',
              question: 'What does an error boundary catch?',
              options: [
                'Syntax errors in the build, before the app even starts running',
                'Failed fetch requests, such as the server returning status 500',
                'Errors thrown while rendering the components inside it',
                'Errors in event handlers, such as a click that fails to add a dish',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_06',
      course_id: 'crs_react_level2_70',
      title: 'Module 6: Quality',
      position: 7,
      lessons: [
        {
          id: 'les_r2_06_01',
          section_id: 'sec_r2_06',
          title: '6.1 Testing React components',
          type: 'article',
          summary: 'Vitest and React Testing Library, queries, user-event, stubbing fetch, providers and routers in tests, and what to test.',
          implementation_tip: 'Find elements by role and name, like a user.',
          content: `### Testing React components

Each Chop Corner release, Tolu clicks through every page on a phone and a laptop. It takes forty minutes, and last month a broken "Remove" button still slipped through. **Component tests** check what users see and do, automatically, in seconds.

#### 1. The tools

- **Vitest:** the test runner, built for Vite projects.
- **React Testing Library:** renders components into a simulated page and finds elements the way **users** do.
- **user-event:** simulates real clicking and typing.
- **jest-dom:** adds readable checks such as \`toBeInTheDocument()\`.
- **jsdom:** the simulated browser that runs inside Node.

\`\`\`bash
npm install --save-dev vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
\`\`\`

In \`vite.config.js\`, add a \`test\` section, and create the setup file it names:

\`\`\`js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
\`\`\`

\`\`\`js
// src/setupTests.js
import '@testing-library/jest-dom/vitest';
\`\`\`

Add \`"test": "vitest"\` to the \`scripts\` in \`package.json\`, then run \`npm test\`. Vitest re-runs the tests every time you save.

#### 2. Your first component test

\`\`\`jsx
// src/BasketSummary.test.jsx
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import BasketSummary from './BasketSummary.jsx';

test('shows the item count and subtotal', () => {
  const lines = [
    { id: 1, name: 'Jollof rice', price: 1500, qty: 2 },
    { id: 6, name: 'Zobo', price: 400, qty: 3 },
  ];
  render(<BasketSummary lines={lines} />);
  expect(screen.getByText('5 items, ₦4,200')).toBeInTheDocument();
});
\`\`\`

\`render\` puts the component on a fresh simulated page; \`screen\` searches it.

#### 3. Find elements the way users do

React Testing Library's guiding idea: **the more your tests resemble the way your software is used, the more confidence they give you.** Users don't see class names or state. They see buttons, labels, headings and text. Use queries in roughly this order:

![Choosing a query, best first: getByRole with an accessible name, such as a button named Add jollof rice; getByLabelText for form fields; getByText for non-interactive text; and getByTestId only as a last resort.](/lesson-images/react-level-2/queries.svg)

A bonus: if \`getByRole('button', { name: 'Remove Zobo' })\` can't find your button, it's often because the button isn't accessible (for example, a clickable \`<div>\`, or an icon with no label). The test pushes you to fix real problems.

| Query type | If nothing matches | Use for |
|---|---|---|
| \`getBy…\` | Throws an error | Things that should be there now |
| \`queryBy…\` | Returns \`null\` | Checking something is **not** there |
| \`findBy…\` | Waits, then throws | Things that appear later (after loading) |

#### 4. Interactions with user-event

\`\`\`jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import App from './App.jsx';

test('adding dishes updates the basket count', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Add Jollof rice' }));
  await user.click(screen.getByRole('button', { name: 'Add Jollof rice' }));
  expect(screen.getByText('Basket: 2')).toBeInTheDocument();
});

test('search shows a message when nothing matches', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByRole('textbox', { name: 'Search the menu' }), 'pizza');
  expect(await screen.findByText('No dishes match “pizza”.')).toBeInTheDocument();
});
\`\`\`

\`user-event\` actions are \`async\`, so \`await\` them.

#### 5. Testing loading data

Don't call the real server in tests: it's slow and unreliable. Replace \`fetch\` with a fake:

\`\`\`jsx
import { render, screen } from '@testing-library/react';
import { test, expect, vi, afterEach } from 'vitest';
import Orders from './Orders.jsx';

afterEach(() => vi.unstubAllGlobals());

test('shows orders after loading', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => [{ id: 41 }] })));
  render(<Orders />);
  expect(screen.getByText('Loading your orders…')).toBeInTheDocument();
  expect(await screen.findByText('Order 41')).toBeInTheDocument();
});

test('shows an error with a retry button when the server fails', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 500 })));
  render(<Orders />);
  expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument();
});
\`\`\`

Larger projects often use **Mock Service Worker (MSW)** to fake a whole API in the same way for tests and development.

#### 6. Components that need providers or a router

A component that calls \`useBasket\` or \`useParams\` needs its provider or router in the test. Wrap it:

\`\`\`jsx
import { MemoryRouter, Routes, Route } from 'react-router';

render(
  <BasketProvider>
    <MemoryRouter initialEntries={['/menu/6']}>
      <Routes>
        <Route path="/menu/:dishId" element={<DishPage />} />
      </Routes>
    </MemoryRouter>
  </BasketProvider>,
);
\`\`\`

\`MemoryRouter\` keeps the address in memory, so you can start the test on any page.

#### 7. What to test

- **Test behaviour, not implementation.** "Clicking Add twice shows Basket: 2" survives refactoring; "the reducer was called with \`added\`" breaks whenever you reorganise code.
- **Cover the important journeys:** adding and removing, the delivery rules (₦9,999 versus ₦10,000, members), search with no results, form errors, loading and error states.
- **Test pure logic directly:** reducers and \`getTotals\` are plain functions; test them without rendering anything, as in [JavaScript Level 2](/courses/javascript-level-2).
- Keep a few **end-to-end tests** with Playwright for the full order journey in a real browser.

#### 8. Your turn

1. Set up Vitest and React Testing Library in your project, and make the first test pass.
2. Test your basket: add two dishes, remove one, and check the count and total.
3. Test the menu page's loading and error states with a stubbed \`fetch\`.

#### 9. Learn more

- [React Testing Library: introduction](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Library: about queries](https://testing-library.com/docs/queries/about/)
- [Testing Library: user-event](https://testing-library.com/docs/user-event/intro/)
- [jest-dom matchers](https://github.com/testing-library/jest-dom)
- [Vitest: getting started](https://vitest.dev/guide/)`,
          lecture_notes: `#### Key points
- Vitest runs tests; React Testing Library renders components; user-event simulates clicks and typing; jest-dom adds readable checks.
- Find elements as users do: getByRole with a name first, then labels and text; test ids last.
- getBy throws, queryBy returns null for absence, findBy waits for things that appear later.
- Stub fetch (or use MSW) for loading tests; wrap components in their providers or a MemoryRouter.
- Test behaviour, not implementation; test reducers and calculations directly.

#### Words to know
- **jsdom:** a simulated browser that runs inside Node for tests.
- **Query:** a function that finds elements on the rendered page.
- **Stub:** a fake replacement for something like fetch during a test.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_06_02',
          section_id: 'sec_r2_06',
          title: '6.2 Forms with actions, accessibility and safety',
          type: 'article',
          summary: 'useActionState and form actions, validation, accessibility essentials, React safety, TypeScript and AI.',
          implementation_tip: 'Every input needs a label and a name.',
          content: `### Forms with actions, accessibility and safety

The checkout is where Chop Corner makes its money, and where most apps lose customers. This lesson builds the checkout form with React 19's **form actions**, makes it work for everyone (including keyboard and screen-reader users), and covers the safety rules every React developer needs.

#### 1. Form actions and useActionState

In Level 1, forms used \`onSubmit\`, \`e.preventDefault()\` and a state for every field. React 19 adds a simpler pattern: pass a function to the form's **\`action\`**, and React gives it the form's data:

\`\`\`jsx
async function placeOrder(previousState, formData) {
  const name = String(formData.get('name')).trim();
  const phone = String(formData.get('phone')).trim();
  if (name === '') return { error: 'Please enter your name.' };
  if (!/^0\\d{10}$/.test(phone)) return { error: 'Please enter an 11-digit phone number starting with 0.' };
  await new Promise((r) => setTimeout(r, 10)); // pretend to send the order
  return { message: \`Thank you, \${name}! We’ll call \${phone} to confirm.\` };
}

export default function App() {
  const [state, formAction, isPending] = useActionState(placeOrder, {});
  if (state.message) return <p role="status">{state.message}</p>;
  return (
    <form action={formAction}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" />
      <label htmlFor="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" />
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>{isPending ? 'Placing order…' : 'Place order'}</button>
    </form>
  );
}
\`\`\`

![How useActionState works: the user submits the form; React calls the action with the previous state and the form data; isPending is true while it runs; the action returns the new state, such as an error or a thank-you message; the component re-renders with it.](/lesson-images/react-level-2/form-action.svg)

- \`useActionState(action, initialState)\` returns the **latest state**, a **\`formAction\`** to put on the form, and **\`isPending\`**.
- Inputs need a **\`name\`**: that's how \`formData.get('phone')\` finds them. They don't need state of their own.
- The action can be \`async\`; React tracks the pending state for you, so you can disable the button and avoid double orders.
- In frameworks that support **server functions**, the same form can send its data straight to the server.

Controlled inputs from Level 1 are still right when you need the value **as the user types**, for instance live search, or showing the total as the quantity changes.

#### 2. Validation: browser, app and server

- **Browser:** attributes such as \`required\`, \`type="email"\` and \`minLength\` give instant, built-in messages.
- **Your app:** checks like the phone pattern above, with clear messages next to the field.
- **The server:** must check **everything again** (prices, quantities, who's allowed). Anyone can send a request without your form.

#### 3. Accessibility: apps everyone can use

Around one in six people worldwide lives with a significant disability, according to the World Health Organization, and everyone benefits from clear, keyboard-friendly pages. The essentials for React apps:

![Accessibility essentials: use real HTML elements such as button and label; give every input a label; make everything work with the keyboard and keep focus visible; announce changes with role status or alert; and give images useful alt text.](/lesson-images/react-level-2/a11y.svg)

- **Use semantic elements.** \`<button>\` is focusable and works with Enter and Space automatically; \`<div onClick>\` does neither. Use \`<nav>\`, \`<main>\`, headings in order (\`h1\`, then \`h2\`), and lists for lists.
- **Label everything.** Every input needs a \`<label>\` (connect them with \`useId\`). Icon-only buttons need a name: \`<button aria-label="Remove Zobo">✕</button>\`.
- **Keyboard and focus.** Try your app with only Tab, Shift+Tab, Enter and Escape. After moving to a new page, put focus on the main heading (Module 3's ref example). Never remove focus outlines without a visible replacement.
- **Announce changes.** When "Zobo added to basket" appears, screen-reader users won't see it unless it's in a live region such as \`<p role="status">\`. Errors use \`role="alert"\`.
- **Images.** Meaningful pictures need \`alt\` text describing them ("Jollof rice with fried plantain"); decorative ones get \`alt=""\`.
- **Colour.** Don't rely on colour alone ("fields in red are wrong"), and keep enough contrast.

Check with the **Lighthouse** accessibility audit in Chrome DevTools, a free browser extension such as **axe DevTools**, and by actually using the keyboard and a screen reader (NVDA on Windows, VoiceOver on Mac and iPhone, TalkBack on Android).

#### 4. Safety in React

React **escapes text automatically**: \`<p>{review.text}</p>\` shows a malicious \`<script>\` as harmless characters. The dangers are the escape hatches:

- **\`dangerouslySetInnerHTML\`** inserts raw HTML, exactly like \`innerHTML\`, with the same cross-site scripting risk. Avoid it. If you truly must show HTML from elsewhere, clean it first with a sanitiser library such as **DOMPurify**.
- **Links from users.** \`<a href={user.website}>\` could contain \`javascript:\` code. Only allow addresses that start with \`https://\`.
- **No secrets in the front end.** Anything in your React code, including \`VITE_\` environment variables, is visible to anyone. API keys belong on your server.
- **Check packages** before installing them, and run \`npm audit\` (see [JavaScript Level 2](/courses/javascript-level-2)).

#### 5. TypeScript and AI

Most professional React teams use **TypeScript**, which checks props and state as you type:

\`\`\`tsx
type DishCardProps = { dish: { id: number; name: string; price: number }; onAdd: (id: number) => void };

function DishCard({ dish, onAdd }: DishCardProps) {
  return <button onClick={() => onAdd(dish.id)}>Add {dish.name}</button>;
}
\`\`\`

Vite has a **React + TypeScript** template, and the [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript) course goes further.

AI assistants write a lot of React. Check their work for the usual problems: effects that should be calculations, missing cleanup or dependencies, index keys, clickable \`<div>\`s, missing labels, \`dangerouslySetInnerHTML\`, and secrets in front-end code. Ask the assistant for **tests** too, and run them.

#### 6. Your turn

1. Rebuild your checkout with \`useActionState\`, including the pending state and error messages.
2. Use your app with the keyboard only, and fix the first three problems you find.
3. Run a Lighthouse accessibility audit and fix anything below 100 that you can.

#### 7. Learn more

- [React: useActionState](https://react.dev/reference/react/useActionState)
- [React: <form> (actions)](https://react.dev/reference/react-dom/components/form)
- [React: common components (including dangerouslySetInnerHTML)](https://react.dev/reference/react-dom/components/common)
- [MDN: accessibility on the web](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility)
- [MDN: ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)
- [React: using TypeScript](https://react.dev/learn/typescript)`,
          lecture_notes: `#### Key points
- React 19 form actions: <form action={formAction}> with useActionState gives state, formAction and isPending.
- Inputs need a name for formData; disable the button while pending; validate in the browser, the app and the server.
- Accessibility: semantic elements, labels for every input, keyboard and visible focus, live regions for changes, alt text.
- React escapes text; avoid dangerouslySetInnerHTML (or sanitise), check user links, keep secrets off the front end.
- TypeScript checks props; review AI-written React for common mistakes and ask for tests.

#### Words to know
- **Form action:** a function React calls with the form’s data when it’s submitted.
- **Live region:** an element, such as role="status", whose changes screen readers announce.
- **Sanitise:** remove dangerous parts from HTML before showing it.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_06_03',
          section_id: 'sec_r2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of testing, forms and accessibility.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_r2_41',
              lesson_id: 'les_r2_06_03',
              question: 'Which query should you try first in React Testing Library?',
              options: [
                'getByRole with an accessible name',
                'getByTestId, because test ids never change',
                'querySelector with a CSS class name',
                'getByText for buttons, links and headings',
              ],
              position: 1,
            },
            {
              id: 'q_r2_42',
              lesson_id: 'les_r2_06_03',
              question: 'Which query checks that an element is NOT on the page?',
              options: [
                'queryByText',
                'getByRole with { hidden: true }',
                'getByText, which returns false',
                'findByText, which waits and returns null',
              ],
              position: 2,
            },
            {
              id: 'q_r2_43',
              lesson_id: 'les_r2_06_03',
              question: 'The orders list appears after loading. Which query waits for it?',
              options: [
                'getByText',
                'findByText',
                'getByTestId',
                'queryByText',
              ],
              position: 3,
            },
            {
              id: 'q_r2_44',
              lesson_id: 'les_r2_06_03',
              question: 'Why stub fetch in component tests?',
              options: [
                'It makes the finished app faster for real customers',
                'fetch does not exist in browsers, only on servers',
                'Real servers are slow and unreliable in tests',
                'Vitest blocks all network access unless you buy a licence',
              ],
              position: 4,
            },
            {
              id: 'q_r2_45',
              lesson_id: 'les_r2_06_03',
              question: 'In useActionState(placeOrder, {}), what does isPending tell you?',
              options: [
                'Whether the user is signed in and allowed to place an order',
                'Whether the form currently has any validation errors to show',
                'Whether the whole page is still loading its JavaScript files',
                'Whether the action is still running',
              ],
              position: 5,
            },
            {
              id: 'q_r2_46',
              lesson_id: 'les_r2_06_03',
              question: 'Why do inputs in an action form need a name attribute?',
              options: [
                'So screen readers can announce them when they get focus',
                'So they can be styled with CSS selectors in the stylesheet',
                'So formData.get() can read their values',
                'So React can render them; inputs without a name are skipped',
              ],
              position: 6,
            },
            {
              id: 'q_r2_47',
              lesson_id: 'les_r2_06_03',
              question: 'Which makes an icon-only remove button accessible?',
              options: [
                '<span className="remove-button" onClick={remove}>✕</span>',
                '<button aria-label="Remove Zobo">✕</button>',
                '<button className="icon">✕</button>',
                '<div onClick={remove} title="Remove">✕</div>',
              ],
              position: 7,
            },
            {
              id: 'q_r2_48',
              lesson_id: 'les_r2_06_03',
              question: 'When is dangerouslySetInnerHTML with a user’s review safe?',
              options: [
                'When it is placed inside a <p> tag instead of a <div>',
                'Whenever the review is short enough to fit on one line',
                'Always, because React escapes everything passed to it first',
                'Only after cleaning it with a sanitiser, and better avoided',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_r2_07',
      course_id: 'crs_react_level2_70',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_r2_07_01',
          section_id: 'sec_r2_07',
          title: '7.1 Capstone: Chop Corner version 3',
          type: 'article',
          summary: 'Requirements, file plan, basket logic and provider, test cases, building the pages, and a finishing checklist.',
          implementation_tip: 'Test the basket rules before building the pages.',
          content: `### Capstone: Chop Corner version 3

Time to build the app Mrs Adeyemi asked for. You'll combine every module: composition, a reducer and context for the basket, custom hooks, refs and effects, a responsive search, routing, loading states, tests and an accessible checkout.

#### 1. Requirements

1. **Pages:** Home, Menu (\`/menu\`), one page per dish (\`/menu/:dishId\`), Basket (\`/basket\`), Checkout (\`/checkout\`), and a helpful "Page not found".
2. A shared **layout** with navigation that shows the basket count on every page.
3. A **basket** shared by every page, remembered after a refresh, with ₦800 delivery, free from ₦10,000 or for loyalty members, and nothing charged for an empty basket.
4. A **search** on the menu page that stays smooth, with a category filter kept in the address (\`?category=Drinks\`).
5. The menu **loaded** from \`/menu.json\`, with loading, error (with Try again) and empty states.
6. The checkout **lazy-loaded**, built with \`useActionState\`, with validation and a pending state.
7. **Accessible:** keyboard-friendly, labelled, with announcements when dishes are added.
8. **Tests** for the reducer, the totals and the main journeys.

#### 2. Plan the files

![The capstone’s files: main.jsx wraps App in BrowserRouter and BasketProvider; App defines the routes; a layout holds navigation; pages for Home, Menu, Dish, Basket and the lazy Checkout; basket logic in basketReducer.js and totals.js; hooks in useFetch.js and useLocalStorage.js; and test files beside them.](/lesson-images/react-level-2/capstone-tree.svg)

#### 3. The basket logic

\`basket/basketReducer.js\` is the reducer from Module 1. \`basket/totals.js\`:

\`\`\`js
const DELIVERY_FEE = 800;
const FREE_DELIVERY_FROM = 10000;
const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

function getTotals(lines, isMember = false) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const free = subtotal === 0 || isMember || subtotal >= FREE_DELIVERY_FROM;
  const delivery = free ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}
\`\`\`

Check the rules in plain JavaScript first:

\`\`\`js
const DELIVERY_FEE = 800;
const FREE_DELIVERY_FROM = 10000;
const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

function getTotals(lines, isMember = false) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const free = subtotal === 0 || isMember || subtotal >= FREE_DELIVERY_FROM;
  const delivery = free ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}
const two = [{ id: 1, name: 'Jollof rice', price: 1500, qty: 2 }, { id: 6, name: 'Zobo', price: 400, qty: 3 }];
const t = getTotals(two);
console.log(formatNaira(t.subtotal), formatNaira(t.delivery), formatNaira(t.total)); // → ₦4,200 ₦800 ₦5,000
console.log(getTotals(two, true).total); // → 4200
console.log(getTotals([{ id: 3, name: 'Chicken', price: 2000, qty: 5 }]).total); // → 10000
console.log(getTotals([]).total); // → 0
\`\`\`

#### 4. The basket provider, working together

This version combines the reducer, context, a custom hook, saving to localStorage and the totals. It runs as a single file so you can try it before splitting it into \`basket/BasketContext.jsx\` and the pages:

\`\`\`jsx
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 4, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 5, name: 'Moi moi', price: 700, category: 'Sides' },
  { id: 6, name: 'Zobo', price: 400, category: 'Drinks' },
  { id: 7, name: 'Chapman', price: 900, category: 'Drinks' },
];
const DELIVERY_FEE = 800;
const FREE_DELIVERY_FROM = 10000;
const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

function getTotals(lines, isMember = false) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const free = subtotal === 0 || isMember || subtotal >= FREE_DELIVERY_FROM;
  const delivery = free ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}
function basketReducer(lines, action) {
  switch (action.type) {
    case 'added': {
      const found = lines.find((l) => l.id === action.dish.id);
      if (found) return lines.map((l) => (l.id === action.dish.id ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { ...action.dish, qty: 1 }];
    }
    case 'qtyChanged':
      if (action.qty < 1) return lines.filter((l) => l.id !== action.id);
      return lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case 'removed':
      return lines.filter((l) => l.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}
const BasketContext = createContext(null);

function BasketProvider({ children }) {
  const [lines, dispatch] = useReducer(basketReducer, [], () => {
    try {
      return JSON.parse(localStorage.getItem('chop-corner-basket')) ?? [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('chop-corner-basket', JSON.stringify(lines));
  }, [lines]);
  return <BasketContext value={{ lines, dispatch }}>{children}</BasketContext>;
}

function useBasket() {
  const value = useContext(BasketContext);
  if (value === null) throw new Error('useBasket must be used inside <BasketProvider>');
  return value;
}

function MenuList() {
  const { dispatch } = useBasket();
  return (
    <ul>
      {menu.map((d) => (
        <li key={d.id}>
          {d.name} {formatNaira(d.price)}{' '}
          <button onClick={() => dispatch({ type: 'added', dish: d })} aria-label={\`Add \${d.name}\`}>Add</button>
        </li>
      ))}
    </ul>
  );
}

function BasketPanel({ isMember }) {
  const { lines, dispatch } = useBasket();
  const { subtotal, delivery, total } = getTotals(lines, isMember);
  if (lines.length === 0) return <p>Your basket is empty.</p>;
  return (
    <section aria-label="Basket">
      {lines.map((l) => (
        <p key={l.id}>
          {l.qty} x {l.name}{' '}
          <button onClick={() => dispatch({ type: 'qtyChanged', id: l.id, qty: l.qty - 1 })} aria-label={\`One less \${l.name}\`}>-</button>
        </p>
      ))}
      <p>Subtotal {formatNaira(subtotal)} · Delivery {formatNaira(delivery)} · Total {formatNaira(total)}</p>
    </section>
  );
}

export default function App() {
  const [isMember, setIsMember] = useState(false);
  return (
    <BasketProvider>
      <label>
        <input type="checkbox" checked={isMember} onChange={(e) => setIsMember(e.target.checked)} /> Loyalty member
      </label>
      <MenuList />
      <BasketPanel isMember={isMember} />
    </BasketProvider>
  );
}
\`\`\`

Notice \`useReducer\`'s **third argument**: a function that calculates the starting state once, reading the saved basket safely (Module 2's lazy initial state idea).

#### 5. Test cases your app must pass

| Case | Expected |
|---|---|
| Add Jollof rice twice and Zobo three times | Subtotal ₦4,200, delivery ₦800, total ₦5,000 |
| The same, as a loyalty member | Delivery ₦0, total ₦4,200 |
| Add Chicken five times | Subtotal ₦10,000, delivery ₦0 |
| Press "One less" on a dish with quantity 1 | The line disappears |
| Refresh the page | The basket is still there |
| Broken saved data in localStorage | An empty basket, not a crash |
| Search "pizza" | “No dishes match “pizza”.” |
| Open \`/menu/6\` directly | The Zobo page |
| Open \`/menu/99\` | "Dish not found" with a link back to the menu |
| Checkout with a 10-digit phone number | "Please enter an 11-digit phone number starting with 0." |
| Turn the network off and open the menu | An error message and a working **Try again** |

Write the first four as reducer and totals tests, and the rest as component tests with React Testing Library (Module 6).

#### 6. Building the pages

- **Layout:** \`NavLink\`s for Home, Menu and Basket; the basket count from \`useBasket\`, inside a \`<span aria-live="polite">\` so changes are announced.
- **Menu page:** \`useFetch('/menu.json')\` for the four states; \`useSearchParams\` for the category; \`useDeferredValue\` for the search, with a memoised list.
- **Dish page:** \`useParams\`, \`Number(dishId)\`, a "not found" branch, and an "Add to basket" button that moves focus to a "Dish added" message.
- **Basket page:** quantities with labelled plus and minus buttons, the totals, and a link to checkout.
- **Checkout:** \`lazy\` plus \`Suspense\`; \`useActionState\` with the validation from Module 6; on success, dispatch \`cleared\` and \`navigate\` to a confirmation page with \`replace: true\`.
- **Error boundary:** around the whole app, and another around the reviews.

#### 7. Finishing checklist

- [ ] \`npm test\` passes, covering every row of the table.
- [ ] No ESLint warnings, including the hooks rules.
- [ ] Every page works with the keyboard only; Lighthouse accessibility is 100 or close.
- [ ] The Profiler shows typing in the search doesn't re-render the whole app.
- [ ] \`npm run build\` succeeds, with checkout in its own file in \`dist/assets\`.
- [ ] Your host is set to serve \`index.html\` for every address, and refreshing \`/menu/6\` works.
- [ ] No \`dangerouslySetInnerHTML\`, no secrets, no index keys.
- [ ] Committed and pushed to GitHub (see [Git, GitHub and Teamwork](/courses/git-github-and-teamwork)).

#### 8. Going further

- Add a real API with [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs), and send orders to it from the checkout action.
- Swap \`useFetch\` for TanStack Query.
- Convert the project to TypeScript, starting with \`totals.js\` and the reducer.
- Turn on React Compiler and check whether the Profiler shows fewer renders.`,
          lecture_notes: `#### Key points
- Plan routes, a shared layout, a basket provider, hooks and pages before coding.
- Keep basket rules in a pure reducer and getTotals, tested without React.
- Combine reducer, context, a custom hook and localStorage in a BasketProvider, with a safe lazy initial state.
- Pages use useFetch, useSearchParams, useDeferredValue, useParams, lazy, Suspense and useActionState.
- Finish with tests, lint, keyboard and Lighthouse checks, a build, host settings and a Git commit.

#### Words to know
- **Capstone:** a final project combining everything in a course.
- **Provider:** a component that makes state available to everything inside it.
- **Lazy initial state:** a function that calculates the starting state once.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_r2_07_02',
          section_id: 'sec_r2_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, quick reference, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

You've taken Chop Corner from a single React page to a multi-page app with shared state, reusable hooks, tests and an accessible checkout. This lesson brings the course together before the final test.

#### 1. The big picture

![The course in six steps: designing components and state; sharing logic and data with context and custom hooks; refs and effects; rendering and performance; pages and data with routing and Suspense; and quality with tests, accessible forms and safety.](/lesson-images/react-level-2/big-picture.svg)

#### 2. Quick reference

| Topic | Remember |
|---|---|
| Composition | \`children\` and slot props instead of long prop lists |
| State placement | Closest common parent; calculate derived values; \`key\` resets state |
| \`useReducer\` | \`[state, dispatch] = useReducer(reducer, initial)\`; pure reducers; past-tense actions |
| Context | \`createContext\`; \`<Ctx value={…}>\`; \`useContext\`; wrap in a \`useSomething\` hook |
| Custom hooks | Named \`use…\`; share logic, not state; top-level calls only |
| Refs | \`useRef\`: no re-render; DOM focus and timers; \`ref\` is a prop in React 19 |
| \`useId\` | Unique ids to link labels and inputs |
| Effects | Sync with outside systems; dependencies; cleanup; \`ignore\` flag for races |
| No effect needed | Calculations, click responses, resetting (use \`key\`) |
| Rendering | State, parent or context changes re-render; commit only changes the differences |
| Memoisation | \`memo\`, \`useMemo\`, \`useCallback\`, or React Compiler; measure with the Profiler |
| Transitions | \`useDeferredValue\` for values, \`useTransition\` for updates; never for typing |
| Routing | \`BrowserRouter\`, \`Routes\`, \`Route\`, \`:params\`, \`Outlet\`, \`NavLink\`, \`useNavigate\`, \`*\` |
| Data | Loading, error, empty, success; \`lazy\` + \`Suspense\`; error boundaries |
| Testing | \`getByRole\` first; \`findBy\` for async; stub \`fetch\`; behaviour not implementation |
| Forms | \`useActionState\`; \`name\` on inputs; \`isPending\`; validate on the server too |
| Accessibility | Semantic HTML, labels, keyboard, live regions, alt text |
| Safety | Avoid \`dangerouslySetInnerHTML\`; check links; no secrets in the front end |

#### 3. Common mistakes

1. **Storing derived values in state**, then syncing them with effects.
2. **Changing state directly** in a reducer or setter (\`push\`, \`qty++\`).
3. **Missing effect cleanup**, causing doubled intervals and listeners.
4. **Loading races** when the id changes quickly.
5. **Calling hooks conditionally** or after an early return.
6. **One giant context** that re-renders the whole app on every keystroke.
7. **\`useMemo\` and \`useCallback\` everywhere** without measuring, or new objects passed to \`memo\` components.
8. **\`<a href>\` for internal links**, losing state; forgetting the hosting rewrite for routed apps.
9. **Only building the success state** for data loading.
10. **Clickable \`<div>\`s and unlabelled inputs**, and tests that find elements by class name.

#### 4. How to prepare

- Retake each module quiz and read the explanation for anything you got wrong.
- Re-read the effect lifecycle and race condition sections, and explain them aloud.
- Run your capstone tests, then break one rule on purpose and watch a test fail.
- The final test has **30 questions** in **45 minutes**, and you need **70%** to pass. Questions are about understanding and predicting behaviour, not memorising.

#### 5. What next?

- [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript): TypeScript and a full React framework.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): the API behind your app.
- [Mobile Apps with AI: React Native and Expo](/courses/mobile-apps-with-ai-react-native-expo): your React skills on phones.
- The [Full-Stack Developer](/career-paths/full-stack-developer) career path.

Good luck with the final test.`,
          lecture_notes: `#### Key points
- Level 2 covered composition, reducers, context, custom hooks, refs, effects, rendering, transitions, routing, data loading, testing, forms, accessibility and safety.
- Review the quick reference table and the ten common mistakes.
- Final test: 30 questions, 45 minutes, 70% to pass.
- Next steps: TypeScript and frameworks, Backend Basics, React Native and the Full-Stack Developer path.

#### Words to know
- **Refactor:** improve code’s structure without changing what it does.
- **Accessibility:** making apps usable by everyone, including people with disabilities.
- **Framework:** a toolkit that adds routing, data loading and server features on top of React.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
