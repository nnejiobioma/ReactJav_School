import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the SQL Level 2 quizzes. */
export const SQL_LEVEL2_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_s2_pre_1": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 2."
  },
  "q_s2_pre_2": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 1."
  },
  "q_s2_pre_3": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 2."
  },
  "q_s2_pre_4": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 3."
  },
  "q_s2_pre_5": {
    "correct_option_index": 0,
    "explanation": "Covered in Module 4."
  },
  "q_s2_pre_6": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 5."
  },
  "q_s2_pre_7": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 6."
  },
  "q_s2_pre_8": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 6."
  },
  "q_s2_01": {
    "correct_option_index": 1,
    "explanation": "Filter totals with HAVING, which runs after GROUP BY."
  },
  "q_s2_02": {
    "correct_option_index": 3,
    "explanation": "Know the grain: use COUNT(DISTINCT o.order_id) for orders."
  },
  "q_s2_03": {
    "correct_option_index": 2,
    "explanation": "= NULL is never true; NULL means unknown."
  },
  "q_s2_04": {
    "correct_option_index": 1,
    "explanation": "NULLIF makes division safe."
  },
  "q_s2_05": {
    "correct_option_index": 3,
    "explanation": "Use NOT EXISTS, or remove NULLs from the list."
  },
  "q_s2_06": {
    "correct_option_index": 0,
    "explanation": "A WHERE filter on the right table turns the LEFT JOIN into an inner join."
  },
  "q_s2_07": {
    "correct_option_index": 0,
    "explanation": "That is conditional aggregation."
  },
  "q_s2_08": {
    "correct_option_index": 2,
    "explanation": "Whole numbers divided give whole numbers in SQLite and SQL Server."
  },
  "q_s2_09": {
    "correct_option_index": 2,
    "explanation": "Windows add a column; GROUP BY collapses rows."
  },
  "q_s2_10": {
    "correct_option_index": 2,
    "explanation": "Each row only sees its own partition."
  },
  "q_s2_11": {
    "correct_option_index": 3,
    "explanation": "RANK skips after a tie: 1, 2, 3, 3, 5."
  },
  "q_s2_12": {
    "correct_option_index": 0,
    "explanation": "Rank inside, filter outside."
  },
  "q_s2_13": {
    "correct_option_index": 0,
    "explanation": "ORDER BY inside OVER makes the sum cumulative."
  },
  "q_s2_14": {
    "correct_option_index": 1,
    "explanation": "This row and the two before it."
  },
  "q_s2_15": {
    "correct_option_index": 3,
    "explanation": "Leave it NULL; 0 would claim no growth."
  },
  "q_s2_16": {
    "correct_option_index": 1,
    "explanation": "The third argument is the default when there is no previous row."
  },
  "q_s2_17": {
    "correct_option_index": 0,
    "explanation": "Each copy needs its own alias."
  },
  "q_s2_18": {
    "correct_option_index": 3,
    "explanation": "An inner join would drop rows with no manager."
  },
  "q_s2_19": {
    "correct_option_index": 1,
    "explanation": "That is an anti-join."
  },
  "q_s2_20": {
    "correct_option_index": 0,
    "explanation": "It silently inflates totals."
  },
  "q_s2_21": {
    "correct_option_index": 2,
    "explanation": "One row per key on each side means no multiplying."
  },
  "q_s2_22": {
    "correct_option_index": 1,
    "explanation": "UNION ALL is faster when you do not need to remove repeats."
  },
  "q_s2_23": {
    "correct_option_index": 2,
    "explanation": "EXCEPT keeps rows only in the first result."
  },
  "q_s2_24": {
    "correct_option_index": 3,
    "explanation": "Build every combination first, then fill in the facts."
  },
  "q_s2_25": {
    "correct_option_index": 2,
    "explanation": "Readable, testable steps with a clear grain."
  },
  "q_s2_26": {
    "correct_option_index": 0,
    "explanation": "The anchor starts; the recursive part repeats."
  },
  "q_s2_27": {
    "correct_option_index": 3,
    "explanation": "Always include a stopping condition."
  },
  "q_s2_28": {
    "correct_option_index": 1,
    "explanation": "The recursive part builds on the previous rows."
  },
  "q_s2_29": {
    "correct_option_index": 0,
    "explanation": "Compare cohorts to see retention over time."
  },
  "q_s2_30": {
    "correct_option_index": 1,
    "explanation": "(8 + 2) / 3 = 10 / 3 = 3 with integer division: Q3."
  },
  "q_s2_31": {
    "correct_option_index": 2,
    "explanation": "Three ways to score customers."
  },
  "q_s2_32": {
    "correct_option_index": 3,
    "explanation": "Repeatable results make checking possible."
  },
  "q_s2_33": {
    "correct_option_index": 3,
    "explanation": "For example, orders.customer_id must match a real customer."
  },
  "q_s2_34": {
    "correct_option_index": 1,
    "explanation": "SQLite enforces them only when switched on for the connection."
  },
  "q_s2_35": {
    "correct_option_index": 1,
    "explanation": "CHECK enforces a rule."
  },
  "q_s2_36": {
    "correct_option_index": 0,
    "explanation": "It prevents copies drifting out of step."
  },
  "q_s2_37": {
    "correct_option_index": 2,
    "explanation": "A deliberate exception to normalisation."
  },
  "q_s2_38": {
    "correct_option_index": 2,
    "explanation": "It runs the query each time it is used."
  },
  "q_s2_39": {
    "correct_option_index": 3,
    "explanation": "SCAN reads every row."
  },
  "q_s2_40": {
    "correct_option_index": 0,
    "explanation": "Functions on the column usually hide it from the index."
  },
  "q_s2_41": {
    "correct_option_index": 0,
    "explanation": "COMMIT keeps; ROLLBACK undoes."
  },
  "q_s2_42": {
    "correct_option_index": 3,
    "explanation": "All or nothing."
  },
  "q_s2_43": {
    "correct_option_index": 0,
    "explanation": "SELECT first, then BEGIN."
  },
  "q_s2_44": {
    "correct_option_index": 2,
    "explanation": "excluded.on_hand is the new value."
  },
  "q_s2_45": {
    "correct_option_index": 1,
    "explanation": "MySQL uses ON DUPLICATE KEY UPDATE."
  },
  "q_s2_46": {
    "correct_option_index": 3,
    "explanation": "Input is passed as data, never as SQL."
  },
  "q_s2_47": {
    "correct_option_index": 2,
    "explanation": "Least privilege limits the damage from mistakes."
  },
  "q_s2_48": {
    "correct_option_index": 1,
    "explanation": "Then read and test the query yourself."
  }
};

/** Answers for the SQL Level 2 final test. */
export const SQL_LEVEL2_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "s2_q_01": {
    "correct_option_index": 0,
    "explanation": "SELECT runs after grouping."
  },
  "s2_q_02": {
    "correct_option_index": 3,
    "explanation": "Use COUNT(DISTINCT o.order_id)."
  },
  "s2_q_03": {
    "correct_option_index": 3,
    "explanation": "Anything combined with unknown is unknown."
  },
  "s2_q_04": {
    "correct_option_index": 3,
    "explanation": "COALESCE returns the first non-NULL value."
  },
  "s2_q_05": {
    "correct_option_index": 3,
    "explanation": "NOT IN fails when the list contains a NULL."
  },
  "s2_q_06": {
    "correct_option_index": 2,
    "explanation": "Conditional aggregation."
  },
  "s2_q_07": {
    "correct_option_index": 1,
    "explanation": "Ties share a rank with no gap."
  },
  "s2_q_08": {
    "correct_option_index": 1,
    "explanation": "Useful for share of total."
  },
  "s2_q_09": {
    "correct_option_index": 2,
    "explanation": "Rank in a CTE, filter outside."
  },
  "s2_q_10": {
    "correct_option_index": 1,
    "explanation": "Quartiles."
  },
  "s2_q_11": {
    "correct_option_index": 0,
    "explanation": "ORDER BY in OVER makes it cumulative."
  },
  "s2_q_12": {
    "correct_option_index": 1,
    "explanation": "RANGE groups tied ORDER BY values together."
  },
  "s2_q_13": {
    "correct_option_index": 1,
    "explanation": "LEAD looks forward; LAG looks back."
  },
  "s2_q_14": {
    "correct_option_index": 0,
    "explanation": "Use LAG for previous."
  },
  "s2_q_15": {
    "correct_option_index": 2,
    "explanation": "staff AS e JOIN staff AS m."
  },
  "s2_q_16": {
    "correct_option_index": 0,
    "explanation": "A semi-join does not duplicate rows."
  },
  "s2_q_17": {
    "correct_option_index": 3,
    "explanation": "Aggregate each separately first."
  },
  "s2_q_18": {
    "correct_option_index": 1,
    "explanation": "UNION removes duplicates."
  },
  "s2_q_19": {
    "correct_option_index": 2,
    "explanation": "Called MINUS in Oracle."
  },
  "s2_q_20": {
    "correct_option_index": 2,
    "explanation": "Rows multiply: 4 × 12."
  },
  "s2_q_21": {
    "correct_option_index": 3,
    "explanation": "Such as WHERE month_start < '2026-12-01'."
  },
  "s2_q_22": {
    "correct_option_index": 1,
    "explanation": "Count only completed orders."
  },
  "s2_q_23": {
    "correct_option_index": 1,
    "explanation": "UNIQUE forbids repeats."
  },
  "s2_q_24": {
    "correct_option_index": 0,
    "explanation": "order_items links orders and books."
  },
  "s2_q_25": {
    "correct_option_index": 2,
    "explanation": "Every index must be kept up to date."
  },
  "s2_q_26": {
    "correct_option_index": 0,
    "explanation": "PostgreSQL uses EXPLAIN."
  },
  "s2_q_27": {
    "correct_option_index": 2,
    "explanation": "ROLLBACK undoes."
  },
  "s2_q_28": {
    "correct_option_index": 2,
    "explanation": "That is an upsert."
  },
  "s2_q_29": {
    "correct_option_index": 3,
    "explanation": "It makes the condition always true. Use placeholders."
  },
  "s2_q_30": {
    "correct_option_index": 0,
    "explanation": "You are responsible for the answer."
  }
};
