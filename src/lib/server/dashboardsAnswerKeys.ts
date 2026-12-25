import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the Dashboards with Power BI and Data Studio quizzes. */
export const DASHBOARDS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_dsh_pre_1": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 1."
  },
  "q_dsh_pre_2": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 1."
  },
  "q_dsh_pre_3": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 4."
  },
  "q_dsh_pre_4": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 3."
  },
  "q_dsh_pre_5": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 5."
  },
  "q_dsh_pre_6": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 5."
  },
  "q_dsh_pre_7": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 4."
  },
  "q_dsh_pre_8": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 6."
  },
  "q_dsh_01": {
    "correct_option_index": 2,
    "explanation": "Good dashboards serve one audience, answer a few repeated questions and lead to action."
  },
  "q_dsh_02": {
    "correct_option_index": 2,
    "explanation": "The layout follows how people think: how are we doing, is it improving, where should I look."
  },
  "q_dsh_03": {
    "correct_option_index": 1,
    "explanation": "Data Studio runs in any browser and connects easily to Google Sheets; Power BI Desktop is Windows only."
  },
  "q_dsh_04": {
    "correct_option_index": 0,
    "explanation": "A total that only ever goes up feels good but doesn’t lead to any decision."
  },
  "q_dsh_05": {
    "correct_option_index": 3,
    "explanation": "A written definition prevents arguments such as “why doesn’t your number match mine?”"
  },
  "q_dsh_06": {
    "correct_option_index": 3,
    "explanation": "Never fill a data gap with guesses on a dashboard people will act on."
  },
  "q_dsh_07": {
    "correct_option_index": 0,
    "explanation": "Dimensions are for grouping and filtering; metrics are numbers with an aggregation."
  },
  "q_dsh_08": {
    "correct_option_index": 3,
    "explanation": "Summing prices gives a meaningless total; average or none avoids that mistake."
  },
  "q_dsh_09": {
    "correct_option_index": 3,
    "explanation": "IDs identify rows; adding them up gives nonsense."
  },
  "q_dsh_10": {
    "correct_option_index": 2,
    "explanation": "Applied steps replay on next month’s file, so the cleaning never has to be redone by hand."
  },
  "q_dsh_11": {
    "correct_option_index": 2,
    "explanation": "Checking in Power Query first catches problems such as dates read as text."
  },
  "q_dsh_12": {
    "correct_option_index": 1,
    "explanation": "Stray spaces make “Ikeja” and “Ikeja ” look like two branches."
  },
  "q_dsh_13": {
    "correct_option_index": 0,
    "explanation": "Fact tables record events; dimension tables describe things."
  },
  "q_dsh_14": {
    "correct_option_index": 1,
    "explanation": "One product appears in many orders; the “one” side is the lookup table."
  },
  "q_dsh_15": {
    "correct_option_index": 2,
    "explanation": "Without a relationship, Power BI can’t split the sales, so it repeats the grand total."
  },
  "q_dsh_16": {
    "correct_option_index": 3,
    "explanation": "Text sorts alphabetically (Apr, Aug, Dec…) unless you sort it by a number column."
  },
  "q_dsh_17": {
    "correct_option_index": 1,
    "explanation": "Totals, averages and ratios must respond to filters, so they belong in measures."
  },
  "q_dsh_18": {
    "correct_option_index": 2,
    "explanation": "DIVIDE handles division by zero or blank safely."
  },
  "q_dsh_19": {
    "correct_option_index": 2,
    "explanation": "Sorted bars make small differences easy to compare."
  },
  "q_dsh_20": {
    "correct_option_index": 3,
    "explanation": "Cutting the axis exaggerates differences between bars."
  },
  "q_dsh_21": {
    "correct_option_index": 2,
    "explanation": "Compare the months both traded, or average monthly revenue."
  },
  "q_dsh_22": {
    "correct_option_index": 3,
    "explanation": "A number alone doesn’t tell the reader whether it is good or bad."
  },
  "q_dsh_23": {
    "correct_option_index": 0,
    "explanation": "Granularity controls whether dates are grouped by day, month or year."
  },
  "q_dsh_24": {
    "correct_option_index": 1,
    "explanation": "Titles should say what the visual shows and for when."
  },
  "q_dsh_25": {
    "correct_option_index": 2,
    "explanation": "Select a bar, and the rest of the page shows that slice."
  },
  "q_dsh_26": {
    "correct_option_index": 1,
    "explanation": "Edit interactions controls how each visual affects the others."
  },
  "q_dsh_27": {
    "correct_option_index": 1,
    "explanation": "DATEADD shifts the selected dates back one month; CALCULATE evaluates Revenue for those dates."
  },
  "q_dsh_28": {
    "correct_option_index": 0,
    "explanation": "Same month last year is a fairer comparison when you have the data."
  },
  "q_dsh_29": {
    "correct_option_index": 2,
    "explanation": "Data Studio pre-aggregates each table by its dimensions, so each branch-month target appears once."
  },
  "q_dsh_30": {
    "correct_option_index": 3,
    "explanation": "Never rely on colour alone to carry meaning."
  },
  "q_dsh_31": {
    "correct_option_index": 0,
    "explanation": "In left-to-right languages, eyes start top left."
  },
  "q_dsh_32": {
    "correct_option_index": 2,
    "explanation": "Microsoft warns that Publish to web exposes the report and its data to anyone."
  },
  "q_dsh_33": {
    "correct_option_index": 1,
    "explanation": "Free licences cover your own use only; sharing needs Pro or qualifying capacity."
  },
  "q_dsh_34": {
    "correct_option_index": 1,
    "explanation": "Convenient, but anyone who can open the report can see that data."
  },
  "q_dsh_35": {
    "correct_option_index": 0,
    "explanation": "Roles with rules like [branch] = \"Ikeja\" restrict the data each person sees."
  },
  "q_dsh_36": {
    "correct_option_index": 3,
    "explanation": "Formulas can run and still be wrong; compare with known totals."
  }
};

/** Answers for the Dashboards with Power BI and Data Studio final test. */
export const DASHBOARDS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "dsh_q_01": {
    "correct_option_index": 3,
    "explanation": "A dashboard serves one audience with a few repeated questions, so they can act."
  },
  "dsh_q_02": {
    "correct_option_index": 3,
    "explanation": "Questions and KPIs come first; charts and colours come later."
  },
  "dsh_q_03": {
    "correct_option_index": 0,
    "explanation": "A precise definition says what is added up, in what unit, for which period."
  },
  "dsh_q_04": {
    "correct_option_index": 1,
    "explanation": "Data Studio runs in the browser; Power BI Desktop runs only on Windows."
  },
  "dsh_q_05": {
    "correct_option_index": 3,
    "explanation": "Dimensions are fields you group or filter by; the others are metrics."
  },
  "dsh_q_06": {
    "correct_option_index": 1,
    "explanation": "Revenue adds up across orders, so its default aggregation is Sum."
  },
  "dsh_q_07": {
    "correct_option_index": 2,
    "explanation": "Applied steps are recorded and replayed on every refresh."
  },
  "dsh_q_08": {
    "correct_option_index": 0,
    "explanation": "Google Sheets data sources refresh every 15 minutes by default; 1, 4 or 12 hours are options."
  },
  "dsh_q_09": {
    "correct_option_index": 0,
    "explanation": "branches describes things, one row per branch; sales and targets record events."
  },
  "dsh_q_10": {
    "correct_option_index": 3,
    "explanation": "A star schema has a fact table in the middle and lookup tables around it."
  },
  "dsh_q_11": {
    "correct_option_index": 2,
    "explanation": "A date table gives months in order and makes functions such as DATEADD work."
  },
  "dsh_q_12": {
    "correct_option_index": 3,
    "explanation": "Each sales row is one order, so counting rows counts orders."
  },
  "dsh_q_13": {
    "correct_option_index": 1,
    "explanation": "A ratio of totals weights every item correctly; averaging prices does not."
  },
  "dsh_q_14": {
    "correct_option_index": 0,
    "explanation": "Measures are written in square brackets; columns as table[column]."
  },
  "dsh_q_15": {
    "correct_option_index": 2,
    "explanation": "Line charts show change over time, left to right."
  },
  "dsh_q_16": {
    "correct_option_index": 3,
    "explanation": "Angles are hard to compare; a sorted bar chart is easier."
  },
  "dsh_q_17": {
    "correct_option_index": 3,
    "explanation": "Bar length represents value, so a cut axis exaggerates differences."
  },
  "dsh_q_18": {
    "correct_option_index": 1,
    "explanation": "Compact numbers are easier to take in at a glance; tables can keep exact values."
  },
  "dsh_q_19": {
    "correct_option_index": 0,
    "explanation": "Slicers filter other visuals; they never change the data itself."
  },
  "dsh_q_20": {
    "correct_option_index": 2,
    "explanation": "A measure is recalculated for whatever filters apply to each visual."
  },
  "dsh_q_21": {
    "correct_option_index": 1,
    "explanation": "Hierarchies let readers go from summary to detail in the same chart."
  },
  "dsh_q_22": {
    "correct_option_index": 2,
    "explanation": "Target achieved = revenue ÷ target = 5,613,000 ÷ 4,860,000."
  },
  "dsh_q_23": {
    "correct_option_index": 1,
    "explanation": "Previous period compares the selected dates with the same length of time just before."
  },
  "dsh_q_24": {
    "correct_option_index": 3,
    "explanation": "Lekki and Wuse fell just short in November; Ikeja and Yaba met their targets."
  },
  "dsh_q_25": {
    "correct_option_index": 0,
    "explanation": "Purposeful, consistent colour helps readers; decoration distracts."
  },
  "dsh_q_26": {
    "correct_option_index": 1,
    "explanation": "Alt text is read aloud by screen readers."
  },
  "dsh_q_27": {
    "correct_option_index": 0,
    "explanation": "The Power BI service doesn’t accept consumer email addresses such as Gmail."
  },
  "dsh_q_28": {
    "correct_option_index": 2,
    "explanation": "Publish to web is public and needs no sign-in, including the detailed data."
  },
  "dsh_q_29": {
    "correct_option_index": 2,
    "explanation": "Shared capacity allows eight scheduled refreshes a day; Premium allows 48."
  },
  "dsh_q_30": {
    "correct_option_index": 2,
    "explanation": "AI-written formulas can run and still be wrong."
  }
};
