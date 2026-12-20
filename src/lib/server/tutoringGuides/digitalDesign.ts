import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: Digital Design (track id digital-design). Staff only. */
export const DIGITAL_DESIGN_GUIDE: TutoringGuide = {
  trackId: 'digital-design',
  updated: '2026-12-20',
  summary:
    'Digital Design teaches learners aged 12 and up to design clear, attractive apps and websites in Figma. Learners start with the people who will use a design, practise text, colour and layout, build with components and auto layout, make clickable prototypes and finish with accessibility and a design system. The track is 24 one-hour lessons, usually 2 a week for 12 weeks, with three portfolio projects.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 12 and up; no design experience needed' },
    { label: 'Tools', value: 'Figma (free plan) in a web browser or the desktop app; paper and pens for sketching' },
    { label: 'Projects', value: 'App screens (lesson 9), clickable prototype (lesson 19), brand and style guide (lesson 22)' },
    { label: 'Ends with', value: 'A portfolio showcase in lesson 24' },
  ],
  beforeFirstLesson: [
    'Read the request: age, interests and any design or art experience.',
    'Figma accounts follow Figma’s age rules (13 and over). For learners under 13, a parent creates and manages the account, or use a Figma education account through the parent.',
    'Ask the learner to have paper, a pencil and a mouse (a trackpad works, but a mouse is easier).',
    'Prepare a Figma file with example screens to critique in the first lessons.',
  ],
  firstLesson: {
    intro: 'Start by looking at apps the learner loves and hates, and why. Design is about people first, tools second. Then make a first frame in Figma.',
    questions: [
      'Which apps or websites look great to you? Which annoy you? Why?',
      'Do you draw, paint, edit videos or make things?',
      'Have you used Figma, Canva or any design tool?',
      'What would you like to design by the end?',
    ],
    placement: [
      { ifLearner: 'is 12–13 or new to computers', then: 'Spend extra time on Figma basics and keep projects small and fun (a game menu, a pet app).' },
      { ifLearner: 'has used Canva or similar', then: 'Follow the plan, linking new ideas to what they know.' },
      { ifLearner: 'already uses Figma', then: 'Move quickly to components and auto layout, and spend more time on research, prototyping and accessibility.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Sketch on paper before Figma. Ideas come faster without tools.',
    'Critique kindly: “What is working? What could be clearer?” Then the learner critiques your examples too.',
    'Copy great apps for practice (privately) to learn spacing and type, then design originals for the portfolio.',
    'Always ask “Who is this for?” before any design decision.',
  ],
  modules: [
    {
      title: 'Understanding the people who will use your design',
      lessons: [
        lesson(1, 'Welcome: what designers do', 'Explain what UI and UX design are, and make a first Figma frame.', [
          [10, 'Get to know the learner with the first-lesson questions.'],
          [10, 'UI versus UX; the design process: understand, sketch, design, test, improve.'],
          [25, 'Figma tour: frames, shapes, text; recreate a simple app screen.'],
          [10, 'Check: the learner names the parts of the Figma window.'],
          [5, 'Wrap-up and homework.'],
        ], 'A first screen made.', 'Write down 3 annoying things in apps you use and who they annoy.'),
        lesson(2, 'Users and their needs', 'Find out what users need through short interviews.', [
          [5, 'Talk about the annoying things.'],
          [15, 'Users, needs and problems; asking open questions; avoiding leading questions.'],
          [25, 'Choose a project 1 topic; write 5 interview questions; interview the tutor in role.'],
          [10, 'Check task: rewrite 3 leading questions.'],
          [5, 'Wrap-up and homework.'],
        ], 'Questions are open and neutral.', 'Interview a family member or friend (with permission) about the topic.'),
        lesson(3, 'User journeys and problems', 'Map a user journey and write a clear problem statement.', [
          [5, 'Share the interview notes.'],
          [15, 'Simple personas and journey maps; “How might we…” statements.'],
          [25, 'Map the journey and write the problem statement.'],
          [10, 'Check: the problem is about the user, not the app.'],
          [5, 'Wrap-up and homework.'],
        ], 'Clear problem statement.', 'Sketch 3 different ideas on paper.',
        'Persona: Sam, 14, wants to track homework but forgets deadlines.\nProblem: Sam needs a quick way to see what is due this week, because he only checks his phone between classes.\nHow might we help Sam see this week’s homework in under 5 seconds?'),
        lesson(4, 'Sketches and wireframes', 'Turn sketches into low-detail wireframes in Figma.', [
          [5, 'Look at the sketches.'],
          [15, 'Crazy 8s sketching; picking an idea; grey-box wireframes.'],
          [25, 'Wireframe 3 screens for project 1.'],
          [10, 'Check: does the wireframe solve the problem statement?'],
          [5, 'Wrap-up and homework.'],
        ], 'Wireframes link to the problem.', 'Collect 5 app screenshots with text you like.'),
      ],
      commonMistakes: [
        { mistake: 'Designing for yourself only', help: 'Ask: “Who is this for, and what do they need?”' },
        { mistake: 'Leading interview questions', help: 'Ask about past behaviour, not opinions of your idea.' },
        { mistake: 'Jumping to colour too early', help: 'Grey boxes first; style later.' },
      ],
    },
    {
      title: 'Text, colour and layout',
      lessons: [
        lesson(5, 'Typography', 'Choose and size fonts for clear reading and hierarchy.', [
          [5, 'Look at the screenshots.'],
          [15, 'Font choice, sizes, weights, line height; a type scale.'],
          [25, 'Set up a type scale and apply it to the wireframes.'],
          [10, 'Check: headings, body and captions are clearly different.'],
          [5, 'Wrap-up and homework.'],
        ], 'Clear text hierarchy.', 'Choose a colour palette inspiration (a photo, a brand you like).'),
        lesson(6, 'Colour and contrast', 'Build a small colour palette with enough contrast.', [
          [5, 'Look at the inspiration.'],
          [15, 'Primary, neutral and accent colours; contrast ratios; not relying on colour alone.'],
          [25, 'Build a palette and check contrast with a plugin.'],
          [10, 'Check task: fix 3 low-contrast examples.'],
          [5, 'Wrap-up and homework.'],
        ], 'Text passes contrast checks.', 'Find a screen with great spacing.'),
        lesson(7, 'Layout, grids and spacing', 'Use grids, an 8-point spacing system and alignment.', [
          [5, 'Look at the screen.'],
          [15, 'Layout grids, 8-point spacing, alignment, proximity.'],
          [25, 'Lay out the project screens on a grid with consistent spacing.'],
          [10, 'Check: measure spacing with Figma’s red lines.'],
          [5, 'Wrap-up and homework.'],
        ], 'Spacing is consistent.', 'Rank the parts of one screen by importance.'),
        lesson(8, 'Visual hierarchy', 'Guide the eye with size, weight, colour and space.', [
          [5, 'Look at the ranking.'],
          [15, 'Hierarchy tools; the squint test; one main action per screen.'],
          [25, 'Improve the project screens’ hierarchy.'],
          [10, 'Check: the squint test shows the main action.'],
          [5, 'Wrap-up and homework.'],
        ], 'Main action clear.', 'Finish the screens for project 1.'),
        lesson(9, 'Project 1: finish and critique', 'Finish and present a set of app screens.', [
          [5, 'Look at the screens.'],
          [25, 'Polish: text, colour, spacing and real content.'],
          [20, 'Present: the user, problem and design decisions; critique together.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Count how many times the same button appears in your screens.'),
      ],
      commonMistakes: [
        { mistake: 'Too many fonts and colours', help: 'One or two fonts, a small palette.' },
        { mistake: 'Grey text on coloured backgrounds', help: 'Check contrast every time.' },
        { mistake: 'Random spacing', help: 'Use multiples of 8.' },
      ],
    },
    {
      title: 'Figma: components and auto layout',
      lessons: [
        lesson(10, 'Components and variants', 'Make reusable components with variants.', [
          [5, 'How many repeated buttons?'],
          [15, 'Main components, instances, overrides and variants (default, hover, disabled).'],
          [25, 'Build button, input and card components with variants.'],
          [10, 'Check: changing the main component updates every instance.'],
          [5, 'Wrap-up and homework.'],
        ], 'Instances update.', 'Find 3 elements that should resize with their content.'),
        lesson(11, 'Auto layout', 'Build flexible components and screens with auto layout.', [
          [5, 'Look at the elements.'],
          [15, 'Auto layout direction, spacing, padding, hug versus fill.'],
          [25, 'Rebuild the components and a list with auto layout.'],
          [10, 'Check task: a button that grows with longer text.'],
          [5, 'Wrap-up and homework.'],
        ], 'Components resize correctly.', 'Make a card component with auto layout.'),
        lesson(12, 'Styles and variables', 'Save colours, text and spacing as styles or variables.', [
          [5, 'Look at the card.'],
          [15, 'Colour and text styles; variables for colours and spacing; light and dark modes.'],
          [25, 'Turn the palette and type scale into styles and variables.'],
          [10, 'Check: switch to dark mode with variables.'],
          [5, 'Wrap-up and homework.'],
        ], 'Mode switching works.', 'List all the components your app needs.'),
        lesson(13, 'A component library', 'Organise components into a small library page.', [
          [5, 'Look at the list.'],
          [15, 'Naming, organising pages and documenting components.'],
          [25, 'Build the library page.'],
          [10, 'Check: someone could find and use each component.'],
          [5, 'Wrap-up and homework.'],
        ], 'Library is tidy and named.', 'Plan how to rebuild project 1 with components.'),
        lesson(14, 'Rebuilding with components', 'Rebuild the project 1 screens with the library.', [
          [5, 'Look at the plan.'],
          [40, 'Rebuild the screens using components, styles and auto layout.'],
          [10, 'Check: a style change updates every screen.'],
          [5, 'Wrap-up and homework.'],
        ], 'The whole design updates from the library.', 'Choose a project 2 app idea and sketch its flow.'),
      ],
      commonMistakes: [
        { mistake: 'Detaching instances', help: 'Use variants and overrides instead of detaching.' },
        { mistake: 'Fixed sizes in auto layout', help: 'Use hug and fill.' },
        { mistake: 'Unnamed layers', help: 'Name layers and components clearly.' },
      ],
    },
    {
      title: 'Clickable prototypes and small animations',
      lessons: [
        lesson(15, 'Prototype links and flows', 'Link screens into a clickable prototype.', [
          [5, 'Look at the flow sketch.'],
          [15, 'Prototype mode: connections, flows, overlays, back actions.'],
          [25, 'Link the main flow of project 2.'],
          [10, 'Check: click through on a phone with the Figma app.'],
          [5, 'Wrap-up and homework.'],
        ], 'The main flow works on a phone.', 'Note where an animation would help users understand.'),
        lesson(16, 'Smart animate and transitions', 'Add small, purposeful animations.', [
          [5, 'Look at the notes.'],
          [15, 'Smart animate, interactive components, timing and easing; animation with purpose.'],
          [25, 'Add 2–3 animations (a toggle, a card expanding, a page transition).'],
          [10, 'Check: each animation helps understanding.'],
          [5, 'Wrap-up and homework.'],
        ], 'Animations are purposeful.', 'Write 3 tasks for a user test.'),
        lesson(17, 'Usability testing', 'Run a short usability test and find problems.', [
          [5, 'Look at the tasks.'],
          [15, 'Running a test: tasks, thinking aloud, not helping, noting problems.'],
          [25, 'The learner tests the prototype with the tutor as the user.'],
          [10, 'Check: list problems by severity.'],
          [5, 'Wrap-up and homework.'],
        ], 'Problems ranked.', 'Test with one more person (with permission).'),
        lesson(18, 'Project 2: improving', 'Improve the prototype from testing.', [
          [5, 'Share the test.'],
          [40, 'Fix the top problems and complete remaining screens.'],
          [10, 'Check: re-run one task.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 2 marking guide.', 'Prepare a short case study: problem, process, solution.'),
        lesson(19, 'Project 2: finish and show', 'Present the clickable prototype and case study.', [
          [5, 'Look at the case study.'],
          [25, 'Final polish.'],
          [20, 'Present the prototype live and the case study.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Use your phone’s accessibility settings (large text, screen reader) for 10 minutes.'),
      ],
      commonMistakes: [
        { mistake: 'Dead ends in the prototype', help: 'Every screen needs a way back.' },
        { mistake: 'Animation for decoration', help: 'Each animation should explain a change.' },
        { mistake: 'Helping users during tests', help: 'Stay quiet and take notes.' },
      ],
    },
    {
      title: 'Design systems and accessibility',
      lessons: [
        lesson(20, 'Accessibility', 'Design for everyone: contrast, text size, tap targets, focus and labels.', [
          [5, 'How was using accessibility settings?'],
          [15, 'Accessibility guidelines in practice: contrast, text scaling, 44-point targets, labels, not colour alone.'],
          [25, 'Audit project 2 and fix the issues.'],
          [10, 'Check: a checklist with each item passed or fixed.'],
          [5, 'Wrap-up and homework.'],
        ], 'Audit done and issues fixed.', 'Look at a public design system (Material, Apple HIG).'),
        lesson(21, 'Design systems', 'Explain design systems and document a small one.', [
          [5, 'What did the design system include?'],
          [15, 'Principles, tokens, components and usage rules.'],
          [25, 'Start project 3: choose a brand (real hobby, club or invented) and its principles.'],
          [10, 'Check: 3 principles that guide decisions.'],
          [5, 'Wrap-up and homework.'],
        ], 'Clear principles.', 'Gather logo ideas and mood images.'),
        lesson(22, 'Project 3: brand and style guide', 'Finish a brand and style guide.', [
          [5, 'Look at the ideas.'],
          [30, 'Logo or wordmark, colours, type, spacing, components and do’s and don’ts.'],
          [15, 'Present the guide.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 3 meets every must-have item.', 'Choose a screen to hand off to a developer.'),
        lesson(23, 'Handing off to developers', 'Prepare designs so developers can build them accurately.', [
          [5, 'Look at the screen.'],
          [15, 'Dev Mode, specs, naming, exporting assets and annotations.'],
          [25, 'Prepare the screen for handoff and annotate behaviours.'],
          [10, 'Check: you (as developer) can answer every question from the file.'],
          [5, 'Wrap-up and homework.'],
        ], 'Handoff is complete.', 'Prepare a portfolio showcase.'),
        lesson(24, 'Showcase and next steps', 'Present the portfolio and agree next steps.', [
          [20, 'Showcase: all three projects as a mini portfolio.'],
          [15, 'Final review questions across the track.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: Web Development or App Development to build designs, or design challenges.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Treating accessibility as extra', help: 'Check it in every lesson, not just at the end.' },
        { mistake: 'Style guide without usage rules', help: 'Add do’s and don’ts with examples.' },
        { mistake: 'Unclear handoff', help: 'Name layers and annotate behaviour.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a set of app screens',
      when: 'Lessons 2–9',
      brief: 'Three or more screens for an app that solves a real user problem, with clear text, colour and layout.',
      mustHave: ['A problem statement from user interviews', 'Wireframes before final design', 'A type scale and palette with good contrast', 'Consistent spacing on a grid'],
      stretch: ['Dark mode', 'An extra screen for an edge case (empty state, error)'],
      rubric: [
        { criterion: 'User focus', secure: 'Decisions linked to user needs.', developing: 'Decisions by taste only.' },
        { criterion: 'Visual quality', secure: 'Clear hierarchy, spacing and contrast.', developing: 'Cluttered or low contrast.' },
      ],
    },
    {
      title: 'Project 2: a clickable phone app prototype',
      when: 'Lessons 14–19',
      brief: 'A clickable Figma prototype of an app, built with components, tested with users and presented as a case study.',
      mustHave: ['Built with components and auto layout', 'A complete main flow', '2–3 purposeful animations', 'At least one usability test with changes made', 'Accessibility audit'],
      stretch: ['Interactive components', 'A second flow'],
      rubric: [
        { criterion: 'Prototype', secure: 'Flows work without dead ends.', developing: 'Broken links.' },
        { criterion: 'Testing', secure: 'Improvements from tests.', developing: 'Untested.' },
        { criterion: 'Case study', secure: 'Clear problem, process and solution.', developing: 'Screens only.' },
      ],
    },
    {
      title: 'Project 3: a brand and style guide',
      when: 'Lessons 21–22',
      brief: 'A brand and style guide for a real or invented organisation, with principles, tokens and components.',
      mustHave: ['Principles', 'Logo or wordmark, colours and type', 'Spacing and component rules', 'Do’s and don’ts'],
      stretch: ['Light and dark themes', 'Example screens using the guide'],
      rubric: [
        { criterion: 'Consistency', secure: 'Everything follows the guide.', developing: 'Rules contradict.' },
        { criterion: 'Usefulness', secure: 'Another designer could use it.', developing: 'Too vague.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 12–13', advice: 'Parent-managed Figma account, fun topics and shorter tasks; more time on basics.' },
    { learner: 'Older teens and adults', advice: 'More research, case-study writing and portfolio polish.' },
    { learner: 'Learners with art experience', advice: 'Build on their eye; focus on usability and systems.' },
    { learner: 'Learners who move fast', advice: 'Add design challenges, advanced prototyping and a second case study.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Can explain design decisions in terms of user needs',
      'Applies accessibility checks without reminders',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', true),
  safeguarding: [
    ...CHILD_SAFEGUARDING,
    'Interviews and tests with family or friends need their permission; do not record people without consent.',
    'Portfolios shared online use no personal details or photos of people without permission.',
  ],
  resources: [
    { label: 'Figma', note: 'Free design tool (age rules apply)', url: 'https://www.figma.com/' },
    { label: 'Figma Learn', note: 'Official tutorials', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
    { label: 'Material Design', note: 'Google’s public design system', url: 'https://m3.material.io/' },
    { label: 'Apple Human Interface Guidelines', note: 'Apple’s design guidance', url: 'https://developer.apple.com/design/human-interface-guidelines/' },
    { label: 'WebAIM contrast checker', note: 'Check colour contrast', url: 'https://webaim.org/resources/contrastchecker/' },
    { label: 'Laws of UX', note: 'Short explanations of design principles', url: 'https://lawsofux.com/' },
  ],
};
