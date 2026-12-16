import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy • ReactJav AI Academy',
  description: 'How ReactJav AI Academy uses cookies and similar technologies, and how to manage them.',
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
