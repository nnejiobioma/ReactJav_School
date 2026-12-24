/**
 * Instructor guide for a 1-on-1 tutoring track. The guides themselves live on
 * the server (src/lib/server/tutoringGuides) and are sent only to instructors
 * and admins by /api/tutoring/guides.
 */

export interface GuideLessonStep {
  /** Minutes this step takes in a one-hour lesson */
  minutes: number;
  activity: string;
}

/** A page an instructor can open to read more, or to share with the learner */
export interface GuideSource {
  label: string;
  url: string;
  /** What the page is and when to use it */
  note: string;
}

/** Study material for one lesson: background reading for the tutor, and where to read more */
export interface GuideLessonStudy {
  /** The lesson's ideas explained in plain words, one paragraph per item */
  notes: string[];
  keyTerms: { term: string; meaning: string }[];
  /** What to say, step by step, while building the lesson's example */
  walkthrough?: string[];
  /** Misunderstandings to listen for, and how to correct them */
  misconceptions: { idea: string; correction: string }[];
  /** Questions to ask during the lesson to check understanding */
  questions?: string[];
  sources: GuideSource[];
}

export interface GuideLesson {
  number: number;
  title: string;
  /** What the learner can do by the end of the lesson */
  goal: string;
  steps: GuideLessonStep[];
  /** A short example to show or build with the learner */
  example?: { language: string; code: string };
  /** A question or task that shows whether the goal was reached */
  check: string;
  homework: string;
  /** Study notes and sources, for tracks that have them */
  study?: GuideLessonStudy;
}

export interface GuideModule {
  /** Matches an item in the track's syllabus */
  title: string;
  lessons: GuideLesson[];
  /** Mistakes learners often make in this module, and how to help */
  commonMistakes: { mistake: string; help: string }[];
}

export interface GuideProject {
  title: string;
  /** When in the track it is built */
  when: string;
  brief: string;
  /** Must-have features for the project to count as finished */
  mustHave: string[];
  /** Extra ideas for learners who finish early */
  stretch: string[];
  rubric: { criterion: string; secure: string; developing: string }[];
}

export interface TutoringGuide {
  trackId: string;
  /** Shown to staff so they know how current the guide is (YYYY-MM-DD) */
  updated: string;
  /** A few sentences for the tutor: who this track is for and where it leads */
  summary: string;
  atAGlance: { label: string; value: string }[];
  beforeFirstLesson: string[];
  /** How to run the first lesson and find the learner's starting level */
  firstLesson: { intro: string; questions: string[]; placement: { ifLearner: string; then: string }[] };
  /** How every one-hour lesson is shaped */
  lessonShape: GuideLessonStep[];
  teachingTips: string[];
  modules: GuideModule[];
  projects: GuideProject[];
  /** How to adjust the pace and style for different learners */
  adapting: { learner: string; advice: string }[];
  certificate: { intro: string; requirements: string[] };
  /** A template the tutor fills in for the learner (and parents, for children) */
  progressReport: { intro: string; headings: string[] };
  safeguarding: string[];
  resources: { label: string; note: string; url?: string }[];
}

/** Summary row for the list of guides */
export interface TutoringGuideListItem {
  trackId: string;
  updated: string;
  lessons: number;
  /** How many lessons have study notes and sources */
  studyLessons: number;
}
