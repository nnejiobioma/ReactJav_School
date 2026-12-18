import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '1-on-1 Tutoring • ReactJav AI Academy',
  description: 'Live online coding lessons with your own tutor, one learner at a time. Tracks for children from age 5, teenagers and adults.',
};

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
