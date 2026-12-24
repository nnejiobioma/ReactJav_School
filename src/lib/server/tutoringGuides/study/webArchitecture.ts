import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Web Development guide (track id
 * web-architecture: HTML, CSS, JavaScript, React, Supabase, Vercel), keyed by
 * lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const MDN = 'https://developer.mozilla.org/en-US/docs';
const LEARN = `${MDN}/Learn_web_development/Core`;
const REACT = 'https://react.dev';
const SB = 'https://supabase.com/docs';

const JS_INFO = s('The Modern JavaScript Tutorial', 'https://javascript.info/', 'Thorough, free JavaScript tutorial from basics to advanced. Great for tutors and confident learners.');
const REACT_LEARN = s('Learn React (official)', `${REACT}/learn`, 'The official React tutorial and guides.');

export const WEB_ARCHITECTURE_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'When you visit a website, your browser (the client) asks a server for files over HTTP(S). The server sends back HTML (structure), CSS (style) and JavaScript (behaviour), and the browser turns them into the page you see.',
      'HTML uses tags in angle brackets: <h1> for the main heading, <p> for a paragraph, <a href="…"> for a link. Most tags have an opening and closing tag. The <head> holds information about the page; the <body> holds what is shown.',
      'Set up: a code editor (VS Code), a folder for the site and a browser. Open the .html file in the browser and refresh after each save.',
    ],
    keyTerms: [
      { term: 'Browser / client', meaning: 'The program that requests and shows web pages.' },
      { term: 'Server', meaning: 'A computer that stores and sends website files.' },
      { term: 'HTML', meaning: 'The language that gives a page its structure.' },
      { term: 'Tag / element', meaning: 'A piece of HTML such as <p>…</p>.' },
    ],
    walkthrough: ['Create index.html and type the example.', 'Open it in the browser and point out the title in the tab.', 'Add a paragraph and a link, save and refresh.', 'Remove a closing tag to show the browser often guesses, and why we should not rely on that.'],
    misconceptions: [
      { idea: 'Saving the file updates the open page.', correction: 'Refresh the browser after saving to see changes.' },
      { idea: 'HTML is for making pages look nice.', correction: 'HTML is for structure and meaning; CSS handles the look.' },
    ],
    questions: ['What does the browser do with the HTML file?', 'Which tag makes a link?'],
    sources: [s('How the web works (MDN)', `${MDN}/Learn_web_development/Getting_started/Web_standards/How_the_web_works`, 'Clear explanation of clients, servers and requests.'), s('Structuring content with HTML (MDN)', `${LEARN}/Structuring_content`, 'The official-style HTML course from Mozilla.'), s('Learn HTML (web.dev)', 'https://web.dev/learn/html', 'Google’s free HTML course.')],
  },
  2: {
    notes: [
      'Semantic HTML uses tags that describe meaning: <header>, <nav>, <main>, <section>, <article>, <footer>. This helps screen readers, search engines and other developers.',
      'Images need alt text describing them (<img src="…" alt="…">). Lists use <ul>/<ol> with <li>. Forms use <form>, <label> and <input>; every input should have a label.',
    ],
    keyTerms: [
      { term: 'Semantic HTML', meaning: 'Tags that describe what content is, not how it looks.' },
      { term: 'alt text', meaning: 'A text description of an image for people who cannot see it.' },
      { term: 'Accessibility', meaning: 'Making sites usable by everyone, including disabled people.' },
    ],
    misconceptions: [{ idea: '<div> works for everything.', correction: 'It works, but semantic tags give meaning that helps accessibility and search.' }],
    questions: ['Which tag should hold the site’s navigation?', 'What should this image’s alt text say?'],
    sources: [s('Semantics (MDN glossary)', `${MDN}/Glossary/Semantics`, 'What semantic HTML means and why it matters.'), s('The form element (MDN)', `${MDN}/Web/HTML/Reference/Elements/form`, 'Forms reference.'), s('Accessibility (MDN)', `${MDN}/Web/Accessibility`, 'Accessibility basics for the web.')],
  },
  3: {
    notes: [
      'CSS rules have a selector (what to style) and declarations (property: value). Selectors can be elements (p), classes (.card) or ids (#top). Classes are the most useful for styling.',
      'The box model: every element is a box with content, padding (inside space), border and margin (outside space). box-sizing: border-box makes widths easier to reason about.',
    ],
    keyTerms: [
      { term: 'Selector', meaning: 'Says which elements a CSS rule applies to.' },
      { term: 'Class', meaning: 'A reusable name added to elements for styling.' },
      { term: 'Box model', meaning: 'Content, padding, border and margin around every element.' },
    ],
    misconceptions: [
      { idea: 'Padding and margin are the same.', correction: 'Padding is inside the border; margin is outside it.' },
      { idea: 'Use ids for all styling.', correction: 'Ids are unique per page; classes can be reused and are better for styling.' },
    ],
    questions: ['What is the difference between padding and margin here?', 'Which selector targets every card?'],
    sources: [s('CSS styling basics (MDN)', `${LEARN}/Styling_basics`, 'The core CSS course.'), s('The box model (MDN)', `${LEARN}/Styling_basics/Box_model`, 'Box model explained with diagrams.'), s('Learn CSS (web.dev)', 'https://web.dev/learn/css', 'Google’s free CSS course.')],
  },
  4: {
    notes: [
      'Flexbox lays items out in one direction (a row or a column): ideal for navigation bars and centring. Key properties: display: flex, justify-content (main axis), align-items (cross axis) and gap.',
      'Grid lays items out in rows and columns at once: ideal for card layouts. grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) makes a responsive card grid in one line.',
    ],
    keyTerms: [
      { term: 'Flexbox', meaning: 'A CSS layout for arranging items in a row or column.' },
      { term: 'Grid', meaning: 'A CSS layout for rows and columns.' },
      { term: 'gap', meaning: 'Space between flex or grid items.' },
    ],
    misconceptions: [{ idea: 'justify-content always means horizontal.', correction: 'It follows the main axis; in a column it is vertical.' }],
    questions: ['Would flexbox or grid suit this layout?', 'Which property centres items vertically in a row?'],
    sources: [s('Flexbox (MDN)', `${LEARN}/CSS_layout/Flexbox`, 'Flexbox explained.'), s('A guide to Flexbox (CSS-Tricks)', 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', 'The classic visual reference.'), s('Flexbox Froggy', 'https://flexboxfroggy.com/', 'A free game for practising flexbox.'), s('CSS Grid Garden', 'https://cssgridgarden.com/', 'A free game for practising grid.')],
  },
  5: {
    notes: [
      'Responsive design makes a site work on any screen. Start with <meta name="viewport" content="width=device-width, initial-scale=1"> in the head, use flexible widths, and add media queries such as @media (max-width: 600px) { … } to change the layout on small screens.',
      'Test with the browser’s device toolbar (DevTools). Many developers design for phones first, then add rules for wider screens.',
    ],
    keyTerms: [
      { term: 'Responsive design', meaning: 'A layout that adapts to different screen sizes.' },
      { term: 'Media query', meaning: 'CSS that only applies when a condition, like screen width, is met.' },
      { term: 'Viewport', meaning: 'The visible area of the page on the device.' },
    ],
    misconceptions: [{ idea: 'Media queries work without the viewport tag.', correction: 'Phones pretend to be wide without it, so layouts do not change.' }],
    questions: ['What changes at 600px wide?', 'How do we test the phone view?'],
    sources: [s('Responsive design (MDN)', `${LEARN}/CSS_layout/Responsive_Design`, 'Responsive design principles.'), s('Using media queries (MDN)', `${MDN}/Web/CSS/Guides/Media_queries/Using`, 'Media query syntax.'), s('Learn CSS (web.dev)', 'https://web.dev/learn/css', 'Includes responsive layout lessons.')],
  },
  6: {
    notes: [
      'GitHub Pages publishes a static site for free from a GitHub repository. The learner pushes their portfolio (index.html, CSS, images) and turns on Pages in the repository settings.',
      'Before publishing: check every link and image, the phone layout and that no personal details (address, phone, school) are on the page. Under-18s should publish with a parent’s agreement.',
    ],
    keyTerms: [
      { term: 'Repository', meaning: 'A project folder tracked by Git, stored on GitHub.' },
      { term: 'GitHub Pages', meaning: 'Free hosting for static websites from GitHub.' },
      { term: 'Static site', meaning: 'A site made of fixed files, with no server code.' },
    ],
    misconceptions: [{ idea: 'File names do not matter.', correction: 'The home page must be called index.html, and links are case-sensitive online.' }],
    questions: ['Does every link work on the live site?', 'Is any personal information visible?'],
    sources: [s('Creating a GitHub Pages site (GitHub Docs)', 'https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site', 'Step-by-step publishing guide.'), s('Hello World (GitHub Docs)', 'https://docs.github.com/en/get-started/using-github/hello-world', 'Repositories and commits for beginners.'), s('Accessibility (MDN)', `${MDN}/Web/Accessibility`, 'A quick final check before publishing.')],
  },
  7: {
    notes: [
      'JavaScript adds behaviour. Variables: const for values that will not be reassigned, let for ones that will (avoid var). Types: strings, numbers, booleans, arrays, objects, null and undefined.',
      'Functions package steps: function add(a, b) { return a + b; } or the arrow form const add = (a, b) => a + b. Use the browser console (F12) to try code and see errors.',
    ],
    keyTerms: [
      { term: 'const / let', meaning: 'Ways to create variables; const cannot be reassigned.' },
      { term: 'Function', meaning: 'Reusable steps that can take inputs and return a result.' },
      { term: 'Console', meaning: 'The browser tool for running code and seeing errors.' },
    ],
    misconceptions: [
      { idea: '= and === are the same.', correction: '= assigns a value; === compares values (and types).' },
      { idea: 'const means the value can never change.', correction: 'const stops reassignment, but an array or object it holds can still be changed.' },
    ],
    questions: ['Should this be const or let?', 'What does the console error say?'],
    sources: [s('JavaScript first steps (MDN)', `${LEARN}/Scripting`, 'Mozilla’s JavaScript course.'), JS_INFO, s('freeCodeCamp curriculum', 'https://www.freecodecamp.org/learn', 'Free interactive JavaScript practice.')],
  },
  8: {
    notes: [
      'The DOM (Document Object Model) is the browser’s live model of the page. JavaScript can find elements (document.querySelector), change them (textContent, classList) and react to events (addEventListener("click", …)).',
      'The example toggles a “dark” class on the body when a button is clicked; CSS then styles .dark. Keeping style in CSS and behaviour in JS is good practice.',
    ],
    keyTerms: [
      { term: 'DOM', meaning: 'The page as objects that JavaScript can read and change.' },
      { term: 'Event listener', meaning: 'Code that runs when an event, like a click, happens.' },
      { term: 'classList.toggle', meaning: 'Adds a class if missing, removes it if present.' },
    ],
    walkthrough: ['Add a button with id="theme" and a .dark style in CSS.', 'Select it with querySelector("#theme").', 'Add the click listener that toggles the class.', 'Click and check the Elements panel to see the class change.'],
    misconceptions: [{ idea: 'The script can find elements anywhere in the page at any time.', correction: 'If the script runs before the HTML loads, querySelector returns null. Use defer or put the script at the end.' }],
    questions: ['What does querySelector return if nothing matches?', 'Why toggle a class instead of setting styles in JS?'],
    sources: [s('DOM scripting (MDN)', `${LEARN}/Scripting/DOM_scripting`, 'Manipulating the page with JavaScript.'), s('Events (MDN)', `${LEARN}/Scripting/Events`, 'How events and listeners work.'), JS_INFO],
  },
  9: {
    notes: [
      'Arrays hold lists; objects hold named properties. Real app data is often an array of objects: [{ title: "Milk", done: false }, …]. map() turns each item into something new, such as HTML; filter() keeps only some items.',
      'Rendering a list: build elements from the data and add them to the page. Change the data, then re-render, rather than editing the page by hand.',
    ],
    keyTerms: [
      { term: 'Array', meaning: 'An ordered list of values.' },
      { term: 'Object', meaning: 'A group of named values (properties).' },
      { term: 'map / filter', meaning: 'Array methods to transform or select items.' },
    ],
    misconceptions: [{ idea: 'Arrays start counting at 1.', correction: 'The first item is index 0.' }],
    questions: ['How would you show only unfinished tasks?', 'What is the index of the third item?'],
    sources: [s('Arrays (MDN)', `${LEARN}/Scripting/Arrays`, 'Working with arrays.'), s('Object basics (MDN)', `${LEARN}/Scripting/Object_basics`, 'Working with objects.'), JS_INFO],
  },
  10: {
    notes: [
      'fetch(url) asks a server for data and returns a promise. With async/await: const res = await fetch(url); const data = await res.json();. Check res.ok, and use try/catch for network errors.',
      'Show a loading message while waiting and a friendly error if it fails. Use public APIs without keys for learning.',
    ],
    keyTerms: [
      { term: 'API', meaning: 'A way for programs to ask another service for data.' },
      { term: 'Promise', meaning: 'A value that will arrive later.' },
      { term: 'async / await', meaning: 'A clear way to write code that waits for promises.' },
      { term: 'JSON', meaning: 'A text format for data, used by most APIs.' },
    ],
    misconceptions: [{ idea: 'fetch fails on a 404.', correction: 'fetch only rejects on network errors; check res.ok for HTTP errors.' }],
    questions: ['What do we show while the data loads?', 'How do we know the request failed?'],
    sources: [s('Using the Fetch API (MDN)', `${MDN}/Web/API/Fetch_API/Using_Fetch`, 'Full guide to fetch.'), s('async function (MDN)', `${MDN}/Web/JavaScript/Reference/Statements/async_function`, 'async and await explained.'), s('Making network requests (MDN)', `${LEARN}/Scripting/Network_requests`, 'Beginner-friendly fetch lesson.')],
  },
  11: {
    notes: [
      'The to-do app brings it together: an array of task objects, a render function, events for add, complete and delete, and localStorage to keep tasks after refresh.',
      'localStorage stores strings only, so save with JSON.stringify(tasks) and load with JSON.parse(localStorage.getItem("tasks") || "[]").',
    ],
    keyTerms: [{ term: 'localStorage', meaning: 'Browser storage that keeps data after the page is closed.' }, { term: 'JSON.stringify / parse', meaning: 'Turn data into text and back.' }],
    misconceptions: [{ idea: 'localStorage is private and secure.', correction: 'Anyone using the browser can read it. Never store passwords or secrets there.' }],
    questions: ['When should we save to localStorage?', 'What happens the first time, when nothing is saved?'],
    sources: [s('Window.localStorage (MDN)', `${MDN}/Web/API/Window/localStorage`, 'localStorage reference.'), JS_INFO, s('DOM scripting (MDN)', `${LEARN}/Scripting/DOM_scripting`, 'Rendering and events.')],
  },
  12: {
    notes: [
      'React builds interfaces from components: functions that return JSX, which looks like HTML inside JavaScript. Components can be reused and combined, like building blocks.',
      'Create a project with Vite (npm create vite@latest, choose React). JSX rules: one parent element, className instead of class, and {curly braces} for JavaScript values.',
    ],
    keyTerms: [
      { term: 'Component', meaning: 'A reusable function that returns part of the interface.' },
      { term: 'JSX', meaning: 'HTML-like syntax used in React.' },
      { term: 'Vite', meaning: 'A fast tool to create and run web projects.' },
    ],
    misconceptions: [{ idea: 'JSX is HTML.', correction: 'It is JavaScript that looks like HTML; some attributes differ, e.g. className.' }],
    questions: ['How could this part become its own component?', 'Why is it className not class?'],
    sources: [s('Your first component (React docs)', `${REACT}/learn/your-first-component`, 'Official introduction to components.'), s('Writing markup with JSX (React docs)', `${REACT}/learn/writing-markup-with-jsx`, 'JSX rules.'), s('Vite guide', 'https://vite.dev/guide/', 'Creating a React project with Vite.')],
  },
  13: {
    notes: [
      'Props pass data from a parent component to a child, like function arguments: <Card title="Hello" />. A child must not change its props.',
      'Lists: items.map(item => <Card key={item.id} {...} />). Each item needs a stable, unique key so React can track it; avoid using the array index when the list can change.',
    ],
    keyTerms: [{ term: 'Props', meaning: 'Data passed into a component.' }, { term: 'key', meaning: 'A unique id React uses to track list items.' }],
    misconceptions: [{ idea: 'A child can change its props.', correction: 'Props are read-only; use state in the parent and pass a function to change it.' }],
    questions: ['Which data should be passed as props?', 'What is a good key for this list?'],
    sources: [s('Passing props (React docs)', `${REACT}/learn/passing-props-to-a-component`, 'How props work.'), s('Rendering lists (React docs)', `${REACT}/learn/rendering-lists`, 'map and keys.'), REACT_LEARN],
  },
  14: {
    notes: [
      'State is a component’s memory. useState returns the current value and a setter: const [count, setCount] = useState(0). Calling the setter re-renders the component with the new value.',
      'Never change state directly (count = count + 1 does nothing visible). For arrays and objects, create a new copy: setItems([...items, newItem]).',
    ],
    keyTerms: [{ term: 'State', meaning: 'Data a component remembers that can change.' }, { term: 'useState', meaning: 'The React hook that creates state.' }, { term: 'Re-render', meaning: 'React drawing the component again with new data.' }],
    walkthrough: ['Build the Counter from the example and click it.', 'Try count = count + 1 to show the screen does not update.', 'Add a reset button that calls setCount(0).', 'Show two Counters: each has its own state.'],
    misconceptions: [{ idea: 'The state value changes immediately after calling the setter.', correction: 'The new value appears on the next render.' }],
    questions: ['What triggers a re-render?', 'Why do two counters not share a count?'],
    sources: [s('State: a component’s memory (React docs)', `${REACT}/learn/state-a-components-memory`, 'Official guide to useState.'), s('Responding to events (React docs)', `${REACT}/learn/responding-to-events`, 'Event handlers in React.'), REACT_LEARN],
  },
  15: {
    notes: [
      'Controlled forms keep input values in state: value={name} and onChange={e => setName(e.target.value)}. On submit, call e.preventDefault() to stop the page reloading.',
      'useEffect runs code after rendering, for example fetching data when a component first appears (empty dependency array []). Many things do not need an effect; compute values during render when possible.',
    ],
    keyTerms: [{ term: 'Controlled input', meaning: 'An input whose value comes from state.' }, { term: 'useEffect', meaning: 'Runs code after render, such as fetching data.' }, { term: 'Dependency array', meaning: 'The list that controls when an effect runs again.' }],
    misconceptions: [{ idea: 'Every calculation belongs in useEffect.', correction: 'Only side effects (fetching, subscriptions) need effects.' }],
    questions: ['When does this effect run?', 'Why call preventDefault on submit?'],
    sources: [s('Reacting to input with state (React docs)', `${REACT}/learn/reacting-to-input-with-state`, 'Forms and UI states.'), s('useEffect reference (React docs)', `${REACT}/reference/react/useEffect`, 'Full reference.'), s('You might not need an effect (React docs)', `${REACT}/learn/you-might-not-need-an-effect`, 'Avoiding unnecessary effects.')],
  },
  16: {
    notes: [
      'React Router adds pages to a single-page app: each route maps a URL path to a component, and <Link> changes page without a full reload.',
      'Organise files by feature or type: components/, pages/, lib/. Clear names make projects easier to grow.',
    ],
    keyTerms: [{ term: 'Route', meaning: 'A mapping from a URL path to a component.' }, { term: 'Single-page app', meaning: 'An app that changes views without reloading the page.' }],
    misconceptions: [{ idea: 'Use <a href> for internal links.', correction: '<Link> avoids reloading the whole app.' }],
    questions: ['Which component shows at /about?', 'Where should this file live?'],
    sources: [s('React Router installation', 'https://reactrouter.com/start/declarative/installation', 'Setting up routes.'), s('React Router docs', 'https://reactrouter.com/home', 'Full documentation.'), s('Thinking in React (React docs)', `${REACT}/learn/thinking-in-react`, 'Breaking a UI into components.')],
  },
  17: {
    notes: [
      'A database stores data in tables of rows and columns. Supabase provides a Postgres database with a web dashboard and a JavaScript client. Create a table, then read it with supabase.from("tasks").select().',
      'The Supabase URL and anon (public) key go in environment variables (e.g. VITE_SUPABASE_URL). The anon key is designed to be public, but only because row level security protects the data (lesson 19).',
    ],
    keyTerms: [{ term: 'Table', meaning: 'Rows and columns of data in a database.' }, { term: 'Query', meaning: 'A request to read or change data.' }, { term: 'Environment variable', meaning: 'A setting stored outside the code.' }],
    misconceptions: [{ idea: 'Any Supabase key can go in the browser.', correction: 'Only the anon key. The service role key must never be in front-end code.' }],
    questions: ['What columns does this table need?', 'Which key is safe in the browser, and why?'],
    sources: [s('Supabase with React quickstart', `${SB}/guides/getting-started/quickstarts/reactjs`, 'Official React set-up guide.'), s('Tables and data (Supabase)', `${SB}/guides/database/tables`, 'Creating tables.'), s('select() reference (Supabase JS)', `${SB}/reference/javascript/select`, 'Reading data.')],
  },
  18: {
    notes: ['Insert, update and delete with the Supabase client: insert({ title }), update({ done: true }).eq("id", id), delete().eq("id", id). Always handle the returned error.', 'Update the screen after each change, either by refetching or by updating state.'],
    keyTerms: [{ term: 'CRUD', meaning: 'Create, Read, Update, Delete: the four basic data actions.' }, { term: 'Filter (.eq)', meaning: 'Limits which rows a query affects.' }],
    misconceptions: [{ idea: 'update() without a filter changes one row.', correction: 'Without a filter it may target every row; always filter (RLS and settings may block it).' }],
    questions: ['Which row will this update change?', 'What do we show if there is an error?'],
    sources: [s('insert() (Supabase JS)', `${SB}/reference/javascript/insert`, 'Creating rows.'), s('update() (Supabase JS)', `${SB}/reference/javascript/update`, 'Changing rows.'), s('delete() (Supabase JS)', `${SB}/reference/javascript/delete`, 'Deleting rows.')],
  },
  19: {
    notes: [
      'Supabase Auth handles sign-up and sign-in. Row level security (RLS) policies in the database decide who can read or change each row, for example “users can only see rows where user_id = auth.uid()”.',
      'Hiding buttons in the app is not security; the database policy is. Turn RLS on for every table and test as two different users.',
    ],
    keyTerms: [{ term: 'Authentication', meaning: 'Checking who a user is (sign-in).' }, { term: 'Authorisation', meaning: 'Deciding what a user is allowed to do.' }, { term: 'Row level security', meaning: 'Database rules that control access to each row.' }],
    misconceptions: [{ idea: 'If the page hides other users’ data, it is protected.', correction: 'Anyone can call the API directly. Only RLS policies protect data.' }],
    questions: ['Can user B read user A’s tasks? How do we test it?', 'What does this policy allow?'],
    sources: [s('Auth (Supabase)', `${SB}/guides/auth`, 'Sign-up and sign-in.'), s('Row level security (Supabase)', `${SB}/guides/database/postgres/row-level-security`, 'Writing and testing policies.'), s('OWASP Top Ten', 'https://owasp.org/projects/top-ten', 'The most common web security risks; broken access control is number one.')],
  },
  20: {
    notes: ['Finish and present the full app with accounts. Test sign-up, sign-in, sign-out and data separation between two users before presenting.'],
    keyTerms: [{ term: 'End-to-end test', meaning: 'Testing a whole user journey from start to finish.' }],
    misconceptions: [{ idea: 'Testing as one user is enough.', correction: 'Test as two users to prove data is separated.' }],
    questions: ['What happens when a signed-out user visits a private page?', 'Have we tested with two accounts?'],
    sources: [s('Row level security (Supabase)', `${SB}/guides/database/postgres/row-level-security`, 'Final security check.'), REACT_LEARN, s('Auth (Supabase)', `${SB}/guides/auth`, 'Auth flows.')],
  },
  21: {
    notes: ['Vercel deploys a site from a GitHub repository and redeploys on every push. Environment variables are added in the project settings, not committed to Git; redeploy after changing them.', 'Vite only exposes variables starting with VITE_ to the browser, so secrets must not use that prefix.'],
    keyTerms: [{ term: 'Deploy', meaning: 'Put an app online.' }, { term: 'Build', meaning: 'Turning source code into files ready to serve.' }],
    misconceptions: [{ idea: '.env files are uploaded with the code.', correction: 'They should be in .gitignore; set values in Vercel’s settings.' }],
    questions: ['Where are the environment variables set?', 'Which variables are visible in the browser?'],
    sources: [s('Getting started with Vercel', 'https://vercel.com/docs/getting-started-with-vercel', 'Deploying a project.'), s('Environment variables (Vercel)', 'https://vercel.com/docs/environment-variables', 'Setting and using variables.'), s('Vite on Vercel', 'https://vercel.com/docs/frameworks/frontend/vite', 'Vite-specific deployment notes.')],
  },
  22: {
    notes: [
      'AI API keys must stay secret, so AI calls go through a server function (for example a Vercel function), never from the browser. The browser sends the user’s text to your function; the function calls the AI with the key and returns the answer.',
      'Add limits: a maximum input length, a rate limit and a spending limit on the AI account. API accounts are generally for adults; for under-18s, a parent owns the account.',
    ],
    keyTerms: [{ term: 'Server function', meaning: 'Code that runs on a server, where secrets are safe.' }, { term: 'API key', meaning: 'A secret password for a paid service.' }, { term: 'Rate limit', meaning: 'A cap on how many requests are allowed.' }],
    misconceptions: [{ idea: 'Hiding the key in front-end code is fine.', correction: 'Anything in the browser can be seen. Keys belong only on the server.' }],
    questions: ['Where does the API key live?', 'What stops someone using up all the credit?'],
    sources: [s('Vercel Functions', 'https://vercel.com/docs/functions', 'Writing server functions.'), s('Get started with Claude (Anthropic docs)', 'https://platform.claude.com/docs/en/get-started', 'Making a first API call from server code.'), s('Environment variables (Vercel)', 'https://vercel.com/docs/environment-variables', 'Storing the key safely.')],
  },
  23: {
    notes: ['Finish, protect and deploy the AI app: input limits, rate limits, error messages, a spending limit and the key only on the server. Test what happens with very long input and when the AI is unavailable.'],
    keyTerms: [{ term: 'Graceful failure', meaning: 'Showing a helpful message when something goes wrong.' }],
    misconceptions: [{ idea: 'The AI service never fails.', correction: 'Services have outages and limits; handle errors kindly.' }],
    questions: ['What does the user see if the AI call fails?', 'Is there a spending limit?'],
    sources: [s('Vercel Functions', 'https://vercel.com/docs/functions', 'Server function limits and timeouts.'), s('OWASP Top Ten', 'https://owasp.org/projects/top-ten', 'Security checklist.'), s('Prompt engineering overview (Anthropic)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', 'Improving the app’s prompts.')],
  },
  24: {
    notes: ['Present the portfolio, the full-stack app and the AI app. Next steps: TypeScript, testing, Next.js, or Applied AI Engineering.'],
    keyTerms: [{ term: 'Full stack', meaning: 'Working on both the front end (browser) and back end (server and database).' }],
    misconceptions: [{ idea: 'You must learn every framework.', correction: 'Strong basics in HTML, CSS, JavaScript and React transfer to any framework.' }],
    questions: ['Which project best shows your skills?', 'What will you learn next?'],
    sources: [REACT_LEARN, JS_INFO, s('freeCodeCamp curriculum', 'https://www.freecodecamp.org/learn', 'More free practice and certifications.')],
  },
};
