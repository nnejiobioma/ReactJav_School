'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { GA_MEASUREMENT_ID, hasAnalyticsConsent, trackEvent } from '@/lib/analytics';

/**
 * Loads Vercel Web Analytics for everyone and Google Analytics only for visitors
 * who accepted cookies, and reports clicks on elements marked with data-track.
 */
export default function SiteAnalytics() {
  const [gaAllowed, setGaAllowed] = useState(false);

  useEffect(() => {
    const check = () => setGaAllowed(Boolean(GA_MEASUREMENT_ID) && hasAnalyticsConsent());
    check();
    window.addEventListener('cookie_consent_updated', check);
    return () => window.removeEventListener('cookie_consent_updated', check);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const el = target?.closest?.('[data-track]') as HTMLElement | null;
      if (!el) return;
      trackEvent(el.dataset.track || '', { label: el.dataset.trackLabel, place: el.dataset.trackPlace });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return (
    <>
      <Analytics />
      {gaAllowed && GA_MEASUREMENT_ID && (
        <>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
    </>
  );
}
