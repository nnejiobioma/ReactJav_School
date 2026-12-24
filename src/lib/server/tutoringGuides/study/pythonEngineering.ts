import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Python Programming guide (track id
 * python-engineering), keyed by lesson number. Staff only, like the guides.
 * Every link was checked when it was added (December 2026).
 */

const PY = 'https://docs.python.org/3';
const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });

const TUTORIAL = s('The Python Tutorial (official)', `${PY}/tutorial/index.html`, 'The official beginner tutorial. Good background reading for you; too dense for most young learners.');
const PYTHON_TUTOR = s('Python Tutor', 'https://pythontutor.com/', 'Paste short code and step through it line by line, seeing every variable change. Excellent for showing loops and lists.');
const BUILTINS = `${PY}/builtins/functions.html`;

export const PYTHON_ENGINEERING_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'A program is a list of instructions the computer follows from top to bottom. Python reads a .py file one line at a time and does what each line says. print() is a built-in function: it shows whatever is inside its brackets on the screen.',
      'Text in Python is called a string and must be inside quotes. Without quotes, Python thinks the word is the name of something and stops with an error. The first error a learner meets is a great teaching moment: show that the last line of the message names the problem and the line number points to where it is.',
      'Setting up matters as much as the code. The learner should finish lesson 1 knowing where their folder is, how to open it in VS Code and how to run a file. On Windows, tick “Add python.exe to PATH” in the installer; in VS Code, the Python extension adds the run button.',
    ],
    keyTerms: [
      { term: 'Program', meaning: 'A list of instructions for the computer, saved in a file.' },
      { term: 'Function', meaning: 'A named action you can use, such as print(). The brackets hold what it should work on.' },
      { term: 'String', meaning: 'A piece of text inside quotes, such as "Hello!".' },
      { term: 'Error message', meaning: 'Python’s explanation of what went wrong and on which line.' },
    ],
    walkthrough: [
      'Type print("Hello!") and ask what they think will happen before running it.',
      'Run it, then change the text and run again: they control what appears.',
      'Add two more print lines and point out that Python runs them in order, top to bottom.',
      'Remove one closing quote on purpose, run it, and read the error message together.',
    ],
    misconceptions: [
      { idea: 'Typing code is enough; it runs by itself.', correction: 'Code only runs when you press Run (or type python file.py). Show the run button each time until it is a habit.' },
      { idea: 'An error means I did something bad.', correction: 'Errors are normal and useful: every programmer sees them all day. They tell you exactly where to look.' },
    ],
    questions: ['What do you think will appear on the screen?', 'Which line runs first?', 'What does the error message say is wrong?'],
    sources: [
      s('Using Python on Windows (official)', `${PY}/using/windows.html`, 'Install steps for Windows, including adding Python to PATH.'),
      s('Getting started with Python in VS Code', 'https://code.visualstudio.com/docs/python/python-tutorial', 'Microsoft’s step-by-step set-up: install the extension, choose the interpreter and run a file.'),
      s('print() in the built-in functions list', `${BUILTINS}#print`, 'Official reference for print, including sep and end for later lessons.'),
      TUTORIAL,
    ],
  },
  2: {
    notes: [
      'A variable is a name that refers to a value, like a label on a box. name = "Ada" means “put the text Ada in a box labelled name”. The = sign is not “equals” as in maths; it means “store this value under this name”. Variables can be changed later, which is why they are called variables.',
      'input() pauses the program, waits for the user to type and press Enter, and gives back what they typed as a string. An f-string (a string with f before the quotes) lets you put variables straight into text with curly brackets: f"Hi {name}!". It is the clearest way for beginners to build sentences.',
      'Good variable names make code readable: use lowercase words joined by underscores (favourite_food), start with a letter, and avoid spaces and Python’s own words such as print or input.',
    ],
    keyTerms: [
      { term: 'Variable', meaning: 'A name that stores a value so you can use it later.' },
      { term: 'Assignment', meaning: 'Storing a value in a variable with =.' },
      { term: 'input()', meaning: 'Asks the user to type something and returns it as text.' },
      { term: 'f-string', meaning: 'Text with f before the quotes, where {variable} is replaced by its value.' },
    ],
    walkthrough: [
      'Write name = input("What is your name? ") and run it: the program waits for them.',
      'Print name, then print("name"), and ask why the results differ.',
      'Add a second question and build one sentence with an f-string.',
      'Remove the f and run it, to show why the f matters.',
    ],
    misconceptions: [
      { idea: '= means the two sides are equal.', correction: 'In Python, = stores the right side in the name on the left. Read x = 5 aloud as “x becomes 5”.' },
      { idea: 'print("name") prints the variable.', correction: 'Quotes make it the word itself. Without quotes, Python looks up the variable’s value.' },
    ],
    questions: ['What is stored in the box called name right now?', 'What happens if you forget the f?', 'Why is my_age a better name than x?'],
    sources: [
      s('Variables in Python (Real Python)', 'https://realpython.com/python-variables/', 'Friendly article on variables and naming, with many short examples.'),
      s('Formatted string literals (official tutorial)', `${PY}/tutorial/inputoutput.html#formatted-string-literals`, 'The tutorial’s section on f-strings.'),
      s('Python’s f-strings (Real Python)', 'https://realpython.com/python-f-strings/', 'More f-string tricks, such as rounding numbers inside the brackets.'),
      s('input() in the built-in functions list', `${BUILTINS}#input`, 'Official reference: input always returns a string.'),
    ],
  },
  3: {
    notes: [
      'Python has different types of values. Whole numbers are int, numbers with a decimal point are float, and text is str. The type decides what an operation does: 5 + 5 is 10, but "5" + "5" joins the text into "55". This is why input(), which always returns text, must be converted with int() or float() before doing maths.',
      'The maths operators are + - * and /. Division with / always gives a float (7 / 2 is 3.5). // gives the whole-number part (7 // 2 is 3) and % gives the remainder (7 % 2 is 1). ** is “to the power of”. // and % together solve “how many weeks and leftover days” problems.',
      'type(value) tells you a value’s type. Printing it is the quickest way to show a learner why their maths is not working.',
    ],
    keyTerms: [
      { term: 'int', meaning: 'A whole number, such as 12 or -3.' },
      { term: 'float', meaning: 'A number with a decimal point, such as 3.5.' },
      { term: 'Type conversion', meaning: 'Changing a value from one type to another, for example int("12") gives 12.' },
      { term: 'Remainder (%)', meaning: 'What is left over after whole-number division: 10 % 3 is 1.' },
    ],
    walkthrough: [
      'Ask for an age with input() and try age * 365: show the strange result (the text repeated).',
      'Print type(age) to show it is str, then wrap the input in int() and run again.',
      'Show 100 // 7 and 100 % 7 and ask what each number means in weeks and days.',
      'Use round(value, 1) to tidy a long decimal answer.',
    ],
    misconceptions: [
      { idea: 'If I type a number, Python knows it is a number.', correction: 'input() always returns text. Convert it with int() or float() first.' },
      { idea: '7 / 2 gives 3.', correction: 'In Python 3, / gives 3.5. Use // when you want only the whole part.' },
    ],
    questions: ['What type is the value from input()?', 'What does % give you?', 'When would you use float() instead of int()?'],
    sources: [
      s('Using Python as a calculator (official tutorial)', `${PY}/tutorial/introduction.html#using-python-as-a-calculator`, 'Numbers, operators and the difference between / and //.'),
      s('Numbers in Python (Real Python)', 'https://realpython.com/python-numbers/', 'int, float, rounding and arithmetic explained with examples.'),
      s('Numeric types (official reference)', `${PY}/builtins/stdtypes.html#typesnumeric`, 'The full list of number operations, for your own reference.'),
    ],
  },
  4: {
    notes: [
      'A program makes decisions with if. Python checks a condition: something that is either True or False, such as score >= 80. If it is True, the indented block underneath runs. elif (“else if”) checks another condition only if the earlier ones were False, and else catches everything left over. Only one branch ever runs.',
      'Comparisons give True or False: == (is equal to), != (is not equal to), < > <= and >=. They can be combined with and (both must be true), or (at least one is true) and not (flips true and false).',
      'The colon and the indentation are part of the language. Everything indented under the if line belongs to it. VS Code indents automatically after a colon; four spaces is the standard.',
    ],
    keyTerms: [
      { term: 'Condition', meaning: 'A question with a True or False answer, such as age >= 18.' },
      { term: 'Boolean', meaning: 'The type of True and False.' },
      { term: 'Branch', meaning: 'One of the paths through an if, elif or else.' },
      { term: 'Indentation', meaning: 'The spaces at the start of a line that show which block it belongs to.' },
    ],
    walkthrough: [
      'Ask for a score and write only the if part. Try 90 and 40.',
      'Add elif and else, then ask the learner to predict the output for 80, 79 and 50 before running.',
      'Point out that conditions are checked from the top, and the first true one wins.',
      'Combine two conditions with and, for example a ticket price for ages 13 to 17.',
    ],
    misconceptions: [
      { idea: 'Using = to compare.', correction: '= stores a value; == asks “is it equal?”. Python gives a SyntaxError for if x = 5.' },
      { idea: 'Every if, elif and else part runs.', correction: 'Only the first branch whose condition is true runs; the rest are skipped.' },
    ],
    questions: ['What will this print for a score of exactly 50?', 'Why does the order of the elif lines matter?', 'What does and need to be true?'],
    sources: [
      s('if statements (official tutorial)', `${PY}/tutorial/controlflow.html#if-statements`, 'The short official explanation with an example.'),
      s('Conditional statements in Python (Real Python)', 'https://realpython.com/python-conditional-statements/', 'A longer, friendly guide to if, elif, else and combining conditions.'),
      PYTHON_TUTOR,
    ],
  },
  5: {
    notes: [
      'Loops repeat code. A for loop repeats once for each item in a sequence; for i in range(5) repeats 5 times with i taking the values 0, 1, 2, 3 and 4. range(start, stop, step) never includes the stop number, so range(10, 0, -1) counts 10 down to 1.',
      'A while loop repeats as long as its condition stays True. Something inside the loop must eventually change so the condition becomes False; otherwise it runs forever. break leaves a loop straight away.',
      'Rule of thumb: use for when you know how many times to repeat (or have a list to go through), and while when you repeat until something happens, such as the right guess. random.randint(1, 20) picks a whole number from 1 to 20, including both ends.',
    ],
    keyTerms: [
      { term: 'Loop', meaning: 'Code that repeats.' },
      { term: 'Iteration', meaning: 'One trip through a loop.' },
      { term: 'range()', meaning: 'Makes a sequence of numbers for a for loop; the stop number is not included.' },
      { term: 'Infinite loop', meaning: 'A loop whose condition never becomes False. Stop it with Ctrl+C.' },
    ],
    walkthrough: [
      'Explain the plan in words first: pick a secret number, keep asking until the guess is right.',
      'Start guess at 0 so the while condition is true the first time.',
      'Inside the loop, read a guess and give a higher or lower hint.',
      'After the loop, print the success message, and ask why that line is not indented.',
    ],
    misconceptions: [
      { idea: 'range(1, 10) includes 10.', correction: 'The stop value is never included; range(1, 11) gives 1 to 10.' },
      { idea: 'A while loop checks its condition after every line.', correction: 'It checks only at the top, before each new trip through the loop.' },
    ],
    questions: ['How many times will this loop run?', 'What has to change for this while loop to stop?', 'Would a for loop or a while loop suit this task better?'],
    sources: [
      s('for statements and range() (official tutorial)', `${PY}/tutorial/controlflow.html#for-statements`, 'Official explanation of for loops; the next section covers range().'),
      s('Python for loops (Real Python)', 'https://realpython.com/python-for-loop/', 'Clear explanation with lots of small examples.'),
      s('Python while loops (Real Python)', 'https://realpython.com/python-while-loop/', 'while, break and avoiding infinite loops.'),
      s('random.randint (official reference)', `${PY}/library/random.html#random.randint`, 'Confirms that both end numbers are included.'),
    ],
  },
  6: {
    notes: [
      'A list stores many values in order, inside square brackets: songs = ["Calm Down", "Essence"]. Each item has a position called an index, starting at 0. songs[0] is the first item, and songs[-1] is the last, whatever the length.',
      'Lists can grow: append() adds an item at the end. A for loop goes through the items one at a time: for song in songs reads as “for each song in the list”. enumerate() gives a number and the item together, and start=1 makes the numbering human-friendly.',
      'while True with break is a common pattern for “keep asking until the user says stop”. The loop runs forever on purpose, and break is the exit.',
    ],
    keyTerms: [
      { term: 'List', meaning: 'An ordered collection of values in square brackets.' },
      { term: 'Index', meaning: 'An item’s position in a list, starting at 0.' },
      { term: 'append()', meaning: 'Adds an item to the end of a list.' },
      { term: 'enumerate()', meaning: 'Gives each item with its position, for numbered lists.' },
    ],
    walkthrough: [
      'Draw a row of boxes numbered 0, 1, 2 and put a song in each.',
      'Start with an empty list and append songs in a while True loop until the user presses Enter.',
      'Print the whole list once, then loop through it to print one song per line.',
      'Switch to enumerate(songs, start=1) to number them.',
    ],
    misconceptions: [
      { idea: 'The first item is at position 1.', correction: 'Python counts from 0, so the first item is list[0] and the last is list[len(list) - 1], or simply list[-1].' },
      { idea: 'append() returns the new list.', correction: 'append changes the list in place and returns None, so write songs.append(x), not songs = songs.append(x).' },
    ],
    questions: ['What is songs[0]? What is songs[-1]?', 'What happens if you ask for songs[10] in a list of 3?', 'Why does the loop need break?'],
    sources: [
      s('Lists (official tutorial)', `${PY}/tutorial/introduction.html#lists`, 'Indexing, slicing and adding items.'),
      s('Python’s list data type (Real Python)', 'https://realpython.com/python-list/', 'A thorough guide to lists for your own reading.'),
      PYTHON_TUTOR,
    ],
  },
  7: {
    notes: [
      'Python has built-in tools that answer questions about a list in one step: len() counts items, sum() adds numbers, min() and max() find the smallest and largest, and sorted() returns a new sorted list (reverse=True for largest first). The in keyword checks membership: "Ada" in names is True or False.',
      'Slicing takes part of a list: scores[:3] is the first three items, scores[1:4] is positions 1, 2 and 3, and scores[-2:] is the last two. As with range(), the end position is not included. Slicing never causes an IndexError; it just returns fewer items.',
      'sorted(list) makes a new list and leaves the original alone, while list.sort() changes the original. Learners mix these up, so pick one (sorted is clearer) and stick to it.',
    ],
    keyTerms: [
      { term: 'Slice', meaning: 'Part of a list, written list[start:stop]; stop is not included.' },
      { term: 'Membership test', meaning: 'Checking whether a value is in a list with in.' },
      { term: 'Average', meaning: 'sum(list) / len(list).' },
    ],
    walkthrough: [
      'Make a list of five test scores and ask the learner to predict max() before running.',
      'Work out the average together from sum and len.',
      'Show sorted(scores, reverse=True), then add [:3] to get the top three.',
      'Ask what [:3] would give on a list with only two scores, then test it.',
    ],
    misconceptions: [
      { idea: 'sorted() changes my list.', correction: 'sorted returns a new list. Store it (top = sorted(scores)) or use scores.sort() to change the original.' },
      { idea: 'scores[1:3] gives three items.', correction: 'It gives positions 1 and 2 only: the stop position is left out.' },
    ],
    questions: ['What does [:3] do?', 'How would you check whether 100 is in the list?', 'What is the difference between sorted() and .sort()?'],
    sources: [
      s('More on lists (official tutorial)', `${PY}/tutorial/datastructures.html#more-on-lists`, 'All the list methods, with short examples.'),
      s('Common sequence operations (official reference)', `${PY}/builtins/stdtypes.html#common-sequence-operations`, 'in, slicing, len, min and max in one table.'),
      s('Python list methods (W3Schools)', 'https://www.w3schools.com/python/python_lists_methods.asp', 'A simple one-page list of methods, handy for older learners to look things up.'),
    ],
  },
  8: {
    notes: [
      'A dictionary stores pairs: a key and its value, like a word and its meaning. inventory = {"sword": 1, "potion": 3}. You look things up by key, not by position: inventory["potion"] gives 3. Keys are usually strings and must be unique.',
      'You add or change a value the same way: inventory["shield"] = 1. Asking for a key that is not there gives a KeyError, so check first with "shield" in inventory, or use inventory.get("shield", 0), which returns 0 if it is missing.',
      'Looping with for item, count in inventory.items() gives each key and value together. Counting things (letters in a word, votes, scores) is the classic dictionary task: start each count at 0 with .get and add 1.',
    ],
    keyTerms: [
      { term: 'Dictionary', meaning: 'A collection of key and value pairs in curly brackets.' },
      { term: 'Key', meaning: 'The name you use to look up a value.' },
      { term: 'Value', meaning: 'The information stored under a key.' },
      { term: '.get()', meaning: 'Looks up a key and gives a default instead of an error if it is missing.' },
    ],
    walkthrough: [
      'Compare a list (find by position) with a real dictionary (find by word).',
      'Create the inventory, add one potion with +=, then add a new key.',
      'Loop through .items() and print each line with an f-string.',
      'Ask for a missing key on purpose, read the KeyError, then fix it with .get().',
    ],
    misconceptions: [
      { idea: 'Dictionaries are looked up by position, like lists.', correction: 'They are looked up by key. inventory[0] is a KeyError unless 0 is a key.' },
      { idea: 'Looping over a dictionary gives the values.', correction: 'for x in d gives the keys. Use .items() for both, or .values() for values only.' },
    ],
    questions: ['When would you use a dictionary instead of a list?', 'What happens if the key is not there?', 'How would you count each letter in “banana”?'],
    sources: [
      s('Dictionaries (official tutorial)', `${PY}/tutorial/datastructures.html#dictionaries`, 'The official introduction, with examples.'),
      s('Dictionaries in Python (Real Python)', 'https://realpython.com/python-dicts/', 'In-depth guide; useful when learners ask “can a dictionary do X?”.'),
      s('Python dictionaries (W3Schools)', 'https://www.w3schools.com/python/python_dictionaries.asp', 'Short pages with try-it examples, good for younger learners.'),
    ],
  },
  9: {
    notes: [
      'Real data is usually a list of records, and each record is a dictionary: a list of students, each with a name and a score. This is the same shape as rows in a spreadsheet and as most data from web APIs, so it prepares learners for lessons 17 and 19.',
      'To loop, filter and sort records: for s in students gives one dictionary at a time; s["score"] reads a field. sorted(students, key=lambda s: s["score"]) sorts by score. Explain lambda simply as “a tiny function: given a student, use their score”.',
      'The review quiz is a checkpoint, not a test. If the learner scores under 6 of 8, spend the next lesson revisiting the weak topics before starting project 1.',
    ],
    keyTerms: [
      { term: 'Record', meaning: 'One item of data with several named fields, such as a student’s name and score.' },
      { term: 'Sort key', meaning: 'What to sort by, given to sorted() with key=.' },
      { term: 'lambda', meaning: 'A small one-line function without a name.' },
    ],
    walkthrough: [
      'Build the list of two student dictionaries and print students[0]["name"].',
      'Loop and print each student, then add a third student.',
      'Sort by score with key=lambda, then reverse it.',
      'Filter: print only students who scored 80 or more.',
    ],
    misconceptions: [
      { idea: 'students["name"] gives all the names.', correction: 'students is a list, so index it by position first (students[0]["name"]) or loop through it.' },
      { idea: 'lambda is something advanced to avoid.', correction: 'Here it is just a short way to say what to sort by. Write it out as a def function if it helps.' },
    ],
    questions: ['What type is students? What type is students[0]?', 'How would you find the top student?', 'How would you add a new student?'],
    sources: [
      s('Looping techniques (official tutorial)', `${PY}/tutorial/datastructures.html#looping-techniques`, 'Looping with items(), enumerate() and sorted().'),
      s('sorted() in the built-in functions list', `${BUILTINS}#sorted`, 'The key= and reverse= options.'),
      PYTHON_TUTOR,
    ],
  },
  10: {
    notes: [
      'A function is a named block of code you can run whenever you need it, like a recipe. def grade(score): defines it; grade(85) calls it. The values in the brackets are parameters: inputs that can change each time.',
      'return sends a result back to the code that called the function, so it can be stored, printed or used in a sum. print only shows something on the screen. A function that prints but does not return gives back None, which is why its result cannot be used later.',
      'Functions avoid repeating code, give a task a clear name and make testing easy: call the function with a few inputs and check the answers. A function stops as soon as it reaches return, which is why grade() needs no else.',
    ],
    keyTerms: [
      { term: 'Function', meaning: 'A named, reusable block of code.' },
      { term: 'Parameter', meaning: 'A name in the def line for a value the function receives.' },
      { term: 'Argument', meaning: 'The actual value passed in when calling, such as 85 in grade(85).' },
      { term: 'Return value', meaning: 'The result a function gives back with return.' },
    ],
    walkthrough: [
      'Write grade() and call it with 85 and 40.',
      'Ask why there is no else: once a return runs, the function ends.',
      'Change one return to print and try total = grade(85) + "!" to see what goes wrong.',
      'Test the edges: what should grade(70) and grade(50) return?',
    ],
    misconceptions: [
      { idea: 'print and return do the same thing.', correction: 'print shows text; return hands a value back to the code. Only returned values can be stored and reused.' },
      { idea: 'Defining a function runs it.', correction: 'def only creates the recipe. Nothing happens until you call it with brackets.' },
    ],
    questions: ['What is the difference between a function that prints and one that returns?', 'What does this function need as input?', 'What would you name a function that checks whether a number is even?'],
    sources: [
      s('Defining functions (official tutorial)', `${PY}/tutorial/controlflow.html#defining-functions`, 'def, parameters, return values and docstrings.'),
      s('Defining your own Python function (Real Python)', 'https://realpython.com/defining-your-own-python-function/', 'A complete, friendly guide with many examples.'),
      PYTHON_TUTOR,
    ],
  },
  11: {
    notes: [
      'Planning before coding saves time. The menu-loop pattern suits most beginner projects: show the choices, read the user’s choice, call the matching function, and repeat until they choose Quit. Each menu option becomes one function with a clear name.',
      'Writing empty functions first (with pass or a simple print) is called a stub. The whole program runs from day one, and the learner fills in one function at a time, testing as they go. This is how professionals build software too.',
      'A docstring is a short description in triple quotes as the first line inside a function. It reminds the learner, and anyone reading the code, what the function is for.',
    ],
    keyTerms: [
      { term: 'Menu loop', meaning: 'A loop that shows options, runs the chosen one and repeats.' },
      { term: 'Stub', meaning: 'A placeholder function that will be filled in later.' },
      { term: 'Docstring', meaning: 'A description in triple quotes at the start of a function.' },
      { term: 'pass', meaning: 'A line that does nothing; used to keep empty blocks valid.' },
    ],
    walkthrough: [
      'Write the plan as a list of features in plain words before any code.',
      'Turn each feature into a menu option and a stub function.',
      'Write the while True loop that reads the choice and calls the matching function.',
      'Run it: every option works, even if most only print “coming soon”.',
    ],
    misconceptions: [
      { idea: 'I must finish everything before running it.', correction: 'Run the program after every small change. A program that always runs is easier to fix.' },
      { idea: 'One long block is simpler than many functions.', correction: 'Short named functions are easier to read, test and change.' },
    ],
    questions: ['What are the three most important features?', 'Which function will you finish first?', 'How does the user leave the program?'],
    sources: [
      s('Documentation strings (official tutorial)', `${PY}/tutorial/controlflow.html#documentation-strings`, 'How to write docstrings.'),
      s('pass statements (official tutorial)', `${PY}/tutorial/controlflow.html#pass-statements`, 'Using pass for stubs.'),
      s('PEP 8: the Python style guide', 'https://peps.python.org/pep-0008/', 'Official naming and layout advice. Skim the naming section with older learners.'),
    ],
  },
  12: {
    notes: [
      'Build sessions are about coaching, not teaching new topics. Let the learner drive. Your job is to ask good questions, keep them testing often and help them break big problems into small steps.',
      'Encourage “run it after every change”. When something breaks, the cause is almost always the last thing they changed. Rubber-duck debugging also works well: the learner explains their code out loud, line by line, and often spots the problem themselves.',
      'Test with odd inputs on purpose: empty text, letters where a number is expected, very large numbers. A robust program handles them calmly, and lesson 16 will add try and except for this.',
    ],
    keyTerms: [
      { term: 'Testing', meaning: 'Running the program with different inputs to check it works.' },
      { term: 'Edge case', meaning: 'An unusual input, such as an empty answer, that may break a program.' },
      { term: 'Rubber-duck debugging', meaning: 'Explaining code out loud to find mistakes.' },
    ],
    misconceptions: [
      { idea: 'If it works once, it is finished.', correction: 'Try at least three different inputs, including a strange one, before calling a feature done.' },
      { idea: 'The tutor should fix my bugs.', correction: 'Bugs are part of the work. Use the hint ladder: a question, then a pointer, then the fix.' },
    ],
    questions: ['What did you change just before it broke?', 'What should happen if the user types nothing?', 'What is the next smallest step?'],
    sources: [
      s('Debugging Python in VS Code', 'https://code.visualstudio.com/docs/python/debugging', 'Breakpoints and stepping through code; useful if a bug needs a closer look.'),
      s('Python debugging handbook (freeCodeCamp)', 'https://www.freecodecamp.org/news/python-debugging-handbook/', 'Practical debugging techniques for beginners.'),
      PYTHON_TUTOR,
    ],
  },
  13: {
    notes: [
      'A class is a blueprint for making objects. Each object made from it has its own data (attributes) and can do things (methods). Pet is the blueprint; rex and bella are two separate pets, each with their own name and hunger.',
      '__init__ runs automatically when a new object is made, and sets its starting attributes. self means “this particular object”: self.hunger is this pet’s hunger, not every pet’s. Every method takes self as its first parameter, but you do not pass it yourself: rex.feed() fills it in.',
      'Classes are useful when you have several things of the same kind with their own data and actions, like characters in a game or bank accounts. For small scripts, functions are often enough; do not force classes everywhere.',
    ],
    keyTerms: [
      { term: 'Class', meaning: 'A blueprint describing what an object knows and can do.' },
      { term: 'Object', meaning: 'One thing made from a class, also called an instance.' },
      { term: 'Attribute', meaning: 'A piece of data belonging to an object, such as self.name.' },
      { term: 'Method', meaning: 'A function that belongs to a class, such as feed().' },
    ],
    walkthrough: [
      'Write class Pet with __init__ storing a name and a hunger of 5.',
      'Make rex = Pet("Rex") and print rex.name and rex.hunger.',
      'Add feed(), call rex.feed(), and print the hunger again.',
      'Make a second pet and show its hunger is unchanged: each object has its own data.',
    ],
    misconceptions: [
      { idea: 'self is a special keyword I must pass in.', correction: 'self is filled in automatically when you call rex.feed(). You only write it in the def line.' },
      { idea: 'Changing one object changes all of them.', correction: 'Attributes set with self belong to that one object only.' },
    ],
    questions: ['What does self mean here?', 'What is the difference between the class and the object?', 'What other method could a Pet have?'],
    sources: [
      s('A first look at classes (official tutorial)', `${PY}/tutorial/classes.html#a-first-look-at-classes`, 'The official explanation; the earlier sections are more advanced and can be skipped.'),
      s('Python classes (Real Python)', 'https://realpython.com/python-classes/', 'A friendly, thorough guide to classes and objects.'),
      PYTHON_TUTOR,
    ],
  },
  14: {
    notes: [
      'As programs grow, splitting them into files keeps them tidy. Any .py file is a module: functions saved in helpers.py can be used from main.py with import helpers (then helpers.add_task()) or from helpers import add_task. Both files must be in the same folder.',
      'Tidy code is code someone else can read: clear names, short functions, comments that explain why rather than what, and no leftover test prints. if __name__ == "__main__": at the bottom of a file stops its test code running when it is imported. Mention it to older learners; it is optional here.',
      'Presenting is a skill worth practising: what the program does, a live demo, one thing that was hard and how they solved it, and what they would add next.',
    ],
    keyTerms: [
      { term: 'Module', meaning: 'A Python file whose functions can be used from another file.' },
      { term: 'import', meaning: 'Brings a module’s code into the current file.' },
      { term: 'Refactoring', meaning: 'Improving code’s layout and names without changing what it does.' },
    ],
    misconceptions: [
      { idea: 'import copies the other file into mine.', correction: 'It loads the module once and lets you use its names. Editing the module changes what you get next run.' },
      { idea: 'More comments are always better.', correction: 'Good names explain most code. Comment the tricky or surprising parts.' },
    ],
    questions: ['Which functions belong in the helper file?', 'How does main.py find them?', 'What would you build next?'],
    sources: [
      s('Modules (official tutorial)', `${PY}/tutorial/modules.html`, 'import, from ... import and running modules as scripts.'),
      s('Python modules and packages (Real Python)', 'https://realpython.com/python-modules-packages/', 'A practical guide to splitting code into files.'),
      s('PEP 8: the Python style guide', 'https://peps.python.org/pep-0008/', 'Naming and layout conventions for tidying code.'),
    ],
  },
  15: {
    notes: [
      'Variables disappear when a program ends. To remember things between runs, a program saves them to a file. open("tasks.txt", "w") opens a file for writing (replacing what was there), "a" adds to the end, and "r" (the default) reads. Always use with open(...) as f: it closes the file automatically, even if something goes wrong.',
      'Each line in a text file ends with a newline character, written "\\n". When writing, add it yourself; when reading, remove it with .strip(). A file path is where the file lives. Keeping files in the project folder and opening that folder in VS Code avoids most “file not found” problems.',
      'Writing with "w" erases the old contents first, so it suits saving a whole list. Use "a" to add one new line at a time, as in a diary.',
    ],
    keyTerms: [
      { term: 'File mode', meaning: '"r" to read, "w" to write (replace) and "a" to append (add to the end).' },
      { term: 'with', meaning: 'Opens a file and closes it automatically at the end of the block.' },
      { term: 'Newline (\\n)', meaning: 'The hidden character that ends each line of text.' },
      { term: 'File path', meaning: 'The location of a file on the computer.' },
    ],
    walkthrough: [
      'Write the tasks list to tasks.txt with "w", then open the file in VS Code to see it.',
      'Read it back with a list comprehension and .strip(), and print the list.',
      'Change "w" to "a", run twice, and see the lines repeat: discuss which mode fits.',
      'Put the save code in a function called when the program quits, and the load code at the start.',
    ],
    misconceptions: [
      { idea: '"w" adds to the file.', correction: '"w" replaces the whole file. Use "a" to add to the end.' },
      { idea: 'The file is saved wherever my code is.', correction: 'Relative paths depend on the folder the program runs from. Open the project folder in VS Code so they match.' },
    ],
    questions: ['What happens to the old contents when you open with "w"?', 'Why do we use .strip()?', 'Where on the computer is the file saved?'],
    sources: [
      s('Reading and writing files (official tutorial)', `${PY}/tutorial/inputoutput.html#reading-and-writing-files`, 'File modes and the with statement.'),
      s('Reading and writing files in Python (Real Python)', 'https://realpython.com/read-write-files-python/', 'A complete beginner-friendly guide, including paths.'),
      s('open() in the built-in functions list', `${BUILTINS}#open`, 'The full list of file modes.'),
    ],
  },
  16: {
    notes: [
      'When Python hits a problem it cannot handle, it raises an exception and prints a traceback. Read it from the bottom: the last line names the error type (ValueError, FileNotFoundError, ZeroDivisionError) and the message; the lines above show the path through the code, ending at the line that failed.',
      'try and except let a program handle an expected problem calmly. Put the risky line in try; if a specific error happens, the except block runs instead of crashing. Always name the error you expect (except ValueError:), so real bugs are not hidden.',
      'Debugging is a method, not luck: reproduce the problem, form a guess, test it (by printing values or using the debugger) and fix one thing at a time. VS Code’s debugger lets you pause at a breakpoint and step through the code line by line, watching variables change.',
    ],
    keyTerms: [
      { term: 'Exception', meaning: 'An error that happens while the program runs.' },
      { term: 'Traceback', meaning: 'Python’s report of where an exception happened; read from the bottom up.' },
      { term: 'try / except', meaning: 'Runs risky code and handles a named error if it happens.' },
      { term: 'Breakpoint', meaning: 'A point where the debugger pauses the program so you can look inside.' },
    ],
    walkthrough: [
      'Run int("ten") and read the ValueError traceback together from the bottom.',
      'Wrap the input in try / except ValueError with a friendly message.',
      'Put it in a while True loop with break, so the user can try again.',
      'Set a breakpoint in a buggy program and step through with the debugger.',
    ],
    misconceptions: [
      { idea: 'A bare except: is the safest choice.', correction: 'It hides every error, including real bugs and Ctrl+C. Catch only the error you expect.' },
      { idea: 'The top of the traceback shows the problem.', correction: 'The last line names the error, and the line just above it shows where it happened.' },
    ],
    questions: ['Which line caused the error?', 'What type of error is it?', 'What should the program do instead of crashing?'],
    sources: [
      s('Errors and exceptions (official tutorial)', `${PY}/tutorial/errors.html`, 'Tracebacks, try, except, else and finally.'),
      s('Understanding the Python traceback (Real Python)', 'https://realpython.com/python-traceback/', 'How to read tracebacks, with the common error types explained.'),
      s('Python exceptions: an introduction (Real Python)', 'https://realpython.com/python-exceptions/', 'try and except with good habits.'),
      s('Debugging Python in VS Code', 'https://code.visualstudio.com/docs/python/debugging', 'Breakpoints, stepping and watching variables.'),
    ],
  },
  17: {
    notes: [
      'CSV (comma-separated values) is the simplest data format: plain text where each line is a row and commas separate the columns. The first line usually holds the column names. Spreadsheets open and save CSV files, so it is the bridge between Excel or Google Sheets and Python.',
      'csv.DictReader reads each row as a dictionary keyed by the column names, so r["temp"] gives that row’s temperature. Every value arrives as text, so convert numbers with float() or int() before doing maths. This is the same rule as input().',
      'A data project starts with questions, not code: what is the hottest day, the average, the trend? Each question becomes a few lines of code. Checking one answer by hand in the spreadsheet builds trust in the results.',
    ],
    keyTerms: [
      { term: 'CSV', meaning: 'A text file of rows, with columns separated by commas.' },
      { term: 'Header row', meaning: 'The first line of a CSV, naming the columns.' },
      { term: 'DictReader', meaning: 'Reads each CSV row as a dictionary using the header names.' },
      { term: 'Data set', meaning: 'A collection of related data, such as a month of weather readings.' },
    ],
    walkthrough: [
      'Open the CSV in a spreadsheet first and agree on two questions to answer.',
      'Read it with DictReader into a list and print rows[0] to see one row.',
      'Build a list of temperatures with float(), then print the count and average.',
      'Check the average against the spreadsheet’s AVERAGE function.',
    ],
    misconceptions: [
      { idea: 'Numbers in a CSV are already numbers.', correction: 'The csv module gives text. Convert with float() or int() before doing maths.' },
      { idea: 'I can read the file twice from the same reader.', correction: 'A reader is used up after one pass. Store the rows in a list (rows = list(...)) and reuse the list.' },
    ],
    questions: ['What does one row look like in Python?', 'What question will you answer next?', 'How can you check that the answer is right?'],
    sources: [
      s('csv module (official reference)', `${PY}/library/csv.html#csv.DictReader`, 'DictReader and DictWriter, with examples.'),
      s('Reading and writing CSV files (Real Python)', 'https://realpython.com/python-csv/', 'A friendly, practical guide.'),
      s('Kaggle Datasets', 'https://www.kaggle.com/datasets', 'Free data sets on sport, weather, music and more. Check the size and content before sharing with children.'),
    ],
  },
  18: {
    notes: [
      'matplotlib is the most widely used Python charting library. It is not built in, so install it with python -m pip install matplotlib. The pyplot part (imported as plt) draws a chart in a few lines: plt.plot for a line chart, plt.bar for bars, then a title, axis labels and plt.show().',
      'Choose the chart for the question: a line chart for change over time, a bar chart to compare categories, a pie chart only for parts of a whole with few slices. Every chart needs a title and labelled axes with units, or it can mislead.',
      'If pip installs work but the import fails, pip installed into a different Python than VS Code uses. python -m pip and checking the interpreter in VS Code’s status bar fix this.',
    ],
    keyTerms: [
      { term: 'Library', meaning: 'Ready-made code you install and import, such as matplotlib.' },
      { term: 'pip', meaning: 'Python’s tool for installing libraries.' },
      { term: 'Axis label', meaning: 'Text that says what an axis measures, including units.' },
    ],
    walkthrough: [
      'Install matplotlib with python -m pip install matplotlib.',
      'Plot the temperatures against the days and show it.',
      'Add the title and axis labels, and ask why each one matters.',
      'Try plt.bar with the same data and discuss which chart tells the story better.',
    ],
    misconceptions: [
      { idea: 'A chart without labels is fine because I know what it shows.', correction: 'Readers do not. Title, axis labels and units are what make a chart honest and useful.' },
      { idea: 'pip install worked, so the import must work.', correction: 'pip may have installed into another Python. Use python -m pip and check the interpreter in VS Code.' },
    ],
    questions: ['Which chart type suits this question?', 'What would someone misunderstand without the labels?', 'What does the chart show that the numbers alone do not?'],
    sources: [
      s('Pyplot tutorial (matplotlib)', 'https://matplotlib.org/stable/tutorials/pyplot.html', 'Official introduction to plt.plot, labels and other chart types.'),
      s('Quick start guide (matplotlib)', 'https://matplotlib.org/stable/users/explain/quick_start.html', 'The official overview of how matplotlib charts are built.'),
      s('Installing packages (Python Packaging Guide)', 'https://packaging.python.org/en/latest/tutorials/installing-packages/', 'How pip works, and why python -m pip is safer.'),
    ],
  },
  19: {
    notes: [
      'An API (application programming interface) lets one program ask another for data or services. A web API works like visiting a web address, but it sends back data instead of a page. Parameters in the address (for example latitude and longitude) choose what you get.',
      'Most web APIs reply in JSON, a text format that looks like Python dictionaries and lists. requests.get(url, params=..., timeout=10) fetches it, and .json() turns the reply into Python data. You then follow the path one key at a time: data["current"]["temperature_2m"].',
      'Things can go wrong on the network, so always set a timeout and check the reply: response.status_code 200 means success; response.raise_for_status() raises an error for failures. Open-Meteo needs no key, which makes it ideal for learning.',
    ],
    keyTerms: [
      { term: 'API', meaning: 'A way for programs to ask another service for data.' },
      { term: 'JSON', meaning: 'A text data format of nested objects and lists, like Python dictionaries.' },
      { term: 'Request and response', meaning: 'The question sent to the API, and the answer that comes back.' },
      { term: 'Status code', meaning: 'A number in the response: 200 means OK; 404 means not found.' },
    ],
    walkthrough: [
      'Open the Open-Meteo address with parameters in the browser and look at the JSON together.',
      'Fetch it with requests and print the whole reply.',
      'Find the temperature by following keys one level at a time.',
      'Change the latitude and longitude to the learner’s city.',
    ],
    misconceptions: [
      { idea: 'The API always answers.', correction: 'Networks fail and services go down. Use a timeout and handle errors, as in lesson 16.' },
      { idea: 'JSON is a Python thing.', correction: 'JSON is a language-neutral text format; .json() converts it into Python dictionaries and lists.' },
    ],
    questions: ['What does the API send back?', 'Which keys lead to the temperature?', 'What should the program do if the request fails?'],
    sources: [
      s('Requests quickstart', 'https://requests.readthedocs.io/en/latest/user/quickstart/', 'Official guide to get, params, timeouts and .json().'),
      s('Python’s requests library (Real Python)', 'https://realpython.com/python-requests/', 'A beginner-friendly walkthrough, including status codes.'),
      s('Open-Meteo API documentation', 'https://open-meteo.com/en/docs', 'Build a weather request by clicking options; it shows the exact address to use.'),
      s('Working with JSON data in Python (Real Python)', 'https://realpython.com/python-json/', 'Reading and writing JSON with the json module.'),
    ],
  },
  20: {
    notes: [
      'Collecting data responsibly comes first. Use an official API whenever one exists. If a website has no API, check its terms of use and its robots.txt file, which says which pages automated programs may visit. Send only a few requests, with a pause between them, and never collect personal information.',
      'For sites that allow it, older learners can use requests to fetch a page and BeautifulSoup to find parts of the HTML by tag or class. Pages change without warning, so scrapers break easily; APIs are more reliable.',
      'Saving results with csv.writer (or DictWriter) turns a one-off script into a data collector: run it on different days and compare. Handle failed requests so one bad day does not crash the whole run.',
    ],
    keyTerms: [
      { term: 'Web scraping', meaning: 'Reading information from web pages with a program.' },
      { term: 'robots.txt', meaning: 'A file on a website saying which pages bots may visit.' },
      { term: 'HTML', meaning: 'The code that describes the structure of a web page.' },
      { term: 'Rate limiting', meaning: 'Slowing down requests so you do not overload a website.' },
    ],
    misconceptions: [
      { idea: 'If I can see it in my browser, I can collect it.', correction: 'Websites have terms of use, and personal data has legal protection. Prefer APIs and public, non-personal data.' },
      { idea: 'A scraper keeps working once it works.', correction: 'Page layouts change often. Expect to fix scrapers, and handle missing parts calmly.' },
    ],
    questions: ['Is there an API for this data?', 'What does the site’s robots.txt allow?', 'What happens if one request fails?'],
    sources: [
      s('Introduction to robots.txt (Google Search Central)', 'https://developers.google.com/search/docs/crawling-indexing/robots/intro', 'What robots.txt is and how to read it.'),
      s('Beautiful Soup documentation', 'https://www.crummy.com/software/BeautifulSoup/bs4/doc/', 'Official guide to finding parts of a web page.'),
      s('Beautiful Soup web scraper tutorial (Real Python)', 'https://realpython.com/beautiful-soup-web-scraper-python/', 'A step-by-step scraping project, including what to check first.'),
      s('Public APIs list (GitHub)', 'https://github.com/public-apis/public-apis', 'A large list of free APIs grouped by topic. Check each one before using it with a learner.'),
    ],
  },
  21: {
    notes: [
      'A large language model (LLM) is trained on huge amounts of text to predict the next small piece of text, called a token. Repeating that prediction produces whole answers. It has learned patterns of language, not a database of checked facts, so it can produce fluent, confident answers that are wrong. These are often called hallucinations.',
      'AI assistants are good at explaining code, suggesting fixes and offering ideas. They are less reliable on exact facts, recent events and long chains of logic. The habit to build: ask, then check by running the code, testing it and comparing with a trusted source.',
      'Honest use matters. Using AI as a tutor (“explain this error”) helps learning; handing in AI work the learner cannot explain does not, and breaks the rules of most schools and of ReactJav’s final tests.',
    ],
    keyTerms: [
      { term: 'Large language model (LLM)', meaning: 'An AI trained on lots of text to predict and generate language.' },
      { term: 'Token', meaning: 'A small piece of text (a word or part of a word) that the model reads and writes.' },
      { term: 'Prompt', meaning: 'The instructions or question you give the model.' },
      { term: 'Hallucination', meaning: 'A confident answer from an AI that is wrong or made up.' },
    ],
    misconceptions: [
      { idea: 'The AI looks answers up, so it is always right.', correction: 'Most answers are generated from patterns, not looked up. Always check important answers.' },
      { idea: 'Using AI to write my code is the same as learning.', correction: 'If you cannot explain the code, you have not learned it. Use AI to explain, not to replace your thinking.' },
    ],
    questions: ['What is the model actually doing when it answers?', 'How did you check that answer?', 'When is it fair to use AI for school work?'],
    sources: [
      s('Large Language Models explained briefly (3Blue1Brown)', 'https://www.youtube.com/watch?v=LPZh9BOjkQs', 'An excellent short video. Watch it first; suitable to show older learners.'),
      s('Introduction to large language models (Google)', 'https://developers.google.com/machine-learning/crash-course/llm', 'Google’s free course module on how LLMs work, including tokens.'),
      s('ReactJav on-demand AI Foundations course', 'https://www.reactjav.com/courses/ai-basics-getting-started-with-ai', 'Our own beginner course: good extra reading for learners between lessons.'),
    ],
  },
  22: {
    notes: [
      'An AI model can be used from code through its API. The provider gives an API key, a long secret string that identifies your account and is used for billing. Anyone who has the key can spend money on your account, so it must never be written in code, shown on screen, sent in chat or uploaded to GitHub.',
      'Store the key in an environment variable, a setting held by the operating system, and read it with os.environ. A .env file loaded with python-dotenv is a convenient alternative, as long as .env is listed in .gitignore. If a key is ever exposed, delete it in the provider’s console and create a new one.',
      'Accounts and age: AI providers set age rules for their accounts, and API accounts are generally for adults. For learners under 18, a parent or guardian should create and own the account, or you demonstrate the call with your own key while the learner writes the code. Each call is billed by length, so set a spending limit in the provider’s console.',
    ],
    keyTerms: [
      { term: 'API key', meaning: 'A secret that identifies your account when calling an API.' },
      { term: 'Environment variable', meaning: 'A named setting stored outside the code, read with os.environ.' },
      { term: 'SDK', meaning: 'A library from the provider that makes calling the API easier.' },
      { term: 'System prompt', meaning: 'Instructions that set how the model should behave for the whole conversation.' },
    ],
    misconceptions: [
      { idea: 'My code is private, so the key can go in it.', correction: 'Code gets shared, uploaded and screenshotted. Keys go in environment variables only.' },
      { idea: 'Calling the AI is free once it is set up.', correction: 'Every call is billed by the amount of text in and out. Add limits, and avoid calling in a loop by accident.' },
    ],
    questions: ['Where is the key stored? Show me without showing the key itself.', 'What would you do if the key was shared by mistake?', 'How did changing the system prompt change the answer?'],
    sources: [
      s('Get started with Claude (Anthropic docs)', 'https://platform.claude.com/docs/en/get-started', 'Official first steps: create a key and send a first request.'),
      s('Claude client SDKs (Anthropic docs)', 'https://platform.claude.com/docs/en/cli-sdks-libraries/overview', 'The official Python library and how to install it.'),
      s('os.environ (official reference)', `${PY}/library/os.html#os.environ`, 'Reading environment variables in Python.'),
      s('python-dotenv', 'https://pypi.org/project/python-dotenv/', 'Loads keys from a .env file during development. Keep .env out of Git.'),
    ],
  },
  23: {
    notes: [
      'A good AI tool combines ordinary code with one AI call: the code collects and cleans the input, the model does the language task (summarising, quizzing, explaining) and the code checks, saves or shows the result. Keeping the AI call inside one function (ask_ai) makes the rest of the program easy to test.',
      'Clear prompts give better results: say who the answer is for, what format you want (for example “5 multiple-choice questions as a numbered list”), and any limits on length. Show the learner how a small change in the prompt changes the output.',
      'Testing an AI tool means reading the answers critically. Try at least three different inputs, look for mistakes or made-up facts, and decide what the tool should do when the answer is poor or the call fails.',
    ],
    keyTerms: [
      { term: 'Prompt design', meaning: 'Writing clear instructions so the model gives useful answers.' },
      { term: 'Output format', meaning: 'The shape you ask the answer to take, such as a list or a table.' },
      { term: 'Validation', meaning: 'Checking an answer before using or saving it.' },
    ],
    misconceptions: [
      { idea: 'A longer prompt is always better.', correction: 'Clear and specific beats long. Say the audience, the task and the format.' },
      { idea: 'If the tool ran, the answers are correct.', correction: 'Running is not the same as being right. Read and check every answer during testing.' },
    ],
    questions: ['What does your code do, and what does the AI do?', 'How did you check the answers?', 'What happens if the AI call fails?'],
    sources: [
      s('Prompt engineering overview (Anthropic docs)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', 'Official advice on writing clear prompts.'),
      s('Get started with Claude (Anthropic docs)', 'https://platform.claude.com/docs/en/get-started', 'For reference when connecting the tool.'),
      s('ReactJav on-demand AI Prompting course', 'https://www.reactjav.com/courses/ai-prompting-and-data-annotation', 'Our prompting course, for learners who want to go deeper.'),
    ],
  },
  24: {
    notes: [
      'The showcase is a celebration and a skills check in one. Help the learner prepare a short story for each project: the problem, a live demo, one challenge and how they solved it, and what they would add next. For children, invite parents or guardians.',
      'A portfolio makes the work visible. Older learners can put their projects on GitHub with a short README for each (what it does and how to run it). Never upload API keys or personal data.',
      'Next steps should match the learner’s interests: Applied AI Engineering for AI tools, Data & Analysis for charts and data, Game Development for games and Web Development for websites, plus ReactJav’s on-demand courses for practice between lessons.',
    ],
    keyTerms: [
      { term: 'Portfolio', meaning: 'A collection of finished projects that shows what you can do.' },
      { term: 'README', meaning: 'A short file explaining what a project does and how to run it.' },
      { term: 'Repository', meaning: 'A project folder stored with its history on a site like GitHub.' },
    ],
    misconceptions: [
      { idea: 'Only perfect projects belong in a portfolio.', correction: 'Finished and explained is what counts. Say what you would improve next.' },
      { idea: 'Learning stops when the track ends.', correction: 'Regular small projects keep skills fresh. Agree one goal for the next month.' },
    ],
    questions: ['Which project are you proudest of, and why?', 'What was the hardest bug you fixed?', 'What would you like to build next?'],
    sources: [
      s('GitHub Hello World', 'https://docs.github.com/en/get-started/using-github/hello-world', 'Official guide to creating a first repository with a README (for learners old enough for a GitHub account).'),
      s('Exercism Python track', 'https://exercism.org/tracks/python', 'Free practice exercises with feedback, for keeping skills sharp.'),
      s('ReactJav courses', 'https://www.reactjav.com/courses', 'On-demand courses to suggest as next steps.'),
    ],
  },
};
