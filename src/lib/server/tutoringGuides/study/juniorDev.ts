import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Junior Dev Track guide (track id
 * junior-dev-track, ages 5–10, Scratch), keyed by lesson number. Staff only.
 * Sources are child-safe sites a tutor can also show a parent.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const WIKI = 'https://en.scratch-wiki.info/wiki';

const SCRATCH_IDEAS = s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'Official step-by-step tutorials and activity cards. Pick one that matches the lesson for extra practice.');
const SCRATCH_PARENTS = s('Scratch for parents (official)', 'https://scratch.mit.edu/parents/', 'Plain-English answers for families: what Scratch is, age suitability and how the online community is moderated.');
const LEARNING_LIBRARY = s('Scratch Foundation learning library', 'https://www.scratchfoundation.org/learn/learning-library', 'Printable guides, coding cards and videos from the makers of Scratch.');
const SCRATCHJR = s('ScratchJr interface guide (official)', 'https://www.scratchjr.org/explore/interface', 'What every ScratchJr button and block does. Use it for 5–6 year olds who cannot read Scratch’s text blocks yet.');
const KS1 = s('BBC Bitesize KS1 Computing', 'https://www.bbc.co.uk/bitesize/topics/z3tbwmn', 'Short videos and activities for 5–7 year olds about algorithms, coding and debugging.');
const KS2 = s('BBC Bitesize KS2 Computing', 'https://www.bbc.co.uk/bitesize/topics/zs7s4wx', 'Short videos and activities for 7–11 year olds on coding, loops, variables and debugging.');
const UNPLUGGED = s('Code.org unplugged activities for ages 5–11', 'https://studio.code.org/courses/k5-unplugged/units/1', 'Free activities without a computer that teach sequences, loops and debugging. Good for wiggle breaks.');
const CHILDNET_KIDS = s('Childnet: help for 4–11 year olds', 'https://www.childnet.com/young-people/4-11-year-olds/', 'Child-friendly online safety games, videos and the SMART rules.');

export const JUNIOR_DEV_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Scratch is a free coding tool where children snap blocks together instead of typing. A project has a stage (where things happen) and sprites (the characters). Each sprite has its own scripts: stacks of blocks that tell it what to do.',
      'The green flag starts a project and the red stop sign stops it. Clicking a single block runs it on its own, which is a safe way to explore: let the child click blocks and guess what will happen before they look.',
      'For the first lesson, success is the child feeling in control. Let them hold the mouse. A sprite that moves and talks when the flag is clicked is a big win at this age.',
    ],
    keyTerms: [
      { term: 'Sprite', meaning: 'A character or object on the stage that you can program.' },
      { term: 'Stage', meaning: 'The area where the project plays. It can have backdrops.' },
      { term: 'Block', meaning: 'One instruction. Blocks snap together like puzzle pieces.' },
      { term: 'Script', meaning: 'A stack of blocks joined together that runs from top to bottom.' },
    ],
    walkthrough: [
      'Drag out “when green flag clicked” and ask: “What do you think this block is for?”',
      'Snap “move 10 steps” underneath, click the flag, and watch the cat move a little.',
      'Add “say Hello! for 2 seconds” and click the flag again.',
      'Let the child change the number of steps and the words, and run it each time.',
    ],
    misconceptions: [
      { idea: 'The cat should move a long way with “move 10 steps”.', correction: '10 steps is very small. Try 100, and point out that the number controls how far it goes.' },
      { idea: 'Blocks lying near each other are joined.', correction: 'Only blocks that click together run as one script. Drag until you see the grey shadow, then let go.' },
    ],
    questions: ['What do you think will happen when we click the green flag?', 'How could we make the cat move further?'],
    sources: [
      s('Getting started tutorial in Scratch', 'https://scratch.mit.edu/projects/editor/?tutorial=getStarted', 'Opens Scratch with the official first tutorial beside the code area.'),
      s('Sprite (Scratch Wiki)', `${WIKI}/Sprite`, 'Community-written explanation of sprites, with pictures. For you, not the child.'),
      SCRATCH_PARENTS,
      SCRATCHJR,
    ],
  },
  2: {
    notes: [
      'An event is something that happens, such as clicking the green flag, pressing a key or clicking a sprite. Event blocks have a rounded “hat” top: they always go at the top of a script and decide when that script starts.',
      'One sprite can have several scripts, each starting with a different event. This is the first idea of programs reacting to people, which is what makes games possible.',
      'Arrow-key movement uses “change x by” (left and right) and “change y by” (up and down). You do not need to teach coordinates yet; “x is sideways, y is up and down” is enough.',
    ],
    keyTerms: [
      { term: 'Event', meaning: 'Something that happens and starts a script, like a key press.' },
      { term: 'Hat block', meaning: 'An event block with a curved top. It always goes first.' },
      { term: 'x and y', meaning: 'x is the sideways position and y is the up-and-down position on the stage.' },
    ],
    walkthrough: [
      'Show “when right arrow key pressed” and “change x by 10”. Press the key a few times.',
      'Ask the child how to make it go left. Let them try a negative number: “change x by -10”.',
      'Add “when this sprite clicked” and “play sound Meow” as a second script.',
      'Ask what makes each script start, and let them point to the hat block.',
    ],
    misconceptions: [
      { idea: 'The script runs when I press the key anywhere.', correction: 'Key presses only reach Scratch when the stage area is selected. Click the stage once first.' },
      { idea: 'All my scripts run at the same time when I click the flag.', correction: 'Only scripts that start with “when green flag clicked” run then. Others wait for their own event.' },
    ],
    questions: ['What makes this script start?', 'How could we make the sprite move up?'],
    sources: [
      s('Events blocks (Scratch Wiki)', `${WIKI}/Events_Blocks`, 'Every event block and when it fires.'),
      s('Motion blocks (Scratch Wiki)', `${WIKI}/Motion_Blocks`, 'How x, y, move and turn work, with diagrams of the stage.'),
      SCRATCH_IDEAS,
    ],
  },
  3: {
    notes: [
      'A loop repeats the blocks inside it. “repeat 10” runs them 10 times and then the script carries on; “forever” never stops until the red stop sign is clicked. Loops save the child from snapping the same blocks many times.',
      'Animation needs a pause: computers are so fast that without “wait” the costume changes are too quick to see. “wait 0.3 seconds” inside the loop is the usual fix.',
      'Repeat is a big idea in all programming. Link it to everyday life: brushing teeth back and forth, a song chorus, stairs.',
    ],
    keyTerms: [
      { term: 'Loop', meaning: 'Blocks that repeat.' },
      { term: 'repeat', meaning: 'A loop that runs a set number of times.' },
      { term: 'forever', meaning: 'A loop that keeps going until you stop the project.' },
      { term: 'Costume', meaning: 'One picture of a sprite. Switching costumes makes it look like it moves.' },
    ],
    walkthrough: [
      'Snap “next costume” under the green flag and click it a few times by hand.',
      'Ask: “How could we do this without clicking so much?” Then wrap it in “forever”.',
      'Run it: it flickers too fast. Ask what we could add, and put “wait 0.3 seconds” inside.',
      'Swap “forever” for “repeat 10” and count the dance moves together.',
    ],
    misconceptions: [
      { idea: 'Blocks after a forever loop will run eventually.', correction: 'Nothing under a forever loop ever runs, which is why forever has no bump at the bottom.' },
      { idea: 'Putting wait outside the loop slows the dance.', correction: 'The wait must be inside the loop so it happens every time round.' },
    ],
    questions: ['How many times will the cat change costume?', 'What would happen if we took the wait away?'],
    sources: [
      s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'repeat, forever, wait and the other control blocks explained.'),
      s('Animating (Scratch Wiki)', `${WIKI}/Animating`, 'Techniques for costume-switching animation.'),
      KS1,
    ],
  },
  4: {
    notes: [
      'An algorithm is a set of steps in the right order to do a job. Computers follow steps exactly and literally: they cannot guess what you meant. The “robot game”, where you act out instructions too literally, makes this clear and is fun.',
      'Order matters: “put on shoes, then socks” gives a silly result. Spotting a step in the wrong place is the first form of debugging.',
      'Keep the tone playful. Exaggerate following instructions exactly (walking into the wall if they forget “turn”) so the child laughs and fixes the steps.',
    ],
    keyTerms: [
      { term: 'Algorithm', meaning: 'Steps in order to do a job.' },
      { term: 'Sequence', meaning: 'The order the steps happen in.' },
      { term: 'Bug', meaning: 'A mistake in the steps that makes things go wrong.' },
    ],
    walkthrough: [
      'Ask the child to give you instructions to pick up a toy across the room.',
      'Follow them exactly, including any missing step, and let them correct you.',
      'Show a scrambled 4-block Scratch script and ask them to put it in order.',
      'Run it and check together whether the sprite reaches the target.',
    ],
    misconceptions: [
      { idea: 'The computer knows what I meant.', correction: 'It only does exactly what the blocks say, in order. That is why we check our steps.' },
    ],
    questions: ['Which step should come first?', 'What would happen if we swapped these two steps?'],
    sources: [
      s('What is an algorithm? (BBC Bitesize)', 'https://www.bbc.co.uk/bitesize/articles/z3whpv4', 'Child-friendly video and examples you can share with the learner.'),
      UNPLUGGED,
      s('Algorithm (Scratch Wiki)', `${WIKI}/Algorithm`, 'Explains algorithms using Scratch examples.'),
    ],
  },
  5: {
    notes: [
      'A mini project brings the first four lessons together: an event to start, a loop for animation and a sound or message. Keep it small enough to finish in one lesson, so the child ends with something to show.',
      'Planning first, even as a quick drawing, helps young children stay on track: who is the card for, what will it say, what will move?',
      'Ask the child to explain which blocks they used. Saying it out loud strengthens what they learned and builds confidence for showing work.',
    ],
    keyTerms: [
      { term: 'Project', meaning: 'Something you build from start to finish.' },
      { term: 'Plan', meaning: 'Deciding what to make before you start building.' },
    ],
    misconceptions: [
      { idea: 'A project has to be big to be good.', correction: 'A small, finished project is better than a big, unfinished one. Add extras only after it works.' },
    ],
    questions: ['Which block starts your card?', 'Where did you use a loop?'],
    sources: [
      SCRATCH_IDEAS,
      s('Looks blocks (Scratch Wiki)', `${WIKI}/Looks_Blocks`, 'say, think, costumes, effects and size: useful for decorating the card.'),
      LEARNING_LIBRARY,
    ],
  },
  6: {
    notes: [
      'Animation is a trick: showing slightly different pictures quickly makes the eye see movement. A walking sprite switches between costumes (legs forward, legs back) while it moves a few steps.',
      'Many Scratch sprites already have 2 or more costumes. Open the Costumes tab to show them, and let the child draw or edit one.',
      'The combination “move 10 steps, next costume, wait 0.1 seconds” inside a repeat is the standard walk cycle.',
    ],
    keyTerms: [
      { term: 'Costume', meaning: 'One picture of a sprite.' },
      { term: 'Animation', meaning: 'Pictures shown one after another so things look like they move.' },
      { term: 'Costumes tab', meaning: 'Where you see, draw and edit a sprite’s costumes.' },
    ],
    walkthrough: [
      'Open the Costumes tab and click between the costumes by hand.',
      'Build: repeat 10, then move 10 steps, next costume, wait 0.1 seconds.',
      'Add “if on edge, bounce” so the sprite turns round at the edge.',
      'If it walks upside down, set the rotation style to left-right.',
    ],
    misconceptions: [
      { idea: 'The sprite flips upside down because the code is broken.', correction: 'Bouncing turns it round. Set “rotation style left-right” so it only faces left or right.' },
    ],
    questions: ['Why does the sprite look like it is walking?', 'What happens if we make the wait longer?'],
    sources: [
      s('Costume (Scratch Wiki)', `${WIKI}/Costume`, 'How costumes work and how to switch them.'),
      s('Animating (Scratch Wiki)', `${WIKI}/Animating`, 'Walk cycles and other animation tricks.'),
      SCRATCH_IDEAS,
    ],
  },
  7: {
    notes: [
      'A backdrop is the picture behind everything on the stage. Changing the backdrop moves the story to a new place: a forest, a beach, a classroom.',
      'Use “switch backdrop to” for the scene and “when backdrop switches to” to make sprites react to the new scene, for example appearing only in the forest.',
      'Ask the child to plan the story as 3 scenes (beginning, middle, end). This sets up Project 1.',
    ],
    keyTerms: [
      { term: 'Backdrop', meaning: 'The background picture on the stage.' },
      { term: 'Scene', meaning: 'One part of a story in one place.' },
      { term: 'show / hide', meaning: 'Blocks that make a sprite appear or disappear.' },
    ],
    misconceptions: [
      { idea: 'Backdrops belong to a sprite.', correction: 'Backdrops belong to the stage. Click the stage (bottom right) to see and add them.' },
      { idea: 'The sprite will remember where it was when the project restarts.', correction: 'Set the starting backdrop and position at the start of the green flag script.' },
    ],
    questions: ['What are the three places in your story?', 'Which block moves us to the next place?'],
    sources: [
      s('Backdrop (Scratch Wiki)', `${WIKI}/Backdrop`, 'How backdrops work and related blocks.'),
      s('Looks blocks (Scratch Wiki)', `${WIKI}/Looks_Blocks`, 'show, hide and switch backdrop explained.'),
      KS2,
    ],
  },
  8: {
    notes: [
      'Sprites can talk using “say … for 2 seconds”. To make them take turns, one sprite sends a message with “broadcast” and another starts talking with “when I receive”. Broadcasts are like passing a note to say “your turn”.',
      'Using wait blocks to time a conversation works for two lines but quickly gets messy. Broadcast is the tidy way and is a big idea: parts of a program telling each other when to act.',
      'A knock-knock joke is the perfect first conversation.',
    ],
    keyTerms: [
      { term: 'broadcast', meaning: 'Sends a message to all sprites.' },
      { term: 'when I receive', meaning: 'Starts a script when a message arrives.' },
      { term: 'Message', meaning: 'A named signal, such as “answer”, sent with broadcast.' },
    ],
    walkthrough: [
      'Sprite 1: “say Knock knock! for 2 seconds”, then “broadcast answer”.',
      'Sprite 2: “when I receive answer”, then “say Who is there? for 2 seconds”.',
      'Run it and ask how the second sprite knew it was its turn.',
      'Continue the joke with a second message.',
    ],
    misconceptions: [
      { idea: 'Both sprites talk at once because the code is wrong.', correction: 'Both scripts start on the green flag. Use broadcast so the second sprite waits for its turn.' },
      { idea: 'A broadcast only goes to one sprite.', correction: 'Every sprite and the stage hear it. Only scripts with “when I receive” that message react.' },
    ],
    questions: ['How does the second sprite know when to talk?', 'What should the next message be called?'],
    sources: [
      s('Broadcast (Scratch Wiki)', `${WIKI}/Broadcast`, 'How broadcast and when I receive work, with examples.'),
      s('Events blocks (Scratch Wiki)', `${WIKI}/Events_Blocks`, 'All event blocks in one place.'),
      SCRATCH_IDEAS,
    ],
  },
  9: {
    notes: [
      'Project 1 uses everything from modules 1 and 2: events, loops, costumes, backdrops and broadcasts. Build it one scene at a time and test after each scene.',
      'Encourage the child to make the creative choices (characters, places, jokes) while you guide the coding. Ownership keeps young learners motivated.',
      'If time runs short, cut extras, not the ending. A story with a beginning, middle and end is the goal.',
    ],
    keyTerms: [
      { term: 'Test', meaning: 'Running the project to check it does what you planned.' },
      { term: 'Storyboard', meaning: 'Drawings of each scene, made before building.' },
    ],
    misconceptions: [
      { idea: 'Test only at the end.', correction: 'Test after every small change. It is much easier to find a bug in 3 new blocks than in 30.' },
    ],
    questions: ['Which scene are we building today?', 'Does this scene work the way you planned?'],
    sources: [
      s('Scratch Ideas: create a story', 'https://scratch.mit.edu/ideas', 'The official story tutorial and story coding cards.'),
      LEARNING_LIBRARY,
      KS2,
    ],
  },
  10: {
    notes: [
      'Finishing and presenting matters. Help the child test the whole story from the green flag, fix any timing problems and add a title screen if there is time.',
      'Presenting builds confidence and communication. Ask the child to explain one block they are proud of, not just show the story.',
      'Sharing on the Scratch website needs a parent’s permission and a Scratch account. Explain the community rules to the parent before sharing.',
    ],
    keyTerms: [
      { term: 'Present', meaning: 'Show your project and explain how you made it.' },
      { term: 'Share', meaning: 'Put a project on the Scratch website for others to see (with a parent’s permission).' },
    ],
    misconceptions: [
      { idea: 'Sharing a project means anyone can change mine.', correction: 'Others can only remix a copy. Your original stays the same.' },
    ],
    questions: ['Which part are you most proud of?', 'What would you add next time?'],
    sources: [
      SCRATCH_PARENTS,
      s('Scratch community guidelines', 'https://scratch.mit.edu/community_guidelines', 'The rules children agree to when sharing. Read them with the parent.'),
      s('Remix (Scratch Wiki)', `${WIKI}/Remix`, 'What remixing means and how credit works.'),
    ],
  },
  11: {
    notes: [
      'A variable is a named box that stores a number (or words) that can change, like a score. In Scratch, “Make a Variable” in the Variables category creates one, and a box on the stage shows its value.',
      'Always reset a variable at the start: “set score to 0” under the green flag. Otherwise the score continues from last time.',
      '“change score by 1” adds 1 each time. Using random positions makes a simple clicking game straight away.',
    ],
    keyTerms: [
      { term: 'Variable', meaning: 'A named box that stores a value that can change, like a score.' },
      { term: 'set', meaning: 'Puts a value in the variable, replacing what was there.' },
      { term: 'change by', meaning: 'Adds to (or takes away from) the variable.' },
    ],
    walkthrough: [
      'Make a variable called score and point to the box on the stage.',
      'Under the green flag: “set score to 0”.',
      'On the sprite: “when this sprite clicked”, “change score by 1”, “go to random position”.',
      'Play, then remove “set score to 0” and play again to show why we reset it.',
    ],
    misconceptions: [
      { idea: 'set and change do the same thing.', correction: '“set to 5” makes it 5. “change by 5” adds 5 to whatever it already is.' },
      { idea: 'The score resets itself.', correction: 'Only if you tell it to, with “set score to 0” at the start.' },
    ],
    questions: ['What is the score now, and what will it be after one more click?', 'Why do we set it to 0 at the start?'],
    sources: [
      s('Variable (Scratch Wiki)', `${WIKI}/Variable`, 'How variables work in Scratch, including for this sprite only and for all sprites.'),
      KS2,
      SCRATCH_IDEAS,
    ],
  },
  12: {
    notes: [
      '“touching …?” is a sensing block that asks a yes/no question: is this sprite touching another sprite, the edge or a colour? It fits inside an “if … then” block.',
      'The if block checks the question once. To keep checking during a game, put the “if” inside a “forever” loop. This is the most common pattern in Scratch games.',
      'Touching a colour is how mazes work: walls are one colour, and the sprite bounces back when it touches that colour.',
    ],
    keyTerms: [
      { term: 'Sensing', meaning: 'Blocks that let a sprite notice things, like touching or keys.' },
      { term: 'if … then', meaning: 'Does the blocks inside only when the question is true.' },
      { term: 'Condition', meaning: 'A yes/no question, such as “touching apple?”' },
    ],
    misconceptions: [
      { idea: 'An if block keeps watching by itself.', correction: 'It checks once. Put it inside forever so it keeps checking.' },
      { idea: '“touching colour” never works.', correction: 'The colour must match exactly. Use the colour picker in the block to click the real wall colour.' },
    ],
    questions: ['What question is the if block asking?', 'Why do we need forever around it?'],
    sources: [
      s('Touching ()? block (Scratch Wiki)', `${WIKI}/Touching_()%3F_(block)`, 'How touching works and common problems.'),
      s('Sensing blocks (Scratch Wiki)', `${WIKI}/Sensing_Blocks`, 'All the sensing blocks.'),
      KS2,
    ],
  },
  13: {
    notes: [
      'A maze game combines arrow-key movement (lesson 2) with “touching colour” (lesson 12). When the player touches a wall colour, move it back the way it came so it cannot pass through.',
      'Draw the maze as a backdrop with thick walls in one colour. Keep the player sprite small so it fits through the paths.',
      'Set a starting position with “go to x: y:” under the green flag, so each game starts in the same place.',
    ],
    keyTerms: [
      { term: 'Collision', meaning: 'When two things touch in a game.' },
      { term: 'Starting position', meaning: 'Where the player begins each game.' },
    ],
    misconceptions: [
      { idea: 'The player gets stuck in the wall because the maze is wrong.', correction: 'Move it back by the same amount it moved (e.g. change x by -5 after change x by 5) so it never ends up inside the wall.' },
    ],
    questions: ['What happens when the player touches the wall?', 'Where should the game start?'],
    sources: [
      s('Scratch Ideas: game tutorials', 'https://scratch.mit.edu/ideas', 'Official game tutorials and coding cards, including chase and maze-style games.'),
      s('Touching ()? block (Scratch Wiki)', `${WIKI}/Touching_()%3F_(block)`, 'Touching colours and sprites.'),
      s('Motion blocks (Scratch Wiki)', `${WIKI}/Motion_Blocks`, 'go to x: y:, change x and change y.'),
    ],
  },
  14: {
    notes: [
      'Levels are usually different backdrops. When the player reaches the goal, switch to the next backdrop and send the player back to the start.',
      'A variable called level helps: “change level by 1” when the goal is reached. Later, the game can do different things depending on the level.',
      'Test each level on its own. Make level 2 a little harder, not much harder.',
    ],
    keyTerms: [
      { term: 'Level', meaning: 'One stage of a game, often harder than the one before.' },
      { term: 'Goal', meaning: 'The thing the player must reach to finish a level.' },
    ],
    misconceptions: [
      { idea: 'The player stays in the same spot on the new level, so it is fine.', correction: 'The player may start inside a wall. Always send them to the start position for the new level.' },
    ],
    questions: ['What should happen when the player reaches the goal?', 'How is level 2 harder?'],
    sources: [
      s('Backdrop (Scratch Wiki)', `${WIKI}/Backdrop`, 'Switching backdrops for levels.'),
      s('Variable (Scratch Wiki)', `${WIKI}/Variable`, 'Using a level variable.'),
      SCRATCH_IDEAS,
    ],
  },
  15: {
    notes: [
      'Project 2 is the full maze game with at least 2 levels. Use a checklist: movement, walls, goal, level change, starting position, and a score or timer if there is time.',
      'Let the child design the levels on paper first. Building from a drawing is much faster than inventing while coding.',
      'Test after each part and tick it off the checklist.',
    ],
    keyTerms: [
      { term: 'Checklist', meaning: 'A list of what the game must do, ticked off as each part works.' },
    ],
    misconceptions: [
      { idea: 'Adding more features makes a better game.', correction: 'A game with fewer features that all work is more fun than one with many broken ones.' },
    ],
    questions: ['What is left on our checklist?', 'What should we test next?'],
    sources: [SCRATCH_IDEAS, LEARNING_LIBRARY, KS2],
  },
  16: {
    notes: [
      'Help the child polish the game: a start screen, a “You win!” message and sound effects. Then let someone else play it.',
      'Presenting: the child explains how the walls and levels work. Ask them to show you one bug they fixed.',
    ],
    keyTerms: [{ term: 'Polish', meaning: 'Small finishing touches that make a game feel complete.' }],
    misconceptions: [
      { idea: 'If I can play it, everyone can.', correction: 'Other players do things you did not expect. Watching them play shows what to improve.' },
    ],
    questions: ['What was the hardest bug to fix?', 'What would you add to level 3?'],
    sources: [SCRATCH_PARENTS, s('Scratch community guidelines', 'https://scratch.mit.edu/community_guidelines', 'Read with the parent before sharing.'), LEARNING_LIBRARY],
  },
  17: {
    notes: [
      'A bug is a mistake that makes a program do something unexpected. All programmers make bugs every day. Calling the child a “bug detective” turns mistakes into a game.',
      'Common Scratch bugs: a missing event block, blocks on the wrong sprite, a forever loop with no wait, a variable that is not reset, and loose blocks that are not snapped in.',
      'Start with short broken scripts (3–5 blocks) that have one bug each.',
    ],
    keyTerms: [
      { term: 'Bug', meaning: 'A mistake in a program.' },
      { term: 'Debugging', meaning: 'Finding and fixing bugs.' },
    ],
    misconceptions: [
      { idea: 'Bugs mean I am bad at coding.', correction: 'Every programmer gets bugs. Being good at coding means being good at finding them.' },
    ],
    questions: ['What did you expect to happen, and what actually happened?', 'Which block do you think is wrong?'],
    sources: [
      s('Debugging (Scratch Wiki)', `${WIKI}/Debugging`, 'Common debugging methods for Scratch projects.'),
      KS1,
      UNPLUGGED,
    ],
  },
  18: {
    notes: [
      'For bigger projects, use a step-by-step method: 1. Say what should happen. 2. Say what actually happens. 3. Find the script involved. 4. Click its blocks one by one or add a “say” block to see what is going on. 5. Change one thing and test.',
      'Changing one thing at a time is the key habit. If you change several things, you will not know which one fixed it.',
    ],
    keyTerms: [
      { term: 'Expected', meaning: 'What you planned the program to do.' },
      { term: 'Actual', meaning: 'What it really does.' },
    ],
    misconceptions: [
      { idea: 'Change lots of things until it works.', correction: 'Change one thing at a time and test, so you know what fixed it.' },
    ],
    questions: ['What should happen here?', 'What is one thing we can change and test?'],
    sources: [
      s('Debugging (Scratch Wiki)', `${WIKI}/Debugging`, 'More detailed debugging ideas.'),
      s('Control blocks (Scratch Wiki)', `${WIKI}/Control_Blocks`, 'Useful when the bug is in a loop or if.'),
      KS2,
    ],
  },
  19: {
    notes: [
      'Testing with others means watching someone play without helping them. Their confusion shows what is unclear: instructions, controls or difficulty.',
      'Teach the child to note feedback, not argue with it. Then pick the one or two most useful changes.',
    ],
    keyTerms: [
      { term: 'Feedback', meaning: 'What others tell you about your project.' },
      { term: 'User', meaning: 'The person using or playing your project.' },
    ],
    misconceptions: [
      { idea: 'If the player is confused, they are doing it wrong.', correction: 'If players get confused, the game needs clearer instructions or controls.' },
    ],
    questions: ['Where did the player get stuck?', 'Which change would help the most?'],
    sources: [KS2, SCRATCH_IDEAS, LEARNING_LIBRARY],
  },
  20: {
    notes: [
      'Remixing means improving an earlier project with new skills, for example adding a score to the animated story or a timer to the maze game.',
      'On the Scratch website, remixing someone else’s project makes a copy and credits them automatically. Remind the child to say whose project they built on.',
    ],
    keyTerms: [{ term: 'Remix', meaning: 'Making a new version of a project, giving credit to the original.' }],
    misconceptions: [
      { idea: 'Remixing is copying.', correction: 'Remixing is allowed and encouraged on Scratch, as long as you add something new and give credit.' },
    ],
    questions: ['What new skill could make this project better?', 'Who should we give credit to?'],
    sources: [s('Remix (Scratch Wiki)', `${WIKI}/Remix`, 'How remixing and credit work.'), s('Scratch community guidelines', 'https://scratch.mit.edu/community_guidelines', 'Includes giving credit when remixing.'), SCRATCH_IDEAS],
  },
  21: {
    notes: [
      'Private information is anything that could help a stranger find or contact a child: full name, address, school, phone number, passwords, photos in school uniform and their location.',
      'On Scratch, children should use a username that is not their real name and never share private information in comments or projects. Scratch’s community rules say the same.',
      'Keep this lesson calm and positive. The message is “keep it private and tell a trusted adult”, not fear.',
    ],
    keyTerms: [
      { term: 'Private information', meaning: 'Things about you that strangers should not know, like your address.' },
      { term: 'Username', meaning: 'The name you use online. It should not be your real name.' },
      { term: 'Trusted adult', meaning: 'A parent, carer or teacher you can talk to.' },
    ],
    misconceptions: [
      { idea: 'It is fine to share with someone I met online if they are nice.', correction: 'People online may not be who they say. Keep private information private and tell a trusted adult.' },
    ],
    questions: ['Is it OK to share your school’s name in a comment?', 'Who is a trusted adult you can tell?'],
    sources: [
      CHILDNET_KIDS,
      s('Be Internet Awesome (Google)', 'https://beinternetawesome.withgoogle.com/en_us/', 'Free online safety lessons and the Interland game for children.'),
      SCRATCH_PARENTS,
    ],
  },
  22: {
    notes: [
      'A strong password is long and hard to guess. A good method for children is three random words joined together, such as “TigerCloudSpoon”, which is long but easy to remember. The UK’s National Cyber Security Centre recommends this method.',
      'Passwords are secret: only share them with a parent or carer, never with friends.',
      'Weak passwords include names, birthdays, “password” and “123456”.',
    ],
    keyTerms: [
      { term: 'Password', meaning: 'A secret word that protects an account.' },
      { term: 'Strong password', meaning: 'A long password that is hard to guess.' },
    ],
    misconceptions: [
      { idea: 'A strong password must be short and full of symbols.', correction: 'Length matters most. Three random words are long, strong and easy to remember.' },
      { idea: 'I can share my password with my best friend.', correction: 'Only a parent or carer should know it.' },
    ],
    questions: ['Is your pet’s name a good password? Why not?', 'Can you make up a three-random-words password (but not use it)?'],
    sources: [
      s('Three random words (NCSC)', 'https://www.ncsc.gov.uk/blog-post/three-random-words-or-thinkrandom-0', 'Why the UK cyber security agency recommends three random words.'),
      s('Protect your accounts (NCSC)', 'https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-accounts', 'Plain-English password advice for families.'),
      s('Be Internet Awesome: Interland', 'https://beinternetawesome.withgoogle.com/en_us/interland', 'A free game with a password level (Tower of Treasure).'),
    ],
  },
  23: {
    notes: [
      'If something online makes a child feel worried, upset or uncomfortable, they should stop, not reply, and tell a trusted adult. They will not be in trouble for telling.',
      'Being kind online means treating people as you would face to face: no unkind comments and no sharing others’ pictures without asking.',
      'If a child tells you something worrying during a lesson, stay calm, thank them for telling you and follow ReactJav’s safeguarding steps by informing the parent and ReactJav.',
    ],
    keyTerms: [
      { term: 'Cyberbullying', meaning: 'Being unkind or hurtful to someone online.' },
      { term: 'Report', meaning: 'Telling an adult or using a site’s report button.' },
    ],
    misconceptions: [
      { idea: 'If I tell, I will lose my tablet.', correction: 'Telling is always the right thing. Trusted adults want to help.' },
    ],
    questions: ['What would you do if a message made you feel upset?', 'Who could you tell?'],
    sources: [
      CHILDNET_KIDS,
      s('How to stop cyberbullying (UNICEF)', 'https://www.unicef.org/stories/how-to-stop-cyberbullying', 'Advice for children and parents in plain language.'),
      s('Childnet help and advice', 'https://www.childnet.com/help-and-advice/', 'Where to get help and how to report worrying content or contact. Useful background for tutors and parents.'),
    ],
  },
  24: {
    notes: [
      'The showcase celebrates progress: the child presents the family guide to staying safe online and their favourite projects. Invite the parent.',
      'Agree next steps with the family. Logic & Problem Solving suits children ready for more challenge; AI for Young Creators suits ages 10+.',
    ],
    keyTerms: [{ term: 'Showcase', meaning: 'An event to show what you have made and learned.' }],
    misconceptions: [
      { idea: 'Finishing the track means coding is finished.', correction: 'It is a first step. The next track builds on everything learned here.' },
    ],
    questions: ['Which project are you most proud of?', 'What do you want to learn next?'],
    sources: [SCRATCH_PARENTS, KS2, s('Raspberry Pi Foundation: Scratch pathway', 'https://projects.raspberrypi.org/en/pathways/scratch-intro', 'Free follow-on Scratch projects for practice at home.')],
  },
};
