import { createClient as createSupabaseClient, SupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig, isSupabaseConfigured } from './client';

/**
 * Browser Supabase client (public anon key only). Kept in its own file so the
 * Supabase SDK is downloaded only by code that imports this module, not by
 * every page that uses LocalDataService.
 */
let clientInstance: SupabaseClient | null = null;

export const createClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) return null;
  if (!clientInstance) {
    const { url, anonKey } = getSupabasePublicConfig();
    clientInstance = createSupabaseClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: 'reactjav_sb_isolated',
      },
      global: {
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
      },
    });
  }
  return clientInstance;
};
