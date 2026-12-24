import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Build Your Own Track guide (track id
 * build-your-own-track), keyed by lesson number. These lessons are lesson
 * types, so the notes are about teaching methods. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const EEF = 'https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit';

const TOOLKIT = s('Teaching and Learning Toolkit (Education Endowment Foundation)', EEF, 'Summaries of research on what helps learners most, with the size of each effect. Free.');
const FEEDBACK = s('Feedback (EEF Toolkit)', `${EEF}/feedback`, 'What research says about giving feedback that helps learners improve.');
const METACOG = s('Metacognition and self-regulation (EEF Toolkit)', `${EEF}/metacognition-and-self-regulation`, 'Helping learners plan, monitor and evaluate their own learning.');
const LEARNING_SCIENTISTS = s('The Learning Scientists: downloadable materials', 'https://www.learningscientists.org/downloadable-materials', 'Free posters and guides on six proven study strategies, including retrieval practice and spacing.');
const RETRIEVAL = s('Retrieval practice (Cult of Pedagogy)', 'https://www.cultofpedagogy.com/retrieval-practice/', 'Practical guide to using low-stakes recall in lessons.');

export const BUILD_YOUR_OWN_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'A good goal is specific and measurable, with a date: “Pass the Python certification exam in June” or “Build and publish a portfolio website with three projects by March”, not “get better at coding”. SMART is a helpful check: Specific, Measurable, Achievable, Relevant, Time-bound.',
      'Find the learner’s starting level with a short, friendly diagnostic: a few questions or tasks from easy to hard, stopping when they struggle. Ask what they have tried before and what they enjoy.',
      'For children, agree the goal with the parent too, and write it down so everyone shares the same picture of success.',
    ],
    keyTerms: [
      { term: 'SMART goal', meaning: 'A goal that is Specific, Measurable, Achievable, Relevant and Time-bound.' },
      { term: 'Diagnostic', meaning: 'A short check to find the learner’s starting level.' },
      { term: 'Success criteria', meaning: 'How you will both know the goal has been reached.' },
    ],
    misconceptions: [
      { idea: 'A bigger goal is more motivating.', correction: 'An achievable goal with clear milestones keeps learners motivated; huge goals often stall.' },
      { idea: 'The learner’s age or year tells you their level.', correction: 'Always check with a diagnostic; levels vary widely.' },
    ],
    questions: ['How will we know you have reached the goal?', 'What have you already tried?'],
    sources: [s('SMART goals (MindTools)', 'https://www.mindtools.com/a4wo118/smart-goals/', 'Clear guide to writing SMART goals, with examples.'), METACOG, TOOLKIT],
  },
  2: {
    notes: [
      'The plan breaks the goal into milestones, each with a “done when” test and a rough number of lessons. Plan review lessons (e.g. every 6th lesson) and the final presentation from the start.',
      'Choose the lesson type for each part: teaching a new topic, exam or competition practice, project build or review. Share the plan with the learner (and parent) and agree it before starting.',
    ],
    keyTerms: [
      { term: 'Milestone', meaning: 'A checkpoint on the way to the goal, with a clear test.' },
      { term: '“Done when”', meaning: 'The evidence that shows a milestone is complete.' },
      { term: 'Review lesson', meaning: 'A planned lesson to check progress and adjust the plan.' },
    ],
    misconceptions: [{ idea: 'A plan, once made, must be followed exactly.', correction: 'The plan is a guide; review lessons exist to change it when needed.' }],
    questions: ['What will show this milestone is done?', 'Does the timeline fit the deadline?'],
    sources: [s('SMART goals (MindTools)', 'https://www.mindtools.com/a4wo118/smart-goals/', 'Useful for writing milestones too.'), s('Mastery learning (EEF Toolkit)', `${EEF}/mastery-learning`, 'Research on moving on only when a topic is secure.'), TOOLKIT],
  },
  3: {
    notes: [
      'A strong lesson for a new topic: start with quick recall of earlier work, explain one idea with a worked example, guide the learner through a similar task, then let them practise alone, and end with a short check.',
      'Keep explanations short and check understanding often by asking the learner to explain or predict, not just “do you understand?”. Move on only when the idea is secure.',
    ],
    keyTerms: [
      { term: 'Worked example', meaning: 'A problem solved step by step while explaining each step.' },
      { term: 'Guided practice', meaning: 'The learner tries a task with the tutor’s support.' },
      { term: 'Retrieval practice', meaning: 'Recalling information from memory to strengthen it.' },
    ],
    misconceptions: [
      { idea: 'If the learner nods, they understand.', correction: 'Ask them to explain or solve a new example to be sure.' },
      { idea: 'Rereading notes is the best way to learn.', correction: 'Recalling from memory (retrieval) works much better than rereading.' },
    ],
    questions: ['Can you explain this back in your own words?', 'What do you think happens if we change this?'],
    sources: [RETRIEVAL, LEARNING_SCIENTISTS, s('The science of learning (Deans for Impact)', 'https://www.deansforimpact.org/tools-and-resources/the-science-of-learning', 'A short, readable summary of how people learn.')],
  },
  4: {
    notes: [
      'Exam practice uses real past papers under timed conditions, then marks them with the official mark scheme. The learning happens in the review: sort mistakes into “did not know”, “misread the question” and “ran out of time”, and fix the biggest group first.',
      'Teach exam technique: read the command word (describe, explain, compare), match the answer to the marks available, and plan time per question.',
    ],
    keyTerms: [
      { term: 'Past paper', meaning: 'A real exam from a previous year.' },
      { term: 'Mark scheme', meaning: 'The official guide to how answers are marked.' },
      { term: 'Command word', meaning: 'The word that says what to do, such as “explain”.' },
    ],
    misconceptions: [{ idea: 'Doing lots of papers is enough.', correction: 'Reviewing mistakes carefully matters more than the number of papers done.' }],
    questions: ['What does the command word ask you to do?', 'Which kind of mistake was most common?'],
    sources: [
      s('AQA past papers and mark schemes', 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes', 'Free past papers for UK exams such as GCSE Computer Science.'),
      s('OCR past paper finder', 'https://www.ocr.org.uk/qualifications/past-paper-finder/', 'More free past papers and mark schemes.'),
      s('Cambridge International qualifications', 'https://www.cambridgeinternational.org/programmes-and-qualifications/', 'Syllabuses for IGCSE and A Level, widely used outside the UK. Past papers are on the school support site.'),
    ],
  },
  5: {
    notes: [
      'Competition practice: solve competition-style problems against the clock, then review strategy. Teach learners to read all problems first, start with the easiest, and test with small examples before coding.',
      'Good starting competitions: Bebras (logic puzzles, all ages), the British Informatics Olympiad and USACO (programming), and Advent of Code each December. Check entry rules; many need a school or teacher to register.',
    ],
    keyTerms: [
      { term: 'Time limit', meaning: 'The time allowed for a contest or problem.' },
      { term: 'Test case', meaning: 'An example input and the correct output, used to check a solution.' },
      { term: 'Edge case', meaning: 'An unusual input, such as zero or a very large number.' },
    ],
    misconceptions: [{ idea: 'Start with the hardest problem for the most points.', correction: 'Secure the easier problems first, then attempt harder ones.' }],
    questions: ['Which problem looks easiest, and why?', 'What edge cases should we test?'],
    sources: [s('Bebras computational thinking challenge', 'https://www.bebras.org/', 'International logic puzzle challenge for all school ages.'), s('USACO Guide', 'https://usaco.guide/', 'Free, well-organised guide to competitive programming from beginner level.'), s('British Informatics Olympiad', 'https://www.olympiad.org.uk/', 'Past papers and problems for school programmers.')],
  },
  6: {
    notes: [
      'A project build session aims for clear progress on one milestone. Start by agreeing the session’s target, let the learner drive (they type, the tutor guides), and finish by recording what was done and the next step.',
      'Use version control (such as Git and GitHub) for code projects, so work is saved and progress is visible.',
    ],
    keyTerms: [
      { term: 'Session target', meaning: 'What you aim to finish in this lesson.' },
      { term: 'Version control', meaning: 'A system, such as Git, that saves the history of a project.' },
    ],
    misconceptions: [{ idea: 'The tutor should fix problems to save time.', correction: 'Guide with questions; the learner learns most by solving it themselves.' }],
    questions: ['What will be finished by the end of today?', 'What is the next step after this?'],
    sources: [s('Hello World (GitHub Docs)', 'https://docs.github.com/en/get-started/using-github/hello-world', 'A short first guide to repositories and commits.'), s('Trello', 'https://trello.com/', 'Free boards for tracking project tasks.'), METACOG],
  },
  7: {
    notes: [
      'A review lesson compares progress with the plan: which milestones are done, which are behind, and why. Ask the learner to rate their confidence in each topic and check with a few quick questions.',
      'Adjust the plan honestly: move dates, add practice, or change the goal if needed. Share the updated plan with the learner and parent.',
    ],
    keyTerms: [
      { term: 'Progress check', meaning: 'Comparing what has been done with the plan.' },
      { term: 'Confidence rating', meaning: 'The learner scoring how sure they feel about each topic.' },
    ],
    misconceptions: [{ idea: 'Changing the plan means failure.', correction: 'Adjusting the plan is normal and keeps the goal realistic.' }],
    questions: ['Which milestone are you most confident about?', 'What should we change in the plan?'],
    sources: [FEEDBACK, METACOG, TOOLKIT],
  },
  8: {
    notes: [
      'The final presentation shows the finished work and reflects on the goal: what was achieved, what was hard, what the learner would do differently and what comes next. Invite the parent where appropriate.',
      'Help the learner prepare a short structure: goal, what I made or achieved, a demo, what I learned, next steps.',
    ],
    keyTerms: [
      { term: 'Reflection', meaning: 'Thinking about what went well and what to improve.' },
      { term: 'Demo', meaning: 'Showing the work in action.' },
    ],
    misconceptions: [{ idea: 'Only the final product matters.', correction: 'Reflecting on the process helps the learner plan their next goal.' }],
    questions: ['What are you most proud of?', 'What will your next goal be?'],
    sources: [s('Public speaking tips (Toastmasters)', 'https://www.toastmasters.org/resources/public-speaking-tips', 'Short, practical tips for presenting with confidence.'), METACOG, FEEDBACK],
  },
};
