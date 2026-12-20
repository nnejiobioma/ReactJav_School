import { NextRequest } from 'next/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { toValidUuid } from '@/lib/utils';
import { UserRole } from '@/types';
import { isDisposableEmail } from '@/lib/accountRules';

/**
 * Server-only identity and privilege checks for API routes.
 *
 * The browser can never be trusted to say who it is or what role it has.
 * Every privileged request must carry proof of identity:
 *   - Firebase users: `Authorization: Bearer <Firebase ID token>`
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

// Google's public keys for Firebase ID tokens (cached and refreshed by jose).
// Verifying with these instead of firebase-admin keeps this route free of
// firebase-admin, which fails to load in Vercel's Turbopack function bundles.
const FIREBASE_JWKS = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
);

/**
 * Verifies a Firebase ID token as documented at
 * https://firebase.google.com/docs/auth/admin/verify-id-tokens#verify_id_tokens_using_a_third-party_jwt_library
 * (RS256 signature from Google's keys, audience = project id,
 * issuer = securetoken.google.com/<project id>, not expired, non-empty subject).
 */
interface Identity {
  uid: string;
  email: string;
  /** The person has clicked the link in the confirmation email (Google accounts always have) */
  emailVerified: boolean;
}

async function verifyFirebaseIdToken(idToken: string): Promise<Identity | null> {
  // Tokens are issued for the project the browser signs in to
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_ADMIN_PROJECT_ID;
  if (!projectId) return null;
  try {
    const { payload } = await jwtVerify(idToken, FIREBASE_JWKS, {
      algorithms: ['RS256'],
      audience: projectId,
      issuer: `https://securetoken.google.com/${projectId}`,
    });
    const uid = typeof payload.sub === 'string' ? payload.sub : '';
    const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
    const authTime = typeof payload.auth_time === 'number' ? payload.auth_time : NaN;
    if (!uid || !email || !(authTime <= Date.now() / 1000 + 60)) return null;
    return { uid, email, emailVerified: payload.email_verified === true };
  } catch {
    return null;
  }
}

async function identify(req: NextRequest): Promise<Identity | null> {
  // 1. Firebase ID token
  const header = req.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (match) {
    const verified = await verifyFirebaseIdToken(match[1].trim());
    if (verified) return verified;
  }

  return null;
}

/**
 * Resolves the signed-in caller and their role from the database.
 * Returns null for anonymous requests, and for accounts whose email address
 * is not confirmed yet (or is a throwaway inbox): until then nobody may act
 * as the owner of that address. Staff are the exception, but only on the
 * sign-in account already linked to their staff profile, so a new account
 * made with a staff member's address never gets their role.
 */
export async function getCaller(req: NextRequest): Promise<Caller | null> {
  const identity = await identify(req);
  if (!identity) return null;

  let profileRow: Record<string, any> | null = null;
  const supabase = getSupabaseServiceClient();
  if (supabase) {
    try {
      // Every row is for this verified email, so the one with the highest role
      // is the caller's (a duplicate student row must not hide an admin row)
      const rows = await findProfileRowsByEmail(supabase, identity.email);
      profileRow =
        rows.sort(
          (a, b) =>
            (ROLE_RANK[b.role as UserRole] ?? -1) - (ROLE_RANK[a.role as UserRole] ?? -1) ||
            String(b.updated_at || '').localeCompare(String(a.updated_at || ''))
        )[0] || null;
    } catch {
      profileRow = null;
    }
  }

  const dbRole = profileRow?.role as UserRole | undefined;
  if (!identity.emailVerified || isDisposableEmail(identity.email)) {
    const isStaff = !!dbRole && dbRole in ROLE_RANK && ROLE_RANK[dbRole] >= ROLE_RANK.instructor;
    const linkedAccount =
      !!profileRow && (String(profileRow.firebase_uid || '') === identity.uid ||
        String(profileRow.id || '') === identity.uid ||
        String(profileRow.id || '') === toValidUuid(identity.uid));
    if (!isStaff || !linkedAccount) return null;
  }
  return {
    uid: identity.uid,
    email: identity.email,
    profileId: profileRow?.id ?? null,
    role: dbRole && dbRole in ROLE_RANK ? dbRole : 'student',
    profileRow,
  };
}

/**
 * Profile rows whose email is `email`, ignoring letter case (an address
 * typed as Name@Example.com once is still the same person). LIKE wildcards
 * are escaped and the result is checked exactly, so no other address matches.
 */
export async function findProfileRowsByEmail(
  supabase: SupabaseClient,
  email: string
): Promise<Record<string, any>[]> {
  const clean = (email || '').trim().toLowerCase();
  if (!clean) return [];
  const pattern = clean.replace(/[\\%_]/g, (c) => `\\${c}`);
  const { data, error } = await supabase.from('profiles').select('*').ilike('email', pattern).limit(20);
  if (error || !data) return [];
  return data.filter((row) => String(row.email || '').trim().toLowerCase() === clean);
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
