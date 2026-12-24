import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Logic & Problem Solving guide (track id
 * computational-logic), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const WIKI = 'https://en.scratch-wiki.info/wiki';
const BITESIZE = 'https://www.bbc.co.uk/bitesize/guides';
const KHAN = 'https://www.khanacademy.org/computing';

const KS2 = s('BBC Bitesize KS2 Computing', 'https://www.bbc.co.uk/bitesize/topics/zs7s4wx', 'Short videos and activities for 7–11 year olds on algorithms, loops, selection and debugging.');
const DESIGN_ALGO = s('Designing an algorithm (BBC Bitesize KS3)', `${BITESIZE}/z3bq7ty/revision/1`, 'Clear explanation of algorithms, pseudocode and flowcharts. Background for you; fine for older learners.');
const UNPLUGGED = s('Code.org unplugged activities', 'https://studio.code.org/courses/k5-unplugged/units/1', 'Activities without a computer for sequences, loops, conditionals and debugging.');
const BOOLEAN_KS3 = s('Boolean logic (BBC Bitesize KS3)', `${BITESIZE}/zqp9kqt/revision/1`, 'AND, OR and NOT with truth tables, explained simply.');

export const COMPUTATIONAL_LOGIC_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'An algorithm is a precise list of steps to solve a problem or finish a task. Recipes, directions and morning routines are all algorithms. A good algorithm is clear, in the right order and has no missing steps.',
      'Computers need algorithms that are exact, because they cannot fill in gaps the way people do. The first lesson’s aim is for the learner to feel the difference between a vague instruction (“make a sandwich”) and a precise one.',
    ],
    keyTerms: [
      { term: 'Algorithm', meaning: 'A precise list of steps to solve a problem.' },
      { term: 'Precise', meaning: 'Exact, with nothing left to guess.' },
      { term: 'Step', meaning: 'One instruction in an algorithm.' },
    ],
    walkthrough: [
      'Ask the learner to write the steps for making a jam sandwich.',
      'Follow the steps exactly and literally (out loud or acting it out) to show gaps.',
      'Rewrite the algorithm together, adding the missing steps.',
      'Ask where else they follow algorithms in daily life.',
    ],
    misconceptions: [
      { idea: 'An algorithm is computer code.', correction: 'An algorithm is the plan. Code is one way of writing it for a computer.' },
      { idea: 'Everyone will understand what I mean.', correction: 'Computers follow exactly what is written, so steps must be precise.' },
    ],
    questions: ['Which step did we miss?', 'Where do you follow an algorithm every day?'],
    sources: [
      s('What is an algorithm? (BBC Bitesize)', 'https://www.bbc.co.uk/bitesize/articles/z3whpv4', 'Short child-friendly video and examples.'),
      s('What are algorithms? (Khan Academy)', `${KHAN}/computer-science/algorithms/intro-to-algorithms/v/what-are-algorithms`, 'A short video for older learners and tutors.'),
      DESIGN_ALGO,
    ],
  },
  2: {
    notes: [
      'Grid instructions (forward 2, turn right, forward 1) show that direction matters: “turn right” depends on which way you are facing. Learners often confuse their own right with the character’s right.',
      'There is usually more than one correct algorithm. Compare routes by counting steps: the shortest correct one is the most efficient.',
    ],
    keyTerms: [
      { term: 'Grid', meaning: 'Squares in rows and columns used to plan movement.' },
      { term: 'Direction', meaning: 'Which way the character is facing.' },
      { term: 'Efficient', meaning: 'Doing the job with fewer steps.' },
    ],
    misconceptions: [
      { idea: '“Turn right” means move one square right.', correction: 'Turning only changes the direction you face. You then need “forward” to move.' },
      { idea: 'There is only one right answer.', correction: 'Many routes work. Compare them by number of steps.' },
    ],
    questions: ['Which way is the robot facing now?', 'Can you find a route with fewer steps?'],
    sources: [UNPLUGGED, KS2, s('Motion blocks (Scratch Wiki)', `${WIKI}/Motion_Blocks`, 'How move and turn work in Scratch, for moving from paper to code.')],
  },
  3: {
    notes: [
      'A sequence is a set of instructions carried out in order. In block code, the program runs from top to bottom, so swapping two blocks can change the result completely.',
      'Teach prediction: before running, the learner says what will happen. Then run it and compare. This habit is the base of debugging.',
    ],
    keyTerms: [
      { term: 'Sequence', meaning: 'Instructions carried out one after another, in order.' },
      { term: 'Predict', meaning: 'Say what will happen before running the code.' },
    ],
    misconceptions: [
      { idea: 'The order of blocks does not matter as long as they are all there.', correction: 'The computer runs them top to bottom. Order changes the result.' },
    ],
    questions: ['What do you predict will happen?', 'What changes if we swap these two blocks?'],
    sources: [s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'Reference for the blocks used in sequences.'), KS2, DESIGN_ALGO],
  },
  4: {
    notes: [
      'A flowchart draws an algorithm with shapes: an oval for start and end, a rectangle for a step, a diamond for a yes/no decision and a parallelogram for input or output. Arrows show the order.',
      'Flowcharts help learners plan before coding and make decisions visible. Start with a simple daily process, then add one decision.',
    ],
    keyTerms: [
      { term: 'Flowchart', meaning: 'A diagram of an algorithm using shapes and arrows.' },
      { term: 'Decision', meaning: 'A diamond shape with a yes/no question and two arrows out.' },
      { term: 'Terminator', meaning: 'The oval shape for start and end.' },
    ],
    misconceptions: [
      { idea: 'A decision diamond can have one arrow out.', correction: 'It always has two: one for yes and one for no.' },
      { idea: 'Any shape will do.', correction: 'Each shape has a meaning, so others can read your flowchart.' },
    ],
    questions: ['Which shape shows a decision?', 'Where does the “no” arrow go?'],
    sources: [
      s('Designing an algorithm: flowcharts (BBC Bitesize KS3)', `${BITESIZE}/z3bq7ty/revision/1`, 'This guide covers pseudocode and flowchart symbols over its pages.'),
      KS2,
      UNPLUGGED,
    ],
  },
  5: {
    notes: [
      'Debugging means finding and fixing the step that makes an algorithm go wrong. A good method: run it step by step, compare what should happen with what does happen, and stop at the first difference.',
      'Change one thing, then test again. Celebrate finding bugs: it is a skill, not a failure.',
    ],
    keyTerms: [
      { term: 'Bug', meaning: 'A mistake in an algorithm or program.' },
      { term: 'Trace', meaning: 'Go through an algorithm one step at a time, by hand.' },
    ],
    misconceptions: [
      { idea: 'If it does not work, start again from scratch.', correction: 'Usually only one step is wrong. Trace to find it.' },
    ],
    questions: ['At which step does it first go wrong?', 'What is one change we can test?'],
    sources: [s('Debugging (Scratch Wiki)', `${WIKI}/Debugging`, 'Debugging methods for Scratch.'), KS2, UNPLUGGED],
  },
  6: {
    notes: [
      'A Boolean is a value that is either true or false. Comparisons such as 7 > 3 (true) or 5 = 2 (false) give Boolean answers. In Scratch, Boolean blocks are pointed (hexagon-shaped).',
      'Learners should practise saying whether everyday statements are true or false, then comparisons with numbers, including equal to, greater than and less than.',
    ],
    keyTerms: [
      { term: 'Boolean', meaning: 'A value that is either true or false.' },
      { term: 'Comparison', meaning: 'Checking how two values relate, e.g. >, < or =.' },
      { term: 'Condition', meaning: 'A true/false question a program checks.' },
    ],
    misconceptions: [
      { idea: '5 > 5 is true.', correction: '5 is not greater than itself. 5 > 5 is false; 5 = 5 is true.' },
      { idea: 'The > sign points to the bigger number.', correction: 'The open side faces the bigger number: 8 > 3.' },
    ],
    questions: ['Is 10 < 4 true or false?', 'Which Scratch blocks have pointed ends, and why?'],
    sources: [
      s('Boolean block (Scratch Wiki)', `${WIKI}/Boolean_Block`, 'What Boolean blocks are in Scratch.'),
      s('Operators blocks (Scratch Wiki)', `${WIKI}/Operators_Blocks`, 'Comparison blocks and maths operators.'),
      BOOLEAN_KS3,
    ],
  },
  7: {
    notes: [
      'If/else lets a program choose between two actions: if the condition is true, do the first part; otherwise (else) do the second. Exactly one of the two parts runs each time.',
      'The example uses “mod 2”: the remainder after dividing by 2. A remainder of 0 means the number is even. Explain mod with sharing sweets between two people.',
    ],
    keyTerms: [
      { term: 'if / else', meaning: 'Choose between two actions based on a condition.' },
      { term: 'Selection', meaning: 'The program choosing which steps to run.' },
      { term: 'mod', meaning: 'The remainder after dividing. 7 mod 2 = 1.' },
    ],
    walkthrough: [
      'Explain the plan: ask for a number, then say whether it is even or odd.',
      'Show “7 mod 2” and “8 mod 2” in the operator block and click to see the answers.',
      'Build the if/else and test with several numbers, including 0.',
      'Ask what would happen if they typed a word instead of a number.',
    ],
    misconceptions: [
      { idea: 'Both the if part and the else part can run.', correction: 'Only one of them runs each time.' },
      { idea: 'mod means divide.', correction: 'mod gives the remainder, not the answer of the division.' },
    ],
    questions: ['Which part runs when the number is 9?', 'What is 10 mod 3?'],
    sources: [
      s('If () Then, Else block (Scratch Wiki)', `${WIKI}/If_()_Then,_Else_(block)`, 'How if/else works in Scratch.'),
      s('Ask () and Wait block (Scratch Wiki)', `${WIKI}/Ask_()_and_Wait_(block)`, 'Getting typed answers from the user.'),
      s('Conditionals with if/else (Khan Academy)', `${KHAN}/ap-computer-science-principles/programming-101/conditionals/a/conditionals-with-if-else-and-booleans`, 'Background reading for tutors and older learners.'),
    ],
  },
  8: {
    notes: [
      'AND is true only when both parts are true. OR is true when at least one part is true. NOT flips true to false and false to true.',
      'Everyday examples help: “You can go out if your homework is done AND it is not raining.” Truth tables list every combination and are useful for older learners.',
    ],
    keyTerms: [
      { term: 'AND', meaning: 'True only if both conditions are true.' },
      { term: 'OR', meaning: 'True if at least one condition is true.' },
      { term: 'NOT', meaning: 'Reverses true and false.' },
      { term: 'Truth table', meaning: 'A table showing the result for every combination of inputs.' },
    ],
    misconceptions: [
      { idea: 'OR means one or the other but not both.', correction: 'In logic, OR is also true when both are true.' },
      { idea: 'AND is true if either part is true.', correction: 'Both parts must be true.' },
    ],
    questions: ['Is “3 > 1 AND 2 > 5” true or false?', 'When is “NOT raining” true?'],
    sources: [BOOLEAN_KS3, s('Boolean logic (Khan Academy)', `${KHAN}/ap-computer-science-principles/programming-101/boolean-logic/a/boolean-logic`, 'AND, OR and NOT with examples.'), s('Operators blocks (Scratch Wiki)', `${WIKI}/Operators_Blocks`, 'The and, or and not blocks in Scratch.')],
  },
  9: {
    notes: [
      'A decision tree reaches an answer by asking yes/no questions in order, like the game “Guess who?”. Each question splits the possibilities into two groups.',
      'Good questions split the options roughly in half. This links to searching by halves in lesson 21.',
    ],
    keyTerms: [
      { term: 'Decision tree', meaning: 'A diagram of yes/no questions that leads to an answer.' },
      { term: 'Branch', meaning: 'One path from a question (yes or no).' },
      { term: 'Leaf', meaning: 'An end point of the tree: the answer.' },
    ],
    misconceptions: [
      { idea: 'Any question works equally well.', correction: 'Questions that split the options evenly find the answer in fewer steps.' },
    ],
    questions: ['Which question splits the animals into two equal groups?', 'How many questions do you need at most?'],
    sources: [UNPLUGGED, KS2, DESIGN_ALGO],
  },
  10: {
    notes: [
      'Turning a paper decision tree into a Scratch quiz uses “ask and wait” for each question and if/else for each branch. Nested if/else blocks follow the tree’s shape.',
      'Build and test one branch at a time. Check every path reaches an answer.',
    ],
    keyTerms: [
      { term: 'Nested', meaning: 'One block placed inside another, such as an if inside an else.' },
      { term: 'answer', meaning: 'The Scratch block holding what the user typed.' },
    ],
    misconceptions: [
      { idea: '“Yes” and “yes ” are the same to the computer.', correction: 'Extra spaces or different words fail the check. Tell the user exactly what to type, e.g. y or n.' },
    ],
    questions: ['Which path have we not tested yet?', 'What happens if the user types something unexpected?'],
    sources: [s('If () Then, Else block (Scratch Wiki)', `${WIKI}/If_()_Then,_Else_(block)`, 'Nesting if/else blocks.'), s('Ask () and Wait block (Scratch Wiki)', `${WIKI}/Ask_()_and_Wait_(block)`, 'Using answers in conditions.'), KS2],
  },
  11: {
    notes: [
      'Finishing the quiz means testing every path, tidying the questions and adding a friendly start and end. Then the learner presents it and explains how the tree became code.',
      'This lesson also introduces loops: ask the learner whether any steps in their quiz repeat.',
    ],
    keyTerms: [{ term: 'Test every path', meaning: 'Try every possible set of answers to check each one works.' }],
    misconceptions: [
      { idea: 'If one path works, they all work.', correction: 'Each path is separate code. Test them all.' },
    ],
    questions: ['How many different paths does your quiz have?', 'Which steps repeat?'],
    sources: [KS2, s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'Official tutorials for extra quiz ideas.'), UNPLUGGED],
  },
  12: {
    notes: [
      'When the same steps appear several times in a row, a loop can replace them. Drawing a square needs “move, turn” four times, so “repeat 4” with “move, turn” inside is shorter and easier to change.',
      'Loops make programs shorter, easier to read and easier to fix: change one block inside the loop and every repeat changes.',
    ],
    keyTerms: [
      { term: 'Loop', meaning: 'Instructions that repeat.' },
      { term: 'Iteration', meaning: 'One time through a loop.' },
      { term: 'Pattern', meaning: 'Something that repeats in a predictable way.' },
    ],
    misconceptions: [
      { idea: 'Loops are only for repeating forever.', correction: 'Most loops repeat a set number of times, such as repeat 4.' },
    ],
    questions: ['Which steps repeat here?', 'How many times should the loop run?'],
    sources: [s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'repeat and forever explained.'), KS2, UNPLUGGED],
  },
  13: {
    notes: [
      'A nested loop is a loop inside a loop. In the example, the inner loop draws a square (repeat 4) and the outer loop turns a little and repeats it 12 times, making a flower pattern.',
      'Count with the learner: the inner steps run 4 × 12 = 48 times. 12 turns of 30 degrees make a full 360-degree circle.',
    ],
    keyTerms: [
      { term: 'Nested loop', meaning: 'A loop inside another loop.' },
      { term: 'Pen extension', meaning: 'Scratch blocks that let a sprite draw lines.' },
      { term: 'Degrees', meaning: 'How far to turn. A full turn is 360 degrees.' },
    ],
    walkthrough: [
      'Add the Pen extension and use “pen down”.',
      'Draw one square with repeat 4 (move 50, turn right 90).',
      'Wrap it in repeat 12 and add “turn right 30 degrees” after the square.',
      'Ask why 12 × 30 = 360 makes the pattern close up neatly.',
    ],
    misconceptions: [
      { idea: 'The outer turn goes inside the inner loop.', correction: 'It goes after the square, inside the outer loop only.' },
    ],
    questions: ['How many times does “move 50 steps” run?', 'What would 8 repeats with 45-degree turns draw?'],
    sources: [s('Pen extension (Scratch Wiki)', `${WIKI}/Pen_Extension`, 'How to draw with the pen blocks.'), s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'Loops and nesting.'), s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'Includes pattern and drawing tutorials.')],
  },
  14: {
    notes: [
      '“repeat until” keeps looping until a condition becomes true, for example “repeat until touching edge”. It is used when you do not know in advance how many repeats you need.',
      'The condition is checked before each repeat. If it is already true at the start, the loop does not run at all.',
    ],
    keyTerms: [
      { term: 'repeat until', meaning: 'A loop that stops when its condition becomes true.' },
      { term: 'Condition-controlled loop', meaning: 'A loop that depends on a true/false check, not a count.' },
    ],
    misconceptions: [
      { idea: 'repeat until runs at least once.', correction: 'In Scratch it checks first. If the condition is already true, it skips the loop.' },
      { idea: 'The loop stops the moment the condition becomes true.', correction: 'It finishes the current time through, then checks.' },
    ],
    questions: ['When will this loop stop?', 'What could make it loop forever?'],
    sources: [s('Repeat Until () block (Scratch Wiki)', `${WIKI}/Repeat_Until_()_(block)`, 'How repeat until works.'), KS2, DESIGN_ALGO],
  },
  15: {
    notes: [
      'Loops with variables make number patterns: start a counter at 1 and change it by 2 each time to list odd numbers, or multiply to double each time.',
      'Ask the learner to predict the next three numbers before running. This builds pattern spotting, which is a key maths and computing skill.',
    ],
    keyTerms: [
      { term: 'Variable', meaning: 'A named value that can change.' },
      { term: 'Counter', meaning: 'A variable that goes up (or down) each time through a loop.' },
      { term: 'Sequence (number)', meaning: 'A list of numbers that follow a rule.' },
    ],
    misconceptions: [
      { idea: 'The variable resets itself each time.', correction: 'It keeps its value and changes only when a block changes it.' },
    ],
    questions: ['What will the next number be?', 'What rule makes this pattern?'],
    sources: [s('Variable (Scratch Wiki)', `${WIKI}/Variable`, 'Using variables in Scratch.'), s('List (Scratch Wiki)', `${WIKI}/List`, 'Storing the pattern in a list.'), KS2],
  },
  16: {
    notes: [
      'Combining loops and if/else lets a program make a decision every time round, for example counting from 1 to 20 and saying “Fizz” for multiples of 3.',
      'Trace a few rounds by hand with the learner, writing down the variable and what is said.',
    ],
    keyTerms: [
      { term: 'Trace table', meaning: 'A table written by hand to follow variables through a program.' },
    ],
    misconceptions: [
      { idea: 'The if runs once before the loop.', correction: 'If it is inside the loop, it is checked every time round.' },
    ],
    questions: ['What happens when the counter is 9?', 'Is the if inside or outside the loop?'],
    sources: [s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'Loops and if blocks together.'), s('Operators blocks (Scratch Wiki)', `${WIKI}/Operators_Blocks`, 'mod and comparisons.'), KS2],
  },
  17: {
    notes: [
      'Decomposition means breaking a big problem into smaller parts that are easier to solve. Planning a party breaks into food, music, guests and decorations.',
      'For programs, each part often becomes its own script or sprite. Solving the small parts one by one, then joining them, is how real software is built.',
    ],
    keyTerms: [
      { term: 'Decomposition', meaning: 'Breaking a big problem into smaller parts.' },
      { term: 'Sub-problem', meaning: 'One of the smaller parts.' },
    ],
    misconceptions: [
      { idea: 'You should solve the whole thing at once.', correction: 'Small parts are easier to build and test. Then join them.' },
    ],
    questions: ['What are the parts of this problem?', 'Which part should we build first?'],
    sources: [s('What is decomposition? (BBC Bitesize KS3)', `${BITESIZE}/zqqfyrd/revision/1`, 'Clear explanation with examples.'), KS2, DESIGN_ALGO],
  },
  18: {
    notes: [
      'Planning the puzzle game applies decomposition: list the parts (start screen, puzzles, checking answers, score, ending), decide the order and what each needs.',
      'A simple plan on paper with a checklist keeps the next lessons on track.',
    ],
    keyTerms: [{ term: 'Plan', meaning: 'A list of the parts and the order to build them.' }],
    misconceptions: [{ idea: 'Planning wastes coding time.', correction: 'A plan saves time by avoiding rebuilding later.' }],
    questions: ['What are the parts of your game?', 'What does each part need to do?'],
    sources: [s('What is decomposition? (BBC Bitesize KS3)', `${BITESIZE}/zqqfyrd/revision/1`, 'Decomposition for planning.'), DESIGN_ALGO, s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'Game tutorials for ideas.')],
  },
  19: {
    notes: [
      'Build one part at a time and test it before moving on. Keep the checklist from the plan and tick parts off.',
      'When a part does not work, trace it: what should happen, what happens, where is the first difference?',
    ],
    keyTerms: [{ term: 'Incremental building', meaning: 'Building and testing a little at a time.' }],
    misconceptions: [{ idea: 'Build everything, then test.', correction: 'Testing each part is faster and makes bugs easier to find.' }],
    questions: ['Which part is next on the checklist?', 'How will we test it?'],
    sources: [s('Debugging (Scratch Wiki)', `${WIKI}/Debugging`, 'Fixing problems as you build.'), KS2, UNPLUGGED],
  },
  20: {
    notes: [
      'Finish the puzzle game, test every puzzle with right and wrong answers, then present it. Ask the learner to explain how decomposition helped.',
    ],
    keyTerms: [{ term: 'Edge case', meaning: 'An unusual input, such as a blank answer, that might break the program.' }],
    misconceptions: [{ idea: 'Testing with right answers is enough.', correction: 'Also test wrong answers and unexpected input.' }],
    questions: ['What happens if the player gives a wrong answer?', 'How did splitting it into parts help?'],
    sources: [KS2, s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'More ideas for extensions.'), s('Remix (Scratch Wiki)', `${WIKI}/Remix`, 'If sharing and remixing later.')],
  },
  21: {
    notes: [
      'Linear search checks items one by one from the start. Binary search only works on a sorted list: check the middle, then throw away the half that cannot contain the answer, and repeat.',
      'Guessing a number from 1 to 100 shows the difference: one by one could take 100 guesses; halving takes at most 7.',
    ],
    keyTerms: [
      { term: 'Linear search', meaning: 'Checking every item in order until you find it.' },
      { term: 'Binary search', meaning: 'Checking the middle of a sorted list and halving each time.' },
      { term: 'Sorted', meaning: 'In order, such as smallest to largest.' },
    ],
    misconceptions: [
      { idea: 'Binary search works on any list.', correction: 'The list must be sorted first.' },
      { idea: 'Linear search is always worse.', correction: 'For short or unsorted lists, linear search is simple and fine.' },
    ],
    questions: ['How many guesses for a number from 1 to 100 using halves?', 'Why must the list be sorted?'],
    sources: [
      s('Searching algorithms (BBC Bitesize KS3)', `${BITESIZE}/zgr2mp3/revision/1`, 'Linear and binary search explained.'),
      s('Binary search (Khan Academy)', `${KHAN}/computer-science/algorithms/binary-search/a/binary-search`, 'Detailed explanation with a guessing game.'),
      s('Linear search (Khan Academy)', `${KHAN}/ap-computer-science-principles/algorithms-101/simple-algorithms/a/linear-search`, 'Simple explanation of linear search.'),
    ],
  },
  22: {
    notes: [
      'Sorting puts items in order. Two methods to try with cards: selection sort (find the smallest, put it first, repeat) and bubble sort (compare neighbours and swap if in the wrong order, repeat until no swaps).',
      'Count the comparisons each method takes. The point is that different algorithms solve the same problem with different amounts of work.',
    ],
    keyTerms: [
      { term: 'Sorting', meaning: 'Putting items in order.' },
      { term: 'Comparison', meaning: 'Checking which of two items comes first.' },
      { term: 'Swap', meaning: 'Exchanging the positions of two items.' },
    ],
    misconceptions: [
      { idea: 'All sorting methods take the same time.', correction: 'Some take many more comparisons, especially with big lists.' },
    ],
    questions: ['How many comparisons did each method take?', 'Which would you use for 1,000 cards?'],
    sources: [s('Sorting (Khan Academy)', `${KHAN}/computer-science/algorithms/sorting-algorithms/a/sorting`, 'Introduction to sorting algorithms.'), UNPLUGGED, DESIGN_ALGO],
  },
  23: {
    notes: [
      'Project 3 is a set of maths and code challenges with answers, made by the learner. Writing challenges for others shows real understanding.',
      'Each challenge should have a clear question, an answer and a hint. Mix types: sequences, if/else, loops, searching.',
    ],
    keyTerms: [{ term: 'Challenge set', meaning: 'A collection of puzzles with answers and hints.' }],
    misconceptions: [{ idea: 'Harder challenges are better.', correction: 'Good challenges are clear and fair, with a range of difficulty.' }],
    questions: ['Is your question clear enough for someone else?', 'What hint would help?'],
    sources: [KS2, DESIGN_ALGO, UNPLUGGED],
  },
  24: {
    notes: [
      'The showcase reviews all three projects. Ask the learner to name the big ideas: algorithms, decisions, loops, decomposition and efficient searching.',
      'Next steps: Python Programming suits learners ready to type code; AI for Young Creators suits ages 10–15.',
    ],
    keyTerms: [{ term: 'Computational thinking', meaning: 'Solving problems with algorithms, decomposition, patterns and logic.' }],
    misconceptions: [{ idea: 'These skills are only for computers.', correction: 'They help with maths, science and everyday planning too.' }],
    questions: ['Which big idea did you find most useful?', 'What would you like to learn next?'],
    sources: [KS2, s('Khan Academy computer programming', `${KHAN}/computer-programming`, 'Free follow-on lessons in typed code.'), s('Raspberry Pi Foundation pathways', 'https://projects.raspberrypi.org/en/pathways', 'Free project pathways in Scratch and Python.')],
  },
};
