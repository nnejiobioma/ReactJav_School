import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the Backend Basics quizzes. */
export const BACKEND_BASICS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_bkb_pre_1": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 1."
  },
  "q_bkb_pre_2": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 1."
  },
  "q_bkb_pre_3": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 1."
  },
  "q_bkb_pre_4": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 1."
  },
  "q_bkb_pre_5": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 3."
  },
  "q_bkb_pre_6": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 5."
  },
  "q_bkb_pre_7": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 6."
  },
  "q_bkb_pre_8": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 4."
  },
  "q_bkb_01": {
    "correct_option_index": 0,
    "explanation": "The front end can’t be trusted."
  },
  "q_bkb_02": {
    "correct_option_index": 3,
    "explanation": "5xx means the server failed."
  },
  "q_bkb_03": {
    "correct_option_index": 2,
    "explanation": "Browsers and caches may repeat GET requests."
  },
  "q_bkb_04": {
    "correct_option_index": 1,
    "explanation": "package.json is the project’s ID card."
  },
  "q_bkb_05": {
    "correct_option_index": 0,
    "explanation": "package.json and package-lock.json record what to install."
  },
  "q_bkb_06": {
    "correct_option_index": 1,
    "explanation": "A route connects a method and address to a function."
  },
  "q_bkb_07": {
    "correct_option_index": 3,
    "explanation": "APIs normally use res.json."
  },
  "q_bkb_08": {
    "correct_option_index": 1,
    "explanation": "Everything in a URL arrives as text, so convert it with Number()."
  },
  "q_bkb_09": {
    "correct_option_index": 2,
    "explanation": "Query strings filter lists."
  },
  "q_bkb_10": {
    "correct_option_index": 0,
    "explanation": "Use it while developing, with npm run dev."
  },
  "q_bkb_11": {
    "correct_option_index": 1,
    "explanation": "Without it, req.body is undefined."
  },
  "q_bkb_12": {
    "correct_option_index": 0,
    "explanation": "201 means something new was made."
  },
  "q_bkb_13": {
    "correct_option_index": 2,
    "explanation": "Middleware must pass the request on or answer it."
  },
  "q_bkb_14": {
    "correct_option_index": 3,
    "explanation": "Front-end checks are for friendliness, not safety."
  },
  "q_bkb_15": {
    "correct_option_index": 2,
    "explanation": "Error details can help attackers."
  },
  "q_bkb_16": {
    "correct_option_index": 0,
    "explanation": "Arrays live in memory and vanish on restart."
  },
  "q_bkb_17": {
    "correct_option_index": 2,
    "explanation": "0.1 + 0.2 is not exactly 0.3 in JavaScript."
  },
  "q_bkb_18": {
    "correct_option_index": 1,
    "explanation": "So you can check it and return 404."
  },
  "q_bkb_19": {
    "correct_option_index": 3,
    "explanation": "Placeholders keep values separate from the command."
  },
  "q_bkb_20": {
    "correct_option_index": 1,
    "explanation": "Return 404 in that case."
  },
  "q_bkb_21": {
    "correct_option_index": 1,
    "explanation": "Check the status yourself."
  },
  "q_bkb_22": {
    "correct_option_index": 0,
    "explanation": "Allow the exact origin with the cors package."
  },
  "q_bkb_23": {
    "correct_option_index": 3,
    "explanation": "Secrets in code end up in Git."
  },
  "q_bkb_24": {
    "correct_option_index": 2,
    "explanation": "The server is the source of truth for prices."
  },
  "q_bkb_25": {
    "correct_option_index": 2,
    "explanation": "Boundaries are where bugs hide."
  },
  "q_bkb_26": {
    "correct_option_index": 2,
    "explanation": "Slow, salted hashes make guessing very expensive."
  },
  "q_bkb_27": {
    "correct_option_index": 0,
    "explanation": "Clients over the limit get 429 Too Many Requests."
  },
  "q_bkb_28": {
    "correct_option_index": 3,
    "explanation": "Anyone can read front-end code."
  },
  "q_bkb_29": {
    "correct_option_index": 2,
    "explanation": "Use a hosted database or persistent disk for real data."
  },
  "q_bkb_30": {
    "correct_option_index": 1,
    "explanation": "Glued SQL allows SQL injection."
  }
};

/** Answers for the Backend Basics final test. */
export const BACKEND_BASICS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "bkb_q_01": {
    "correct_option_index": 3,
    "explanation": "The front end shows; the back end decides and stores."
  },
  "bkb_q_02": {
    "correct_option_index": 0,
    "explanation": "For example 200, 404 or 500."
  },
  "bkb_q_03": {
    "correct_option_index": 1,
    "explanation": "5xx means the server failed."
  },
  "bkb_q_04": {
    "correct_option_index": 2,
    "explanation": "JSON looks like JavaScript objects with stricter rules."
  },
  "bkb_q_05": {
    "correct_option_index": 3,
    "explanation": "LTS versions get security fixes for years."
  },
  "bkb_q_06": {
    "correct_option_index": 1,
    "explanation": "It sets \"type\": \"module\" in package.json."
  },
  "bkb_q_07": {
    "correct_option_index": 0,
    "explanation": "Packages can be reinstalled; secrets and data must stay out of Git."
  },
  "bkb_q_08": {
    "correct_option_index": 3,
    "explanation": ":id is a route parameter."
  },
  "bkb_q_09": {
    "correct_option_index": 0,
    "explanation": "Query strings appear in req.query."
  },
  "bkb_q_10": {
    "correct_option_index": 2,
    "explanation": "Convert with Number() first."
  },
  "bkb_q_11": {
    "correct_option_index": 3,
    "explanation": "Sending twice causes “Cannot set headers after they are sent”."
  },
  "bkb_q_12": {
    "correct_option_index": 0,
    "explanation": "Middleware runs in the order you add it."
  },
  "bkb_q_13": {
    "correct_option_index": 3,
    "explanation": "express.json() reads JSON bodies."
  },
  "bkb_q_14": {
    "correct_option_index": 1,
    "explanation": "Check type, not only presence."
  },
  "bkb_q_15": {
    "correct_option_index": 1,
    "explanation": "Done, with nothing to send back."
  },
  "bkb_q_16": {
    "correct_option_index": 2,
    "explanation": "Use nouns for addresses and methods for actions."
  },
  "bkb_q_17": {
    "correct_option_index": 2,
    "explanation": "Add it after all routes."
  },
  "bkb_q_18": {
    "correct_option_index": 0,
    "explanation": "Log details; show general messages."
  },
  "bkb_q_19": {
    "correct_option_index": 1,
    "explanation": "Use the smallest unit, such as kobo."
  },
  "bkb_q_20": {
    "correct_option_index": 2,
    "explanation": ".get() returns one row; .run() makes changes."
  },
  "bkb_q_21": {
    "correct_option_index": 0,
    "explanation": "Return 404 if the item doesn’t exist."
  },
  "bkb_q_22": {
    "correct_option_index": 3,
    "explanation": "Use a ? placeholder instead."
  },
  "bkb_q_23": {
    "correct_option_index": 3,
    "explanation": "Use placeholders for every user value."
  },
  "bkb_q_24": {
    "correct_option_index": 2,
    "explanation": "Always check response.ok."
  },
  "bkb_q_25": {
    "correct_option_index": 0,
    "explanation": "CORS is a browser rule."
  },
  "bkb_q_26": {
    "correct_option_index": 3,
    "explanation": "Never commit secrets."
  },
  "bkb_q_27": {
    "correct_option_index": 2,
    "explanation": "The server is the source of truth."
  },
  "bkb_q_28": {
    "correct_option_index": 2,
    "explanation": "Add a random salt per user too."
  },
  "bkb_q_29": {
    "correct_option_index": 1,
    "explanation": "Rate limits slow down guessing and spam."
  },
  "bkb_q_30": {
    "correct_option_index": 1,
    "explanation": "Use a hosted database or persistent disk for real data."
  }
};
