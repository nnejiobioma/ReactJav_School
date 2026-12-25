import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the Python for Data Analysis quizzes. */
export const PYTHON_DATA_ANALYSIS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_pda_pre_1": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 1."
  },
  "q_pda_pre_2": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 1."
  },
  "q_pda_pre_3": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 3."
  },
  "q_pda_pre_4": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 4."
  },
  "q_pda_pre_5": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 5."
  },
  "q_pda_pre_6": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 6."
  },
  "q_pda_pre_7": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 3."
  },
  "q_pda_pre_8": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 6."
  },
  "q_pda_01": {
    "correct_option_index": 3,
    "explanation": "A DataFrame is several Series sharing one index."
  },
  "q_pda_02": {
    "correct_option_index": 3,
    "explanation": "A notebook remembers everything in the order you ran it."
  },
  "q_pda_03": {
    "correct_option_index": 0,
    "explanation": "Non-null count is the number of values that are present."
  },
  "q_pda_04": {
    "correct_option_index": 1,
    "explanation": "Something in the column, such as a currency sign, stopped pandas reading it as numbers."
  },
  "q_pda_05": {
    "correct_option_index": 2,
    "explanation": "value_counts() is the quickest way to spot spelling variations."
  },
  "q_pda_06": {
    "correct_option_index": 0,
    "explanation": "One name in single brackets gives a Series; a list of names gives a DataFrame."
  },
  "q_pda_07": {
    "correct_option_index": 2,
    "explanation": "The comparison makes a True/False mask; the outer brackets keep the True rows."
  },
  "q_pda_08": {
    "correct_option_index": 3,
    "explanation": "Without brackets Python tries to apply & first and raises an error."
  },
  "q_pda_09": {
    "correct_option_index": 0,
    "explanation": "loc includes both ends; iloc stops before the end, like Python lists."
  },
  "q_pda_10": {
    "correct_option_index": 1,
    "explanation": "Use it to find bad values, then fix them so real sales aren’t lost."
  },
  "q_pda_11": {
    "correct_option_index": 3,
    "explanation": "Chained assignment changes a temporary copy, not sales."
  },
  "q_pda_12": {
    "correct_option_index": 2,
    "explanation": "Filters on messy text quietly miss rows, so clean the text first."
  },
  "q_pda_13": {
    "correct_option_index": 0,
    "explanation": "duplicated() only marks the copies; drop_duplicates() removes them."
  },
  "q_pda_14": {
    "correct_option_index": 1,
    "explanation": "Guessing would add made-up sales to the totals."
  },
  "q_pda_15": {
    "correct_option_index": 3,
    "explanation": "Only drop rows where the column you need is missing."
  },
  "q_pda_16": {
    "correct_option_index": 2,
    "explanation": "strip removes the spaces; title fixes the capitals."
  },
  "q_pda_17": {
    "correct_option_index": 0,
    "explanation": "Guessing can mix up day-first and month-first dates."
  },
  "q_pda_18": {
    "correct_option_index": 1,
    "explanation": "Big values can be errors or important real events."
  },
  "q_pda_19": {
    "correct_option_index": 3,
    "explanation": "groupby splits, applies sum and combines one value per branch."
  },
  "q_pda_20": {
    "correct_option_index": 2,
    "explanation": "Named aggregation: new_name=(\"column\", \"function\")."
  },
  "q_pda_21": {
    "correct_option_index": 1,
    "explanation": "Compare like with like, for example per month."
  },
  "q_pda_22": {
    "correct_option_index": 2,
    "explanation": "margins_name lets you change the label."
  },
  "q_pda_23": {
    "correct_option_index": 3,
    "explanation": "normalize=\"index\" makes each row add up to 1 (100%)."
  },
  "q_pda_24": {
    "correct_option_index": 0,
    "explanation": "transform keeps the original number of rows."
  },
  "q_pda_25": {
    "correct_option_index": 1,
    "explanation": "Inner joins can silently drop rows that don’t match."
  },
  "q_pda_26": {
    "correct_option_index": 0,
    "explanation": "pandas stops with an error if the right-hand keys aren’t unique."
  },
  "q_pda_27": {
    "correct_option_index": 3,
    "explanation": "Often a spelling difference between the two files."
  },
  "q_pda_28": {
    "correct_option_index": 2,
    "explanation": "Use concat for files with the same columns, such as one per month."
  },
  "q_pda_29": {
    "correct_option_index": 3,
    "explanation": "\"ME\" means month end."
  },
  "q_pda_30": {
    "correct_option_index": 2,
    "explanation": "Each value is the average of the latest 7 days."
  },
  "q_pda_31": {
    "correct_option_index": 3,
    "explanation": "Lines show change over time."
  },
  "q_pda_32": {
    "correct_option_index": 3,
    "explanation": "Cutting the axis makes small differences look large."
  },
  "q_pda_33": {
    "correct_option_index": 2,
    "explanation": "Draw two charts instead."
  },
  "q_pda_34": {
    "correct_option_index": 1,
    "explanation": "A few large orders pull the mean up."
  },
  "q_pda_35": {
    "correct_option_index": 2,
    "explanation": "Use it with dpi=200 for sharp images."
  },
  "q_pda_36": {
    "correct_option_index": 0,
    "explanation": "Personal data is protected by law and company rules."
  }
};

/** Answers for the Python for Data Analysis final test. */
export const PYTHON_DATA_ANALYSIS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "pda_q_01": {
    "correct_option_index": 2,
    "explanation": "Each column of a DataFrame is a Series."
  },
  "pda_q_02": {
    "correct_option_index": 3,
    "explanation": "Notebooks remember cells run out of order."
  },
  "pda_q_03": {
    "correct_option_index": 0,
    "explanation": "info() is the most useful first-look command."
  },
  "pda_q_04": {
    "correct_option_index": 1,
    "explanation": "NaN is a decimal value, so the column becomes float64."
  },
  "pda_q_05": {
    "correct_option_index": 1,
    "explanation": "Use & with each condition in brackets."
  },
  "pda_q_06": {
    "correct_option_index": 1,
    "explanation": "Use it inside square brackets to filter."
  },
  "pda_q_07": {
    "correct_option_index": 2,
    "explanation": "loc uses labels and includes the end."
  },
  "pda_q_08": {
    "correct_option_index": 1,
    "explanation": "Convert text to numbers first."
  },
  "pda_q_09": {
    "correct_option_index": 3,
    "explanation": "Use df.loc[df[\"qty\"] > 5, \"flag\"] = True."
  },
  "pda_q_10": {
    "correct_option_index": 2,
    "explanation": "Useful for finding bad values before fixing them."
  },
  "pda_q_11": {
    "correct_option_index": 1,
    "explanation": "Use it to look at the duplicates side by side."
  },
  "pda_q_12": {
    "correct_option_index": 0,
    "explanation": "Guessing would add made-up sales."
  },
  "pda_q_13": {
    "correct_option_index": 2,
    "explanation": "fillna replaces missing values."
  },
  "pda_q_14": {
    "correct_option_index": 2,
    "explanation": "Check the result with value_counts()."
  },
  "pda_q_15": {
    "correct_option_index": 3,
    "explanation": "03/04/2026 can mean 3 April or 4 March."
  },
  "pda_q_16": {
    "correct_option_index": 3,
    "explanation": "Big values can be errors or important real events."
  },
  "pda_q_17": {
    "correct_option_index": 2,
    "explanation": "Checks catch new problems in next month’s file."
  },
  "pda_q_18": {
    "correct_option_index": 3,
    "explanation": "Split, apply, combine."
  },
  "pda_q_19": {
    "correct_option_index": 0,
    "explanation": "Named aggregation: new_name=(\"column\", \"function\")."
  },
  "pda_q_20": {
    "correct_option_index": 0,
    "explanation": "margins_name changes the label."
  },
  "pda_q_21": {
    "correct_option_index": 2,
    "explanation": "Each row adds up to 100%."
  },
  "pda_q_22": {
    "correct_option_index": 2,
    "explanation": "validate=\"many_to_one\" stops this."
  },
  "pda_q_23": {
    "correct_option_index": 3,
    "explanation": "Left joins never drop left-hand rows."
  },
  "pda_q_24": {
    "correct_option_index": 3,
    "explanation": "concat stacks; merge matches."
  },
  "pda_q_25": {
    "correct_option_index": 0,
    "explanation": "\"ME\" means month end."
  },
  "pda_q_26": {
    "correct_option_index": 1,
    "explanation": "Rolling averages smooth noisy data."
  },
  "pda_q_27": {
    "correct_option_index": 0,
    "explanation": "Bars compare categories; sorting shows the ranking."
  },
  "pda_q_28": {
    "correct_option_index": 1,
    "explanation": "Use two charts instead."
  },
  "pda_q_29": {
    "correct_option_index": 1,
    "explanation": "Call it before plt.show()."
  },
  "pda_q_30": {
    "correct_option_index": 0,
    "explanation": "Code can run and still answer the wrong question."
  }
};
