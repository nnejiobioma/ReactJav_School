import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Data Analysis guide (track id
 * data-analysis: spreadsheets, SQL, pandas, charts, reports), keyed by lesson
 * number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const MS = 'https://support.microsoft.com/en-us/excel';
const PD = 'https://pandas.pydata.org/docs';
const SQLBOLT = 'https://sqlbolt.com/lesson';

const OWID = s('Our World in Data', 'https://ourworldindata.org/', 'Free, well-documented data sets on health, economy, energy and more. Good practice data.');
const WB = s('World Bank Open Data', 'https://data.worldbank.org/', 'Free country data, including African economies, downloadable as CSV.');
const SQLITE_ONLINE = s('SQL Online IDE', 'https://sqliteonline.com/', 'Run SQL in the browser with no installation.');
const TEN_MIN = s('10 minutes to pandas (official)', `${PD}/user_guide/10min.html`, 'A fast tour of pandas.');
const COLAB = s('Google Colab', 'https://colab.research.google.com/', 'Free notebooks in the browser with pandas and matplotlib ready to use.');
const DATA_TO_VIZ = s('From Data to Viz', 'https://www.data-to-viz.com/', 'A decision tree for choosing the right chart, with common pitfalls.');
const SWD = s('Storytelling with Data', 'https://www.storytellingwithdata.com/', 'Practical advice on clear charts and data stories.');

export const DATA_ANALYSIS_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Good analysis starts with a question, not the data: “Which region’s sales grew fastest this year?” is answerable; “look at the sales data” is not. Turn the learner’s interest into two or three specific questions.',
      'Explore the data set first: what does each row represent, what are the columns, how many rows are there, and where did the data come from? Note anything that looks odd.',
    ],
    keyTerms: [
      { term: 'Data set', meaning: 'A collection of data, often a table.' },
      { term: 'Row / record', meaning: 'One item, such as one order.' },
      { term: 'Column / field', meaning: 'One kind of information, such as date or amount.' },
    ],
    misconceptions: [{ idea: 'More data always gives better answers.', correction: 'Relevant, clean data and a clear question matter more than size.' }],
    questions: ['What does one row represent?', 'Which question can this data answer?'],
    sources: [OWID, WB, s('Overview of formulas in Excel (Microsoft)', `${MS}/get-started/overview-of-formulas-in-excel`, 'Spreadsheet basics for beginners.')],
  },
  2: {
    notes: [
      'Messy data is normal: blanks, duplicates, extra spaces, inconsistent text (“Lagos”, “lagos ”, “LAGOS”), numbers stored as text and dates in mixed formats. Each can quietly break totals and counts.',
      'Clean on a copy, record each change (a cleaning log), and decide carefully what to do with blanks: leave, fill or remove, depending on the question.',
    ],
    keyTerms: [
      { term: 'Duplicate', meaning: 'The same record appearing more than once.' },
      { term: 'Missing value', meaning: 'A blank where data should be.' },
      { term: 'Data type', meaning: 'Whether a value is text, a number or a date.' },
    ],
    misconceptions: [{ idea: 'Deleting rows with blanks is always safe.', correction: 'It can bias results; think about why data is missing.' }],
    questions: ['How many ways is this city spelled?', 'What should we do with blank amounts?'],
    sources: [s('Top ten ways to clean your data (Microsoft)', `${MS}/top-ten-ways-to-clean-your-data`, 'Practical Excel cleaning techniques.'), s('FILTER function (Google Sheets)', 'https://support.google.com/docs/answer/3093197', 'Filtering rows in Google Sheets.'), OWID],
  },
  3: {
    notes: [
      'SUMIFS and COUNTIFS add or count rows that meet conditions; AVERAGE finds the mean; XLOOKUP finds a value in one table and returns a matching value from another, with a fallback if not found.',
      'Formatting data as a table and using structured references (Sales[Amount]) makes formulas easier to read and update as rows are added.',
    ],
    keyTerms: [
      { term: 'SUMIFS / COUNTIFS', meaning: 'Sum or count rows that meet one or more conditions.' },
      { term: 'XLOOKUP', meaning: 'Looks up a value and returns a matching value from another column.' },
      { term: 'Structured reference', meaning: 'Referring to table columns by name, such as Sales[Amount].' },
    ],
    walkthrough: ['Format the data as a table named Sales.', 'Write the SUMIFS from the example and check one total by filtering by hand.', 'Write the COUNTIFS for late orders.', 'Use XLOOKUP to bring product names in from a second table.'],
    misconceptions: [{ idea: 'A formula that returns a number must be right.', correction: 'Check against a manual filter for one case.' }],
    questions: ['How can we check this total?', 'What does XLOOKUP return when the ID is missing?'],
    sources: [s('SUMIFS function (Microsoft)', `${MS}/functions/sumifs-function`, 'Official reference.'), s('COUNTIFS function (Microsoft)', `${MS}/functions/countifs-function`, 'Official reference.'), s('XLOOKUP function (Microsoft)', `${MS}/functions/xlookup-function`, 'Official reference with examples.')],
  },
  4: {
    notes: ['Pivot tables summarise data by group without formulas: drag fields into rows, columns and values (sum, count, average). Filters and slicers narrow the view.', 'Refresh the pivot after the source data changes.'],
    keyTerms: [{ term: 'Pivot table', meaning: 'A tool that summarises data by category.' }, { term: 'Aggregation', meaning: 'Combining values, such as sum or average.' }],
    misconceptions: [{ idea: 'Pivot tables update automatically.', correction: 'Usually you must refresh them after data changes.' }],
    questions: ['Should this value be a sum or a count?', 'What does each cell represent?'],
    sources: [s('Create a PivotTable (Microsoft)', `${MS}/get-started/create-a-pivottable-to-analyze-worksheet-data`, 'Step-by-step in Excel.'), s('Create and use pivot tables (Google Sheets)', 'https://support.google.com/docs/answer/1272900', 'The same in Google Sheets.'), WB],
  },
  5: {
    notes: ['Choose the chart for the question: bar for comparing categories, line for change over time, scatter for relationships, histogram for distributions. Avoid 3D effects and crowded pie charts.', 'Give every chart a title that states the finding (“North grew fastest in 2026”), labelled axes and units.'],
    keyTerms: [{ term: 'Bar chart', meaning: 'Compares amounts across categories.' }, { term: 'Line chart', meaning: 'Shows change over time.' }, { term: 'Axis', meaning: 'The scale along the side or bottom of a chart.' }],
    misconceptions: [{ idea: 'Bar charts can start at any value.', correction: 'Bar axes should start at zero, or differences look bigger than they are.' }],
    questions: ['What question does this chart answer?', 'Does the title say the finding?'],
    sources: [s('Create a chart (Microsoft)', `${MS}/get-started/create-a-chart-from-start-to-finish`, 'Charts in Excel.'), s('Types of charts in Google Sheets', 'https://support.google.com/docs/answer/190718', 'Chart types and when to use them.'), DATA_TO_VIZ],
  },
  6: {
    notes: ['Finish and present the analysed spreadsheet: the questions, how the data was cleaned, the key numbers and charts, and the limits of the data.'],
    keyTerms: [{ term: 'Limitation', meaning: 'Something that reduces how far results can be trusted.' }],
    misconceptions: [{ idea: 'Presenting means showing every table.', correction: 'Show the few results that answer the questions.' }],
    questions: ['What is the main finding?', 'What can this data not tell us?'],
    sources: [SWD, DATA_TO_VIZ, OWID],
  },
  7: {
    notes: ['A relational database stores data in tables. SQL asks questions of it: SELECT columns FROM table, with LIMIT to see only a few rows. SELECT * returns every column, which is fine for exploring but not for final queries.', 'SQLite is a small database ideal for learning; browser tools let learners practise with no installation.'],
    keyTerms: [{ term: 'SQL', meaning: 'Structured Query Language, used to query databases.' }, { term: 'Query', meaning: 'A question written in SQL.' }, { term: 'Table', meaning: 'Rows and columns of data in a database.' }],
    misconceptions: [{ idea: 'SQL changes the data when you SELECT.', correction: 'SELECT only reads data.' }],
    questions: ['Which columns do we need?', 'What does LIMIT 5 do?'],
    sources: [s('SQLBolt lesson 1: SELECT', `${SQLBOLT}/select_queries_introduction`, 'Interactive first lesson.'), SQLITE_ONLINE, s('SQL tutorial (W3Schools)', 'https://www.w3schools.com/sql/', 'Quick reference with try-it examples.')],
  },
  8: {
    notes: ['WHERE filters rows; AND requires both conditions; OR either. Use brackets when mixing AND and OR. ORDER BY sorts (DESC for largest first). LIKE matches patterns: % means any characters.', 'Text values go in single quotes; numbers do not.'],
    keyTerms: [{ term: 'WHERE', meaning: 'Keeps only rows that meet a condition.' }, { term: 'ORDER BY', meaning: 'Sorts the results.' }, { term: 'LIKE', meaning: 'Matches text patterns using %.' }],
    misconceptions: [{ idea: 'AND and OR can be mixed without brackets.', correction: 'AND is evaluated first; use brackets to be clear.' }],
    questions: ['Which rows will this WHERE keep?', 'How do we find names starting with “A”?'],
    sources: [s('SQLBolt lesson 2: constraints', `${SQLBOLT}/select_queries_with_constraints`, 'Interactive WHERE practice.'), s('SQL LIKE (W3Schools)', 'https://www.w3schools.com/sql/sql_like.asp', 'Pattern matching examples.'), SQLITE_ONLINE],
  },
  9: {
    notes: ['Aggregate functions (COUNT, SUM, AVG, MIN, MAX) summarise rows. GROUP BY gives one result per group. WHERE filters rows before grouping; HAVING filters groups after.', 'Every column in SELECT must be grouped or aggregated.'],
    keyTerms: [{ term: 'Aggregate', meaning: 'A function that summarises many rows into one value.' }, { term: 'GROUP BY', meaning: 'Splits rows into groups for aggregation.' }, { term: 'HAVING', meaning: 'Filters groups after aggregation.' }],
    walkthrough: ['Run COUNT(*) on the whole table.', 'Add GROUP BY region and show one row per region.', 'Add the WHERE date filter and explain it runs first.', 'Add HAVING COUNT(*) > 10 and explain it filters groups.'],
    misconceptions: [{ idea: 'WHERE and HAVING are the same.', correction: 'WHERE filters rows before grouping; HAVING filters groups after.' }],
    questions: ['Why can we not use WHERE COUNT(*) > 10?', 'What does each output row represent?'],
    sources: [s('SQLBolt lesson 10: aggregates', `${SQLBOLT}/select_queries_with_aggregates`, 'Interactive practice.'), s('SQL GROUP BY (W3Schools)', 'https://www.w3schools.com/sql/sql_groupby.asp', 'Examples.'), s('SQLBolt lesson 12: order of execution', `${SQLBOLT}/select_queries_order_of_execution`, 'Why WHERE runs before GROUP BY.')],
  },
  10: {
    notes: ['JOIN combines tables on a matching column (usually an id). INNER JOIN keeps only matching rows; LEFT JOIN keeps every row from the left table, with blanks where there is no match.', 'Check row counts before and after a join: unexpected increases often mean duplicate keys.'],
    keyTerms: [{ term: 'JOIN', meaning: 'Combines rows from two tables using a shared column.' }, { term: 'Key', meaning: 'A column that identifies rows, used to link tables.' }],
    misconceptions: [{ idea: 'A join never changes the number of rows.', correction: 'Duplicates in the key can multiply rows; check counts.' }],
    questions: ['Should this be INNER or LEFT JOIN?', 'Did the row count change? Why?'],
    sources: [s('SQLBolt lesson 6: joins', `${SQLBOLT}/select_queries_with_joins`, 'Interactive join practice.'), s('SQL joins (W3Schools)', 'https://www.w3schools.com/sql/sql_join.asp', 'Visual explanation of join types.'), SQLITE_ONLINE],
  },
  11: {
    notes: ['Finish a set of SQL queries that answer real questions. For each: the question, the query, the result and one sentence of interpretation. Check results with a second method where possible.'],
    keyTerms: [{ term: 'Interpretation', meaning: 'Explaining what a result means.' }],
    misconceptions: [{ idea: 'The query result is the answer.', correction: 'The answer is the interpretation in plain words.' }],
    questions: ['What does this result mean for the business?', 'How did you check it?'],
    sources: [SQLITE_ONLINE, s('SQL tutorial (W3Schools)', 'https://www.w3schools.com/sql/', 'Reference.'), s('SQLBolt', 'https://sqlbolt.com/', 'Review lessons.')],
  },
  12: {
    notes: ['A notebook (Jupyter or Colab) mixes code, results and notes in cells, which suits analysis. Run cells in order; restarting and running all checks that the notebook works from top to bottom.', 'Review Python basics: variables, lists, functions and f-strings.'],
    keyTerms: [{ term: 'Notebook', meaning: 'A document with runnable code cells and notes.' }, { term: 'Cell', meaning: 'One block of code or text in a notebook.' }, { term: 'Kernel', meaning: 'The process running the notebook’s code.' }],
    misconceptions: [{ idea: 'Cells run top to bottom automatically.', correction: 'They run in the order you click; use Restart and Run All to check.' }],
    questions: ['What happens if we run this cell before the one above?', 'Does the notebook work after Restart and Run All?'],
    sources: [COLAB, s('Try Jupyter', 'https://jupyter.org/try', 'Run Jupyter in the browser.'), s('The Python Tutorial (official)', 'https://docs.python.org/3/tutorial/index.html', 'Python basics refresher.')],
  },
  13: {
    notes: ['pandas loads tables into DataFrames. read_csv loads a file; shape gives rows and columns; info shows types and missing values; describe summarises numbers; value_counts counts categories.', 'Always look at the data (head) before analysing it.'],
    keyTerms: [{ term: 'DataFrame', meaning: 'A pandas table of rows and columns.' }, { term: 'Series', meaning: 'One column of a DataFrame.' }, { term: 'dtype', meaning: 'The data type of a column.' }],
    walkthrough: ['Load the CSV and print shape.', 'Run info() and point out non-null counts and dtypes.', 'Run describe() and discuss the mean and max.', 'Use value_counts() on a category column.'],
    misconceptions: [{ idea: 'Numbers in a CSV are always read as numbers.', correction: 'Stray text makes pandas read a column as object (text); check info().' }],
    questions: ['How many rows and columns are there?', 'Which columns have missing values?'],
    sources: [s('pandas getting started tutorials', `${PD}/getting_started/intro_tutorials/index.html`, 'Official beginner tutorials.'), TEN_MIN, COLAB],
  },
  14: {
    notes: ['Cleaning in pandas: convert types (pd.to_numeric, pd.to_datetime), handle missing values (isna, fillna, dropna), remove duplicates (drop_duplicates) and tidy text (str.strip, str.lower).', 'Keep cleaning steps in code so they can be rerun and reviewed.'],
    keyTerms: [{ term: 'NaN', meaning: 'pandas’ marker for a missing value.' }, { term: 'drop_duplicates', meaning: 'Removes repeated rows.' }],
    misconceptions: [{ idea: 'fillna(0) is always safe.', correction: 'Filling with 0 can distort averages; choose based on meaning.' }],
    questions: ['Why is this column text, not numbers?', 'Should we fill or drop these blanks?'],
    sources: [s('Working with missing data (pandas)', `${PD}/user_guide/missing_data.html`, 'Official guide.'), TEN_MIN, COLAB],
  },
  15: {
    notes: ['groupby splits data into groups, applies a calculation and combines the results: df.groupby("region")["amount"].agg(["count", "mean"]). merge joins DataFrames on a key, like SQL JOIN.', 'Check row counts after merges, as with SQL joins.'],
    keyTerms: [{ term: 'groupby', meaning: 'Splits rows into groups for summary calculations.' }, { term: 'agg', meaning: 'Applies one or more summary functions.' }, { term: 'merge', meaning: 'Joins two DataFrames on a key.' }],
    misconceptions: [{ idea: 'merge keeps all rows by default.', correction: 'The default is an inner join; use how="left" to keep all left rows.' }],
    questions: ['Which SQL query does this groupby match?', 'Did the merge change the row count?'],
    sources: [s('Group by (pandas)', `${PD}/user_guide/groupby.html`, 'Official guide.'), s('Merge, join and concatenate (pandas)', `${PD}/user_guide/merging.html`, 'Official guide.'), TEN_MIN],
  },
  16: {
    notes: ['Convert dates with pd.to_datetime, then extract parts (dt.month, dt.year) or resample by period (monthly totals). Line charts show trends; compare like with like (the same months year on year).', 'Watch for seasonality and incomplete final periods.'],
    keyTerms: [{ term: 'Time series', meaning: 'Data recorded over time.' }, { term: 'Resample', meaning: 'Group data by time period, such as month.' }, { term: 'Seasonality', meaning: 'A pattern that repeats each year or week.' }],
    misconceptions: [{ idea: 'A drop in the last month means sales fell.', correction: 'The last month may be incomplete; check the dates.' }],
    questions: ['Is the last period complete?', 'Is this change seasonal?'],
    sources: [s('Time series (pandas)', `${PD}/user_guide/timeseries.html`, 'Official guide to dates.'), OWID, COLAB],
  },
  17: {
    notes: ['Common traps: correlation is not causation; averages hide spread (check the median and distribution); small samples mislead; Simpson’s paradox (a trend reverses when groups are combined); and double-counting after joins.', 'Check results with a second method and sense-check against what you know.'],
    keyTerms: [{ term: 'Correlation', meaning: 'Two things changing together.' }, { term: 'Causation', meaning: 'One thing causing another.' }, { term: 'Median', meaning: 'The middle value; less affected by extremes than the mean.' }],
    misconceptions: [{ idea: 'If two things rise together, one causes the other.', correction: 'Both may be caused by something else, or it may be chance.' }],
    questions: ['Could something else explain this?', 'Is the sample big enough?'],
    sources: [s('Spurious correlations', 'https://www.tylervigen.com/spurious-correlations', 'Funny examples of correlations that mean nothing.'), s('Simpson’s paradox (Wikipedia)', 'https://en.wikipedia.org/wiki/Simpson%27s_paradox', 'Explanation with examples.'), DATA_TO_VIZ],
  },
  18: {
    notes: ['Pick the chart that fits the question, then remove clutter: unnecessary gridlines, legends that could be direct labels, 3D and heavy colours. Use colour to highlight the key point.'],
    keyTerms: [{ term: 'Chart junk', meaning: 'Decoration that does not help understanding.' }, { term: 'Direct labelling', meaning: 'Labelling lines or bars directly instead of a legend.' }],
    misconceptions: [{ idea: 'More colour makes a chart clearer.', correction: 'Use grey for context and one colour for the point.' }],
    questions: ['What can we remove?', 'Where should the reader look first?'],
    sources: [DATA_TO_VIZ, s('The Data Visualisation Catalogue', 'https://datavizcatalogue.com/', 'Every chart type explained.'), SWD],
  },
  19: {
    notes: ['matplotlib makes charts in Python: create a figure and axes, plot, then set a title, axis labels and units. seaborn builds on it with good defaults for statistical charts.', 'Save charts at a good resolution for the report (savefig with dpi=200).'],
    keyTerms: [{ term: 'Figure / axes', meaning: 'The whole image and the plotting area inside it.' }, { term: 'seaborn', meaning: 'A library that makes statistical charts easier.' }],
    misconceptions: [{ idea: 'Default charts are good enough.', correction: 'Add a clear title, labels and units every time.' }],
    questions: ['Does the chart have units?', 'Would a bar or line chart suit this better?'],
    sources: [s('Pyplot tutorial (matplotlib)', 'https://matplotlib.org/stable/tutorials/pyplot.html', 'Official introduction.'), s('seaborn tutorial', 'https://seaborn.pydata.org/tutorial.html', 'Official user guide.'), DATA_TO_VIZ],
  },
  20: {
    notes: ['A dashboard answers the key questions at a glance: a few headline numbers and two or three charts, with the most important at the top left. Fewer, clearer charts beat many.', 'Tools: a spreadsheet dashboard, Looker Studio, or Streamlit in Python.'],
    keyTerms: [{ term: 'Dashboard', meaning: 'A page of key numbers and charts for monitoring.' }, { term: 'KPI', meaning: 'Key performance indicator: an important number to track.' }],
    misconceptions: [{ idea: 'A dashboard should show everything.', correction: 'It should show what the reader needs to decide or act.' }],
    questions: ['Which three numbers matter most?', 'What should the reader do after looking?'],
    sources: [s('Looker Studio (Google)', 'https://datastudio.google.com/overview', 'Free dashboard tool.'), s('Streamlit docs', 'https://docs.streamlit.io/', 'Python dashboards.'), SWD],
  },
  21: {
    notes: ['Finding the story: what is the single most important finding, why does it matter to the reader, and what should they do? Write it as one sentence before writing the report.'],
    keyTerms: [{ term: 'Key message', meaning: 'The one thing the reader should remember.' }, { term: 'Audience', meaning: 'Who will read the report and what they need.' }],
    misconceptions: [{ idea: 'Show every finding equally.', correction: 'Lead with the most important message.' }],
    questions: ['What is your one-sentence message?', 'What should the reader do next?'],
    sources: [SWD, s('Inverted pyramid writing (Nielsen Norman Group)', 'https://www.nngroup.com/articles/inverted-pyramid/', 'Put the most important information first.'), DATA_TO_VIZ],
  },
  22: {
    notes: ['A short report: summary first, then findings with charts, then method (data source, cleaning, analysis) and limits. Plain language and charts with finding-style titles.'],
    keyTerms: [{ term: 'Method', meaning: 'How the analysis was done.' }, { term: 'Executive summary', meaning: 'A short overview at the start.' }],
    misconceptions: [{ idea: 'Limits weaken the report.', correction: 'Stating limits shows honesty and helps readers trust the results.' }],
    questions: ['Can a busy reader get the point from the first paragraph?', 'What are the limits?'],
    sources: [s('Inverted pyramid writing (Nielsen Norman Group)', 'https://www.nngroup.com/articles/inverted-pyramid/', 'Structuring for busy readers.'), SWD, s('GOV.UK style guide A to Z', 'https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/', 'Plain-English rules.')],
  },
  23: {
    notes: ['Finish the report and prepare a 5–10 minute presentation: message, three key charts, method, limits and recommendation. Rehearse once with the tutor.'],
    keyTerms: [{ term: 'Recommendation', meaning: 'A suggested action based on the findings.' }],
    misconceptions: [{ idea: 'Read the report aloud as the presentation.', correction: 'Present the message and key charts; the report has the detail.' }],
    questions: ['What is your recommendation?', 'Which chart supports it best?'],
    sources: [SWD, DATA_TO_VIZ, OWID],
  },
  24: {
    notes: ['Present the report and agree next steps: more statistics, Power BI or Tableau, more Python, or Applied AI Engineering.'],
    keyTerms: [{ term: 'Data analyst', meaning: 'Someone who turns data into answers and decisions.' }],
    misconceptions: [{ idea: 'Data analysis is only maths.', correction: 'Clear questions, careful checking and clear communication matter as much.' }],
    questions: ['Which skill do you want to deepen next?', 'What data could you analyse at work or school?'],
    sources: [OWID, WB, TEN_MIN],
  },
};
