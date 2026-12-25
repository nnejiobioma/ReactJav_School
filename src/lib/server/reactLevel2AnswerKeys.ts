import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the React Level 2 quizzes. */
export const REACT_LEVEL2_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_r2_pre_1": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 1."
  },
  "q_r2_pre_2": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 1."
  },
  "q_r2_pre_3": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 2."
  },
  "q_r2_pre_4": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 2."
  },
  "q_r2_pre_5": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 3."
  },
  "q_r2_pre_6": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 4."
  },
  "q_r2_pre_7": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 5."
  },
  "q_r2_pre_8": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 6."
  },
  "q_r2_01": {
    "correct_option_index": 1,
    "explanation": "Content between tags arrives as children."
  },
  "q_r2_02": {
    "correct_option_index": 3,
    "explanation": "Composition keeps components simple."
  },
  "q_r2_03": {
    "correct_option_index": 2,
    "explanation": "The closest common parent, and no higher."
  },
  "q_r2_04": {
    "correct_option_index": 2,
    "explanation": "Derived values should be calculated."
  },
  "q_r2_05": {
    "correct_option_index": 3,
    "explanation": "A new key means a different component."
  },
  "q_r2_06": {
    "correct_option_index": 1,
    "explanation": "reducer(state, action) → next state."
  },
  "q_r2_07": {
    "correct_option_index": 0,
    "explanation": "Reducers must not change the old state."
  },
  "q_r2_08": {
    "correct_option_index": 0,
    "explanation": "Reducers gather complex update logic in one place."
  },
  "q_r2_09": {
    "correct_option_index": 1,
    "explanation": "Context can avoid it."
  },
  "q_r2_10": {
    "correct_option_index": 3,
    "explanation": "Render the context as a provider (.Provider also works)."
  },
  "q_r2_11": {
    "correct_option_index": 1,
    "explanation": "Consumers update with the new value."
  },
  "q_r2_12": {
    "correct_option_index": 2,
    "explanation": "A clear error saves debugging time."
  },
  "q_r2_13": {
    "correct_option_index": 2,
    "explanation": "The use prefix tells React and the linter the rules apply."
  },
  "q_r2_14": {
    "correct_option_index": 3,
    "explanation": "Use context to share one value."
  },
  "q_r2_15": {
    "correct_option_index": 0,
    "explanation": "Hooks must be called in the same order every render."
  },
  "q_r2_16": {
    "correct_option_index": 0,
    "explanation": "Only functions that call hooks are hooks."
  },
  "q_r2_17": {
    "correct_option_index": 3,
    "explanation": "Refs are memory without rendering."
  },
  "q_r2_18": {
    "correct_option_index": 1,
    "explanation": "If it appears on screen, use state."
  },
  "q_r2_19": {
    "correct_option_index": 0,
    "explanation": "Use refs for focus, scrolling, media and measuring."
  },
  "q_r2_20": {
    "correct_option_index": 2,
    "explanation": "Hard-coded ids clash when a component appears twice."
  },
  "q_r2_21": {
    "correct_option_index": 0,
    "explanation": "Effects sync with outside systems because the component is on screen."
  },
  "q_r2_22": {
    "correct_option_index": 3,
    "explanation": "Stop whatever the effect started."
  },
  "q_r2_23": {
    "correct_option_index": 1,
    "explanation": "It only happens in development."
  },
  "q_r2_24": {
    "correct_option_index": 2,
    "explanation": "You might not need an effect."
  },
  "q_r2_25": {
    "correct_option_index": 0,
    "explanation": "Render works out the UI; commit applies the differences."
  },
  "q_r2_26": {
    "correct_option_index": 3,
    "explanation": "memo can skip children whose props are unchanged."
  },
  "q_r2_27": {
    "correct_option_index": 2,
    "explanation": "Fix structure before adding hooks."
  },
  "q_r2_28": {
    "correct_option_index": 3,
    "explanation": "memo compares props by identity."
  },
  "q_r2_29": {
    "correct_option_index": 1,
    "explanation": "Measure first; under about 1 ms isn’t worth it."
  },
  "q_r2_30": {
    "correct_option_index": 2,
    "explanation": "You rarely write memo hooks by hand with it."
  },
  "q_r2_31": {
    "correct_option_index": 0,
    "explanation": "Urgent updates stay responsive."
  },
  "q_r2_32": {
    "correct_option_index": 1,
    "explanation": "The input itself must update urgently."
  },
  "q_r2_33": {
    "correct_option_index": 1,
    "explanation": "Wrap the app in it once."
  },
  "q_r2_34": {
    "correct_option_index": 2,
    "explanation": ":dishId is a URL parameter."
  },
  "q_r2_35": {
    "correct_option_index": 1,
    "explanation": "\"6\" === 6 is false."
  },
  "q_r2_36": {
    "correct_option_index": 3,
    "explanation": "Outlet marks the spot."
  },
  "q_r2_37": {
    "correct_option_index": 0,
    "explanation": "Link changes pages without reloading."
  },
  "q_r2_38": {
    "correct_option_index": 0,
    "explanation": "The server must hand every address to your app."
  },
  "q_r2_39": {
    "correct_option_index": 3,
    "explanation": "Use it with Suspense for a fallback."
  },
  "q_r2_40": {
    "correct_option_index": 2,
    "explanation": "Handle event and promise errors yourself."
  },
  "q_r2_41": {
    "correct_option_index": 0,
    "explanation": "Find elements the way users do."
  },
  "q_r2_42": {
    "correct_option_index": 0,
    "explanation": "queryBy returns null instead of throwing."
  },
  "q_r2_43": {
    "correct_option_index": 1,
    "explanation": "findBy waits, then throws if not found."
  },
  "q_r2_44": {
    "correct_option_index": 2,
    "explanation": "Fakes give fast, repeatable tests."
  },
  "q_r2_45": {
    "correct_option_index": 3,
    "explanation": "Use it to disable the submit button."
  },
  "q_r2_46": {
    "correct_option_index": 2,
    "explanation": "formData looks values up by name."
  },
  "q_r2_47": {
    "correct_option_index": 1,
    "explanation": "Icon buttons need an accessible name."
  },
  "q_r2_48": {
    "correct_option_index": 3,
    "explanation": "It bypasses React’s automatic escaping."
  }
};

/** Answers for the React Level 2 final test. */
export const REACT_LEVEL2_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "r2_q_01": {
    "correct_option_index": 1,
    "explanation": "children enables composition."
  },
  "r2_q_02": {
    "correct_option_index": 2,
    "explanation": "Lift it to the closest common parent."
  },
  "r2_q_03": {
    "correct_option_index": 1,
    "explanation": "Don’t store what you can calculate."
  },
  "r2_q_04": {
    "correct_option_index": 3,
    "explanation": "A new key creates a new component."
  },
  "r2_q_05": {
    "correct_option_index": 0,
    "explanation": "Components describe what happened; reducers decide."
  },
  "r2_q_06": {
    "correct_option_index": 3,
    "explanation": "Loud failures are easier to fix."
  },
  "r2_q_07": {
    "correct_option_index": 3,
    "explanation": "Use props for one or two levels."
  },
  "r2_q_08": {
    "correct_option_index": 1,
    "explanation": ".Provider also still works."
  },
  "r2_q_09": {
    "correct_option_index": 0,
    "explanation": "Hooks share logic, not state."
  },
  "r2_q_10": {
    "correct_option_index": 3,
    "explanation": "Hooks must run in the same order every render."
  },
  "r2_q_11": {
    "correct_option_index": 3,
    "explanation": "Refs persist without re-rendering."
  },
  "r2_q_12": {
    "correct_option_index": 2,
    "explanation": "{ current: initial }."
  },
  "r2_q_13": {
    "correct_option_index": 3,
    "explanation": "Use useId."
  },
  "r2_q_14": {
    "correct_option_index": 1,
    "explanation": "It runs before the next effect and on unmount."
  },
  "r2_q_15": {
    "correct_option_index": 0,
    "explanation": "An empty array means no dependencies."
  },
  "r2_q_16": {
    "correct_option_index": 0,
    "explanation": "It only happens in development."
  },
  "r2_q_17": {
    "correct_option_index": 2,
    "explanation": "Stale responses are ignored."
  },
  "r2_q_18": {
    "correct_option_index": 0,
    "explanation": "Events go in handlers, not effects."
  },
  "r2_q_19": {
    "correct_option_index": 2,
    "explanation": "Refs don’t trigger renders."
  },
  "r2_q_20": {
    "correct_option_index": 1,
    "explanation": "useCallback only helps with memo or effect dependencies."
  },
  "r2_q_21": {
    "correct_option_index": 0,
    "explanation": "Optimise only what is slow."
  },
  "r2_q_22": {
    "correct_option_index": 0,
    "explanation": "Show a hint while the transition runs."
  },
  "r2_q_23": {
    "correct_option_index": 1,
    "explanation": "Outlet marks where child routes appear."
  },
  "r2_q_24": {
    "correct_option_index": 2,
    "explanation": "The asterisk matches everything else."
  },
  "r2_q_25": {
    "correct_option_index": 1,
    "explanation": "replace swaps the history entry."
  },
  "r2_q_26": {
    "correct_option_index": 3,
    "explanation": "Most beginners only build success."
  },
  "r2_q_27": {
    "correct_option_index": 2,
    "explanation": "Handle event and promise errors yourself."
  },
  "r2_q_28": {
    "correct_option_index": 1,
    "explanation": "Add aria-label=\"Remove Zobo\"."
  },
  "r2_q_29": {
    "correct_option_index": 2,
    "explanation": "Pending state prevents double orders."
  },
  "r2_q_30": {
    "correct_option_index": 0,
    "explanation": "Avoid it, or sanitise first."
  }
};
