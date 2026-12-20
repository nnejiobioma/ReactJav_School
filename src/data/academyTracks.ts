export interface AcademyTrack {
  id: string;
  name: string;
  sub: string;
  icon: string;
  tags: string[];
  zone: 'zone-01' | 'zone-02';
  zoneName: string;
  tier: string;
  description: string;
  recommendedSchedule: string;
  overview: string;
  syllabus: string[];
  projects: string[];
  certification: string;
  prerequisites: string[];
}

export const ACADEMY_TRACKS: AcademyTrack[] = [
  // --- ZONE 01: STARTING OUT ---
  {
    id: 'junior-dev-track',
    name: 'Junior Dev Track',
    sub: 'Ages 5–10',
    icon: '👶',
    tags: ['Scratch', 'Games and stories', 'Staying safe online'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 5–10',
    description: 'A first taste of coding for young children. Learners snap together colourful blocks in Scratch to make stories and simple games.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Lessons are short, playful and hands-on. Your child learns how computers follow instructions, how to find and fix mistakes, and how to stay safe online.',
    syllabus: [
      'Making things happen: events and loops',
      'Moving characters and telling stories',
      'Keeping score with variables',
      'Finding and fixing mistakes',
      'Staying safe online and choosing good passwords'
    ],
    projects: ['An animated story', 'A maze game with levels', 'A family guide to staying safe online'],
    certification: 'ReactJav Junior Developer certificate',
    prerequisites: ['A tablet or computer with a web browser', 'No coding experience needed']
  },
  {
    id: 'computational-logic',
    name: 'Logic & Problem Solving',
    sub: 'Ages 8–13',
    icon: '🧠',
    tags: ['Step-by-step thinking', 'Loops and decisions', 'Puzzles'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 8–13',
    description: 'Puzzles and small programs that teach how to break a problem into steps: the thinking behind all coding.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Before moving to typed code, learners practise the core ideas: putting steps in order, making decisions with if and else, repeating with loops and spotting patterns.',
    syllabus: [
      'Putting steps in the right order',
      'Making decisions: true, false, if and else',
      'Repeating things with loops',
      'Breaking big problems into small ones',
      'Finding faster ways to solve a problem'
    ],
    projects: ['A logic puzzle game', 'A decision-tree quiz', 'A set of maths and code challenges'],
    certification: 'ReactJav Logic & Problem Solving certificate',
    prerequisites: ['A laptop or desktop computer', 'Able to read and do basic maths']
  },
  {
    id: 'python-engineering',
    name: 'Python Programming',
    sub: 'Ages 10 and up',
    icon: '🐍',
    tags: ['Python basics', 'Real programs', 'AI tools'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 10 and up',
    description: 'Learn to write real code in Python, from the basics up to small apps and simple AI tools.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners move from blocks to typed code. They write programs that work with text, numbers and files, and finish by building small, useful tools.',
    syllabus: [
      'Python basics: values, variables and simple maths',
      'Lists and dictionaries for storing data',
      'Functions and classes for organising code',
      'Reading files, handling errors and using web APIs',
      'Using AI tools from Python'
    ],
    projects: ['A helper program that runs in the terminal', 'A small data dashboard', 'A script that collects information from a website'],
    certification: 'ReactJav Python Programming certificate',
    prerequisites: ['A laptop with Python and VS Code (your tutor helps you install them)', 'Comfortable typing on a keyboard']
  },
  {
    id: 'ai-young-creators',
    name: 'AI for Young Creators',
    sub: 'Ages 10–15',
    icon: '🤖',
    tags: ['How AI learns', 'Train your own model', 'Using AI safely'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 10–15',
    description: 'A safe, hands-on first look at AI. Learners train their own simple models, make things with AI tools and learn when AI gets things wrong.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Lessons are practical and suited to the learner\'s age. Learners see how AI learns from examples, try it themselves with child-friendly tools, and practise using AI honestly and safely, including for school work.',
    syllabus: [
      'How AI learns from examples',
      'Training your own picture and sound models',
      'Asking AI clear questions and checking its answers',
      'Making stories, pictures and games with AI',
      'Using AI safely, fairly and honestly'
    ],
    projects: ['A model that tells objects or sounds apart', 'An AI-assisted storybook or game', 'A "spot the AI mistake" quiz for friends and family'],
    certification: 'ReactJav AI for Young Creators certificate',
    prerequisites: ['A laptop or desktop computer with a webcam and microphone', 'No coding experience needed', 'A parent or guardian to help set up accounts']
  },
  {
    id: 'game-development',
    name: 'Game Development',
    sub: 'Ages 11 and up',
    icon: '🎮',
    tags: ['Python and Pygame', 'Godot', 'Publish your games'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 11 and up',
    description: 'Design and build real games: start with simple 2D games in Python, then move on to the Godot game engine and share finished games online.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners turn their own game ideas into playable games. Along the way they practise the coding, maths and logic behind movement, scoring and levels, and learn to test their games with real players and improve them.',
    syllabus: [
      'Game ideas: rules, goals and what makes a game fun',
      'Your first games in Python with Pygame: movement, collisions and scores',
      'Building levels, menus, sound and simple characters',
      'Making 2D games in the Godot game engine',
      'Testing with players, fixing bugs and sharing your game online'
    ],
    projects: ['A classic arcade game in Python', 'A platform game with several levels in Godot', 'An original game of your own, published online for friends to play'],
    certification: 'ReactJav Game Development certificate',
    prerequisites: ['A laptop or desktop computer (your tutor helps you install Python and Godot)', 'Comfortable typing on a keyboard; some Scratch or Python helps but is not required']
  },
  {
    id: 'robotics-electronics',
    name: 'Robotics & Electronics',
    sub: 'Ages 10 and up',
    icon: '🔌',
    tags: ['micro:bit', 'Arduino', 'Sensors and motors'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'Ages 10 and up',
    description: 'Code things that move, light up and sense the world. Learners build circuits and simple robots with the micro:bit and Arduino.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Lessons mix coding with hands-on building. Learners start with the micro:bit and block coding, then move to Arduino, real circuits and text-based code. Learners without a kit can start with free online simulators.',
    syllabus: [
      'Electricity and circuits made simple, and how to work safely',
      'Coding the micro:bit: lights, buttons and sensors',
      'Arduino basics: LEDs, buzzers and reading sensors',
      'Making things move with motors and servos',
      'Designing and building a simple robot'
    ],
    projects: ['A step counter or reaction game on the micro:bit', 'A smart night light or plant monitor with Arduino', 'A small robot that avoids obstacles or follows a line'],
    certification: 'ReactJav Robotics & Electronics certificate',
    prerequisites: ['A laptop or desktop computer', 'A micro:bit or Arduino starter kit (your tutor tells you what to buy; free simulators work at first)', 'No coding experience needed']
  },
  {
    id: 'build-your-own-track',
    name: 'Build Your Own Track',
    sub: 'All ages',
    icon: '🛠️',
    tags: ['Your goals', 'Your pace', 'Your project'],
    zone: 'zone-01',
    zoneName: 'Starting out',
    tier: 'All ages',
    description: 'A plan made just for you: for school work, an exam, a competition or your own project idea.',
    recommendedSchedule: 'Flexible: 1 to 3 one-hour lessons a week',
    overview: 'Tell us what you want to achieve and your tutor plans the lessons around it, for example robotics, making games, competition practice or exam preparation.',
    syllabus: [
      'A first chat about your goals',
      'A plan with clear milestones',
      'Help with your exam, competition or project',
      'Regular feedback from your tutor',
      'A finished project you can show others'
    ],
    projects: ['Your own project idea', 'A competition portfolio', 'A final presentation'],
    certification: 'ReactJav custom track certificate',
    prerequisites: ['A device with a camera and microphone', 'A short first chat with us']
  },

  // --- ZONE 02: BUILDING REAL PROJECTS ---
  {
    id: 'web-architecture',
    name: 'Web Development',
    sub: 'Ages 14 and up',
    icon: '🌐',
    tags: ['HTML, CSS & JavaScript', 'React', 'Publish online'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 14 and up',
    description: 'Build and publish your own websites and web apps with HTML, CSS, JavaScript and React.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners start with the building blocks of the web and work up to full web apps with a database and sign-in, then put them online for anyone to visit.',
    syllabus: [
      'HTML and CSS: page structure, layout and style',
      'JavaScript: making pages interactive',
      'React: building apps from components',
      'Saving data and adding sign-in with a database',
      'Putting your site online'
    ],
    projects: ['A personal portfolio website', 'A full web app with user accounts', 'A web app that uses AI'],
    certification: 'ReactJav Web Development certificate',
    prerequisites: ['A laptop with VS Code and a modern browser', 'Comfortable typing and using a computer']
  },
  {
    id: 'applied-ai-engineering',
    name: 'Applied AI Engineering',
    sub: 'Ages 16 and up',
    icon: '⚙️',
    tags: ['AI in your code', 'Documents and agents', 'Put AI apps online'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 16 and up',
    description: 'Build real applications with AI models: apps that answer questions about your documents, agents that use tools, and apps you put online.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners write code that calls AI models, connect the models to their own data and tools, test how well the results hold up and put the finished app online. The matching on-demand courses give extra practice between lessons.',
    syllabus: [
      'Calling AI models from code: prompts, settings and structured answers',
      'Answering questions from your own documents (RAG)',
      'Agents: letting AI use tools and finish tasks',
      'Testing AI answers and keeping costs and risks low',
      'Putting an AI app online'
    ],
    projects: ['A question-and-answer app for your own documents', 'An agent that completes a real task', 'A finished AI web app online for your portfolio'],
    certification: 'ReactJav Applied AI Engineering certificate',
    prerequisites: ['Comfortable writing basic Python or JavaScript', 'A laptop with VS Code (your tutor helps you set up the rest)', 'An account with an AI provider (small usage costs may apply)']
  },
  {
    id: 'ai-for-your-job',
    name: 'AI for Your Job',
    sub: 'Adults, no coding',
    icon: '💡',
    tags: ['No coding', 'Your own work tasks', 'Automation'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Adults, no coding',
    description: 'For working adults who do not code: use AI tools well in your own job, automate repetitive tasks and keep data safe.',
    recommendedSchedule: '1 or 2 one-hour lessons a week',
    overview: 'Every lesson starts from the learner\'s real work, such as emails, reports, spreadsheets or customer messages. Learners finish with tools and habits they use every day, and a clear sense of what AI should not be trusted with.',
    syllabus: [
      'Getting good results from AI chat tools',
      'Writing, summarising and research with AI, and checking the results',
      'Spreadsheets and data with AI help',
      'Automating repetitive tasks with no-code tools such as n8n, Zapier or Make',
      'Using AI safely: privacy, accuracy and your workplace rules'
    ],
    projects: ['A personal library of prompts for your role', 'Three automated workflows from your own job', 'A short plan for using AI in your team'],
    certification: 'ReactJav AI for Your Job certificate',
    prerequisites: ['A laptop with a web browser', 'Comfortable with email and documents; no coding needed']
  },
  {
    id: 'data-analysis',
    name: 'Data & Analysis',
    sub: 'Ages 15 and up',
    icon: '📊',
    tags: ['Spreadsheets', 'SQL', 'Python and charts'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 15 and up',
    description: 'Turn data into answers: clean and explore data in spreadsheets, ask questions with SQL, then analyse and chart it with Python.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners work with real data sets, ideally from their own school, job or interests. They learn to ask good questions, check whether data can be trusted and explain what they found in clear charts and short reports.',
    syllabus: [
      'Spreadsheets for analysis: cleaning, formulas and pivot tables',
      'Asking questions of databases with SQL',
      'Analysing data with Python and pandas',
      'Clear charts and dashboards',
      'Telling the story: turning results into a short report'
    ],
    projects: ['A cleaned and analysed data set in a spreadsheet', 'A set of SQL queries that answer real questions', 'A data report with charts for your portfolio'],
    certification: 'ReactJav Data & Analysis certificate',
    prerequisites: ['A laptop with a web browser (your tutor helps you set up the rest)', 'Basic maths and some spreadsheet use; no coding needed to start']
  },
  {
    id: 'app-development',
    name: 'App Development',
    sub: 'Ages 14 and up',
    icon: '📱',
    tags: ['React Native', 'Phone apps', 'From idea to launch'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 14 and up',
    description: 'Design and build mobile apps for phones with React Native.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners plan an app, build its screens, connect it to the phone\'s features and save data online.',
    syllabus: [
      'Designing for touch screens',
      'Building screens and layouts',
      'Moving between screens and sharing data',
      'Using the camera, location and notifications',
      'Saving data online and getting an app ready to release'
    ],
    projects: ['A planner or to-do app', 'A simple social feed app', 'Your own app idea, from start to finish'],
    certification: 'ReactJav App Development certificate',
    prerequisites: ['A laptop that can run a phone simulator, or a phone to test on']
  },
  {
    id: 'digital-professional',
    name: 'Working as a Developer',
    sub: 'Ages 16 and up',
    icon: '💼',
    tags: ['Git & GitHub', 'Testing', 'Job ready'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 16 and up',
    description: 'The everyday skills developers use at work: Git, the terminal, testing and clear communication.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'This track bridges the gap between learning to code and working in a team. Learners practise the tools and habits used in real software jobs and prepare for interviews.',
    syllabus: [
      'Git and GitHub: branches and pull requests',
      'Using the terminal and setting up your tools',
      'Testing code and running automatic checks',
      'Writing clear documentation',
      'Preparing for developer job interviews'
    ],
    projects: ['A contribution to an open-source project', 'An automatic test-and-check workflow on GitHub', 'A written plan for a software project'],
    certification: 'ReactJav Working as a Developer certificate',
    prerequisites: ['Some coding experience in any language']
  },
  {
    id: 'digital-design',
    name: 'Digital Design',
    sub: 'Ages 12 and up',
    icon: '🎨',
    tags: ['Figma', 'Layout and colour', 'Prototypes'],
    zone: 'zone-02',
    zoneName: 'Building real projects',
    tier: 'Ages 12 and up',
    description: 'Learn to design clear, attractive apps and websites in Figma.',
    recommendedSchedule: '2 one-hour lessons a week',
    overview: 'Learners look at how people use apps, then practise layout, colour and text, build clickable prototypes and get designs ready for developers.',
    syllabus: [
      'Understanding the people who will use your design',
      'Text, colour and layout',
      'Figma: components and auto layout',
      'Clickable prototypes and small animations',
      'Design systems and accessibility'
    ],
    projects: ['A set of app screens', 'A clickable phone app prototype', 'A brand and style guide'],
    certification: 'ReactJav Digital Design certificate',
    prerequisites: ['A computer with a web browser and a free Figma account']
  }
];

/**
 * The start of each built-in track's earlier description. A saved copy of a
 * track (from the admin editor) that still has this text is shown with the
 * current plain-language text instead; tracks an admin has rewritten are kept.
 */
const EARLIER_TRACK_DESCRIPTIONS: Record<string, string> = {
  'junior-dev-track': 'Foundational computer science concepts taught through visual logic blocks',
  'computational-logic': 'Engineering foundational problem-solving through sequence architecture',
  'python-engineering': 'Transitioning to text-based syntax and machine learning heuristics',
  'build-your-own-track': 'Custom-tailored 1-on-1 curriculum designed around the student',
  'web-architecture': 'Constructing, styling, and deploying production-ready digital assets',
  'app-development': 'Engineering responsive cross-platform mobile experiences',
  'digital-professional': 'High-leverage engineering workflows, Git collaboration',
  'digital-design': 'Mastering user interface design, visual hierarchy, Figma component systems',
};

/**
 * Tracks added after admins could save their own list. A saved list replaces
 * the built-in one, so these are added to it when missing. (Deleting one of
 * them in the editor therefore brings it back: remove its id here first.)
 */
const TRACKS_ADDED_LATER = [
  'ai-young-creators',
  'applied-ai-engineering',
  'ai-for-your-job',
  'game-development',
  'robotics-electronics',
  'data-analysis'
];

/** Adds built-in tracks the saved list is missing, next to their built-in neighbour. */
function withNewerBuiltInTracks(tracks: AcademyTrack[]): AcademyTrack[] {
  const result = [...tracks];
  for (const id of TRACKS_ADDED_LATER) {
    if (result.some((t) => t?.id === id)) continue;
    const builtIn = ACADEMY_TRACKS.find((t) => t.id === id);
    if (!builtIn) continue;
    // Place it after the track that comes before it in the built-in list, if the saved list has that one
    const before = ACADEMY_TRACKS[ACADEMY_TRACKS.indexOf(builtIn) - 1];
    const at = before ? result.findIndex((t) => t?.id === before.id) : -1;
    if (at >= 0) result.splice(at + 1, 0, builtIn);
    else result.push(builtIn);
  }
  return result;
}

/**
 * Swaps any saved track that still has the earlier built-in text for the
 * current text, and adds built-in tracks the saved list is missing.
 */
export function withCurrentTrackText(tracks: AcademyTrack[]): AcademyTrack[] {
  if (!Array.isArray(tracks)) return ACADEMY_TRACKS;
  return withNewerBuiltInTracks(tracks).map((track) => {
    const earlier = EARLIER_TRACK_DESCRIPTIONS[track?.id];
    if (!earlier || typeof track.description !== 'string' || !track.description.startsWith(earlier)) return track;
    return ACADEMY_TRACKS.find((t) => t.id === track.id) || track;
  });
}

/**
 * Link that opens a WhatsApp chat with ReactJav. The number itself is kept on
 * the server (src/app/whatsapp/route.ts), so it is never shown on the site.
 */
export function getWhatsAppUrl(): string {
  return '/whatsapp';
}

export function getTutoringWhatsAppUrl(trackName?: string): string {
  const params = new URLSearchParams({ topic: 'tutoring' });
  if (trackName) params.set('track', trackName);
  return `/whatsapp?${params.toString()}`;
}
