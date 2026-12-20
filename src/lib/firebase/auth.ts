import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updatePassword,
  updateProfile,
  onAuthStateChanged,
  confirmPasswordReset,
  verifyPasswordResetCode,
  reauthenticateWithCredential,
  EmailAuthProvider,
  sendEmailVerification,
  reload,
  User as FirebaseUser
} from 'firebase/auth';
import { auth, googleProvider, githubProvider, isFirebaseConfigured } from './config';
import { Profile, UserRole, Privilege, ROLE_PRIVILEGES, FirebaseCustomClaims } from '@/types';
import { LocalDataService, authedFetch } from '@/lib/supabase/client';
import { setCookie } from '@/lib/cookies';
import { emailProblem, passwordProblem, PASSWORD_RULES_TEXT, isDisposableEmail } from '@/lib/accountRules';

export interface FirebaseAuthResponse {
  success: boolean;
  user?: Profile | null;
  message?: string;
  error?: string;
  /** Signed in to Firebase, but the email address must be confirmed before the account can be used */
  needsVerification?: boolean;
  /** The address the confirmation email went to */
  email?: string;
  /** Nobody is signed in to Firebase on this browser */
  noSession?: boolean;
}

/** Name and agreements given at sign-up, kept until the email address is confirmed. */
const PENDING_SIGNUP_KEY = 'reactjav_pending_signup';
/** When we last sent a confirmation email from this browser, per address. */
const VERIFY_SENT_KEY = 'reactjav_verify_sent_at';
/** Don't send another confirmation email on sign-in within this time. */
const VERIFY_RESEND_GAP_MS = 10 * 60 * 1000;

interface PendingSignup {
  uid: string;
  full_name: string;
  accepted_at: string;
}

function readPendingSignup(uid: string): PendingSignup | null {
  try {
    const pending = JSON.parse(localStorage.getItem(PENDING_SIGNUP_KEY) || 'null') as PendingSignup | null;
    return pending && pending.uid === uid ? pending : null;
  } catch {
    return null;
  }
}

/** Where the "Continue" button on Firebase's confirmation page takes the person. */
function verificationSettings() {
  return typeof window !== 'undefined' ? { url: `${window.location.origin}/auth?mode=verified` } : undefined;
}

/** Sends the confirmation email to a signed-in Firebase user. */
async function sendConfirmationEmail(user: FirebaseUser): Promise<void> {
  const settings = verificationSettings();
  try {
    if (settings) await sendEmailVerification(user, settings);
    else await sendEmailVerification(user);
  } catch (err: any) {
    // The site's address is not yet listed under Authorized domains in Firebase: send it without the Continue link
    if (settings && (err?.code === 'auth/unauthorized-continue-uri' || err?.code === 'auth/invalid-continue-uri')) {
      await sendEmailVerification(user);
    } else {
      throw err;
    }
  }
  try {
    const sent = JSON.parse(localStorage.getItem(VERIFY_SENT_KEY) || '{}');
    sent[(user.email || '').toLowerCase()] = Date.now();
    localStorage.setItem(VERIFY_SENT_KEY, JSON.stringify(sent));
  } catch {}
}

function sentConfirmationRecently(email: string): boolean {
  try {
    const sent = JSON.parse(localStorage.getItem(VERIFY_SENT_KEY) || '{}');
    const at = Number(sent[(email || '').toLowerCase()]);
    return !!at && Date.now() - at < VERIFY_RESEND_GAP_MS;
  } catch {
    return false;
  }
}

/**
 * True when this sign-in account belongs to an instructor or admin. The
 * server only answers for an unconfirmed address when it is the account
 * already linked to a staff profile, so staff are never locked out.
 */
async function isLinkedStaffAccount(): Promise<boolean> {
  try {
    const res = await authedFetch('/api/admin/persist?scope=me');
    if (!res.ok) return false;
    const { profile } = await res.json();
    return ['instructor', 'admin', 'super_admin'].includes(profile?.role);
  } catch {
    return false;
  }
}

/**
 * Maps a FirebaseUser and local data into a unified ReactJav Profile
 */
export function mapFirebaseUserToProfile(
  fbUser: FirebaseUser, 
  extra?: Partial<Profile>
): Profile {
  const cleanEmail = (fbUser.email || '').trim().toLowerCase();
  const allProfiles = LocalDataService.getAllProfiles();
  const existing = allProfiles.find(
    (p) => p.id === fbUser.uid || p.firebase_uid === fbUser.uid || (p.email && p.email.toLowerCase() === cleanEmail)
  );

  const timestamp = new Date().toISOString();
  // Name precedence: explicit extra -> saved database profile -> Firebase Auth displayName -> email prefix fallback
  const fullName = extra?.full_name || existing?.full_name || fbUser.displayName || cleanEmail.split('@')[0] || 'Learner';
  const role: UserRole = extra?.role || existing?.role || 'student';
  const privileges: Privilege[] = extra?.privileges || existing?.privileges || ROLE_PRIVILEGES[role] || ROLE_PRIVILEGES.student;

  // Avatar precedence: explicit extra -> saved database profile avatar -> Firebase photoURL -> generated initials fallback
  const avatarUrl = extra?.avatar_url || existing?.avatar_url || fbUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}`;

  const profile: Profile = {
    ...existing,
    id: existing?.id || fbUser.uid,
    firebase_uid: fbUser.uid,
    email: cleanEmail,
    full_name: fullName,
    avatar_url: avatarUrl,
    bio: extra?.bio !== undefined ? extra.bio : (existing?.bio || null),
    phone: extra?.phone !== undefined ? extra.phone : existing?.phone,
    country: extra?.country !== undefined ? extra.country : existing?.country,
    state: extra?.state !== undefined ? extra.state : existing?.state,
    emergency_contact: extra?.emergency_contact !== undefined ? extra.emergency_contact : existing?.emergency_contact,
    education_level: extra?.education_level !== undefined ? extra.education_level : existing?.education_level,
    preferred_track: extra?.preferred_track !== undefined ? extra.preferred_track : existing?.preferred_track,
    experience_level: extra?.experience_level !== undefined ? extra.experience_level : existing?.experience_level,
    career_goal: extra?.career_goal !== undefined ? extra.career_goal : existing?.career_goal,
    role,
    privileges,
    custom_claims: extra?.custom_claims || existing?.custom_claims,
    created_at: existing?.created_at || timestamp,
    subscription_status: extra?.subscription_status || existing?.subscription_status || 'none',
    subscription_plan: extra?.subscription_plan || existing?.subscription_plan,
    payment_reference: extra?.payment_reference || existing?.payment_reference,
    admin_granted: extra?.admin_granted !== undefined ? extra.admin_granted : (existing?.admin_granted || false),
    registration_completed: existing?.registration_completed || false,
    privacy_accepted: extra?.privacy_accepted !== undefined 
      ? extra.privacy_accepted 
      : existing?.privacy_accepted !== undefined 
        ? existing.privacy_accepted 
        : false,
    privacy_accepted_at: extra?.privacy_accepted_at || existing?.privacy_accepted_at,
    terms_accepted: extra?.terms_accepted !== undefined 
      ? extra.terms_accepted 
      : existing?.terms_accepted !== undefined 
        ? existing.terms_accepted 
        : false,
    terms_accepted_at: extra?.terms_accepted_at || existing?.terms_accepted_at,
  };

  return profile;
}

/** Turns a sign-in error into a plain message, without technical provider text. */
function plainAuthError(err: any, fallback: string): string {
  const code: string = err?.code || '';
  if (code === 'auth/network-request-failed') return 'We could not reach the sign-in service. Please check your internet connection and try again.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a few minutes and try again.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/user-disabled') return 'This account has been turned off. Please contact us.';
  if (code === 'auth/popup-blocked') return 'Your browser blocked the Google window. Please allow pop-ups for this site and try again.';
  const msg: string = err?.message || '';
  if (!msg || /firebase|auth\//i.test(msg)) return fallback;
  return msg;
}

/**
 * Register a new student account using Firebase Authentication.
 * Strictly enforces Privacy Policy and Terms of Service acceptance.
 */
export async function signUpWithFirebase(
  email: string,
  password: string,
  fullName: string,
  acceptedPrivacy: boolean = false,
  acceptedTerms: boolean = false
): Promise<FirebaseAuthResponse> {
  if (!acceptedPrivacy && !acceptedTerms) {
    return {
      success: false,
      error: 'Access not granted: You must accept both the Terms of Service and Privacy Policy before creating an account.',
    };
  }
  if (!acceptedPrivacy) {
    return {
      success: false,
      error: 'Access not granted: You must accept the Privacy Policy before creating an account.',
    };
  }
  if (!acceptedTerms) {
    return {
      success: false,
      error: 'Access not granted: You must accept the Terms of Service before creating an account.',
    };
  }

  const cleanEmail = email.trim().toLowerCase();
  const timestamp = new Date().toISOString();

  const badEmail = emailProblem(cleanEmail);
  if (badEmail) return { success: false, error: badEmail };
  const weakPassword = passwordProblem(password);
  if (weakPassword) return { success: false, error: weakPassword };

  // If Firebase keys are configured, use real Firebase Auth
  if (isFirebaseConfigured() && auth) {
    try {
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      
      // Update display name on Firebase Auth record
      try {
        await updateProfile(credential.user, {
          displayName: fullName.trim(),
          photoURL: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName.trim())}`,
        });
      } catch (err) {
        console.warn('Could not update Firebase displayName:', err);
      }

      // The account is only set up once the address is confirmed (completeVerifiedSignIn)
      try {
        const pending: PendingSignup = { uid: credential.user.uid, full_name: fullName.trim(), accepted_at: timestamp };
        localStorage.setItem(PENDING_SIGNUP_KEY, JSON.stringify(pending));
      } catch {}
      setCookie('reactjav_privacy_accepted', 'true', 365);

      let message = 'We sent you an email. Open the link in it to confirm your address.';
      try {
        await sendConfirmationEmail(credential.user);
      } catch {
        message = 'Your account is made, but we could not send the confirmation email just now. Press "Send the link again".';
      }

      return {
        success: true,
        needsVerification: true,
        email: cleanEmail,
        message,
      };
    } catch (err: any) {
      let message = plainAuthError(err, 'We could not create your account. Please try again.');
      if (err?.code === 'auth/email-already-in-use') {
        message = 'This email is already registered. Please sign in instead.';
      } else if (err?.code === 'auth/weak-password' || err?.code === 'auth/password-does-not-meet-requirements') {
        message = `Please choose a stronger password. ${PASSWORD_RULES_TEXT}`;
      } else if (err?.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address, like name@example.com.';
      }

      return {
        success: false,
        error: message,
      };
    }
  }

  // Graceful fallback for local development / offline demo
  const fallbackProfile: Profile = {
    id: `fb_usr_${Date.now()}`,
    email: cleanEmail,
    full_name: fullName.trim(),
    avatar_url: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName.trim())}`,
    role: 'student',
    created_at: timestamp,
    subscription_status: 'none',
    admin_granted: false,
    privacy_accepted: true,
    privacy_accepted_at: timestamp,
    terms_accepted: true,
    terms_accepted_at: timestamp,
  };

  await LocalDataService.syncProfileToSupabaseAndLocal(fallbackProfile);
  setCookie('reactjav_privacy_accepted', 'true', 365);
  window.dispatchEvent(new Event('storage'));

  return {
    success: true,
    user: fallbackProfile,
    message: 'Your account is ready.',
  };
}

/**
 * Sign in using Firebase Authentication with email & password.
 * Synchronizes with Supabase database for role & tuition subscription status.
 */
export async function signInWithFirebase(
  email: string,
  password: string
): Promise<FirebaseAuthResponse> {
  const cleanEmail = email.trim().toLowerCase();

  // Sync server persisted profiles first
  try {
    await LocalDataService.syncFromServer();
  } catch {}

  if (isFirebaseConfigured() && auth) {
    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);

      // An address that isn't confirmed can't be used yet (staff excepted, see isLinkedStaffAccount)
      if (!credential.user.emailVerified && !(await isLinkedStaffAccount())) {
        let message = 'Please confirm your email address first. Open the link in the email we sent you.';
        if (!sentConfirmationRecently(cleanEmail)) {
          try {
            await sendConfirmationEmail(credential.user);
            message = 'Please confirm your email address first. We have just sent you a new link.';
          } catch {}
        }
        return { success: false, needsVerification: true, email: cleanEmail, message };
      }

      return await finishEmailSignIn(credential.user);
    } catch (err: any) {
      let message = plainAuthError(err, 'The email or password is not right. Please try again.');
      if (err?.code === 'auth/user-not-found' || err?.code === 'auth/wrong-password' || err?.code === 'auth/invalid-credential') {
        message = 'The email or password is not right. Please try again, or create an account.';
      } else if (err?.code === 'auth/too-many-requests') {
        message = 'Too many attempts. Please wait a few minutes, or reset your password.';
      } else if (err?.code === 'auth/password-does-not-meet-requirements') {
        message = 'Our password rules have changed. Please press "Forgot your password?" to choose a new password.';
      }

      return {
        success: false,
        error: message,
      };
    }
  }

  // Local / offline fallback
  const dbProfile = await LocalDataService.getProfileByEmailOrId(cleanEmail);
  if (dbProfile) {
    LocalDataService.setCurrentUser(dbProfile);
    window.dispatchEvent(new Event('storage'));
    return {
      success: true,
      user: dbProfile,
      message: 'Signed in successfully!',
    };
  }

  return {
    success: false,
    error: 'The email or password is not right. Please try again, or create an account.',
  };
}

/**
 * Sets up the local session for a Firebase user whose address is confirmed
 * (or a linked staff account): their profile, role and access from the server.
 */
async function finishEmailSignIn(user: FirebaseUser): Promise<FirebaseAuthResponse> {
  const credential = { user };
  const cleanEmail = (user.email || '').trim().toLowerCase();
  // Name and agreements given at sign-up, for an account confirmed since
  const pending = readPendingSignup(user.uid);

  // Fetch user's profile from Supabase database and local storage fallback
  const dbProfile = await LocalDataService.getProfileByEmailOrId(cleanEmail, credential.user.uid);
  const localProfile = LocalDataService.getAllProfiles().find(
    (p) => p.email && p.email.toLowerCase() === cleanEmail
  );
  const effectiveRole: UserRole = dbProfile?.role || localProfile?.role || 'student';
  const effectiveAvatar = dbProfile?.avatar_url || localProfile?.avatar_url || credential.user.photoURL || undefined;
  const effectiveName = dbProfile?.full_name || localProfile?.full_name || pending?.full_name || credential.user.displayName || undefined;

  const profile = mapFirebaseUserToProfile(credential.user, {
    role: effectiveRole,
    privileges: ROLE_PRIVILEGES[effectiveRole],
    subscription_status: dbProfile?.subscription_status || localProfile?.subscription_status,
    subscription_plan: dbProfile?.subscription_plan || localProfile?.subscription_plan,
    payment_reference: dbProfile?.payment_reference || localProfile?.payment_reference,
    admin_granted: dbProfile?.admin_granted !== undefined ? dbProfile.admin_granted : localProfile?.admin_granted,
    full_name: effectiveName,
    avatar_url: effectiveAvatar,
    bio: dbProfile?.bio || localProfile?.bio || undefined,
    phone: dbProfile?.phone || localProfile?.phone || undefined,
    country: dbProfile?.country || localProfile?.country || undefined,
    state: dbProfile?.state || localProfile?.state || undefined,
    emergency_contact: dbProfile?.emergency_contact || localProfile?.emergency_contact || undefined,
    education_level: dbProfile?.education_level || localProfile?.education_level || undefined,
    preferred_track: dbProfile?.preferred_track || localProfile?.preferred_track || undefined,
    experience_level: dbProfile?.experience_level || localProfile?.experience_level || undefined,
    career_goal: dbProfile?.career_goal || localProfile?.career_goal || undefined,
    privacy_accepted: dbProfile?.privacy_accepted ?? (pending ? true : undefined),
    privacy_accepted_at: dbProfile?.privacy_accepted_at || pending?.accepted_at,
    terms_accepted: dbProfile?.terms_accepted ?? (pending ? true : undefined),
    terms_accepted_at: dbProfile?.terms_accepted_at || pending?.accepted_at,
  });

  await LocalDataService.syncProfileToSupabaseAndLocal(profile);
  if (pending) {
    try {
      localStorage.removeItem(PENDING_SIGNUP_KEY);
    } catch {}
  }
  // Now that the server knows who this is, fetch their role, course
  // approvals and pass from it (this may be a new device with nothing stored)
  try {
    await LocalDataService.syncFromServer();
  } catch {}
  const synced = LocalDataService.getCurrentUser() || profile;
  window.dispatchEvent(new Event('storage'));

  return {
    success: true,
    user: synced,
    message: 'You are signed in.',
  };
}

/**
 * The address of the Firebase user signed in on this browser whose email is
 * not confirmed yet, or null (nobody signed in, or already confirmed).
 */
export async function getUnconfirmedEmail(): Promise<string | null> {
  if (!isFirebaseConfigured() || !auth) return null;
  try {
    await auth.authStateReady();
    const user = auth.currentUser;
    if (!user || user.emailVerified) return null;
    return (user.email || '').toLowerCase() || null;
  } catch {
    return null;
  }
}

/** Sends the confirmation email again to the person signed in on this browser. */
export async function resendConfirmationEmail(): Promise<FirebaseAuthResponse> {
  const user = auth?.currentUser;
  if (!user) return { success: false, error: 'Please sign in again, then ask for a new link.' };
  try {
    await sendConfirmationEmail(user);
    return { success: true, message: 'A new link is on its way. Check your inbox and spam folder.' };
  } catch (err: any) {
    if (err?.code === 'auth/too-many-requests') {
      return { success: false, error: 'We sent a link a moment ago. Please wait a few minutes before asking for another.' };
    }
    return { success: false, error: plainAuthError(err, 'We could not send the email. Please try again.') };
  }
}

/**
 * Called after the person says they clicked the link: checks with Firebase
 * that the address is now confirmed, then signs them in properly.
 */
export async function completeVerifiedSignIn(): Promise<FirebaseAuthResponse> {
  if (!isFirebaseConfigured() || !auth) return { success: false, error: 'Sign-in is not available right now.' };
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) return { success: false, noSession: true, error: 'Please sign in again to continue.' };
  try {
    await reload(user);
  } catch (err: any) {
    return { success: false, error: plainAuthError(err, 'We could not check your email just now. Please try again.') };
  }
  if (!user.emailVerified) {
    return {
      success: false,
      needsVerification: true,
      email: (user.email || '').toLowerCase(),
      error: 'Your email is not confirmed yet. Open the link in the email we sent you, then press Continue again.',
    };
  }
  try {
    // A new token, so the server sees the confirmed address
    await user.getIdToken(true);
    return await finishEmailSignIn(user);
  } catch (err: any) {
    return { success: false, error: plainAuthError(err, 'We could not finish signing you in. Please try again.') };
  }
}

/**
 * Single-click Google Sign-in with Firebase.
 * Preserves Supabase permissions, roles, and tuition clearance.
 */
export async function signInWithGoogleFirebase(
  acceptedPrivacy: boolean = true,
  acceptedTerms: boolean = true
): Promise<FirebaseAuthResponse> {
  if (!isFirebaseConfigured() || !auth || !googleProvider) {
    return {
      success: false,
      error: 'Google sign-in is not available right now. Please use your email and password.',
    };
  }

  try {
    const credential = await signInWithPopup(auth, googleProvider);
    return await finishProviderSignIn(credential.user, acceptedPrivacy, acceptedTerms, 'Signed in with Google successfully!');
  } catch (err: any) {
    if (err?.code === 'auth/popup-closed-by-user') {
      return {
        success: false,
        error: 'The Google window was closed before you finished signing in.',
      };
    }
    return {
      success: false,
      error: plainAuthError(err, 'Google sign-in did not work. Please try again.'),
    };
  }
}

/**
 * Sign in or sign up with GitHub. GitHub addresses are often not marked as
 * confirmed, so these people get the same confirmation email as everyone else.
 */
export async function signInWithGithubFirebase(
  acceptedPrivacy: boolean = true,
  acceptedTerms: boolean = true
): Promise<FirebaseAuthResponse> {
  if (!isFirebaseConfigured() || !auth || !githubProvider) {
    return { success: false, error: 'GitHub sign-in is not available right now. Please use another way to sign in.' };
  }

  try {
    const credential = await signInWithPopup(auth, githubProvider);
    const user = credential.user;
    const cleanEmail = (user.email || '').trim().toLowerCase();

    if (!cleanEmail) {
      await signOut(auth).catch(() => {});
      return {
        success: false,
        error: 'GitHub did not share an email address for your account. Add an email address to your GitHub account, or sign in another way.',
      };
    }
    if (isDisposableEmail(cleanEmail)) {
      await signOut(auth).catch(() => {});
      return {
        success: false,
        error: 'Your GitHub account uses a temporary email address. Please add a permanent address on GitHub, or sign in another way.',
      };
    }

    if (!user.emailVerified && !(await isLinkedStaffAccount())) {
      // Keep the name and agreements until the address is confirmed (as for email sign-up)
      if (!readPendingSignup(user.uid)) {
        try {
          const pending: PendingSignup = {
            uid: user.uid,
            full_name: (user.displayName || '').trim(),
            accepted_at: new Date().toISOString(),
          };
          localStorage.setItem(PENDING_SIGNUP_KEY, JSON.stringify(pending));
        } catch {}
      }
      let message = 'Please confirm your email address. Open the link in the email we sent you.';
      if (!sentConfirmationRecently(cleanEmail)) {
        try {
          await sendConfirmationEmail(user);
          message = 'We sent you an email. Open the link in it to confirm your address.';
        } catch {
          message = 'We could not send the confirmation email just now. Press "Send the link again".';
        }
      }
      return { success: false, needsVerification: true, email: cleanEmail, message };
    }

    return await finishProviderSignIn(user, acceptedPrivacy, acceptedTerms, 'Signed in with GitHub successfully!');
  } catch (err: any) {
    if (err?.code === 'auth/popup-closed-by-user') {
      return { success: false, error: 'The GitHub window was closed before you finished signing in.' };
    }
    if (err?.code === 'auth/account-exists-with-different-credential') {
      return {
        success: false,
        error: 'This email address already has an account. Please sign in the way you did before (with Google, or with your email and password).',
      };
    }
    if (err?.code === 'auth/operation-not-allowed') {
      return { success: false, error: 'GitHub sign-in is not switched on yet. Please use another way to sign in.' };
    }
    return { success: false, error: plainAuthError(err, 'GitHub sign-in did not work. Please try again.') };
  }
}

/** Sets up the local session after a Google (or confirmed GitHub) sign-in. */
async function finishProviderSignIn(
  user: FirebaseUser,
  acceptedPrivacy: boolean,
  acceptedTerms: boolean,
  successMessage: string
): Promise<FirebaseAuthResponse> {
  const credential = { user };
  const cleanEmail = (credential.user.email || '').trim().toLowerCase();
  const timestamp = new Date().toISOString();

  // Query Supabase database for existing record with local cache fallback
  const dbProfile = await LocalDataService.getProfileByEmailOrId(cleanEmail, credential.user.uid);
  const localProfile = LocalDataService.getAllProfiles().find(
    (p) => p.email && p.email.toLowerCase() === cleanEmail
  );
  const effectiveRole: UserRole = dbProfile?.role || localProfile?.role || 'student';
  const effectiveAvatar = dbProfile?.avatar_url || localProfile?.avatar_url || credential.user.photoURL || undefined;
  const effectiveName = dbProfile?.full_name || localProfile?.full_name || credential.user.displayName || undefined;

  const profile = mapFirebaseUserToProfile(credential.user, {
    role: effectiveRole,
    privileges: ROLE_PRIVILEGES[effectiveRole],
    subscription_status: dbProfile?.subscription_status || localProfile?.subscription_status,
    subscription_plan: dbProfile?.subscription_plan || localProfile?.subscription_plan,
    payment_reference: dbProfile?.payment_reference || localProfile?.payment_reference,
    admin_granted: dbProfile?.admin_granted !== undefined ? dbProfile.admin_granted : localProfile?.admin_granted,
    full_name: effectiveName,
    avatar_url: effectiveAvatar,
    bio: dbProfile?.bio || localProfile?.bio || undefined,
    phone: dbProfile?.phone || localProfile?.phone || undefined,
    country: dbProfile?.country || localProfile?.country || undefined,
    state: dbProfile?.state || localProfile?.state || undefined,
    emergency_contact: dbProfile?.emergency_contact || localProfile?.emergency_contact || undefined,
    education_level: dbProfile?.education_level || localProfile?.education_level || undefined,
    preferred_track: dbProfile?.preferred_track || localProfile?.preferred_track || undefined,
    experience_level: dbProfile?.experience_level || localProfile?.experience_level || undefined,
    career_goal: dbProfile?.career_goal || localProfile?.career_goal || undefined,
    privacy_accepted: dbProfile?.privacy_accepted !== undefined ? dbProfile.privacy_accepted : acceptedPrivacy,
    privacy_accepted_at: dbProfile?.privacy_accepted_at || (acceptedPrivacy ? timestamp : undefined),
    terms_accepted: dbProfile?.terms_accepted !== undefined ? dbProfile.terms_accepted : acceptedTerms,
    terms_accepted_at: dbProfile?.terms_accepted_at || (acceptedTerms ? timestamp : undefined),
  });

  await LocalDataService.syncProfileToSupabaseAndLocal(profile);
  if (profile.privacy_accepted) {
    setCookie('reactjav_privacy_accepted', 'true', 365);
  }

  window.dispatchEvent(new Event('storage'));

  return {
    success: true,
    user: profile,
    message: successMessage,
  };
}

/**
 * Send password reset email via Firebase Auth
 */
export async function sendPasswordResetFirebase(email: string): Promise<FirebaseAuthResponse> {
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseConfigured() && auth) {
    try {
      const actionCodeSettings = typeof window !== 'undefined' ? {
        url: `${window.location.origin}/auth?mode=resetPassword`,
        handleCodeInApp: true,
      } : undefined;

      try {
        if (actionCodeSettings) {
          await sendPasswordResetEmail(auth, cleanEmail, actionCodeSettings);
        } else {
          await sendPasswordResetEmail(auth, cleanEmail);
        }
      } catch (settingsErr: any) {
        // Fall back to standard send without ActionCodeSettings if domain is not yet whitelisted in Firebase
        if (settingsErr?.code === 'auth/unauthorized-continue-uri' || settingsErr?.code === 'auth/invalid-continue-uri') {
          await sendPasswordResetEmail(auth, cleanEmail);
        } else {
          throw settingsErr;
        }
      }

      return {
        success: true,
        message: 'Password reset link sent. Check your email.',
      };
    } catch (err: any) {
      let msg = plainAuthError(err, 'We could not send the reset email. Please try again.');
      if (err?.code === 'auth/user-not-found') {
        msg = 'We could not find an account with this email. Please check the spelling, or create an account.';
      } else if (err?.code === 'auth/too-many-requests') {
        msg = 'Too many attempts. Please wait a few minutes before requesting another reset email.';
      } else if (err?.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      }
      return {
        success: false,
        error: msg,
      };
    }
  }

  return {
    success: true,
    message: 'Password reset link sent! Check your inbox for instructions.',
  };
}

/**
 * Update authenticated user password with support for re-authentication and oobCode reset
 */
export async function updatePasswordFirebase(
  newPassword: string,
  currentPassword?: string,
  oobCode?: string
): Promise<FirebaseAuthResponse> {
  // If an out-of-band email reset code is present, use confirmPasswordReset
  if (oobCode && isFirebaseConfigured() && auth) {
    try {
      await confirmPasswordReset(auth, oobCode, newPassword);
      return {
        success: true,
        message: 'Password reset successfully! You can now sign in with your new password.',
      };
    } catch (err: any) {
      let msg = plainAuthError(err, 'We could not change your password. Please try again.');
      if (err?.code === 'auth/expired-action-code') {
        msg = 'This password reset link has expired. Please request a new password reset link.';
      } else if (err?.code === 'auth/invalid-action-code') {
        msg = 'This password reset link is invalid or has already been used. Please request a new one.';
      } else if (err?.code === 'auth/weak-password' || err?.code === 'auth/password-does-not-meet-requirements') {
        msg = `Please choose a stronger password. ${PASSWORD_RULES_TEXT}`;
      }
      return {
        success: false,
        error: msg,
      };
    }
  }

  if (isFirebaseConfigured() && auth && auth.currentUser) {
    try {
      // If current password provided, re-authenticate first to satisfy Firebase security requirement
      if (currentPassword && auth.currentUser.email) {
        try {
          const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
          await reauthenticateWithCredential(auth.currentUser, credential);
        } catch (reauthErr: any) {
          if (reauthErr?.code === 'auth/wrong-password' || reauthErr?.code === 'auth/invalid-credential') {
            return {
              success: false,
              error: 'Current password is incorrect. Please verify your current password.',
            };
          }
          return {
            success: false,
            error: plainAuthError(reauthErr, 'We could not confirm your current password. Please try again.'),
          };
        }
      }

      await updatePassword(auth.currentUser, newPassword);
      return {
        success: true,
        message: 'Your password is changed.',
      };
    } catch (err: any) {
      if (err?.code === 'auth/requires-recent-login') {
        return {
          success: false,
          error: 'auth/requires-recent-login',
        };
      }
      return {
        success: false,
        error: plainAuthError(err, 'We could not change your password. Please try again.'),
      };
    }
  }

  if (isFirebaseConfigured() && auth && !auth.currentUser && !oobCode) {
    return {
      success: false,
      error: 'Password reset link expired or missing. Please request a fresh password reset link from the "Forgot Password" tab.',
    };
  }

  return {
    success: true,
    message: 'Password updated successfully!',
  };
}

/**
 * Confirm password reset using the action code from an email link
 */
export async function confirmPasswordResetFirebase(
  oobCode: string,
  newPassword: string
): Promise<FirebaseAuthResponse> {
  if (isFirebaseConfigured() && auth) {
    try {
      await confirmPasswordReset(auth, oobCode, newPassword);
      return {
        success: true,
        message: 'Password has been reset successfully! You can now log in.',
      };
    } catch (err: any) {
      let msg = plainAuthError(err, 'We could not change your password. Please try again.');
      if (err?.code === 'auth/expired-action-code') {
        msg = 'The password reset link has expired. Please request a fresh reset link.';
      } else if (err?.code === 'auth/invalid-action-code') {
        msg = 'The password reset link is invalid or has already been used. Please request a fresh reset link.';
      } else if (err?.code === 'auth/weak-password' || err?.code === 'auth/password-does-not-meet-requirements') {
        msg = `Please choose a stronger password. ${PASSWORD_RULES_TEXT}`;
      }
      return {
        success: false,
        error: msg,
      };
    }
  }
  return {
    success: true,
    message: 'Password reset successfully!',
  };
}

/**
 * Verifies a password reset action code from an email and returns the associated email address
 */
export async function verifyPasswordResetCodeFirebase(
  oobCode: string
): Promise<{ success: boolean; email?: string; error?: string }> {
  if (isFirebaseConfigured() && auth) {
    try {
      const email = await verifyPasswordResetCode(auth, oobCode);
      return { success: true, email };
    } catch (err: any) {
      let msg = plainAuthError(err, 'This reset link is not valid. Please ask for a new one.');
      if (err?.code === 'auth/expired-action-code') {
        msg = 'This password reset link has expired.';
      } else if (err?.code === 'auth/invalid-action-code') {
        msg = 'This password reset link is invalid or has already been used.';
      }
      return { success: false, error: msg };
    }
  }
  return { success: false, error: 'This reset link cannot be checked right now. Please try again later.' };
}

/**
 * Update current authenticated user's display name and photoURL in Firebase Auth
 */
export async function updateUserProfileFirebase(updates: {
  displayName?: string;
  photoURL?: string;
}): Promise<FirebaseAuthResponse> {
  if (isFirebaseConfigured() && auth && auth.currentUser) {
    try {
      // Firebase Auth photoURL only accepts standard URI strings (< 2048 chars), not huge base64 data URLs
      const safePhotoUrl = updates.photoURL && !updates.photoURL.startsWith('data:') && updates.photoURL.length <= 2000
        ? updates.photoURL
        : undefined;

      await updateProfile(auth.currentUser, {
        displayName: updates.displayName,
        ...(safePhotoUrl ? { photoURL: safePhotoUrl } : {}),
      });
      return { success: true };
    } catch (err: any) {
      console.warn('Firebase updateProfile notice:', err);
      return { success: false, error: err?.message };
    }
  }
  return { success: true };
}

/**
 * Sign out from Firebase Auth and local session
 */
export async function signOutFirebase(): Promise<void> {
  if (isFirebaseConfigured() && auth) {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Firebase sign out error:', err);
    }
  }

  LocalDataService.logout();
  window.dispatchEvent(new Event('storage'));
}

/**
 * Listen to Firebase Auth state changes
 */
export function onFirebaseAuthStateChange(callback: (user: FirebaseUser | null) => void) {
  if (isFirebaseConfigured() && auth) {
    return onAuthStateChanged(auth, callback);
  }
  return () => {};
}

/**
 * Checks whether an authenticated user holds a specific privilege
 */
export function hasPrivilege(user: Profile | null, privilege: Privilege): boolean {
  if (!user) return false;
  if (user.role === 'super_admin') return true;
  const userPrivileges = user.privileges || ROLE_PRIVILEGES[user.role] || [];
  return userPrivileges.includes(privilege);
}

/**
 * Validates whether the user is a Super Administrator (All Privileges)
 */
export function isSuperAdmin(user: Profile | null): boolean {
  return !!user && user.role === 'super_admin';
}

/**
 * Validates whether the user has Administrator or higher privileges
 */
export function isAdmin(user: Profile | null): boolean {
  return !!user && (user.role === 'admin' || user.role === 'super_admin');
}

/**
 * Validates whether the user has Instructor or higher privileges
 */
export function isInstructor(user: Profile | null): boolean {
  return !!user && (user.role === 'instructor' || user.role === 'admin' || user.role === 'super_admin');
}

/**
 * Validates whether the user holds standard Student privileges
 */
export function isStudent(user: Profile | null): boolean {
  return !!user && user.role === 'student';
}


