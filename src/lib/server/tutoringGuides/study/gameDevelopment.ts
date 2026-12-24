import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Game Development guide (track id
 * game-development: Pygame, then Godot), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const PG = 'https://www.pygame.org/docs';
const GD = 'https://docs.godotengine.org/en/stable';

const PG_DOCS = s('Pygame documentation', `${PG}/`, 'Official reference for every Pygame module.');
const PG_PRIMER = s('Pygame: a primer (Real Python)', 'https://realpython.com/pygame-a-primer/', 'A clear, complete walkthrough of a small Pygame game: window, loop, sprites, collisions and sound.');
const GAME_LOOP = s('Game Loop (Game Programming Patterns)', 'https://gameprogrammingpatterns.com/game-loop.html', 'Free book chapter explaining the game loop and frame timing. Great background for tutors.');
const GD_FIRST = s('Your first 2D game (Godot docs)', `${GD}/getting_started/first_2d_game/index.html`, 'The official step-by-step 2D game tutorial.');

export const GAME_DEVELOPMENT_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Pygame is a free Python library for 2D games. Install it with “pip install pygame” (on some systems “python -m pip install pygame”). A first program opens a window and keeps it open with a loop that handles the window’s close button.',
      'Every Pygame program has the same shape: init, create the screen, then a while loop that reads events, updates and draws, and calls clock.tick(60) to run at about 60 frames per second. Ending with pygame.quit() closes things cleanly.',
    ],
    keyTerms: [
      { term: 'Library', meaning: 'Ready-made code you can use in your own programs, such as Pygame.' },
      { term: 'Window / surface', meaning: 'The area Pygame draws on, created with set_mode.' },
      { term: 'Event', meaning: 'Something that happens, like a key press or closing the window.' },
      { term: 'Frame', meaning: 'One picture drawn on screen. Games draw many per second.' },
    ],
    walkthrough: [
      'Install Pygame and run the example: an empty window appears.',
      'Point out the event loop and what happens without it (the window freezes).',
      'Fill the screen with a colour and call pygame.display.flip() to show it.',
      'Change the window size and colour to show they control it.',
    ],
    misconceptions: [
      { idea: 'Drawing appears straight away.', correction: 'Nothing shows until pygame.display.flip() (or update()) is called each frame.' },
      { idea: 'The window close button works automatically.', correction: 'You must handle the pygame.QUIT event and end the loop.' },
    ],
    questions: ['What does each part of the loop do?', 'What would happen without clock.tick(60)?'],
    sources: [s('Pygame intro tutorial (official)', `${PG}/tut/PygameIntro.html`, 'The official introduction with a first program.'), s('Newbie guide to Pygame (official)', `${PG}/tut/newbieguide.html`, 'Common beginner mistakes and good habits.'), PG_PRIMER],
  },
  2: {
    notes: [
      'Games have goals (what the player tries to do), rules (what is allowed), challenge (what makes it hard) and reward (what makes it feel good). Analysing favourite games with these four words builds design thinking.',
      'Fun usually comes from meaningful choices and the right level of challenge: too easy is boring, too hard is frustrating.',
    ],
    keyTerms: [
      { term: 'Mechanic', meaning: 'An action the player can do, such as jump or shoot.' },
      { term: 'Goal', meaning: 'What the player is trying to achieve.' },
      { term: 'Feedback', meaning: 'How the game shows the result of an action, such as a sound or score.' },
    ],
    misconceptions: [{ idea: 'Better graphics make a game more fun.', correction: 'Clear goals, good challenge and feedback matter more than graphics.' }],
    questions: ['What is the goal of your favourite game?', 'What makes it challenging?'],
    sources: [GAME_LOOP, s('Kenney free game assets', 'https://kenney.nl/assets', 'Free (public domain) art for prototypes, so design ideas are not held back by drawing.'), PG_PRIMER],
  },
  3: {
    notes: [
      'A paper prototype tests a game idea using paper, dice and tokens before coding. It is fast to change and shows whether the rules are fun.',
      'Play it with the tutor, note what is confusing or boring, and change one rule at a time.',
    ],
    keyTerms: [
      { term: 'Prototype', meaning: 'A quick, rough version used to test an idea.' },
      { term: 'Playtest', meaning: 'Watching someone play to find problems.' },
    ],
    misconceptions: [{ idea: 'Prototyping wastes time.', correction: 'Finding a bad rule on paper takes minutes; in code it can take hours.' }],
    questions: ['Which rule was confusing?', 'What one change would make it more fun?'],
    sources: [GAME_LOOP, s('Kenney free game assets', 'https://kenney.nl/assets', 'Free art for when the prototype moves to code.'), PG_PRIMER],
  },
  4: {
    notes: [
      'The game loop runs many times a second and does three things every frame: handle input (events and keys), update the game state (positions, scores, collisions) and draw everything, then repeat.',
      'Keeping these three parts separate makes games easier to understand and fix. clock.tick(60) caps the speed so the game runs the same on fast and slow computers.',
    ],
    keyTerms: [
      { term: 'Game loop', meaning: 'The loop that handles input, updates and draws, many times a second.' },
      { term: 'Game state', meaning: 'All the information about the game right now, such as positions and score.' },
      { term: 'FPS', meaning: 'Frames per second: how many times the loop runs each second.' },
    ],
    misconceptions: [{ idea: 'You only redraw what changed.', correction: 'Simple games clear and redraw the whole screen every frame.' }],
    questions: ['Which part of the loop moves the player?', 'Why do we clear the screen each frame?'],
    sources: [GAME_LOOP, s('pygame.time reference (official)', `${PG}/ref/time.html`, 'Clock and tick explained.'), PG_PRIMER],
  },
  5: {
    notes: [
      'pygame.key.get_pressed() returns which keys are held down right now, which gives smooth movement. KEYDOWN events fire once per press and suit actions like jumping or shooting.',
      'Clamping keeps the player on screen: player.x = max(0, min(player.x, WIDTH - player.width)). A pygame.Rect stores position and size together.',
    ],
    keyTerms: [
      { term: 'Rect', meaning: 'A Pygame rectangle that stores x, y, width and height.' },
      { term: 'Speed', meaning: 'How many pixels the player moves each frame.' },
      { term: 'Clamp', meaning: 'Keep a value between a minimum and maximum.' },
    ],
    walkthrough: [
      'Create player = pygame.Rect(300, 400, 40, 40) and draw it.',
      'Use get_pressed() for left and right, changing player.x by speed.',
      'Run it and move off the edge, then add the clamp line.',
      'Add up and down, and try different speeds.',
    ],
    misconceptions: [{ idea: 'Use KEYDOWN events for movement.', correction: 'Events fire once per press; get_pressed() gives smooth movement while held.' }],
    questions: ['What does the clamp line do?', 'How would you make the player faster?'],
    sources: [s('pygame.key reference (official)', `${PG}/ref/key.html`, 'get_pressed and key constants.'), s('pygame.Rect reference (official)', `${PG}/ref/rect.html`, 'Everything Rect can do, including clamp.'), PG_PRIMER],
  },
  6: {
    notes: [
      'Collision detection with rectangles: rect.colliderect(other) is True when two rectangles overlap. Most simple games use rectangles even when images are not square, because it is fast and good enough.',
      'For many objects, loop through a list or use collidelist. After a collision, update the state: remove the coin, add score, or lose a life.',
    ],
    keyTerms: [
      { term: 'Collision', meaning: 'When two game objects touch or overlap.' },
      { term: 'Hitbox', meaning: 'The rectangle used to check collisions.' },
    ],
    misconceptions: [{ idea: 'A collision is counted once.', correction: 'It is True every frame while overlapping. Remove or move the object, or use a flag.' }],
    questions: ['What should happen when the player hits a coin?', 'Why does the score keep going up while touching?'],
    sources: [s('pygame.Rect reference (official)', `${PG}/ref/rect.html`, 'colliderect, collidelist and collidepoint.'), s('pygame.sprite reference (official)', `${PG}/ref/sprite.html`, 'Sprite groups and spritecollide for many objects.'), PG_PRIMER],
  },
  7: {
    notes: [
      'Text in Pygame is drawn by rendering a string to an image with a Font, then blitting it: font.render(f"Score: {score}", True, colour). Render the text again each frame or whenever the value changes.',
      'Lives and game over: decrease lives on a hit; when lives reach 0, stop the game or switch to a game-over screen.',
    ],
    keyTerms: [
      { term: 'Font', meaning: 'A Pygame object used to turn text into an image.' },
      { term: 'blit', meaning: 'Draw one image onto another, such as text onto the screen.' },
    ],
    misconceptions: [{ idea: 'Render the text once at the start.', correction: 'The score changes, so render it again when it changes or each frame.' }],
    questions: ['Where in the loop should the score be drawn?', 'What happens when lives reach 0?'],
    sources: [s('pygame.font reference (official)', `${PG}/ref/font.html`, 'Creating fonts and rendering text.'), PG_DOCS, PG_PRIMER],
  },
  8: {
    notes: [
      'Enemies are objects that move by themselves each frame. Store them in a list and update and draw each one in a loop. random.randint gives random start positions and speeds.',
      'Spawn enemies over time with a timer (count frames, or use pygame.time.set_timer for a custom event). Remove enemies that leave the screen so the list does not grow forever.',
    ],
    keyTerms: [
      { term: 'Spawn', meaning: 'Create a new object in the game.' },
      { term: 'Randomness', meaning: 'Unpredictable values that make each game different.' },
    ],
    misconceptions: [{ idea: 'Removing items from a list while looping over it is fine.', correction: 'It can skip items. Loop over a copy (enemies[:]) or build a new list.' }],
    questions: ['How do we stop the enemy list getting huge?', 'How could the game get harder over time?'],
    sources: [s('pygame.time reference (official)', `${PG}/ref/time.html`, 'set_timer for spawning.'), s('random module (Python docs)', 'https://docs.python.org/3/library/random.html', 'randint, choice and other random functions.'), PG_PRIMER],
  },
  9: {
    notes: ['Project 1 combines movement, collisions, score, lives and enemies into one arcade game. Build in small steps and run the game after every change.', 'Keep the code organised: constants at the top, then setup, then the loop with input, update and draw sections.'],
    keyTerms: [{ term: 'Constant', meaning: 'A value that does not change, written in capitals, e.g. WIDTH.' }],
    misconceptions: [{ idea: 'One long loop is fine.', correction: 'Organising code into sections and functions makes bugs easier to find.' }],
    questions: ['Which part are we adding next?', 'Where does this code belong: input, update or draw?'],
    sources: [PG_PRIMER, GAME_LOOP, PG_DOCS],
  },
  10: {
    notes: ['Finish, playtest and present the arcade game. Balance difficulty (enemy speed, spawn rate) by watching someone play.'],
    keyTerms: [{ term: 'Balancing', meaning: 'Adjusting numbers so the game is challenging but fair.' }],
    misconceptions: [{ idea: 'If I can win, it is balanced.', correction: 'The creator knows the game well. Watch new players.' }],
    questions: ['Is the game too easy or too hard?', 'Which number would you change?'],
    sources: [PG_PRIMER, s('Kenney free game assets', 'https://kenney.nl/assets', 'Free art to polish the game.'), PG_DOCS],
  },
  11: {
    notes: [
      'Game states split a game into screens: menu, play and game over. A variable such as state = "menu" decides which input, update and draw code runs.',
      'This is the “state” pattern. It keeps each screen’s code separate and makes adding a pause screen easy.',
    ],
    keyTerms: [{ term: 'State', meaning: 'Which screen or mode the game is in.' }, { term: 'State machine', meaning: 'A design where the program switches between defined states.' }],
    misconceptions: [{ idea: 'Each screen needs its own loop.', correction: 'One loop is enough; check the state variable inside it.' }],
    questions: ['What changes state from menu to play?', 'How would you add a pause state?'],
    sources: [s('State (Game Programming Patterns)', 'https://gameprogrammingpatterns.com/state.html', 'The state pattern explained with game examples.'), GAME_LOOP, PG_PRIMER],
  },
  12: {
    notes: [
      'Images are loaded with pygame.image.load and should be converted (.convert() or .convert_alpha() for transparency) once, outside the loop. A sprite sheet is one image holding many frames; cut frames with subsurface.',
      'Animation: switch frames every few game frames using a counter, not every frame, or it will be too fast.',
    ],
    keyTerms: [{ term: 'Sprite sheet', meaning: 'One image containing many animation frames.' }, { term: 'convert_alpha', meaning: 'Prepares an image with transparency so it draws fast.' }],
    misconceptions: [{ idea: 'Load images inside the loop.', correction: 'Loading every frame is very slow. Load once at the start.' }],
    questions: ['How often should the animation frame change?', 'Why use convert_alpha?'],
    sources: [s('pygame.image reference (official)', `${PG}/ref/image.html`, 'Loading and converting images.'), s('pygame.sprite reference (official)', `${PG}/ref/sprite.html`, 'Sprite and Group classes.'), s('Kenney free game assets', 'https://kenney.nl/assets', 'Free sprite sheets.')],
  },
  13: {
    notes: [
      'pygame.mixer.Sound plays short effects; pygame.mixer.music streams background music. Keep volumes low and give players a way to mute.',
      'Use free sounds with a clear licence and credit them. sfxr-style tools make retro sound effects in seconds.',
    ],
    keyTerms: [{ term: 'Sound effect', meaning: 'A short sound for an action, such as a jump.' }, { term: 'Licence', meaning: 'The rules for using someone else’s work.' }],
    misconceptions: [{ idea: 'Any sound online is free to use.', correction: 'Check the licence and credit the creator.' }],
    questions: ['Which actions need a sound?', 'Where did this sound come from, and can we use it?'],
    sources: [s('pygame.mixer reference (official)', `${PG}/ref/mixer.html`, 'Playing sounds and music.'), s('sfxr sound effect maker', 'https://sfxr.me/', 'Make retro sound effects in the browser.'), s('OpenGameArt', 'https://opengameart.org/', 'Free art and sounds; each item lists its licence.')],
  },
  14: {
    notes: [
      'Levels from data: describe a level as a list of strings, where each character is a tile (# wall, P player, C coin). Loop over rows and columns with enumerate to create objects at x = col × TILE, y = row × TILE.',
      'Data-driven levels are quick to edit and add, and separate design from code.',
    ],
    keyTerms: [{ term: 'Tile', meaning: 'One square of a level grid.' }, { term: 'enumerate', meaning: 'Gives both the index and the item when looping.' }],
    walkthrough: ['Show the LEVEL list and point out each character’s meaning.', 'Loop with enumerate over rows, then over characters.', 'Create a wall Rect for each #, and set the player start for P.', 'Edit the level text and run again to show how easy changes are.'],
    misconceptions: [{ idea: 'row is the x position.', correction: 'row is the y direction (down); the column index is x.' }],
    questions: ['Where will the coin at row 1, column 3 appear?', 'How would you add level 2?'],
    sources: [s('Built-in functions: enumerate (Python docs)', 'https://docs.python.org/3/builtins/functions.html#enumerate', 'Official reference for enumerate.'), PG_PRIMER, s('Kenney free game assets', 'https://kenney.nl/assets', 'Free tile sets.')],
  },
  15: {
    notes: [
      'Godot is a free game engine. Everything is built from nodes (a sprite, a collision shape, a camera) arranged in trees called scenes. Scenes can be reused inside other scenes, like a player scene in a level scene.',
      'Scripts are written in GDScript, which looks like Python. The editor has a scene tree, a viewport, an inspector for node properties and a file system panel.',
    ],
    keyTerms: [{ term: 'Node', meaning: 'A building block in Godot, such as Sprite2D.' }, { term: 'Scene', meaning: 'A tree of nodes saved as a reusable file.' }, { term: 'Inspector', meaning: 'The panel for changing a node’s properties.' }],
    misconceptions: [{ idea: 'Godot needs a different language to Python.', correction: 'GDScript is very close to Python, so Pygame skills carry over.' }],
    questions: ['Which node shows a picture?', 'Why make the player its own scene?'],
    sources: [s('Nodes and scenes (Godot docs)', `${GD}/getting_started/step_by_step/nodes_and_scenes.html`, 'Official explanation of nodes and scenes.'), s('Introduction to Godot (official)', `${GD}/getting_started/introduction/index.html`, 'Overview of the engine and editor.'), GD_FIRST],
  },
  16: {
    notes: [
      'CharacterBody2D is the node for characters you control. In _physics_process(delta), add gravity when not on the floor, set velocity from input and call move_and_slide(), which moves and handles collisions.',
      'delta is the time since the last frame. Multiplying gravity by delta keeps movement the same on fast and slow computers. Negative y is up in Godot.',
    ],
    keyTerms: [{ term: 'CharacterBody2D', meaning: 'Godot node for player-controlled characters.' }, { term: 'velocity', meaning: 'Speed and direction, in pixels per second.' }, { term: 'delta', meaning: 'Seconds since the last frame.' }],
    walkthrough: ['Add a CharacterBody2D with a Sprite2D and a CollisionShape2D.', 'Attach the script and add gravity when not on the floor.', 'Set velocity.x from left/right input; jump only when on the floor.', 'Call move_and_slide() and test on a floor made of a StaticBody2D.'],
    misconceptions: [{ idea: 'A positive JUMP value makes the player go up.', correction: 'In Godot, y increases downwards, so jumping uses a negative value.' }],
    questions: ['Why only allow jumping on the floor?', 'What does delta do?'],
    sources: [s('Using CharacterBody2D (Godot docs)', `${GD}/tutorials/physics/using_character_body_2d.html`, 'Official guide with platformer examples.'), s('CharacterBody2D class reference', `${GD}/classes/class_characterbody2d.html`, 'Every property and method.'), s('GDScript basics (Godot docs)', `${GD}/tutorials/scripting/gdscript/gdscript_basics.html`, 'Language reference.')],
  },
  17: {
    notes: ['TileMaps paint levels from a tile set, with collision shapes defined once per tile. A Camera2D attached to the player follows them through bigger levels.', 'Set camera limits so it does not show outside the level.'],
    keyTerms: [{ term: 'TileSet', meaning: 'A collection of tiles with their collision shapes.' }, { term: 'Camera2D', meaning: 'A node that controls what part of the world is shown.' }],
    misconceptions: [{ idea: 'Tiles collide automatically.', correction: 'Collision shapes must be added in the TileSet’s physics layer.' }],
    questions: ['Why does the player fall through this tile?', 'How do we stop the camera showing empty space?'],
    sources: [s('Using TileMaps (Godot docs)', `${GD}/tutorials/2d/using_tilemaps.html`, 'Painting levels.'), s('Using TileSets (Godot docs)', `${GD}/tutorials/2d/using_tilesets.html`, 'Setting up tiles and collisions.'), s('Camera2D class reference', `${GD}/classes/class_camera2d.html`, 'Camera properties including limits.')],
  },
  18: {
    notes: ['Area2D detects overlaps without blocking movement: perfect for coins, hazards and the goal. Its body_entered signal fires when a body enters.', 'Signals are Godot’s way for one node to tell others something happened, like Scratch broadcasts. Connect them in the editor or in code.'],
    keyTerms: [{ term: 'Area2D', meaning: 'A node that detects things entering or leaving it.' }, { term: 'Signal', meaning: 'A message a node sends when something happens.' }],
    misconceptions: [{ idea: 'Use CharacterBody2D for coins.', correction: 'Coins should not block the player; Area2D detects without collision blocking.' }],
    questions: ['Which signal tells us the player touched the coin?', 'What should happen after collecting it?'],
    sources: [s('Using signals (Godot docs)', `${GD}/getting_started/step_by_step/signals.html`, 'Official guide to signals.'), s('Area2D class reference', `${GD}/classes/class_area2d.html`, 'Area2D signals and properties.'), GD_FIRST],
  },
  19: {
    notes: ['Finish the platformer with two levels and a simple menu scene. Change scenes with get_tree().change_scene_to_file("res://level_2.tscn").', 'Present it, explaining nodes, signals and how levels are built.'],
    keyTerms: [{ term: 'change_scene_to_file', meaning: 'Switches the game to another scene file.' }],
    misconceptions: [{ idea: 'Scenes share variables automatically.', correction: 'Data like score must be passed or stored in an autoload (a global script).' }],
    questions: ['How does the game move to level 2?', 'Where is the score kept between levels?'],
    sources: [GD_FIRST, s('Nodes and scenes (Godot docs)', `${GD}/getting_started/step_by_step/nodes_and_scenes.html`, 'Scene basics.'), s('Using TileMaps (Godot docs)', `${GD}/tutorials/2d/using_tilemaps.html`, 'For the second level.')],
  },
  20: {
    notes: ['Project 3 is an original game small enough to finish in 4 lessons. Scope is the biggest risk: write one core mechanic, one goal and a short feature list, then cut.', 'A one-page design document helps: idea, controls, goal, art style, must-have and nice-to-have features.'],
    keyTerms: [{ term: 'Scope', meaning: 'How big a project is.' }, { term: 'Core mechanic', meaning: 'The main action that makes the game fun.' }],
    misconceptions: [{ idea: 'More features make a better game.', correction: 'A small, polished game beats a big unfinished one.' }],
    questions: ['What is the one core mechanic?', 'Which features could you cut?'],
    sources: [GAME_LOOP, s('Kenney free game assets', 'https://kenney.nl/assets', 'Free art so the learner can focus on gameplay.'), GD_FIRST],
  },
  21: {
    notes: ['A playtest means watching someone play without helping. Note where they get stuck, bored or confused. Ask questions afterwards, not during.', 'Players’ problems are design problems: unclear goals, controls or difficulty.'],
    keyTerms: [{ term: 'Playtest', meaning: 'Watching others play to find problems.' }],
    misconceptions: [{ idea: 'Explain the game while they play.', correction: 'Stay quiet: the game must explain itself.' }],
    questions: ['Where did the player get stuck?', 'What did they try that you did not expect?'],
    sources: [GAME_LOOP, GD_FIRST, PG_PRIMER],
  },
  22: {
    notes: ['Fix bugs in order of importance: crashes first, then things that stop progress, then annoyances. Polish adds feel: sounds, screen shake, particles, a title screen.', 'Keep a simple bug list with steps to reproduce each bug.'],
    keyTerms: [{ term: 'Reproduce', meaning: 'Make a bug happen again on purpose to study it.' }, { term: 'Polish', meaning: 'Finishing touches that make a game feel good.' }],
    misconceptions: [{ idea: 'Polish first, fix later.', correction: 'Fix serious bugs first; polish on broken code is wasted.' }],
    questions: ['Which bug matters most?', 'How do you make it happen again?'],
    sources: [s('Newbie guide to Pygame (official)', `${PG}/tut/newbieguide.html`, 'Common bugs and habits.'), GD_FIRST, s('OpenGameArt', 'https://opengameart.org/', 'Free sounds and effects for polish; check licences.')],
  },
  23: {
    notes: ['Godot can export to the web (HTML5) and the result can be uploaded to itch.io. Under-18s should publish with a parent’s account and permission, without personal details.', 'Credit all assets and their licences on the game page.'],
    keyTerms: [{ term: 'Export', meaning: 'Turn the project into a game others can play.' }, { term: 'HTML5 build', meaning: 'A version that runs in a web browser.' }],
    misconceptions: [{ idea: 'Publishing needs your real name.', correction: 'Use a parent-managed account and a nickname; no personal details.' }],
    questions: ['Which assets need credit?', 'Who will own the account?'],
    sources: [s('Exporting for the web (Godot docs)', `${GD}/tutorials/export/exporting_for_web.html`, 'Official web export guide.'), s('Uploading HTML5 games (itch.io)', 'https://itch.io/docs/creators/html5', 'How to publish a browser game on itch.io.'), s('Getting started as a creator (itch.io)', 'https://itch.io/docs/creators/getting-started', 'Account and page set-up.')],
  },
  24: {
    notes: ['The showcase presents all three games. Ask the learner to compare Pygame and Godot and say what they learned about design and testing.', 'Next steps: more complex Godot projects, game jams with a parent’s permission, or App Development.'],
    keyTerms: [{ term: 'Game jam', meaning: 'An event where people make a game in a short time, often on a theme.' }],
    misconceptions: [{ idea: 'Real games are made alone.', correction: 'Most games are made by teams with different skills.' }],
    questions: ['Which game are you proudest of?', 'Pygame or Godot: which would you use next and why?'],
    sources: [GD_FIRST, PG_DOCS, s('itch.io creator docs', 'https://itch.io/docs/creators/getting-started', 'For sharing future games.')],
  },
};
