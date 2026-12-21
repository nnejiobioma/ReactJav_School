'use client';

import { useCallback, useEffect, useState } from 'react';
import type { IntranetAccessRequest, Profile } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { useSiteData } from '@/components/common/SiteDataProvider';
import { daysLeft, withFreePassDefaults, type FreePassClosedReason, type FreePassOffer } from '@/lib/freePass';

export interface FreePassStatus {
  open: boolean;
  closed_reason: FreePassClosedReason | null;
  claimed: number;
  /** Passes left, or null when there is no limit */
  left: number | null;
}

// One request for the offer status shared by every component on the page (top strip, banner, claim page)
let statusRequest: { at: number; promise: Promise<FreePassStatus | null> } | null = null;

function fetchStatus(force = false): Promise<FreePassStatus | null> {
  if (!force && statusRequest && Date.now() - statusRequest.at < 30_000) return statusRequest.promise;
  const promise = fetch('/api/admin/persist?scope=freePass', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((body) =>
      body && typeof body.open === 'boolean'
        ? { open: body.open, closed_reason: body.closed_reason ?? null, claimed: Number(body.claimed) || 0, left: body.left ?? null }
        : null
    )
    .catch(() => null);
  statusRequest = { at: Date.now(), promise };
  return promise;
}

/**
 * The free pass offer and where the visitor stands with it. Before the page has
 * loaded in the browser it reflects only the offer settings, so the server HTML
 * and the first browser render agree.
 */
export function useFreePass() {
  const { siteContent } = useSiteData();
  const [offer, setOffer] = useState<FreePassOffer>(() => withFreePassDefaults(siteContent.free_pass));
  const [status, setStatus] = useState<FreePassStatus | null>(null);
  const [user, setUser] = useState<Profile | null>(null);
  const [claim, setClaim] = useState<IntranetAccessRequest | null>(null);
  const [mounted, setMounted] = useState(false);

  const readLocal = useCallback(() => {
    const u = LocalDataService.getCurrentUser();
    const signedIn = !!u && u.id !== 'guest';
    setUser(signedIn ? u : null);
    setClaim(signedIn ? LocalDataService.getFreePassClaim(u) : null);
    setOffer(withFreePassDefaults(LocalDataService.getSiteContent().free_pass));
  }, []);

  const refresh = useCallback(async () => {
    readLocal();
    setStatus(await fetchStatus(true));
  }, [readLocal]);

  useEffect(() => {
    setMounted(true);
    readLocal();
    let alive = true;
    fetchStatus().then((s) => alive && setStatus(s));
    window.addEventListener('storage', readLocal);
    window.addEventListener('reactjav-site-content-updated', readLocal);
    return () => {
      alive = false;
      window.removeEventListener('storage', readLocal);
      window.removeEventListener('reactjav-site-content-updated', readLocal);
    };
  }, [readLocal]);

  // Until the live status arrives, go by the settings: switched on and before the last day
  const open = status ? status.open && offer.enabled : offer.enabled && Date.now() <= Date.parse(offer.claim_until);
  const isStaff = !!user && user.role !== 'student';
  const activeFree = !!claim && LocalDataService.isLiveApproval(claim);
  const activePass = user ? LocalDataService.getActivePass(user) : null;

  return {
    offer,
    status,
    open,
    mounted,
    user,
    signedIn: !!user,
    isStaff,
    /** The visitor's free pass, if they ever claimed one */
    claim,
    /** Their free pass is still running */
    activeFree,
    /** Days left on their free pass */
    freeDaysLeft: claim?.expires_at ? daysLeft(claim.expires_at) : 0,
    /** Any current pass, free or paid */
    activePass,
    /** They could claim a free pass now: offer open, not staff, never claimed */
    canClaim: open && !isStaff && !claim,
    refresh,
  };
}
