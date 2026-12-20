import type { GuideLesson, GuideLessonStep, TutoringGuide } from '@/types/tutoringGuide';

/** Building blocks shared by the instructor guides. Server only, like the guides. */

/** A lesson from compact parts: steps are [minutes, activity] pairs. */
export function lesson(
  number: number,
  title: string,
  goal: string,
  steps: [number, string][],
  check: string,
  homework: string,
  example?: string,
  language = 'text'
): GuideLesson {
  return {
    number,
    title,
    goal,
    steps: steps.map(([minutes, activity]) => ({ minutes, activity })),
    ...(example ? { example: { language, code: example } } : {}),
    check,
    homework,
  };
}

/** The usual shape of a one-hour lesson */
export const STANDARD_LESSON_SHAPE: GuideLessonStep[] = [
  { minutes: 5, activity: 'Warm-up: go over the homework, or a quick question about last lesson.' },
  { minutes: 15, activity: 'New idea: show it with a short example and talk it through. The learner does the work; you guide.' },
  { minutes: 25, activity: 'Practice: the learner solves tasks on their own while you watch and give hints, not answers.' },
  { minutes: 10, activity: 'Check: the learner explains the idea back to you or solves the check task.' },
  { minutes: 5, activity: 'Wrap-up: set the homework and note progress in your lesson log.' },
];

/** Tips that apply to every track; each guide adds its own */
export const GENERAL_TEACHING_TIPS: string[] = [
  'Let the learner do the work on their own device. Doing it themselves is how it sticks, even if it is slower.',
  'Ask before you tell: “What do you think will happen?” Predicting first builds understanding.',
  'Give hints in steps: first a question, then a pointer, and only then the answer.',
  'End every lesson with something that works or is finished, even if it is small.',
  'Keep a short log after each lesson: what was covered, how it went and what to do next. It makes progress reports easy.',
];

/** Safeguarding for tracks where some or all learners are under 18 */
export const CHILD_SAFEGUARDING: string[] = [
  'Hold lessons only through the agreed lesson link, never on private messaging apps. Let a parent or guardian know they are welcome to be nearby or drop in.',
  'Do not ask for or store personal information beyond what the lesson needs. Never ask a learner to share passwords; they type their own, off screen.',
  'Any account a child needs (for example on a website or app) is created or approved by a parent or guardian, following the site’s age rules.',
  'Only use websites, videos and tools suitable for the learner’s age. Check every link before sharing it.',
  'If anything worries you about a learner’s safety or wellbeing, stop the topic calmly and report it to a ReactJav admin the same day.',
];

/** Safeguarding for adult tracks */
export const ADULT_SAFEGUARDING: string[] = [
  'Hold lessons through the agreed lesson link, and keep messages professional and on ReactJav channels.',
  'Never ask for passwords or access to the learner’s accounts; they type their own, off screen, and share only what they choose.',
  'Learners often bring real work. Do not keep copies of their files or data after the lesson, and remind them not to share anything their employer or clients would not allow.',
  'If a learner under 18 joins an adult track, follow the child safeguarding rules as well, including the age rules of every tool used.',
  'If anything worries you about a learner’s safety or wellbeing, report it to a ReactJav admin the same day.',
];

/** The standard progress-report template */
export function progressReport(after: string, forChildren: boolean): TutoringGuide['progressReport'] {
  return {
    intro: `Send a short progress report ${after}.${forChildren ? ' Send it to the parent or guardian too.' : ''} Keep it short, kind and specific.`,
    headings: [
      'Lessons attended this period',
      'What we covered',
      'What the learner did well (give one specific example)',
      'What to work on next',
      'Project progress',
      ...(forChildren ? ['How parents can help'] : ['Suggested practice before the next lessons']),
    ],
  };
}
