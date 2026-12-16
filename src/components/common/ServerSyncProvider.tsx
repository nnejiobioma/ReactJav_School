'use client';

import { useEffect } from 'react';
import { LocalDataService } from '@/lib/supabase/client';

const RESYNC_AFTER_MS = 60_000;

/**
 * ServerSyncProvider mounts once globally in RootLayout.
 * On mount it copies server data (site content, courses, tracks, and for a
 * signed-in user their profile and enrolment decisions) into the browser.
 * It syncs again when the tab comes back into view, at most once a minute,
 * so a student who keeps the site open still sees a new approval.
 */
export default function ServerSyncProvider() {
  useEffect(() => {
    let lastSync = Date.now();
    LocalDataService.syncFromServer();

    const onVisible = () => {
      if (document.visibilityState !== 'visible' || Date.now() - lastSync < RESYNC_AFTER_MS) return;
      lastSync = Date.now();
      LocalDataService.syncFromServer();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  return null;
}
