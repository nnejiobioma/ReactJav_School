import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the React for Beginners quizzes. */
export const REACT_BEGINNERS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_rfb_pre_1": {
    "correct_option_index": 0,
    "explanation": "React builds user interfaces out of components. Covered in Module 1."
  },
  "q_rfb_pre_2": {
    "correct_option_index": 0,
    "explanation": "JSX looks like HTML but lives in your JavaScript files. Covered in Module 1."
  },
  "q_rfb_pre_3": {
    "correct_option_index": 2,
    "explanation": "Components are functions that return JSX. Covered in Module 2."
  },
  "q_rfb_pre_4": {
    "correct_option_index": 1,
    "explanation": "Props let you pass data into a component, like arguments to a function. Covered in Module 2."
  },
  "q_rfb_pre_5": {
    "correct_option_index": 2,
    "explanation": "Keys let React match each item between updates. Covered in Module 3."
  },
  "q_rfb_pre_6": {
    "correct_option_index": 1,
    "explanation": "State is a component’s memory; changing it updates the screen. Covered in Module 4."
  },
  "q_rfb_pre_7": {
    "correct_option_index": 3,
    "explanation": "Effects connect components to the outside world. Covered in Module 6."
  },
  "q_rfb_pre_8": {
    "correct_option_index": 3,
    "explanation": "AI can write code that looks right but isn’t. Covered in Module 6."
  },
  "q_rfb_01": {
    "correct_option_index": 0,
    "explanation": "npm run dev starts the server and shows an address such as http://localhost:5173."
  },
  "q_rfb_02": {
    "correct_option_index": 2,
    "explanation": "React is declarative: change the data and React updates the page."
  },
  "q_rfb_03": {
    "correct_option_index": 0,
    "explanation": "class is a reserved word in JavaScript, so JSX uses className."
  },
  "q_rfb_04": {
    "correct_option_index": 3,
    "explanation": "A component must return one parent element; a fragment groups them without an extra box."
  },
  "q_rfb_05": {
    "correct_option_index": 1,
    "explanation": "React shows values as text, never as HTML, which prevents cross-site scripting."
  },
  "q_rfb_06": {
    "correct_option_index": 2,
    "explanation": "React treats lower-case tags as HTML elements and capitalised tags as components."
  },
  "q_rfb_07": {
    "correct_option_index": 0,
    "explanation": "Default exports are imported without braces."
  },
  "q_rfb_08": {
    "correct_option_index": 3,
    "explanation": "Quotes pass text; numbers and other values need curly braces: price={1500}."
  },
  "q_rfb_09": {
    "correct_option_index": 3,
    "explanation": "children holds the nested content, which lets you build wrappers such as a Card."
  },
  "q_rfb_10": {
    "correct_option_index": 1,
    "explanation": "Props are read-only; the owner of the data changes it, and the child asks by calling a function prop."
  },
  "q_rfb_11": {
    "correct_option_index": 0,
    "explanation": "count && returns 0, and React shows the number 0. Use count > 0 && instead."
  },
  "q_rfb_12": {
    "correct_option_index": 0,
    "explanation": "A stable, unique id lets React tell items apart even when the list changes."
  },
  "q_rfb_13": {
    "correct_option_index": 1,
    "explanation": "The ternary shows the value after the colon when the condition is false."
  },
  "q_rfb_14": {
    "correct_option_index": 3,
    "explanation": "Use round brackets to return JSX directly, or add return inside the curly braces."
  },
  "q_rfb_15": {
    "correct_option_index": 2,
    "explanation": "Use [...menu].sort(...) or toSorted so the original data stays unchanged."
  },
  "q_rfb_16": {
    "correct_option_index": 2,
    "explanation": "Pass the function itself; React calls it on the click."
  },
  "q_rfb_17": {
    "correct_option_index": 0,
    "explanation": "Use useState: it remembers the value and its setter triggers a re-render."
  },
  "q_rfb_18": {
    "correct_option_index": 0,
    "explanation": "In that render plates is 0, so each call sets it to 1. Use setPlates((p) => p + 1) to add three."
  },
  "q_rfb_19": {
    "correct_option_index": 3,
    "explanation": "Create a new array with spread; never change state in place."
  },
  "q_rfb_20": {
    "correct_option_index": 1,
    "explanation": "The rules of Hooks: call them only at the top level of a component."
  },
  "q_rfb_21": {
    "correct_option_index": 2,
    "explanation": "A controlled input needs both value and onChange."
  },
  "q_rfb_22": {
    "correct_option_index": 0,
    "explanation": "Checkboxes use checked and event.target.checked, which is true or false."
  },
  "q_rfb_23": {
    "correct_option_index": 3,
    "explanation": "Without it, the browser submits the form the old way and reloads the page."
  },
  "q_rfb_24": {
    "correct_option_index": 1,
    "explanation": "Lift state up to the closest common parent and pass it down as props."
  },
  "q_rfb_25": {
    "correct_option_index": 0,
    "explanation": "Values you can calculate should be calculated, so they always match the source of truth."
  },
  "q_rfb_26": {
    "correct_option_index": 3,
    "explanation": "An empty dependency array means the effect has nothing to watch, so it runs once (twice in development with StrictMode)."
  },
  "q_rfb_27": {
    "correct_option_index": 0,
    "explanation": "Passing the function gives a lazy initial value, so storage is read once."
  },
  "q_rfb_28": {
    "correct_option_index": 1,
    "explanation": "A 404 or 500 still resolves; response.ok is false for those."
  },
  "q_rfb_29": {
    "correct_option_index": 2,
    "explanation": "Calling a setter while rendering triggers another render, again and again. Use onClick={() => setCount(1)}."
  },
  "q_rfb_30": {
    "correct_option_index": 2,
    "explanation": "Everything in a React app, including VITE_ variables, can be read by visitors."
  }
};

/** Answers for the React for Beginners final test. */
export const REACT_BEGINNERS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "rfb_q_01": {
    "correct_option_index": 3,
    "explanation": "npm create vite@latest with the react template creates the project; then npm install and npm run dev."
  },
  "rfb_q_02": {
    "correct_option_index": 2,
    "explanation": "Change the data; React works out the page updates."
  },
  "rfb_q_03": {
    "correct_option_index": 0,
    "explanation": "Every tag must be closed in JSX, and class becomes className."
  },
  "rfb_q_04": {
    "correct_option_index": 0,
    "explanation": "Curly braces run the JavaScript expression and show the result."
  },
  "rfb_q_05": {
    "correct_option_index": 2,
    "explanation": "The style prop takes an object: outer braces for JavaScript, inner braces for the object."
  },
  "rfb_q_06": {
    "correct_option_index": 0,
    "explanation": "React escapes values, which prevents cross-site scripting. Avoid dangerouslySetInnerHTML."
  },
  "rfb_q_07": {
    "correct_option_index": 2,
    "explanation": "A component name starts with a capital letter and the function returns JSX."
  },
  "rfb_q_08": {
    "correct_option_index": 3,
    "explanation": "Components defined inside others are recreated on every render and lose their state."
  },
  "rfb_q_09": {
    "correct_option_index": 0,
    "explanation": "Named exports are imported with curly braces and their exact name."
  },
  "rfb_q_10": {
    "correct_option_index": 0,
    "explanation": "The default value is used when the prop is not passed."
  },
  "rfb_q_11": {
    "correct_option_index": 1,
    "explanation": "Props are read-only; changes go through state owned by a parent."
  },
  "rfb_q_12": {
    "correct_option_index": 3,
    "explanation": "Content between the tags arrives as children."
  },
  "rfb_q_13": {
    "correct_option_index": 0,
    "explanation": "A ternary shows the first value when the condition is true."
  },
  "rfb_q_14": {
    "correct_option_index": 1,
    "explanation": "basketCount && shows 0; make the left side a true or false value."
  },
  "rfb_q_15": {
    "correct_option_index": 1,
    "explanation": "Returning null renders nothing."
  },
  "rfb_q_16": {
    "correct_option_index": 1,
    "explanation": "map returns the JSX (round brackets), with a stable key."
  },
  "rfb_q_17": {
    "correct_option_index": 2,
    "explanation": "Use a stable id; the index changes as items move."
  },
  "rfb_q_18": {
    "correct_option_index": 1,
    "explanation": "The key goes on the outermost element returned by map."
  },
  "rfb_q_19": {
    "correct_option_index": 3,
    "explanation": "Use onClick={() => addDish(1)}."
  },
  "rfb_q_20": {
    "correct_option_index": 0,
    "explanation": "useState returns the state value and its setter."
  },
  "rfb_q_21": {
    "correct_option_index": 3,
    "explanation": "Updater functions run in order with the latest value: 5 to 6 to 7."
  },
  "rfb_q_22": {
    "correct_option_index": 1,
    "explanation": "Create a new array with map and a new object with spread."
  },
  "rfb_q_23": {
    "correct_option_index": 0,
    "explanation": "Hooks must run in the same order every render, so keep them at the top level."
  },
  "rfb_q_24": {
    "correct_option_index": 2,
    "explanation": "Input values are always text."
  },
  "rfb_q_25": {
    "correct_option_index": 1,
    "explanation": "Browser checks help people; server checks keep data safe."
  },
  "rfb_q_26": {
    "correct_option_index": 3,
    "explanation": "Lift state up so there is one source of truth."
  },
  "rfb_q_27": {
    "correct_option_index": 2,
    "explanation": "The effect re-runs when a value in its dependency array changes."
  },
  "rfb_q_28": {
    "correct_option_index": 2,
    "explanation": "Effects sync with outside systems; calculations and click responses don’t need effects."
  },
  "rfb_q_29": {
    "correct_option_index": 3,
    "explanation": "The cleanup marks old requests so they don’t update state."
  },
  "rfb_q_30": {
    "correct_option_index": 1,
    "explanation": "Changing state in place breaks updates; check and test AI-written code."
  }
};
