import type { TutoringGuide } from '@/types/tutoringGuide';
import { ADULT_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: AI for Your Job (track id ai-for-your-job). Staff only. */
export const AI_FOR_YOUR_JOB_GUIDE: TutoringGuide = {
  trackId: 'ai-for-your-job',
  updated: '2026-12-20',
  summary:
    'AI for Your Job is for working adults who do not code. Every lesson starts from the learner’s real work (emails, reports, spreadsheets, customer messages) and ends with something they can use the next day. Learners get good results from AI chat tools, write and research faster with checking built in, use AI with spreadsheets, automate repetitive tasks with no-code tools and learn what AI should not be trusted with. The track is 16 one-hour lessons, at 1 or 2 a week.',
  atAGlance: [
    { label: 'Length', value: '16 one-hour lessons (8–16 weeks at 1 or 2 a week)' },
    { label: 'Learners', value: 'Working adults; no coding' },
    { label: 'Tools', value: 'The AI chat tools their workplace allows, a spreadsheet tool, and Zapier, Make or n8n' },
    { label: 'Projects', value: 'Prompt library (lesson 8), three automated workflows (lesson 14), team AI plan (lesson 16)' },
    { label: 'Most important rule', value: 'Follow the learner’s workplace rules on AI and data in every lesson' },
  ],
  beforeFirstLesson: [
    'Read the request: job role, industry, tasks they want help with and their confidence with computers.',
    'Ask the learner to find out their employer’s rules on AI tools and data before lesson 1 (an AI policy, approved tools, what data is allowed).',
    'Ask for 3–5 real but non-confidential examples of their work: an email to reply to, a report to summarise, a spreadsheet. They can remove names and numbers.',
    'Check which AI tools they can use (work-approved or personal) and that they can sign in.',
  ],
  firstLesson: {
    intro: 'Map the learner’s week: which tasks take time, repeat often or feel tedious. That list becomes the plan for the whole track.',
    questions: [
      'Walk me through a typical week. Which tasks take the most time?',
      'Which tasks repeat every day or week?',
      'Have you used AI tools? What went well or badly?',
      'What are your workplace’s rules on AI and data?',
      'What would make this track worth it for you?',
    ],
    placement: [
      { ifLearner: 'is new to AI tools and nervous with technology', then: 'Go slowly in module 1, use one tool only and repeat key steps across lessons.' },
      { ifLearner: 'already uses AI chat daily', then: 'Review module 1 quickly and spend more time on checking, data and automation.' },
      { ifLearner: 'has strict workplace rules (health, finance, legal)', then: 'Use made-up or public example data, and focus on approved tools and safe habits.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Use the learner’s real (non-confidential) tasks, not textbook examples.',
    'Always finish the AI step with a human check: accuracy, tone and data safety.',
    'Measure time saved: ask how long a task took before and after.',
    'Respect the learner’s expertise in their field; you teach the tools, they judge the work.',
  ],
  modules: [
    {
      title: 'Getting good results from AI chat tools',
      lessons: [
        lesson(1, 'Welcome: map your work and your rules', 'Map tasks where AI can help and know the workplace rules.', [
          [15, 'First-lesson questions: map the learner’s week.'],
          [10, 'Go through the workplace AI rules together; agree what data must never go into a tool.'],
          [20, 'First try: use AI on one real, safe task (for example drafting a reply to an email).'],
          [10, 'Check: what was good, what was wrong and what needed changing?'],
          [5, 'Wrap-up and homework.'],
        ], 'A list of 10 tasks, marked by how much AI could help.', 'Try the AI tool on 2 more tasks and note the results.'),
        lesson(2, 'Prompt basics', 'Write prompts with role, context, task and format.', [
          [5, 'Look at the homework results.'],
          [15, 'The four parts of a good prompt, with before-and-after examples from the learner’s job.'],
          [25, 'Rewrite 3 of the learner’s prompts and compare results.'],
          [10, 'Check task: write a prompt for a new task with all four parts.'],
          [5, 'Wrap-up and homework.'],
        ], 'The prompt has all four parts.', 'Use the four-part prompt on a real task this week.',
        'Role: You are an experienced customer-service manager.\nContext: A customer’s order arrived 5 days late. They are upset but polite.\nTask: Draft a reply that apologises, explains we have fixed the courier issue and offers free delivery next time.\nFormat: Under 120 words, warm and professional, UK English.'),
        lesson(3, 'Improving answers', 'Improve results by giving feedback, examples and reusable instructions.', [
          [5, 'Talk about the week’s task.'],
          [15, 'Follow-up prompts, giving examples of good output, and saved instructions (custom instructions or projects).'],
          [25, 'Set up saved instructions for the learner’s role and test them.'],
          [10, 'Check: the same task now needs fewer edits.'],
          [5, 'Wrap-up and homework.'],
        ], 'Fewer edits needed.', 'Start a document of prompts that worked well.'),
        lesson(4, 'Choosing the right tool', 'Know what different AI features are good and bad at.', [
          [5, 'Look at the prompt document.'],
          [15, 'Chat, file uploads, voice, image understanding and web search: strengths and limits.'],
          [25, 'Try 3 features on real tasks (for example a photo of a whiteboard, a PDF, a voice note).'],
          [10, 'Check task: pick the right feature for 5 scenarios.'],
          [5, 'Wrap-up and homework.'],
        ], 'Sensible choices for the scenarios.', 'Bring a long document or meeting notes to summarise.'),
      ],
      commonMistakes: [
        { mistake: 'One-line prompts', help: 'Add context, the audience and the format.' },
        { mistake: 'Accepting the first answer', help: 'Ask for changes, like talking to a colleague.' },
        { mistake: 'Pasting confidential data', help: 'Remove names and numbers, or use only approved tools.' },
      ],
    },
    {
      title: 'Writing, summarising and research with AI, and checking the results',
      lessons: [
        lesson(5, 'Emails and documents in your own voice', 'Draft emails and documents that sound like the learner.', [
          [5, 'Look at the document brought in.'],
          [15, 'Giving examples of your writing style; editing AI drafts rather than sending them.'],
          [25, 'Draft 3 real emails or a document section and edit them together.'],
          [10, 'Check: would a colleague notice it was AI-drafted? What gives it away?'],
          [5, 'Wrap-up and homework.'],
        ], 'Drafts need only light edits.', 'Add your best writing prompts to the prompt document.'),
        lesson(6, 'Summarising long documents and meetings', 'Summarise long texts for different readers and check what is missing.', [
          [5, 'Look at the prompt document.'],
          [15, 'Summaries for different readers (boss, team, customer); asking for actions and decisions.'],
          [25, 'Summarise the learner’s document or meeting notes and compare with the original.'],
          [10, 'Check task: find one thing the summary missed or got wrong.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner checks the summary against the source.', 'Pick a work question that needs research.'),
        lesson(7, 'Research and checking sources', 'Research with AI and check claims against reliable sources.', [
          [5, 'Hear the research question.'],
          [15, 'AI can invent facts and sources. Using search features, opening the sources and checking numbers.'],
          [25, 'Research the question, checking each key claim.'],
          [10, 'Check: mark claims as checked, wrong or unclear.'],
          [5, 'Wrap-up and homework.'],
        ], 'Key claims checked against sources.', 'Collect your 10 best prompts for the prompt library.'),
        lesson(8, 'Project 1: the prompt library', 'Finish and organise a personal library of prompts for the learner’s role.', [
          [5, 'Look at the prompts.'],
          [30, 'Organise by task, add placeholders, notes on checking and the tool to use.'],
          [15, 'Present the library and test 2 prompts live.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Bring a spreadsheet you work with (with sensitive data removed).'),
      ],
      commonMistakes: [
        { mistake: 'Sending AI drafts unedited', help: 'Always read, edit and own what you send.' },
        { mistake: 'Trusting AI sources', help: 'Open every source; some do not exist or say something else.' },
        { mistake: 'Summaries that lose key details', help: 'Ask for decisions, numbers and actions explicitly, then check.' },
      ],
    },
    {
      title: 'Spreadsheets and data with AI help',
      lessons: [
        lesson(9, 'Formulas and cleaning with AI help', 'Get AI help to write formulas and clean data, and test the results.', [
          [5, 'Look at the spreadsheet.'],
          [15, 'Describing the sheet to AI; asking for formulas (SUMIFS, XLOOKUP) and explanations.'],
          [25, 'Write 3 formulas the learner needs and clean a messy column.'],
          [10, 'Check: test each formula on rows where you know the answer.'],
          [5, 'Wrap-up and homework.'],
        ], 'Formulas give correct results on test rows.', 'Write down 3 questions you want your data to answer.'),
        lesson(10, 'Analysis and charts', 'Answer questions from data with pivot tables, charts and AI help.', [
          [5, 'Look at the questions.'],
          [15, 'Pivot tables and charts; when it is safe to upload data to an AI tool and when not.'],
          [25, 'Answer the 3 questions with a pivot table and a chart, using AI for guidance.'],
          [10, 'Check: verify one AI-reported number by hand.'],
          [5, 'Wrap-up and homework.'],
        ], 'The numbers are verified.', 'List 5 repetitive tasks that follow the same steps every time.'),
      ],
      commonMistakes: [
        { mistake: 'Uploading customer or staff data', help: 'Remove or replace personal data, or use approved tools only.' },
        { mistake: 'Using a formula without testing it', help: 'Test on rows with known answers.' },
        { mistake: 'Trusting AI-calculated totals', help: 'Let the spreadsheet calculate; use AI to explain.' },
      ],
    },
    {
      title: 'Automating repetitive tasks with no-code tools such as n8n, Zapier or Make',
      lessons: [
        lesson(11, 'Thinking in automations', 'Describe a task as a trigger and actions, and pick three to automate.', [
          [5, 'Look at the repetitive tasks.'],
          [15, 'Triggers, actions, conditions; what is safe to automate.'],
          [25, 'Map 3 tasks as flowcharts and choose the tool the workplace allows.'],
          [10, 'Check: each flow has a clear trigger and end.'],
          [5, 'Wrap-up and homework.'],
        ], 'Three clear flowcharts.', 'Create an account on the chosen tool (work-approved if for work data).',
        'Trigger: a new form response arrives\nAction 1: add a row to the “Enquiries” sheet\nAction 2: send me a summary email\nCondition: if the message says “urgent”, also send a team chat message'),
        lesson(12, 'First workflow', 'Build and test the first automation.', [
          [5, 'Check the account.'],
          [15, 'Tour of the tool; connecting apps safely with the least access needed.'],
          [25, 'Build workflow 1 and test it with sample data.'],
          [10, 'Check: what happens when the data is missing or odd?'],
          [5, 'Wrap-up and homework.'],
        ], 'Workflow 1 runs correctly on test data.', 'Let workflow 1 run (or test it) for a few days.'),
        lesson(13, 'Adding an AI step', 'Add an AI step (classify, summarise or draft) to a workflow, with a human check.', [
          [5, 'How did workflow 1 go?'],
          [15, 'AI steps in workflows; keeping a human approval before anything is sent.'],
          [25, 'Build workflow 2 with an AI step and an approval step.'],
          [10, 'Check: test with 5 inputs, including a tricky one.'],
          [5, 'Wrap-up and homework.'],
        ], 'The AI step works and nothing is sent without approval.', 'Plan workflow 3.'),
        lesson(14, 'Project 2: three workflows', 'Finish, document and present three automated workflows.', [
          [5, 'Look at the plan.'],
          [30, 'Build workflow 3 and write a one-paragraph description and an “if it breaks” note for each workflow.'],
          [15, 'Present the workflows and the time they save.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Read your workplace AI policy again and note questions.'),
      ],
      commonMistakes: [
        { mistake: 'Giving tools full access to accounts', help: 'Connect only what the workflow needs.' },
        { mistake: 'Sending AI output automatically to customers', help: 'Keep a human approval step.' },
        { mistake: 'No plan for failures', help: 'Turn on error alerts and write what to do if it breaks.' },
      ],
    },
    {
      title: 'Using AI safely: privacy, accuracy and your workplace rules',
      lessons: [
        lesson(15, 'Privacy, accuracy and the rules', 'Apply workplace rules, data protection and checking habits to every AI use.', [
          [5, 'Talk about the policy questions.'],
          [15, 'Personal and confidential data, data protection laws, AI mistakes and bias, and being open about AI use.'],
          [25, 'Review the prompt library and workflows against the rules; fix any problems.'],
          [10, 'Check task: is this use OK? (6 workplace scenarios)'],
          [5, 'Wrap-up and homework.'],
        ], 'Scenarios judged correctly.', 'Draft a short plan for AI in your team.'),
        lesson(16, 'Project 3: team plan, showcase and next steps', 'Present the team AI plan and the track’s results.', [
          [5, 'Look at the draft plan.'],
          [20, 'Finish the plan: tasks, tools, rules, training and how to measure success.'],
          [15, 'Showcase: prompt library, workflows and the plan; time saved per week.'],
          [10, 'Certificate check.'],
          [10, 'Next steps: Data & Analysis, the on-demand AI courses, or a custom track.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Treating the rules as a one-off', help: 'Check the rules for every new use and tool.' },
        { mistake: 'A team plan with no measures', help: 'Include how you will know it is working (time saved, error rates).' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a personal library of prompts for your role',
      when: 'Lessons 2–8',
      brief: 'A document of the learner’s best prompts, organised by task, ready to reuse.',
      mustHave: ['At least 10 prompts for real tasks', 'Placeholders for details that change', 'A note on how to check each output', 'Follows workplace rules'],
      stretch: ['Saved as custom instructions or a shared team document', 'Before-and-after time estimates'],
      rubric: [
        { criterion: 'Usefulness', secure: 'Used weekly for real tasks.', developing: 'Generic prompts.' },
        { criterion: 'Safety', secure: 'Checking and data notes included.', developing: 'No checking notes.' },
      ],
    },
    {
      title: 'Project 2: three automated workflows from your own job',
      when: 'Lessons 11–14',
      brief: 'Three no-code workflows that remove repetitive work, at least one with an AI step and a human approval.',
      mustHave: ['3 working workflows', 'At least one AI step with approval before sending', 'Minimum access for each connection', 'A description and “if it breaks” note for each'],
      stretch: ['Shared with the team', 'Error alerts set up'],
      rubric: [
        { criterion: 'Works', secure: 'All three run reliably.', developing: 'One or more fail.' },
        { criterion: 'Safety', secure: 'Approval and minimum access in place.', developing: 'Sends AI output unchecked.' },
        { criterion: 'Value', secure: 'Clear time saved.', developing: 'Little real benefit.' },
      ],
    },
    {
      title: 'Project 3: a short plan for using AI in your team',
      when: 'Lessons 15–16',
      brief: 'A one- or two-page plan for introducing AI in the learner’s team, matched to workplace rules.',
      mustHave: ['Tasks where AI helps, and where it must not be used', 'Approved tools and data rules', 'How to check results', 'How to measure success'],
      stretch: ['A short training session outline', 'Presented to a manager'],
      rubric: [
        { criterion: 'Realistic', secure: 'Fits the team and rules.', developing: 'Too general.' },
        { criterion: 'Safe', secure: 'Clear limits and checks.', developing: 'Ignores risks.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Learners nervous with technology', advice: 'One tool, slow pace, written step-by-step notes after each lesson.' },
    { learner: 'Managers', advice: 'More on team rules, measuring benefits and the team plan.' },
    { learner: 'Regulated jobs (health, finance, legal)', advice: 'Use only approved tools and made-up data; spend more time on module 5.' },
    { learner: 'Learners who move fast', advice: 'Add more complex workflows, and suggest Data & Analysis next.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 13 of the 16 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Checks AI output for accuracy before using it',
      'Can explain their workplace rules on AI and data',
    ],
  },
  progressReport: progressReport('every 4 lessons (after lessons 4, 8, 12 and 16)', false),
  safeguarding: [
    ...ADULT_SAFEGUARDING,
    'Do not ask to see confidential work. Ask learners to remove names, numbers and client details from examples, or to use made-up data.',
  ],
  resources: [
    { label: 'Zapier', note: 'No-code automation', url: 'https://zapier.com/' },
    { label: 'Make', note: 'No-code automation with visual scenarios', url: 'https://www.make.com/' },
    { label: 'n8n', note: 'Automation that can be self-hosted', url: 'https://n8n.io/' },
    { label: 'Anthropic prompt engineering guide', note: 'Clear, practical prompt advice', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
    { label: 'ReactJav on-demand courses', note: 'AI for business, no-code automation and AI in specific jobs' },
  ],
};
