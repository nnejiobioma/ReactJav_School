import type { Metadata } from 'next';
import { SOCIAL_PREVIEW_IMAGE } from '@/lib/siteUrl';

const description = 'ReactJav AI Academy teaches people how AI works, how to use it well and how to build with it, from no-code beginnings to Python and AI-powered apps.';

export const metadata: Metadata = {
  title: 'About ReactJav • ReactJav AI Academy',
  description,
  openGraph: {
    title: 'About ReactJav AI Academy',
    description,
    url: 'https://www.reactjav.com/about',
    siteName: 'ReactJav AI Academy',
    locale: 'en_GB',
    type: 'website',
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: 'About ReactJav AI Academy', description },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
