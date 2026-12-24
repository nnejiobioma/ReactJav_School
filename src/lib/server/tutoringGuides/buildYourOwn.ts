import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, lesson, progressReport } from './shared';

/** Instructor guide: Build Your Own Track (track id build-your-own-track). Staff only. */
export const BUILD_YOUR_OWN_GUIDE: TutoringGuide = {
  trackId: 'build-your-own-track',
  updated: '2026-12-24',
  summary:
    'Build Your Own Track is a plan made for one learner: school work, an exam, a competition or a project of their own, at any age. There is no fixed syllabus, so this guide gives you a method instead: a goal-setting first lesson, a written plan with milestones, and eight lesson types you repeat and combine as the plan needs. Use the other track guides for content: most custom plans borrow lessons from one or two of them.',
  atAGlance: [
    { label: 'Length', value: 'Flexible: usually 8–30 lessons, 1 to 3 a week' },
    { label: 'Learners', value: 'All ages' },
    { label: 'Tools', value: 'Whatever the goal needs; borrow from the matching track guides' },
    { label: 'Projects', value: 'The learner’s own project, a competition portfolio or exam practice record, and a final presentation' },
    { label: 'Key document', value: 'The written plan, agreed in lesson 2 and reviewed every 4–6 lessons' },
  ],
  beforeFirstLesson: [
    'Read the request carefully: the goal, the deadline (exam or competition date), the learner’s age and experience.',
    'If there is an exam or competition, find the official specification, rules and past papers before the first lesson.',
    'Look through the track guides closest to the goal and note lessons you can reuse.',
    'For learners under 18, agree with the parent or guardian how progress will be reported.',
    'Prepare a blank plan document (template in lesson 2) to fill in together.',
  ],
  firstLesson: {
    intro: 'The first lesson is a goal-setting conversation plus a short skills check. Leave with a clear, measurable goal and enough information to write the plan.',
    questions: [
      'What do you want to achieve, and by when?',
      'Why does it matter to you? (Grades, a competition, a job, curiosity?)',
      'What have you already tried or learned?',
      'What would “success” look like at the end?',
      'How much time can you practise between lessons?',
    ],
    placement: [
      { ifLearner: 'has a fixed deadline (exam or competition)', then: 'Work backwards from the date. Plan for practice under real conditions in the last third of the lessons.' },
      { ifLearner: 'has a project idea', then: 'Cut the idea to a first version that can be finished, and plan milestones for each part.' },
      { ifLearner: 'is unsure what they want', then: 'Use lesson 1 to try 2 or 3 short taster activities, then suggest a standard track or a mix.' },
    ],
  },
  lessonShape: [
    { minutes: 5, activity: 'Check-in: progress since last lesson and today’s milestone.' },
    { minutes: 15, activity: 'Teach or review: the new idea, skill or exam topic.' },
    { minutes: 25, activity: 'Practice or build: the learner works on the plan’s task with your coaching.' },
    { minutes: 10, activity: 'Check: a question, a timed task or a demo that shows progress.' },
    { minutes: 5, activity: 'Wrap-up: update the plan, set homework and note progress.' },
  ],
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Keep the plan visible and update it every lesson. It is the learner’s map.',
    'Agree on what “done” means for every milestone before starting it.',
    'Mix lesson types: a run of only teaching or only practice loses momentum.',
    'Say early and kindly if a goal is not realistic in the time, and agree on a smaller one.',
  ],
  modules: [
    {
      title: 'A first chat about your goals',
      lessons: [
        lesson(1, 'Goal-setting lesson', 'Agree a clear, measurable goal and find the learner’s starting level.', [
          [10, 'Get to know the learner.'],
          [20, 'Goal conversation using the first-lesson questions; write the goal in one sentence with a date.'],
          [20, 'Skills check: a short task or past-paper question related to the goal.'],
          [5, 'Agree how often to meet and how much practice to do between lessons.'],
          [5, 'Wrap-up: explain what the plan will look like.'],
        ], 'The goal is specific, measurable and has a date.', 'List everything you already know about the topic, and anything that worries you.'),
      ],
      commonMistakes: [
        { mistake: 'A vague goal (“get better at coding”)', help: 'Ask: “How will we know you got there?” until it is measurable.' },
        { mistake: 'Skipping the skills check', help: 'A 20-minute task saves weeks of teaching the wrong level.' },
      ],
    },
    {
      title: 'A plan with clear milestones',
      lessons: [
        lesson(2, 'Planning lesson', 'Write and agree the plan with milestones, dates and lesson types.', [
          [5, 'Read the homework list together.'],
          [25, 'Write the plan: the goal, 3–6 milestones, the lesson types for each and the dates. Include review lessons every 4–6 lessons.'],
          [15, 'Share the plan with the learner (and parent) and adjust it.'],
          [10, 'Start the first milestone with a small task.'],
          [5, 'Wrap-up: save the plan in the shared folder.'],
        ], 'The learner can explain the plan and the next milestone.', 'Do the first practice task in the plan.',
        'Goal: …  (by: date)\nMilestone 1: …  done when: …  lessons: 3–5\nMilestone 2: …  done when: …  lessons: 6–9\n…\nReview lessons: 6, 12, 18\nFinal presentation: lesson …'),
      ],
      commonMistakes: [
        { mistake: 'Too many milestones', help: '3 to 6 is enough. Each should take a few lessons.' },
        { mistake: 'No time left for practice before an exam', help: 'Reserve at least the last third for practice and review.' },
      ],
    },
    {
      title: 'Help with your exam, competition or project',
      lessons: [
        lesson(3, 'Lesson type: teaching a new topic', 'Teach one new idea and practise it until it is secure.', [
          [5, 'Check-in.'],
          [15, 'Teach the idea with a short example (borrow from the matching track guide).'],
          [25, 'Practice tasks at rising difficulty.'],
          [10, 'Check task without help.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner solves a new task on the topic without help.', 'Three practice tasks on the topic.'),
        lesson(4, 'Lesson type: exam practice', 'Practise exam questions under timed conditions and learn from the marking.', [
          [5, 'Check-in and choose the paper or questions.'],
          [25, 'Timed questions under exam conditions.'],
          [20, 'Mark together with the official mark scheme; find the pattern in lost marks.'],
          [5, 'Pick one weakness to teach next.'],
          [5, 'Wrap-up and homework.'],
        ], 'Track scores over time in the plan.', 'Correct the mistakes and redo one question.'),
        lesson(5, 'Lesson type: competition practice', 'Solve competition-style problems against the clock and review strategy.', [
          [5, 'Check-in.'],
          [10, 'One technique or strategy (reading the problem, testing edge cases, time management).'],
          [30, 'Timed problems at competition level.'],
          [10, 'Review solutions and compare approaches.'],
          [5, 'Wrap-up and homework.'],
        ], 'Problems solved in time, recorded in the plan.', 'Two practice problems from past contests.'),
        lesson(6, 'Lesson type: project build session', 'Make clear progress on a project milestone.', [
          [5, 'Check-in: agree today’s target.'],
          [40, 'The learner builds; you coach, and teach small ideas when needed.'],
          [10, 'Demo what was built today.'],
          [5, 'Update the plan and homework.'],
        ], 'The milestone is closer, and the demo works.', 'One small, finishable part of the project.'),
      ],
      commonMistakes: [
        { mistake: 'Teaching too much and practising too little', help: 'Aim for at least half of each lesson as learner practice.' },
        { mistake: 'Practising only strengths', help: 'Use marked practice to find and target weak spots.' },
        { mistake: 'Doing the project for the learner', help: 'Hints and small examples only; the work stays theirs.' },
      ],
    },
    {
      title: 'Regular feedback from your tutor',
      lessons: [
        lesson(7, 'Lesson type: review and adjust', 'Review progress against the plan and change the plan if needed.', [
          [5, 'Check-in.'],
          [15, 'Go through each milestone: done, on track or behind.'],
          [20, 'A mixed review task covering everything so far.'],
          [15, 'Update the plan together: dates, milestones and focus.'],
          [5, 'Wrap-up: send the progress report.'],
        ], 'The plan is up to date and the learner agrees with it.', 'One focus task from the review.'),
      ],
      commonMistakes: [
        { mistake: 'Never changing the plan', help: 'Plans should change when progress or goals change. Record why.' },
        { mistake: 'Only reporting what went well', help: 'Be kind and honest; name one clear next step.' },
      ],
    },
    {
      title: 'A finished project you can show others',
      lessons: [
        lesson(8, 'Lesson type: final presentation', 'Present the finished work and reflect on the goal.', [
          [5, 'Check-in and set up.'],
          [20, 'The learner presents the project, portfolio or exam progress.'],
          [15, 'Reflect: what worked, what was hard, how close to the goal.'],
          [15, 'Certificate check and next steps (another custom plan or a standard track).'],
          [5, 'Goodbye.'],
        ], 'The goal is met, or the gap and next steps are clear.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'No audience', help: 'Invite a parent or friend, or record it for the portfolio.' },
        { mistake: 'Skipping reflection', help: 'Reflection is what turns the project into learning.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Your own project idea',
      when: 'Across the plan',
      brief: 'A project of the learner’s choice, cut to a first version that can be finished in the time.',
      mustHave: ['Agreed scope and “done” definition', 'Milestones in the plan', 'A working, finished first version', 'Presented in the final lesson'],
      stretch: ['A second version with feedback', 'Published or shared online (with parent approval for under-18s)'],
      rubric: [
        { criterion: 'Finished', secure: 'Meets the agreed “done” definition.', developing: 'Parts unfinished.' },
        { criterion: 'Ownership', secure: 'Clearly the learner’s own work.', developing: 'Relied heavily on the tutor.' },
        { criterion: 'Reflection', secure: 'Explains choices and lessons learned.', developing: 'Describes only what it does.' },
      ],
    },
    {
      title: 'A competition portfolio (or exam practice record)',
      when: 'Across the plan',
      brief: 'A record of practice problems or past papers with scores, corrections and techniques learned.',
      mustHave: ['Dated practice with scores', 'Corrections for mistakes', 'A list of techniques and weak spots'],
      stretch: ['A personal cheat sheet', 'Mock exam or contest under full conditions'],
      rubric: [
        { criterion: 'Progress', secure: 'Clear improvement over time.', developing: 'No clear trend.' },
        { criterion: 'Learning from mistakes', secure: 'Corrections done and understood.', developing: 'Mistakes not revisited.' },
      ],
    },
    {
      title: 'A final presentation',
      when: 'Final lesson',
      brief: 'A short presentation of what was achieved, how and what comes next.',
      mustHave: ['Shows the work', 'Compares the result with the goal', 'Names next steps'],
      stretch: ['Presented to an audience', 'Recorded for a portfolio'],
      rubric: [
        { criterion: 'Clarity', secure: 'Clear and well organised.', developing: 'Hard to follow.' },
        { criterion: 'Honesty', secure: 'Fair view of strengths and gaps.', developing: 'Avoids gaps.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Young children', advice: 'Short goals and plans with pictures; use the Junior Dev and Logic guides for content.' },
    { learner: 'Exam candidates', advice: 'Follow the official specification closely and practise with real past papers and mark schemes.' },
    { learner: 'Competition learners', advice: 'Timed practice, strategy and review; plan for contest rules and allowed tools.' },
    { learner: 'Adults with a work goal', advice: 'Use their real tasks and data, and borrow from AI for Your Job or Data & Analysis.' },
  ],
  certificate: {
    intro: 'A custom plan earns the certificate when the learner meets the goal agreed in the plan, or the agreed finishing standard if the goal changed.',
    requirements: [
      'Attended most planned lessons (or caught up)',
      'Met the milestones in the written plan',
      'Finished the project, portfolio or practice record',
      'Gave the final presentation',
    ],
  },
  progressReport: progressReport('after each review lesson (every 4–6 lessons) and at the end', true),
  safeguarding: [
    ...CHILD_SAFEGUARDING,
    'For exams and competitions, help the learner learn, never do assessed work for them. Follow the exam board’s or competition’s rules on outside help.',
  ],
  resources: [
    { label: 'Other track guides', note: 'Reuse lessons from the closest standard track' },
    { label: 'Exam board specifications and past papers', note: 'Always use the official versions for exam goals' },
    { label: 'Competition sites', note: 'Past problems and rules (for example national computing Olympiads, Bebras)' },
  ],
};
