import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog • ReactJav AI Academy',
  description: 'Guides, insights and news on AI, software engineering and building a tech career, from the ReactJav AI Academy team.',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
