import type { Metadata } from 'next';
import { SOCIAL_PREVIEW_IMAGE } from '@/lib/siteUrl';

const description = 'Questions about courses, passes, tutoring or your account? Email ReactJav AI Academy or send us a WhatsApp message.';

export const metadata: Metadata = {
  title: 'Contact Us • ReactJav AI Academy',
  description,
  openGraph: {
    title: 'Contact ReactJav AI Academy',
    description,
    url: 'https://www.reactjav.com/contact',
    siteName: 'ReactJav AI Academy',
    locale: 'en_GB',
    type: 'website',
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: 'Contact ReactJav AI Academy', description },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
