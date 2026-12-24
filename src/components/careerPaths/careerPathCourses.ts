import type { Course } from '@/types';
import type { CareerPath, CareerPathStep } from '@/data/careerPaths';

export type ResolvedStep = CareerPathStep & { info: Course };

/** A path's steps matched to published catalog courses; missing or unpublished ones are left out. */
export function resolveSteps(path: CareerPath, catalog: Course[]): ResolvedStep[] {
  return path.steps.flatMap((step) => {
    const info = catalog.find((c) => c.slug === step.course || c.previous_slugs?.includes(step.course));
    return info && info.is_published !== false ? [{ ...step, info }] : [];
  });
}

/** Total suggested weeks for the required courses, at each course's own pace. */
export const requiredWeeks = (steps: ResolvedStep[]) =>
  steps.filter((s) => !s.optional).reduce((sum, s) => sum + (s.info.duration_weeks || 0), 0);

export const lessonCount = (c: Course) => (c.sections || []).reduce((n, s) => n + (s.lessons?.length || 0), 0);
