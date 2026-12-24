import type { GuideLessonStudy, TutoringGuide, TutoringGuideListItem } from '@/types/tutoringGuide';
import { AI_FOR_YOUR_JOB_GUIDE } from './aiForYourJob';
import { AI_YOUNG_CREATORS_GUIDE } from './aiYoungCreators';
import { APP_DEVELOPMENT_GUIDE } from './appDevelopment';
import { APPLIED_AI_ENGINEERING_GUIDE } from './appliedAiEngineering';
import { BUILD_YOUR_OWN_GUIDE } from './buildYourOwn';
import { COMPUTATIONAL_LOGIC_GUIDE } from './computationalLogic';
import { DATA_ANALYSIS_GUIDE } from './dataAnalysis';
import { DIGITAL_DESIGN_GUIDE } from './digitalDesign';
import { DIGITAL_PROFESSIONAL_GUIDE } from './digitalProfessional';
import { GAME_DEVELOPMENT_GUIDE } from './gameDevelopment';
import { JUNIOR_DEV_GUIDE } from './juniorDev';
import { PYTHON_ENGINEERING_GUIDE } from './pythonEngineering';
import { ROBOTICS_ELECTRONICS_GUIDE } from './roboticsElectronics';
import { WEB_ARCHITECTURE_GUIDE } from './webArchitecture';
import { PYTHON_ENGINEERING_STUDY } from './study/pythonEngineering';
import { JUNIOR_DEV_STUDY } from './study/juniorDev';
import { COMPUTATIONAL_LOGIC_STUDY } from './study/computationalLogic';
import { AI_YOUNG_CREATORS_STUDY } from './study/aiYoungCreators';
import { GAME_DEVELOPMENT_STUDY } from './study/gameDevelopment';
import { ROBOTICS_ELECTRONICS_STUDY } from './study/roboticsElectronics';
import { BUILD_YOUR_OWN_STUDY } from './study/buildYourOwn';
import { WEB_ARCHITECTURE_STUDY } from './study/webArchitecture';
import { APPLIED_AI_ENGINEERING_STUDY } from './study/appliedAiEngineering';
import { AI_FOR_YOUR_JOB_STUDY } from './study/aiForYourJob';
import { DATA_ANALYSIS_STUDY } from './study/dataAnalysis';
import { APP_DEVELOPMENT_STUDY } from './study/appDevelopment';
import { DIGITAL_PROFESSIONAL_STUDY } from './study/digitalProfessional';
import { DIGITAL_DESIGN_STUDY } from './study/digitalDesign';

/**
 * Instructor guides for the 1-on-1 tutoring tracks. Server only: import this
 * from API routes, never from a client component, so the guides are not
 * bundled into pages students can download. /api/tutoring/guides sends them
 * to instructors and admins.
 */
const GUIDES: TutoringGuide[] = [
  JUNIOR_DEV_GUIDE,
  COMPUTATIONAL_LOGIC_GUIDE,
  PYTHON_ENGINEERING_GUIDE,
  AI_YOUNG_CREATORS_GUIDE,
  GAME_DEVELOPMENT_GUIDE,
  ROBOTICS_ELECTRONICS_GUIDE,
  BUILD_YOUR_OWN_GUIDE,
  WEB_ARCHITECTURE_GUIDE,
  APPLIED_AI_ENGINEERING_GUIDE,
  AI_FOR_YOUR_JOB_GUIDE,
  DATA_ANALYSIS_GUIDE,
  APP_DEVELOPMENT_GUIDE,
  DIGITAL_PROFESSIONAL_GUIDE,
  DIGITAL_DESIGN_GUIDE,
];

/** Study notes and sources for each lesson, by track id and lesson number (kept in ./study) */
const STUDY: Record<string, Record<number, GuideLessonStudy>> = {
  'python-engineering': PYTHON_ENGINEERING_STUDY,
  'junior-dev-track': JUNIOR_DEV_STUDY,
  'computational-logic': COMPUTATIONAL_LOGIC_STUDY,
  'ai-young-creators': AI_YOUNG_CREATORS_STUDY,
  'game-development': GAME_DEVELOPMENT_STUDY,
  'robotics-electronics': ROBOTICS_ELECTRONICS_STUDY,
  'build-your-own-track': BUILD_YOUR_OWN_STUDY,
  'web-architecture': WEB_ARCHITECTURE_STUDY,
  'applied-ai-engineering': APPLIED_AI_ENGINEERING_STUDY,
  'ai-for-your-job': AI_FOR_YOUR_JOB_STUDY,
  'data-analysis': DATA_ANALYSIS_STUDY,
  'app-development': APP_DEVELOPMENT_STUDY,
  'digital-professional': DIGITAL_PROFESSIONAL_STUDY,
  'digital-design': DIGITAL_DESIGN_STUDY,
};

/** A guide with each lesson's study notes attached */
function withStudy(guide: TutoringGuide): TutoringGuide {
  const study = STUDY[guide.trackId];
  if (!study) return guide;
  return {
    ...guide,
    modules: guide.modules.map((m) => ({
      ...m,
      lessons: m.lessons.map((l) => (study[l.number] ? { ...l, study: study[l.number] } : l)),
    })),
  };
}

export function listTutoringGuides(): TutoringGuideListItem[] {
  return GUIDES.map((g) => {
    const lessons = g.modules.flatMap((m) => m.lessons);
    const study = STUDY[g.trackId] || {};
    return {
      trackId: g.trackId,
      updated: g.updated,
      lessons: lessons.length,
      studyLessons: lessons.filter((l) => !!study[l.number]).length,
    };
  });
}

export function getTutoringGuide(trackId: string): TutoringGuide | null {
  const guide = GUIDES.find((g) => g.trackId === trackId);
  return guide ? withStudy(guide) : null;
}
