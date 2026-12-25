import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the JavaScript Level 2 quizzes. */
export const JS_LEVEL2_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_j2_pre_1": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 1."
  },
  "q_j2_pre_2": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 1."
  },
  "q_j2_pre_3": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 2."
  },
  "q_j2_pre_4": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 2."
  },
  "q_j2_pre_5": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 3."
  },
  "q_j2_pre_6": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 4."
  },
  "q_j2_pre_7": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 5."
  },
  "q_j2_pre_8": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 6."
  },
  "q_j2_01": {
    "correct_option_index": 0,
    "explanation": "The part after the colon is the new variable name."
  },
  "q_j2_02": {
    "correct_option_index": 1,
    "explanation": "Later properties win in object spread."
  },
  "q_j2_03": {
    "correct_option_index": 2,
    "explanation": "Rest collects the remaining arguments."
  },
  "q_j2_04": {
    "correct_option_index": 2,
    "explanation": "Defaults only replace undefined."
  },
  "q_j2_05": {
    "correct_option_index": 0,
    "explanation": "Nested arrays are shared; use structuredClone for a deep copy."
  },
  "q_j2_06": {
    "correct_option_index": 3,
    "explanation": "Closures give functions private, remembered state."
  },
  "q_j2_07": {
    "correct_option_index": 3,
    "explanation": "this depends on how the function is called."
  },
  "q_j2_08": {
    "correct_option_index": 1,
    "explanation": "Arrows borrow this from the surrounding code."
  },
  "q_j2_09": {
    "correct_option_index": 2,
    "explanation": "Always give a starting value."
  },
  "q_j2_10": {
    "correct_option_index": 1,
    "explanation": "Without a comparator, sort compares as text."
  },
  "q_j2_11": {
    "correct_option_index": 1,
    "explanation": "Negative means a comes first."
  },
  "q_j2_12": {
    "correct_option_index": 0,
    "explanation": "sort changes the original array."
  },
  "q_j2_13": {
    "correct_option_index": 0,
    "explanation": "Built-in grouping (modern browsers, Node 21+)."
  },
  "q_j2_14": {
    "correct_option_index": 2,
    "explanation": "A Set keeps each value once."
  },
  "q_j2_15": {
    "correct_option_index": 3,
    "explanation": "0.1 + 0.2 is not exactly 0.3."
  },
  "q_j2_16": {
    "correct_option_index": 3,
    "explanation": "Months count from 0."
  },
  "q_j2_17": {
    "correct_option_index": 1,
    "explanation": "new builds an instance from the blueprint."
  },
  "q_j2_18": {
    "correct_option_index": 0,
    "explanation": "Encapsulation protects the data."
  },
  "q_j2_19": {
    "correct_option_index": 0,
    "explanation": "Getters can never be out of date."
  },
  "q_j2_20": {
    "correct_option_index": 3,
    "explanation": "Static members belong to the class."
  },
  "q_j2_21": {
    "correct_option_index": 2,
    "explanation": "Instances find it through the prototype chain."
  },
  "q_j2_22": {
    "correct_option_index": 1,
    "explanation": "super() runs the parent’s constructor."
  },
  "q_j2_23": {
    "correct_option_index": 3,
    "explanation": "Custom errors let you handle problems differently."
  },
  "q_j2_24": {
    "correct_option_index": 2,
    "explanation": "Ask: “is a” or “has a”?"
  },
  "q_j2_25": {
    "correct_option_index": 1,
    "explanation": "Only exports are visible to other modules."
  },
  "q_j2_26": {
    "correct_option_index": 3,
    "explanation": "Named exports use braces and a path with the extension."
  },
  "q_j2_27": {
    "correct_option_index": 0,
    "explanation": "Module scripts need http://, for example Vite or Live Server."
  },
  "q_j2_28": {
    "correct_option_index": 0,
    "explanation": "Dynamic import loads code on demand."
  },
  "q_j2_29": {
    "correct_option_index": 2,
    "explanation": "The lockfile records exact versions."
  },
  "q_j2_30": {
    "correct_option_index": 3,
    "explanation": "MAJOR.MINOR.PATCH."
  },
  "q_j2_31": {
    "correct_option_index": 2,
    "explanation": "Use both."
  },
  "q_j2_32": {
    "correct_option_index": 1,
    "explanation": "Fake and look-alike packages are a real attack."
  },
  "q_j2_33": {
    "correct_option_index": 1,
    "explanation": "Tasks wait for an empty stack and empty microtask queue."
  },
  "q_j2_34": {
    "correct_option_index": 1,
    "explanation": "All microtasks run before the next task."
  },
  "q_j2_35": {
    "correct_option_index": 0,
    "explanation": "The function returns control at its first await."
  },
  "q_j2_36": {
    "correct_option_index": 2,
    "explanation": "Code, clicks and redraws share one main thread."
  },
  "q_j2_37": {
    "correct_option_index": 3,
    "explanation": "They run in parallel."
  },
  "q_j2_38": {
    "correct_option_index": 2,
    "explanation": "allSettled reports each result separately."
  },
  "q_j2_39": {
    "correct_option_index": 3,
    "explanation": "This prevents the stale response bug."
  },
  "q_j2_40": {
    "correct_option_index": 0,
    "explanation": "fetch only rejects on network failure."
  },
  "q_j2_41": {
    "correct_option_index": 0,
    "explanation": "They are fast and pinpoint problems."
  },
  "q_j2_42": {
    "correct_option_index": 3,
    "explanation": "It finds files such as basket.test.js."
  },
  "q_j2_43": {
    "correct_option_index": 3,
    "explanation": "Then tests can pass exact moments."
  },
  "q_j2_44": {
    "correct_option_index": 2,
    "explanation": "Then the bug can’t quietly return."
  },
  "q_j2_45": {
    "correct_option_index": 2,
    "explanation": "Debounce waits for a pause."
  },
  "q_j2_46": {
    "correct_option_index": 1,
    "explanation": "Use textContent for untrusted text."
  },
  "q_j2_47": {
    "correct_option_index": 0,
    "explanation": "Anything sent to the browser is public."
  },
  "q_j2_48": {
    "correct_option_index": 1,
    "explanation": "You are responsible for every line."
  }
};

/** Answers for the JavaScript Level 2 final test. */
export const JS_LEVEL2_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "j2_q_01": {
    "correct_option_index": 3,
    "explanation": "Rest collects the remaining items."
  },
  "j2_q_02": {
    "correct_option_index": 1,
    "explanation": "Later properties win."
  },
  "j2_q_03": {
    "correct_option_index": 1,
    "explanation": "Defaults only replace undefined."
  },
  "j2_q_04": {
    "correct_option_index": 3,
    "explanation": "Spread is shallow; assignment copies the reference."
  },
  "j2_q_05": {
    "correct_option_index": 2,
    "explanation": "Closures keep access to outer variables."
  },
  "j2_q_06": {
    "correct_option_index": 3,
    "explanation": "Call it as a method, or use bind."
  },
  "j2_q_07": {
    "correct_option_index": 3,
    "explanation": "Arrows borrow this from outside."
  },
  "j2_q_08": {
    "correct_option_index": 3,
    "explanation": "1 × 3 × 4."
  },
  "j2_q_09": {
    "correct_option_index": 2,
    "explanation": "localeCompare returns negative, zero or positive."
  },
  "j2_q_10": {
    "correct_option_index": 0,
    "explanation": "Each key holds an array of items."
  },
  "j2_q_11": {
    "correct_option_index": 1,
    "explanation": "Map is built for changing key–value lookups."
  },
  "j2_q_12": {
    "correct_option_index": 0,
    "explanation": "Sets keep unique values."
  },
  "j2_q_13": {
    "correct_option_index": 2,
    "explanation": "Store whole kobo, round only for display."
  },
  "j2_q_14": {
    "correct_option_index": 1,
    "explanation": "Months count from 0, so 11 is December."
  },
  "j2_q_15": {
    "correct_option_index": 2,
    "explanation": "Private fields enforce encapsulation."
  },
  "j2_q_16": {
    "correct_option_index": 1,
    "explanation": "Getters calculate on demand."
  },
  "j2_q_17": {
    "correct_option_index": 3,
    "explanation": "Missing properties are looked up the chain."
  },
  "j2_q_18": {
    "correct_option_index": 1,
    "explanation": "Small, separate abilities combined as needed."
  },
  "j2_q_19": {
    "correct_option_index": 1,
    "explanation": "Custom errors tell problems apart."
  },
  "j2_q_20": {
    "correct_option_index": 1,
    "explanation": "Only ui.js should touch the page."
  },
  "j2_q_21": {
    "correct_option_index": 0,
    "explanation": "Caret allows minor and patch updates."
  },
  "j2_q_22": {
    "correct_option_index": 3,
    "explanation": "It can be rebuilt with npm install."
  },
  "j2_q_23": {
    "correct_option_index": 0,
    "explanation": "Synchronous code, then microtasks, then tasks."
  },
  "j2_q_24": {
    "correct_option_index": 2,
    "explanation": "Use chunks or a Web Worker for heavy work."
  },
  "j2_q_25": {
    "correct_option_index": 2,
    "explanation": "Parallel, and it fails if any fails."
  },
  "j2_q_26": {
    "correct_option_index": 0,
    "explanation": "The fetch rejects with a TimeoutError."
  },
  "j2_q_27": {
    "correct_option_index": 0,
    "explanation": "Repeats could charge or order twice."
  },
  "j2_q_28": {
    "correct_option_index": 0,
    "explanation": "Bugs often hide at the limits."
  },
  "j2_q_29": {
    "correct_option_index": 2,
    "explanation": "textContent never runs code."
  },
  "j2_q_30": {
    "correct_option_index": 2,
    "explanation": "Front-end checks are for convenience, not security."
  }
};
