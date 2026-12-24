import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: Logic & Problem Solving (track id computational-logic). Staff only. */
export const COMPUTATIONAL_LOGIC_GUIDE: TutoringGuide = {
  trackId: 'computational-logic',
  updated: '2026-12-24',
  summary:
    'Logic & Problem Solving teaches learners aged 8 to 13 the thinking behind all coding: putting steps in order, making decisions, repeating, breaking problems down and finding faster ways. Lessons mix unplugged puzzles (paper, cards and everyday objects) with block coding in Blockly Games, Code.org and Scratch. The track is 24 one-hour lessons, usually 2 a week for 12 weeks, and prepares learners for typed code in Python Programming.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 8–13; able to read and do basic maths' },
    { label: 'Tools', value: 'Paper and cards, Blockly Games, Code.org, Scratch; all free in the browser' },
    { label: 'Projects', value: 'Decision-tree quiz (lesson 11), logic puzzle game (lesson 20), maths and code challenge set (lesson 23)' },
    { label: 'Leads to', value: 'Python Programming or Game Development' },
  ],
  beforeFirstLesson: [
    'Read the request: age, school year, maths confidence and any coding the learner has done.',
    'Confirm with the parent or guardian how they want to be kept informed.',
    'Ask the family to have paper, pencils and a pack of playing cards (or paper cards) ready for unplugged activities.',
    'Check that Blockly Games, Code.org and Scratch open on the learner’s computer. None needs an account to start.',
    'Prepare 3 short puzzles at different levels for the first lesson.',
  ],
  firstLesson: {
    intro: 'Start with puzzles, not explanations. How the learner tackles three short puzzles tells you more than any question.',
    questions: [
      'Do you like puzzles, riddles or strategy games? Which ones?',
      'Have you done any coding at school or at home?',
      'Which part of maths do you enjoy, and which part is hard?',
      'When you get stuck on something, what do you usually do?',
    ],
    placement: [
      { ifLearner: 'finds the first puzzle hard', then: 'Spend longer on unplugged activities and use Code.org’s early courses. Expect modules 1 and 2 to take extra lessons.' },
      { ifLearner: 'solves the puzzles steadily', then: 'Follow the plan as written.' },
      { ifLearner: 'solves all three quickly or already codes in Scratch', then: 'Skip ahead to harder Blockly Games levels and add extra challenges. Consider moving to Python after module 3.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Do the unplugged activity first, then the same idea on screen. Ideas make more sense when they are physical.',
    'Ask the learner to “think aloud” while solving. It shows you exactly where they get stuck.',
    'Praise good strategies (“You tested a small part first”) more than speed.',
    'Use the learner’s interests in puzzles: football, animals, games, recipes.',
  ],
  modules: [
    {
      title: 'Putting steps in the right order',
      lessons: [
        lesson(1, 'Welcome: algorithms are everywhere', 'Explain that an algorithm is a list of steps, and write one precisely.', [
          [15, 'Get to know the learner and try the three placement puzzles.'],
          [10, 'Algorithms in daily life: recipes, directions, game rules.'],
          [20, 'The learner writes instructions for making a sandwich; you follow them exactly (and funnily) to show missing steps.'],
          [10, 'Rewrite the instructions together so they work.'],
          [5, 'Wrap-up and homework.'],
        ], 'Can the learner find a missing step in a short algorithm?', 'Write the steps for a daily task (getting ready for school) as a numbered list.'),
        lesson(2, 'Precise instructions on a grid', 'Give exact movement instructions to reach a target on a grid.', [
          [5, 'Read the homework steps and look for gaps.'],
          [15, 'Grid robot: draw a 5×5 grid. The learner writes forward, turn left and turn right steps to reach a star.'],
          [25, 'Blockly Games “Maze” levels 1–5.'],
          [10, 'Check task: write the steps for a new grid path on paper, then test it.'],
          [5, 'Wrap-up and homework.'],
        ], 'The path reaches the target first time, or the learner finds the error themselves.', 'Make a grid puzzle for the tutor to solve next lesson.'),
        lesson(3, 'Sequences in code', 'Build block programs where order matters.', [
          [5, 'Solve the learner’s grid puzzle.'],
          [15, 'Code.org sequencing puzzles: what happens if two blocks swap places?'],
          [25, 'Scratch: draw a square, then a house shape, with pen blocks in order.'],
          [10, 'Check task: predict where the sprite ends up before running a script.'],
          [5, 'Wrap-up and homework.'],
        ], 'Predictions are correct for 3 short scripts.', 'Draw a picture on squared paper that could be made with steps.'),
        lesson(4, 'Flowcharts', 'Read and draw simple flowcharts for step-by-step processes.', [
          [5, 'Look at the homework drawing.'],
          [15, 'Show flowchart shapes: start/end, step, decision.'],
          [25, 'Draw flowcharts for a morning routine and for crossing the road.'],
          [10, 'Check task: follow someone else’s flowchart and say where it ends.'],
          [5, 'Wrap-up and homework.'],
        ], 'The flowchart has a start, an end and steps in a sensible order.', 'Draw a flowchart for a simple game, like rock-paper-scissors.'),
        lesson(5, 'Debugging a sequence', 'Find and fix the step that is wrong in an algorithm.', [
          [5, 'Look at the game flowchart.'],
          [15, 'Debugging method: run, compare what happened with what should happen, find the first wrong step.'],
          [25, 'Fix broken Blockly and Scratch programs you prepared.'],
          [10, 'Check task: the learner breaks a program and you fix it while they watch.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains the debugging steps in order.', 'Think of 5 yes-or-no questions about animals.'),
      ],
      commonMistakes: [
        { mistake: 'Assuming the computer “knows what I mean”', help: 'Act out the instructions exactly as written.' },
        { mistake: 'Mixing up left and right turns', help: 'Let the learner turn their own body, or put a sticker on their right hand.' },
        { mistake: 'Changing many steps at once while debugging', help: 'Change one step, then test.' },
      ],
    },
    {
      title: 'Making decisions: true, false, if and else',
      lessons: [
        lesson(6, 'True or false?', 'Decide whether statements are true or false, including comparisons.', [
          [5, 'Hear the animal questions.'],
          [15, 'True-or-false game with statements and comparisons: is 7 > 3? Is it raining?'],
          [25, 'Scratch: a sprite says “true” or “false” for comparisons the user types.'],
          [10, 'Check task: sort 10 statements into true and false.'],
          [5, 'Wrap-up and homework.'],
        ], 'All 10 sorted correctly.', 'Find 3 “if … then …” rules in daily life.'),
        lesson(7, 'If and else', 'Use if/else to choose between two actions.', [
          [5, 'Share the daily-life rules.'],
          [15, 'Draw decision diamonds in a flowchart, then build if/else in Scratch.'],
          [25, 'A password checker and an “even or odd” program in Scratch.'],
          [10, 'Check task: predict the output for 3 inputs.'],
          [5, 'Wrap-up and homework.'],
        ], 'Predictions are correct.', 'Write a rule for a game with if, and else.',
        'when green flag clicked\nask [Pick a number] and wait\nif <(answer mod 2) = 0> then\n  say [Even!]\nelse\n  say [Odd!]'),
        lesson(8, 'And, or, not', 'Combine conditions with and, or and not.', [
          [5, 'Look at the game rule.'],
          [15, 'Logic puzzles with and/or/not: “Who can ride? Taller than 120 cm AND older than 8.”'],
          [25, 'Scratch: a theme-park ride checker with two conditions.'],
          [10, 'Check task: a truth-table puzzle for and and or.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains the difference between and and or.', 'Solve 3 logic grid puzzles you send.'),
        lesson(9, 'Decision trees', 'Build a decision tree that reaches an answer with yes/no questions.', [
          [5, 'Go over the logic puzzles.'],
          [15, 'Play “guess the animal” with a paper decision tree.'],
          [25, 'Plan project 1: a decision-tree quiz on a topic the learner loves.'],
          [10, 'Check: every path on the tree ends in an answer.'],
          [5, 'Wrap-up and homework.'],
        ], 'The paper tree is complete.', 'Add 2 more questions to the tree.'),
        lesson(10, 'Project 1: building the decision-tree quiz', 'Turn the paper tree into a Scratch quiz.', [
          [5, 'Agree on today’s goal.'],
          [40, 'Build it with ask, answer and nested if/else.'],
          [10, 'Test every path.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 1 marking guide.', 'Ask a family member to play and note any wrong answers.'),
      ],
      commonMistakes: [
        { mistake: 'Putting the else action inside the if', help: 'Trace the flowchart with a finger: each branch has its own action.' },
        { mistake: 'Mixing up and and or', help: 'Use real examples: “cake AND ice cream” versus “cake OR ice cream”.' },
        { mistake: 'Answers with different capital letters not matching', help: 'Tell the user which answers to type, or check several spellings.' },
      ],
    },
    {
      title: 'Repeating things with loops',
      lessons: [
        lesson(11, 'Project 1: finish and show', 'Finish and present the decision-tree quiz.', [
          [5, 'What did the family tester find?'],
          [30, 'Fix and finish.'],
          [15, 'The learner presents the quiz and explains how the tree works.'],
          [5, 'Mark it against the rubric together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Find 3 patterns that repeat (in music, tiles or a dance).'),
        lesson(12, 'Spotting repetition', 'Spot repeated steps and replace them with a loop.', [
          [5, 'Share the patterns.'],
          [15, 'Write the steps for a square: notice the repeat. Rewrite with “repeat 4”.'],
          [25, 'Blockly Games Maze levels with repeat; Scratch shapes with repeat.'],
          [10, 'Check task: shorten a 12-block script with a loop.'],
          [5, 'Wrap-up and homework.'],
        ], 'The shorter script does the same thing.', 'Draw a pattern that repeats on paper.'),
        lesson(13, 'Counting loops and patterns', 'Use loops inside loops to draw patterns.', [
          [5, 'Look at the pattern.'],
          [15, 'Nested loops: repeat a shape, turning a little each time.'],
          [25, 'Scratch pen art: flowers and spirals.'],
          [10, 'Check task: how many times does the inner block run in repeat 3 { repeat 4 }?'],
          [5, 'Wrap-up and homework.'],
        ], 'Answer 12, with an explanation.', 'Design a pen-art pattern to code next lesson.',
        'repeat 12\n  repeat 4\n    move 50 steps\n    turn right 90 degrees\n  turn right 30 degrees'),
        lesson(14, 'Loops until something happens', 'Use repeat-until and loops with conditions.', [
          [5, 'Code the homework pattern.'],
          [15, 'Show repeat until: walk until touching the wall.'],
          [25, 'A guessing game that loops until the answer is right.'],
          [10, 'Check task: what happens if the condition is never true?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains an endless loop and how to avoid it.', 'Find a number pattern (like 2, 4, 8, 16) and its rule.'),
        lesson(15, 'Patterns in numbers', 'Use loops and variables to make number patterns.', [
          [5, 'Share the number pattern.'],
          [15, 'Times tables, counting up and doubling with a loop and a variable.'],
          [25, 'Scratch: list the first 10 square numbers, then the first 10 doubles.'],
          [10, 'Check task: make a pattern the tutor describes.'],
          [5, 'Wrap-up and homework.'],
        ], 'The pattern is correct.', 'Think of a simple game that needs both loops and decisions.'),
        lesson(16, 'Loops and decisions together', 'Combine loops and if/else in one program.', [
          [5, 'Hear the game idea.'],
          [15, 'FizzBuzz unplugged as a clapping game, then in Scratch.'],
          [25, 'A catch game: loop forever, if touching then score.'],
          [10, 'Check task: trace a short program step by step on paper.'],
          [5, 'Wrap-up and homework.'],
        ], 'The trace matches what the program does.', 'Choose a logic puzzle you like (sudoku, mazes, river crossing).'),
      ],
      commonMistakes: [
        { mistake: 'Putting a block outside the loop that should be inside', help: 'Trace one loop round with a finger.' },
        { mistake: 'Off-by-one counts', help: 'Count the repeats aloud together.' },
        { mistake: 'Endless loops', help: 'Ask: “What changes each time round so the loop can stop?”' },
      ],
    },
    {
      title: 'Breaking big problems into small ones',
      lessons: [
        lesson(17, 'Decomposition', 'Break a big task into smaller tasks.', [
          [5, 'Talk about the chosen puzzle type.'],
          [15, 'Break down “plan a birthday party” into parts and sub-parts on paper.'],
          [25, 'Break a game (Pong or a maze) into parts: player, walls, score, win.'],
          [10, 'Check task: break down a task the tutor names.'],
          [5, 'Wrap-up and homework.'],
        ], 'Each part is small enough to do in one go.', 'Sketch your logic puzzle game on paper.'),
        lesson(18, 'Project 2: planning the logic puzzle game', 'Plan the puzzle game in parts.', [
          [5, 'Look at the sketch.'],
          [20, 'List the parts and the order to build them.'],
          [25, 'Build the first part.'],
          [5, 'Check: the first part works on its own.'],
          [5, 'Wrap-up and homework.'],
        ], 'A clear list of parts exists.', 'Write the rules of the puzzle in 3 sentences.'),
        lesson(19, 'Project 2: building', 'Build and test the puzzle game part by part.', [
          [5, 'Agree on today’s parts.'],
          [40, 'Build, testing each part before the next.'],
          [10, 'Test the whole game.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 2 marking guide.', 'Ask someone to play and time how long they take.'),
        lesson(20, 'Project 2: finish and show', 'Finish and present the logic puzzle game.', [
          [5, 'What did the tester find?'],
          [30, 'Fix and finish.'],
          [20, 'Presentation and marking.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Shuffle 10 playing cards and sort them. Count how many moves it takes.'),
      ],
      commonMistakes: [
        { mistake: 'Starting to build before planning', help: 'Ask for the list of parts first.' },
        { mistake: 'Building everything, then testing', help: 'Test each part as soon as it is built.' },
      ],
    },
    {
      title: 'Finding faster ways to solve a problem',
      lessons: [
        lesson(21, 'Searching: one by one or by halves', 'Compare checking every item with splitting in half.', [
          [5, 'How many moves did the card sort take?'],
          [15, 'Guess my number from 1–100: compare guessing in order with halving.'],
          [25, 'Count the steps for each method with different numbers and make a table.'],
          [10, 'Check task: why is halving faster for big lists?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains why halving needs a sorted list.', 'Play “guess my number” with someone at home using halving.'),
        lesson(22, 'Sorting with cards', 'Sort with two methods and compare the number of steps.', [
          [5, 'Share the guessing game.'],
          [15, 'Sort cards with selection sort (find the smallest each time).'],
          [25, 'Sort with bubble sort (swap neighbours), counting swaps for both methods.'],
          [10, 'Check task: which method suits a nearly sorted pile?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains both methods with the cards.', 'Write 3 maths or code challenges for a friend.'),
        lesson(23, 'Project 3: the challenge set', 'Build a set of maths and code challenges with answers.', [
          [5, 'Look at the challenge ideas.'],
          [40, 'Build 5 challenges at rising difficulty, with worked answers, on paper or in Scratch.'],
          [10, 'The tutor tries the challenges.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 3 marking guide.', 'Prepare a short showcase of all three projects.'),
        lesson(24, 'Showcase and next steps', 'Present the projects, review and agree next steps.', [
          [20, 'Showcase: the learner presents all three projects.'],
          [15, 'Final review puzzles from every module.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: Python Programming or Game Development.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Thinking faster always means fewer lines of code', help: 'Count the steps the method takes, not the lines.' },
        { mistake: 'Halving an unsorted list', help: 'Show that halving only works when the list is in order.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a decision-tree quiz',
      when: 'Lessons 9–11',
      brief: 'A Scratch quiz that asks yes/no questions and reaches an answer, on a topic the learner loves (animals, footballers, food).',
      mustHave: ['At least 6 questions in the tree', 'Every path ends in an answer', 'Uses ask, answer and if/else', 'Tested by someone else'],
      stretch: ['Learns a new answer when it is wrong', 'Pictures for each answer', 'A score for the player'],
      rubric: [
        { criterion: 'Correct logic', secure: 'Every path gives the right answer.', developing: 'Some paths are wrong or missing.' },
        { criterion: 'Planning', secure: 'Paper tree matches the program.', developing: 'Built without a plan.' },
        { criterion: 'Explaining', secure: 'Explains how the tree decides.', developing: 'Needs prompting.' },
      ],
    },
    {
      title: 'Project 2: a logic puzzle game',
      when: 'Lessons 17–20',
      brief: 'A puzzle game in Scratch, such as a sliding puzzle, a code-breaker, a river-crossing puzzle or a maze with keys.',
      mustHave: ['Clear rules shown to the player', 'Uses loops and decisions', 'A way to win', 'Built in planned parts'],
      stretch: ['Several levels', 'A move counter or timer', 'A hint button'],
      rubric: [
        { criterion: 'It works', secure: 'Playable from start to win.', developing: 'Some parts do not work.' },
        { criterion: 'Decomposition', secure: 'Built and tested in parts.', developing: 'Built all at once.' },
        { criterion: 'Playability', secure: 'A tester understood and enjoyed it.', developing: 'Testers got confused.' },
      ],
    },
    {
      title: 'Project 3: a set of maths and code challenges',
      when: 'Lessons 21–23',
      brief: 'Five challenges at rising difficulty, with worked answers, that another learner could solve.',
      mustHave: ['5 challenges, easy to hard', 'A worked answer for each', 'At least one about loops and one about decisions'],
      stretch: ['Built as an interactive Scratch quiz', 'Hints for each challenge'],
      rubric: [
        { criterion: 'Correct answers', secure: 'All answers are right and explained.', developing: 'Some answers wrong.' },
        { criterion: 'Difficulty', secure: 'Gets harder step by step.', developing: 'All the same difficulty.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 8–9', advice: 'More unplugged time and Code.org courses; shorter tasks.' },
    { learner: 'Ages 10–13', advice: 'Harder Blockly Games levels and more Scratch building. Introduce proper words (algorithm, condition, iteration).' },
    { learner: 'Learners who find maths hard', advice: 'Use pictures and objects instead of numbers, and keep number patterns simple.' },
    { learner: 'Learners who move fast', advice: 'Add puzzles from the resources list and start simple Python in module 5.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met; otherwise agree a short plan to finish.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Can explain sequence, decision, loop and decomposition with an example of each',
      'Can debug a short broken program using the method from lesson 5',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', true),
  safeguarding: CHILD_SAFEGUARDING,
  resources: [
    { label: 'Blockly Games', note: 'Free puzzles from sequences to loops', url: 'https://blockly.games/' },
    { label: 'Code.org', note: 'Free courses and puzzles; no account needed to start', url: 'https://code.org/' },
    { label: 'Scratch', note: 'Free block coding in the browser', url: 'https://scratch.mit.edu/' },
    { label: 'CS Unplugged', note: 'Free unplugged activities for sorting, searching and logic', url: 'https://www.csunplugged.org/' },
    { label: 'Bebras challenges', note: 'Past computational-thinking puzzles by age group', url: 'https://www.bebras.org/' },
  ],
};
