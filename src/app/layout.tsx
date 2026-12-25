import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AdminEditModeBar from '@/components/admin/AdminEditModeBar';
import ServerSyncProvider from '@/components/common/ServerSyncProvider';
import CookieConsentBanner from '@/components/common/CookieConsentBanner';
import PrivacyPolicyPopup from '@/components/auth/PrivacyPolicyPopup';
import SiteDataProvider from '@/components/common/SiteDataProvider';
import { getSmallSiteData } from '@/lib/server/publicData';
import { withSiteContentDefaults } from '@/lib/supabase/defaultSiteContent';
import { SITE_URL } from '@/lib/siteUrl';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Suspense } from 'react';
import FeedbackButton from '@/components/feedback/FeedbackButton';
import CardHoverSound from '@/components/common/CardHoverSound';
import SupportAssistant from '@/components/common/SupportAssistant';
import SiteAnalytics from '@/components/common/SiteAnalytics';

// Self-hosted by Next.js: served from this site, preloaded, and with fallback
// metrics matched so text does not shift when the font loads. Both are
// variable fonts, so one file covers every weight.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

const SITE_DESCRIPTION =
  'Practical AI and Python skills, taught step by step: self-paced courses with final tests and certificates, plus 1-on-1 tutoring for all ages.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ReactJav AI Academy • AI Prompting, Data Annotation & LLM Skill Development',
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'ReactJav AI Academy',
    title: 'ReactJav AI Academy',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReactJav AI Academy',
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  manifest: '/site.webmanifest',
};

// Public pages are rendered on the server from live site data, refreshed at
// most every 60 seconds and immediately when an admin saves.
export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { siteContent, tracks } = await getSmallSiteData();

  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('app-theme') || 'system';
                  var isDark = false;
                  if (saved === 'dark') {
                    isDark = true;
                  } else if (saved === 'system') {
                    isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  }
                  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
          <SiteDataProvider siteContent={withSiteContentDefaults(siteContent)} tracks={tracks}>
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - var(--header-height, 8.75rem))', width: '100%', maxWidth: '100vw', overflowX: 'clip' }}>
            {children}
          </main>
          <Footer />
          <Suspense fallback={null}>
            <FeedbackButton />
          </Suspense>
          <AdminEditModeBar />
          <ServerSyncProvider />
          <CardHoverSound />
          <SupportAssistant />
          <CookieConsentBanner />
          <PrivacyPolicyPopup />
          <SiteAnalytics />
          </SiteDataProvider>
      </body>
    </html>
  );
}
