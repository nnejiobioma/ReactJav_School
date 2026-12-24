import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: AI for Young Creators (track id ai-young-creators). Staff only. */
export const AI_YOUNG_CREATORS_GUIDE: TutoringGuide = {
  trackId: 'ai-young-creators',
  updated: '2026-12-24',
  summary:
    'AI for Young Creators is a safe, hands-on first look at AI for learners aged 10 to 15. Learners train their own image and sound models, practise asking AI clear questions and checking the answers, make stories and games with AI help, and learn to use AI honestly and fairly. No coding is needed. The track is 24 one-hour lessons, usually 2 a week for 12 weeks. Age rules for AI tools matter a lot here: read the safeguarding section before the first lesson.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 10–15; no coding needed' },
    { label: 'Tools', value: 'Teachable Machine, Scratch or PictoBlox, and age-appropriate AI tools chosen with the parent' },
    { label: 'Projects', value: 'A model that tells things apart (lesson 10), AI-assisted storybook or game (lesson 20), “spot the AI mistake” quiz (lesson 23)' },
    { label: 'Ends with', value: 'A showcase in lesson 24' },
  ],
  beforeFirstLesson: [
    'Read the request: age, interests, school use of AI and any concerns from the parent or guardian.',
    'Check the age rules of every AI tool you plan to use. Most AI chat tools need users to be 13 or older with a parent’s permission, or 18 or older.',
    'Agree with the parent which tools the learner may use and whose account (if any) is used. For learners under 13, AI chat and image tools are shown on your screen or used on a parent’s account with the parent present.',
    'Check the webcam and microphone work in the browser: Teachable Machine needs them.',
    'Ask the parent about the school’s rules on AI for homework, so your advice matches them.',
  ],
  firstLesson: {
    intro: 'Start with curiosity. Ask where the learner has met AI, then let them train a tiny image model in Teachable Machine in the first lesson: the “wow” moment matters.',
    questions: [
      'Where have you seen or used AI? (Voice assistants, games, filters, homework help?)',
      'What do you think AI is good at? What is it bad at?',
      'Does your school have rules about using AI?',
      'If you could make anything with AI, what would it be?',
    ],
    placement: [
      { ifLearner: 'is 10–12 or new to computers', then: 'Keep explanations concrete, use Teachable Machine and Scratch a lot, and show AI chat tools only on your screen.' },
      { ifLearner: 'is 13–15 and confident', then: 'Follow the plan, add more about how models work, and use AI tools on an account the parent has approved.' },
      { ifLearner: 'already codes in Scratch or Python', then: 'Add stretch tasks: use models inside Scratch or PictoBlox games, and suggest Python Programming next.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Always ask “How could we check that?” after an AI answer. Checking is the most important habit in this track.',
    'Be honest that AI can be wrong, unfair or made up, without making it scary.',
    'The learner is the creator; AI is a helper. Their ideas, choices and edits should be visible in every project.',
    'Avoid putting real personal information (names, photos of faces, school) into any AI tool, including in examples.',
  ],
  modules: [
    {
      title: 'How AI learns from examples',
      lessons: [
        lesson(1, 'Welcome: what is AI?', 'Say in simple words what AI is and find examples of it in everyday life.', [
          [10, 'Get to know the learner with the first-lesson questions.'],
          [15, 'AI or not AI? Sort everyday things (a calculator, a spam filter, a face filter, a light switch).'],
          [25, 'First Teachable Machine model: hand signals (thumbs up or down) with the webcam.'],
          [5, 'Check: the learner explains what the model learned from.'],
          [5, 'Wrap-up and homework.'],
        ], 'Can the learner say that AI learns patterns from examples?', 'Find 3 things at home or school that might use AI.'),
        lesson(2, 'Rules or examples?', 'Compare writing rules with learning from examples.', [
          [5, 'Share the AI spotted at home.'],
          [15, 'Unplugged: try to write rules for “is this a cat?”. Then sort pictures by examples instead.'],
          [25, 'Train a model on two objects (a pen and a cup) and test it with new angles.'],
          [10, 'Check task: why is it hard to write rules for recognising faces?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains why examples work better for some problems.', 'Collect 2 objects that look a bit alike for next lesson.'),
        lesson(3, 'Training data and bias', 'See how missing or one-sided examples make a model wrong.', [
          [5, 'Look at the objects.'],
          [15, 'Train a model with examples only in one light or one colour, then test in another.'],
          [25, 'Fix it with more varied examples, and compare the results.'],
          [10, 'Check task: what examples would a “happy face” model need to be fair to everyone?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner links unfair results to missing examples.', 'Find a news story or example where AI made an unfair mistake (with a parent).'),
        lesson(4, 'How chatbots write', 'Understand that chatbots predict likely next words.', [
          [5, 'Talk about the example found.'],
          [15, 'Next-word game: finish sentences together and see how guesses depend on what came before.'],
          [25, 'Watch the tutor ask an AI chat tool questions; spot when it sounds sure but is wrong.'],
          [10, 'Check task: explain why a chatbot can make up facts.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner says chatbots predict words rather than look up truth.', 'Think of 3 questions you would like to test an AI with.'),
        lesson(5, 'When AI guesses wrong', 'Measure how often a model is right and find its weak spots.', [
          [5, 'Look at the test questions.'],
          [15, 'Confidence scores in Teachable Machine: what does 60% mean?'],
          [25, 'Test a model 20 times and record right and wrong answers in a table.'],
          [10, 'Check task: work out the accuracy as a percentage.'],
          [5, 'Wrap-up and homework.'],
        ], 'The accuracy is worked out correctly.', 'Choose an idea for project 1: what should your model tell apart?'),
      ],
      commonMistakes: [
        { mistake: 'Thinking AI “understands” like a person', help: 'Keep coming back to “it learned patterns from examples”.' },
        { mistake: 'Too few or very similar examples', help: 'Aim for 30+ varied examples per class.' },
        { mistake: 'Testing with the same examples used for training', help: 'Always test with new examples.' },
      ],
    },
    {
      title: 'Training your own picture and sound models',
      lessons: [
        lesson(6, 'A better image model', 'Train an image model with three or more classes and good examples.', [
          [5, 'Hear the project 1 idea.'],
          [15, 'Tips for good data: different angles, backgrounds and lighting, plus a “nothing” class.'],
          [25, 'Train a 3-class model (for example rock, paper, scissors hand shapes).'],
          [10, 'Check task: test with new examples and record the accuracy.'],
          [5, 'Wrap-up and homework.'],
        ], 'Accuracy is above 80% on new examples.', 'Play rock-paper-scissors against the model.'),
        lesson(7, 'Sound models', 'Train a model that recognises sounds.', [
          [5, 'Who won at rock-paper-scissors?'],
          [15, 'Background noise class; recording clear samples.'],
          [25, 'Train a sound model: clap, whistle and snap.'],
          [10, 'Check task: what makes the sound model get confused?'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner names a cause of mistakes (noise, similar sounds).', 'Plan the project 1 classes and how to collect examples.'),
        lesson(8, 'Using a model in a game', 'Use a trained model to control a Scratch or PictoBlox project.', [
          [5, 'Look at the project plan.'],
          [15, 'Export the model and connect it to Scratch (Teachable Machine extension) or PictoBlox.'],
          [25, 'A sprite reacts to the model: moves left or right with hand signals.'],
          [10, 'Check: the game reacts correctly most of the time.'],
          [5, 'Wrap-up and homework.'],
        ], 'The model controls the sprite.', 'Collect examples for the project at home (no faces of other people).'),
        lesson(9, 'Project 1: building the model', 'Train and test the project 1 model.', [
          [5, 'Agree on today’s goal.'],
          [30, 'Train the project model with the collected examples.'],
          [15, 'Test with new examples and improve weak classes.'],
          [5, 'Record the accuracy.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 1 marking guide.', 'Prepare to explain how the model was trained.'),
        lesson(10, 'Project 1: finish and show', 'Finish and present the model.', [
          [5, 'Last checks.'],
          [25, 'Improve and, if possible, use the model in a small Scratch project.'],
          [20, 'Present: the classes, the data, the accuracy and one mistake it makes.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Think of a question you could ask an AI for help with school work.'),
      ],
      commonMistakes: [
        { mistake: 'Faces of family or friends in training data', help: 'Use objects, hand shapes or sounds instead.' },
        { mistake: 'Forgetting a “nothing” class', help: 'Add one so the model does not guess when nothing is there.' },
        { mistake: 'Background noise in every sound sample', help: 'Record in a quiet room, and add a background-noise class.' },
      ],
    },
    {
      title: 'Asking AI clear questions and checking its answers',
      lessons: [
        lesson(11, 'Clear questions', 'Write clear prompts with context, a task and a format.', [
          [5, 'Look at the school question.'],
          [15, 'Compare a vague prompt with a clear one (who it is for, what you want, how long).'],
          [25, 'The learner writes prompts; the AI tool runs on the approved account or your screen. Compare the answers.'],
          [10, 'Check task: improve a vague prompt.'],
          [5, 'Wrap-up and homework.'],
        ], 'The improved prompt gets a clearly better answer.', 'Write 3 good prompts about a hobby.', 'Explain photosynthesis to a 12-year-old in 5 short bullet points, with one everyday example.'),
        lesson(12, 'Checking answers', 'Check AI answers against trusted sources.', [
          [5, 'Try the hobby prompts.'],
          [15, 'Trusted sources: textbooks, encyclopedias, official sites. How to check one fact.'],
          [25, 'Fact-check 5 statements from an AI answer and mark each as right, wrong or not sure.'],
          [10, 'Check task: what to do when you cannot check something.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner checks a fact with a reliable source.', 'Find one fact an AI got wrong (with a parent).'),
        lesson(13, 'AI mistake hunt', 'Find made-up facts, maths errors and outdated answers.', [
          [5, 'Share the wrong fact.'],
          [15, 'Kinds of AI mistakes: made-up sources, maths slips, old information, confident nonsense.'],
          [25, 'Mistake hunt: test AI with tricky questions you prepared and collect mistakes.'],
          [10, 'Check task: sort mistakes into the kinds above.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner names three kinds of AI mistake.', 'Write down how you use (or could use) AI for homework.'),
        lesson(14, 'AI as a study buddy', 'Use AI to understand and practise, not to do the work.', [
          [5, 'Talk about homework habits and school rules.'],
          [15, 'Good and bad uses: explaining, quizzing and feedback versus copying answers.'],
          [25, 'Use AI to make a practice quiz on a school topic, then answer it without AI.'],
          [10, 'Check task: is this use honest? (5 scenarios)'],
          [5, 'Wrap-up and homework.'],
        ], 'Scenarios judged sensibly.', 'Think of a story or game idea for project 2.'),
      ],
      commonMistakes: [
        { mistake: 'Trusting a confident answer', help: 'Ask “How could we check that?” every time.' },
        { mistake: 'Putting personal details in prompts', help: 'Use made-up names and no school or address.' },
        { mistake: 'Very short prompts', help: 'Add who it is for, what you want and the format.' },
      ],
    },
    {
      title: 'Making stories, pictures and games with AI',
      lessons: [
        lesson(15, 'Planning a story with AI help', 'Plan a story where the learner makes the main choices.', [
          [5, 'Hear the project idea.'],
          [15, 'Story plan: characters, setting, problem and ending, written by the learner.'],
          [25, 'Use AI to suggest ideas, then choose, change and reject them.'],
          [10, 'Check: which ideas came from the learner and which from AI?'],
          [5, 'Wrap-up and homework.'],
        ], 'The plan is clearly the learner’s own.', 'Write the first scene in your own words.'),
        lesson(16, 'Pictures with AI', 'Describe pictures clearly and use AI image tools safely.', [
          [5, 'Read the first scene.'],
          [15, 'Image prompts: subject, style, colours, mood. Which tools are age-appropriate.'],
          [25, 'Make pictures for the story (on the approved account or your screen) and compare prompts.'],
          [10, 'Check: talk about copying artists’ styles and labelling AI images.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner labels AI-made pictures honestly.', 'Draw one picture yourself to include.'),
        lesson(17, 'Project 2: planning the storybook or game', 'Make a clear plan for project 2.', [
          [5, 'Look at the drawing.'],
          [20, 'Choose: a storybook (slides, Book Creator or Scratch) or a Scratch game with AI-made art or ideas.'],
          [25, 'Plan the pages or levels and start building.'],
          [5, 'Check: the plan lists what is learner-made and what is AI-helped.'],
          [5, 'Wrap-up and homework.'],
        ], 'A clear plan exists.', 'Write or build one more page or part.'),
        lesson(18, 'Project 2: building', 'Build most of the storybook or game.', [
          [5, 'Agree on today’s goal.'],
          [45, 'Build, with AI as a helper for ideas, pictures or feedback.'],
          [5, 'Check progress against the plan.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 2 marking guide.', 'Keep building one part.'),
        lesson(19, 'Project 2: improving', 'Improve the project with feedback.', [
          [5, 'Show progress.'],
          [15, 'Ask AI for feedback on the story or game, and decide which feedback to use.'],
          [30, 'Improve and finish the main parts.'],
          [5, 'Check: every AI part is labelled.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains which feedback they used and why.', 'Ask a family member to read or play it.'),
        lesson(20, 'Project 2: finish and show', 'Finish and present the storybook or game.', [
          [5, 'What did the family say?'],
          [25, 'Final changes.'],
          [20, 'Present the project and explain how AI helped.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Think about what you would never share with an AI.'),
      ],
      commonMistakes: [
        { mistake: 'Letting AI write everything', help: 'The learner writes first; AI suggests; the learner decides.' },
        { mistake: 'Not labelling AI-made parts', help: 'Add a short “Made with” note on every page or screen.' },
        { mistake: 'Using images of real people', help: 'Only made-up characters and scenes.' },
      ],
    },
    {
      title: 'Using AI safely, fairly and honestly',
      lessons: [
        lesson(21, 'Privacy and AI', 'Know what not to share with AI tools and why.', [
          [5, 'Talk about the homework.'],
          [15, 'What happens to what you type: it may be stored and used. Keep private things private.'],
          [25, 'Sort examples: safe or not safe to type into an AI tool.'],
          [10, 'Check task: rewrite an unsafe prompt to make it safe.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner rewrites the prompt without personal details.', 'Look for an AI-made picture or video online (with a parent) and ask how you could tell.'),
        lesson(22, 'Fairness and fakes', 'Spot unfair AI results and fake images or videos.', [
          [5, 'Share the example.'],
          [15, 'Bias recap from lesson 3, and how fake images and voices are made.'],
          [25, 'Spot-the-fake activity with safe, prepared examples, and clues to look for.'],
          [10, 'Check task: what to do if you see a fake about someone you know (tell a trusted adult).'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner names checks for a suspicious image.', 'Collect AI mistakes from the track for the quiz.'),
        lesson(23, 'Project 3: the “spot the AI mistake” quiz', 'Build a quiz that teaches others to spot AI mistakes.', [
          [5, 'Look at the collected mistakes.'],
          [40, 'Build 8 questions with answers and explanations in Scratch, slides or a form.'],
          [10, 'The tutor tries the quiz.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 3 marking guide.', 'Prepare a showcase of all three projects.'),
        lesson(24, 'Showcase and next steps', 'Present the projects and agree next steps.', [
          [20, 'Showcase for the family: the model, the storybook or game, and the quiz.'],
          [15, 'Final review: 8 questions from every module.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: Python Programming, Game Development or Robotics & Electronics.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Thinking deleted chats are gone', help: 'Explain that companies may keep data; share less in the first place.' },
        { mistake: 'Treating every image as fake or every image as real', help: 'Teach checks and asking a trusted adult, not fear.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a model that tells objects or sounds apart',
      when: 'Lessons 6–10',
      brief: 'A Teachable Machine model with at least 3 classes, trained on examples the learner collected, tested and explained.',
      mustHave: ['At least 3 classes including a “nothing” class', 'At least 30 varied examples per class', 'Accuracy measured on new examples', 'Explains one mistake the model makes'],
      stretch: ['Used inside a Scratch or PictoBlox game', 'Compared with an improved second version'],
      rubric: [
        { criterion: 'Good data', secure: 'Varied, balanced examples.', developing: 'Few or very similar examples.' },
        { criterion: 'Testing', secure: 'Measured accuracy on new examples.', developing: 'Only tried a few times.' },
        { criterion: 'Understanding', secure: 'Explains why it makes mistakes.', developing: 'Cannot say why.' },
      ],
    },
    {
      title: 'Project 2: an AI-assisted storybook or game',
      when: 'Lessons 15–20',
      brief: 'A short storybook or Scratch game where the learner is the author and AI helps with ideas, pictures or feedback.',
      mustHave: ['The learner’s own plan and writing or code', 'AI-made parts clearly labelled', 'At least 5 pages or 2 levels', 'No real people or personal details'],
      stretch: ['Voice narration', 'A “how I made it” page'],
      rubric: [
        { criterion: 'Creativity', secure: 'Clearly the learner’s own ideas.', developing: 'Mostly AI output.' },
        { criterion: 'Honesty', secure: 'All AI help labelled.', developing: 'Some AI parts unlabelled.' },
        { criterion: 'Finish', secure: 'Complete and polished.', developing: 'Unfinished parts.' },
      ],
    },
    {
      title: 'Project 3: a “spot the AI mistake” quiz',
      when: 'Lessons 22–23',
      brief: 'A quiz for friends and family that teaches them to spot AI mistakes and use AI safely.',
      mustHave: ['8 questions with answers and explanations', 'Covers made-up facts, bias and privacy', 'Uses real mistakes found during the track'],
      stretch: ['A score and feedback', 'Tested on a family member'],
      rubric: [
        { criterion: 'Accuracy', secure: 'Every explanation is correct.', developing: 'Some explanations wrong.' },
        { criterion: 'Teaching', secure: 'A player learns something useful.', developing: 'Questions without explanations.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 10–12', advice: 'More Teachable Machine and Scratch; AI chat and image tools only on the tutor’s screen or a parent’s account with the parent present.' },
    { learner: 'Ages 13–15', advice: 'More depth on how models work, bias and fakes; tools on an account approved by the parent.' },
    { learner: 'Learners worried about AI', advice: 'Stay calm and practical: focus on checking, privacy and trusted adults.' },
    { learner: 'Learners who move fast', advice: 'Add model-in-a-game stretch tasks and suggest Python Programming.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Can explain how a model learns from examples and why it makes mistakes',
      'Checks AI answers with a trusted source, and knows what not to share',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', true),
  safeguarding: [
    ...CHILD_SAFEGUARDING,
    'Follow the age rules of every AI tool. Learners under 13 do not use AI chat or image tools on their own accounts: show them on your screen, or use a parent’s account with the parent present.',
    'Do not put photos of faces, voices of real people or personal details into AI tools, and do not let the learner do so.',
    'Check AI image and chat outputs before the learner sees them where you can, and use tools with safety filters suited to children.',
  ],
  resources: [
    { label: 'Teachable Machine', note: 'Train image, sound and pose models in the browser; no account needed', url: 'https://teachablemachine.withgoogle.com/' },
    { label: 'PictoBlox', note: 'Block coding with AI and machine-learning extensions', url: 'https://pictoblox.ai/' },
    { label: 'Machine Learning for Kids', note: 'Projects that link models to Scratch', url: 'https://machinelearningforkids.co.uk/' },
    { label: 'Experience AI', note: 'Free lessons on AI for young people', url: 'https://experience-ai.org/' },
    { label: 'Scratch', note: 'Free block coding in the browser', url: 'https://scratch.mit.edu/' },
  ],
};
