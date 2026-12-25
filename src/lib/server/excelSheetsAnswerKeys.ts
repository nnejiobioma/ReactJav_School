import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the Excel and Google Sheets quizzes. */
export const EXCEL_SHEETS_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_xls_pre_1": {
    "correct_option_index": 1,
    "explanation": "Formulas always begin with =. Covered in Module 2."
  },
  "q_xls_pre_2": {
    "correct_option_index": 3,
    "explanation": "A cell address is the column letter, then the row number. Covered in Module 1."
  },
  "q_xls_pre_3": {
    "correct_option_index": 3,
    "explanation": "SUM adds numbers; COUNT counts how many there are. Covered in Module 2."
  },
  "q_xls_pre_4": {
    "correct_option_index": 2,
    "explanation": "The $ makes a reference absolute. Covered in Module 2."
  },
  "q_xls_pre_5": {
    "correct_option_index": 0,
    "explanation": "XLOOKUP finds a value in one column and returns the matching value from another. Covered in Module 3."
  },
  "q_xls_pre_6": {
    "correct_option_index": 1,
    "explanation": "Pivot tables group and summarise data without formulas. Covered in Module 4."
  },
  "q_xls_pre_7": {
    "correct_option_index": 2,
    "explanation": "Each error code has a meaning, and #DIV/0! means division by zero. Covered in Module 2."
  },
  "q_xls_pre_8": {
    "correct_option_index": 0,
    "explanation": "AI can write formulas that run but answer the wrong question. Covered in Module 6."
  },
  "q_xls_01": {
    "correct_option_index": 3,
    "explanation": "Cell addresses are the column letter followed by the row number."
  },
  "q_xls_02": {
    "correct_option_index": 0,
    "explanation": "By default numbers sit on the right and text on the left."
  },
  "q_xls_03": {
    "correct_option_index": 2,
    "explanation": "Formatting changes the look, not the stored value."
  },
  "q_xls_04": {
    "correct_option_index": 1,
    "explanation": "Sorting one column separates it from the rest of each row."
  },
  "q_xls_05": {
    "correct_option_index": 3,
    "explanation": "Tidy data is what sorting, filters, pivot tables and charts expect."
  },
  "q_xls_06": {
    "correct_option_index": 0,
    "explanation": "Brackets are worked out first: 5 × 4 = 20. Without brackets, 2+3*4 is 14."
  },
  "q_xls_07": {
    "correct_option_index": 1,
    "explanation": "COUNT counts only numbers; COUNTA counts every non-empty cell."
  },
  "q_xls_08": {
    "correct_option_index": 3,
    "explanation": "The relative part (G2) moves with the row; the absolute part ($J$1) stays fixed."
  },
  "q_xls_09": {
    "correct_option_index": 3,
    "explanation": "#NAME? means the spreadsheet does not recognise a name in the formula."
  },
  "q_xls_10": {
    "correct_option_index": 2,
    "explanation": "Loud errors get fixed; silent ones end up in reports. Always spot-check rows by hand."
  },
  "q_xls_11": {
    "correct_option_index": 2,
    "explanation": "The test is false, so IF returns the third argument."
  },
  "q_xls_12": {
    "correct_option_index": 0,
    "explanation": "AND needs every test to be true. Text must be in quotes, and \"at least\" is written >=."
  },
  "q_xls_13": {
    "correct_option_index": 3,
    "explanation": "IFS stops at the first true test, so put the biggest threshold first."
  },
  "q_xls_14": {
    "correct_option_index": 3,
    "explanation": "The third argument is the return range."
  },
  "q_xls_15": {
    "correct_option_index": 1,
    "explanation": "FALSE forces an exact match. Approximate matching is only for sorted number ranges such as tax bands."
  },
  "q_xls_16": {
    "correct_option_index": 3,
    "explanation": "SUMIFS takes the range to add first, then pairs of criteria range and condition."
  },
  "q_xls_17": {
    "correct_option_index": 1,
    "explanation": "The condition, including its operator, goes in quotes after the range."
  },
  "q_xls_18": {
    "correct_option_index": 0,
    "explanation": "Rows whose branch does not exactly match any name in your summary are left out."
  },
  "q_xls_19": {
    "correct_option_index": 2,
    "explanation": "Rows hold the groups; Values hold the calculation, such as SUM of Total."
  },
  "q_xls_20": {
    "correct_option_index": 2,
    "explanation": "Excel pivot tables keep a snapshot until refreshed; Google Sheets updates automatically."
  },
  "q_xls_21": {
    "correct_option_index": 1,
    "explanation": "TRIM removes the spaces and PROPER capitalises the first letter."
  },
  "q_xls_22": {
    "correct_option_index": 1,
    "explanation": "Hidden spaces make values unequal; LEN or TRIM reveals and fixes them."
  },
  "q_xls_23": {
    "correct_option_index": 0,
    "explanation": "A drop-down list means every entry is chosen from the same exact options."
  },
  "q_xls_24": {
    "correct_option_index": 2,
    "explanation": "Dates are day numbers, so adding 14 moves the date 14 days on."
  },
  "q_xls_25": {
    "correct_option_index": 3,
    "explanation": "Year-month-day is read the same way in every locale."
  },
  "q_xls_26": {
    "correct_option_index": 3,
    "explanation": "Column charts make it easy to compare the lengths of a few categories."
  },
  "q_xls_27": {
    "correct_option_index": 2,
    "explanation": "Locking the column with $ makes every cell in a row check column C, while the row number still moves."
  },
  "q_xls_28": {
    "correct_option_index": 3,
    "explanation": "Give the least access that does the job."
  },
  "q_xls_29": {
    "correct_option_index": 1,
    "explanation": "You can get a working formula without sharing anyone’s personal data."
  },
  "q_xls_30": {
    "correct_option_index": 0,
    "explanation": "A formula can run and still use the wrong range or condition."
  }
};

/** Answers for the Excel and Google Sheets final test. */
export const EXCEL_SHEETS_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "xls_q_01": {
    "correct_option_index": 3,
    "explanation": "A range runs from the first cell to the last, here 3 columns by 3 rows."
  },
  "xls_q_02": {
    "correct_option_index": 0,
    "explanation": "Type plain numbers and add the currency symbol with formatting."
  },
  "xls_q_03": {
    "correct_option_index": 3,
    "explanation": "Always select the whole table before sorting."
  },
  "xls_q_04": {
    "correct_option_index": 1,
    "explanation": "Totals belong in a separate area, not inside the data."
  },
  "xls_q_05": {
    "correct_option_index": 0,
    "explanation": "Multiplication comes before addition: 3 × 4 = 12, plus 2."
  },
  "xls_q_06": {
    "correct_option_index": 0,
    "explanation": "SUM adds all twelve order totals."
  },
  "xls_q_07": {
    "correct_option_index": 3,
    "explanation": "COUNT counts only numbers; use COUNTA for text."
  },
  "xls_q_08": {
    "correct_option_index": 2,
    "explanation": "Relative references move with the row."
  },
  "xls_q_09": {
    "correct_option_index": 0,
    "explanation": "$ before both the column and the row makes the reference fully absolute."
  },
  "xls_q_10": {
    "correct_option_index": 1,
    "explanation": "#REF! means a reference points at a cell that no longer exists."
  },
  "xls_q_11": {
    "correct_option_index": 1,
    "explanation": "Widen the column and the number appears."
  },
  "xls_q_12": {
    "correct_option_index": 0,
    "explanation": "3 is greater than or equal to 3, so the test is true."
  },
  "xls_q_13": {
    "correct_option_index": 2,
    "explanation": "OR is true when any test is true; text values need quotes."
  },
  "xls_q_14": {
    "correct_option_index": 1,
    "explanation": "TRUE always matches, so it acts as the catch-all."
  },
  "xls_q_15": {
    "correct_option_index": 0,
    "explanation": "Add IFERROR only after the formula works, with a helpful message."
  },
  "xls_q_16": {
    "correct_option_index": 2,
    "explanation": "XLOOKUP returns the value from the return range (column C, prices) on the matching row."
  },
  "xls_q_17": {
    "correct_option_index": 3,
    "explanation": "VLOOKUP searches the first column and returns from the column number given."
  },
  "xls_q_18": {
    "correct_option_index": 0,
    "explanation": "Exact matches fail on a single extra space or letter."
  },
  "xls_q_19": {
    "correct_option_index": 3,
    "explanation": "It adds the totals of the four Ikeja orders."
  },
  "xls_q_20": {
    "correct_option_index": 2,
    "explanation": "Each condition is a range followed by its condition, with operators in quotes."
  },
  "xls_q_21": {
    "correct_option_index": 2,
    "explanation": "Join the operator in quotes to the cell with &."
  },
  "xls_q_22": {
    "correct_option_index": 3,
    "explanation": "Values hold the calculation; Product goes in Rows."
  },
  "xls_q_23": {
    "correct_option_index": 3,
    "explanation": "Tables grow with new rows; pivot tables then pick them up on refresh."
  },
  "xls_q_24": {
    "correct_option_index": 3,
    "explanation": "TRIM removes extra spaces, then PROPER capitalises each word."
  },
  "xls_q_25": {
    "correct_option_index": 1,
    "explanation": "Rows are not exact duplicates until they have been cleaned."
  },
  "xls_q_26": {
    "correct_option_index": 2,
    "explanation": "RIGHT returns text; wrap it in VALUE to get a number."
  },
  "xls_q_27": {
    "correct_option_index": 0,
    "explanation": "Dates are day numbers, so adding 14 moves forward 14 days."
  },
  "xls_q_28": {
    "correct_option_index": 1,
    "explanation": "EOMONTH with 0 gives the end of the same month; 1 gives the end of next month."
  },
  "xls_q_29": {
    "correct_option_index": 2,
    "explanation": "Conditional formatting changes how cells look when a rule is true."
  },
  "xls_q_30": {
    "correct_option_index": 1,
    "explanation": "The range misses the last order, and > leaves out exactly 20,000."
  }
};
