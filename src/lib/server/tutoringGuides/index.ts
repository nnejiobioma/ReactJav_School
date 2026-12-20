import type { TutoringGuide, TutoringGuideListItem } from '@/types/tutoringGuide';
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

export function listTutoringGuides(): TutoringGuideListItem[] {
  return GUIDES.map((g) => ({
    trackId: g.trackId,
    updated: g.updated,
    lessons: g.modules.reduce((n, m) => n + m.lessons.length, 0),
  }));
}

export function getTutoringGuide(trackId: string): TutoringGuide | null {
  return GUIDES.find((g) => g.trackId === trackId) ?? null;
}
