import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the AI for Your Job guide (track id
 * ai-for-your-job: adults, no coding), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });

const CLAUDE_PROMPTS = s('Prompting best practices (Anthropic docs)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', 'Detailed guide to clear prompts, examples and roles. The ideas apply to any chat tool.');
const GEMINI_GUIDE = s('Gemini prompt guide (Google Workspace)', 'https://workspace.google.com/learning/content/gemini-prompt-guide', 'Free guide with ready-made prompts for common office roles.');
const COPILOT_PROMPTS = s('Writing prompts in Microsoft Copilot (Microsoft)', 'https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot', 'Microsoft’s guide to goal, context, source and expectations in prompts.');
const ELEMENTS = s('Elements of AI (University of Helsinki)', 'https://www.elementsofai.com/', 'Free, non-technical course on what AI is and is not. Great background for adult learners.');
const N8N_FIRST = s('Build your first workflow (n8n docs)', 'https://docs.n8n.io/build-your-first-workflow', 'Official step-by-step first automation.');
const ZAPIER_ZAP = s('What is a Zap? (Zapier)', 'https://help.zapier.com/hc/en-us/articles/8496309697421-What-is-a-Classic-Zap', 'Triggers and actions explained.');
const MAKE_HELP = s('Make help centre', 'https://help.make.com/', 'Getting started with Make scenarios.');
const EU_DP = s('Data protection (European Commission)', 'https://commission.europa.eu/law/law-topic/data-protection_en', 'Overview of GDPR rules on personal data.');
const NDPC = s('Nigeria Data Protection Commission', 'https://ndpc.gov.ng/', 'Nigeria’s regulator under the Nigeria Data Protection Act 2023.');

export const AI_FOR_YOUR_JOB_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Start from the learner’s real work. List their weekly tasks and mark which involve writing, summarising, researching, data or repetitive steps; these are the best places for AI help. Tasks needing judgement, relationships or confidential decisions stay with the person.',
      'Find out the workplace rules first: which AI tools are approved, what data may never be entered (customer details, health data, unreleased financials) and whether AI use must be disclosed. Free personal accounts may use what you type for training; work-approved tools often do not.',
    ],
    keyTerms: [
      { term: 'Generative AI', meaning: 'AI that creates text, images or other content.' },
      { term: 'Approved tool', meaning: 'An AI tool the employer allows for work.' },
      { term: 'Confidential data', meaning: 'Information that must not leave the organisation.' },
    ],
    misconceptions: [
      { idea: 'AI will do my whole job.', correction: 'It speeds up parts of tasks; people still decide, check and take responsibility.' },
      { idea: 'Anything I type is private.', correction: 'It depends on the tool and settings. Check the policy before entering work data.' },
    ],
    questions: ['Which three tasks take most of your week?', 'What does your workplace allow you to use?'],
    sources: [ELEMENTS, s('AI Playbook for the UK Government', 'https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government', 'A clear example of workplace AI principles and rules.'), EU_DP],
  },
  2: {
    notes: [
      'A strong prompt has four parts: role (who the AI should act as), context (the situation and audience), task (exactly what to do) and format (length, tone, structure). The example shows all four.',
      'Specific beats short: “Draft a 120-word apology email in a warm, professional tone, offering a 10% discount” gets a better first draft than “write an apology”.',
    ],
    keyTerms: [
      { term: 'Prompt', meaning: 'The instruction you give the AI.' },
      { term: 'Role', meaning: 'Who the AI should act as.' },
      { term: 'Context', meaning: 'Background that shapes the answer.' },
      { term: 'Format', meaning: 'How the answer should look.' },
    ],
    walkthrough: ['Try a one-line prompt and read the result.', 'Add role and context from the example.', 'Add the task and format details.', 'Compare both answers and ask which saves more time.'],
    misconceptions: [{ idea: 'You need special code words.', correction: 'Plain, clear English with details works best.' }],
    questions: ['Who is the reader of this answer?', 'What format would save you the most editing?'],
    sources: [COPILOT_PROMPTS, GEMINI_GUIDE, CLAUDE_PROMPTS],
  },
  3: {
    notes: [
      'Treat the first answer as a draft. Improve it with specific feedback (“shorter”, “less formal”, “add the deadline”), examples of what good looks like, and reusable instructions saved as templates or custom instructions.',
      'Asking the AI to ask you questions first (“Before drafting, ask me what you need to know”) often gives better results for complex tasks.',
    ],
    keyTerms: [
      { term: 'Iteration', meaning: 'Improving an answer in rounds.' },
      { term: 'Example (few-shot)', meaning: 'A sample of the style or output you want.' },
      { term: 'Custom instructions', meaning: 'Saved settings the tool applies to every chat.' },
    ],
    misconceptions: [{ idea: 'If the first answer is poor, the tool is useless.', correction: 'Most good results come from one or two rounds of feedback.' }],
    questions: ['What exactly is wrong with this draft?', 'Which instruction do you repeat every time and could save?'],
    sources: [CLAUDE_PROMPTS, GEMINI_GUIDE, COPILOT_PROMPTS],
  },
  4: {
    notes: [
      'Different features suit different jobs: chat for drafting and thinking; tools connected to your documents for summarising your own files; web search modes for current information; spreadsheet assistants for formulas; image tools for visuals.',
      'All chat tools can be confidently wrong, may not know recent events without search, and are weak at exact counting and some maths. Use them for drafts and ideas, and check facts.',
    ],
    keyTerms: [
      { term: 'Hallucination', meaning: 'AI stating something false as if true.' },
      { term: 'Knowledge cut-off', meaning: 'The date after which a model has no training data.' },
      { term: 'Web search mode', meaning: 'A feature that lets the AI look up current information.' },
    ],
    misconceptions: [{ idea: 'All AI tools are the same.', correction: 'They differ in features, data handling and strengths; match the tool to the task.' }],
    questions: ['Does this task need current information?', 'Which approved tool can read your documents?'],
    sources: [ELEMENTS, s('Microsoft Copilot hub (Microsoft Learn)', 'https://learn.microsoft.com/en-us/copilot/', 'What Copilot can do across Microsoft 365.'), s('Gemini Apps Help (Google)', 'https://support.google.com/gemini', 'Features and privacy settings for Gemini.')],
  },
  5: {
    notes: [
      'To get emails in the learner’s own voice, paste two or three of their past emails (with personal details removed) and ask the AI to describe the style, then use that description in future prompts.',
      'Always read and edit before sending: check names, dates, numbers and promises. The sender is responsible for the message, not the AI.',
    ],
    keyTerms: [
      { term: 'Tone of voice', meaning: 'The personality of writing: formal, friendly, direct.' },
      { term: 'Style guide', meaning: 'A short description of how someone writes.' },
    ],
    misconceptions: [{ idea: 'AI drafts can be sent as they are.', correction: 'Always edit for accuracy and voice; you are accountable.' }],
    questions: ['Does this sound like you?', 'What facts must you check before sending?'],
    sources: [COPILOT_PROMPTS, GEMINI_GUIDE, s('GOV.UK style guide A to Z', 'https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/', 'A respected example of plain-English writing rules.')],
  },
  6: {
    notes: [
      'Summaries should be written for a specific reader: “for my manager, five bullet points with decisions and deadlines” differs from “for the team, actions by person”.',
      'Check what is missing: ask the AI what the summary left out, compare key numbers with the original, and read sections that matter. Only summarise meetings where recording and AI use are allowed.',
    ],
    keyTerms: [
      { term: 'Executive summary', meaning: 'A short summary for decision-makers.' },
      { term: 'Action items', meaning: 'Tasks agreed, with owners and dates.' },
    ],
    misconceptions: [{ idea: 'A summary includes everything important.', correction: 'Summaries drop details; check key facts against the original.' }],
    questions: ['Who will read this summary?', 'What did the summary leave out?'],
    sources: [COPILOT_PROMPTS, s('NotebookLM (Google)', 'https://notebook.google/intl/en-GB', 'A tool that answers and summarises from documents you upload, with citations. Check workplace approval first.'), CLAUDE_PROMPTS],
  },
  7: {
    notes: [
      'Research with AI is a starting point. Ask for sources, then open them: check they exist, are reliable and actually say what is claimed. Prefer official, academic and reputable news sources.',
      'Lateral reading helps: check who is behind a source and what other trusted sources say about the claim.',
    ],
    keyTerms: [
      { term: 'Primary source', meaning: 'The original evidence, such as official data or a report.' },
      { term: 'Lateral reading', meaning: 'Checking other sources to judge a claim or website.' },
    ],
    misconceptions: [{ idea: 'If the AI gives a link, the source supports the claim.', correction: 'Links can be wrong or not say what is claimed. Open and read them.' }],
    questions: ['Does the source exist and say this?', 'Who published it, and why?'],
    sources: [s('Full Fact', 'https://fullfact.org/', 'Examples of how claims are checked.'), s('Our World in Data', 'https://ourworldindata.org/', 'Trusted data with clear sources on many topics.'), ELEMENTS],
  },
  8: {
    notes: ['The prompt library is a personal collection of tested prompts for the learner’s role, organised by task, each with a note on when to use it and what to check. Store it somewhere easy to reach, such as a document or notes app.'],
    keyTerms: [{ term: 'Prompt template', meaning: 'A reusable prompt with blanks to fill in.' }],
    misconceptions: [{ idea: 'Prompts work forever.', correction: 'Tools change; review and update the library.' }],
    questions: ['Which prompt saves you the most time?', 'What should the user check after each one?'],
    sources: [GEMINI_GUIDE, COPILOT_PROMPTS, CLAUDE_PROMPTS],
  },
  9: {
    notes: [
      'AI can write spreadsheet formulas from a plain description, but always test them on a few rows where you know the answer. Useful functions: SUMIFS, COUNTIFS, XLOOKUP, TRIM, PROPER and UNIQUE.',
      'Cleaning data: remove duplicates, trim spaces, make text consistent and fix numbers stored as text. Work on a copy so the original stays safe, and do not paste confidential data into unapproved tools.',
    ],
    keyTerms: [
      { term: 'Formula', meaning: 'A calculation in a spreadsheet cell.' },
      { term: 'Data cleaning', meaning: 'Fixing errors and inconsistencies in data.' },
      { term: 'XLOOKUP', meaning: 'Finds a value in one column and returns a matching value from another.' },
    ],
    misconceptions: [{ idea: 'If the formula gives a number, it is right.', correction: 'Test it on rows where you know the answer.' }],
    questions: ['How can we check this formula is correct?', 'Is this data allowed in the AI tool?'],
    sources: [s('Top ten ways to clean your data (Microsoft)', 'https://support.microsoft.com/en-us/excel/top-ten-ways-to-clean-your-data', 'Practical cleaning techniques in Excel.'), s('XLOOKUP function (Microsoft)', 'https://support.microsoft.com/en-us/excel/functions/xlookup-function', 'Official reference with examples.'), s('SUMIFS function (Microsoft)', 'https://support.microsoft.com/en-us/excel/functions/sumifs-function', 'Summing with conditions.')],
  },
  10: {
    notes: ['Pivot tables summarise data by group in seconds (totals by region, counts by month). Charts then show the answer: bar for comparisons, line for change over time.', 'AI can suggest the analysis, but the learner should be able to explain what each number means.'],
    keyTerms: [{ term: 'Pivot table', meaning: 'A table that summarises data by category.' }, { term: 'Chart', meaning: 'A picture of data that answers a question.' }],
    misconceptions: [{ idea: 'A pie chart works for everything.', correction: 'Bar charts usually compare categories more clearly.' }],
    questions: ['What question does this chart answer?', 'Can you explain this total?'],
    sources: [s('Create a PivotTable (Microsoft)', 'https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data', 'Step-by-step in Excel.'), s('Create and use pivot tables (Google Sheets)', 'https://support.google.com/docs/answer/1272900', 'The same in Google Sheets.'), s('Create a chart (Microsoft)', 'https://support.microsoft.com/en-us/excel/get-started/create-a-chart-from-start-to-finish', 'Charts from start to finish.')],
  },
  11: {
    notes: ['An automation is a trigger (something that happens) followed by actions (what to do), sometimes with conditions. Describing a task in this shape, as in the example, is the first step.', 'Good candidates are frequent, rule-based and low-risk. Pick three and estimate time saved per month.'],
    keyTerms: [{ term: 'Trigger', meaning: 'The event that starts an automation.' }, { term: 'Action', meaning: 'A step the automation performs.' }, { term: 'Condition', meaning: 'A rule that decides whether an action runs.' }],
    misconceptions: [{ idea: 'Automate the most complex task first.', correction: 'Start with simple, frequent tasks to learn and save time quickly.' }],
    questions: ['What is the trigger?', 'How much time would this save each month?'],
    sources: [ZAPIER_ZAP, N8N_FIRST, MAKE_HELP],
  },
  12: {
    notes: ['Build the first workflow in the chosen tool (n8n, Zapier or Make), connect the accounts and test with sample data. Check each step’s output before turning it on.', 'Name workflows clearly and note what they do, so colleagues understand them.'],
    keyTerms: [{ term: 'Workflow / Zap / scenario', meaning: 'Names different tools use for an automation.' }, { term: 'Test run', meaning: 'Running the automation with sample data to check it.' }],
    misconceptions: [{ idea: 'If it ran once, it always works.', correction: 'Test with different inputs and check it regularly.' }],
    questions: ['What does each step output?', 'What happens if a field is empty?'],
    sources: [N8N_FIRST, ZAPIER_ZAP, MAKE_HELP],
  },
  13: {
    notes: ['An AI step can classify (urgent or not), summarise or draft a reply inside a workflow. Keep a human check before anything is sent to customers or acted on.', 'Watch what data flows into the AI step and confirm the tool is approved for it.'],
    keyTerms: [{ term: 'Classification', meaning: 'Sorting items into categories.' }, { term: 'Human review', meaning: 'A person checks AI output before it is used.' }],
    misconceptions: [{ idea: 'AI steps are always accurate.', correction: 'They make mistakes; add review for anything important.' }],
    questions: ['Where does a person check the AI’s work?', 'What data goes to the AI?'],
    sources: [s('Integrate AI (n8n docs)', 'https://docs.n8n.io/build/integrate-ai', 'Adding AI steps to n8n workflows.'), ZAPIER_ZAP, MAKE_HELP],
  },
  14: {
    notes: ['Finish three workflows, document each (purpose, trigger, steps, who checks, what to do if it breaks) and present the time saved.'],
    keyTerms: [{ term: 'Documentation', meaning: 'A written explanation of how something works.' }],
    misconceptions: [{ idea: 'Only the builder needs to understand it.', correction: 'Others must be able to fix or pause it when you are away.' }],
    questions: ['What happens if this workflow breaks?', 'How much time does it save?'],
    sources: [N8N_FIRST, ZAPIER_ZAP, MAKE_HELP],
  },
  15: {
    notes: [
      'Three habits for every AI use: follow the workplace rules (approved tools, what data is allowed), protect personal data (data protection laws such as the GDPR and the Nigeria Data Protection Act apply), and check accuracy before relying on output.',
      'Be open about AI use where required, and never let AI make decisions about people without human review.',
    ],
    keyTerms: [{ term: 'Personal data', meaning: 'Information about an identifiable person.' }, { term: 'Data protection law', meaning: 'Rules on collecting and using personal data.' }, { term: 'Disclosure', meaning: 'Saying when AI was used.' }],
    misconceptions: [{ idea: 'Removing names makes data anonymous.', correction: 'Other details can still identify people; remove or generalise them too.' }],
    questions: ['Is this data allowed in this tool?', 'Who checks the output before it is used?'],
    sources: [EU_DP, NDPC, s('AI Risk Management Framework (NIST)', 'https://www.nist.gov/itl/ai-risk-management-framework', 'A widely used framework for managing AI risks at work.')],
  },
  16: {
    notes: ['The team AI plan lists tasks to use AI for, approved tools, rules, checks and expected time savings. Present it with the prompt library and workflows. Next steps: Data Analysis or Digital Professional.'],
    keyTerms: [{ term: 'AI plan', meaning: 'A written plan for how a team will use AI safely.' }],
    misconceptions: [{ idea: 'An AI plan is a one-off.', correction: 'Review it as tools and rules change.' }],
    questions: ['Which change will save your team the most time?', 'What rules must everyone follow?'],
    sources: [s('OECD AI principles', 'https://oecd.ai/en/ai-principles', 'International principles for trustworthy AI.'), s('AI Playbook for the UK Government', 'https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government', 'An example of an organisation-wide AI plan.'), ELEMENTS],
  },
};
