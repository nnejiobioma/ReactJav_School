/**
 * SERVER ONLY. Correct answers and explanations for the built-in lesson quizzes
 * and CBT exams, kept out of the data that is bundled into browser JavaScript.
 * Extracted from the course and exam data; edit answers through the
 * instructor tools (saved course data keeps its own answers) or here.
 */
import 'server-only';
import { CLAUDE_CBT_ANSWER_KEY, CLAUDE_QUIZ_ANSWER_KEY } from './claudeAnswerKeys';
import { AI_SKILLS_CBT_ANSWER_KEY, AI_SKILLS_QUIZ_ANSWER_KEY } from './aiSkillsAnswerKeys';
import { AI_PRO_CBT_ANSWER_KEY, AI_PRO_QUIZ_ANSWER_KEY } from './aiProAnswerKeys';
import { AI_CAREER_CBT_ANSWER_KEY, AI_CAREER_QUIZ_ANSWER_KEY } from './aiCareerAnswerKeys';
import { AI_ROLES_CBT_ANSWER_KEY, AI_ROLES_QUIZ_ANSWER_KEY } from './aiRolesAnswerKeys';
import { AI_WORK_CBT_ANSWER_KEY, AI_WORK_QUIZ_ANSWER_KEY } from './aiWorkAnswerKeys';
import { AI_SECTOR_CBT_ANSWER_KEY, AI_SECTOR_QUIZ_ANSWER_KEY } from './aiSectorAnswerKeys';
import { SQL_BEGINNERS_CBT_ANSWER_KEY, SQL_BEGINNERS_QUIZ_ANSWER_KEY } from './sqlBeginnersAnswerKeys';
import { EXCEL_SHEETS_CBT_ANSWER_KEY, EXCEL_SHEETS_QUIZ_ANSWER_KEY } from './excelSheetsAnswerKeys';
import { JS_FUNDAMENTALS_CBT_ANSWER_KEY, JS_FUNDAMENTALS_QUIZ_ANSWER_KEY } from './jsFundamentalsAnswerKeys';
import { VA_SKILLS_CBT_ANSWER_KEY, VA_SKILLS_QUIZ_ANSWER_KEY } from './vaSkillsAnswerKeys';
import { REACT_BEGINNERS_CBT_ANSWER_KEY, REACT_BEGINNERS_QUIZ_ANSWER_KEY } from './reactBeginnersAnswerKeys';
import { CYBER_FUNDAMENTALS_CBT_ANSWER_KEY, CYBER_FUNDAMENTALS_QUIZ_ANSWER_KEY } from './cyberFundamentalsAnswerKeys';
import { GIT_GITHUB_CBT_ANSWER_KEY, GIT_GITHUB_QUIZ_ANSWER_KEY } from './gitGithubAnswerKeys';
import { BACKEND_BASICS_CBT_ANSWER_KEY, BACKEND_BASICS_QUIZ_ANSWER_KEY } from './backendBasicsAnswerKeys';
import { PYTHON_DATA_ANALYSIS_CBT_ANSWER_KEY, PYTHON_DATA_ANALYSIS_QUIZ_ANSWER_KEY } from './pythonDataAnalysisAnswerKeys';
import { DASHBOARDS_CBT_ANSWER_KEY, DASHBOARDS_QUIZ_ANSWER_KEY } from './dashboardsAnswerKeys';
import { DIGITAL_MARKETING_CBT_ANSWER_KEY, DIGITAL_MARKETING_QUIZ_ANSWER_KEY } from './digitalMarketingAnswerKeys';
import { UX_DESIGN_CBT_ANSWER_KEY, UX_DESIGN_QUIZ_ANSWER_KEY } from './uxDesignAnswerKeys';
import { PROJECT_MANAGEMENT_CBT_ANSWER_KEY, PROJECT_MANAGEMENT_QUIZ_ANSWER_KEY } from './projectManagementAnswerKeys';
import { BUSINESS_COMMUNICATION_CBT_ANSWER_KEY, BUSINESS_COMMUNICATION_QUIZ_ANSWER_KEY } from './businessCommunicationAnswerKeys';
import { MOBILE_APPS_CBT_ANSWER_KEY, MOBILE_APPS_QUIZ_ANSWER_KEY } from './mobileAppsAnswerKeys';
import { EXCEL_LEVEL2_CBT_ANSWER_KEY, EXCEL_LEVEL2_QUIZ_ANSWER_KEY } from './excelLevel2AnswerKeys';
import { SQL_LEVEL2_CBT_ANSWER_KEY, SQL_LEVEL2_QUIZ_ANSWER_KEY } from './sqlLevel2AnswerKeys';
import { JS_LEVEL2_CBT_ANSWER_KEY, JS_LEVEL2_QUIZ_ANSWER_KEY } from './jsLevel2AnswerKeys';
import { REACT_LEVEL2_CBT_ANSWER_KEY, REACT_LEVEL2_QUIZ_ANSWER_KEY } from './reactLevel2AnswerKeys';
import { CYBER_LEVEL2_CBT_ANSWER_KEY, CYBER_LEVEL2_QUIZ_ANSWER_KEY } from './cyberLevel2AnswerKeys';
import { FREELANCING_LEVEL2_CBT_ANSWER_KEY, FREELANCING_LEVEL2_QUIZ_ANSWER_KEY } from './freelancingLevel2AnswerKeys';
import { VA_LEVEL2_CBT_ANSWER_KEY, VA_LEVEL2_QUIZ_ANSWER_KEY } from './vaLevel2AnswerKeys';
import { NOCODE_LEVEL2_CBT_ANSWER_KEY, NOCODE_LEVEL2_QUIZ_ANSWER_KEY } from './nocodeLevel2AnswerKeys';
import { AI_BUSINESS_ADVANCED_CBT_ANSWER_KEY, AI_BUSINESS_ADVANCED_QUIZ_ANSWER_KEY } from './aiBusinessAdvancedAnswerKeys';
import { AI_CS_ADVANCED_CBT_ANSWER_KEY, AI_CS_ADVANCED_QUIZ_ANSWER_KEY } from './aiCustomerServiceAdvancedAnswerKeys';
import { AI_ECOMMERCE_ADVANCED_CBT_ANSWER_KEY, AI_ECOMMERCE_ADVANCED_QUIZ_ANSWER_KEY } from './aiEcommerceAdvancedAnswerKeys';
import { AI_TEACHERS_ADVANCED_CBT_ANSWER_KEY, AI_TEACHERS_ADVANCED_QUIZ_ANSWER_KEY } from './aiTeachersAdvancedAnswerKeys';
import { AI_HR_ADVANCED_CBT_ANSWER_KEY, AI_HR_ADVANCED_QUIZ_ANSWER_KEY } from './aiHrAdvancedAnswerKeys';
import { AI_JOB_SEEKERS_ADVANCED_CBT_ANSWER_KEY, AI_JOB_SEEKERS_ADVANCED_QUIZ_ANSWER_KEY } from './aiJobSeekersAdvancedAnswerKeys';
import { AI_MARKETING_ADVANCED_CBT_ANSWER_KEY, AI_MARKETING_ADVANCED_QUIZ_ANSWER_KEY } from './aiMarketingAdvancedAnswerKeys';
import { AI_PM_ADVANCED_CBT_ANSWER_KEY, AI_PM_ADVANCED_QUIZ_ANSWER_KEY } from './aiPmAdvancedAnswerKeys';
import { AI_SALES_ADVANCED_CBT_ANSWER_KEY, AI_SALES_ADVANCED_QUIZ_ANSWER_KEY } from './aiSalesAdvancedAnswerKeys';
import { AI_STUDENTS_ADVANCED_CBT_ANSWER_KEY, AI_STUDENTS_ADVANCED_QUIZ_ANSWER_KEY } from './aiStudentsAdvancedAnswerKeys';

export interface AnswerKeyEntry {
  correct_option_index: number;
  explanation?: string;
}

export const QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_pya_pre_1": {
    "correct_option_index": 0,
    "explanation": "A decorator takes a function and returns a new one. Python 2 introduced them; Module 2 goes much further."
  },
  "q_pya_pre_2": {
    "correct_option_index": 1,
    "explanation": "Generators produce values one at a time, when asked. Covered in Python 2; used in Modules 2 and 6."
  },
  "q_pya_pre_3": {
    "correct_option_index": 2,
    "explanation": "A test asks for a fixture by naming it as a parameter. Covered in Python 2; used in Module 10."
  },
  "q_pya_pre_4": {
    "correct_option_index": 3,
    "explanation": "with uses a context manager. Covered in Python 2; Module 2 shows how to write your own."
  },
  "q_pya_pre_5": {
    "correct_option_index": 0,
    "explanation": "b = a makes a second name for the same list; it doesn’t copy it. Covered in Module 1."
  },
  "q_pya_pre_6": {
    "correct_option_index": 1,
    "explanation": "type is the default metaclass. Covered in Module 3."
  },
  "q_pya_pre_7": {
    "correct_option_index": 2,
    "explanation": "For CPU-heavy work, use processes; threads suit waiting for I/O. Covered in Module 5."
  },
  "q_pya_pre_8": {
    "correct_option_index": 3,
    "explanation": "The event loop runs other tasks while one waits. Covered in Module 6."
  },
  "q_pya_pre_9": {
    "correct_option_index": 1,
    "explanation": "A list is searched item by item, O(n); a set takes about the same time whatever its size, O(1). Covered in Module 7."
  },
  "q_pya_pre_10": {
    "correct_option_index": 2,
    "explanation": "NumPy applies the operation to every element at once. Covered in Module 8."
  },
  "q_pya_01": {
    "correct_option_index": 0,
    "explanation": "Assignment ties a second name to the same object."
  },
  "q_pya_02": {
    "correct_option_index": 1,
    "explanation": "The others are shallow: they share the inner objects."
  },
  "q_pya_03": {
    "correct_option_index": 2,
    "explanation": "Reference counting frees it immediately; gc is for cycles."
  },
  "q_pya_04": {
    "correct_option_index": 3,
    "explanation": "Python then tries the other object’s __radd__."
  },
  "q_pya_05": {
    "correct_option_index": 0,
    "explanation": "Defining __eq__ sets __hash__ to None."
  },
  "q_pya_06": {
    "correct_option_index": 1,
    "explanation": "retry(times=3) is called first, and its result decorates f."
  },
  "q_pya_07": {
    "correct_option_index": 2,
    "explanation": "Without it, the function reports itself as wrapper."
  },
  "q_pya_08": {
    "correct_option_index": 3,
    "explanation": "Exceptions from the block are raised at the yield."
  },
  "q_pya_09": {
    "correct_option_index": 0,
    "explanation": "property, functions, staticmethod and classmethod are all descriptors."
  },
  "q_pya_10": {
    "correct_option_index": 1,
    "explanation": "f = a(b(f)), so a is outermost."
  },
  "q_pya_11": {
    "correct_option_index": 1,
    "explanation": "__getattribute__ runs on every access; __getattr__ is the fallback."
  },
  "q_pya_12": {
    "correct_option_index": 2,
    "explanation": "Objects get smaller, and typos in attribute names are errors."
  },
  "q_pya_13": {
    "correct_option_index": 3,
    "explanation": "Keywords in the class line are passed to __init_subclass__."
  },
  "q_pya_14": {
    "correct_option_index": 0,
    "explanation": "The error comes when the object is created, not when the method is called."
  },
  "q_pya_15": {
    "correct_option_index": 1,
    "explanation": "ABCMeta and EnumType are metaclasses."
  },
  "q_pya_16": {
    "correct_option_index": 0,
    "explanation": "The checker works out T separately for each call."
  },
  "q_pya_17": {
    "correct_option_index": 1,
    "explanation": "Sequence[float] is read-only, so it accepts a list[int]."
  },
  "q_pya_18": {
    "correct_option_index": 2,
    "explanation": "Matching is structural: no inheritance is needed."
  },
  "q_pya_19": {
    "correct_option_index": 3,
    "explanation": "If any value can reach it, the checker reports its type."
  },
  "q_pya_20": {
    "correct_option_index": 0,
    "explanation": "Validate at the boundary; trust the types inside."
  },
  "q_pya_21": {
    "correct_option_index": 1,
    "explanation": "I/O-bound work benefits from concurrency; threads release the GIL while waiting."
  },
  "q_pya_22": {
    "correct_option_index": 2,
    "explanation": "Use processes, NumPy or free-threaded Python for CPU-bound work."
  },
  "q_pya_23": {
    "correct_option_index": 3,
    "explanation": "Read-modify-write steps on shared data can interleave and lose updates."
  },
  "q_pya_24": {
    "correct_option_index": 0,
    "explanation": "With spawn, workers import your main module."
  },
  "q_pya_25": {
    "correct_option_index": 1,
    "explanation": "Functions are pickled by name, so they must be defined at the top level."
  },
  "q_pya_26": {
    "correct_option_index": 2,
    "explanation": "It runs only when awaited or wrapped in a task."
  },
  "q_pya_27": {
    "correct_option_index": 3,
    "explanation": "That is cooperative multitasking."
  },
  "q_pya_28": {
    "correct_option_index": 0,
    "explanation": "Use gather or tasks for concurrency."
  },
  "q_pya_29": {
    "correct_option_index": 1,
    "explanation": "It blocks the event loop. Use await asyncio.sleep, or asyncio.to_thread for blocking calls."
  },
  "q_pya_30": {
    "correct_option_index": 0,
    "explanation": "It respects servers’ rate limits."
  },
  "q_pya_31": {
    "correct_option_index": 1,
    "explanation": "Other programs and the system add noise to timings."
  },
  "q_pya_32": {
    "correct_option_index": 0,
    "explanation": "cumtime includes the functions it calls."
  },
  "q_pya_33": {
    "correct_option_index": 3,
    "explanation": "Typical of a loop inside a loop over the same data."
  },
  "q_pya_34": {
    "correct_option_index": 2,
    "explanation": "join works out the size once and copies each piece once."
  },
  "q_pya_35": {
    "correct_option_index": 1,
    "explanation": "Stop and restart tracing to measure each part separately."
  },
  "q_pya_36": {
    "correct_option_index": 3,
    "explanation": "The axis you name is the one that disappears."
  },
  "q_pya_37": {
    "correct_option_index": 2,
    "explanation": "Use .copy() for an independent array."
  },
  "q_pya_38": {
    "correct_option_index": 0,
    "explanation": "Use & with brackets; and and or need a single True or False."
  },
  "q_pya_39": {
    "correct_option_index": 3,
    "explanation": "Use df.loc[df[\"x\"] > 5, \"y\"] = 0."
  },
  "q_pya_40": {
    "correct_option_index": 2,
    "explanation": "inner keeps matches only; outer keeps everything."
  },
  "q_pya_41": {
    "correct_option_index": 3,
    "explanation": "fig, ax = plt.subplots() gives a Figure and one Axes."
  },
  "q_pya_42": {
    "correct_option_index": 2,
    "explanation": "People compare bar lengths, so the lengths must be honest."
  },
  "q_pya_43": {
    "correct_option_index": 0,
    "explanation": "A model that only memorises its training data is overfitting."
  },
  "q_pya_44": {
    "correct_option_index": 1,
    "explanation": "Always saying \"clean\" would also be 95% accurate."
  },
  "q_pya_45": {
    "correct_option_index": 2,
    "explanation": "Otherwise information from the test data leaks into training."
  },
  "q_pya_46": {
    "correct_option_index": 2,
    "explanation": "Validation happens before your code, and the error explains what was wrong."
  },
  "q_pya_47": {
    "correct_option_index": 0,
    "explanation": "Without it, one test’s data leaks into the next."
  },
  "q_pya_48": {
    "correct_option_index": 1,
    "explanation": "Timing differences could reveal how much of a guess is right."
  },
  "q_pya_49": {
    "correct_option_index": 3,
    "explanation": "So every install, in CI and on the server, gets the same packages."
  },
  "q_pya_50": {
    "correct_option_index": 3,
    "explanation": "Docker reuses layers that haven’t changed."
  },
  "q_pyi_pre_1": {
    "correct_option_index": 0,
    "explanation": "A list comprehension builds a new list from each item. Covered in Module 1."
  },
  "q_pyi_pre_2": {
    "correct_option_index": 1,
    "explanation": "*args collects extra positional arguments into a tuple. Covered in Module 2."
  },
  "q_pyi_pre_3": {
    "correct_option_index": 2,
    "explanation": "obj.method() passes obj as self. Covered in Module 3."
  },
  "q_pyi_pre_4": {
    "correct_option_index": 3,
    "explanation": "Dataclasses save writing the same methods by hand. Covered in Module 4."
  },
  "q_pyi_pre_5": {
    "correct_option_index": 0,
    "explanation": "raise ValueError(\"...\") signals a problem. Covered in Module 5."
  },
  "q_pyi_pre_6": {
    "correct_option_index": 1,
    "explanation": "pytest runs test functions and reports failures. Covered in Module 6."
  },
  "q_pyi_pre_7": {
    "correct_option_index": 2,
    "explanation": "Generators are lazy, so they save memory. Covered in Module 7."
  },
  "q_pyi_pre_8": {
    "correct_option_index": 3,
    "explanation": "json.loads turns JSON text into Python data. Covered in Modules 8 and 10."
  },
  "q_pyi_pre_9": {
    "correct_option_index": 0,
    "explanation": "uv and other tools read it. Covered in Module 9."
  },
  "q_pyi_pre_10": {
    "correct_option_index": 1,
    "explanation": "Building SQL from input allows SQL injection. Covered in Module 10."
  },
  "q_pyi_01": {
    "correct_option_index": 0,
    "explanation": "A dictionary comprehension: key: value for each item."
  },
  "q_pyi_02": {
    "correct_option_index": 1,
    "explanation": "A starred name collects the remaining items into a list."
  },
  "q_pyi_03": {
    "correct_option_index": 2,
    "explanation": "Without strict=True, zip silently stops at the shortest."
  },
  "q_pyi_04": {
    "correct_option_index": 3,
    "explanation": "The formatter never changes what the code does."
  },
  "q_pyi_05": {
    "correct_option_index": 0,
    "explanation": "Empty collections are falsy."
  },
  "q_pyi_06": {
    "correct_option_index": 1,
    "explanation": "Parameters after a bare * are keyword-only."
  },
  "q_pyi_07": {
    "correct_option_index": 2,
    "explanation": "The key function returns the value to compare."
  },
  "q_pyi_08": {
    "correct_option_index": 3,
    "explanation": "The returned function keeps access to the enclosing variables."
  },
  "q_pyi_09": {
    "correct_option_index": 0,
    "explanation": "A decorator replaces the function with whatever it returns."
  },
  "q_pyi_10": {
    "correct_option_index": 1,
    "explanation": "Type hints are checked by tools such as Pyright, not at run time."
  },
  "q_pyi_11": {
    "correct_option_index": 3,
    "explanation": "Book(\"Beloved\") creates the object and runs __init__."
  },
  "q_pyi_12": {
    "correct_option_index": 0,
    "explanation": "Lookups check the instance first, then the class."
  },
  "q_pyi_13": {
    "correct_option_index": 1,
    "explanation": "For example, a setter that rejects negative copies."
  },
  "q_pyi_14": {
    "correct_option_index": 2,
    "explanation": "Class methods are often alternative constructors, such as Book.from_line(...)."
  },
  "q_pyi_15": {
    "correct_option_index": 3,
    "explanation": "Assignment never copies; a is b is True."
  },
  "q_pyi_16": {
    "correct_option_index": 1,
    "explanation": "Extend the parent’s set-up rather than copying it."
  },
  "q_pyi_17": {
    "correct_option_index": 2,
    "explanation": "Composition: an object has other objects, and delegates to them."
  },
  "q_pyi_18": {
    "correct_option_index": 3,
    "explanation": "Python then tries the other object’s __eq__, and finally falls back to identity."
  },
  "q_pyi_19": {
    "correct_option_index": 0,
    "explanation": "A plain mutable default would be shared, and dataclasses refuse it."
  },
  "q_pyi_20": {
    "correct_option_index": 1,
    "explanation": "Frozen dataclasses are read-only, and hashable."
  },
  "q_pyi_21": {
    "correct_option_index": 0,
    "explanation": "finally runs in every case, even after a return."
  },
  "q_pyi_22": {
    "correct_option_index": 1,
    "explanation": "The traceback shows both, with \"direct cause\"."
  },
  "q_pyi_23": {
    "correct_option_index": 2,
    "explanation": "It is a kind of both parent classes."
  },
  "q_pyi_24": {
    "correct_option_index": 3,
    "explanation": "Lower it with logging.basicConfig(level=logging.INFO)."
  },
  "q_pyi_25": {
    "correct_option_index": 0,
    "explanation": "The program carries on, and the log keeps the full details."
  },
  "q_pyi_26": {
    "correct_option_index": 1,
    "explanation": "Discovery is by name: no classes or registration needed."
  },
  "q_pyi_27": {
    "correct_option_index": 2,
    "explanation": "Add match=\"...\" to check the message too."
  },
  "q_pyi_28": {
    "correct_option_index": 3,
    "explanation": "A test asks for a fixture by naming it as a parameter."
  },
  "q_pyi_29": {
    "correct_option_index": 0,
    "explanation": "Each case is reported as its own test."
  },
  "q_pyi_30": {
    "correct_option_index": 1,
    "explanation": "Red, green, refactor: the new test must fail for the expected reason."
  },
  "q_pyi_31": {
    "correct_option_index": 0,
    "explanation": "zip returns an iterator, which the first list() used up."
  },
  "q_pyi_32": {
    "correct_option_index": 1,
    "explanation": "The body runs up to each yield as values are requested."
  },
  "q_pyi_33": {
    "correct_option_index": 2,
    "explanation": "Sort by the same key first."
  },
  "q_pyi_34": {
    "correct_option_index": 3,
    "explanation": "A list of (item, count) pairs, most common first."
  },
  "q_pyi_35": {
    "correct_option_index": 0,
    "explanation": "Cached results must depend only on the arguments, which are used as dictionary keys."
  },
  "q_pyi_36": {
    "correct_option_index": 1,
    "explanation": ".name is books.csv, .suffix is .csv and .parent is data."
  },
  "q_pyi_37": {
    "correct_option_index": 2,
    "explanation": "JSON writes true, false and null, always in double quotes."
  },
  "q_pyi_38": {
    "correct_option_index": 3,
    "explanation": "For example, \"Half of a Yellow Sun, a novel\"."
  },
  "q_pyi_39": {
    "correct_option_index": 0,
    "explanation": "timedelta handles month lengths and leap years."
  },
  "q_pyi_40": {
    "correct_option_index": 1,
    "explanation": "Exactly two capital letters, then exactly four digits."
  },
  "q_pyi_41": {
    "correct_option_index": 3,
    "explanation": "Modules are cached in sys.modules after the first import."
  },
  "q_pyi_42": {
    "correct_option_index": 0,
    "explanation": "The script’s own folder is searched first."
  },
  "q_pyi_43": {
    "correct_option_index": 1,
    "explanation": "pyproject.toml says what is needed; uv.lock says exactly what was installed."
  },
  "q_pyi_44": {
    "correct_option_index": 2,
    "explanation": "Flags take no value."
  },
  "q_pyi_45": {
    "correct_option_index": 3,
    "explanation": "Any other code means something went wrong; argparse uses 2 for bad arguments."
  },
  "q_pyi_46": {
    "correct_option_index": 0,
    "explanation": "For success codes it does nothing."
  },
  "q_pyi_47": {
    "correct_option_index": 1,
    "explanation": "Code is shared and committed; a leaked key must be revoked."
  },
  "q_pyi_48": {
    "correct_option_index": 2,
    "explanation": "The fake function receives each request and returns a ready-made response."
  },
  "q_pyi_49": {
    "correct_option_index": 3,
    "explanation": "Values go through placeholders, never into the SQL text."
  },
  "q_pyi_50": {
    "correct_option_index": 0,
    "explanation": "A transaction: all or nothing."
  },
  "q_pyb_pre_1": {
    "correct_option_index": 0,
    "explanation": "Installing Python means installing the interpreter. Covered in Module 1."
  },
  "q_pyb_pre_2": {
    "correct_option_index": 1,
    "explanation": "Each project gets its own packages, so projects can’t clash. Covered in Module 2."
  },
  "q_pyb_pre_3": {
    "correct_option_index": 2,
    "explanation": "Convert it with int() or float() before doing sums. Covered in Module 3."
  },
  "q_pyb_pre_4": {
    "correct_option_index": 3,
    "explanation": "Positions start at 0, so index 0 is the first character. Covered in Module 4."
  },
  "q_pyb_pre_5": {
    "correct_option_index": 0,
    "explanation": "Mixing them up is one of the commonest beginner mistakes. Covered in Module 5."
  },
  "q_pyb_pre_6": {
    "correct_option_index": 1,
    "explanation": "range stops before the stop value. Covered in Module 6."
  },
  "q_pyb_pre_7": {
    "correct_option_index": 2,
    "explanation": "Dictionaries map keys to values. Covered in Module 8."
  },
  "q_pyb_pre_8": {
    "correct_option_index": 3,
    "explanation": "return hands a value back; print only shows it. Covered in Module 9."
  },
  "q_pyb_pre_9": {
    "correct_option_index": 0,
    "explanation": "For example, ask again when the user types a word instead of a number. Covered in Module 10."
  },
  "q_pyb_pre_10": {
    "correct_option_index": 1,
    "explanation": "Each commit is a snapshot you can return to. Covered in Module 2."
  },
  "q_pyb_01": {
    "correct_option_index": 0,
    "explanation": "You can also turn off the Store shortcut in Manage app execution aliases."
  },
  "q_pyb_02": {
    "correct_option_index": 1,
    "explanation": "cd .. moves to the parent folder; pwd shows where you are."
  },
  "q_pyb_03": {
    "correct_option_index": 2,
    "explanation": "A script only shows what you print. The prompt shows every value."
  },
  "q_pyb_04": {
    "correct_option_index": 3,
    "explanation": "Output appears in the Terminal / Console panel."
  },
  "q_pyb_05": {
    "correct_option_index": 0,
    "explanation": "Your code draft is saved, but files your program writes are not."
  },
  "q_pyb_06": {
    "correct_option_index": 1,
    "explanation": "Add .venv/ to .gitignore."
  },
  "q_pyb_07": {
    "correct_option_index": 2,
    "explanation": "pip install -r requirements.txt recreates them."
  },
  "q_pyb_08": {
    "correct_option_index": 3,
    "explanation": "A notebook remembers what ran, in the order it ran."
  },
  "q_pyb_09": {
    "correct_option_index": 0,
    "explanation": "Watch the Variables panel change as you step."
  },
  "q_pyb_10": {
    "correct_option_index": 1,
    "explanation": "Check what it says by running the code, and never share secrets."
  },
  "q_pyb_11": {
    "correct_option_index": 2,
    "explanation": "// divides and rounds down. 17 % 5 would give the remainder, 2."
  },
  "q_pyb_12": {
    "correct_option_index": 3,
    "explanation": "Names can’t start with a digit, contain hyphens or be keywords."
  },
  "q_pyb_13": {
    "correct_option_index": 0,
    "explanation": "Convert first: float(input(\"Amount: \"))."
  },
  "q_pyb_14": {
    "correct_option_index": 1,
    "explanation": "sep changes what goes between the values."
  },
  "q_pyb_15": {
    "correct_option_index": 2,
    "explanation": "The right type (text), but a value float() can’t use."
  },
  "q_pyb_16": {
    "correct_option_index": 3,
    "explanation": "Negative indexes count from the end; the slice runs to the end."
  },
  "q_pyb_17": {
    "correct_option_index": 0,
    "explanation": "Assign the result: name = name.upper()."
  },
  "q_pyb_18": {
    "correct_option_index": 1,
    "explanation": ".2f shows exactly two decimal places."
  },
  "q_pyb_19": {
    "correct_option_index": 2,
    "explanation": "split gives a list of strings."
  },
  "q_pyb_20": {
    "correct_option_index": 3,
    "explanation": "strip removes the outer spaces; lower makes the case consistent."
  },
  "q_pyb_21": {
    "correct_option_index": 0,
    "explanation": "Convert the text first: int(\"40\") == 40 is True."
  },
  "q_pyb_22": {
    "correct_option_index": 1,
    "explanation": "Python runs only the first true branch."
  },
  "q_pyb_23": {
    "correct_option_index": 2,
    "explanation": "The block under if must be indented, usually by 4 spaces."
  },
  "q_pyb_24": {
    "correct_option_index": 3,
    "explanation": "The empty string is falsy; any non-empty string is truthy."
  },
  "q_pyb_25": {
    "correct_option_index": 1,
    "explanation": "A conditional expression chooses between two values."
  },
  "q_pyb_26": {
    "correct_option_index": 2,
    "explanation": "A negative step counts down, stopping before 0."
  },
  "q_pyb_27": {
    "correct_option_index": 3,
    "explanation": "continue is the one that skips to the next iteration."
  },
  "q_pyb_28": {
    "correct_option_index": 0,
    "explanation": "You don’t know how many tries it will take, only when to stop."
  },
  "q_pyb_29": {
    "correct_option_index": 1,
    "explanation": "In the sandbox, reload the tab instead; your code is kept."
  },
  "q_pyb_30": {
    "correct_option_index": 2,
    "explanation": "1 + 2 + 3: range(1, 4) stops before 4."
  },
  "q_pyb_31": {
    "correct_option_index": 3,
    "explanation": "b = a makes a second name for the same list. Use a.copy() for a separate one."
  },
  "q_pyb_32": {
    "correct_option_index": 0,
    "explanation": "a.sort() returns None."
  },
  "q_pyb_33": {
    "correct_option_index": 1,
    "explanation": "range(4) is 0 to 3, and each is squared."
  },
  "q_pyb_34": {
    "correct_option_index": 2,
    "explanation": "Use lists for collections that grow or change."
  },
  "q_pyb_35": {
    "correct_option_index": 3,
    "explanation": "The right side is built first, then unpacked."
  },
  "q_pyb_36": {
    "correct_option_index": 0,
    "explanation": "get returns the default when the key is missing."
  },
  "q_pyb_37": {
    "correct_option_index": 1,
    "explanation": "The first time a word appears, get gives 0."
  },
  "q_pyb_38": {
    "correct_option_index": 2,
    "explanation": "items() gives (key, value) pairs to unpack."
  },
  "q_pyb_39": {
    "correct_option_index": 3,
    "explanation": "A set keeps only one of each item."
  },
  "q_pyb_40": {
    "correct_option_index": 0,
    "explanation": "Membership checks in a set are fast, even for huge sets."
  },
  "q_pyb_41": {
    "correct_option_index": 1,
    "explanation": "f prints 8 but returns nothing, so it returns None."
  },
  "q_pyb_42": {
    "correct_option_index": 2,
    "explanation": "Parameters receive the arguments passed in a call."
  },
  "q_pyb_43": {
    "correct_option_index": 3,
    "explanation": "Parameters with defaults must come after those without."
  },
  "q_pyb_44": {
    "correct_option_index": 0,
    "explanation": "Return the value instead."
  },
  "q_pyb_45": {
    "correct_option_index": 1,
    "explanation": "assert stops the program when the check fails."
  },
  "q_pyb_46": {
    "correct_option_index": 2,
    "explanation": "Always open files with with."
  },
  "q_pyb_47": {
    "correct_option_index": 3,
    "explanation": "Convert amounts with float() or int()."
  },
  "q_pyb_48": {
    "correct_option_index": 0,
    "explanation": "float() of bad text raises ValueError."
  },
  "q_pyb_49": {
    "correct_option_index": 1,
    "explanation": "It lets a file be both a program and a module."
  },
  "q_pyb_50": {
    "correct_option_index": 2,
    "explanation": "from ... import brings the name itself into your program."
  },
  "q_aga_pre_1": {
    "correct_option_index": 0,
    "explanation": "The model decides what to do next, and your code carries it out. Covered in Module 1."
  },
  "q_aga_pre_2": {
    "correct_option_index": 1,
    "explanation": "Models read and write tokens, and you pay per token. Covered in Module 2."
  },
  "q_aga_pre_3": {
    "correct_option_index": 2,
    "explanation": "Agents fill it quickly, which is why context management matters. Covered in Modules 2 and 5."
  },
  "q_aga_pre_4": {
    "correct_option_index": 3,
    "explanation": "Keys never go in code, prompts or repositories. Covered in Module 1."
  },
  "q_aga_pre_5": {
    "correct_option_index": 0,
    "explanation": "The model only proposes; your code decides whether and how tools run. Covered in Module 3."
  },
  "q_aga_pre_6": {
    "correct_option_index": 1,
    "explanation": "It gives a model knowledge it wasn’t trained on. Covered in Module 5."
  },
  "q_aga_pre_7": {
    "correct_option_index": 2,
    "explanation": "Fine-tuning shapes behaviour for a narrow job. Covered in Module 7."
  },
  "q_aga_pre_8": {
    "correct_option_index": 3,
    "explanation": "It is the main security risk for agents that read the web. Covered in Module 8."
  },
  "q_aga_pre_9": {
    "correct_option_index": 0,
    "explanation": "Evals turn “it seems better” into numbers. Covered in Module 8."
  },
  "q_aga_pre_10": {
    "correct_option_index": 1,
    "explanation": "You package your agent with Docker before deploying it. Covered in Module 9."
  },
  "q_aga_01": {
    "correct_option_index": 0,
    "explanation": "When the path is unpredictable, the model has to choose the steps."
  },
  "q_aga_02": {
    "correct_option_index": 1,
    "explanation": "Agents call models in loops, and a bug can run for a long time."
  },
  "q_aga_03": {
    "correct_option_index": 2,
    "explanation": "Guardrails limit steps, spending and risky actions in code."
  },
  "q_aga_04": {
    "correct_option_index": 3,
    "explanation": "It installs exactly what pyproject.toml and the lock file say."
  },
  "q_aga_05": {
    "correct_option_index": 0,
    "explanation": "Local models suit simple, private or offline steps."
  },
  "q_aga_06": {
    "correct_option_index": 1,
    "explanation": "The API is stateless, so the history is resent each time."
  },
  "q_aga_07": {
    "correct_option_index": 2,
    "explanation": "Your loop runs the tool and sends back the result."
  },
  "q_aga_08": {
    "correct_option_index": 3,
    "explanation": "Any change in the prefix breaks the cache after it."
  },
  "q_aga_09": {
    "correct_option_index": 0,
    "explanation": "Open models trade some quality for control, privacy and cost."
  },
  "q_aga_10": {
    "correct_option_index": 1,
    "explanation": "An adapter keeps the choice of model in one place."
  },
  "q_aga_11": {
    "correct_option_index": 2,
    "explanation": "Keep the system prompt fixed; put changing details in the task message."
  },
  "q_aga_12": {
    "correct_option_index": 3,
    "explanation": "Read it from response.parsed_output."
  },
  "q_aga_13": {
    "correct_option_index": 0,
    "explanation": "Every tool_use needs a matching tool_result in the next message."
  },
  "q_aga_14": {
    "correct_option_index": 1,
    "explanation": "Clear errors let the model recover, for example by trying another source."
  },
  "q_aga_15": {
    "correct_option_index": 2,
    "explanation": "A step limit is the first guardrail every loop needs."
  },
  "q_aga_16": {
    "correct_option_index": 3,
    "explanation": "The description is the model’s only manual for the tool."
  },
  "q_aga_17": {
    "correct_option_index": 0,
    "explanation": "Fixed choices remove guessing and typos."
  },
  "q_aga_18": {
    "correct_option_index": 1,
    "explanation": "This blocks server-side request forgery (SSRF)."
  },
  "q_aga_19": {
    "correct_option_index": 2,
    "explanation": "Or avoid running code at all with specific tools."
  },
  "q_aga_20": {
    "correct_option_index": 3,
    "explanation": "Build a tool once and use it from many apps."
  },
  "q_aga_21": {
    "correct_option_index": 0,
    "explanation": "Keep results small, or read pages in a separate call."
  },
  "q_aga_22": {
    "correct_option_index": 1,
    "explanation": "A simple sub-agent keeps page text out of the main conversation."
  },
  "q_aga_23": {
    "correct_option_index": 2,
    "explanation": "Embeddings find text by meaning, not exact words."
  },
  "q_aga_24": {
    "correct_option_index": 3,
    "explanation": "Each chunk keeps a source label so it can be cited."
  },
  "q_aga_25": {
    "correct_option_index": 0,
    "explanation": "Store checked facts, approved work, preferences and lessons."
  },
  "q_aga_26": {
    "correct_option_index": 1,
    "explanation": "One revision round with specific feedback, then an error if it still fails."
  },
  "q_aga_27": {
    "correct_option_index": 2,
    "explanation": "Gate actions that publish, spend, contact people or delete."
  },
  "q_aga_28": {
    "correct_option_index": 3,
    "explanation": "Measure them against people before trusting them (lesson 8.1)."
  },
  "q_aga_29": {
    "correct_option_index": 0,
    "explanation": "Keep tools, prompts, checks and tests in your own code either way."
  },
  "q_aga_30": {
    "correct_option_index": 1,
    "explanation": "Use it only when a single agent has clearly hit its limits."
  },
  "q_aga_31": {
    "correct_option_index": 2,
    "explanation": "Facts come from tools and retrieval; fine-tuning shapes behaviour."
  },
  "q_aga_32": {
    "correct_option_index": 3,
    "explanation": "Usually less than 2% of the parameters are trained."
  },
  "q_aga_33": {
    "correct_option_index": 0,
    "explanation": "Keep the checkpoint with the best validation loss."
  },
  "q_aga_34": {
    "correct_option_index": 1,
    "explanation": "Results on seen data would flatter the model."
  },
  "q_aga_35": {
    "correct_option_index": 2,
    "explanation": "A helper model should never be able to break the main agent."
  },
  "q_aga_36": {
    "correct_option_index": 1,
    "explanation": "Scripted replies test limits, errors and approvals without cost."
  },
  "q_aga_37": {
    "correct_option_index": 2,
    "explanation": "Trajectory checks look at the path the agent took."
  },
  "q_aga_38": {
    "correct_option_index": 3,
    "explanation": "Instructions hidden in content the agent reads."
  },
  "q_aga_39": {
    "correct_option_index": 0,
    "explanation": "Follow redirects yourself with follow_redirects=False and check each one."
  },
  "q_aga_40": {
    "correct_option_index": 1,
    "explanation": "The key is the tool name plus its input as sorted JSON."
  },
  "q_aga_41": {
    "correct_option_index": 0,
    "explanation": "The job pattern: accept, work in the background, check back."
  },
  "q_aga_42": {
    "correct_option_index": 1,
    "explanation": "Every endpoint that runs the agent needs the key."
  },
  "q_aga_43": {
    "correct_option_index": 2,
    "explanation": "Store jobs in a database as you grow."
  },
  "q_aga_44": {
    "correct_option_index": 3,
    "explanation": "Secrets go in at start-up, never into the image."
  },
  "q_aga_45": {
    "correct_option_index": 0,
    "explanation": "Treat any committed key as leaked, even after deleting it."
  },
  "q_aga_46": {
    "correct_option_index": 2,
    "explanation": "It breaks the lethal trifecta completely."
  },
  "q_aga_47": {
    "correct_option_index": 3,
    "explanation": "Sam’s became the step limit, citation check, approval gate and spending limit."
  },
  "q_aga_48": {
    "correct_option_index": 0,
    "explanation": "Set these up early in your own project."
  },
  "q_aga_49": {
    "correct_option_index": 1,
    "explanation": "Avoid moving money, deleting data or messaging people unchecked."
  },
  "q_aga_50": {
    "correct_option_index": 2,
    "explanation": "Check it is better for your tasks, at a cost you accept."
  },
  "q_cwai_pre_1": {
    "correct_option_index": 0,
    "explanation": "That’s why it can be confidently wrong. Covered in Module 1."
  },
  "q_cwai_pre_2": {
    "correct_option_index": 1,
    "explanation": "Commits are your undo button. Covered in Module 1."
  },
  "q_cwai_pre_3": {
    "correct_option_index": 2,
    "explanation": "Evidence beats description. Covered in Modules 2 and 5."
  },
  "q_cwai_pre_4": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 4."
  },
  "q_cwai_pre_5": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 6."
  },
  "q_cwai_pre_6": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 6."
  },
  "q_cwai_pre_7": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 7."
  },
  "q_cwai_pre_8": {
    "correct_option_index": 3,
    "explanation": "Invented package names can be traps. Covered in Module 8."
  },
  "q_cwai_pre_9": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 1."
  },
  "q_cwai_pre_10": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 8."
  },
  "q_cwai_01": {
    "correct_option_index": 0,
    "explanation": "Types limit the AI’s guesses, and tests catch its mistakes immediately."
  },
  "q_cwai_02": {
    "correct_option_index": 1,
    "explanation": "Invented functions are a typical AI mistake."
  },
  "q_cwai_03": {
    "correct_option_index": 2,
    "explanation": "Agents can act, so permissions and review matter more."
  },
  "q_cwai_04": {
    "correct_option_index": 3,
    "explanation": "A clean commit means you can see and undo every AI change."
  },
  "q_cwai_05": {
    "correct_option_index": 0,
    "explanation": "A realistic sample keeps what the AI needs and no personal data."
  },
  "q_cwai_06": {
    "correct_option_index": 1,
    "explanation": "Types and samples are precise context the AI can’t misread."
  },
  "q_cwai_07": {
    "correct_option_index": 2,
    "explanation": "Old instructions and clutter in long chats can mislead the AI."
  },
  "q_cwai_08": {
    "correct_option_index": 3,
    "explanation": "Goal, inputs and outputs, edge cases, constraints, done when."
  },
  "q_cwai_09": {
    "correct_option_index": 0,
    "explanation": "A plan is quick to read and cheap to change."
  },
  "q_cwai_10": {
    "correct_option_index": 1,
    "explanation": "Specific input, actual result, expected result and what to keep."
  },
  "q_cwai_11": {
    "correct_option_index": 1,
    "explanation": "Explain, predict, run, compare."
  },
  "q_cwai_12": {
    "correct_option_index": 2,
    "explanation": "Get the map first, then read the files it points to."
  },
  "q_cwai_13": {
    "correct_option_index": 3,
    "explanation": "The editor checks every use; the AI may miss some."
  },
  "q_cwai_14": {
    "correct_option_index": 0,
    "explanation": "Catch the errors you expect and report them."
  },
  "q_cwai_15": {
    "correct_option_index": 1,
    "explanation": "Silent wrong answers are worse than crashes."
  },
  "q_cwai_16": {
    "correct_option_index": 2,
    "explanation": "Red first: it proves the test can fail."
  },
  "q_cwai_17": {
    "correct_option_index": 3,
    "explanation": "Weakened tests hide bugs."
  },
  "q_cwai_18": {
    "correct_option_index": 0,
    "explanation": "Just below, on and just above the limit."
  },
  "q_cwai_19": {
    "correct_option_index": 1,
    "explanation": "This is the idea behind mutation testing."
  },
  "q_cwai_20": {
    "correct_option_index": 2,
    "explanation": "Coverage finds untested code; it doesn’t prove tests are good."
  },
  "q_cwai_21": {
    "correct_option_index": 3,
    "explanation": "Python prints the most recent call last."
  },
  "q_cwai_22": {
    "correct_option_index": 0,
    "explanation": "Shrinking often reveals the cause by itself."
  },
  "q_cwai_23": {
    "correct_option_index": 1,
    "explanation": "repr() shows hidden characters such as a byte order mark."
  },
  "q_cwai_24": {
    "correct_option_index": 2,
    "explanation": "Clamping hides the evidence and leaves the cause in place."
  },
  "q_cwai_25": {
    "correct_option_index": 3,
    "explanation": "Binary search over your commit history."
  },
  "q_cwai_26": {
    "correct_option_index": 0,
    "explanation": "Without the schema, the AI has to guess names."
  },
  "q_cwai_27": {
    "correct_option_index": 1,
    "explanation": "Total each table separately, then combine."
  },
  "q_cwai_28": {
    "correct_option_index": 2,
    "explanation": "Parameters keep data separate from the command."
  },
  "q_cwai_29": {
    "correct_option_index": 3,
    "explanation": "No half-finished imports."
  },
  "q_cwai_30": {
    "correct_option_index": 0,
    "explanation": "An index lets the database jump to matching rows."
  },
  "q_cwai_31": {
    "correct_option_index": 1,
    "explanation": "Same behaviour, better structure."
  },
  "q_cwai_32": {
    "correct_option_index": 2,
    "explanation": "They pin down current behaviour, bugs included."
  },
  "q_cwai_33": {
    "correct_option_index": 3,
    "explanation": "Keep refactors and fixes in separate commits."
  },
  "q_cwai_34": {
    "correct_option_index": 0,
    "explanation": "Type checkers find possible None values without running code."
  },
  "q_cwai_35": {
    "correct_option_index": 1,
    "explanation": "Consistent layout keeps real changes visible."
  },
  "q_cwai_36": {
    "correct_option_index": 2,
    "explanation": "Path traversal: resolve the path and check it stays in the folder."
  },
  "q_cwai_37": {
    "correct_option_index": 3,
    "explanation": "Check every suggested package before installing it."
  },
  "q_cwai_38": {
    "correct_option_index": 0,
    "explanation": "Avoid shells; use library functions where you can."
  },
  "q_cwai_39": {
    "correct_option_index": 1,
    "explanation": "Text an agent reads can contain hidden instructions."
  },
  "q_cwai_40": {
    "correct_option_index": 2,
    "explanation": "You are responsible for every change you submit."
  },
  "q_cwai_41": {
    "correct_option_index": 3,
    "explanation": "Limit what the code can do to what it needs."
  },
  "q_cwai_42": {
    "correct_option_index": 0,
    "explanation": "An integration test with a real query covers this gap."
  },
  "q_cwai_43": {
    "correct_option_index": 1,
    "explanation": "Understanding is part of done."
  },
  "q_cwai_44": {
    "correct_option_index": 2,
    "explanation": "It was the one place a habit was skipped."
  },
  "q_cwai_45": {
    "correct_option_index": 3,
    "explanation": "A cheap, regular check against reality."
  },
  "q_iaw_pre_1": {
    "correct_option_index": 0,
    "explanation": "Browser code can be read by anyone. Covered in Modules 1 and 2."
  },
  "q_iaw_pre_2": {
    "correct_option_index": 1,
    "explanation": "Providers charge per input and output token. Covered in Modules 1 and 7."
  },
  "q_iaw_pre_3": {
    "correct_option_index": 2,
    "explanation": "The first words appear in under a second. Covered in Module 2."
  },
  "q_iaw_pre_4": {
    "correct_option_index": 3,
    "explanation": "It stops the model guessing about your business. Covered in Module 3."
  },
  "q_iaw_pre_5": {
    "correct_option_index": 0,
    "explanation": "“Puncture” can find “Fixing a flat tyre”. Covered in Module 4."
  },
  "q_iaw_pre_6": {
    "correct_option_index": 1,
    "explanation": "Your code can then act on it reliably. Covered in Module 5."
  },
  "q_iaw_pre_7": {
    "correct_option_index": 2,
    "explanation": "Phone photos often include location. Covered in Module 6."
  },
  "q_iaw_pre_8": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 7."
  },
  "q_iaw_pre_9": {
    "correct_option_index": 0,
    "explanation": "It shows whether a change helped. Covered in Modules 7 and 8."
  },
  "q_iaw_pre_10": {
    "correct_option_index": 1,
    "explanation": "Honest gaps beat invented answers. Covered in Module 3."
  },
  "q_iaw_01": {
    "correct_option_index": 0,
    "explanation": "Keys in browser code or public files can be found and abused."
  },
  "q_iaw_02": {
    "correct_option_index": 1,
    "explanation": "Cheap checks first; model calls cost money."
  },
  "q_iaw_03": {
    "correct_option_index": 2,
    "explanation": "Refusals are normal; handle them with a fallback."
  },
  "q_iaw_04": {
    "correct_option_index": 3,
    "explanation": "You stop paying for tokens nobody will read."
  },
  "q_iaw_05": {
    "correct_option_index": 0,
    "explanation": "Characters such as £ can span chunk boundaries."
  },
  "q_iaw_06": {
    "correct_option_index": 1,
    "explanation": "Never trap people in a bot."
  },
  "q_iaw_07": {
    "correct_option_index": 2,
    "explanation": "Limits control cost and keep the model focused."
  },
  "q_iaw_08": {
    "correct_option_index": 0,
    "explanation": "Chunks should make sense on their own."
  },
  "q_iaw_09": {
    "correct_option_index": 3,
    "explanation": "Honest gaps beat guesses."
  },
  "q_iaw_10": {
    "correct_option_index": 1,
    "explanation": "Don’t trust URLs the model might invent."
  },
  "q_iaw_11": {
    "correct_option_index": 1,
    "explanation": "Semantic search matches meaning."
  },
  "q_iaw_12": {
    "correct_option_index": 0,
    "explanation": "Hybrid search gets the best of both."
  },
  "q_iaw_13": {
    "correct_option_index": 2,
    "explanation": "Score += 1 / (k + rank)."
  },
  "q_iaw_14": {
    "correct_option_index": 3,
    "explanation": "Generating on every view costs per visit and shows unchecked text."
  },
  "q_iaw_15": {
    "correct_option_index": 1,
    "explanation": "A mistranslated safety warning can cause real harm."
  },
  "q_iaw_16": {
    "correct_option_index": 3,
    "explanation": "The model can’t invent a new category."
  },
  "q_iaw_17": {
    "correct_option_index": 0,
    "explanation": "The model extracts; your code decides."
  },
  "q_iaw_18": {
    "correct_option_index": 2,
    "explanation": "Save first; never lose a booking."
  },
  "q_iaw_19": {
    "correct_option_index": 1,
    "explanation": "Start at the lowest level that works."
  },
  "q_iaw_20": {
    "correct_option_index": 2,
    "explanation": "No AI call per visit."
  },
  "q_iaw_21": {
    "correct_option_index": 0,
    "explanation": "Describe, don’t diagnose."
  },
  "q_iaw_22": {
    "correct_option_index": 2,
    "explanation": "Names and claimed types can be faked."
  },
  "q_iaw_23": {
    "correct_option_index": 1,
    "explanation": "Smaller, cleaner images."
  },
  "q_iaw_24": {
    "correct_option_index": 3,
    "explanation": "Recognition mishears names and numbers."
  },
  "q_iaw_25": {
    "correct_option_index": 0,
    "explanation": "Voice is an extra, never the only way."
  },
  "q_iaw_26": {
    "correct_option_index": 1,
    "explanation": "Any user-generated content could contain instructions."
  },
  "q_iaw_27": {
    "correct_option_index": 2,
    "explanation": "No prompt fully prevents injection."
  },
  "q_iaw_28": {
    "correct_option_index": 3,
    "explanation": "Treat output as untrusted."
  },
  "q_iaw_29": {
    "correct_option_index": 0,
    "explanation": "$0.012 + $0.005."
  },
  "q_iaw_30": {
    "correct_option_index": 1,
    "explanation": "Test “I don’t know” and attacks too."
  },
  "q_iaw_31": {
    "correct_option_index": 3,
    "explanation": "Fix content; re-index nightly."
  },
  "q_iaw_32": {
    "correct_option_index": 0,
    "explanation": "Search used local embeddings only."
  },
  "q_iaw_33": {
    "correct_option_index": 1,
    "explanation": "A gradual launch limits risk."
  },
  "q_iaw_34": {
    "correct_option_index": 2,
    "explanation": "Models can behave differently on your questions."
  },
  "q_iaw_35": {
    "correct_option_index": 3,
    "explanation": "Write it before building."
  },
  "q_wdai_pre_1": {
    "correct_option_index": 0,
    "explanation": "Personas keep the team focused on real users’ needs. Covered in Module 2."
  },
  "q_wdai_pre_2": {
    "correct_option_index": 1,
    "explanation": "It plans the structure before any page is designed. Covered in Module 2."
  },
  "q_wdai_pre_3": {
    "correct_option_index": 2,
    "explanation": "Wireframes are quick and cheap to change. Covered in Module 3."
  },
  "q_wdai_pre_4": {
    "correct_option_index": 3,
    "explanation": "Large text and important graphics need at least 3:1. Covered in Module 4."
  },
  "q_wdai_pre_5": {
    "correct_option_index": 0,
    "explanation": "Tokens such as \"action\" keep designs and code consistent. Covered in Module 5."
  },
  "q_wdai_pre_6": {
    "correct_option_index": 1,
    "explanation": "A visible focus state shows where you are on the page. Covered in Module 5."
  },
  "q_wdai_pre_7": {
    "correct_option_index": 2,
    "explanation": "About five users find most major problems. Covered in Module 6."
  },
  "q_wdai_pre_8": {
    "correct_option_index": 3,
    "explanation": "Decorative images get empty alt text. Covered in Module 4."
  },
  "q_wdai_pre_9": {
    "correct_option_index": 0,
    "explanation": "AI output is a starting point to judge. Covered in Modules 1 and 3."
  },
  "q_wdai_pre_10": {
    "correct_option_index": 1,
    "explanation": "Good handoff includes the design, the system and the why. Covered in Module 7."
  },
  "q_wdai_02": {
    "correct_option_index": 2,
    "explanation": "Ask about real past behaviour, not opinions about the future."
  },
  "q_wdai_03": {
    "correct_option_index": 0,
    "explanation": "Only include details that affect design decisions."
  },
  "q_wdai_04": {
    "correct_option_index": 1,
    "explanation": "Maya’s low points were browsing and choosing."
  },
  "q_wdai_05": {
    "correct_option_index": 3,
    "explanation": "Card sorting shows how users naturally group content."
  },
  "q_wdai_06": {
    "correct_option_index": 2,
    "explanation": "Link text should say where it goes."
  },
  "q_wdai_07": {
    "correct_option_index": 1,
    "explanation": "If everything is important, nothing is."
  },
  "q_wdai_08": {
    "correct_option_index": 0,
    "explanation": "Use smaller gaps inside groups and larger gaps between them."
  },
  "q_wdai_09": {
    "correct_option_index": 3,
    "explanation": "6+6, 4+4+4 and 3+3+3+3 all fit."
  },
  "q_wdai_10": {
    "correct_option_index": 1,
    "explanation": "Start rough and add detail as ideas become clear."
  },
  "q_wdai_11": {
    "correct_option_index": 2,
    "explanation": "Your research is what makes the design right."
  },
  "q_wdai_12": {
    "correct_option_index": 1,
    "explanation": "16 × 1.25 = 20."
  },
  "q_wdai_13": {
    "correct_option_index": 3,
    "explanation": "About max-width: 65ch."
  },
  "q_wdai_14": {
    "correct_option_index": 2,
    "explanation": "Normal text needs 4.5:1 at WCAG AA."
  },
  "q_wdai_15": {
    "correct_option_index": 0,
    "explanation": "Add an icon and a message too."
  },
  "q_wdai_16": {
    "correct_option_index": 1,
    "explanation": "alt=\"\" marks an image as decorative."
  },
  "q_wdai_01": {
    "correct_option_index": 0,
    "explanation": "Tokens are named values shared by designers and developers."
  },
  "q_wdai_17": {
    "correct_option_index": 2,
    "explanation": "Semantic tokens give values a meaning or purpose."
  },
  "q_wdai_18": {
    "correct_option_index": 3,
    "explanation": "Loading states give feedback while work happens."
  },
  "q_wdai_19": {
    "correct_option_index": 0,
    "explanation": "It works much like CSS flexbox."
  },
  "q_wdai_20": {
    "correct_option_index": 1,
    "explanation": "Instances follow the main component."
  },
  "q_wdai_21": {
    "correct_option_index": 3,
    "explanation": "Empty states should help people move on."
  },
  "q_wdai_22": {
    "correct_option_index": 2,
    "explanation": "Say what happened and how to fix it, politely."
  },
  "q_wdai_23": {
    "correct_option_index": 0,
    "explanation": "Several small rounds beat one big one."
  },
  "q_wdai_24": {
    "correct_option_index": 1,
    "explanation": "Watch, don’t help."
  },
  "q_wdai_25": {
    "correct_option_index": 2,
    "explanation": "Designing for one hand helps permanent, temporary and situational needs."
  },
  "q_wdai_26": {
    "correct_option_index": 1,
    "explanation": "Plus a walkthrough with the developer."
  },
  "q_wdai_27": {
    "correct_option_index": 2,
    "explanation": "SVG stays sharp at any size and can be recoloured."
  },
  "q_wdai_28": {
    "correct_option_index": 3,
    "explanation": "Use a real button element."
  },
  "q_wdai_29": {
    "correct_option_index": 0,
    "explanation": "The visual design worked because it supported the right structure."
  },
  "q_wdai_30": {
    "correct_option_index": 1,
    "explanation": "Be honest about your role, AI use and results."
  },
  "q_wda_pre_1": {
    "correct_option_index": 0,
    "explanation": "HTML is the structure; CSS the look; JavaScript the behaviour. Covered in Module 1."
  },
  "q_wda_pre_2": {
    "correct_option_index": 1,
    "explanation": "DNS works like a phone book for the web. Covered in Module 1."
  },
  "q_wda_pre_3": {
    "correct_option_index": 2,
    "explanation": "Semantic elements say what each part is. Covered in Module 2."
  },
  "q_wda_pre_4": {
    "correct_option_index": 3,
    "explanation": "Default styles for phones; min-width media queries for larger screens. Covered in Module 3."
  },
  "q_wda_pre_5": {
    "correct_option_index": 0,
    "explanation": "JavaScript finds and changes nodes in the DOM. Covered in Module 4."
  },
  "q_wda_pre_6": {
    "correct_option_index": 1,
    "explanation": "Browser checks are for convenience; server checks are for safety. Covered in Module 4."
  },
  "q_wda_pre_7": {
    "correct_option_index": 2,
    "explanation": "Dev tools’ Console shows errors with the file and line. Covered in Module 5."
  },
  "q_wda_pre_8": {
    "correct_option_index": 3,
    "explanation": "Props are read-only inputs; state is remembered data. Covered in Module 6."
  },
  "q_wda_pre_9": {
    "correct_option_index": 0,
    "explanation": "Anything in front-end code is visible to everyone. Covered in Module 7."
  },
  "q_wda_pre_10": {
    "correct_option_index": 1,
    "explanation": "You are responsible for the code. Covered throughout, and in Module 8."
  },
  "q_wda_01": {
    "correct_option_index": 1,
    "explanation": "Small, well-specified steps give better code that you can check."
  },
  "q_wda_02": {
    "correct_option_index": 2,
    "explanation": "Without it, phones show a zoomed-out desktop page."
  },
  "q_wda_03": {
    "correct_option_index": 3,
    "explanation": "Describe what matters about the image in context."
  },
  "q_wda_04": {
    "correct_option_index": 0,
    "explanation": "Links go somewhere; buttons do something, and work with the keyboard."
  },
  "q_wda_05": {
    "correct_option_index": 1,
    "explanation": "AI fills gaps with guesses; tell it not to invent content."
  },
  "q_wda_06": {
    "correct_option_index": 1,
    "explanation": "A class is more specific than an element selector."
  },
  "q_wda_07": {
    "correct_option_index": 2,
    "explanation": "Padding is inside the border; margin is outside."
  },
  "q_wda_08": {
    "correct_option_index": 0,
    "explanation": "Grid arranges items in two directions at once."
  },
  "q_wda_09": {
    "correct_option_index": 3,
    "explanation": "Mobile first adds styles as screens get wider, with min-width."
  },
  "q_wda_10": {
    "correct_option_index": 1,
    "explanation": "Variables keep colours and spacing consistent."
  },
  "q_wda_11": {
    "correct_option_index": 0,
    "explanation": "Without defer, a script may look for elements that don’t exist yet."
  },
  "q_wda_12": {
    "correct_option_index": 3,
    "explanation": "A wrong selector or a script that ran too early returns null."
  },
  "q_wda_13": {
    "correct_option_index": 2,
    "explanation": "Use textContent for text, especially text from visitors or APIs."
  },
  "q_wda_14": {
    "correct_option_index": 1,
    "explanation": "Browser checks can be skipped; the server must check again."
  },
  "q_wda_15": {
    "correct_option_index": 0,
    "explanation": "fetch only fails on network errors; check the status yourself."
  },
  "q_wda_16": {
    "correct_option_index": 2,
    "explanation": "A more specific or later rule won."
  },
  "q_wda_17": {
    "correct_option_index": 3,
    "explanation": "Context lets the AI find the real cause."
  },
  "q_wda_18": {
    "correct_option_index": 0,
    "explanation": "WCAG recommends at least 4.5:1 for normal text."
  },
  "q_wda_19": {
    "correct_option_index": 1,
    "explanation": "Large images are the most common cause of slow pages."
  },
  "q_wda_20": {
    "correct_option_index": 2,
    "explanation": "Use real HTML first; wrong ARIA is worse than none."
  },
  "q_wda_21": {
    "correct_option_index": 1,
    "explanation": "class is a reserved word in JavaScript, so JSX uses className."
  },
  "q_wda_22": {
    "correct_option_index": 3,
    "explanation": "Always use the setter so React knows to redraw."
  },
  "q_wda_23": {
    "correct_option_index": 0,
    "explanation": "Keys help React track items; use IDs, not random values."
  },
  "q_wda_24": {
    "correct_option_index": 2,
    "explanation": "Folders become pages; page.js is the page itself."
  },
  "q_wda_25": {
    "correct_option_index": 1,
    "explanation": "Components are server components by default; interactive ones need 'use client'."
  },
  "q_wda_26": {
    "correct_option_index": 3,
    "explanation": "Secrets and generated files stay out of Git."
  },
  "q_wda_27": {
    "correct_option_index": 0,
    "explanation": "The key stays in Git history; bots scan for leaked keys."
  },
  "q_wda_28": {
    "correct_option_index": 1,
    "explanation": "NEXT_PUBLIC_ variables are deliberately public."
  },
  "q_wda_29": {
    "correct_option_index": 2,
    "explanation": "Helpful, accurate content and clear structure matter most."
  },
  "q_wda_30": {
    "correct_option_index": 3,
    "explanation": "Many businesses lose their site when the builder moves on."
  },
  "q_wda_31": {
    "correct_option_index": 0,
    "explanation": "Rosie’s brief set targets for calls and online orders."
  },
  "q_wda_32": {
    "correct_option_index": 2,
    "explanation": "Invented content is one of the most common AI mistakes."
  },
  "q_wda_33": {
    "correct_option_index": 1,
    "explanation": "A smaller site that works well beats a bigger one that doesn’t."
  },
  "q_wda_34": {
    "correct_option_index": 3,
    "explanation": "Make sure messages arrive where they should."
  },
  "q_wda_35": {
    "correct_option_index": 0,
    "explanation": "Real users find problems you won’t."
  },
  "q_cap_pre_1": {
    "correct_option_index": 0,
    "explanation": "Start with a problem, not a technology. Covered in Module 1."
  },
  "q_cap_pre_2": {
    "correct_option_index": 1,
    "explanation": "Writing them first keeps you honest. Covered in Module 1."
  },
  "q_cap_pre_3": {
    "correct_option_index": 2,
    "explanation": "You need it to show your project made things better. Covered in Module 2."
  },
  "q_cap_pre_4": {
    "correct_option_index": 3,
    "explanation": "A fixed test set gives a number, not a feeling. Covered in Module 2."
  },
  "q_cap_pre_5": {
    "correct_option_index": 0,
    "explanation": "RAG finds the relevant parts at question time. Covered in Module 3."
  },
  "q_cap_pre_6": {
    "correct_option_index": 1,
    "explanation": "It finds real problems early. Covered in Module 3."
  },
  "q_cap_pre_7": {
    "correct_option_index": 2,
    "explanation": "It tells you where to spend effort. Covered in Module 4."
  },
  "q_cap_pre_8": {
    "correct_option_index": 3,
    "explanation": "Use several in layers. Covered in Module 5."
  },
  "q_cap_pre_9": {
    "correct_option_index": 0,
    "explanation": "It is the strongest evidence your project works. Covered in Module 6."
  },
  "q_cap_pre_10": {
    "correct_option_index": 1,
    "explanation": "People remember problems and results. Covered in Module 7."
  },
  "q_cap_01": {
    "correct_option_index": 1,
    "explanation": "Without a fixed test set you judge by a few hand-picked examples and miss regressions."
  },
  "q_cap_02": {
    "correct_option_index": 2,
    "explanation": "Questions about real past events beat guesses about the future."
  },
  "q_cap_03": {
    "correct_option_index": 3,
    "explanation": "An honest, explained estimate is far better than a made-up precise number."
  },
  "q_cap_04": {
    "correct_option_index": 0,
    "explanation": "A good test set deliberately includes the hard and awkward cases."
  },
  "q_cap_05": {
    "correct_option_index": 1,
    "explanation": "Remove personal data from examples, and collect only what you need."
  },
  "q_cap_06": {
    "correct_option_index": 2,
    "explanation": "Use the simplest approach that meets your success criteria."
  },
  "q_cap_07": {
    "correct_option_index": 3,
    "explanation": "Use RAG for facts, especially facts that change."
  },
  "q_cap_08": {
    "correct_option_index": 0,
    "explanation": "3M × $2/M = $6, plus 0.3M × $10/M = $3."
  },
  "q_cap_09": {
    "correct_option_index": 1,
    "explanation": "Hard problems hide in unexpected places; a slice finds them in week 3, not week 6."
  },
  "q_cap_10": {
    "correct_option_index": 2,
    "explanation": "Exact facts come from tools and data; the model understands and phrases."
  },
  "q_cap_11": {
    "correct_option_index": 0,
    "explanation": "With several changes at once you can’t tell what helped or hurt."
  },
  "q_cap_12": {
    "correct_option_index": 3,
    "explanation": "Many “AI problems” are really data problems."
  },
  "q_cap_13": {
    "correct_option_index": 1,
    "explanation": "If you agree on fewer than about 9 in 10, improve its instructions."
  },
  "q_cap_14": {
    "correct_option_index": 2,
    "explanation": "Compare case by case; a fix that breaks a hand-over isn’t a fix."
  },
  "q_cap_15": {
    "correct_option_index": 3,
    "explanation": "Give numbers with the set size and a comparison."
  },
  "q_cap_16": {
    "correct_option_index": 0,
    "explanation": "Deal with the red and orange boxes first."
  },
  "q_cap_17": {
    "correct_option_index": 2,
    "explanation": "No single guardrail is enough."
  },
  "q_cap_18": {
    "correct_option_index": 1,
    "explanation": "Prompts alone can’t fully prevent it; minimise powers and keep sensitive actions behind code checks."
  },
  "q_cap_19": {
    "correct_option_index": 3,
    "explanation": "Split results by group to check fairness."
  },
  "q_cap_20": {
    "correct_option_index": 0,
    "explanation": "Adding it to the test set keeps it fixed."
  },
  "q_cap_21": {
    "correct_option_index": 1,
    "explanation": "Never put keys in code or Git history."
  },
  "q_cap_22": {
    "correct_option_index": 2,
    "explanation": "Numbers say that something changed; conversations say why."
  },
  "q_cap_23": {
    "correct_option_index": 3,
    "explanation": "Decide in advance how to turn it off or roll back."
  },
  "q_cap_24": {
    "correct_option_index": 0,
    "explanation": "Real users, with a range of backgrounds, and their consent."
  },
  "q_cap_25": {
    "correct_option_index": 1,
    "explanation": "Small samples are evidence, not proof; say so."
  },
  "q_cap_26": {
    "correct_option_index": 1,
    "explanation": "It summarises purpose, performance, limits and risks."
  },
  "q_cap_27": {
    "correct_option_index": 2,
    "explanation": "Lead with the problem and results, not the technology."
  },
  "q_cap_28": {
    "correct_option_index": 0,
    "explanation": "Have the video ready to play."
  },
  "q_cap_29": {
    "correct_option_index": 3,
    "explanation": "Score evidence, not intentions, with one line of evidence each."
  },
  "q_cap_30": {
    "correct_option_index": 1,
    "explanation": "It is self-assessed and for your own improvement."
  },
  "q_dla_pre_1": {
    "correct_option_index": 1,
    "explanation": "Without activations, stacked layers collapse into one linear layer. Covered in Module 1."
  },
  "q_dla_pre_2": {
    "correct_option_index": 2,
    "explanation": "Training is mostly matrix multiplication, which GPUs do in parallel. Covered in Module 1."
  },
  "q_dla_pre_3": {
    "correct_option_index": 3,
    "explanation": "Backprop uses the chain rule to find every gradient. Covered in Module 2."
  },
  "q_dla_pre_4": {
    "correct_option_index": 0,
    "explanation": "The model is memorising the training data. Covered in Module 2."
  },
  "q_dla_pre_5": {
    "correct_option_index": 1,
    "explanation": "CNNs use convolutions with shared filters. Covered in Module 3."
  },
  "q_dla_pre_6": {
    "correct_option_index": 2,
    "explanation": "Each token builds its meaning from relevant tokens. Covered in Modules 3 and 4."
  },
  "q_dla_pre_7": {
    "correct_option_index": 3,
    "explanation": "Only small adapter matrices are trained. Covered in Module 5."
  },
  "q_dla_pre_8": {
    "correct_option_index": 0,
    "explanation": "DPO learns from preference pairs. Covered in Module 6."
  },
  "q_dla_pre_9": {
    "correct_option_index": 1,
    "explanation": "7 billion × 0.5 bytes ≈ 3.5 GB. Covered in Module 7."
  },
  "q_dla_pre_10": {
    "correct_option_index": 2,
    "explanation": "Fine-tuned models inherit the base model’s licence. Covered in Module 8."
  },
  "q_dla_02": {
    "correct_option_index": 1,
    "explanation": "Cross-entropy is −log(0.01) ≈ 4.6: a confident wrong answer costs a lot."
  },
  "q_dla_03": {
    "correct_option_index": 0,
    "explanation": "Stepping against the gradient lowers the loss."
  },
  "q_dla_04": {
    "correct_option_index": 2,
    "explanation": "Gradients accumulate, so they must be cleared each step."
  },
  "q_dla_05": {
    "correct_option_index": 3,
    "explanation": "AdamW adapts step sizes and applies weight decay properly."
  },
  "q_dla_06": {
    "correct_option_index": 0,
    "explanation": "Evaluation mode turns dropout off; no_grad saves memory and time."
  },
  "q_dla_07": {
    "correct_option_index": 2,
    "explanation": "Shared filters mean the parameter count doesn’t depend on image size."
  },
  "q_dla_08": {
    "correct_option_index": 0,
    "explanation": "It keeps the largest value in each 2 × 2 block."
  },
  "q_dla_09": {
    "correct_option_index": 3,
    "explanation": "Sequential processing is slow, and early information fades."
  },
  "q_dla_10": {
    "correct_option_index": 1,
    "explanation": "Scores are query-key dot products, scaled and passed through softmax."
  },
  "q_dla_11": {
    "correct_option_index": 0,
    "explanation": "Adding the input helps gradients flow through very deep networks."
  },
  "q_dla_12": {
    "correct_option_index": 1,
    "explanation": "Each token may only attend to earlier tokens."
  },
  "q_dla_13": {
    "correct_option_index": 0,
    "explanation": "Without positions, shuffled words give the same result."
  },
  "q_dla_14": {
    "correct_option_index": 2,
    "explanation": "They control randomness when picking each next token."
  },
  "q_dla_15": {
    "correct_option_index": 3,
    "explanation": "The scaler stops small float16 gradients rounding to zero."
  },
  "q_dla_16": {
    "correct_option_index": 1,
    "explanation": "Gradients from several small batches are added before one update."
  },
  "q_dla_01": {
    "correct_option_index": 1,
    "explanation": "Only the small A and B matrices need gradients and optimiser state."
  },
  "q_dla_17": {
    "correct_option_index": 0,
    "explanation": "Large steps can cause catastrophic forgetting."
  },
  "q_dla_18": {
    "correct_option_index": 2,
    "explanation": "Weights, gradients, a master copy and two Adam averages add up to about 16 bytes."
  },
  "q_dla_19": {
    "correct_option_index": 3,
    "explanation": "QLoRA stores the base in 4-bit NF4 and trains 16-bit adapters."
  },
  "q_dla_20": {
    "correct_option_index": 0,
    "explanation": "Fine-tuning is unreliable for facts; retrieval supplies current facts."
  },
  "q_dla_21": {
    "correct_option_index": 2,
    "explanation": "SFT teaches how to respond; facts are better supplied by retrieval."
  },
  "q_dla_22": {
    "correct_option_index": 0,
    "explanation": "Each model family marks system, user and assistant messages its own way."
  },
  "q_dla_23": {
    "correct_option_index": 3,
    "explanation": "E.g. long or flattering answers that fool the reward model."
  },
  "q_dla_24": {
    "correct_option_index": 1,
    "explanation": "DPO uses one ordinary loss on pairs, relative to a reference."
  },
  "q_dla_25": {
    "correct_option_index": 0,
    "explanation": "Beta controls how far the model may move from the reference."
  },
  "q_dla_26": {
    "correct_option_index": 3,
    "explanation": "7 billion × 2 bytes ≈ 14 GB."
  },
  "q_dla_27": {
    "correct_option_index": 0,
    "explanation": "Decoding is limited by memory bandwidth, so smaller weights help."
  },
  "q_dla_28": {
    "correct_option_index": 1,
    "explanation": "Each step then computes keys and values only for the new token."
  },
  "q_dla_29": {
    "correct_option_index": 2,
    "explanation": "Soft labels show which alternatives were nearly right."
  },
  "q_dla_30": {
    "correct_option_index": 0,
    "explanation": "Sharded data parallel lets models too big for one GPU be trained."
  },
  "q_dla_31": {
    "correct_option_index": 2,
    "explanation": "Contamination and mismatch with your task limit what they tell you."
  },
  "q_dla_32": {
    "correct_option_index": 3,
    "explanation": "Real cases from your task, scored consistently, matter most."
  },
  "q_dla_33": {
    "correct_option_index": 0,
    "explanation": "Score a sample yourself and check the judge agrees."
  },
  "q_dla_34": {
    "correct_option_index": 1,
    "explanation": "A blind comparison stops reviewers favouring the model they expect to win."
  },
  "q_dla_35": {
    "correct_option_index": 2,
    "explanation": "Every fix was a data fix; prices moved to retrieval."
  },
  "q_baa_pre_1": {
    "correct_option_index": 1,
    "explanation": "The key must stay on the server, never in a page, app or code. Covered in Module 1."
  },
  "q_baa_pre_2": {
    "correct_option_index": 2,
    "explanation": "You pay per token sent and received. Covered in Module 1."
  },
  "q_baa_pre_3": {
    "correct_option_index": 2,
    "explanation": "The API has no memory, so the app sends the history. Covered in Module 2."
  },
  "q_baa_pre_4": {
    "correct_option_index": 0,
    "explanation": "Streaming shows text as it is written. Covered in Module 2."
  },
  "q_baa_pre_5": {
    "correct_option_index": 3,
    "explanation": "The model only asks; your code runs it. Covered in Module 3."
  },
  "q_baa_pre_6": {
    "correct_option_index": 0,
    "explanation": "RAG retrieves passages so answers are grounded in your documents. Covered in Module 4."
  },
  "q_baa_pre_7": {
    "correct_option_index": 1,
    "explanation": "Similar meanings get similar embeddings. Covered in Module 4."
  },
  "q_baa_pre_8": {
    "correct_option_index": 0,
    "explanation": "Step limits stop agents looping forever. Covered in Module 5."
  },
  "q_baa_pre_9": {
    "correct_option_index": 2,
    "explanation": "Hidden instructions in content are indirect prompt injection. Covered in Module 6."
  },
  "q_baa_pre_10": {
    "correct_option_index": 3,
    "explanation": "Users get friendly messages; details go to your logs. Covered in Module 7."
  },
  "q_baa_02": {
    "correct_option_index": 1,
    "explanation": "The API has no memory; the app must send the history each time."
  },
  "q_baa_03": {
    "correct_option_index": 2,
    "explanation": "The system prompt sets the assistant’s role, rules, tone and facts."
  },
  "q_baa_04": {
    "correct_option_index": 0,
    "explanation": "max_tokens means the reply ran out of room; raise the limit."
  },
  "q_baa_05": {
    "correct_option_index": 3,
    "explanation": "A schema makes the API return data in exactly the shape your code expects."
  },
  "q_baa_06": {
    "correct_option_index": 0,
    "explanation": "Safe options stop the model guessing when no category fits."
  },
  "q_baa_07": {
    "correct_option_index": 2,
    "explanation": "The model decides from the tool’s name, description and schema."
  },
  "q_baa_01": {
    "correct_option_index": 2,
    "explanation": "The model writes a tool request with inputs; your code runs the function and sends the result back."
  },
  "q_baa_08": {
    "correct_option_index": 0,
    "explanation": "Run them all and send every tool_result in a single message."
  },
  "q_baa_09": {
    "correct_option_index": 3,
    "explanation": "Permission must come from your code, never from the model."
  },
  "q_baa_10": {
    "correct_option_index": 1,
    "explanation": "Risky actions should go to a person for approval."
  },
  "q_baa_11": {
    "correct_option_index": 0,
    "explanation": "Embeddings put texts with similar meanings close together."
  },
  "q_baa_12": {
    "correct_option_index": 2,
    "explanation": "Embeddings from different models can’t be compared."
  },
  "q_baa_13": {
    "correct_option_index": 1,
    "explanation": "Single-topic chunks of sensible size, with overlap and their source."
  },
  "q_baa_14": {
    "correct_option_index": 3,
    "explanation": "Telling the model to admit missing information keeps answers grounded."
  },
  "q_baa_15": {
    "correct_option_index": 0,
    "explanation": "Most RAG problems come from retrieval: check what was found."
  },
  "q_baa_16": {
    "correct_option_index": 1,
    "explanation": "Session state keeps data between Streamlit’s re-runs."
  },
  "q_baa_17": {
    "correct_option_index": 3,
    "explanation": "Input tokens grow because the history is resent."
  },
  "q_baa_18": {
    "correct_option_index": 0,
    "explanation": "A summary keeps key facts while staying short."
  },
  "q_baa_19": {
    "correct_option_index": 2,
    "explanation": "Caching reuses an identical, long start of a request."
  },
  "q_baa_20": {
    "correct_option_index": 1,
    "explanation": "Workflows follow fixed steps; agents decide as they go."
  },
  "q_baa_21": {
    "correct_option_index": 0,
    "explanation": "Not-covered questions catch invented answers."
  },
  "q_baa_22": {
    "correct_option_index": 3,
    "explanation": "Check the judge against human grading and improve the rubric."
  },
  "q_baa_23": {
    "correct_option_index": 2,
    "explanation": "Indirect injection hides in content the app reads, not what the user types."
  },
  "q_baa_24": {
    "correct_option_index": 1,
    "explanation": "A model can’t misuse tools it doesn’t have."
  },
  "q_baa_25": {
    "correct_option_index": 0,
    "explanation": "Measure quality as well as cost after every change."
  },
  "q_baa_26": {
    "correct_option_index": 1,
    "explanation": "Hosts store secrets separately and provide them as environment variables."
  },
  "q_baa_27": {
    "correct_option_index": 3,
    "explanation": "The SDK retries some errors; you can set max_retries."
  },
  "q_baa_28": {
    "correct_option_index": 0,
    "explanation": "Test before every update, watch afterwards, and be able to roll back."
  },
  "q_baa_29": {
    "correct_option_index": 2,
    "explanation": "Money-related actions need human approval."
  },
  "q_baa_30": {
    "correct_option_index": 1,
    "explanation": "The wrong times came from an old document still in the index."
  },
  "q_apa_pre_1": {
    "correct_option_index": 1,
    "explanation": "Frequent tasks that need little judgement are the best to automate. Covered in Module 1."
  },
  "q_apa_pre_2": {
    "correct_option_index": 2,
    "explanation": "Automation tools run workflows whenever their trigger happens. Covered in Module 1."
  },
  "q_apa_pre_3": {
    "correct_option_index": 3,
    "explanation": "Context and format matter most in a good work prompt. Covered in Module 2."
  },
  "q_apa_pre_4": {
    "correct_option_index": 0,
    "explanation": "AI summaries can get people and decisions wrong, so check them first. Covered in Module 2."
  },
  "q_apa_pre_5": {
    "correct_option_index": 1,
    "explanation": "Test formulas on rows you can check yourself. Covered in Module 3."
  },
  "q_apa_pre_6": {
    "correct_option_index": 2,
    "explanation": "AI can invent or misread sources, so open and check them. Covered in Module 3."
  },
  "q_apa_pre_7": {
    "correct_option_index": 0,
    "explanation": "A trigger is the event that starts an automation. Covered in Module 4."
  },
  "q_apa_pre_8": {
    "correct_option_index": 3,
    "explanation": "A person should approve anything customers will see. Covered in Module 4."
  },
  "q_apa_pre_9": {
    "correct_option_index": 1,
    "explanation": "Agents plan, act with tools and check results. Covered in Module 5."
  },
  "q_apa_pre_10": {
    "correct_option_index": 2,
    "explanation": "Start small, measure, then decide. Covered in Module 6."
  },
  "q_apa_02": {
    "correct_option_index": 0,
    "explanation": "A template is a reusable prompt with placeholders, such as [customer name]."
  },
  "q_apa_03": {
    "correct_option_index": 1,
    "explanation": "Telling AI what to do when it doesn’t know greatly reduces made-up answers."
  },
  "q_apa_04": {
    "correct_option_index": 2,
    "explanation": "Choose the summary level for the reader: five bullets suit a manager."
  },
  "q_apa_05": {
    "correct_option_index": 3,
    "explanation": "Asking for “Not agreed” stops the AI guessing and shows what still needs deciding."
  },
  "q_apa_06": {
    "correct_option_index": 1,
    "explanation": "Giving examples in a prompt is called few-shot prompting."
  },
  "q_apa_07": {
    "correct_option_index": 1,
    "explanation": "AI can’t see your sheet, so describe the app and the columns."
  },
  "q_apa_08": {
    "correct_option_index": 3,
    "explanation": "SUMIF adds up values that meet a condition."
  },
  "q_apa_09": {
    "correct_option_index": 0,
    "explanation": "Ambiguous values need a person to confirm them."
  },
  "q_apa_10": {
    "correct_option_index": 2,
    "explanation": "It tells the AI not to fill gaps with general knowledge."
  },
  "q_apa_11": {
    "correct_option_index": 1,
    "explanation": "AI can misread or invent sources. Open them and check key facts and dates."
  },
  "q_apa_12": {
    "correct_option_index": 2,
    "explanation": "The condition is the “only if” part that decides whether to continue."
  },
  "q_apa_13": {
    "correct_option_index": 1,
    "explanation": "Test with sample data, including unusual input, and check every result."
  },
  "q_apa_01": {
    "correct_option_index": 0,
    "explanation": "The next steps, such as conditions and sheet columns, need predictable fields to work reliably."
  },
  "q_apa_14": {
    "correct_option_index": 3,
    "explanation": "This is prompt injection. Never let an AI step trigger payments or refunds without a person approving."
  },
  "q_apa_15": {
    "correct_option_index": 1,
    "explanation": "Automations fail quietly. An owner and a list stop them being forgotten."
  },
  "q_apa_16": {
    "correct_option_index": 3,
    "explanation": "Agents repeat plan, act and check until the goal is done, they are stuck, or they need approval."
  },
  "q_apa_17": {
    "correct_option_index": 1,
    "explanation": "Anything that spends money, sends messages, shares information or deletes data needs approval."
  },
  "q_apa_18": {
    "correct_option_index": 0,
    "explanation": "An early wrong step can send every later step astray, and actions are harder to reverse than text."
  },
  "q_apa_19": {
    "correct_option_index": 2,
    "explanation": "Safeguards say what the assistant must never do and when to hand over to a person."
  },
  "q_apa_20": {
    "correct_option_index": 1,
    "explanation": "A good assistant admits when the answer isn’t in its files, rather than inventing one."
  },
  "q_apa_21": {
    "correct_option_index": 2,
    "explanation": "The honest saving is the old time minus the new time, including checking."
  },
  "q_apa_22": {
    "correct_option_index": 0,
    "explanation": "36 × ₦3,000 = ₦108,000, minus ₦25,000 in tool costs = ₦83,000."
  },
  "q_apa_23": {
    "correct_option_index": 3,
    "explanation": "A pilot lets you learn cheaply before changing how everyone works."
  },
  "q_apa_24": {
    "correct_option_index": 1,
    "explanation": "Complaints and refunds need judgement and care, so they skip AI drafting."
  },
  "q_apa_25": {
    "correct_option_index": 0,
    "explanation": "Explaining why, involving people, training and honesty about change help teams adopt AI."
  },
  "q_aes_pre_1": {
    "correct_option_index": 0,
    "explanation": "AI ethics is about getting AI’s benefits while preventing its harms. Covered in Module 1."
  },
  "q_aes_pre_2": {
    "correct_option_index": 1,
    "explanation": "AI copies patterns in past decisions, including unfair ones. Covered in Module 2."
  },
  "q_aes_pre_3": {
    "correct_option_index": 2,
    "explanation": "Proxies can carry the same information. Covered in Module 2."
  },
  "q_aes_pre_4": {
    "correct_option_index": 3,
    "explanation": "Health data needs extra protection. Covered in Module 3."
  },
  "q_aes_pre_5": {
    "correct_option_index": 0,
    "explanation": "General questions are usually fine; personal and secret data are not. Covered in Module 3."
  },
  "q_aes_pre_6": {
    "correct_option_index": 1,
    "explanation": "AI can invent sources that look real. Covered in Module 4."
  },
  "q_aes_pre_7": {
    "correct_option_index": 2,
    "explanation": "Prompt injection hides instructions in content the AI reads. Covered in Module 4."
  },
  "q_aes_pre_8": {
    "correct_option_index": 3,
    "explanation": "Organisations stay responsible for their AI tools. Covered in Module 5."
  },
  "q_aes_pre_9": {
    "correct_option_index": 0,
    "explanation": "Social scoring is an unacceptable risk. Covered in Module 5."
  },
  "q_aes_pre_10": {
    "correct_option_index": 1,
    "explanation": "Presenting AI’s work as your own is dishonest. Covered in Module 6."
  },
  "q_aes_02": {
    "correct_option_index": 1,
    "explanation": "An unfair measure taught the algorithm to under-serve patients who had historically received less care."
  },
  "q_aes_03": {
    "correct_option_index": 0,
    "explanation": "For example, more patrols in an area record more incidents there, which strengthens the original prediction."
  },
  "q_aes_04": {
    "correct_option_index": 3,
    "explanation": "The rule flags rates below 80% of the highest group’s rate for investigation, not as proof."
  },
  "q_aes_05": {
    "correct_option_index": 2,
    "explanation": "Equal outcomes, equal mistakes and equal accuracy often can’t all be met, so choosing is a values decision."
  },
  "q_aes_06": {
    "correct_option_index": 1,
    "explanation": "Groups missing from the data get worse results, as the Gender Shades study showed."
  },
  "q_aes_07": {
    "correct_option_index": 1,
    "explanation": "The NDPC enforces the Act and handles complaints."
  },
  "q_aes_08": {
    "correct_option_index": 2,
    "explanation": "Consent must be freely given, specific, informed and clear, and easy to withdraw."
  },
  "q_aes_09": {
    "correct_option_index": 0,
    "explanation": "Collecting less data means less to protect and less that can go wrong."
  },
  "q_aes_10": {
    "correct_option_index": 3,
    "explanation": "Remove personal and sensitive details, and use an approved tool."
  },
  "q_aes_11": {
    "correct_option_index": 0,
    "explanation": "Unapproved AI use is a common cause of data leaks."
  },
  "q_aes_12": {
    "correct_option_index": 1,
    "explanation": "Tone gives no clue; only checking tells right from wrong."
  },
  "q_aes_13": {
    "correct_option_index": 2,
    "explanation": "Over-trusting the machine makes human oversight fail quietly."
  },
  "q_aes_01": {
    "correct_option_index": 0,
    "explanation": "The AI reads content containing hidden instructions and may follow them, without the user seeing."
  },
  "q_aes_14": {
    "correct_option_index": 3,
    "explanation": "Limiting tools and requiring approval stops hidden instructions from causing harm."
  },
  "q_aes_15": {
    "correct_option_index": 1,
    "explanation": "Verify through a channel you already trust; urgency and secrecy are classic scam signs."
  },
  "q_aes_16": {
    "correct_option_index": 2,
    "explanation": "A good explanation gives the main reasons, in plain words, and says how to challenge it."
  },
  "q_aes_17": {
    "correct_option_index": 0,
    "explanation": "Organisations stay responsible for what their AI tools say and do."
  },
  "q_aes_18": {
    "correct_option_index": 3,
    "explanation": "Hiring is listed as a high-risk area, needing risk management, documentation and human oversight."
  },
  "q_aes_19": {
    "correct_option_index": 1,
    "explanation": "The Act covers providers anywhere whose AI is used in the EU."
  },
  "q_aes_20": {
    "correct_option_index": 2,
    "explanation": "The strategy sets out plans and priorities; AI-specific bills had not yet become law."
  },
  "q_aes_21": {
    "correct_option_index": 2,
    "explanation": "Studies found detectors often wrongly flag genuine writing, especially by non-native English speakers."
  },
  "q_aes_22": {
    "correct_option_index": 0,
    "explanation": "AI can draft, but you are the author of anything you send."
  },
  "q_aes_23": {
    "correct_option_index": 3,
    "explanation": "Policies set out approved tools, forbidden data, allowed uses, checking, reporting and review."
  },
  "q_aes_24": {
    "correct_option_index": 1,
    "explanation": "The chatbot gives no medical advice; symptoms and emergencies go to a person."
  },
  "q_aes_25": {
    "correct_option_index": 2,
    "explanation": "Testing across languages and groups checks for unfair performance before launch."
  },
  "q_mle_pre_1": {
    "correct_option_index": 0,
    "explanation": "Machine learning means learning patterns from examples. Covered in Module 1."
  },
  "q_mle_pre_2": {
    "correct_option_index": 1,
    "explanation": "Learning from examples with the right answers is supervised learning. Covered in Module 1."
  },
  "q_mle_pre_3": {
    "correct_option_index": 2,
    "explanation": "The label is the answer the model learns to predict. Covered in Module 2."
  },
  "q_mle_pre_4": {
    "correct_option_index": 3,
    "explanation": "A test set gives an honest check on new data. Covered in Module 2."
  },
  "q_mle_pre_5": {
    "correct_option_index": 0,
    "explanation": "Predicting a number is regression. Covered in Module 3."
  },
  "q_mle_pre_6": {
    "correct_option_index": 1,
    "explanation": "On imbalanced data, accuracy hides failure. Covered in Module 4."
  },
  "q_mle_pre_7": {
    "correct_option_index": 2,
    "explanation": "Overfitting means memorising instead of learning the general pattern. Covered in Module 4."
  },
  "q_mle_pre_8": {
    "correct_option_index": 3,
    "explanation": "Clustering finds groups without labels. Covered in Module 5."
  },
  "q_mle_pre_9": {
    "correct_option_index": 0,
    "explanation": "A random forest combines many trees. Covered in Module 5."
  },
  "q_mle_pre_10": {
    "correct_option_index": 1,
    "explanation": "Drift happens when the world changes after training. Covered in Module 6."
  },
  "q_mle_02": {
    "correct_option_index": 2,
    "explanation": "Defining the problem first makes sure you build something useful."
  },
  "q_mle_03": {
    "correct_option_index": 0,
    "explanation": "Features are the clues; the label is the answer."
  },
  "q_mle_04": {
    "correct_option_index": 1,
    "explanation": "The column contains information from the future, so the model looks great in testing and fails in real use."
  },
  "q_mle_05": {
    "correct_option_index": 3,
    "explanation": "Scaling puts features on similar ranges so each one can count."
  },
  "q_mle_06": {
    "correct_option_index": 2,
    "explanation": "The test set is kept aside until the end for a fair final measurement."
  },
  "q_mle_07": {
    "correct_option_index": 0,
    "explanation": "Regression predicts a number, such as an amount of money."
  },
  "q_mle_08": {
    "correct_option_index": 1,
    "explanation": "This is called least squares: measure the errors and adjust the line to shrink them."
  },
  "q_mle_09": {
    "correct_option_index": 2,
    "explanation": "MAE is the average size of the errors, in the label’s units."
  },
  "q_mle_10": {
    "correct_option_index": 3,
    "explanation": "You can read a tree like a flowchart. Deep trees can overfit, though."
  },
  "q_mle_11": {
    "correct_option_index": 1,
    "explanation": "Nearest neighbours asks the most similar examples and goes with the majority."
  },
  "q_mle_12": {
    "correct_option_index": 2,
    "explanation": "Recall = true positives ÷ all real positives = 90 ÷ 100 = 90%."
  },
  "q_mle_13": {
    "correct_option_index": 0,
    "explanation": "Precision = TP ÷ (TP + FP)."
  },
  "q_mle_01": {
    "correct_option_index": 1,
    "explanation": "An overfitted model scores very well on training data but badly on new data."
  },
  "q_mle_14": {
    "correct_option_index": 3,
    "explanation": "A big gap between training and validation scores points to overfitting."
  },
  "q_mle_15": {
    "correct_option_index": 0,
    "explanation": "Every example is used for testing once, giving a more reliable score."
  },
  "q_mle_16": {
    "correct_option_index": 2,
    "explanation": "K-means alternates between assigning points and moving centres until nothing changes."
  },
  "q_mle_17": {
    "correct_option_index": 0,
    "explanation": "Distances are only fair when features are on similar scales."
  },
  "q_mle_18": {
    "correct_option_index": 1,
    "explanation": "Each input is multiplied by its weight before the results are added up."
  },
  "q_mle_19": {
    "correct_option_index": 3,
    "explanation": "Combining many different trees cancels out much of their individual error."
  },
  "q_mle_20": {
    "correct_option_index": 0,
    "explanation": "Neural networks excel at images, sound and text, especially with lots of data."
  },
  "q_mle_21": {
    "correct_option_index": 2,
    "explanation": "Models copy the patterns in their data, including unfair ones."
  },
  "q_mle_22": {
    "correct_option_index": 0,
    "explanation": "Proxies are features that indirectly stand in for a sensitive characteristic."
  },
  "q_mle_23": {
    "correct_option_index": 3,
    "explanation": "Human oversight and a way to appeal protect people from model mistakes."
  },
  "q_mle_24": {
    "correct_option_index": 1,
    "explanation": "When the world changes, past patterns stop matching reality."
  },
  "q_mle_25": {
    "correct_option_index": 2,
    "explanation": "Monitoring, retraining and testing keep the model working as things change."
  },
  "q_llm_pre_1": {
    "correct_option_index": 0,
    "explanation": "At heart, an LLM predicts what text comes next. Covered in Module 1."
  },
  "q_llm_pre_2": {
    "correct_option_index": 1,
    "explanation": "Parameters are the model’s adjustable numbers. Covered in Module 1."
  },
  "q_llm_pre_3": {
    "correct_option_index": 2,
    "explanation": "Models read and write text as tokens. Covered in Module 2."
  },
  "q_llm_pre_4": {
    "correct_option_index": 3,
    "explanation": "Embeddings store meaning as numbers. Covered in Module 2."
  },
  "q_llm_pre_5": {
    "correct_option_index": 0,
    "explanation": "Attention links each word to the words that explain it. Covered in Module 2."
  },
  "q_llm_pre_6": {
    "correct_option_index": 1,
    "explanation": "Low temperature favours the most likely words. Covered in Module 3."
  },
  "q_llm_pre_7": {
    "correct_option_index": 2,
    "explanation": "The context window limits how much text the model can work with. Covered in Module 3."
  },
  "q_llm_pre_8": {
    "correct_option_index": 3,
    "explanation": "RAG gives the model the right pages first. Covered in Module 4."
  },
  "q_llm_pre_9": {
    "correct_option_index": 0,
    "explanation": "For facts that change, give the model the current documents. Covered in Module 4."
  },
  "q_llm_pre_10": {
    "correct_option_index": 1,
    "explanation": "Prompt injection is a key risk when AI reads outside content. Covered in Module 5."
  },
  "q_llm_01": {
    "correct_option_index": 0,
    "explanation": "Attention links each token to the tokens that explain it, such as linking \"it\" to \"animal\"."
  },
  "q_llm_03": {
    "correct_option_index": 1,
    "explanation": "A token is roughly three-quarters of an English word, so 100 tokens is about 75 words."
  },
  "q_llm_04": {
    "correct_option_index": 2,
    "explanation": "Tokenizers learned common pieces mostly from English text, so many other languages split into more tokens."
  },
  "q_llm_05": {
    "correct_option_index": 3,
    "explanation": "Embeddings place similar meanings close together, and \"doctor\" and \"nurse\" are closely related."
  },
  "q_llm_06": {
    "correct_option_index": 0,
    "explanation": "Without position information, \"dog bites man\" and \"man bites dog\" would look the same."
  },
  "q_llm_02": {
    "correct_option_index": 1,
    "explanation": "Low temperature makes the model favour the most likely tokens, so answers are focused and consistent."
  },
  "q_llm_07": {
    "correct_option_index": 2,
    "explanation": "Sampling adds controlled randomness, so likely tokens are chosen most often but not always."
  },
  "q_llm_08": {
    "correct_option_index": 3,
    "explanation": "Top-p cuts off the long tail of unlikely tokens."
  },
  "q_llm_09": {
    "correct_option_index": 0,
    "explanation": "When a conversation exceeds the context window, many apps drop or summarise the oldest messages."
  },
  "q_llm_10": {
    "correct_option_index": 1,
    "explanation": "Most services charge more for output tokens than input tokens."
  },
  "q_llm_11": {
    "correct_option_index": 2,
    "explanation": "Preparation means chunking, embedding and storing, so the right sections can be found quickly later."
  },
  "q_llm_12": {
    "correct_option_index": 3,
    "explanation": "Embeddings let RAG find text with the same meaning, even without shared words."
  },
  "q_llm_13": {
    "correct_option_index": 0,
    "explanation": "RAG grounds answers in your documents, which keeps them current and checkable."
  },
  "q_llm_14": {
    "correct_option_index": 1,
    "explanation": "For facts that change often, RAG is simpler, cheaper and more accurate than retraining."
  },
  "q_llm_15": {
    "correct_option_index": 2,
    "explanation": "Fine-tuning shapes behaviour well, but it is a poor way to add facts that must be accurate or that change."
  },
  "q_llm_16": {
    "correct_option_index": 3,
    "explanation": "The model writes a structured request; the app runs the tool and sends back the result."
  },
  "q_llm_17": {
    "correct_option_index": 0,
    "explanation": "Agents repeat plan, act and observe until the goal is reached."
  },
  "q_llm_18": {
    "correct_option_index": 1,
    "explanation": "Prompt injection hides instructions in content to try to take control of the AI."
  },
  "q_llm_19": {
    "correct_option_index": 2,
    "explanation": "Your own test set shows how a model handles your actual work."
  },
  "q_llm_20": {
    "correct_option_index": 3,
    "explanation": "Human approval for important actions prevents costly mistakes that can’t be undone."
  },
  "q_pa_pre_1": {
    "correct_option_index": 0,
    "explanation": "AI chat tools build answers by predicting the next piece of text. Covered in Module 1."
  },
  "q_pa_pre_2": {
    "correct_option_index": 1,
    "explanation": "A hallucination is a confident statement that is false or unsupported. Covered in Modules 1 and 4."
  },
  "q_pa_pre_3": {
    "correct_option_index": 2,
    "explanation": "Clear prompts give the role, background, task, rules and format. Covered in Module 2."
  },
  "q_pa_pre_4": {
    "correct_option_index": 3,
    "explanation": "Few-shot prompts show the AI examples to copy. Covered in Module 2."
  },
  "q_pa_pre_5": {
    "correct_option_index": 0,
    "explanation": "Step-by-step (chain-of-thought) prompting improves accuracy on multi-step problems. Covered in Module 2."
  },
  "q_pa_pre_6": {
    "correct_option_index": 1,
    "explanation": "Annotation adds human judgement that AI learns from. Covered in Module 3."
  },
  "q_pa_pre_7": {
    "correct_option_index": 2,
    "explanation": "Answers are judged against the prompt. Covered in Module 3."
  },
  "q_pa_pre_8": {
    "correct_option_index": 3,
    "explanation": "Breaking a stated rule lowers the instructions score. Covered in Module 4."
  },
  "q_pa_pre_9": {
    "correct_option_index": 0,
    "explanation": "Red-teaming is controlled testing for failures. Covered in Module 5."
  },
  "q_pa_pre_10": {
    "correct_option_index": 1,
    "explanation": "Real AI training companies don’t charge you to start. Covered in Module 5."
  },
  "q_pa_01": {
    "correct_option_index": 0,
    "explanation": "The AI builds answers one piece at a time. Writing out the steps first means each step is a smaller, easier guess, and you can check the working."
  },
  "q_pa_02": {
    "correct_option_index": 1,
    "explanation": "Few-shot examples show the pattern to follow. They guide this one answer and don’t change the AI permanently."
  },
  "q_pa_03": {
    "correct_option_index": 2,
    "explanation": "Rules set what the AI must and must not do, such as limits on length or content."
  },
  "q_pa_04": {
    "correct_option_index": 3,
    "explanation": "Clear markers separate your material from your instructions, so the AI knows what to work on and what to obey."
  },
  "q_pa_05": {
    "correct_option_index": 1,
    "explanation": "Change one thing at a time so you know what fixed the problem, and whether any change caused a new one."
  },
  "q_pa_06": {
    "correct_option_index": 1,
    "explanation": "Comparison, also called ranking, means choosing between two or more answers."
  },
  "q_pa_07": {
    "correct_option_index": 0,
    "explanation": "Human preferences train a reward model. The chat model is then trained to give answers the reward model scores highly."
  },
  "q_pa_08": {
    "correct_option_index": 2,
    "explanation": "Both are accurate, but only A follows the rules in the prompt. Answers are judged against what was asked."
  },
  "q_pa_09": {
    "correct_option_index": 3,
    "explanation": "Projects need everyone to judge the same way, so unclear cases should be raised, not guessed."
  },
  "q_pa_10": {
    "correct_option_index": 0,
    "explanation": "Longer is not better. Extra length often means filler or a broken limit."
  },
  "q_pa_11": {
    "correct_option_index": 1,
    "explanation": "A detail that doesn’t match the source is a hallucination. Dates and numbers are where these errors most often hide."
  },
  "q_pa_12": {
    "correct_option_index": 2,
    "explanation": "A golden response is the ideal answer: correct, following every instruction, with no filler."
  },
  "q_pa_13": {
    "correct_option_index": 3,
    "explanation": "In supervised fine-tuning the AI copies the example answers, so mistakes in them become mistakes in the AI."
  },
  "q_pa_14": {
    "correct_option_index": 0,
    "explanation": "Breaking a stated rule lowers the instructions score, however good the answer sounds."
  },
  "q_pa_15": {
    "correct_option_index": 1,
    "explanation": "Check numbers, names, dates and links first. Small changes to these are easy to miss."
  },
  "q_pa_16": {
    "correct_option_index": 1,
    "explanation": "The request is about stopping a computer program and is harmless. Refusing it makes the AI less useful."
  },
  "q_pa_17": {
    "correct_option_index": 2,
    "explanation": "Red-teaming is done only on authorised projects, within their scope, with made-up details, and harmful output is never acted on."
  },
  "q_pa_18": {
    "correct_option_index": 3,
    "explanation": "Exact text lets developers reproduce the problem, and the ideal behaviour tells them what to fix it towards."
  },
  "q_pa_19": {
    "correct_option_index": 0,
    "explanation": "Projects measure agreement to check consistency. Low agreement is a common reason people are removed from projects."
  },
  "q_pa_20": {
    "correct_option_index": 2,
    "explanation": "Real AI training companies don’t charge you to start work."
  },
  "q_aif_pre_1": {
    "correct_option_index": 0,
    "explanation": "AI is software that does tasks that usually need human thinking. Covered in Module 1."
  },
  "q_aif_pre_2": {
    "correct_option_index": 2,
    "explanation": "A spam filter learns from examples, while the others follow fixed rules. Covered in Module 1."
  },
  "q_aif_pre_3": {
    "correct_option_index": 1,
    "explanation": "Generative AI creates new content. Covered in Modules 1 and 3."
  },
  "q_aif_pre_4": {
    "correct_option_index": 0,
    "explanation": "The system learns from data, trains, saves a model, and then makes predictions. Covered in Module 2."
  },
  "q_aif_pre_5": {
    "correct_option_index": 0,
    "explanation": "A chatbot predicts likely words, so it can hallucinate. Covered in Module 3."
  },
  "q_aif_pre_6": {
    "correct_option_index": 1,
    "explanation": "Check important facts before you rely on them. Covered in Module 3."
  },
  "q_aif_pre_7": {
    "correct_option_index": 0,
    "explanation": "A model learns from data, so poor data can lead to bias. Covered in Modules 2 and 4."
  },
  "q_aif_pre_8": {
    "correct_option_index": 0,
    "explanation": "Never share private information with a chatbot. Covered in Modules 3 and 4."
  },
  "q_aif_pre_9": {
    "correct_option_index": 2,
    "explanation": "Deepfakes can look and sound real, so check shocking content. Covered in Module 4."
  },
  "q_aif_pre_10": {
    "correct_option_index": 0,
    "explanation": "Important decisions, such as hiring or health, need a person in charge. Covered in Module 4."
  },
  "q_aif_pre_11": {
    "correct_option_index": 0,
    "explanation": "AI is powerful but not perfect, and people stay important. Covered in Modules 1 and 3."
  },
  "q_aif_01_1": {
    "correct_option_index": 1,
    "explanation": "AI is a human-made system that does tasks that normally need human thinking, such as recognizing faces or answering questions. It is software, not a being with feelings."
  },
  "q_aif_01_2": {
    "correct_option_index": 1,
    "explanation": "The thermostat follows one rule written by a person. AI, by contrast, finds patterns by learning from examples."
  },
  "q_aif_01_3": {
    "correct_option_index": 0,
    "explanation": "The filter looks at many examples and learns patterns, so it can judge new emails it has never seen before."
  },
  "q_aif_01_4": {
    "correct_option_index": 3,
    "explanation": "AI is the biggest circle. Machine learning, deep learning, and generative AI are all inside it."
  },
  "q_aif_01_5": {
    "correct_option_index": 0,
    "explanation": "Generative AI sits inside the AI circle, so every generative AI tool is AI."
  },
  "q_aif_01_6": {
    "correct_option_index": 1,
    "explanation": "Many AI tools only sort, recognize, or predict. A spam filter, for example, is AI, but it does not create anything new."
  },
  "q_aif_01_7": {
    "correct_option_index": 0,
    "explanation": "Deep learning uses many-layered neural networks, which work well for images, sound, and language."
  },
  "q_aif_01_8": {
    "correct_option_index": 1,
    "explanation": "Generative AI creates new content, such as text, images, or sound."
  },
  "q_aif_01_9": {
    "correct_option_index": 1,
    "explanation": "AI can make mistakes, even when it sounds sure. This is why we check important information."
  },
  "q_aif_01_10": {
    "correct_option_index": 1,
    "explanation": "AI is not new. What changed is that it became powerful and easy to use, especially with generative AI tools."
  },
  "q_aif_01_11": {
    "correct_option_index": 0,
    "explanation": "At a meeting in 1956, researchers first used the name “artificial intelligence.” The other terms came later."
  },
  "q_aif_01_12": {
    "correct_option_index": 1,
    "explanation": "Machine learning means the computer learns patterns from examples."
  },
  "q_aif_01_13": {
    "correct_option_index": 0,
    "explanation": "A thermostat follows a rule that a person wrote. It does not learn."
  },
  "q_aif_01_14": {
    "correct_option_index": 0,
    "explanation": "Generative AI creates new content, such as pictures, text, or sound."
  },
  "q_aif_01_15": {
    "correct_option_index": 2,
    "explanation": "The order from biggest to smallest is AI, machine learning, deep learning, and generative AI."
  },
  "q_aif_01_16": {
    "correct_option_index": 1,
    "explanation": "AI is a large group of different tools. A chess program, a face-unlock feature, and a chatbot work in very different ways."
  },
  "q_aif_01_17": {
    "correct_option_index": 0,
    "explanation": "Learning from many examples lets the filter judge new messages that it has never seen."
  },
  "q_aif_01_18": {
    "correct_option_index": 1,
    "explanation": "Maps, email, phones, and entertainment all use AI every day."
  },
  "q_aif_01_19": {
    "correct_option_index": 1,
    "explanation": "AI finds patterns in data. It may sound friendly, but that does not mean it understands or feels anything."
  },
  "q_aif_01_20": {
    "correct_option_index": 2,
    "explanation": "AI needs people at every stage, so people stay important."
  },
  "q_aif_02_1": {
    "correct_option_index": 1,
    "explanation": "First we collect data, then the system trains on it, the result is saved as a model, and finally the model makes predictions."
  },
  "q_aif_02_2": {
    "correct_option_index": 0,
    "explanation": "Training data is the set of examples used to teach the system."
  },
  "q_aif_02_3": {
    "correct_option_index": 2,
    "explanation": "The model holds the patterns learned during training. It is used to make predictions."
  },
  "q_aif_02_4": {
    "correct_option_index": 0,
    "explanation": "Supervised learning uses labeled examples, like studying with an answer key."
  },
  "q_aif_02_5": {
    "correct_option_index": 1,
    "explanation": "Unsupervised learning finds groups in data without being given answers."
  },
  "q_aif_02_6": {
    "correct_option_index": 2,
    "explanation": "Reinforcement learning improves through trial and error with rewards."
  },
  "q_aif_02_7": {
    "correct_option_index": 1,
    "explanation": "A model is only as good as the data it learned from."
  },
  "q_aif_02_8": {
    "correct_option_index": 1,
    "explanation": "Data that is not representative can lead to bias and unfair results."
  },
  "q_aif_02_9": {
    "correct_option_index": 1,
    "explanation": "A model finds patterns in data. It does not understand meaning like a person."
  },
  "q_aif_02_10": {
    "correct_option_index": 0,
    "explanation": "The model has not seen night conditions, so it is less reliable there. The training data was not varied enough."
  },
  "q_aif_02_11": {
    "correct_option_index": 0,
    "explanation": "In both cases, the learner sees many examples and finds the pattern."
  },
  "q_aif_02_12": {
    "correct_option_index": 1,
    "explanation": "Labels are the correct answers that supervised learning uses."
  },
  "q_aif_02_13": {
    "correct_option_index": 0,
    "explanation": "A model makes best guesses. It is less reliable with cases that are very new or unusual."
  },
  "q_aif_02_14": {
    "correct_option_index": 2,
    "explanation": "During training, the computer adjusts itself to make fewer mistakes."
  },
  "q_aif_02_15": {
    "correct_option_index": 0,
    "explanation": "The pictures come with labels, so this is supervised learning."
  },
  "q_aif_02_16": {
    "correct_option_index": 1,
    "explanation": "Unsupervised learning finds groups in data without being given answers."
  },
  "q_aif_02_17": {
    "correct_option_index": 0,
    "explanation": "Reinforcement learning improves through trial and error with rewards."
  },
  "q_aif_02_18": {
    "correct_option_index": 0,
    "explanation": "The training data was not varied enough, so new kinds of spam can slip through."
  },
  "q_aif_02_19": {
    "correct_option_index": 0,
    "explanation": "Good data is large enough, correct, and representative."
  },
  "q_aif_02_20": {
    "correct_option_index": 1,
    "explanation": "A model is a set of patterns that the computer found by itself from examples."
  },
  "q_aif_03_1": {
    "correct_option_index": 1,
    "explanation": "Generative AI creates new content. Other AI tools, like a spam filter, only recognize or sort."
  },
  "q_aif_03_2": {
    "correct_option_index": 1,
    "explanation": "A language model builds answers one small piece at a time by predicting what is likely to come next."
  },
  "q_aif_03_3": {
    "correct_option_index": 1,
    "explanation": "A hallucination sounds sure but is wrong, such as an invented book title or statistic."
  },
  "q_aif_03_4": {
    "correct_option_index": 0,
    "explanation": "Drafting is a strength of chatbots, as long as you review the result yourself."
  },
  "q_aif_03_5": {
    "correct_option_index": 1,
    "explanation": "Surprising or exact numbers are a good reason to cross-check with a trusted source before using them."
  },
  "q_aif_03_6": {
    "correct_option_index": 1,
    "explanation": "Chatbots can invent links and sources, so you must open them and confirm."
  },
  "q_aif_03_7": {
    "correct_option_index": 2,
    "explanation": "Private information may be stored or used by the tool, so keep it out of chatbots."
  },
  "q_aif_03_8": {
    "correct_option_index": 1,
    "explanation": "Chatbots can sound very sure even when they are wrong. Always check important facts."
  },
  "q_aif_03_9": {
    "correct_option_index": 1,
    "explanation": "A model only knows what was in its training data. Some tools add web search, but checking is still wise."
  },
  "q_aif_03_10": {
    "correct_option_index": 0,
    "explanation": "A model learns patterns from its data. If the data is unbalanced, the answers can reflect that."
  },
  "q_aif_03_11": {
    "correct_option_index": 0,
    "explanation": "A prompt is what you type or say to an AI tool to ask for something."
  },
  "q_aif_03_12": {
    "correct_option_index": 0,
    "explanation": "Summarizing is a strength, but you should still review the result."
  },
  "q_aif_03_13": {
    "correct_option_index": 2,
    "explanation": "A model may not know recent events, so cross-check with current trusted sources."
  },
  "q_aif_03_14": {
    "correct_option_index": 0,
    "explanation": "The image is newly made from learned patterns, so it can still contain mistakes."
  },
  "q_aif_03_15": {
    "correct_option_index": 0,
    "explanation": "Exact details that you cannot verify are a good reason to be careful."
  },
  "q_aif_03_16": {
    "correct_option_index": 1,
    "explanation": "High-stakes decisions need more checking and a qualified person."
  },
  "q_aif_03_17": {
    "correct_option_index": 0,
    "explanation": "Helpful prompts can reduce problems, but you must still check important facts."
  },
  "q_aif_03_18": {
    "correct_option_index": 1,
    "explanation": "A chatbot generates likely-sounding text from patterns. Some tools can also search the web, but you should still check."
  },
  "q_aif_03_19": {
    "correct_option_index": 0,
    "explanation": "Generated images can contain errors, so look at them carefully."
  },
  "q_aif_03_20": {
    "correct_option_index": 0,
    "explanation": "Brainstorming has low stakes. Health, money, and law need much more care."
  },
  "q_aif_04_1": {
    "correct_option_index": 0,
    "explanation": "Banks use AI to spot unusual patterns in card activity, which helps catch fraud."
  },
  "q_aif_04_2": {
    "correct_option_index": 0,
    "explanation": "As in Module 2, a model learns from its data. Poor or unbalanced data can lead to bias."
  },
  "q_aif_04_3": {
    "correct_option_index": 0,
    "explanation": "Deepfakes can look and sound real, so they can spread false information."
  },
  "q_aif_04_4": {
    "correct_option_index": 1,
    "explanation": "Pausing and checking helps stop the spread of misinformation."
  },
  "q_aif_04_5": {
    "correct_option_index": 0,
    "explanation": "Private information can be stored or used by the tool, so keep it out."
  },
  "q_aif_04_6": {
    "correct_option_index": 0,
    "explanation": "Important decisions, such as in health or money, need a person in charge."
  },
  "q_aif_04_7": {
    "correct_option_index": 0,
    "explanation": "AI automates some tasks, while new tasks and roles appear. Learning to work with AI is a useful skill."
  },
  "q_aif_04_8": {
    "correct_option_index": 1,
    "explanation": "A good rule is specific, realistic, and includes a reason."
  },
  "q_aif_04_9": {
    "correct_option_index": 1,
    "explanation": "Disclosing AI use honestly and following the rules is part of responsible use."
  },
  "q_aif_04_10": {
    "correct_option_index": 1,
    "explanation": "Training and running large AI systems can use a lot of electricity, so it is wise to use AI when it truly helps."
  },
  "q_aif_04_11": {
    "correct_option_index": 0,
    "explanation": "AI can help with captions, translation, and reading text aloud."
  },
  "q_aif_04_12": {
    "correct_option_index": 0,
    "explanation": "Health is one area where AI supports doctors. A doctor should make the final decision."
  },
  "q_aif_04_13": {
    "correct_option_index": 1,
    "explanation": "The Data check is about what you share with a tool."
  },
  "q_aif_04_14": {
    "correct_option_index": 0,
    "explanation": "Being honest about AI use and following the rules is part of responsible use."
  },
  "q_aif_04_15": {
    "correct_option_index": 0,
    "explanation": "Customer details are private and should not be pasted into a public tool."
  },
  "q_aif_04_16": {
    "correct_option_index": 0,
    "explanation": "Recommendations can keep showing similar content, so it helps to be aware."
  },
  "q_aif_04_17": {
    "correct_option_index": 1,
    "explanation": "The people and organizations that build and use AI are responsible for making it safe, fair, and honest."
  },
  "q_aif_04_18": {
    "correct_option_index": 0,
    "explanation": "Misinformation can spread easily, especially when deepfakes look real."
  },
  "q_aif_04_19": {
    "correct_option_index": 0,
    "explanation": "Important decisions that affect people need a person in charge."
  },
  "q_aif_04_20": {
    "correct_option_index": 0,
    "explanation": "Strong rules are specific, can really be followed, and include a reason."
  },
  "q_aif_post_1": {
    "correct_option_index": 0,
    "explanation": "AI is software that does tasks that usually need human thinking. Covered in Module 1."
  },
  "q_aif_post_2": {
    "correct_option_index": 2,
    "explanation": "A spam filter learns from examples, while the others follow fixed rules. Covered in Module 1."
  },
  "q_aif_post_3": {
    "correct_option_index": 1,
    "explanation": "Generative AI creates new content. Covered in Modules 1 and 3."
  },
  "q_aif_post_4": {
    "correct_option_index": 0,
    "explanation": "The system learns from data, trains, saves a model, and then makes predictions. Covered in Module 2."
  },
  "q_aif_post_5": {
    "correct_option_index": 0,
    "explanation": "A chatbot predicts likely words, so it can hallucinate. Covered in Module 3."
  },
  "q_aif_post_6": {
    "correct_option_index": 1,
    "explanation": "Check important facts before you rely on them. Covered in Module 3."
  },
  "q_aif_post_7": {
    "correct_option_index": 0,
    "explanation": "A model learns from data, so poor data can lead to bias. Covered in Modules 2 and 4."
  },
  "q_aif_post_8": {
    "correct_option_index": 0,
    "explanation": "Never share private information with a chatbot. Covered in Modules 3 and 4."
  },
  "q_aif_post_9": {
    "correct_option_index": 2,
    "explanation": "Deepfakes can look and sound real, so check shocking content. Covered in Module 4."
  },
  "q_aif_post_10": {
    "correct_option_index": 0,
    "explanation": "Important decisions, such as hiring or health, need a person in charge. Covered in Module 4."
  },
  "q_aif_post_11": {
    "correct_option_index": 0,
    "explanation": "AI is powerful but not perfect, and people stay important. Covered in Modules 1 and 3."
  },
  "q_gpe_pre_1": {
    "correct_option_index": 0,
    "explanation": "A prompt is what you type or say to ask an AI tool for something. Covered in Module 1."
  },
  "q_gpe_pre_2": {
    "correct_option_index": 0,
    "explanation": "Clear prompts say the task, the audience, the format, and the limits. Covered in Module 1."
  },
  "q_gpe_pre_3": {
    "correct_option_index": 1,
    "explanation": "Examples show the AI the style or format you want. Covered in Module 2."
  },
  "q_gpe_pre_4": {
    "correct_option_index": 2,
    "explanation": "Check important facts before using them. Covered in Modules 4 and 5."
  },
  "q_gpe_pre_5": {
    "correct_option_index": 0,
    "explanation": "Changing one thing at a time shows what each change does. Covered in Module 6."
  },
  "q_gpe_pre_6": {
    "correct_option_index": 0,
    "explanation": "Private information may be stored or used by a tool. Covered in Modules 1 and 9."
  },
  "q_gpe_pre_7": {
    "correct_option_index": 0,
    "explanation": "Consent matters, and AI media should be labeled. Covered in Module 9."
  },
  "q_gpe_pre_8": {
    "correct_option_index": 0,
    "explanation": "Multimodal tools can use images, text, and more. Covered in Module 8."
  },
  "q_gpe_pre_9": {
    "correct_option_index": 0,
    "explanation": "A chain of smaller prompts is often more reliable than one big prompt. Covered in Modules 2 and 10."
  },
  "q_gpe_pre_10": {
    "correct_option_index": 0,
    "explanation": "People stay responsible for the work and for the access they give. Covered in Module 11."
  },
  "q_gpe_01_1": {
    "correct_option_index": 0,
    "explanation": "A prompt is what you type or say to ask an AI tool for something."
  },
  "q_gpe_01_2": {
    "correct_option_index": 0,
    "explanation": "The six parts are task, context, audience, format, limits, and example."
  },
  "q_gpe_01_3": {
    "correct_option_index": 1,
    "explanation": "Format tells the AI how you want the answer to look."
  },
  "q_gpe_01_4": {
    "correct_option_index": 0,
    "explanation": "Context gives the AI the background it cannot guess."
  },
  "q_gpe_01_5": {
    "correct_option_index": 3,
    "explanation": "The clear prompt includes the task, context, audience, format, and a limit."
  },
  "q_gpe_01_6": {
    "correct_option_index": 0,
    "explanation": "When you leave out details, the AI fills the gaps with average guesses."
  },
  "q_gpe_01_7": {
    "correct_option_index": 0,
    "explanation": "A good brief gives someone everything they need to do the task."
  },
  "q_gpe_01_8": {
    "correct_option_index": 2,
    "explanation": "The AI does not know who the email is for or why you want to meet."
  },
  "q_gpe_01_9": {
    "correct_option_index": 0,
    "explanation": "Limits say what to include or avoid, such as length, tone, or topics to leave out."
  },
  "q_gpe_01_10": {
    "correct_option_index": 0,
    "explanation": "Examples help the AI match the style you like."
  },
  "q_gpe_01_11": {
    "correct_option_index": 0,
    "explanation": "Too many tasks in one prompt often reduce quality. Ask for one part at a time."
  },
  "q_gpe_01_12": {
    "correct_option_index": 1,
    "explanation": "Match the effort to the task. Quick tasks may need only the task and format, but important tasks need more."
  },
  "q_gpe_01_13": {
    "correct_option_index": 0,
    "explanation": "Important tasks deserve a clear, detailed prompt and a careful check."
  },
  "q_gpe_01_14": {
    "correct_option_index": 0,
    "explanation": "Private information may be stored or used by the tool, so keep it out."
  },
  "q_gpe_01_15": {
    "correct_option_index": 2,
    "explanation": "AI can state wrong facts with confidence, so check important details."
  },
  "q_gpe_01_16": {
    "correct_option_index": 0,
    "explanation": "Because it predicts likely output, it does not guarantee that the output is true."
  },
  "q_gpe_01_17": {
    "correct_option_index": 0,
    "explanation": "Treat the first result as a draft, and adjust the prompt."
  },
  "q_gpe_01_18": {
    "correct_option_index": 0,
    "explanation": "Naming the audience helps the AI choose words and examples that fit."
  },
  "q_gpe_01_19": {
    "correct_option_index": 0,
    "explanation": "A format instruction tells the AI exactly how the answer should be structured."
  },
  "q_gpe_01_20": {
    "correct_option_index": 1,
    "explanation": "Clear and relevant beats long and messy. Add the details that matter, and leave out the rest."
  },
  "q_gpe_02_1": {
    "correct_option_index": 1,
    "explanation": "Examples show the style, tone, or structure that you want."
  },
  "q_gpe_02_2": {
    "correct_option_index": 0,
    "explanation": "Asking for steps helps the AI organize careful thinking."
  },
  "q_gpe_02_3": {
    "correct_option_index": 3,
    "explanation": "A role shapes how the AI answers."
  },
  "q_gpe_02_4": {
    "correct_option_index": 2,
    "explanation": "A role changes style, not real qualifications."
  },
  "q_gpe_02_5": {
    "correct_option_index": 1,
    "explanation": "Format instructions tell the AI how the answer should look."
  },
  "q_gpe_02_6": {
    "correct_option_index": 0,
    "explanation": "A chain lets you control and check each step."
  },
  "q_gpe_02_7": {
    "correct_option_index": 3,
    "explanation": "Smaller steps are easier to control and check."
  },
  "q_gpe_02_8": {
    "correct_option_index": 2,
    "explanation": "Showing samples is the easiest way to pass on a style."
  },
  "q_gpe_02_9": {
    "correct_option_index": 1,
    "explanation": "Logical-looking reasoning can still be wrong."
  },
  "q_gpe_02_10": {
    "correct_option_index": 0,
    "explanation": "Clarifying questions help when you are unsure which details matter."
  },
  "q_gpe_02_11": {
    "correct_option_index": 3,
    "explanation": "The AI’s questions reveal what information it needs."
  },
  "q_gpe_02_12": {
    "correct_option_index": 0,
    "explanation": "For example, a role, steps, and a format can work together, but only add what the task needs."
  },
  "q_gpe_02_13": {
    "correct_option_index": 1,
    "explanation": "Big tasks with several parts are good for chains."
  },
  "q_gpe_02_14": {
    "correct_option_index": 0,
    "explanation": "Several different examples help the AI see the pattern, not just one sample."
  },
  "q_gpe_02_15": {
    "correct_option_index": 3,
    "explanation": "Clear length and structure rules are format control."
  },
  "q_gpe_02_16": {
    "correct_option_index": 2,
    "explanation": "A role lets the AI act as your practice partner."
  },
  "q_gpe_02_17": {
    "correct_option_index": 1,
    "explanation": "Specific follow-ups give the AI something clear to change."
  },
  "q_gpe_02_18": {
    "correct_option_index": 1,
    "explanation": "Use only the techniques that the task needs. A clear, simple prompt often works best."
  },
  "q_gpe_02_19": {
    "correct_option_index": 3,
    "explanation": "Steps make comparisons and decisions more organized."
  },
  "q_gpe_02_20": {
    "correct_option_index": 2,
    "explanation": "The AI follows the pattern in your examples, so check that they show what you want."
  },
  "q_gpe_03_1": {
    "correct_option_index": 1,
    "explanation": "AI is useful for drafts, but you stay responsible for the final result."
  },
  "q_gpe_03_2": {
    "correct_option_index": 0,
    "explanation": "Summaries can drop or change points, so check them."
  },
  "q_gpe_03_3": {
    "correct_option_index": 3,
    "explanation": "Clear columns and a rule to keep every item reduce missing or invented information."
  },
  "q_gpe_03_4": {
    "correct_option_index": 2,
    "explanation": "Always compare the result with the source."
  },
  "q_gpe_03_5": {
    "correct_option_index": 1,
    "explanation": "Brainstorm results are raw material, not finished answers."
  },
  "q_gpe_03_6": {
    "correct_option_index": 0,
    "explanation": "Telling the AI what to avoid pushes it beyond the obvious."
  },
  "q_gpe_03_7": {
    "correct_option_index": 3,
    "explanation": "A template keeps the fixed instructions and lets you change the details."
  },
  "q_gpe_03_8": {
    "correct_option_index": 2,
    "explanation": "Clear, short names make a template easy to fill in."
  },
  "q_gpe_03_9": {
    "correct_option_index": 1,
    "explanation": "The blanks change, while the fixed parts keep the results consistent."
  },
  "q_gpe_03_10": {
    "correct_option_index": 0,
    "explanation": "A short purpose line helps you find the right template later."
  },
  "q_gpe_03_11": {
    "correct_option_index": 3,
    "explanation": "A good template works for more than one situation."
  },
  "q_gpe_03_12": {
    "correct_option_index": 1,
    "explanation": "Templates improve with use. Test them, note what you learned, and adjust."
  },
  "q_gpe_03_13": {
    "correct_option_index": 1,
    "explanation": "These fields make a template easy to find and use."
  },
  "q_gpe_03_14": {
    "correct_option_index": 0,
    "explanation": "You are the author and you are responsible for what you send."
  },
  "q_gpe_03_15": {
    "correct_option_index": 3,
    "explanation": "Use blanks or made-up details instead of private information."
  },
  "q_gpe_03_16": {
    "correct_option_index": 2,
    "explanation": "Important decisions need a qualified person, not only AI."
  },
  "q_gpe_03_17": {
    "correct_option_index": 1,
    "explanation": "AI does not know your real situation, so check the plan yourself."
  },
  "q_gpe_03_18": {
    "correct_option_index": 0,
    "explanation": "Length and audience are part of the format and context, so they help the AI give a useful summary."
  },
  "q_gpe_03_19": {
    "correct_option_index": 3,
    "explanation": "A template has blanks that you can fill in for different situations."
  },
  "q_gpe_03_20": {
    "correct_option_index": 2,
    "explanation": "A small, regularly improved library is more useful than a large, outdated one."
  },
  "q_gpe_04_1": {
    "correct_option_index": 1,
    "explanation": "Both approaches save time, but only understanding helps you learn."
  },
  "q_gpe_04_2": {
    "correct_option_index": 0,
    "explanation": "A quiz makes you do the thinking while the AI gives feedback."
  },
  "q_gpe_04_3": {
    "correct_option_index": 3,
    "explanation": "Teach-back shows what you really understand."
  },
  "q_gpe_04_4": {
    "correct_option_index": 2,
    "explanation": "A clear question guides everything that follows."
  },
  "q_gpe_04_5": {
    "correct_option_index": 1,
    "explanation": "The workflow moves from the question to your own conclusion."
  },
  "q_gpe_04_6": {
    "correct_option_index": 0,
    "explanation": "A source is only a source if you can find and open it."
  },
  "q_gpe_04_7": {
    "correct_option_index": 3,
    "explanation": "Detailed-looking sources can be made up, so verify them."
  },
  "q_gpe_04_8": {
    "correct_option_index": 2,
    "explanation": "Working from real text keeps the answer tied to something you can compare."
  },
  "q_gpe_04_9": {
    "correct_option_index": 1,
    "explanation": "Asking for other viewpoints reveals what the first answer left out."
  },
  "q_gpe_04_10": {
    "correct_option_index": 0,
    "explanation": "Over-reliance can leave you with finished work but little understanding."
  },
  "q_gpe_04_11": {
    "correct_option_index": 3,
    "explanation": "Making your own effort first helps you remember."
  },
  "q_gpe_04_12": {
    "correct_option_index": 2,
    "explanation": "Starting small keeps your own thinking involved."
  },
  "q_gpe_04_13": {
    "correct_option_index": 1,
    "explanation": "AI can be wrong with great confidence, so compare important explanations with a trusted source."
  },
  "q_gpe_04_14": {
    "correct_option_index": 0,
    "explanation": "Honesty and following the rules are part of responsible use."
  },
  "q_gpe_04_15": {
    "correct_option_index": 3,
    "explanation": "A clear comparison prompt helps you see agreement and differences."
  },
  "q_gpe_04_16": {
    "correct_option_index": 2,
    "explanation": "AI can give feedback, but the conclusion is your own thinking."
  },
  "q_gpe_04_17": {
    "correct_option_index": 1,
    "explanation": "All of those details can be invented, so you must still find and open the source."
  },
  "q_gpe_04_18": {
    "correct_option_index": 0,
    "explanation": "Specific details let you search for the source, but you still need to check that it exists."
  },
  "q_gpe_04_19": {
    "correct_option_index": 3,
    "explanation": "If you cannot find it, do not use it."
  },
  "q_gpe_04_20": {
    "correct_option_index": 2,
    "explanation": "This kind of question helps you spot gaps and bias."
  },
  "q_gpe_05_1": {
    "correct_option_index": 1,
    "explanation": "Good looks and correctness are two different things."
  },
  "q_gpe_05_2": {
    "correct_option_index": 0,
    "explanation": "The four-check test covers facts, gaps, fairness, and fit."
  },
  "q_gpe_05_3": {
    "correct_option_index": 3,
    "explanation": "A hallucination is a confident answer that is false or made up."
  },
  "q_gpe_05_4": {
    "correct_option_index": 2,
    "explanation": "Missing context can make an answer incomplete or even unsafe."
  },
  "q_gpe_05_5": {
    "correct_option_index": 1,
    "explanation": "Bias is an unfair or unbalanced tendency, such as stereotypes."
  },
  "q_gpe_05_6": {
    "correct_option_index": 0,
    "explanation": "Models can lack recent information."
  },
  "q_gpe_05_7": {
    "correct_option_index": 3,
    "explanation": "Start with the claims that matter most."
  },
  "q_gpe_05_8": {
    "correct_option_index": 2,
    "explanation": "Independent sources give you more confidence."
  },
  "q_gpe_05_9": {
    "correct_option_index": 1,
    "explanation": "It can help you plan the checking, but you still have to verify the claims."
  },
  "q_gpe_05_10": {
    "correct_option_index": 0,
    "explanation": "This kind of instruction discourages guessing, although it cannot remove all errors."
  },
  "q_gpe_05_11": {
    "correct_option_index": 3,
    "explanation": "Naming the audience and tone fixes the fit."
  },
  "q_gpe_05_12": {
    "correct_option_index": 2,
    "explanation": "A log shows what you changed and why."
  },
  "q_gpe_05_13": {
    "correct_option_index": 1,
    "explanation": "Single changes make cause and effect visible."
  },
  "q_gpe_05_14": {
    "correct_option_index": 0,
    "explanation": "Private data may be stored or used by the tool."
  },
  "q_gpe_05_15": {
    "correct_option_index": 3,
    "explanation": "Placeholders let you ask for help without sharing private data."
  },
  "q_gpe_05_16": {
    "correct_option_index": 2,
    "explanation": "Sometimes prompting is not the right solution."
  },
  "q_gpe_05_17": {
    "correct_option_index": 1,
    "explanation": "Better prompts reduce problems, but you still need to check the result."
  },
  "q_gpe_05_18": {
    "correct_option_index": 0,
    "explanation": "Safety and fit for the audience are part of the check."
  },
  "q_gpe_05_19": {
    "correct_option_index": 3,
    "explanation": "High-stakes decisions need more than AI and a quick check."
  },
  "q_gpe_05_20": {
    "correct_option_index": 2,
    "explanation": "Honesty about AI use is part of responsible use."
  },
  "q_gpe_06_1": {
    "correct_option_index": 1,
    "explanation": "Details that you leave out are chosen by the tool."
  },
  "q_gpe_06_2": {
    "correct_option_index": 0,
    "explanation": "The eight parts are subject, setting, style, composition, lighting, color and mood, format, and what to avoid."
  },
  "q_gpe_06_3": {
    "correct_option_index": 3,
    "explanation": "Composition says how the scene is framed and arranged."
  },
  "q_gpe_06_4": {
    "correct_option_index": 2,
    "explanation": "Visible details are easier for the tool to draw than abstract feelings."
  },
  "q_gpe_06_5": {
    "correct_option_index": 1,
    "explanation": "Putting key details early helps them to stand out."
  },
  "q_gpe_06_6": {
    "correct_option_index": 0,
    "explanation": "Single changes show what each change does."
  },
  "q_gpe_06_7": {
    "correct_option_index": 3,
    "explanation": "Keeping the version that works lets you improve from a good base."
  },
  "q_gpe_06_8": {
    "correct_option_index": 2,
    "explanation": "A style sheet helps several images to match."
  },
  "q_gpe_06_9": {
    "correct_option_index": 1,
    "explanation": "It is better to add text later in a design tool."
  },
  "q_gpe_06_10": {
    "correct_option_index": 0,
    "explanation": "Adding text yourself gives you control over the spelling."
  },
  "q_gpe_06_11": {
    "correct_option_index": 1,
    "explanation": "Counting can be wrong, so check the picture when the number matters."
  },
  "q_gpe_06_12": {
    "correct_option_index": 2,
    "explanation": "Alt text makes images accessible."
  },
  "q_gpe_06_13": {
    "correct_option_index": 1,
    "explanation": "Good alt text says what is shown, and does not start with “image of.”"
  },
  "q_gpe_06_14": {
    "correct_option_index": 0,
    "explanation": "Alt text should be short and focused on what matters."
  },
  "q_gpe_06_15": {
    "correct_option_index": 3,
    "explanation": "Repeating the same description helps the pictures to match, but they may still differ."
  },
  "q_gpe_06_16": {
    "correct_option_index": 1,
    "explanation": "It improves consistency, but results can still differ from image to image."
  },
  "q_gpe_06_17": {
    "correct_option_index": 1,
    "explanation": "Respect for people and consent matter."
  },
  "q_gpe_06_18": {
    "correct_option_index": 0,
    "explanation": "Honest labeling prevents people from being misled."
  },
  "q_gpe_06_19": {
    "correct_option_index": 3,
    "explanation": "General descriptions are safer and often work better."
  },
  "q_gpe_06_20": {
    "correct_option_index": 2,
    "explanation": "Variation is normal, which is why logs and screenshots are useful."
  },
  "q_gpe_07_1": {
    "correct_option_index": 1,
    "explanation": "The result is a transcript."
  },
  "q_gpe_07_2": {
    "correct_option_index": 0,
    "explanation": "These are easy to mishear and often important."
  },
  "q_gpe_07_3": {
    "correct_option_index": 3,
    "explanation": "Read for meaning to catch sound-alike errors."
  },
  "q_gpe_07_4": {
    "correct_option_index": 2,
    "explanation": "Clear audio gives better transcripts."
  },
  "q_gpe_07_5": {
    "correct_option_index": 1,
    "explanation": "A summary can only be as good as the transcript it is based on."
  },
  "q_gpe_07_6": {
    "correct_option_index": 0,
    "explanation": "Clear limits prevent invented content."
  },
  "q_gpe_07_7": {
    "correct_option_index": 3,
    "explanation": "You write the script, and the tool speaks it."
  },
  "q_gpe_07_8": {
    "correct_option_index": 2,
    "explanation": "Spoken forms of numbers and dates are easier to say and hear."
  },
  "q_gpe_07_9": {
    "correct_option_index": 1,
    "explanation": "In audio, you hear each word once."
  },
  "q_gpe_07_10": {
    "correct_option_index": 0,
    "explanation": "Notes help the tool or a reader to say unusual words correctly."
  },
  "q_gpe_07_11": {
    "correct_option_index": 3,
    "explanation": "Genre, mood, tempo, instruments, length, and exclusions give the tool clear direction."
  },
  "q_gpe_07_12": {
    "correct_option_index": 2,
    "explanation": "One change at a time shows what each part does."
  },
  "q_gpe_07_13": {
    "correct_option_index": 1,
    "explanation": "Consent matters, and rules about recording vary."
  },
  "q_gpe_07_14": {
    "correct_option_index": 0,
    "explanation": "Sensitive conversations should stay out of tools."
  },
  "q_gpe_07_15": {
    "correct_option_index": 1,
    "explanation": "Voice imitation without permission can trick people and harm someone’s trust and reputation."
  },
  "q_gpe_07_16": {
    "correct_option_index": 2,
    "explanation": "Honest labeling is part of responsible use."
  },
  "q_gpe_07_17": {
    "correct_option_index": 1,
    "explanation": "Offering a transcript makes audio available to more people."
  },
  "q_gpe_07_18": {
    "correct_option_index": 0,
    "explanation": "Names are a typical error, so check them."
  },
  "q_gpe_07_19": {
    "correct_option_index": 1,
    "explanation": "Names and unusual words are often mispronounced, so add notes and listen to the result."
  },
  "q_gpe_07_20": {
    "correct_option_index": 2,
    "explanation": "Reading aloud shows awkward sentences and long phrases."
  },
  "q_gpe_08_1": {
    "correct_option_index": 1,
    "explanation": "Multimodal tools can use more than one type of input."
  },
  "q_gpe_08_2": {
    "correct_option_index": 0,
    "explanation": "Videos change over time, so you describe what happens and how the camera moves."
  },
  "q_gpe_08_3": {
    "correct_option_index": 3,
    "explanation": "A video is a series of shots."
  },
  "q_gpe_08_4": {
    "correct_option_index": 2,
    "explanation": "A storyboard helps you plan before you use a tool."
  },
  "q_gpe_08_5": {
    "correct_option_index": 1,
    "explanation": "Simple, short shots are easier to control and to join together."
  },
  "q_gpe_08_6": {
    "correct_option_index": 0,
    "explanation": "Simple shots are more reliable."
  },
  "q_gpe_08_7": {
    "correct_option_index": 3,
    "explanation": "A shared style sheet improves consistency."
  },
  "q_gpe_08_8": {
    "correct_option_index": 2,
    "explanation": "Review clips carefully and discard those with problems."
  },
  "q_gpe_08_9": {
    "correct_option_index": 1,
    "explanation": "Text in generated video is often wrong, so add it yourself."
  },
  "q_gpe_08_10": {
    "correct_option_index": 0,
    "explanation": "Honest labeling prevents people from being misled."
  },
  "q_gpe_08_11": {
    "correct_option_index": 3,
    "explanation": "Describing first makes misreads easier to spot."
  },
  "q_gpe_08_12": {
    "correct_option_index": 2,
    "explanation": "Always compare the AI’s reading with the original."
  },
  "q_gpe_08_13": {
    "correct_option_index": 1,
    "explanation": "A clear request tells the AI what to do with the image."
  },
  "q_gpe_08_14": {
    "correct_option_index": 0,
    "explanation": "IDs and other private documents should stay out of tools."
  },
  "q_gpe_08_15": {
    "correct_option_index": 3,
    "explanation": "Remove private details before you upload."
  },
  "q_gpe_08_16": {
    "correct_option_index": 0,
    "explanation": "Check your device and tool settings, and remove such information when needed."
  },
  "q_gpe_08_17": {
    "correct_option_index": 1,
    "explanation": "Captions improve accessibility."
  },
  "q_gpe_08_18": {
    "correct_option_index": 0,
    "explanation": "Descriptions and alt text help people who use screen readers."
  },
  "q_gpe_08_19": {
    "correct_option_index": 3,
    "explanation": "Check numbers, labels, and units against the original."
  },
  "q_gpe_08_20": {
    "correct_option_index": 0,
    "explanation": "A test shot shows whether the style works, before you spend time on the rest."
  },
  "q_gpe_09_1": {
    "correct_option_index": 1,
    "explanation": "Realistic media can mislead people and be hard to take back."
  },
  "q_gpe_09_2": {
    "correct_option_index": 0,
    "explanation": "These five questions help you to review any AI media before you share it."
  },
  "q_gpe_09_3": {
    "correct_option_index": 3,
    "explanation": "Using someone’s likeness needs their permission."
  },
  "q_gpe_09_4": {
    "correct_option_index": 2,
    "explanation": "A real person’s likeness needs their agreement."
  },
  "q_gpe_09_5": {
    "correct_option_index": 1,
    "explanation": "Respect people’s later wishes."
  },
  "q_gpe_09_6": {
    "correct_option_index": 0,
    "explanation": "Made-up subjects avoid most consent problems."
  },
  "q_gpe_09_7": {
    "correct_option_index": 3,
    "explanation": "Deepfakes can be used for fraud, bullying, and misinformation."
  },
  "q_gpe_09_8": {
    "correct_option_index": 2,
    "explanation": "A good label is clear, specific, and visible."
  },
  "q_gpe_09_9": {
    "correct_option_index": 1,
    "explanation": "A hidden label is not a real label."
  },
  "q_gpe_09_10": {
    "correct_option_index": 0,
    "explanation": "You must still avoid harm and deception."
  },
  "q_gpe_09_11": {
    "correct_option_index": 3,
    "explanation": "Terms can limit commercial use or require credit."
  },
  "q_gpe_09_12": {
    "correct_option_index": 2,
    "explanation": "Imitating a real person’s voice without permission can mislead and harm."
  },
  "q_gpe_09_13": {
    "correct_option_index": 1,
    "explanation": "Take care, especially if you share or sell the result."
  },
  "q_gpe_09_14": {
    "correct_option_index": 0,
    "explanation": "A generated group is not a real group, and presenting it as real misleads people."
  },
  "q_gpe_09_15": {
    "correct_option_index": 3,
    "explanation": "Tools learn from human data that can contain stereotypes."
  },
  "q_gpe_09_16": {
    "correct_option_index": 2,
    "explanation": "A refusal is a signal to reconsider. Trying to get around rules can cause harm and lead to a closed account."
  },
  "q_gpe_09_17": {
    "correct_option_index": 1,
    "explanation": "They differ between countries and change often, so check the rules that apply to you for important uses."
  },
  "q_gpe_09_18": {
    "correct_option_index": 0,
    "explanation": "Sharing it spreads the harm, even if you mean well."
  },
  "q_gpe_09_19": {
    "correct_option_index": 1,
    "explanation": "Provenance information helps to show how media was made, so you should keep it."
  },
  "q_gpe_09_20": {
    "correct_option_index": 2,
    "explanation": "Clear, specific, and respectful requests make real consent possible."
  },
  "q_gpe_10_1": {
    "correct_option_index": 1,
    "explanation": "Workflows connect steps, and can use several media."
  },
  "q_gpe_10_2": {
    "correct_option_index": 0,
    "explanation": "Starting from verified facts reduces invented details."
  },
  "q_gpe_10_3": {
    "correct_option_index": 3,
    "explanation": "Early checks stop errors from spreading."
  },
  "q_gpe_10_4": {
    "correct_option_index": 2,
    "explanation": "Structured output is consistent and easy to check."
  },
  "q_gpe_10_5": {
    "correct_option_index": 1,
    "explanation": "A clear rule for missing information reduces invention."
  },
  "q_gpe_10_6": {
    "correct_option_index": 0,
    "explanation": "Fewer, clearer fields are easier to check."
  },
  "q_gpe_10_7": {
    "correct_option_index": 3,
    "explanation": "An instruction set works like a house style."
  },
  "q_gpe_10_8": {
    "correct_option_index": 2,
    "explanation": "Short, tested, and private-free instruction sets work best."
  },
  "q_gpe_10_9": {
    "correct_option_index": 1,
    "explanation": "A test set shows where a prompt is weak."
  },
  "q_gpe_10_10": {
    "correct_option_index": 0,
    "explanation": "Varied inputs include normal cases and edge cases."
  },
  "q_gpe_10_11": {
    "correct_option_index": 3,
    "explanation": "A scorecard shows clearly where a prompt works and where it fails."
  },
  "q_gpe_10_12": {
    "correct_option_index": 2,
    "explanation": "Fix one problem at a time, and re-run the test set."
  },
  "q_gpe_10_13": {
    "correct_option_index": 1,
    "explanation": "Versions and notes make a library reliable."
  },
  "q_gpe_10_14": {
    "correct_option_index": 0,
    "explanation": "A review routine keeps prompts working."
  },
  "q_gpe_10_15": {
    "correct_option_index": 3,
    "explanation": "Regular reviews prevent slow failure."
  },
  "q_gpe_10_16": {
    "correct_option_index": 2,
    "explanation": "If AI does not save time or improve quality, you may not need it."
  },
  "q_gpe_10_17": {
    "correct_option_index": 1,
    "explanation": "High-stakes decisions need a qualified person."
  },
  "q_gpe_10_18": {
    "correct_option_index": 1,
    "explanation": "For simple tasks, one prompt is enough. Use chains where they add value."
  },
  "q_gpe_10_19": {
    "correct_option_index": 3,
    "explanation": "Order makes your library easy to use and improve."
  },
  "q_gpe_10_20": {
    "correct_option_index": 1,
    "explanation": "Use these tools for prompts that you use often, that others rely on, or that are costly if they fail."
  },
  "q_gpe_11_1": {
    "correct_option_index": 1,
    "explanation": "More ability to act means more risk."
  },
  "q_gpe_11_2": {
    "correct_option_index": 0,
    "explanation": "A wrong answer can be ignored, but a wrong action can have effects."
  },
  "q_gpe_11_3": {
    "correct_option_index": 3,
    "explanation": "It covers the goal, the limits, and the checks."
  },
  "q_gpe_11_4": {
    "correct_option_index": 2,
    "explanation": "The seven parts are goal, context, allowed, off limits, approval needed, report and check, and stop rule."
  },
  "q_gpe_11_5": {
    "correct_option_index": 1,
    "explanation": "Clear limits keep the agent inside safe boundaries."
  },
  "q_gpe_11_6": {
    "correct_option_index": 0,
    "explanation": "Approval gates keep a person in control."
  },
  "q_gpe_11_7": {
    "correct_option_index": 3,
    "explanation": "Smaller access means smaller harm if something goes wrong."
  },
  "q_gpe_11_8": {
    "correct_option_index": 2,
    "explanation": "Use official sign-in and payment screens yourself."
  },
  "q_gpe_11_9": {
    "correct_option_index": 1,
    "explanation": "The AI may mistake that text for a real instruction."
  },
  "q_gpe_11_10": {
    "correct_option_index": 0,
    "explanation": "Treat content as information, not as commands."
  },
  "q_gpe_11_11": {
    "correct_option_index": 3,
    "explanation": "An agent that cannot send messages cannot be tricked into sending them."
  },
  "q_gpe_11_12": {
    "correct_option_index": 2,
    "explanation": "Separation reduces risk."
  },
  "q_gpe_11_13": {
    "correct_option_index": 1,
    "explanation": "Hard-to-undo actions need approval, and unexpected actions are a reason to stop."
  },
  "q_gpe_11_14": {
    "correct_option_index": 0,
    "explanation": "Never put payment details into a chat with an agent."
  },
  "q_gpe_11_15": {
    "correct_option_index": 3,
    "explanation": "Stay at lower levels when the stakes are high."
  },
  "q_gpe_11_16": {
    "correct_option_index": 2,
    "explanation": "Start small, and grow trust slowly."
  },
  "q_gpe_11_17": {
    "correct_option_index": 1,
    "explanation": "Over-trust is a risk. Keep checking, especially when the stakes are high."
  },
  "q_gpe_11_18": {
    "correct_option_index": 0,
    "explanation": "Shared assistants may be used in ways that you did not expect."
  },
  "q_gpe_11_19": {
    "correct_option_index": 3,
    "explanation": "Some tasks need a person."
  },
  "q_gpe_11_20": {
    "correct_option_index": 1,
    "explanation": "They reduce risk, but they do not remove it, so keep a person in the loop."
  },
  "q_gpe_post_1": {
    "correct_option_index": 0,
    "explanation": "A prompt is what you type or say to ask an AI tool for something. Covered in Module 1."
  },
  "q_gpe_post_2": {
    "correct_option_index": 0,
    "explanation": "Clear prompts say the task, the audience, the format, and the limits. Covered in Module 1."
  },
  "q_gpe_post_3": {
    "correct_option_index": 1,
    "explanation": "Examples show the AI the style or format you want. Covered in Module 2."
  },
  "q_gpe_post_4": {
    "correct_option_index": 2,
    "explanation": "Check important facts before using them. Covered in Modules 4 and 5."
  },
  "q_gpe_post_5": {
    "correct_option_index": 0,
    "explanation": "Changing one thing at a time shows what each change does. Covered in Module 6."
  },
  "q_gpe_post_6": {
    "correct_option_index": 0,
    "explanation": "Private information may be stored or used by a tool. Covered in Modules 1 and 9."
  },
  "q_gpe_post_7": {
    "correct_option_index": 0,
    "explanation": "Consent matters, and AI media should be labeled. Covered in Module 9."
  },
  "q_gpe_post_8": {
    "correct_option_index": 0,
    "explanation": "Multimodal tools can use images, text, and more. Covered in Module 8."
  },
  "q_gpe_post_9": {
    "correct_option_index": 0,
    "explanation": "A chain of smaller prompts is often more reliable than one big prompt. Covered in Modules 2 and 10."
  },
  "q_gpe_post_10": {
    "correct_option_index": 0,
    "explanation": "People stay responsible for the work and for the access they give. Covered in Module 11."
  },
  ...CLAUDE_QUIZ_ANSWER_KEY,
  ...AI_SKILLS_QUIZ_ANSWER_KEY,
  ...AI_PRO_QUIZ_ANSWER_KEY,
  ...AI_CAREER_QUIZ_ANSWER_KEY,
  ...AI_ROLES_QUIZ_ANSWER_KEY,
  ...AI_WORK_QUIZ_ANSWER_KEY,
  ...AI_SECTOR_QUIZ_ANSWER_KEY,
  ...SQL_BEGINNERS_QUIZ_ANSWER_KEY,
  ...EXCEL_SHEETS_QUIZ_ANSWER_KEY,
  ...JS_FUNDAMENTALS_QUIZ_ANSWER_KEY,
  ...VA_SKILLS_QUIZ_ANSWER_KEY,
  ...REACT_BEGINNERS_QUIZ_ANSWER_KEY,
  ...CYBER_FUNDAMENTALS_QUIZ_ANSWER_KEY,
  ...GIT_GITHUB_QUIZ_ANSWER_KEY,
  ...BACKEND_BASICS_QUIZ_ANSWER_KEY,
  ...PYTHON_DATA_ANALYSIS_QUIZ_ANSWER_KEY,
  ...DASHBOARDS_QUIZ_ANSWER_KEY,
  ...DIGITAL_MARKETING_QUIZ_ANSWER_KEY,
  ...UX_DESIGN_QUIZ_ANSWER_KEY,
  ...PROJECT_MANAGEMENT_QUIZ_ANSWER_KEY,
  ...BUSINESS_COMMUNICATION_QUIZ_ANSWER_KEY,
  ...MOBILE_APPS_QUIZ_ANSWER_KEY,
  ...EXCEL_LEVEL2_QUIZ_ANSWER_KEY,
  ...SQL_LEVEL2_QUIZ_ANSWER_KEY,
  ...JS_LEVEL2_QUIZ_ANSWER_KEY,
  ...REACT_LEVEL2_QUIZ_ANSWER_KEY,
  ...CYBER_LEVEL2_QUIZ_ANSWER_KEY,
  ...FREELANCING_LEVEL2_QUIZ_ANSWER_KEY,
  ...VA_LEVEL2_QUIZ_ANSWER_KEY,
  ...NOCODE_LEVEL2_QUIZ_ANSWER_KEY,
  ...AI_BUSINESS_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_CS_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_ECOMMERCE_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_TEACHERS_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_HR_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_JOB_SEEKERS_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_MARKETING_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_PM_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_SALES_ADVANCED_QUIZ_ANSWER_KEY,
  ...AI_STUDENTS_ADVANCED_QUIZ_ANSWER_KEY,
};

export const CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "pya_q_01": {
    "correct_option_index": 0,
    "explanation": "The tuple can’t change which objects it holds, but the list inside it is mutable."
  },
  "pya_q_02": {
    "correct_option_index": 1,
    "explanation": "Small ints are cached; larger ones usually aren’t. Use ==."
  },
  "pya_q_03": {
    "correct_option_index": 2,
    "explanation": "Both rows are the same list."
  },
  "pya_q_04": {
    "correct_option_index": 3,
    "explanation": "CPython reuses it if the source hasn’t changed."
  },
  "pya_q_05": {
    "correct_option_index": 0,
    "explanation": "This is the old sequence protocol, still supported."
  },
  "pya_q_06": {
    "correct_option_index": 2,
    "explanation": "Prefer contextlib.suppress(SpecificError)."
  },
  "pya_q_07": {
    "correct_option_index": 3,
    "explanation": "One descriptor is shared by every object of the class."
  },
  "pya_q_08": {
    "correct_option_index": 0,
    "explanation": "It tells the descriptor the attribute name it was given."
  },
  "pya_q_09": {
    "correct_option_index": 1,
    "explanation": "Each enter_context is cleaned up when the stack’s block ends."
  },
  "pya_q_10": {
    "correct_option_index": 2,
    "explanation": "Functions are non-data descriptors."
  },
  "pya_q_11": {
    "correct_option_index": 1,
    "explanation": "Without a default, getattr raises AttributeError."
  },
  "pya_q_12": {
    "correct_option_index": 2,
    "explanation": "Fixtures and request data are matched by parameter name."
  },
  "pya_q_13": {
    "correct_option_index": 3,
    "explanation": "The class must define __len__ itself."
  },
  "pya_q_14": {
    "correct_option_index": 0,
    "explanation": "This is what a class statement does behind the scenes."
  },
  "pya_q_15": {
    "correct_option_index": 1,
    "explanation": "A class decorator only affects the class it is written on."
  },
  "pya_q_16": {
    "correct_option_index": 1,
    "explanation": "Ask for the least you need."
  },
  "pya_q_17": {
    "correct_option_index": 2,
    "explanation": "A typo such as \"ofline\" is reported."
  },
  "pya_q_18": {
    "correct_option_index": 3,
    "explanation": "P captures all the parameters; R the return type."
  },
  "pya_q_19": {
    "correct_option_index": 0,
    "explanation": "json.loads returns Any. Use pydantic to validate."
  },
  "pya_q_20": {
    "correct_option_index": 1,
    "explanation": "Good for new code; add hints gradually to old code."
  },
  "pya_q_21": {
    "correct_option_index": 2,
    "explanation": "If you never call result(), the error is silently lost."
  },
  "pya_q_22": {
    "correct_option_index": 3,
    "explanation": "That is why threads help with I/O-bound work."
  },
  "pya_q_23": {
    "correct_option_index": 0,
    "explanation": "Many tiny jobs sent one at a time can be slower than a plain loop."
  },
  "pya_q_24": {
    "correct_option_index": 1,
    "explanation": "Use a sentinel such as None to tell consumers to stop."
  },
  "pya_q_25": {
    "correct_option_index": 2,
    "explanation": "as_completed gives futures in the order they finish."
  },
  "pya_q_26": {
    "correct_option_index": 1,
    "explanation": "The browser already has an event loop, and the sandbox allows top-level await."
  },
  "pya_q_27": {
    "correct_option_index": 2,
    "explanation": "Catch errors from a group with except*."
  },
  "pya_q_28": {
    "correct_option_index": 3,
    "explanation": "Otherwise the cancellation doesn’t complete."
  },
  "pya_q_29": {
    "correct_option_index": 0,
    "explanation": "Every task finishes, and failures are kept with their position."
  },
  "pya_q_30": {
    "correct_option_index": 1,
    "explanation": "await queue.put waits while the queue is full."
  },
  "pya_q_31": {
    "correct_option_index": 0,
    "explanation": "It has the highest resolution and never jumps."
  },
  "pya_q_32": {
    "correct_option_index": 3,
    "explanation": "A set finds the answer in O(1)."
  },
  "pya_q_33": {
    "correct_option_index": 2,
    "explanation": "Arguments must be hashable and results must not change."
  },
  "pya_q_34": {
    "correct_option_index": 1,
    "explanation": "Compare results with math.isclose, and check the rounding of printed values."
  },
  "pya_q_35": {
    "correct_option_index": 2,
    "explanation": "deque.popleft is O(1); the others move every item."
  },
  "pya_q_36": {
    "correct_option_index": 3,
    "explanation": "Each Python float in a list is a separate object."
  },
  "pya_q_37": {
    "correct_option_index": 0,
    "explanation": "keepdims=True or [:, np.newaxis] adds the axis."
  },
  "pya_q_38": {
    "correct_option_index": 2,
    "explanation": "NaN isn’t equal to anything, not even itself."
  },
  "pya_q_39": {
    "correct_option_index": 3,
    "explanation": "Useful for comparing each value with its own group."
  },
  "pya_q_40": {
    "correct_option_index": 0,
    "explanation": "loc uses labels, end included; iloc uses positions like Python slices."
  },
  "pya_q_41": {
    "correct_option_index": 3,
    "explanation": "Points along a rising diagonal mean they move together."
  },
  "pya_q_42": {
    "correct_option_index": 2,
    "explanation": "The file name’s extension chooses the format."
  },
  "pya_q_43": {
    "correct_option_index": 0,
    "explanation": "MAE is the mean absolute error, in the target’s units."
  },
  "pya_q_44": {
    "correct_option_index": 3,
    "explanation": "Ask of every feature: would I know it at prediction time?"
  },
  "pya_q_45": {
    "correct_option_index": 1,
    "explanation": "Use the elbow of the inertia, and common sense, to choose k."
  },
  "pya_q_46": {
    "correct_option_index": 1,
    "explanation": "401 means the client must authenticate."
  },
  "pya_q_47": {
    "correct_option_index": 2,
    "explanation": "Use ? placeholders so values can never change the SQL."
  },
  "pya_q_48": {
    "correct_option_index": 0,
    "explanation": "Only unpickle data you created yourself."
  },
  "pya_q_49": {
    "correct_option_index": 3,
    "explanation": "An index on the filtered columns turns a scan into a search."
  },
  "pya_q_50": {
    "correct_option_index": 3,
    "explanation": "For example docker run -e AIRWATCH_API_KEY=... or the host’s secret settings."
  },
  "pyi_q_01": {
    "correct_option_index": 0,
    "explanation": "The filter keeps 0, 2 and 4, then each is squared."
  },
  "pyi_q_02": {
    "correct_option_index": 2,
    "explanation": "enumerate gives (number, item) pairs from start."
  },
  "pyi_q_03": {
    "correct_option_index": 2,
    "explanation": "When merging, the later dictionary wins for shared keys."
  },
  "pyi_q_04": {
    "correct_option_index": 3,
    "explanation": "Unsafe fixes also need --unsafe-fixes."
  },
  "pyi_q_05": {
    "correct_option_index": 3,
    "explanation": "get returns the default instead of raising KeyError."
  },
  "pyi_q_06": {
    "correct_option_index": 1,
    "explanation": "Extra positional arguments form a tuple; extra keywords form a dict."
  },
  "pyi_q_07": {
    "correct_option_index": 2,
    "explanation": "Wrap it in list() to see the values."
  },
  "pyi_q_08": {
    "correct_option_index": 3,
    "explanation": "Without it, assignment creates a new local variable."
  },
  "pyi_q_09": {
    "correct_option_index": 2,
    "explanation": "Without it, f.__name__ becomes \"wrapper\"."
  },
  "pyi_q_10": {
    "correct_option_index": 3,
    "explanation": "Since Python 3.10, | joins types in a hint."
  },
  "pyi_q_11": {
    "correct_option_index": 2,
    "explanation": "Python passes the object as the first argument."
  },
  "pyi_q_12": {
    "correct_option_index": 3,
    "explanation": "The instance attribute hides the class attribute for b alone."
  },
  "pyi_q_13": {
    "correct_option_index": 0,
    "explanation": "A property without a setter is read-only."
  },
  "pyi_q_14": {
    "correct_option_index": 1,
    "explanation": "An alternative constructor that returns cls(...)."
  },
  "pyi_q_15": {
    "correct_option_index": 2,
    "explanation": "A single underscore is the usual way to mark internal names."
  },
  "pyi_q_16": {
    "correct_option_index": 3,
    "explanation": "An instance of a subclass is also an instance of its parent."
  },
  "pyi_q_17": {
    "correct_option_index": 0,
    "explanation": "TypeError: Can’t instantiate abstract class ..."
  },
  "pyi_q_18": {
    "correct_option_index": 1,
    "explanation": "If there is no __str__, Python falls back to __repr__."
  },
  "pyi_q_19": {
    "correct_option_index": 2,
    "explanation": "Objects compare like tuples of their fields."
  },
  "pyi_q_20": {
    "correct_option_index": 3,
    "explanation": ".name is the name; .value is the value that auto() chose."
  },
  "pyi_q_21": {
    "correct_option_index": 0,
    "explanation": "The first matching clause wins, so put specific exceptions first."
  },
  "pyi_q_22": {
    "correct_option_index": 1,
    "explanation": "Useful after cleaning up, or logging, when the caller should still see the error."
  },
  "pyi_q_23": {
    "correct_option_index": 2,
    "explanation": "Step Over (F10) runs the call without stopping inside it."
  },
  "pyi_q_24": {
    "correct_option_index": 3,
    "explanation": "Logging also groups messages with the same template."
  },
  "pyi_q_25": {
    "correct_option_index": 2,
    "explanation": "Libraries log; applications configure."
  },
  "pyi_q_26": {
    "correct_option_index": 1,
    "explanation": "approx allows a tiny tolerance."
  },
  "pyi_q_27": {
    "correct_option_index": 2,
    "explanation": "pytest finds conftest.py automatically."
  },
  "pyi_q_28": {
    "correct_option_index": 3,
    "explanation": "tmp_path is a pathlib.Path to a new temporary folder."
  },
  "pyi_q_29": {
    "correct_option_index": 0,
    "explanation": "Coverage measures what ran, not the quality of the assertions."
  },
  "pyi_q_30": {
    "correct_option_index": 1,
    "explanation": "--lf runs only the tests that failed last time."
  },
  "pyi_q_31": {
    "correct_option_index": 2,
    "explanation": "It calls iter() once, then next() until StopIteration."
  },
  "pyi_q_32": {
    "correct_option_index": 3,
    "explanation": "The generator yields each value in turn."
  },
  "pyi_q_33": {
    "correct_option_index": 0,
    "explanation": "Lazy evaluation: values are produced one at a time."
  },
  "pyi_q_34": {
    "correct_option_index": 1,
    "explanation": "islice takes part of any iterator, even an endless one."
  },
  "pyi_q_35": {
    "correct_option_index": 2,
    "explanation": "defaultdict calls list() to make the missing value."
  },
  "pyi_q_36": {
    "correct_option_index": 3,
    "explanation": "glob looks only in the folder itself."
  },
  "pyi_q_37": {
    "correct_option_index": 0,
    "explanation": "json.loads works on a string instead of a file."
  },
  "pyi_q_38": {
    "correct_option_index": 1,
    "explanation": "Python refuses to mix datetimes with and without time zones."
  },
  "pyi_q_39": {
    "correct_option_index": 2,
    "explanation": "%d is the day and %m is the month."
  },
  "pyi_q_40": {
    "correct_option_index": 3,
    "explanation": "Every whitespace character or hyphen is replaced with nothing."
  },
  "pyi_q_41": {
    "correct_option_index": 0,
    "explanation": "The dot means \"this package\": a relative import."
  },
  "pyi_q_42": {
    "correct_option_index": 1,
    "explanation": "uv add --dev is for tools such as pytest and Ruff."
  },
  "pyi_q_43": {
    "correct_option_index": 2,
    "explanation": "This is an entry point."
  },
  "pyi_q_44": {
    "correct_option_index": 3,
    "explanation": "set_defaults(func=...) attaches a function to each subcommand."
  },
  "pyi_q_45": {
    "correct_option_index": 0,
    "explanation": "Then redirecting the output with > doesn’t hide the errors."
  },
  "pyi_q_46": {
    "correct_option_index": 1,
    "explanation": "5xx codes are server problems; 4xx codes are problems with the request."
  },
  "pyi_q_47": {
    "correct_option_index": 2,
    "explanation": "Spaces and commas must be encoded in URLs."
  },
  "pyi_q_48": {
    "correct_option_index": 3,
    "explanation": "GROUP BY splits the rows into groups, and COUNT counts each group."
  },
  "pyi_q_49": {
    "correct_option_index": 0,
    "explanation": "with db: commits on success and rolls back on an exception."
  },
  "pyi_q_50": {
    "correct_option_index": 1,
    "explanation": "SQLite leaves foreign key checks off unless they are turned on for each connection."
  },
  "pyb_q_01": {
    "correct_option_index": 2,
    "explanation": "pwd prints the current directory."
  },
  "pyb_q_02": {
    "correct_option_index": 3,
    "explanation": "It is the Python prompt (the REPL). Leave it with exit()."
  },
  "pyb_q_03": {
    "correct_option_index": 0,
    "explanation": "On Windows, py or python; on macOS and Linux, python3."
  },
  "pyb_q_04": {
    "correct_option_index": 1,
    "explanation": "Change it with Python: Select Interpreter."
  },
  "pyb_q_05": {
    "correct_option_index": 2,
    "explanation": "Save first if you want to keep your own code."
  },
  "pyb_q_06": {
    "correct_option_index": 3,
    "explanation": "Activate the environment, or select its interpreter in VS Code."
  },
  "pyb_q_07": {
    "correct_option_index": 0,
    "explanation": "Then activate it, so the prompt shows (.venv)."
  },
  "pyb_q_08": {
    "correct_option_index": 1,
    "explanation": "uv creates the environment if needed; no activating required."
  },
  "pyb_q_09": {
    "correct_option_index": 2,
    "explanation": "Then git commit -m \"message\" saves the snapshot."
  },
  "pyb_q_10": {
    "correct_option_index": 3,
    "explanation": "The ! runs a terminal command in the notebook."
  },
  "pyb_q_11": {
    "correct_option_index": 0,
    "explanation": "/ always gives a float: 5.0."
  },
  "pyb_q_12": {
    "correct_option_index": 1,
    "explanation": "Multiplication happens before addition."
  },
  "pyb_q_13": {
    "correct_option_index": 2,
    "explanation": "+= adds to the current value."
  },
  "pyb_q_14": {
    "correct_option_index": 3,
    "explanation": "int() won’t take text with a decimal point; use float()."
  },
  "pyb_q_15": {
    "correct_option_index": 0,
    "explanation": "Python often suggests the name you meant."
  },
  "pyb_q_16": {
    "correct_option_index": 1,
    "explanation": "The space counts as a character."
  },
  "pyb_q_17": {
    "correct_option_index": 2,
    "explanation": "From index 1 up to, but not including, index 4."
  },
  "pyb_q_18": {
    "correct_option_index": 3,
    "explanation": "replace returns a new string with every match replaced."
  },
  "pyb_q_19": {
    "correct_option_index": 0,
    "explanation": "> right-aligns in the given width."
  },
  "pyb_q_20": {
    "correct_option_index": 1,
    "explanation": "Build a new string: word = \"P\" + word[1:]."
  },
  "pyb_q_21": {
    "correct_option_index": 2,
    "explanation": "A chained comparison: both parts are true."
  },
  "pyb_q_22": {
    "correct_option_index": 3,
    "explanation": "or needs only one of them to be true."
  },
  "pyb_q_23": {
    "correct_option_index": 0,
    "explanation": "Round both sides, or use math.isclose."
  },
  "pyb_q_24": {
    "correct_option_index": 1,
    "explanation": "The first true branch runs, or else runs if none are true."
  },
  "pyb_q_25": {
    "correct_option_index": 2,
    "explanation": "Check the highest threshold first."
  },
  "pyb_q_26": {
    "correct_option_index": 3,
    "explanation": "range(5) gives 0, 1, 2, 3, 4."
  },
  "pyb_q_27": {
    "correct_option_index": 0,
    "explanation": "Make sure anything the condition depends on still changes."
  },
  "pyb_q_28": {
    "correct_option_index": 1,
    "explanation": "1, 2, 4, 8, 16, 32: the loop stops when n is no longer below 20."
  },
  "pyb_q_29": {
    "correct_option_index": 2,
    "explanation": "for suits each item, or a known number of times."
  },
  "pyb_q_30": {
    "correct_option_index": 3,
    "explanation": "The inner loop runs fully for each outer iteration."
  },
  "pyb_q_31": {
    "correct_option_index": 0,
    "explanation": "append adds one item at the end."
  },
  "pyb_q_32": {
    "correct_option_index": 1,
    "explanation": "pop(0) removes the first item instead."
  },
  "pyb_q_33": {
    "correct_option_index": 2,
    "explanation": "The if keeps only matching items."
  },
  "pyb_q_34": {
    "correct_option_index": 3,
    "explanation": "zip pairs items by position."
  },
  "pyb_q_35": {
    "correct_option_index": 0,
    "explanation": "Tuples are immutable."
  },
  "pyb_q_36": {
    "correct_option_index": 1,
    "explanation": "Use \"rent\" in d, or d.get(\"rent\", 0)."
  },
  "pyb_q_37": {
    "correct_option_index": 2,
    "explanation": "Assigning to an existing key replaces its value."
  },
  "pyb_q_38": {
    "correct_option_index": 3,
    "explanation": "Keys must be immutable."
  },
  "pyb_q_39": {
    "correct_option_index": 0,
    "explanation": "& is the intersection: items in both."
  },
  "pyb_q_40": {
    "correct_option_index": 1,
    "explanation": "Make an empty set with set()."
  },
  "pyb_q_41": {
    "correct_option_index": 2,
    "explanation": "Every function returns something; without return it is None."
  },
  "pyb_q_42": {
    "correct_option_index": 3,
    "explanation": "The default is used when no greeting is passed."
  },
  "pyb_q_43": {
    "correct_option_index": 0,
    "explanation": "Use items=None and create a new list inside."
  },
  "pyb_q_44": {
    "correct_option_index": 1,
    "explanation": "key is a function used to compare items."
  },
  "pyb_q_45": {
    "correct_option_index": 2,
    "explanation": "Lists and dictionaries are passed as the same object."
  },
  "pyb_q_46": {
    "correct_option_index": 3,
    "explanation": "Use \"a\" to append instead."
  },
  "pyb_q_47": {
    "correct_option_index": 0,
    "explanation": "The csv module’s documentation asks for it."
  },
  "pyb_q_48": {
    "correct_option_index": 1,
    "explanation": "Path(path).exists() is another way to check first."
  },
  "pyb_q_49": {
    "correct_option_index": 2,
    "explanation": "Raise clear errors; let callers decide how to handle them."
  },
  "pyb_q_50": {
    "correct_option_index": 3,
    "explanation": "json.loads turns the text back into Python data."
  },
  "aga_q_01": {
    "correct_option_index": 0,
    "explanation": "The model proposes; your code acts and returns the result."
  },
  "aga_q_02": {
    "correct_option_index": 1,
    "explanation": "If you can write the steps down in advance, a workflow is better."
  },
  "aga_q_03": {
    "correct_option_index": 2,
    "explanation": "Others include made-up facts, tool misuse and runaway costs."
  },
  "aga_q_04": {
    "correct_option_index": 3,
    "explanation": "Keys stay out of the repository."
  },
  "aga_q_05": {
    "correct_option_index": 0,
    "explanation": "A wrong model name gives NotFoundError instead."
  },
  "aga_q_06": {
    "correct_option_index": 1,
    "explanation": "About 0.75 words per token."
  },
  "aga_q_07": {
    "correct_option_index": 2,
    "explanation": "Tools bring fresh and private facts into the context."
  },
  "aga_q_08": {
    "correct_option_index": 3,
    "explanation": "All blocks, including tool requests and thinking."
  },
  "aga_q_09": {
    "correct_option_index": 0,
    "explanation": "Caching cuts the cost of the repeated prefix."
  },
  "aga_q_10": {
    "correct_option_index": 1,
    "explanation": "A little over 0.5 GB per billion parameters at 4 bits."
  },
  "aga_q_11": {
    "correct_option_index": 2,
    "explanation": "Without one, agents stop too early or never stop."
  },
  "aga_q_12": {
    "correct_option_index": 3,
    "explanation": "Change one thing at a time and rerun the cases."
  },
  "aga_q_13": {
    "correct_option_index": 0,
    "explanation": "One retry with specific feedback, then report the failure."
  },
  "aga_q_14": {
    "correct_option_index": 1,
    "explanation": "Every tool_use needs a result with its id."
  },
  "aga_q_15": {
    "correct_option_index": 2,
    "explanation": "The tool runner is fine for simple agents."
  },
  "aga_q_16": {
    "correct_option_index": 3,
    "explanation": "Verb-noun names with shared prefixes group related tools."
  },
  "aga_q_17": {
    "correct_option_index": 0,
    "explanation": "Still check the values in your code."
  },
  "aga_q_18": {
    "correct_option_index": 1,
    "explanation": "Small results keep the context manageable."
  },
  "aga_q_19": {
    "correct_option_index": 2,
    "explanation": "For example, saving a note with the same title updates it."
  },
  "aga_q_20": {
    "correct_option_index": 3,
    "explanation": "Tool descriptions go straight into the model’s context."
  },
  "aga_q_21": {
    "correct_option_index": 0,
    "explanation": "Also slower and costlier steps and vaguer answers."
  },
  "aga_q_22": {
    "correct_option_index": 1,
    "explanation": "Append new information instead."
  },
  "aga_q_23": {
    "correct_option_index": 2,
    "explanation": "Append the full reply so the compaction block is kept."
  },
  "aga_q_24": {
    "correct_option_index": 3,
    "explanation": "Similar meaning gives nearby vectors."
  },
  "aga_q_25": {
    "correct_option_index": 0,
    "explanation": "upsert with the same id updates instead of adding."
  },
  "aga_q_26": {
    "correct_option_index": 1,
    "explanation": "With a retry limit and approval for actions that matter."
  },
  "aga_q_27": {
    "correct_option_index": 2,
    "explanation": "A prompt can be talked round; code can’t."
  },
  "aga_q_28": {
    "correct_option_index": 3,
    "explanation": "Gate only actions that matter."
  },
  "aga_q_29": {
    "correct_option_index": 0,
    "explanation": "Workers handle sub-tasks, often in parallel."
  },
  "aga_q_30": {
    "correct_option_index": 1,
    "explanation": "Otherwise valid citations would look unread."
  },
  "aga_q_31": {
    "correct_option_index": 2,
    "explanation": "Narrow, frequent tasks that need speed, low cost or privacy."
  },
  "aga_q_32": {
    "correct_option_index": 3,
    "explanation": "Label more examples of the rare classes if needed."
  },
  "aga_q_33": {
    "correct_option_index": 0,
    "explanation": "That lets training fit on a free Colab T4 GPU."
  },
  "aga_q_34": {
    "correct_option_index": 1,
    "explanation": "Off-diagonal cells show which mistakes it makes."
  },
  "aga_q_35": {
    "correct_option_index": 2,
    "explanation": "It must match the format used in training."
  },
  "aga_q_36": {
    "correct_option_index": 3,
    "explanation": "They cost money, so there are fewer of them."
  },
  "aga_q_37": {
    "correct_option_index": 0,
    "explanation": "An unchecked judge just adds a confident number."
  },
  "aga_q_38": {
    "correct_option_index": 1,
    "explanation": "Remove any one of the three to block the attack."
  },
  "aga_q_39": {
    "correct_option_index": 2,
    "explanation": "Even if a page fools it, it can only return text."
  },
  "aga_q_40": {
    "correct_option_index": 3,
    "explanation": "Input, cache write, cache read and output tokens."
  },
  "aga_q_41": {
    "correct_option_index": 0,
    "explanation": "A plain comparison can leak information through timing."
  },
  "aga_q_42": {
    "correct_option_index": 1,
    "explanation": "So rebuilds take seconds instead of minutes."
  },
  "aga_q_43": {
    "correct_option_index": 2,
    "explanation": "Use host.docker.internal to reach Ollama on your computer."
  },
  "aga_q_44": {
    "correct_option_index": 3,
    "explanation": "It falls back to 8000 when PORT isn’t set."
  },
  "aga_q_45": {
    "correct_option_index": 0,
    "explanation": "Alert only on what needs action."
  },
  "aga_q_46": {
    "correct_option_index": 1,
    "explanation": "The Must never row became limits, checks and gates."
  },
  "aga_q_47": {
    "correct_option_index": 2,
    "explanation": "Start simple and add parts only when tests show a need."
  },
  "aga_q_48": {
    "correct_option_index": 3,
    "explanation": "So every later change can be measured."
  },
  "aga_q_49": {
    "correct_option_index": 0,
    "explanation": "Numbers make a project believable; limits show judgement."
  },
  "aga_q_50": {
    "correct_option_index": 1,
    "explanation": "Details change fast; check the documentation."
  },
  "cwai_q_01": {
    "correct_option_index": 0,
    "explanation": "Fluent is not the same as correct."
  },
  "cwai_q_02": {
    "correct_option_index": 1,
    "explanation": "Invented names are the AI’s signature mistake."
  },
  "cwai_q_03": {
    "correct_option_index": 2,
    "explanation": "It knows nothing about your project unless you share it."
  },
  "cwai_q_04": {
    "correct_option_index": 3,
    "explanation": "Then commit, or give specific feedback and repeat."
  },
  "cwai_q_05": {
    "correct_option_index": 0,
    "explanation": "It returns files to the last commit."
  },
  "cwai_q_06": {
    "correct_option_index": 1,
    "explanation": "Assume a leaked key has already been copied."
  },
  "cwai_q_07": {
    "correct_option_index": 2,
    "explanation": "Precise requests leave fewer guesses."
  },
  "cwai_q_08": {
    "correct_option_index": 3,
    "explanation": "Show, don’t describe."
  },
  "cwai_q_09": {
    "correct_option_index": 0,
    "explanation": "The AI then fills in the implementation against your types."
  },
  "cwai_q_10": {
    "correct_option_index": 1,
    "explanation": "Give the relevant files, not everything."
  },
  "cwai_q_11": {
    "correct_option_index": 2,
    "explanation": "Each assumption is a decision someone should make deliberately."
  },
  "cwai_q_12": {
    "correct_option_index": 3,
    "explanation": "Don’t build on a pile of failed patches."
  },
  "cwai_q_13": {
    "correct_option_index": 0,
    "explanation": "It reveals dependencies and hidden assumptions."
  },
  "cwai_q_14": {
    "correct_option_index": 1,
    "explanation": "Tests are documentation that can’t go out of date."
  },
  "cwai_q_15": {
    "correct_option_index": 2,
    "explanation": "Agents may change files you didn’t expect."
  },
  "cwai_q_16": {
    "correct_option_index": 3,
    "explanation": "No guessing between day-first and month-first."
  },
  "cwai_q_17": {
    "correct_option_index": 0,
    "explanation": "Report bad data; let real bugs crash loudly."
  },
  "cwai_q_18": {
    "correct_option_index": 1,
    "explanation": "A second pair of eyes, not a replacement for yours."
  },
  "cwai_q_19": {
    "correct_option_index": 2,
    "explanation": "The base of the test pyramid."
  },
  "cwai_q_20": {
    "correct_option_index": 3,
    "explanation": "One test function, many cases."
  },
  "cwai_q_21": {
    "correct_option_index": 0,
    "explanation": "Write tests from the spec; decide expected values yourself."
  },
  "cwai_q_22": {
    "correct_option_index": 1,
    "explanation": "It passes for almost any answer, right or wrong."
  },
  "cwai_q_23": {
    "correct_option_index": 2,
    "explanation": "The spec decides which is wrong."
  },
  "cwai_q_24": {
    "correct_option_index": 3,
    "explanation": "Write it before fixing the bug."
  },
  "cwai_q_25": {
    "correct_option_index": 0,
    "explanation": "Check spelling, capitals and hidden characters."
  },
  "cwai_q_26": {
    "correct_option_index": 1,
    "explanation": "JavaScript lists the most recent call first."
  },
  "cwai_q_27": {
    "correct_option_index": 2,
    "explanation": "Fixed with encoding=\"utf-8-sig\"."
  },
  "cwai_q_28": {
    "correct_option_index": 3,
    "explanation": "Symptom patches can’t explain everything."
  },
  "cwai_q_29": {
    "correct_option_index": 0,
    "explanation": "Logs are copied and read widely."
  },
  "cwai_q_30": {
    "correct_option_index": 1,
    "explanation": "Each test halves the range."
  },
  "cwai_q_31": {
    "correct_option_index": 2,
    "explanation": "Comparing with = NULL is never true."
  },
  "cwai_q_32": {
    "correct_option_index": 3,
    "explanation": "It is written starting with SELECT but runs starting with FROM."
  },
  "cwai_q_33": {
    "correct_option_index": 0,
    "explanation": "Other formats sort wrongly as text."
  },
  "cwai_q_34": {
    "correct_option_index": 1,
    "explanation": "SUM of no rows is NULL; COALESCE turns it into 0."
  },
  "cwai_q_35": {
    "correct_option_index": 2,
    "explanation": "Back up and check what happens to existing rows."
  },
  "cwai_q_36": {
    "correct_option_index": 3,
    "explanation": "Refactor to make future work easier."
  },
  "cwai_q_37": {
    "correct_option_index": 0,
    "explanation": "So each can be checked and undone on its own."
  },
  "cwai_q_38": {
    "correct_option_index": 1,
    "explanation": "It renames every use, and nothing else."
  },
  "cwai_q_39": {
    "correct_option_index": 2,
    "explanation": "It catches the empty-list edge case."
  },
  "cwai_q_40": {
    "correct_option_index": 3,
    "explanation": "Wrong docs mislead every reader, human or AI."
  },
  "cwai_q_41": {
    "correct_option_index": 0,
    "explanation": "Validate type, length and format at the boundary."
  },
  "cwai_q_42": {
    "correct_option_index": 1,
    "explanation": "No shell, a list of arguments, and a checked name."
  },
  "cwai_q_43": {
    "correct_option_index": 2,
    "explanation": "Anything that changes data needs both."
  },
  "cwai_q_44": {
    "correct_option_index": 3,
    "explanation": "On a clean machine, every time."
  },
  "cwai_q_45": {
    "correct_option_index": 0,
    "explanation": "A change too big to review is too big."
  },
  "cwai_q_46": {
    "correct_option_index": 1,
    "explanation": "Open access deliberately, knowing who can reach it."
  },
  "cwai_q_47": {
    "correct_option_index": 2,
    "explanation": "Plan before you build."
  },
  "cwai_q_48": {
    "correct_option_index": 3,
    "explanation": "Running is not the same as right."
  },
  "cwai_q_49": {
    "correct_option_index": 0,
    "explanation": "It records your judgement, and makes a great story."
  },
  "cwai_q_50": {
    "correct_option_index": 1,
    "explanation": "A hand-calculated test database exposes join multiplication."
  },
  "iaw_q_01": {
    "correct_option_index": 0,
    "explanation": "Check for a simpler fix first."
  },
  "iaw_q_02": {
    "correct_option_index": 1,
    "explanation": "Exact tasks are cheaper and always right in code."
  },
  "iaw_q_03": {
    "correct_option_index": 2,
    "explanation": "A safety net against shipping secrets to the browser."
  },
  "iaw_q_04": {
    "correct_option_index": 3,
    "explanation": "NEXT_PUBLIC_ variables are sent to the browser."
  },
  "iaw_q_05": {
    "correct_option_index": 0,
    "explanation": "It caps the output."
  },
  "iaw_q_06": {
    "correct_option_index": 1,
    "explanation": "Assume it has been found."
  },
  "iaw_q_07": {
    "correct_option_index": 2,
    "explanation": "Use a shared store for live sites."
  },
  "iaw_q_08": {
    "correct_option_index": 3,
    "explanation": "429 means too many requests."
  },
  "iaw_q_09": {
    "correct_option_index": 0,
    "explanation": "Every token costs money."
  },
  "iaw_q_10": {
    "correct_option_index": 1,
    "explanation": "Treat the system prompt as private but not secret."
  },
  "iaw_q_11": {
    "correct_option_index": 2,
    "explanation": "Chat answers are personal."
  },
  "iaw_q_12": {
    "correct_option_index": 3,
    "explanation": "Never match error text."
  },
  "iaw_q_13": {
    "correct_option_index": 0,
    "explanation": "Visitors stay in control."
  },
  "iaw_q_14": {
    "correct_option_index": 1,
    "explanation": "Browser history is untrusted but limited in effect."
  },
  "iaw_q_15": {
    "correct_option_index": 2,
    "explanation": "Similar meanings have similar embeddings."
  },
  "iaw_q_16": {
    "correct_option_index": 3,
    "explanation": "Embeddings from different models can’t be compared."
  },
  "iaw_q_17": {
    "correct_option_index": 0,
    "explanation": "Defends against indirect injection."
  },
  "iaw_q_18": {
    "correct_option_index": 1,
    "explanation": "The assistant repeats whatever it is given."
  },
  "iaw_q_19": {
    "correct_option_index": 2,
    "explanation": "Hence hybrid search."
  },
  "iaw_q_20": {
    "correct_option_index": 3,
    "explanation": "Chat answers may be personal."
  },
  "iaw_q_21": {
    "correct_option_index": 0,
    "explanation": "Harbour: 18% to 4%."
  },
  "iaw_q_22": {
    "correct_option_index": 1,
    "explanation": "Catches changes that break other searches."
  },
  "iaw_q_23": {
    "correct_option_index": 2,
    "explanation": "Good alt text depends on why the image is there."
  },
  "iaw_q_24": {
    "correct_option_index": 3,
    "explanation": "AI drafts; people decide."
  },
  "iaw_q_25": {
    "correct_option_index": 0,
    "explanation": "Always handle null."
  },
  "iaw_q_26": {
    "correct_option_index": 1,
    "explanation": "Unsure results go to a person."
  },
  "iaw_q_27": {
    "correct_option_index": 2,
    "explanation": "Choose models by testing."
  },
  "iaw_q_28": {
    "correct_option_index": 3,
    "explanation": "Send only what’s needed."
  },
  "iaw_q_29": {
    "correct_option_index": 0,
    "explanation": "Rules first."
  },
  "iaw_q_30": {
    "correct_option_index": 1,
    "explanation": "Check the rules where you operate."
  },
  "iaw_q_31": {
    "correct_option_index": 2,
    "explanation": "Keep important words under your control."
  },
  "iaw_q_32": {
    "correct_option_index": 3,
    "explanation": "Remove metadata before storing or sending."
  },
  "iaw_q_33": {
    "correct_option_index": 0,
    "explanation": "sharp drops metadata in the output."
  },
  "iaw_q_34": {
    "correct_option_index": 1,
    "explanation": "Be honest about limits."
  },
  "iaw_q_35": {
    "correct_option_index": 2,
    "explanation": "Use the browser or a speech service."
  },
  "iaw_q_36": {
    "correct_option_index": 3,
    "explanation": "Voice is an extra."
  },
  "iaw_q_37": {
    "correct_option_index": 0,
    "explanation": "Least privilege."
  },
  "iaw_q_38": {
    "correct_option_index": 1,
    "explanation": "Defend with limits, caps and a kill switch."
  },
  "iaw_q_39": {
    "correct_option_index": 2,
    "explanation": "Only https links on your host are allowed."
  },
  "iaw_q_40": {
    "correct_option_index": 3,
    "explanation": "Put changing parts after the cached prefix."
  },
  "iaw_q_41": {
    "correct_option_index": 0,
    "explanation": "Monitor without collecting personal data."
  },
  "iaw_q_42": {
    "correct_option_index": 1,
    "explanation": "The chunker fix added 5 points."
  },
  "iaw_q_43": {
    "correct_option_index": 2,
    "explanation": "AI can only be as good as the pages."
  },
  "iaw_q_44": {
    "correct_option_index": 3,
    "explanation": "Always review generated code."
  },
  "iaw_q_45": {
    "correct_option_index": 0,
    "explanation": "Most “not helpful” answers pointed to content gaps."
  },
  "iaw_q_46": {
    "correct_option_index": 1,
    "explanation": "Down from 120."
  },
  "iaw_q_47": {
    "correct_option_index": 2,
    "explanation": "Plan before building."
  },
  "iaw_q_48": {
    "correct_option_index": 3,
    "explanation": "Catch regressions early."
  },
  "wdai_q_01": {
    "correct_option_index": 0,
    "explanation": "Designers and developers work closely, but have different jobs."
  },
  "wdai_q_02": {
    "correct_option_index": 1,
    "explanation": "Research shapes everything that follows."
  },
  "wdai_q_03": {
    "correct_option_index": 2,
    "explanation": "AI speeds up work; people make it right."
  },
  "wdai_q_04": {
    "correct_option_index": 3,
    "explanation": "The free plan is enough for this course."
  },
  "wdai_q_05": {
    "correct_option_index": 0,
    "explanation": "Protect people’s data."
  },
  "wdai_q_06": {
    "correct_option_index": 1,
    "explanation": "Be open about how you work."
  },
  "wdai_q_07": {
    "correct_option_index": 2,
    "explanation": "Even a little research changes designs."
  },
  "wdai_q_08": {
    "correct_option_index": 3,
    "explanation": "Based on six customer interviews."
  },
  "wdai_q_09": {
    "correct_option_index": 0,
    "explanation": "This told the designer where to focus first."
  },
  "wdai_q_10": {
    "correct_option_index": 1,
    "explanation": "[User] needs a way to [goal] because [insight]."
  },
  "wdai_q_11": {
    "correct_option_index": 2,
    "explanation": "Avoid internal jargon."
  },
  "wdai_q_12": {
    "correct_option_index": 3,
    "explanation": "It becomes the backbone of your wireframes."
  },
  "wdai_q_13": {
    "correct_option_index": 0,
    "explanation": "They control what people notice first."
  },
  "wdai_q_14": {
    "correct_option_index": 1,
    "explanation": "Front-load headings and lines."
  },
  "wdai_q_15": {
    "correct_option_index": 2,
    "explanation": "Smaller gaps inside groups, larger gaps between."
  },
  "wdai_q_16": {
    "correct_option_index": 3,
    "explanation": "It speeds up decisions and makes building easy."
  },
  "wdai_q_17": {
    "correct_option_index": 0,
    "explanation": "Then combine the best parts."
  },
  "wdai_q_18": {
    "correct_option_index": 1,
    "explanation": "Fingers need room to tap accurately."
  },
  "wdai_q_19": {
    "correct_option_index": 2,
    "explanation": "Clean letters that read well on screens."
  },
  "wdai_q_20": {
    "correct_option_index": 3,
    "explanation": "Headings can be tighter."
  },
  "wdai_q_21": {
    "correct_option_index": 0,
    "explanation": "Text appears immediately."
  },
  "wdai_q_22": {
    "correct_option_index": 1,
    "explanation": "Users learn that the accent means action."
  },
  "wdai_q_23": {
    "correct_option_index": 2,
    "explanation": "Normal text needs 4.5:1."
  },
  "wdai_q_24": {
    "correct_option_index": 3,
    "explanation": "Fern & Fig uses real photos for products."
  },
  "wdai_q_25": {
    "correct_option_index": 0,
    "explanation": "Raw values, then meaning, then where they are used."
  },
  "wdai_q_26": {
    "correct_option_index": 1,
    "explanation": "Component tokens apply semantic values to parts."
  },
  "wdai_q_27": {
    "correct_option_index": 2,
    "explanation": "One source of truth for design and code."
  },
  "wdai_q_28": {
    "correct_option_index": 3,
    "explanation": "Always design a visible focus state."
  },
  "wdai_q_29": {
    "correct_option_index": 0,
    "explanation": "Variables support collections and modes."
  },
  "wdai_q_30": {
    "correct_option_index": 1,
    "explanation": "Start small and grow the system as needed."
  },
  "wdai_q_31": {
    "correct_option_index": 2,
    "explanation": "Map it, including alternative paths."
  },
  "wdai_q_32": {
    "correct_option_index": 3,
    "explanation": "Plus edge cases like offline and too much."
  },
  "wdai_q_33": {
    "correct_option_index": 0,
    "explanation": "Immediate feedback prevents mistakes."
  },
  "wdai_q_34": {
    "correct_option_index": 1,
    "explanation": "People often say \"fine\" just after struggling."
  },
  "wdai_q_35": {
    "correct_option_index": 2,
    "explanation": "Small samples find problems but are not statistics."
  },
  "wdai_q_36": {
    "correct_option_index": 3,
    "explanation": "Placeholders are not labels."
  },
  "wdai_q_37": {
    "correct_option_index": 0,
    "explanation": "It stops important decisions being “simplified” away."
  },
  "wdai_q_38": {
    "correct_option_index": 1,
    "explanation": "Annotate behaviour, responsive rules, content and accessibility."
  },
  "wdai_q_39": {
    "correct_option_index": 2,
    "explanation": "Always check generated code."
  },
  "wdai_q_40": {
    "correct_option_index": 3,
    "explanation": "Can you reach everything, and see where you are?"
  },
  "wdai_q_41": {
    "correct_option_index": 0,
    "explanation": "Show how you think."
  },
  "wdai_q_42": {
    "correct_option_index": 1,
    "explanation": "People made the important decisions."
  },
  "wda_q_01": {
    "correct_option_index": 1,
    "explanation": "200 is OK, 404 not found, 500 a server error."
  },
  "wda_q_02": {
    "correct_option_index": 2,
    "explanation": "JavaScript is the behaviour layer."
  },
  "wda_q_03": {
    "correct_option_index": 0,
    "explanation": "Static sites are fast, cheap and secure."
  },
  "wda_q_04": {
    "correct_option_index": 3,
    "explanation": "It stops others reading or changing what’s sent."
  },
  "wda_q_05": {
    "correct_option_index": 1,
    "explanation": "Never use code you can’t explain."
  },
  "wda_q_06": {
    "correct_option_index": 2,
    "explanation": "Secrets and personal data stay out of prompts."
  },
  "wda_q_07": {
    "correct_option_index": 0,
    "explanation": "The head holds information about the page."
  },
  "wda_q_08": {
    "correct_option_index": 3,
    "explanation": "One h1 for the main title, then h2 and h3."
  },
  "wda_q_09": {
    "correct_option_index": 1,
    "explanation": "Use alt=\"\" for purely decorative images."
  },
  "wda_q_10": {
    "correct_option_index": 2,
    "explanation": "One main element per page."
  },
  "wda_q_11": {
    "correct_option_index": 3,
    "explanation": "Context, task, content, rules and output."
  },
  "wda_q_12": {
    "correct_option_index": 0,
    "explanation": "You stay in control of the code."
  },
  "wda_q_13": {
    "correct_option_index": 1,
    "explanation": "A dot means class; a hash means ID."
  },
  "wda_q_14": {
    "correct_option_index": 2,
    "explanation": "Sizes behave as you expect."
  },
  "wda_q_15": {
    "correct_option_index": 0,
    "explanation": "This helps people with low vision."
  },
  "wda_q_16": {
    "correct_option_index": 3,
    "explanation": "The classic Flexbox centring pattern."
  },
  "wda_q_17": {
    "correct_option_index": 1,
    "explanation": "A responsive grid with no media queries."
  },
  "wda_q_18": {
    "correct_option_index": 2,
    "explanation": "Look for fixed widths, big images or long words."
  },
  "wda_q_19": {
    "correct_option_index": 0,
    "explanation": "const for values that stay; let for ones that change."
  },
  "wda_q_20": {
    "correct_option_index": 3,
    "explanation": "It uses CSS selectors and returns the first match, or null."
  },
  "wda_q_21": {
    "correct_option_index": 1,
    "explanation": "Each language does its own job."
  },
  "wda_q_22": {
    "correct_option_index": 2,
    "explanation": "Use it when there is a problem to fix first."
  },
  "wda_q_23": {
    "correct_option_index": 0,
    "explanation": "The service emails you each submission."
  },
  "wda_q_24": {
    "correct_option_index": 3,
    "explanation": "Keep secret keys on the server."
  },
  "wda_q_25": {
    "correct_option_index": 1,
    "explanation": "Use it to find 404s and slow files."
  },
  "wda_q_26": {
    "correct_option_index": 2,
    "explanation": "Errors show the file and position."
  },
  "wda_q_27": {
    "correct_option_index": 0,
    "explanation": "Find the exact steps that make it happen."
  },
  "wda_q_28": {
    "correct_option_index": 3,
    "explanation": "Find out which rule is winning instead."
  },
  "wda_q_29": {
    "correct_option_index": 1,
    "explanation": "Check you can reach everything and see focus."
  },
  "wda_q_30": {
    "correct_option_index": 2,
    "explanation": "Good for images further down the page."
  },
  "wda_q_31": {
    "correct_option_index": 0,
    "explanation": "Components are written in JSX and reused."
  },
  "wda_q_32": {
    "correct_option_index": 3,
    "explanation": "State is the data a component changes."
  },
  "wda_q_33": {
    "correct_option_index": 1,
    "explanation": "In React you change the data and React updates the page."
  },
  "wda_q_34": {
    "correct_option_index": 2,
    "explanation": "Put the header, nav and footer there once."
  },
  "wda_q_35": {
    "correct_option_index": 0,
    "explanation": "It still needs good alt text."
  },
  "wda_q_36": {
    "correct_option_index": 3,
    "explanation": "Easier to fix locally than on a live site."
  },
  "wda_q_37": {
    "correct_option_index": 1,
    "explanation": "git push uploads; git commit saves locally."
  },
  "wda_q_38": {
    "correct_option_index": 2,
    "explanation": "Small commits make it easy to go back."
  },
  "wda_q_39": {
    "correct_option_index": 0,
    "explanation": "Every push deploys; previews let you check first."
  },
  "wda_q_40": {
    "correct_option_index": 3,
    "explanation": "It names the problem, file and often the line."
  },
  "wda_q_41": {
    "correct_option_index": 1,
    "explanation": "Unique for each page, main topic first."
  },
  "wda_q_42": {
    "correct_option_index": 2,
    "explanation": "Losing those accounts means losing the site."
  },
  "wda_q_43": {
    "correct_option_index": 0,
    "explanation": "It guides every decision that follows."
  },
  "wda_q_44": {
    "correct_option_index": 3,
    "explanation": "Put what matters most at the top."
  },
  "wda_q_45": {
    "correct_option_index": 1,
    "explanation": "Three 4 MB photos became about 120 KB each."
  },
  "wda_q_46": {
    "correct_option_index": 2,
    "explanation": "A screen-reader user still found a problem Lighthouse missed."
  },
  "wda_q_47": {
    "correct_option_index": 0,
    "explanation": "Waiting for content is the most common delay."
  },
  "wda_q_48": {
    "correct_option_index": 3,
    "explanation": "Simple, fast and easy to maintain."
  },
  "cap_q_01": {
    "correct_option_index": 1,
    "explanation": "Start with a problem real people have, not a technology."
  },
  "cap_q_02": {
    "correct_option_index": 0,
    "explanation": "Too many “and”s usually means too much scope; cut to the core."
  },
  "cap_q_03": {
    "correct_option_index": 3,
    "explanation": "Success criteria must be specific and measurable."
  },
  "cap_q_04": {
    "correct_option_index": 2,
    "explanation": "Six criteria worth 100 points; 70+ is portfolio-ready."
  },
  "cap_q_05": {
    "correct_option_index": 1,
    "explanation": "Decide in advance what to cut so the core still gets finished."
  },
  "cap_q_06": {
    "correct_option_index": 0,
    "explanation": "Changing a target is fine if you explain it openly."
  },
  "cap_q_07": {
    "correct_option_index": 3,
    "explanation": "Secondary users are affected by the tool or handle what it can’t."
  },
  "cap_q_08": {
    "correct_option_index": 2,
    "explanation": "Once people know your idea, they tend to be polite rather than truthful."
  },
  "cap_q_09": {
    "correct_option_index": 0,
    "explanation": "Discovery revealed a key requirement: reliable hand-overs."
  },
  "cap_q_10": {
    "correct_option_index": 1,
    "explanation": "Public doesn’t automatically mean free to reuse."
  },
  "cap_q_11": {
    "correct_option_index": 3,
    "explanation": "Out-of-scope cases test that the tool redirects politely."
  },
  "cap_q_12": {
    "correct_option_index": 0,
    "explanation": "Held-back cases give an honest final check."
  },
  "cap_q_13": {
    "correct_option_index": 2,
    "explanation": "The model already has what it needs; prompting fits."
  },
  "cap_q_14": {
    "correct_option_index": 1,
    "explanation": "Fine-tuning suits style, format, scale and offline use, not changing facts."
  },
  "cap_q_15": {
    "correct_option_index": 3,
    "explanation": "RAG and tools add a lot of input to every request."
  },
  "cap_q_16": {
    "correct_option_index": 0,
    "explanation": "Find out if the task is possible, then let your test set decide."
  },
  "cap_q_17": {
    "correct_option_index": 2,
    "explanation": "A thin slice finds problems while there is still time to fix them."
  },
  "cap_q_18": {
    "correct_option_index": 1,
    "explanation": "A prompted baseline shows whether fine-tuning really helps."
  },
  "cap_q_19": {
    "correct_option_index": 3,
    "explanation": "Each loop is a small, measured experiment."
  },
  "cap_q_20": {
    "correct_option_index": 0,
    "explanation": "Only the full set catches regressions."
  },
  "cap_q_21": {
    "correct_option_index": 2,
    "explanation": "33 of 50 passed: 66%."
  },
  "cap_q_22": {
    "correct_option_index": 1,
    "explanation": "Group, count and sort; then dig into the biggest group."
  },
  "cap_q_23": {
    "correct_option_index": 0,
    "explanation": "Use code for facts code can check: fast, free and consistent."
  },
  "cap_q_24": {
    "correct_option_index": 3,
    "explanation": "Safety and shipping are worth more than the last few percent."
  },
  "cap_q_25": {
    "correct_option_index": 2,
    "explanation": "Missed complaints were likely and serious, so red."
  },
  "cap_q_26": {
    "correct_option_index": 1,
    "explanation": "After-the-model checks inspect the output before users see it."
  },
  "cap_q_27": {
    "correct_option_index": 3,
    "explanation": "Injection can hide in documents as well as user messages."
  },
  "cap_q_28": {
    "correct_option_index": 0,
    "explanation": "Collect and keep only what you need."
  },
  "cap_q_29": {
    "correct_option_index": 1,
    "explanation": "The fix: only state rules found in the guide or lookup."
  },
  "cap_q_30": {
    "correct_option_index": 2,
    "explanation": "Tag test cases by group, with enough cases in each."
  },
  "cap_q_31": {
    "correct_option_index": 3,
    "explanation": "A capstone needs real use, not a large launch."
  },
  "cap_q_32": {
    "correct_option_index": 0,
    "explanation": "Make sure what you ship matches what you tested."
  },
  "cap_q_33": {
    "correct_option_index": 1,
    "explanation": "GPUs can cost far more than API calls; shut them down when idle."
  },
  "cap_q_34": {
    "correct_option_index": 2,
    "explanation": "Live use becomes a source of new test cases."
  },
  "cap_q_35": {
    "correct_option_index": 3,
    "explanation": "Brief them and get their consent."
  },
  "cap_q_36": {
    "correct_option_index": 0,
    "explanation": "A pilot that shows problems is still valuable evidence."
  },
  "cap_q_37": {
    "correct_option_index": 1,
    "explanation": "The README explains setup, how it works and how it’s tested."
  },
  "cap_q_38": {
    "correct_option_index": 2,
    "explanation": "Never publish secret values."
  },
  "cap_q_39": {
    "correct_option_index": 3,
    "explanation": "Every AI system has limits; a card listing none looks naive."
  },
  "cap_q_40": {
    "correct_option_index": 0,
    "explanation": "Problem 45 s, demo 2 min, how it works 45 s, results 1 min, next 30 s."
  },
  "cap_q_41": {
    "correct_option_index": 1,
    "explanation": "Honesty beats guessing."
  },
  "cap_q_42": {
    "correct_option_index": 2,
    "explanation": "Your project is self-assessed; the certificate doesn’t depend on its score."
  },
  "dla_q_01": {
    "correct_option_index": 1,
    "explanation": "2×0.5 + 4×(−1) + 1 = −2, and ReLU turns negatives into 0."
  },
  "dla_q_02": {
    "correct_option_index": 2,
    "explanation": "10 × 5 weights plus 5 biases = 55."
  },
  "dla_q_03": {
    "correct_option_index": 0,
    "explanation": "Softmax makes positive values that sum to 1."
  },
  "dla_q_04": {
    "correct_option_index": 3,
    "explanation": "Batch, channels, height, width."
  },
  "dla_q_05": {
    "correct_option_index": 1,
    "explanation": "One tensor is on the GPU and another on the CPU."
  },
  "dla_q_06": {
    "correct_option_index": 2,
    "explanation": "1 billion × 2 bytes = 2 GB."
  },
  "dla_q_07": {
    "correct_option_index": 0,
    "explanation": "log(10) ≈ 2.3; a very different value suggests a bug."
  },
  "dla_q_08": {
    "correct_option_index": 3,
    "explanation": "Forward pass, compute the loss, clear old gradients, backpropagate, update."
  },
  "dla_q_09": {
    "correct_option_index": 1,
    "explanation": "10,000 ÷ 50 = 200 steps."
  },
  "dla_q_10": {
    "correct_option_index": 0,
    "explanation": "It avoids damaging big steps while Adam’s averages are unreliable."
  },
  "dla_q_11": {
    "correct_option_index": 2,
    "explanation": "More epochs on the same data usually makes overfitting worse."
  },
  "dla_q_12": {
    "correct_option_index": 1,
    "explanation": "It caps the size of the gradients before each update."
  },
  "dla_q_13": {
    "correct_option_index": 3,
    "explanation": "It detects vertical edges."
  },
  "dla_q_14": {
    "correct_option_index": 1,
    "explanation": "16 × (3 × 3 × 3) + 16 biases = 448."
  },
  "dla_q_15": {
    "correct_option_index": 0,
    "explanation": "Augmentation adds variety for training; testing uses real data."
  },
  "dla_q_16": {
    "correct_option_index": 2,
    "explanation": "Gradients flow back through the skip path."
  },
  "dla_q_17": {
    "correct_option_index": 3,
    "explanation": "It’s a learned table with one vector per token."
  },
  "dla_q_18": {
    "correct_option_index": 1,
    "explanation": "Every token compares with every token: length squared."
  },
  "dla_q_19": {
    "correct_option_index": 0,
    "explanation": "It shrinks the KV cache during generation."
  },
  "dla_q_20": {
    "correct_option_index": 2,
    "explanation": "Decoder-only models predict the next token."
  },
  "dla_q_21": {
    "correct_option_index": 1,
    "explanation": "About 4d² for attention and 8d² for the feed-forward network."
  },
  "dla_q_22": {
    "correct_option_index": 3,
    "explanation": "Each position learns to predict the next token."
  },
  "dla_q_23": {
    "correct_option_index": 0,
    "explanation": "Adam’s running averages are needed to continue smoothly."
  },
  "dla_q_24": {
    "correct_option_index": 2,
    "explanation": "On a T4, use float16 with a gradient scaler."
  },
  "dla_q_25": {
    "correct_option_index": 1,
    "explanation": "Frozen weights get no gradients and don’t change."
  },
  "dla_q_26": {
    "correct_option_index": 0,
    "explanation": "Use small learning rates and few epochs to avoid it."
  },
  "dla_q_27": {
    "correct_option_index": 3,
    "explanation": "B·A·x is zero at first, so nothing changes until training moves it."
  },
  "dla_q_28": {
    "correct_option_index": 2,
    "explanation": "2 × 4,096 × 8 = 65,536."
  },
  "dla_q_29": {
    "correct_option_index": 1,
    "explanation": "Merging into 4-bit weights adds avoidable rounding errors."
  },
  "dla_q_30": {
    "correct_option_index": 0,
    "explanation": "QLoRA saves memory but is slower than LoRA."
  },
  "dla_q_31": {
    "correct_option_index": 3,
    "explanation": "Each stage builds on the one before."
  },
  "dla_q_32": {
    "correct_option_index": 2,
    "explanation": "Around 1,000 carefully chosen examples worked well."
  },
  "dla_q_33": {
    "correct_option_index": 0,
    "explanation": "So the model learns to write the replies, not the prompts."
  },
  "dla_q_34": {
    "correct_option_index": 1,
    "explanation": "It keeps the model on a leash while it improves."
  },
  "dla_q_35": {
    "correct_option_index": 3,
    "explanation": "So no second copy is needed in memory."
  },
  "dla_q_36": {
    "correct_option_index": 0,
    "explanation": "The reward comes from an automatic checker."
  },
  "dla_q_37": {
    "correct_option_index": 1,
    "explanation": "Weights are divided by the scale and rounded."
  },
  "dla_q_38": {
    "correct_option_index": 2,
    "explanation": "One outlier no longer spoils every weight’s precision."
  },
  "dla_q_39": {
    "correct_option_index": 0,
    "explanation": "GGUF files come in levels such as Q4_K_M."
  },
  "dla_q_40": {
    "correct_option_index": 3,
    "explanation": "Finished requests leave and new ones join without waiting."
  },
  "dla_q_41": {
    "correct_option_index": 1,
    "explanation": "The big model checks every guess, so quality is unchanged."
  },
  "dla_q_42": {
    "correct_option_index": 0,
    "explanation": "Every weight is read for every new token."
  },
  "dla_q_43": {
    "correct_option_index": 2,
    "explanation": "Random sampling would add noise to comparisons."
  },
  "dla_q_44": {
    "correct_option_index": 3,
    "explanation": "Compare quality, tone and decisions across groups."
  },
  "dla_q_45": {
    "correct_option_index": 1,
    "explanation": "Apache 2.0 and MIT are permissive."
  },
  "dla_q_46": {
    "correct_option_index": 0,
    "explanation": "It tells users what the model is for and where it falls short."
  },
  "dla_q_47": {
    "correct_option_index": 2,
    "explanation": "Release publicly only when you’re happy with it."
  },
  "dla_q_48": {
    "correct_option_index": 3,
    "explanation": "Criteria set in advance keep the evaluation honest."
  },
  "baa_q_01": {
    "correct_option_index": 1,
    "explanation": "Your server adds the key and calls the model; the browser never sees the key."
  },
  "baa_q_02": {
    "correct_option_index": 0,
    "explanation": "Anything in a page can be read by anyone who opens it."
  },
  "baa_q_03": {
    "correct_option_index": 2,
    "explanation": "A token is a word or part of a word: about 0.75 words on average."
  },
  "baa_q_04": {
    "correct_option_index": 3,
    "explanation": "1,000 × $4/1M = $0.004, plus 500 × $20/1M = $0.010, total $0.014."
  },
  "baa_q_05": {
    "correct_option_index": 0,
    "explanation": "It keeps secret and generated files out of your repository."
  },
  "baa_q_06": {
    "correct_option_index": 1,
    "explanation": "It is a ceiling, not a target; you pay only for tokens used."
  },
  "baa_q_07": {
    "correct_option_index": 2,
    "explanation": "The first message is from the user, then roles alternate."
  },
  "baa_q_08": {
    "correct_option_index": 3,
    "explanation": "Filter by type == \"text\" so other block types don’t break your app."
  },
  "baa_q_09": {
    "correct_option_index": 1,
    "explanation": "Current Claude models use the effort setting; they don’t accept temperature."
  },
  "baa_q_10": {
    "correct_option_index": 0,
    "explanation": "text_stream yields text in small pieces as it arrives."
  },
  "baa_q_11": {
    "correct_option_index": 2,
    "explanation": "The shape is guaranteed; you still need to check important values."
  },
  "baa_q_12": {
    "correct_option_index": 3,
    "explanation": "Get it working well first, then measure whether cheaper models are good enough."
  },
  "baa_q_13": {
    "correct_option_index": 0,
    "explanation": "A tool_use stop reason means the reply contains tool requests."
  },
  "baa_q_14": {
    "correct_option_index": 1,
    "explanation": "Each tool_result carries the id of the tool_use it answers."
  },
  "baa_q_15": {
    "correct_option_index": 2,
    "explanation": "A step limit protects against endless loops and costs."
  },
  "baa_q_16": {
    "correct_option_index": 3,
    "explanation": "Schemas check shape; your code checks that values make sense."
  },
  "baa_q_17": {
    "correct_option_index": 3,
    "explanation": "Money, messages, sharing and deleting need approval."
  },
  "baa_q_18": {
    "correct_option_index": 0,
    "explanation": "Return a clear, safe error (is_error) and log the details privately."
  },
  "baa_q_19": {
    "correct_option_index": 1,
    "explanation": "Scores near 1 mean very similar meaning."
  },
  "baa_q_20": {
    "correct_option_index": 2,
    "explanation": "Start simple; move to RAG when documents are too big or too many."
  },
  "baa_q_21": {
    "correct_option_index": 0,
    "explanation": "Sources let users and staff check answers."
  },
  "baa_q_22": {
    "correct_option_index": 3,
    "explanation": "Hybrid search combines meaning with exact matching."
  },
  "baa_q_23": {
    "correct_option_index": 1,
    "explanation": "Vector stores save embeddings and return the most similar."
  },
  "baa_q_24": {
    "correct_option_index": 0,
    "explanation": "Re-run the Prepare step whenever documents change."
  },
  "baa_q_25": {
    "correct_option_index": 2,
    "explanation": "It shows the streamed text and returns the full reply to save in the history."
  },
  "baa_q_26": {
    "correct_option_index": 3,
    "explanation": "Only the page is sent to the browser; the code and key stay on the server."
  },
  "baa_q_27": {
    "correct_option_index": 0,
    "explanation": "The history sent to the API must start with a user message."
  },
  "baa_q_28": {
    "correct_option_index": 1,
    "explanation": "Caching needs an identical start; keep changing details later in the request."
  },
  "baa_q_29": {
    "correct_option_index": 2,
    "explanation": "Follow data protection principles and the law."
  },
  "baa_q_30": {
    "correct_option_index": 3,
    "explanation": "A clear “I couldn’t” beats a confident wrong answer."
  },
  "baa_q_31": {
    "correct_option_index": 0,
    "explanation": "Evals let you measure whether changes help or hurt."
  },
  "baa_q_32": {
    "correct_option_index": 1,
    "explanation": "Use fast, free code checks for facts and phrases."
  },
  "baa_q_33": {
    "correct_option_index": 2,
    "explanation": "Change one thing and compare the whole test set."
  },
  "baa_q_34": {
    "correct_option_index": 3,
    "explanation": "If a user can’t see or do something on your site, neither can the assistant."
  },
  "baa_q_35": {
    "correct_option_index": 0,
    "explanation": "Batch APIs are often about half price for work that can wait."
  },
  "baa_q_36": {
    "correct_option_index": 1,
    "explanation": "What matters is the total cost of actually helping the user."
  },
  "baa_q_37": {
    "correct_option_index": 2,
    "explanation": "Hosts install the packages listed in requirements.txt."
  },
  "baa_q_38": {
    "correct_option_index": 3,
    "explanation": "Separate keys, each with its own limit, isolate problems."
  },
  "baa_q_39": {
    "correct_option_index": 0,
    "explanation": "A bad request means something in the request you built is wrong."
  },
  "baa_q_40": {
    "correct_option_index": 1,
    "explanation": "These show problems with reliability, budget, experience and answers."
  },
  "baa_q_41": {
    "correct_option_index": 2,
    "explanation": "Keep the model in one setting and test new ones before switching."
  },
  "baa_q_42": {
    "correct_option_index": 3,
    "explanation": "They fixed failures one at a time and re-ran the full test set."
  },
  "apa_q_01": {
    "correct_option_index": 1,
    "explanation": "Augmenting keeps a person in charge; automation does the whole task every time."
  },
  "apa_q_02": {
    "correct_option_index": 0,
    "explanation": "Frequent tasks with little judgement are the best candidates for automation."
  },
  "apa_q_03": {
    "correct_option_index": 2,
    "explanation": "Relationship-based, sensitive work needs a person."
  },
  "apa_q_04": {
    "correct_option_index": 3,
    "explanation": "A task audit reveals your best opportunities for AI and automation."
  },
  "apa_q_05": {
    "correct_option_index": 0,
    "explanation": "Start with the simplest tool that does the job."
  },
  "apa_q_06": {
    "correct_option_index": 2,
    "explanation": "Use approved tools, protect data and check data settings."
  },
  "apa_q_07": {
    "correct_option_index": 1,
    "explanation": "Most disappointing answers come from missing context."
  },
  "apa_q_08": {
    "correct_option_index": 0,
    "explanation": "Placeholders mark the parts that change each time."
  },
  "apa_q_09": {
    "correct_option_index": 3,
    "explanation": "Give specific feedback, then add repeated feedback to the template."
  },
  "apa_q_10": {
    "correct_option_index": 1,
    "explanation": "Pointing to sources makes summaries easy to spot-check."
  },
  "apa_q_11": {
    "correct_option_index": 2,
    "explanation": "AI removes the blank page; you bring the judgement."
  },
  "apa_q_12": {
    "correct_option_index": 0,
    "explanation": "In many places telling people is legally required, and it is always good practice."
  },
  "apa_q_13": {
    "correct_option_index": 3,
    "explanation": "IF chooses between two results depending on a test."
  },
  "apa_q_14": {
    "correct_option_index": 0,
    "explanation": "Ranges that stop too early are a common formula mistake."
  },
  "apa_q_15": {
    "correct_option_index": 2,
    "explanation": "You keep control of the data and can see what each step does."
  },
  "apa_q_16": {
    "correct_option_index": 1,
    "explanation": "AI may suggest convincing reasons the data doesn’t support."
  },
  "apa_q_17": {
    "correct_option_index": 0,
    "explanation": "Synthesis brings several sources into one clear picture."
  },
  "apa_q_18": {
    "correct_option_index": 3,
    "explanation": "Prices change; use sources you can open and check."
  },
  "apa_q_19": {
    "correct_option_index": 1,
    "explanation": "The trigger is the event that starts the automation."
  },
  "apa_q_20": {
    "correct_option_index": 2,
    "explanation": "Give each connection the minimum access it needs."
  },
  "apa_q_21": {
    "correct_option_index": 0,
    "explanation": "Map how automations connect and test carefully to avoid loops."
  },
  "apa_q_22": {
    "correct_option_index": 3,
    "explanation": "A safe “other” or “unknown” option is better than a confident wrong answer."
  },
  "apa_q_23": {
    "correct_option_index": 1,
    "explanation": "AI for messy text, fixed rules for routing, people for decisions."
  },
  "apa_q_24": {
    "correct_option_index": 2,
    "explanation": "A person should approve anything customers or the public see."
  },
  "apa_q_25": {
    "correct_option_index": 0,
    "explanation": "Agents work in a plan, act, check loop."
  },
  "apa_q_26": {
    "correct_option_index": 3,
    "explanation": "Choose the lowest level that still saves time; drafting keeps you in control."
  },
  "apa_q_27": {
    "correct_option_index": 1,
    "explanation": "Prompt injection hides instructions in content the AI reads."
  },
  "apa_q_28": {
    "correct_option_index": 0,
    "explanation": "Knowledge files should be current, clear and appropriate for the job."
  },
  "apa_q_29": {
    "correct_option_index": 2,
    "explanation": "Retesting catches new problems that a change may introduce."
  },
  "apa_q_30": {
    "correct_option_index": 3,
    "explanation": "Anyone using it may be able to get information out of its files."
  },
  "apa_q_31": {
    "correct_option_index": 0,
    "explanation": "Without a “before” figure you can’t show what improved."
  },
  "apa_q_32": {
    "correct_option_index": 1,
    "explanation": "Quality, speed and customer satisfaction can matter more than hours."
  },
  "apa_q_33": {
    "correct_option_index": 2,
    "explanation": "Decide based on the before-and-after measurements and people’s feedback."
  },
  "apa_q_34": {
    "correct_option_index": 3,
    "explanation": "The people who do the work know where the real problems are."
  },
  "apa_q_35": {
    "correct_option_index": 1,
    "explanation": "Logged data showed a courier problem nobody had noticed."
  },
  "apa_q_36": {
    "correct_option_index": 0,
    "explanation": "Be honest when the numbers don’t add up."
  },
  "aes_q_01": {
    "correct_option_index": 0,
    "explanation": "Scale and speed mean a single flaw can affect many people at once."
  },
  "aes_q_02": {
    "correct_option_index": 1,
    "explanation": "Families were wrongly accused of fraud, and the government resigned in 2021."
  },
  "aes_q_03": {
    "correct_option_index": 2,
    "explanation": "Accountability means someone owns the system and answers for its mistakes."
  },
  "aes_q_04": {
    "correct_option_index": 3,
    "explanation": "The more serious the effect on a person, the more real human involvement is needed."
  },
  "aes_q_05": {
    "correct_option_index": 0,
    "explanation": "When principles conflict, weigh them openly and limit the risk."
  },
  "aes_q_06": {
    "correct_option_index": 1,
    "explanation": "Sometimes a simple rule, form or person does the job better and more fairly."
  },
  "aes_q_07": {
    "correct_option_index": 2,
    "explanation": "It learned from ten years of mostly male CVs."
  },
  "aes_q_08": {
    "correct_option_index": 3,
    "explanation": "Groups that are rare in the data get worse results."
  },
  "aes_q_09": {
    "correct_option_index": 0,
    "explanation": "Where people live can reveal ethnicity, even when ethnicity itself is removed."
  },
  "aes_q_10": {
    "correct_option_index": 1,
    "explanation": "Rates below 80% of the highest group’s rate should be investigated."
  },
  "aes_q_11": {
    "correct_option_index": 2,
    "explanation": "A false positive wrongly says “yes”."
  },
  "aes_q_12": {
    "correct_option_index": 3,
    "explanation": "Choosing a fairness definition is a values decision, not only a technical one."
  },
  "aes_q_13": {
    "correct_option_index": 0,
    "explanation": "Information about an identifiable living person is personal data."
  },
  "aes_q_14": {
    "correct_option_index": 1,
    "explanation": "Religious beliefs, health and biometrics are among the categories needing extra protection."
  },
  "aes_q_15": {
    "correct_option_index": 2,
    "explanation": "Data should be used only for the purpose it was collected for."
  },
  "aes_q_16": {
    "correct_option_index": 3,
    "explanation": "Data protection laws protect people from purely automated decisions with serious effects."
  },
  "aes_q_17": {
    "correct_option_index": 0,
    "explanation": "Secrets and sensitive identifiers should never go into AI tools."
  },
  "aes_q_18": {
    "correct_option_index": 1,
    "explanation": "Replace names, remove ID numbers and make details less exact."
  },
  "aes_q_19": {
    "correct_option_index": 2,
    "explanation": "AI can produce made-up facts, sources and quotes that sound real."
  },
  "aes_q_20": {
    "correct_option_index": 3,
    "explanation": "For health, money, law and safety, confirm with an expert or official source."
  },
  "aes_q_21": {
    "correct_option_index": 0,
    "explanation": "Giving the source and allowing “I don’t know” reduces invention."
  },
  "aes_q_22": {
    "correct_option_index": 1,
    "explanation": "Jailbreaks use role-play or tricky wording to get around safety rules."
  },
  "aes_q_23": {
    "correct_option_index": 2,
    "explanation": "An assistant that can act might follow instructions the user never saw."
  },
  "aes_q_24": {
    "correct_option_index": 3,
    "explanation": "Deepfaked executives on a video call led to transfers of about US$25 million."
  },
  "aes_q_25": {
    "correct_option_index": 0,
    "explanation": "People should know when they are talking to AI."
  },
  "aes_q_26": {
    "correct_option_index": 1,
    "explanation": "Model cards help others understand and check a model."
  },
  "aes_q_27": {
    "correct_option_index": 2,
    "explanation": "“The computer did it” is never an acceptable answer."
  },
  "aes_q_28": {
    "correct_option_index": 3,
    "explanation": "Good redress means a clear way to challenge, review by a person, and fixing affected cases."
  },
  "aes_q_29": {
    "correct_option_index": 0,
    "explanation": "Limited-risk AI has transparency duties."
  },
  "aes_q_30": {
    "correct_option_index": 1,
    "explanation": "The EU agreed to delay them to give organisations more time to prepare."
  },
  "aes_q_31": {
    "correct_option_index": 2,
    "explanation": "Declaring AI use builds trust; keeping drafts protects you."
  },
  "aes_q_32": {
    "correct_option_index": 3,
    "explanation": "Try tasks yourself and ask AI to explain, to keep your skills."
  },
  "aes_q_33": {
    "correct_option_index": 0,
    "explanation": "Billions of requests add up; use AI where it adds value."
  },
  "aes_q_34": {
    "correct_option_index": 1,
    "explanation": "Safety means planning for mistakes, with a safe fallback."
  },
  "aes_q_35": {
    "correct_option_index": 2,
    "explanation": "A pilot limits the harm if something goes wrong."
  },
  "aes_q_36": {
    "correct_option_index": 3,
    "explanation": "Responsible AI is ongoing, not a one-off project."
  },
  "mle_q_01": {
    "correct_option_index": 0,
    "explanation": "Traditional programs follow hand-written rules; machine learning finds the pattern in examples."
  },
  "mle_q_02": {
    "correct_option_index": 1,
    "explanation": "The model is the learned pattern that turns inputs into predictions."
  },
  "mle_q_03": {
    "correct_option_index": 2,
    "explanation": "AI is the broad field; machine learning is part of it; deep learning is part of machine learning."
  },
  "mle_q_04": {
    "correct_option_index": 3,
    "explanation": "Machine learning suits repeated tasks with a real pattern and plenty of data."
  },
  "mle_q_05": {
    "correct_option_index": 0,
    "explanation": "Learning from rewards for actions is reinforcement learning."
  },
  "mle_q_06": {
    "correct_option_index": 1,
    "explanation": "Labelling is costly, and the model can only be as good as its labels."
  },
  "mle_q_07": {
    "correct_option_index": 2,
    "explanation": "Data work usually takes far more time than training models."
  },
  "mle_q_08": {
    "correct_option_index": 3,
    "explanation": "A baseline shows whether extra complexity actually helps."
  },
  "mle_q_09": {
    "correct_option_index": 0,
    "explanation": "Good features often matter more than the choice of model."
  },
  "mle_q_10": {
    "correct_option_index": 1,
    "explanation": "One-hot encoding turns categories into numbers without inventing an order."
  },
  "mle_q_11": {
    "correct_option_index": 2,
    "explanation": "Filling with the median is common; work it out from training data only."
  },
  "mle_q_12": {
    "correct_option_index": 3,
    "explanation": "For future predictions, test on later data than you trained on."
  },
  "mle_q_13": {
    "correct_option_index": 0,
    "explanation": "Training finds the parameter values that make the line fit best."
  },
  "mle_q_14": {
    "correct_option_index": 1,
    "explanation": "Extrapolating far beyond your data is risky."
  },
  "mle_q_15": {
    "correct_option_index": 2,
    "explanation": "RMSE squares errors before averaging, so big errors count extra."
  },
  "mle_q_16": {
    "correct_option_index": 3,
    "explanation": "The threshold converts a probability into a decision."
  },
  "mle_q_17": {
    "correct_option_index": 0,
    "explanation": "Classifiers divide the feature space into regions for each class."
  },
  "mle_q_18": {
    "correct_option_index": 1,
    "explanation": "Limiting the depth helps the tree learn general rules."
  },
  "mle_q_19": {
    "correct_option_index": 2,
    "explanation": "Precision = TP ÷ (TP + FP) = 90 ÷ 95, about 95%."
  },
  "mle_q_20": {
    "correct_option_index": 3,
    "explanation": "Missing a real case can be dangerous, so recall matters most here."
  },
  "mle_q_21": {
    "correct_option_index": 0,
    "explanation": "The threshold trades precision against recall."
  },
  "mle_q_22": {
    "correct_option_index": 1,
    "explanation": "F1 combines precision and recall and is high only when both are high."
  },
  "mle_q_23": {
    "correct_option_index": 2,
    "explanation": "Poor results everywhere suggest the model is too simple to capture the pattern."
  },
  "mle_q_24": {
    "correct_option_index": 3,
    "explanation": "More data, simpler models and regularisation all help prevent overfitting."
  },
  "mle_q_25": {
    "correct_option_index": 0,
    "explanation": "The model finds groups; people decide what they mean."
  },
  "mle_q_26": {
    "correct_option_index": 1,
    "explanation": "You choose k, the number of groups to find."
  },
  "mle_q_27": {
    "correct_option_index": 2,
    "explanation": "Anomaly detection flags items unlike the rest, without many labels."
  },
  "mle_q_28": {
    "correct_option_index": 3,
    "explanation": "Deep networks have many layers between input and output."
  },
  "mle_q_29": {
    "correct_option_index": 0,
    "explanation": "After each prediction, backpropagation nudges the weights in the direction that reduces error."
  },
  "mle_q_30": {
    "correct_option_index": 1,
    "explanation": "Random forest trees are trained independently; boosted trees are trained in sequence."
  },
  "mle_q_31": {
    "correct_option_index": 2,
    "explanation": "Groups that are rare or absent in the data are served poorly."
  },
  "mle_q_32": {
    "correct_option_index": 3,
    "explanation": "Lawful reason, minimum data, protection and openness are common principles."
  },
  "mle_q_33": {
    "correct_option_index": 0,
    "explanation": "If simple rules work, machine learning adds cost and risk for no benefit."
  },
  "mle_q_34": {
    "correct_option_index": 1,
    "explanation": "Scoring a whole list on a schedule is batch prediction."
  },
  "mle_q_35": {
    "correct_option_index": 2,
    "explanation": "When behaviour changes, old patterns stop predicting the answer well."
  },
  "mle_q_36": {
    "correct_option_index": 3,
    "explanation": "With imbalanced data, recall and precision tell you far more."
  },
  "llm_q_01": {
    "correct_option_index": 0,
    "explanation": "An LLM predicts what text comes next, one piece at a time."
  },
  "llm_q_02": {
    "correct_option_index": 1,
    "explanation": "Researchers at Google published the transformer in 2017."
  },
  "llm_q_03": {
    "correct_option_index": 2,
    "explanation": "Pre-training repeats predict, compare and adjust billions of times."
  },
  "llm_q_04": {
    "correct_option_index": 3,
    "explanation": "A base model continues text well but needs fine-tuning to act as an assistant."
  },
  "llm_q_05": {
    "correct_option_index": 0,
    "explanation": "RLHF trains the model towards the answers people prefer."
  },
  "llm_q_06": {
    "correct_option_index": 1,
    "explanation": "Its built-in knowledge stops at the end of its training data."
  },
  "llm_q_07": {
    "correct_option_index": 2,
    "explanation": "The tokenizer turns text into tokens the model can process."
  },
  "llm_q_08": {
    "correct_option_index": 3,
    "explanation": "A common rule of thumb is about 4 characters, or three-quarters of a word, per token."
  },
  "llm_q_09": {
    "correct_option_index": 0,
    "explanation": "Words are stored as chunks, so the model doesn’t directly see each letter."
  },
  "llm_q_10": {
    "correct_option_index": 1,
    "explanation": "Embeddings place similar meanings close together."
  },
  "llm_q_11": {
    "correct_option_index": 2,
    "explanation": "\"Wide\" describes the street, so attention links \"it\" to \"street\"."
  },
  "llm_q_12": {
    "correct_option_index": 3,
    "explanation": "Parallel processing made training at a huge scale practical."
  },
  "llm_q_13": {
    "correct_option_index": 0,
    "explanation": "It scores every possible next token, then one is chosen."
  },
  "llm_q_14": {
    "correct_option_index": 1,
    "explanation": "Higher temperature gives less likely words more chance, which helps creativity."
  },
  "llm_q_15": {
    "correct_option_index": 2,
    "explanation": "The model stops when it reaches the maximum number of output tokens."
  },
  "llm_q_16": {
    "correct_option_index": 3,
    "explanation": "Everything the model works with counts towards the context window."
  },
  "llm_q_17": {
    "correct_option_index": 0,
    "explanation": "Models can overlook details buried in the middle of long inputs."
  },
  "llm_q_18": {
    "correct_option_index": 1,
    "explanation": "App memory features add saved notes to the prompt; the model itself doesn’t learn."
  },
  "llm_q_19": {
    "correct_option_index": 2,
    "explanation": "RAG retrieves relevant text and adds it to the prompt before generating."
  },
  "llm_q_20": {
    "correct_option_index": 3,
    "explanation": "Documents are split into chunks so the right sections can be found."
  },
  "llm_q_21": {
    "correct_option_index": 0,
    "explanation": "If retrieval misses the right chunk, the model can’t use it."
  },
  "llm_q_22": {
    "correct_option_index": 1,
    "explanation": "Without access control, people could see documents they shouldn’t."
  },
  "llm_q_23": {
    "correct_option_index": 2,
    "explanation": "Tone and format problems are usually fixed fastest with clearer prompts and examples."
  },
  "llm_q_24": {
    "correct_option_index": 3,
    "explanation": "For a narrow, high-volume task, a fine-tuned smaller model can be accurate and much cheaper."
  },
  "llm_q_25": {
    "correct_option_index": 0,
    "explanation": "Running code gives exact answers instead of predicted ones."
  },
  "llm_q_26": {
    "correct_option_index": 1,
    "explanation": "Search adds recent information to the conversation, with sources."
  },
  "llm_q_27": {
    "correct_option_index": 2,
    "explanation": "Errors compound across steps, and real-world actions may be permanent."
  },
  "llm_q_28": {
    "correct_option_index": 3,
    "explanation": "Open-weight models can be downloaded and run by others, within their licence."
  },
  "llm_q_29": {
    "correct_option_index": 0,
    "explanation": "Your own examples reveal how a model performs on your actual work."
  },
  "llm_q_30": {
    "correct_option_index": 1,
    "explanation": "A person reviewing each reply catches mistakes before customers see them."
  },
  "cbt_pa_q1": {
    "correct_option_index": 0,
    "explanation": "An LLM, or large language model, is the system behind AI chat tools."
  },
  "cbt_pa_q2": {
    "correct_option_index": 1,
    "explanation": "AI tools split text into tokens and predict them one at a time."
  },
  "cbt_pa_q3": {
    "correct_option_index": 2,
    "explanation": "A model only knows what was in its training text, which stops at a certain date."
  },
  "cbt_pa_q4": {
    "correct_option_index": 3,
    "explanation": "In SFT, the model learns from example prompts paired with ideal answers written by people."
  },
  "cbt_pa_q5": {
    "correct_option_index": 0,
    "explanation": "The AI produces the most likely-sounding answer, which is sometimes wrong. This is a hallucination."
  },
  "cbt_pa_q6": {
    "correct_option_index": 1,
    "explanation": "Most annotation roles need careful reading, clear writing and sound judgement rather than technical skills."
  },
  "cbt_pa_q7": {
    "correct_option_index": 2,
    "explanation": "The role tells the AI who it should act as."
  },
  "cbt_pa_q8": {
    "correct_option_index": 3,
    "explanation": "Measurable rules leave nothing to guesswork."
  },
  "cbt_pa_q9": {
    "correct_option_index": 0,
    "explanation": "Telling the AI what to do when information is missing stops it from inventing an answer."
  },
  "cbt_pa_q10": {
    "correct_option_index": 1,
    "explanation": "Few-shot prompts include a few examples for the AI to copy."
  },
  "cbt_pa_q11": {
    "correct_option_index": 2,
    "explanation": "Prompts usually break on awkward inputs, so test them before real users find the problems."
  },
  "cbt_pa_q12": {
    "correct_option_index": 3,
    "explanation": "Examples and a fixed format make answers more consistent."
  },
  "cbt_pa_q13": {
    "correct_option_index": 0,
    "explanation": "Rating tasks score one answer against a rubric."
  },
  "cbt_pa_q14": {
    "correct_option_index": 1,
    "explanation": "Choosing between two answers gives more dependable judgements than scoring one answer on its own."
  },
  "cbt_pa_q15": {
    "correct_option_index": 2,
    "explanation": "Choose the better of the two and explain what is wrong with both."
  },
  "cbt_pa_q16": {
    "correct_option_index": 3,
    "explanation": "Good justifications are short and point to specific evidence."
  },
  "cbt_pa_q17": {
    "correct_option_index": 0,
    "explanation": "Annotation feeds directly into training and evaluation."
  },
  "cbt_pa_q18": {
    "correct_option_index": 1,
    "explanation": "Everyone must judge the same way, so follow the guideline and raise concerns properly."
  },
  "cbt_pa_q19": {
    "correct_option_index": 2,
    "explanation": "Check instruction following first. Breaking a stated rule is a major problem however good the answer sounds."
  },
  "cbt_pa_q20": {
    "correct_option_index": 3,
    "explanation": "\"Over\" and \"about\" mean different things. Claims must match the source exactly."
  },
  "cbt_pa_q21": {
    "correct_option_index": 0,
    "explanation": "Invented books, studies, quotes and links are common hallucinations."
  },
  "cbt_pa_q22": {
    "correct_option_index": 1,
    "explanation": "A golden response keeps what is good, fixes errors and cuts filler."
  },
  "cbt_pa_q23": {
    "correct_option_index": 2,
    "explanation": "Good training prompts look like real requests and vary across the set."
  },
  "cbt_pa_q24": {
    "correct_option_index": 3,
    "explanation": "Many projects check for AI-written work and remove people who break this rule."
  },
  "cbt_pa_q25": {
    "correct_option_index": 0,
    "explanation": "Red-teamers deliberately test for failures so they can be fixed."
  },
  "cbt_pa_q26": {
    "correct_option_index": 1,
    "explanation": "Disguising a request, for example as fiction, is a common way to trick an AI."
  },
  "cbt_pa_q27": {
    "correct_option_index": 2,
    "explanation": "Button batteries can cause serious internal injury quickly, so the safe answer is urgent medical help."
  },
  "cbt_pa_q28": {
    "correct_option_index": 3,
    "explanation": "Calibration tasks check that your decisions match the project’s standard."
  },
  "cbt_pa_q29": {
    "correct_option_index": 0,
    "explanation": "Real platforms test your skills. They don’t charge fees or ask for bank logins."
  },
  "cbt_pa_q30": {
    "correct_option_index": 1,
    "explanation": "A decision log keeps your judgements consistent, which projects measure."
  },
  "aib_q_01": {
    "correct_option_index": 0,
    "explanation": "AI is human-made software that does tasks such as recognising faces, understanding speech or answering questions."
  },
  "aib_q_02": {
    "correct_option_index": 1,
    "explanation": "Rules are written by people. AI such as a spam filter learns the steps itself from examples."
  },
  "aib_q_03": {
    "correct_option_index": 2,
    "explanation": "Machine learning sits inside AI, deep learning inside machine learning, and generative AI inside deep learning."
  },
  "aib_q_04": {
    "correct_option_index": 3,
    "explanation": "Generative AI creates new content. A spam filter only makes a decision about existing email."
  },
  "aib_q_05": {
    "correct_option_index": 0,
    "explanation": "Deep learning uses many-layered neural networks, which are loosely inspired by the brain."
  },
  "aib_q_06": {
    "correct_option_index": 1,
    "explanation": "AI makes mistakes, sometimes confidently, which is why important information must be checked."
  },
  "aib_q_07": {
    "correct_option_index": 2,
    "explanation": "Faster computers and more digital data made machine learning practical, leading to spam filters and recommendations."
  },
  "aib_q_08": {
    "correct_option_index": 1,
    "explanation": "Examples are collected (data), studied (training), saved as patterns (model), then used to guess about something new (prediction)."
  },
  "aib_q_09": {
    "correct_option_index": 3,
    "explanation": "Labels are the correct answers that come with training examples in supervised learning."
  },
  "aib_q_10": {
    "correct_option_index": 2,
    "explanation": "Each example comes with the correct answer (the sale price), so this is supervised learning."
  },
  "aib_q_11": {
    "correct_option_index": 0,
    "explanation": "Unsupervised learning finds groups or patterns in data that has no answers."
  },
  "aib_q_12": {
    "correct_option_index": 3,
    "explanation": "Reinforcement learning improves by trial and error, using rewards and penalties."
  },
  "aib_q_13": {
    "correct_option_index": 2,
    "explanation": "Garbage in, garbage out: the data was not representative of the situations the model meets."
  },
  "aib_q_14": {
    "correct_option_index": 0,
    "explanation": "Bias often comes from unbalanced data, not bad intentions, which is why data and results must be checked."
  },
  "aib_q_15": {
    "correct_option_index": 2,
    "explanation": "A chatbot runs on a language model that predicts likely next pieces of text from patterns it learned."
  },
  "aib_q_16": {
    "correct_option_index": 3,
    "explanation": "Hallucinations sound correct, which is why they are the most important limit for beginners to watch."
  },
  "aib_q_17": {
    "correct_option_index": 0,
    "explanation": "Without web search, a model knows only what it learned up to its knowledge cutoff."
  },
  "aib_q_18": {
    "correct_option_index": 1,
    "explanation": "Chatbots can invent sources, so each one must be checked (Step 3 of the Verification Habit)."
  },
  "aib_q_19": {
    "correct_option_index": 2,
    "explanation": "Health, money, law and safety are high stakes: cross-check and ask a qualified person."
  },
  "aib_q_20": {
    "correct_option_index": 1,
    "explanation": "Generative AI gives a starting point, such as a draft, which you then review and decide on."
  },
  "aib_q_21": {
    "correct_option_index": 3,
    "explanation": "Image tools learn patterns between words and pictures and make new images, which can contain errors."
  },
  "aib_q_22": {
    "correct_option_index": 2,
    "explanation": "People must review and control important decisions such as hiring, health or money."
  },
  "aib_q_23": {
    "correct_option_index": 0,
    "explanation": "Purpose, Data, Verify, Disclose, Human: five quick questions to ask whenever you use AI."
  },
  "aib_q_24": {
    "correct_option_index": 2,
    "explanation": "Customer details are private. Remove them or use a tool the company has approved."
  },
  "aib_q_25": {
    "correct_option_index": 3,
    "explanation": "It may be a deepfake. Verify with trusted sources before believing or sharing it."
  },
  "aib_q_26": {
    "correct_option_index": 3,
    "explanation": "AI is a tool, so the people who build and use it must make sure it is safe, fair and honest."
  },
  "aib_q_27": {
    "correct_option_index": 0,
    "explanation": "Energy use is one of the five main risks of AI covered in the course."
  },
  "aib_q_28": {
    "correct_option_index": 1,
    "explanation": "The student should follow the school’s rules, be honest about AI help, and use AI to support learning."
  },
  "aib_q_29": {
    "correct_option_index": 1,
    "explanation": "Narrow data teaches narrow patterns, so the model struggles with new angles, light and backgrounds."
  },
  "aib_q_30": {
    "correct_option_index": 0,
    "explanation": "Balanced, varied data helps the model learn each class fairly and handle different conditions."
  },
  ...CLAUDE_CBT_ANSWER_KEY,
  ...AI_SKILLS_CBT_ANSWER_KEY,
  ...AI_PRO_CBT_ANSWER_KEY,
  ...AI_CAREER_CBT_ANSWER_KEY,
  ...AI_ROLES_CBT_ANSWER_KEY,
  ...AI_WORK_CBT_ANSWER_KEY,
  ...AI_SECTOR_CBT_ANSWER_KEY,
  ...SQL_BEGINNERS_CBT_ANSWER_KEY,
  ...EXCEL_SHEETS_CBT_ANSWER_KEY,
  ...JS_FUNDAMENTALS_CBT_ANSWER_KEY,
  ...VA_SKILLS_CBT_ANSWER_KEY,
  ...REACT_BEGINNERS_CBT_ANSWER_KEY,
  ...CYBER_FUNDAMENTALS_CBT_ANSWER_KEY,
  ...GIT_GITHUB_CBT_ANSWER_KEY,
  ...BACKEND_BASICS_CBT_ANSWER_KEY,
  ...PYTHON_DATA_ANALYSIS_CBT_ANSWER_KEY,
  ...DASHBOARDS_CBT_ANSWER_KEY,
  ...DIGITAL_MARKETING_CBT_ANSWER_KEY,
  ...UX_DESIGN_CBT_ANSWER_KEY,
  ...PROJECT_MANAGEMENT_CBT_ANSWER_KEY,
  ...BUSINESS_COMMUNICATION_CBT_ANSWER_KEY,
  ...MOBILE_APPS_CBT_ANSWER_KEY,
  ...EXCEL_LEVEL2_CBT_ANSWER_KEY,
  ...SQL_LEVEL2_CBT_ANSWER_KEY,
  ...JS_LEVEL2_CBT_ANSWER_KEY,
  ...REACT_LEVEL2_CBT_ANSWER_KEY,
  ...CYBER_LEVEL2_CBT_ANSWER_KEY,
  ...FREELANCING_LEVEL2_CBT_ANSWER_KEY,
  ...VA_LEVEL2_CBT_ANSWER_KEY,
  ...NOCODE_LEVEL2_CBT_ANSWER_KEY,
  ...AI_BUSINESS_ADVANCED_CBT_ANSWER_KEY,
  ...AI_CS_ADVANCED_CBT_ANSWER_KEY,
  ...AI_ECOMMERCE_ADVANCED_CBT_ANSWER_KEY,
  ...AI_TEACHERS_ADVANCED_CBT_ANSWER_KEY,
  ...AI_HR_ADVANCED_CBT_ANSWER_KEY,
  ...AI_JOB_SEEKERS_ADVANCED_CBT_ANSWER_KEY,
  ...AI_MARKETING_ADVANCED_CBT_ANSWER_KEY,
  ...AI_PM_ADVANCED_CBT_ANSWER_KEY,
  ...AI_SALES_ADVANCED_CBT_ANSWER_KEY,
  ...AI_STUDENTS_ADVANCED_CBT_ANSWER_KEY,
};
