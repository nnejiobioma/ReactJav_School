import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ReactJav Academy • Programmes, Tracks & Tutoring',
  description: 'Explore ReactJav AI Academy programmes and learning tracks, with mentorship, live tutoring and career-focused outcomes.',
};

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
