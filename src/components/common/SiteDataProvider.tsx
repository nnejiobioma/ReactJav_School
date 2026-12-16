'use client';

import React, { createContext, useContext, useState } from 'react';
import { Course, SiteContentConfig } from '@/types';
import { AcademyTrack } from '@/data/academyTracks';
import { DEFAULT_SITE_CONTENT } from '@/lib/supabase/defaultSiteContent';
import { ACADEMY_TRACKS } from '@/data/academyTracks';
import { LocalDataService } from '@/lib/supabase/client';

/**
 * Public site data the server rendered this page with (site text and academy
 * tracks), shared with every client component. Components start from this so
 * the first paint matches the server HTML: no flash of default or stale text.
 */
interface SiteData {
  siteContent: SiteContentConfig;
  tracks: AcademyTrack[];
}

const SiteDataContext = createContext<SiteData>({
  siteContent: DEFAULT_SITE_CONTENT,
  tracks: ACADEMY_TRACKS,
});

export function useSiteData(): SiteData {
  return useContext(SiteDataContext);
}

export default function SiteDataProvider({
  siteContent,
  tracks,
  children,
}: SiteData & { children: React.ReactNode }) {
  // Runs once, during the first render and before any page effect, so code that
  // reads LocalDataService sees the server's current data.
  useState(() => {
    LocalDataService.primeServerData({ siteContent, tracks });
    return true;
  });

  return <SiteDataContext.Provider value={{ siteContent, tracks }}>{children}</SiteDataContext.Provider>;
}

/**
 * Seeds the cached course catalog with the list the server rendered, for pages
 * that show course cards. Render it above the page's client component.
 */
export function CourseCatalogSeed({ courses, children }: { courses: Course[]; children: React.ReactNode }) {
  useState(() => {
    LocalDataService.primeServerData({ courseCatalog: courses });
    return true;
  });
  return <>{children}</>;
}
