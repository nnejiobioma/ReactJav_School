import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the AI for Young Creators guide (track id
 * ai-young-creators, ages 10–15), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });

const TM = s('Teachable Machine (Google)', 'https://teachablemachine.withgoogle.com/', 'Free, in the browser, no account needed. Train image, sound and pose models from examples.');
const TM_IMAGE = s('Teachable Machine image project', 'https://teachablemachine.withgoogle.com/train/image', 'Opens a new image model straight away.');
const MLKIDS = s('Machine Learning for Kids', 'https://machinelearningforkids.co.uk/', 'Free tool to train models and use them in Scratch. A teacher or parent sets up the account.');
const HOW_AI_WORKS = s('How AI Works video series (Code.org)', 'https://code.org/en-US/curriculum/how-artificial-intelligence-works', 'Short, well-made videos for ages 10+ on machine learning, training data, chatbots and bias.');
const EXPERIENCE_AI = s('Experience AI units (Raspberry Pi Foundation and Google DeepMind)', 'https://experience-ai.org/en/units', 'Free lessons for 11–14 year olds on how AI works and its effects. Good background and activity ideas.');
const UNICEF_GENAI = s('Generative AI: risks and opportunities for children (UNICEF)', 'https://www.unicef.org/innocenti/generative-ai-risks-and-opportunities-children', 'Balanced, research-based view of AI and children. Background for tutors and parents.');
const COMMON_SENSE = s('AI literacy lessons (Common Sense Education)', 'https://www.commonsense.org/education/collections/ai-literacy-lessons-for-grades-k-12', 'Short lessons on using AI wisely, checking answers and fairness.');
const CHILDNET_TEENS = s('Childnet: help for 11–18 year olds', 'https://www.childnet.com/young-people/11-18-year-olds/', 'Online safety advice written for this age group.');

export const AI_YOUNG_CREATORS_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Artificial intelligence (AI) means computer programs that do things we usually think need human intelligence, such as recognising faces, understanding speech or writing text. Most AI today learns patterns from lots of examples rather than following hand-written rules.',
      'Learners already use AI: video recommendations, voice assistants, photo filters, autocorrect, maps and chatbots. Starting from these makes AI feel familiar rather than magical.',
      'AI is not alive and does not understand or feel. It finds patterns. This idea runs through the whole track.',
    ],
    keyTerms: [
      { term: 'Artificial intelligence (AI)', meaning: 'Programs that do tasks that usually need human intelligence.' },
      { term: 'Machine learning', meaning: 'A way of making AI by letting a computer learn patterns from examples.' },
      { term: 'Model', meaning: 'The result of training: the part that makes predictions.' },
    ],
    misconceptions: [
      { idea: 'AI thinks and feels like a person.', correction: 'AI finds patterns in data. It does not understand or have feelings.' },
      { idea: 'AI is only robots and chatbots.', correction: 'Most AI is hidden inside everyday apps, like recommendations and filters.' },
    ],
    questions: ['Where have you used AI this week?', 'How do you think it learned to do that?'],
    sources: [HOW_AI_WORKS, EXPERIENCE_AI, s('Day of AI', 'https://dayofai.org/', 'Free AI lessons for school ages from MIT RAISE.')],
  },
  2: {
    notes: [
      'There are two ways to make a computer recognise something. Rules: the programmer writes “if it is round and orange, it is an orange”. Examples: show the computer many labelled pictures and let it find the pattern itself. Rules break easily on cases nobody thought of; examples handle variety better but need lots of good data.',
      'Teachable Machine makes this concrete: the learner records examples for each class, trains, then tests with new examples.',
    ],
    keyTerms: [
      { term: 'Rule-based', meaning: 'A program that follows rules written by a person.' },
      { term: 'Training', meaning: 'Letting the computer learn patterns from examples.' },
      { term: 'Class', meaning: 'One category the model can choose, such as “cat” or “dog”.' },
    ],
    misconceptions: [
      { idea: 'The model remembers each picture.', correction: 'It learns general patterns, so it can guess on pictures it has never seen.' },
    ],
    questions: ['What rule would you write to recognise a cat? Where would it fail?', 'How many examples do you think the model needs?'],
    sources: [TM, HOW_AI_WORKS, MLKIDS],
  },
  3: {
    notes: [
      'Training data is the set of examples a model learns from. If some kinds of example are missing or rare, the model works badly for them. This is called bias. Example: a model trained only on photos of light-coloured dogs may fail on dark ones.',
      'Bias in real AI can be unfair to people, for example face recognition that works worse for some skin tones. Showing it in a small model helps learners understand why fair data matters.',
    ],
    keyTerms: [
      { term: 'Training data', meaning: 'The examples a model learns from.' },
      { term: 'Bias', meaning: 'When a model is unfair or wrong for some groups because of its data.' },
      { term: 'Balanced data', meaning: 'Data with enough examples of every kind.' },
    ],
    misconceptions: [
      { idea: 'Computers are always fair because they are machines.', correction: 'A model learns whatever patterns are in its data, including unfair ones.' },
    ],
    questions: ['What examples are missing from our data?', 'Who could be treated unfairly by a biased model?'],
    sources: [HOW_AI_WORKS, s('AI + Ethics curriculum for middle school (MIT Media Lab)', 'https://www.media.mit.edu/projects/ai-ethics-for-middle-school/overview/', 'Free activities about bias and fairness in AI.'), EXPERIENCE_AI],
  },
  4: {
    notes: [
      'Chatbots such as ChatGPT, Gemini and Claude are built on large language models. They are trained on huge amounts of text and learn to predict which word is likely to come next. Repeating that prediction, word after word, produces whole answers.',
      'Because they predict likely words rather than look up facts, chatbots can sound confident and still be wrong. This is why checking answers (lessons 12–13) matters.',
      'Most chatbots require users to be 13 or older, and some 18+. Check the age rules and get parental agreement; the tutor can demonstrate on their own screen.',
    ],
    keyTerms: [
      { term: 'Chatbot', meaning: 'A program you can have a written conversation with.' },
      { term: 'Large language model (LLM)', meaning: 'An AI trained on lots of text to predict the next word.' },
      { term: 'Prediction', meaning: 'The model’s best guess at what comes next.' },
    ],
    misconceptions: [
      { idea: 'Chatbots search the internet for the right answer every time.', correction: 'Many answer from patterns they learned. Some can search, but they can still be wrong.' },
      { idea: 'If it sounds sure, it is right.', correction: 'Chatbots sound confident even when wrong. Always check important facts.' },
    ],
    questions: ['What word would you predict next in “The cat sat on the …”?', 'Why might a chatbot get a fact wrong?'],
    sources: [HOW_AI_WORKS, EXPERIENCE_AI, UNICEF_GENAI],
  },
  5: {
    notes: [
      'Accuracy is how often a model is right: correct guesses divided by total guesses. Testing with new examples (not the training ones) gives an honest measure.',
      'Finding weak spots means looking at which examples the model gets wrong and why: bad lighting, unusual angles or missing classes. Then improve the data.',
    ],
    keyTerms: [
      { term: 'Accuracy', meaning: 'The share of guesses that are correct.' },
      { term: 'Test data', meaning: 'New examples used to check a model, not used in training.' },
      { term: 'Confidence', meaning: 'How sure the model says it is, shown as a percentage.' },
    ],
    misconceptions: [
      { idea: 'Testing on the training pictures shows how good the model is.', correction: 'The model has seen those. Test with new examples.' },
      { idea: 'High confidence means correct.', correction: 'A model can be very confident and wrong.' },
    ],
    questions: ['If the model got 8 out of 10 right, what is its accuracy?', 'When does it get things wrong?'],
    sources: [TM, s('Teachable Machine FAQ', 'https://teachablemachine.withgoogle.com/faq', 'How training, testing and privacy work in Teachable Machine.'), HOW_AI_WORKS],
  },
  6: {
    notes: [
      'A better image model needs three or more classes and good examples: many per class, varied backgrounds, angles and lighting, and similar numbers for each class.',
      'Teachable Machine trains in the browser and, by default, keeps webcam images on the device unless the user chooses to save them. Avoid filming faces or private information.',
    ],
    keyTerms: [
      { term: 'Class', meaning: 'A category the model chooses between.' },
      { term: 'Sample', meaning: 'One example, such as one photo.' },
      { term: 'Variety', meaning: 'Different backgrounds, angles and lighting in the examples.' },
    ],
    misconceptions: [
      { idea: 'More samples of the exact same pose make it better.', correction: 'Variety matters more than quantity of identical images.' },
    ],
    questions: ['Do all classes have similar numbers of samples?', 'What variety could we add?'],
    sources: [TM_IMAGE, s('Teachable Machine FAQ', 'https://teachablemachine.withgoogle.com/faq', 'Includes how images are handled.'), MLKIDS],
  },
  7: {
    notes: [
      'Sound models learn from short recordings. Teachable Machine needs a “background noise” class first, so the model can tell silence from real sounds.',
      'Sounds work best when they are clearly different (clap, whistle, click). Record in the same room the model will be used in.',
    ],
    keyTerms: [
      { term: 'Background noise', meaning: 'The everyday sound of the room, recorded as its own class.' },
      { term: 'Audio sample', meaning: 'A short recording used for training.' },
    ],
    misconceptions: [
      { idea: 'Similar sounds are easy to tell apart.', correction: 'Models struggle with similar sounds. Choose very different ones first.' },
    ],
    questions: ['Why do we need a background noise class?', 'Which two sounds get mixed up?'],
    sources: [s('Teachable Machine audio project', 'https://teachablemachine.withgoogle.com/train/audio', 'Opens a new sound model.'), TM, MLKIDS],
  },
  8: {
    notes: [
      'A trained model can control a game. In Machine Learning for Kids or PictoBlox, the model appears as blocks in Scratch, such as “recognise image (label)”. An if block then uses the label to move a sprite.',
      'This links AI with coding: the model makes the prediction; the program decides what to do with it.',
    ],
    keyTerms: [
      { term: 'Label', meaning: 'The class name the model predicts.' },
      { term: 'Extension', meaning: 'Extra blocks added to Scratch, such as machine learning blocks.' },
    ],
    misconceptions: [
      { idea: 'The model controls the game by itself.', correction: 'The program reads the model’s label and decides what happens.' },
    ],
    questions: ['What should happen when the model says “left”?', 'What if the model is unsure?'],
    sources: [MLKIDS, s('PictoBlox machine learning', 'https://pictoblox.ai/machine-learning/', 'Block coding tool with built-in machine learning extensions.'), s('Rock, paper, scissors project (Raspberry Pi Foundation)', 'https://projects.raspberrypi.org/en/projects/rock-paper-scissors', 'A free related project idea.')],
  },
  9: {
    notes: [
      'Project 1 brings modules 1 and 2 together: choose a useful idea, collect balanced data, train, test with new examples and record the accuracy.',
      'Keep a simple log: classes, number of samples, accuracy and changes made. This teaches the improve-and-test cycle used by real AI teams.',
    ],
    keyTerms: [{ term: 'Iteration', meaning: 'Improving something in repeated rounds of change and test.' }],
    misconceptions: [{ idea: 'The first training is the final model.', correction: 'Real models are trained, tested and improved many times.' }],
    questions: ['What is your model for?', 'What did you change after the first test?'],
    sources: [TM, MLKIDS, EXPERIENCE_AI],
  },
  10: {
    notes: [
      'Finish and present: explain what the model does, how it was trained, its accuracy and its weak spots. Saying what it cannot do is as important as what it can.',
    ],
    keyTerms: [{ term: 'Limitation', meaning: 'Something the model cannot do well.' }],
    misconceptions: [{ idea: 'Admitting weak spots makes the project look bad.', correction: 'Knowing a model’s limits is a sign of good AI work.' }],
    questions: ['Where does your model fail?', 'How would you improve it with more time?'],
    sources: [HOW_AI_WORKS, EXPERIENCE_AI, TM],
  },
  11: {
    notes: [
      'A prompt is the instruction you give an AI. Clear prompts include context (who it is for), a task (what to do) and a format (how the answer should look). Compare “tell me about photosynthesis” with the example prompt.',
      'Prompting is a skill of clear writing. Asking for a specific age, length or format usually gives a more useful answer.',
    ],
    keyTerms: [
      { term: 'Prompt', meaning: 'The instruction or question you give an AI.' },
      { term: 'Context', meaning: 'Background information that helps the AI give a better answer.' },
      { term: 'Format', meaning: 'How the answer should be laid out, e.g. bullet points.' },
    ],
    walkthrough: [
      'Ask a vague question and look at the answer together.',
      'Add context: who the answer is for.',
      'Add the task and format: “5 short bullet points with one everyday example”.',
      'Compare the two answers and ask which is more useful and why.',
    ],
    misconceptions: [
      { idea: 'Short prompts are best.', correction: 'Clear prompts with context, task and format usually work better.' },
    ],
    questions: ['Who is the answer for?', 'What format do you want?'],
    sources: [COMMON_SENSE, s('Prompt engineering overview (Anthropic)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', 'Professional guide to writing clear prompts. Background for tutors.'), EXPERIENCE_AI],
  },
  12: {
    notes: [
      'AI answers must be checked against trusted sources: encyclopaedias, textbooks, museums, official sites and reputable news. Check facts, numbers, dates and names.',
      'A simple routine: 1. Find the key facts. 2. Look them up in two trusted sources. 3. Note anything that does not match.',
    ],
    keyTerms: [
      { term: 'Trusted source', meaning: 'A reliable place for facts, such as a museum or official website.' },
      { term: 'Fact-check', meaning: 'Checking whether a claim is true.' },
    ],
    misconceptions: [
      { idea: 'If two AI tools agree, it must be true.', correction: 'They can share the same mistake. Check a trusted source.' },
    ],
    questions: ['Which facts in this answer should we check?', 'Where could we check them?'],
    sources: [COMMON_SENSE, s('Full Fact', 'https://fullfact.org/', 'UK fact-checking charity with examples of how claims are checked.'), s('Natural History Museum', 'https://www.nhm.ac.uk/', 'An example of a trusted source for science facts.')],
  },
  13: {
    notes: [
      'AI can make up facts that sound real (often called “hallucinations”), make maths errors and give outdated answers if its training data is old. A mistake hunt trains learners to spot these.',
      'Good test questions: recent events, maths word problems, made-up books (“Summarise the book …”) and local facts.',
    ],
    keyTerms: [
      { term: 'Hallucination', meaning: 'When AI makes up information that sounds true.' },
      { term: 'Outdated', meaning: 'Information that used to be true but has changed.' },
    ],
    misconceptions: [
      { idea: 'AI is great at maths because it is a computer.', correction: 'Chatbots predict words, so they can make maths errors. Check the working.' },
    ],
    questions: ['Is this fact made up? How can we tell?', 'Is this answer up to date?'],
    sources: [s('Hallucination (artificial intelligence) (Wikipedia)', 'https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)', 'Background on why AI makes things up.'), COMMON_SENSE, HOW_AI_WORKS],
  },
  14: {
    notes: [
      'AI can be a good study buddy when it helps the learner understand and practise: explaining an idea in a new way, making quiz questions or giving feedback on their own work. It becomes cheating when it does the work for them.',
      'Agree a rule with the learner and parent: “Ask AI to explain or quiz me, never to write my homework.” Follow school rules on AI use.',
    ],
    keyTerms: [
      { term: 'Study buddy', meaning: 'Using AI to help you learn, not to do the work.' },
      { term: 'Academic honesty', meaning: 'Doing your own work and being open about any help used.' },
    ],
    misconceptions: [
      { idea: 'Using AI for homework is always cheating.', correction: 'Using it to understand and practise is fine; handing in its work as your own is not.' },
    ],
    questions: ['Is this use helping you learn or doing the work for you?', 'What would your teacher say?'],
    sources: [COMMON_SENSE, s('Khan Academy: AI for education', 'https://www.khanacademy.org/college-careers-more/ai-for-education', 'Lessons on using AI responsibly for learning.'), UNICEF_GENAI],
  },
  15: {
    notes: [
      'When planning a story with AI, the learner makes the main choices: characters, setting, problem and ending. AI can suggest ideas, but the learner chooses and writes.',
      'A good method: the learner writes their plan first, then asks AI for three ideas for one part, and picks or changes one.',
    ],
    keyTerms: [
      { term: 'Creative control', meaning: 'You make the important decisions in your work.' },
      { term: 'Brainstorm', meaning: 'Coming up with many ideas quickly.' },
    ],
    misconceptions: [{ idea: 'AI ideas are always better.', correction: 'AI suggests common ideas. Your own choices make the story original.' }],
    questions: ['Which choices did you make yourself?', 'How did you change the AI’s idea?'],
    sources: [COMMON_SENSE, EXPERIENCE_AI, UNICEF_GENAI],
  },
  16: {
    notes: [
      'AI image tools create pictures from text descriptions. Clear descriptions name the subject, style, colours and setting. Many image tools are for ages 13+ or 18+: check the rules and use the tutor’s screen if needed.',
      'Rules for safe use: no real people’s faces, no private information, nothing unkind, and say when a picture was made with AI.',
    ],
    keyTerms: [
      { term: 'Image generator', meaning: 'An AI tool that makes pictures from words.' },
      { term: 'Description (prompt)', meaning: 'The words that tell the tool what to draw.' },
    ],
    misconceptions: [
      { idea: 'AI pictures can be of anyone.', correction: 'Never make pictures of real people without permission; it can hurt them.' },
    ],
    questions: ['What details make the description clearer?', 'How will you show this picture was made with AI?'],
    sources: [UNICEF_GENAI, CHILDNET_TEENS, COMMON_SENSE],
  },
  17: {
    notes: [
      'Planning project 2: decide between a storybook or a game, list the parts, and decide where AI helps and where the learner creates. Write down what tools will be used.',
    ],
    keyTerms: [{ term: 'Project plan', meaning: 'A list of parts, tools and steps.' }],
    misconceptions: [{ idea: 'AI will make the project for me.', correction: 'The plan and main work are yours; AI is a helper.' }],
    questions: ['What are the parts of your project?', 'Where will AI help?'],
    sources: [EXPERIENCE_AI, COMMON_SENSE, s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'If the project is a Scratch game.')],
  },
  18: {
    notes: ['Build most of the project this lesson, one part at a time. Keep a note of any AI help used, to credit it at the end.'],
    keyTerms: [{ term: 'Credit', meaning: 'Saying who or what helped make your work.' }],
    misconceptions: [{ idea: 'No one needs to know AI helped.', correction: 'Being honest about AI help is part of using it well.' }],
    questions: ['Which part is next?', 'What AI help have you used so far?'],
    sources: [COMMON_SENSE, EXPERIENCE_AI, s('Scratch Ideas (official)', 'https://scratch.mit.edu/ideas', 'Tutorials for Scratch builds.')],
  },
  19: {
    notes: ['Improve the project with feedback from the tutor or a family member. Choose the one or two changes that help most.'],
    keyTerms: [{ term: 'Feedback', meaning: 'Comments from others that help you improve.' }],
    misconceptions: [{ idea: 'You must change everything people suggest.', correction: 'Pick the changes that best fit your goal.' }],
    questions: ['What feedback did you get?', 'Which change matters most?'],
    sources: [COMMON_SENSE, EXPERIENCE_AI, HOW_AI_WORKS],
  },
  20: {
    notes: ['Finish and present: show the project, explain which choices were the learner’s and how AI helped, and credit the AI tools used.'],
    keyTerms: [{ term: 'Transparency', meaning: 'Being open about how something was made.' }],
    misconceptions: [{ idea: 'Using AI makes the work less yours.', correction: 'Your ideas and choices make it yours; credit the AI help.' }],
    questions: ['Which parts are most yours?', 'How did AI help?'],
    sources: [COMMON_SENSE, EXPERIENCE_AI, UNICEF_GENAI],
  },
  21: {
    notes: [
      'What you type into an AI tool may be stored and used to improve the tool. So never share private information: full name, address, school, phone number, passwords, photos of yourself or others, or secrets.',
      'Many AI tools have age limits (often 13+, some 18+). Use them with a parent’s agreement and follow the rules.',
    ],
    keyTerms: [
      { term: 'Personal data', meaning: 'Information about you, such as your name or address.' },
      { term: 'Privacy', meaning: 'Keeping your personal information safe.' },
      { term: 'Age limit', meaning: 'The minimum age a service allows.' },
    ],
    misconceptions: [{ idea: 'A chatbot is private like a diary.', correction: 'What you type may be stored by the company. Treat it as public.' }],
    questions: ['Is it safe to tell a chatbot your school’s name?', 'What age do the tools you use require?'],
    sources: [CHILDNET_TEENS, UNICEF_GENAI, COMMON_SENSE],
  },
  22: {
    notes: [
      'Unfair AI results come from biased data (lesson 3). Fake images, videos and voices made with AI (deepfakes) can spread false information or hurt people.',
      'Spotting fakes: check the source, look for odd details (hands, text, shadows, ears), search for the story on trusted news sites, and ask “who wants me to believe this?”.',
    ],
    keyTerms: [
      { term: 'Deepfake', meaning: 'A fake video, image or voice made with AI to look real.' },
      { term: 'Misinformation', meaning: 'False information, shared on purpose or by mistake.' },
    ],
    misconceptions: [{ idea: 'You can always tell a fake by looking.', correction: 'Fakes are getting better. Check the source and trusted news.' }],
    questions: ['Where did this image come from?', 'What details look wrong?'],
    sources: [s('Which Face Is Real?', 'https://www.whichfaceisreal.com/', 'A game showing how hard AI faces are to spot. Background for tutors; preview first.'), COMMON_SENSE, s('CBBC Newsround', 'https://www.bbc.co.uk/newsround', 'Child-friendly news, including stories about fake news and AI.')],
  },
  23: {
    notes: [
      'Project 3 is a quiz that teaches others to spot AI mistakes: made-up facts, maths errors, outdated answers, bias and fake images. Each question shows an example, the answer and how to check.',
    ],
    keyTerms: [{ term: 'Explanation', meaning: 'Saying why an answer is right or wrong.' }],
    misconceptions: [{ idea: 'A quiz just needs answers.', correction: 'A good teaching quiz explains how to check each answer.' }],
    questions: ['What mistake does this question show?', 'How would someone check it?'],
    sources: [COMMON_SENSE, HOW_AI_WORKS, s('Full Fact', 'https://fullfact.org/', 'Examples of how real claims are checked.')],
  },
  24: {
    notes: [
      'The showcase reviews all three projects and the big ideas: AI learns from examples, data can be biased, AI can be wrong, prompts should be clear, and privacy matters.',
      'Next steps: Python Programming for learners ready to type code, then Applied AI Engineering when older.',
    ],
    keyTerms: [{ term: 'AI literacy', meaning: 'Understanding how AI works and using it wisely.' }],
    misconceptions: [{ idea: 'You need to be an expert coder to work with AI.', correction: 'Understanding and using AI well is a skill in itself; coding can come next.' }],
    questions: ['What is the most important thing you learned about AI?', 'What would you like to build next?'],
    sources: [EXPERIENCE_AI, s('Day of AI', 'https://dayofai.org/', 'More free AI lessons.'), s('Raspberry Pi Foundation pathways', 'https://projects.raspberrypi.org/en/pathways', 'Free follow-on coding projects.')],
  },
};
