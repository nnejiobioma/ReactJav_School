import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service • ReactJav AI Academy',
  description: 'The terms that apply when you use ReactJav AI Academy and its courses.',
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
