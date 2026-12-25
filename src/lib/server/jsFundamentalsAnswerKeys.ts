import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the JavaScript Fundamentals quizzes. */
export const JS_FUNDAMENTALS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_jsf_pre_1": {
    "correct_option_index": 0,
    "explanation": "JavaScript runs in every browser, and also on servers and in apps. Covered in Module 1."
  },
  "q_jsf_pre_2": {
    "correct_option_index": 2,
    "explanation": "console.log prints a message to the console. Covered in Module 1."
  },
  "q_jsf_pre_3": {
    "correct_option_index": 1,
    "explanation": "const creates a variable you cannot reassign; let creates one you can. Covered in Module 1."
  },
  "q_jsf_pre_4": {
    "correct_option_index": 3,
    "explanation": "When one side is text, + joins the two as text. Covered in Module 2."
  },
  "q_jsf_pre_5": {
    "correct_option_index": 1,
    "explanation": "Functions package up code so you can reuse it. Covered in Module 3."
  },
  "q_jsf_pre_6": {
    "correct_option_index": 2,
    "explanation": "filter returns a new array of the items that pass. Covered in Module 3."
  },
  "q_jsf_pre_7": {
    "correct_option_index": 0,
    "explanation": "The DOM lets JavaScript change what is on the page. Covered in Module 5."
  },
  "q_jsf_pre_8": {
    "correct_option_index": 3,
    "explanation": "AI can write code that runs but does the wrong thing. Covered in Module 6."
  },
  "q_jsf_01": {
    "correct_option_index": 3,
    "explanation": "console.log prints the result of the calculation."
  },
  "q_jsf_02": {
    "correct_option_index": 0,
    "explanation": "ReferenceError means JavaScript doesn’t know the name, very often because of a typo."
  },
  "q_jsf_03": {
    "correct_option_index": 0,
    "explanation": "let allows reassignment; const does not."
  },
  "q_jsf_04": {
    "correct_option_index": 1,
    "explanation": "Template literals replace ${dish} with the value of dish."
  },
  "q_jsf_05": {
    "correct_option_index": 2,
    "explanation": "With strings, + joins them. Convert with Number() to add."
  },
  "q_jsf_06": {
    "correct_option_index": 3,
    "explanation": "=== compares value and type; a number is never strictly equal to a string."
  },
  "q_jsf_07": {
    "correct_option_index": 1,
    "explanation": "9000 is not at least 10000, so the else block runs."
  },
  "q_jsf_08": {
    "correct_option_index": 0,
    "explanation": "0 is falsy; the texts \"0\" and \"false\" and an empty list are truthy."
  },
  "q_jsf_09": {
    "correct_option_index": 3,
    "explanation": "It prints 0, 1, 2 and 3, then stops when i reaches 4."
  },
  "q_jsf_10": {
    "correct_option_index": 2,
    "explanation": "If the condition never becomes false, the loop runs forever."
  },
  "q_jsf_11": {
    "correct_option_index": 3,
    "explanation": "The function returns 2 + 3, and console.log prints it."
  },
  "q_jsf_12": {
    "correct_option_index": 2,
    "explanation": "Without return, a function gives back undefined."
  },
  "q_jsf_13": {
    "correct_option_index": 1,
    "explanation": "Without braces the single expression is returned; with braces you need return."
  },
  "q_jsf_14": {
    "correct_option_index": 0,
    "explanation": "Positions start at 0, so position 1 is the second item."
  },
  "q_jsf_15": {
    "correct_option_index": 1,
    "explanation": "filter keeps the items for which the test is true."
  },
  "q_jsf_16": {
    "correct_option_index": 3,
    "explanation": "dish.price reads the value stored under the key price."
  },
  "q_jsf_17": {
    "correct_option_index": 0,
    "explanation": "Destructuring copies the name property into a variable."
  },
  "q_jsf_18": {
    "correct_option_index": 1,
    "explanation": "JSON.stringify turns a value into JSON text."
  },
  "q_jsf_19": {
    "correct_option_index": 2,
    "explanation": "Whole kobo values add and multiply exactly; divide by 100 only to display."
  },
  "q_jsf_20": {
    "correct_option_index": 1,
    "explanation": "?. stops at the missing delivery property and returns undefined instead of crashing."
  },
  "q_jsf_21": {
    "correct_option_index": 2,
    "explanation": "# means id; querySelector returns the first match or null."
  },
  "q_jsf_22": {
    "correct_option_index": 0,
    "explanation": "textContent shows text as text, so typed code can never run."
  },
  "q_jsf_23": {
    "correct_option_index": 2,
    "explanation": "Submitting a form reloads the page by default; preventDefault stops that."
  },
  "q_jsf_24": {
    "correct_option_index": 3,
    "explanation": "localStorage keeps strings; convert other values to JSON first."
  },
  "q_jsf_25": {
    "correct_option_index": 1,
    "explanation": "Put scripts at the end of the body or use defer."
  },
  "q_jsf_26": {
    "correct_option_index": 0,
    "explanation": "setTimeout always runs later, after the current code finishes, even with 0 ms."
  },
  "q_jsf_27": {
    "correct_option_index": 0,
    "explanation": "Only the async function waits; the page stays responsive."
  },
  "q_jsf_28": {
    "correct_option_index": 3,
    "explanation": "fetch only rejects for network failures; check response.ok for HTTP errors."
  },
  "q_jsf_29": {
    "correct_option_index": 1,
    "explanation": "Anyone can read front-end code and storage in DevTools."
  },
  "q_jsf_30": {
    "correct_option_index": 2,
    "explanation": "Running is not the same as being correct; test it."
  }
};

/** Answers for the JavaScript Fundamentals final test. */
export const JS_FUNDAMENTALS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "jsf_q_01": {
    "correct_option_index": 3,
    "explanation": "Use const by default and let only when the value changes."
  },
  "jsf_q_02": {
    "correct_option_index": 1,
    "explanation": "typeof gives the type name; whole numbers and decimals are both number."
  },
  "jsf_q_03": {
    "correct_option_index": 0,
    "explanation": "Only backtick template literals replace ${...} with values."
  },
  "jsf_q_04": {
    "correct_option_index": 0,
    "explanation": "A conversion that fails gives NaN, which you can check with Number.isNaN."
  },
  "jsf_q_05": {
    "correct_option_index": 0,
    "explanation": "% gives the remainder: 17 divided by 5 is 3 remainder 2."
  },
  "jsf_q_06": {
    "correct_option_index": 2,
    "explanation": "=== needs the same value and the same type."
  },
  "jsf_q_07": {
    "correct_option_index": 1,
    "explanation": "10000 is at least 10000, so the value before the colon is used."
  },
  "jsf_q_08": {
    "correct_option_index": 2,
    "explanation": "|| replaces any falsy value, including 0; ?? only replaces null and undefined."
  },
  "jsf_q_09": {
    "correct_option_index": 2,
    "explanation": "i takes the values 1, 2, 3, 4 and 5."
  },
  "jsf_q_10": {
    "correct_option_index": 1,
    "explanation": "break stops the loop; continue skips to the next round."
  },
  "jsf_q_11": {
    "correct_option_index": 3,
    "explanation": "Without return, a function gives back undefined."
  },
  "jsf_q_12": {
    "correct_option_index": 2,
    "explanation": "Without braces the expression is returned; with braces you need return."
  },
  "jsf_q_13": {
    "correct_option_index": 2,
    "explanation": "The default value is used when the argument is left out."
  },
  "jsf_q_14": {
    "correct_option_index": 0,
    "explanation": "Variables declared inside a function or block are scoped to it."
  },
  "jsf_q_15": {
    "correct_option_index": 3,
    "explanation": "The last index is length - 1, here 2."
  },
  "jsf_q_16": {
    "correct_option_index": 3,
    "explanation": "map returns a new array with each item transformed."
  },
  "jsf_q_17": {
    "correct_option_index": 3,
    "explanation": "reduce adds each price to the running sum, starting at 0."
  },
  "jsf_q_18": {
    "correct_option_index": 2,
    "explanation": "Use sort((a, b) => a - b) for numbers, on a copy."
  },
  "jsf_q_19": {
    "correct_option_index": 2,
    "explanation": "Square brackets read the property whose name is held in the variable."
  },
  "jsf_q_20": {
    "correct_option_index": 3,
    "explanation": "Spread makes a new object; the original is unchanged."
  },
  "jsf_q_21": {
    "correct_option_index": 0,
    "explanation": "JSON needs double-quoted keys and text, and no trailing comma."
  },
  "jsf_q_22": {
    "correct_option_index": 0,
    "explanation": "parse reads text; stringify writes it."
  },
  "jsf_q_23": {
    "correct_option_index": 0,
    "explanation": "entries gives [key, value] pairs."
  },
  "jsf_q_24": {
    "correct_option_index": 1,
    "explanation": "# selects by id and textContent sets the text."
  },
  "jsf_q_25": {
    "correct_option_index": 2,
    "explanation": "innerHTML with user input allows cross-site scripting (XSS)."
  },
  "jsf_q_26": {
    "correct_option_index": 1,
    "explanation": "The browser keeps the function and calls it on every click."
  },
  "jsf_q_27": {
    "correct_option_index": 3,
    "explanation": "localStorage stores text, so convert with JSON.stringify."
  },
  "jsf_q_28": {
    "correct_option_index": 3,
    "explanation": "Even if it returns a plain value, an async function wraps it in a promise."
  },
  "jsf_q_29": {
    "correct_option_index": 1,
    "explanation": "Await the response, check ok, then await response.json()."
  },
  "jsf_q_30": {
    "correct_option_index": 1,
    "explanation": "Secrets belong on a server, never in code sent to the browser."
  }
};
