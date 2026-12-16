import { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { verifyFirebaseToken } from '@/lib/firebase/admin';
import { toValidUuid } from '@/lib/utils';
import { UserRole } from '@/types';

/**
 * Server-only identity and privilege checks for API routes.
 *
 * The browser can never be trusted to say who it is or what role it has.
 * Every privileged request must carry proof of identity:
 *   - Firebase users: `Authorization: Bearer <Firebase ID token>`
 *   - Keycloak users: the NextAuth session cookie (sent automatically)
 * The caller's role is then read from the `profiles` table with the
 * service-role key, never from the request body.
 */

export interface Caller {
  uid: string;
  email: string;
  /** Row id in the Supabase `profiles` table, if one exists */
  profileId: string | null;
  role: UserRole;
  /** The caller's full profile row, if one exists */
  profileRow: Record<string, any> | null;
}

const ROLE_RANK: Record<UserRole, number> = {
  student: 0,
  instructor: 1,
  admin: 2,
  super_admin: 3,
};

let serviceClient: SupabaseClient | null = null;

/**
 * Supabase client using the service-role key. Returns null when the key is not
 * configured: there is deliberately no fallback to the public anon key.
 */
export function getSupabaseServiceClient(): SupabaseClient | null {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!rawUrl || !serviceKey) return null;
  if (!serviceClient) {
    const url = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
    serviceClient = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return serviceClient;
}

async function identify(req: NextRequest): Promise<{ uid: string; email: string } | null> {
  // 1. Firebase ID token
  const header = req.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (match) {
    const decoded = await verifyFirebaseToken(match[1].trim());
    if (decoded?.email) {
      return { uid: decoded.uid, email: decoded.email.trim().toLowerCase() };
    }
  }

  // 2. Keycloak via NextAuth session cookie. Only trusted when the signing
  //    secret comes from the environment (a known secret lets anyone forge sessions).
  const secret = process.env.NEXTAUTH_SECRET;
  if (secret) {
    try {
      const token = await getToken({ req, secret });
      const email = typeof token?.email === 'string' ? token.email.trim().toLowerCase() : '';
      if (token && email && !token.error) {
        return { uid: String(token.sub || email), email };
      }
    } catch {
      // invalid or missing session cookie
    }
  }

  return null;
}

/**
 * Resolves the signed-in caller and their role from the database.
 * Returns null for anonymous requests.
 */
export async function getCaller(req: NextRequest): Promise<Caller | null> {
  const identity = await identify(req);
  if (!identity) return null;

  let profileRow: Record<string, any> | null = null;
  const supabase = getSupabaseServiceClient();
  if (supabase) {
    try {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', identity.email)
        .order('updated_at', { ascending: false })
        .limit(1);
      profileRow = data && data.length > 0 ? data[0] : null;
    } catch {
      profileRow = null;
    }
  }

  const dbRole = profileRow?.role as UserRole | undefined;
  return {
    uid: identity.uid,
    email: identity.email,
    profileId: profileRow?.id ?? null,
    role: dbRole && dbRole in ROLE_RANK ? dbRole : 'student',
    profileRow,
  };
}

export function hasRoleAtLeast(caller: Caller | null, role: UserRole): boolean {
  if (!caller) return false;
  return ROLE_RANK[caller.role] >= ROLE_RANK[role];
}

/** True when `userId` (as sent by the client) refers to the caller. */
export function isCallerUserId(caller: Caller, userId: unknown): boolean {
  if (typeof userId !== 'string' || !userId) return false;
  const candidates = new Set<string>([
    caller.uid,
    toValidUuid(caller.uid),
    ...(caller.profileId ? [caller.profileId, toValidUuid(caller.profileId)] : []),
    ...(caller.profileRow?.firebase_uid ? [String(caller.profileRow.firebase_uid)] : []),
  ]);
  return candidates.has(userId) || candidates.has(toValidUuid(userId));
}

/**
 * Profile fields only an admin may set. Anything else a user may change on
 * their own profile. Granting a role, a subscription or tutoring access must
 * go through an admin (or, later, a verified payment webhook).
 */
export const PRIVILEGED_PROFILE_FIELDS = [
  'role',
  'privileges',
  'subscription_status',
  'subscription_plan',
  'payment_reference',
  'payment_date',
  'admin_granted',
  'granted_at',
  'granted_by',
  'rejection_reason',
  'tutoring_enrolled',
] as const;
