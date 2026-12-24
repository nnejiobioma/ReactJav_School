import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the SQL for Beginners quizzes. */
export const SQL_BEGINNERS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_sqb_pre_1": {
    "correct_option_index": 2,
    "explanation": "SQL is the language for reading and changing data in databases. Covered in Module 1."
  },
  "q_sqb_pre_2": {
    "correct_option_index": 2,
    "explanation": "Each row is one record; each column is one type of information. Covered in Module 1."
  },
  "q_sqb_pre_3": {
    "correct_option_index": 1,
    "explanation": "WHERE filters rows. Covered in Module 2."
  },
  "q_sqb_pre_4": {
    "correct_option_index": 3,
    "explanation": "NULL means \"no value known\", which is different from 0 or an empty text. Covered in Module 2."
  },
  "q_sqb_pre_5": {
    "correct_option_index": 0,
    "explanation": "GROUP BY makes one group per branch, and SUM adds up each group. Covered in Module 3."
  },
  "q_sqb_pre_6": {
    "correct_option_index": 3,
    "explanation": "A join matches rows across tables using a shared column. Covered in Module 4."
  },
  "q_sqb_pre_7": {
    "correct_option_index": 0,
    "explanation": "AI can write queries that run but answer the wrong question. Covered in Module 6."
  },
  "q_sqb_pre_8": {
    "correct_option_index": 1,
    "explanation": "Always preview the rows a change will affect. Covered in Module 6."
  },
  "q_sqb_01": {
    "correct_option_index": 3,
    "explanation": "A primary key uniquely identifies each row, like customer_id, and is never empty."
  },
  "q_sqb_02": {
    "correct_option_index": 1,
    "explanation": "A foreign key points to the primary key of another table, linking the two."
  },
  "q_sqb_03": {
    "correct_option_index": 0,
    "explanation": "Storing each fact once avoids copies that disagree with each other."
  },
  "q_sqb_04": {
    "correct_option_index": 1,
    "explanation": "An alias renames the column in the results only; the table is unchanged."
  },
  "q_sqb_05": {
    "correct_option_index": 2,
    "explanation": "Dividing two whole numbers gives a whole number in SQLite; making one a decimal gives a decimal answer."
  },
  "q_sqb_06": {
    "correct_option_index": 2,
    "explanation": "NULL means unknown, so = NULL is never true. IS NULL checks for missing values."
  },
  "q_sqb_07": {
    "correct_option_index": 0,
    "explanation": "BETWEEN includes both of its end values."
  },
  "q_sqb_08": {
    "correct_option_index": 3,
    "explanation": "SQL does AND before OR, so brackets are needed to apply the price limit to both genres."
  },
  "q_sqb_09": {
    "correct_option_index": 0,
    "explanation": "Row order is not guaranteed unless you ask for it."
  },
  "q_sqb_10": {
    "correct_option_index": 1,
    "explanation": "Without ELSE, unmatched rows get NULL."
  },
  "q_sqb_11": {
    "correct_option_index": 1,
    "explanation": "COUNT(column) skips NULLs. COUNT(*) counts every row; COUNT(DISTINCT email) counts different values."
  },
  "q_sqb_12": {
    "correct_option_index": 2,
    "explanation": "GROUP BY genre makes one group per genre, and COUNT(*) counts each group."
  },
  "q_sqb_13": {
    "correct_option_index": 0,
    "explanation": "Each SELECT column must be grouped or aggregated. Some databases refuse; others pick a title without warning."
  },
  "q_sqb_14": {
    "correct_option_index": 3,
    "explanation": "HAVING filters groups after they are counted; WHERE cannot use aggregates."
  },
  "q_sqb_15": {
    "correct_option_index": 3,
    "explanation": "Aggregate functions skip NULLs. If missing should mean zero, the average will be higher than expected."
  },
  "q_sqb_16": {
    "correct_option_index": 3,
    "explanation": "INNER JOIN keeps rows with a match in both tables."
  },
  "q_sqb_17": {
    "correct_option_index": 0,
    "explanation": "LEFT JOIN keeps every row from the table written first, here customers."
  },
  "q_sqb_18": {
    "correct_option_index": 2,
    "explanation": "8 customers times 12 orders is 96: a sign of a missing ON condition."
  },
  "q_sqb_19": {
    "correct_option_index": 0,
    "explanation": "Each order appears once per line after the join; COUNT(DISTINCT order_id) counts each order once."
  },
  "q_sqb_20": {
    "correct_option_index": 1,
    "explanation": "Put conditions on the right-hand table in the ON clause to keep unmatched rows."
  },
  "q_sqb_21": {
    "correct_option_index": 2,
    "explanation": "The subquery returns the average; the outer query keeps books above it."
  },
  "q_sqb_22": {
    "correct_option_index": 2,
    "explanation": "CTEs make multi-step queries easier to read, test and fix."
  },
  "q_sqb_23": {
    "correct_option_index": 0,
    "explanation": "ISO dates (YYYY-MM-DD) sort in time order; day-first or month-first text does not."
  },
  "q_sqb_24": {
    "correct_option_index": 1,
    "explanation": "Different spellings form different groups until the text is cleaned."
  },
  "q_sqb_25": {
    "correct_option_index": 3,
    "explanation": "Window functions add a calculated column without collapsing rows."
  },
  "q_sqb_26": {
    "correct_option_index": 2,
    "explanation": "Without WHERE, UPDATE and DELETE affect every row."
  },
  "q_sqb_27": {
    "correct_option_index": 3,
    "explanation": "ROLLBACK cancels the transaction’s changes; COMMIT makes them permanent."
  },
  "q_sqb_28": {
    "correct_option_index": 2,
    "explanation": "AI needs the schema and question, never real personal data or passwords."
  },
  "q_sqb_29": {
    "correct_option_index": 0,
    "explanation": "Queries can run perfectly and still answer the wrong question."
  },
  "q_sqb_30": {
    "correct_option_index": 1,
    "explanation": "Parameterised queries make sure input is only ever treated as a value."
  }
};

/** Answers for the SQL for Beginners final test. */
export const SQL_BEGINNERS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "sqb_q_01": {
    "correct_option_index": 1,
    "explanation": "Each row is one record; each column is one kind of information."
  },
  "sqb_q_02": {
    "correct_option_index": 1,
    "explanation": "A primary key must be unique and not NULL so it identifies each row."
  },
  "sqb_q_03": {
    "correct_option_index": 0,
    "explanation": "A foreign key refers to the primary key of another table."
  },
  "sqb_q_04": {
    "correct_option_index": 1,
    "explanation": "SELECT lists the columns, then FROM names the table."
  },
  "sqb_q_05": {
    "correct_option_index": 2,
    "explanation": "SELECT reads data; calculations and aliases appear only in the results."
  },
  "sqb_q_06": {
    "correct_option_index": 3,
    "explanation": "<> means \"not equal to\"; text values need single quotes."
  },
  "sqb_q_07": {
    "correct_option_index": 0,
    "explanation": "% matches any characters, so %Garden% means \"contains Garden\"."
  },
  "sqb_q_08": {
    "correct_option_index": 0,
    "explanation": "Use IS NULL to find missing values."
  },
  "sqb_q_09": {
    "correct_option_index": 3,
    "explanation": "AND is evaluated before OR, so brackets are needed around the OR part."
  },
  "sqb_q_10": {
    "correct_option_index": 3,
    "explanation": "Without ORDER BY, row order is not guaranteed."
  },
  "sqb_q_11": {
    "correct_option_index": 2,
    "explanation": "DISTINCT removes duplicate rows from the results."
  },
  "sqb_q_12": {
    "correct_option_index": 0,
    "explanation": "CASE checks each WHEN in order and stops at the first true one."
  },
  "sqb_q_13": {
    "correct_option_index": 1,
    "explanation": "COUNT(column) counts rows where the column is not NULL."
  },
  "sqb_q_14": {
    "correct_option_index": 1,
    "explanation": "GROUP BY book_id makes one group per book and SUM adds each group’s quantities."
  },
  "sqb_q_15": {
    "correct_option_index": 0,
    "explanation": "Otherwise there is no single value to show for each group."
  },
  "sqb_q_16": {
    "correct_option_index": 3,
    "explanation": "HAVING filters groups after aggregation; WHERE cannot use aggregates."
  },
  "sqb_q_17": {
    "correct_option_index": 3,
    "explanation": "Clauses must be written in this order."
  },
  "sqb_q_18": {
    "correct_option_index": 3,
    "explanation": "INNER JOIN keeps matches only."
  },
  "sqb_q_19": {
    "correct_option_index": 0,
    "explanation": "LEFT JOIN keeps every customer; IS NULL picks those with no matching order."
  },
  "sqb_q_20": {
    "correct_option_index": 3,
    "explanation": "A missing or wrong ON condition pairs every row with every row."
  },
  "sqb_q_21": {
    "correct_option_index": 0,
    "explanation": "Each order appears once per line, so count distinct order IDs."
  },
  "sqb_q_22": {
    "correct_option_index": 2,
    "explanation": "Unmatched rows have a NULL order_id, which COUNT(column) skips."
  },
  "sqb_q_23": {
    "correct_option_index": 1,
    "explanation": "Shared column names must be qualified with the table or its alias."
  },
  "sqb_q_24": {
    "correct_option_index": 2,
    "explanation": "CTEs make multi-step queries readable and testable."
  },
  "sqb_q_25": {
    "correct_option_index": 1,
    "explanation": "Prefer LEFT JOIN ... IS NULL for missing matches."
  },
  "sqb_q_26": {
    "correct_option_index": 2,
    "explanation": "ISO dates sort in time order and mean the same everywhere."
  },
  "sqb_q_27": {
    "correct_option_index": 0,
    "explanation": "Window functions add a column without collapsing rows."
  },
  "sqb_q_28": {
    "correct_option_index": 3,
    "explanation": "Preview the exact rows with the same WHERE, then use a transaction."
  },
  "sqb_q_29": {
    "correct_option_index": 2,
    "explanation": "Queries can run and still answer the wrong question."
  },
  "sqb_q_30": {
    "correct_option_index": 2,
    "explanation": "Input sent as a parameter is only ever treated as a value."
  }
};
