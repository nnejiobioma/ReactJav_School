import { isSupabaseConfigured, LocalDataService } from './client';
import { createClient } from './browserClient';
import { Profile, UserRole } from '@/types';

export interface AuthResponse {
  success: boolean;
  user?: Profile | null;
  message?: string;
  error?: string;
}

/**
 * Sign up with email, password, full name, and role.
 * Integrates directly with Supabase Auth when configured, with seamless fallback.
 */
export async function signUpWithSupabase(
  email: string,
  password: string,
  fullName: string,
  acceptedPrivacyPolicy: boolean = false,
  acceptedTermsOfService: boolean = false
): Promise<AuthResponse> {
  if (!acceptedPrivacyPolicy && !acceptedTermsOfService) {
    return {
      success: false,
      error: 'Access not granted: You must accept both the Privacy Policy and Terms of Service before creating an account.',
    };
  }
  if (!acceptedPrivacyPolicy) {
    return {
      success: false,
      error: 'Access not granted: You must accept the Privacy Policy before creating an account.',
    };
  }
  if (!acceptedTermsOfService) {
    return {
      success: false,
      error: 'Access not granted: You must accept the Terms of Service before creating an account.',
    };
  }

  const supabase = createClient();
  const assignedRole: UserRole = 'student';
  const cleanEmail = email.trim().toLowerCase();
  const acceptanceTimestamp = new Date().toISOString();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            role: assignedRole,
            privacy_accepted: true,
            privacy_accepted_at: acceptanceTimestamp,
            terms_accepted: true,
            terms_accepted_at: acceptanceTimestamp,
          },
        },
      });

      if (error) {
        let msg = error.message;
        if (msg.toLowerCase().includes('rate limit') || msg.toLowerCase().includes('over_email_send_rate_limit')) {
          msg = 'Supabase Email Rate Limit Exceeded: Supabase limits test confirmation emails to 3-4 per hour. To fix this instantly, disable "Confirm email" in your Supabase Dashboard (Authentication -> Providers -> Email -> Toggle OFF "Confirm email").';
        }
        return {
          success: false,
          error: msg,
        };
      }

      if (data.user) {
        const newProfile: Profile = {
          id: data.user.id,
          email: data.user.email?.toLowerCase() || cleanEmail,
          full_name: fullName.trim(),
          avatar_url: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName.trim())}`,
          role: assignedRole,
          created_at: acceptanceTimestamp,
          subscription_status: 'none',
          admin_granted: false,
          privacy_accepted: true,
          privacy_accepted_at: acceptanceTimestamp,
          terms_accepted: true,
          terms_accepted_at: acceptanceTimestamp,
        };

        // Try upserting into public.profiles if table is created
        try {
          await supabase.from('profiles').upsert({
            id: newProfile.id,
            email: newProfile.email,
            full_name: newProfile.full_name,
            avatar_url: newProfile.avatar_url,
            role: assignedRole,
            privacy_accepted: true,
            privacy_accepted_at: acceptanceTimestamp,
            terms_accepted: true,
            terms_accepted_at: acceptanceTimestamp,
          });
        } catch {
          // Table might not be migrated yet; local state handles execution
        }

        // Persist to server disk for cross-device access
        try {
          await fetch('/api/admin/persist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'profile', data: newProfile }),
          });
        } catch (err) {
          console.warn('Server persist profile warning:', err);
        }

        LocalDataService.setCurrentUser(newProfile);
        window.dispatchEvent(new Event('storage'));

        return {
          success: true,
          user: newProfile,
          message: data.session
            ? 'Account created successfully as Student! Staff and administrative access can only be granted by the Super Administrator.'
            : 'Account registered! Please check your email to confirm registration.',
        };
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Signup failed';
      return { success: false, error: msg };
    }
  }

  // Fallback local persistence
  const fallbackProfile: Profile = {
    id: `usr_${Date.now()}`,
    email: cleanEmail,
    full_name: fullName.trim(),
    avatar_url: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName.trim())}`,
    role: assignedRole,
    created_at: acceptanceTimestamp,
    subscription_status: 'none',
    admin_granted: false,
    privacy_accepted: true,
    privacy_accepted_at: acceptanceTimestamp,
    terms_accepted: true,
    terms_accepted_at: acceptanceTimestamp,
  };

  LocalDataService.setCurrentUser(fallbackProfile);
  window.dispatchEvent(new Event('storage'));

  return {
    success: true,
    user: fallbackProfile,
    message: 'Account created successfully as Student! Staff and administrative access can only be granted by the Super Administrator.',
  };
}

/**
 * Sign in with email and password.
 */
export async function signInWithSupabase(
  email: string,
  password: string
): Promise<AuthResponse> {
  const supabase = createClient();
  const cleanEmail = email.trim().toLowerCase();

  // Sync server persisted profiles first so latest assigned roles are known across all devices
  try {
    await LocalDataService.syncFromServer();
  } catch {
    // offline fallback
  }

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        // Check if user exists in server-persisted profiles as a fallback
        const allProfiles = LocalDataService.getAllProfiles();
        const localMatched = allProfiles.find(
          (p) => p.email && p.email.toLowerCase() === cleanEmail
        );
        if (localMatched) {
          LocalDataService.setCurrentUser(localMatched);
          window.dispatchEvent(new Event('storage'));
          return {
            success: true,
            user: localMatched,
            message: 'Signed in successfully!',
          };
        }

        return {
          success: false,
          error: error.message || 'Invalid email or password. Please verify your credentials or register a new account.',
        };
      }

      if (data.user) {
        // Fetch or build profile, giving precedence to any assigned role
        const allProfiles = LocalDataService.getAllProfiles();
        const existingProfile = allProfiles.find(
          (p) => p.id === data.user.id || (p.email && p.email.toLowerCase() === cleanEmail)
        );

        let userRole: UserRole = existingProfile?.role || (data.user.user_metadata?.role as UserRole) || 'student';
        let fullName = existingProfile?.full_name || data.user.user_metadata?.full_name || cleanEmail.split('@')[0];
        let avatarUrl = existingProfile?.avatar_url || data.user.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}`;
        let remoteProfile: Record<string, any> | null = null;
        let registrationCompleted = existingProfile?.registration_completed || false;

        try {
          const { data: profileRow } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          if (profileRow) {
            remoteProfile = profileRow;
            // If Supabase profile has a role, prefer it; otherwise keep existing elevated role
            if (profileRow.role && profileRow.role !== 'student') {
              userRole = profileRow.role as UserRole;
            } else if (existingProfile?.role && existingProfile.role !== 'student') {
              userRole = existingProfile.role;
              // Sync the assigned role back to Supabase profiles
              supabase.from('profiles').update({ role: userRole }).eq('id', data.user.id).then();
            } else {
              userRole = (profileRow.role as UserRole) || userRole;
            }

            fullName = profileRow.full_name || fullName;
            avatarUrl = profileRow.avatar_url || avatarUrl;
            if (profileRow.registration_completed !== undefined) {
              registrationCompleted = profileRow.registration_completed;
            }
          } else {
            // Table row missing: auto-create with current known role
            await supabase.from('profiles').upsert({
              id: data.user.id,
              email: cleanEmail,
              full_name: fullName,
              role: userRole,
              avatar_url: avatarUrl,
              registration_completed: registrationCompleted,
            });
          }
        } catch (err) {
          console.warn('Profile table check error:', err);
        }

        const profile: Profile = {
          id: data.user.id,
          email: data.user.email?.toLowerCase() || cleanEmail,
          full_name: fullName,
          avatar_url: avatarUrl,
          role: userRole,
          created_at: data.user.created_at || new Date().toISOString(),
          subscription_status: 'active',
          admin_granted: true,
          registration_completed: registrationCompleted,
          privacy_accepted: remoteProfile?.privacy_accepted !== undefined 
            ? remoteProfile.privacy_accepted 
            : existingProfile?.privacy_accepted !== undefined 
              ? existingProfile.privacy_accepted 
              : data.user.user_metadata?.privacy_accepted === true,
          privacy_accepted_at: remoteProfile?.privacy_accepted_at || existingProfile?.privacy_accepted_at || data.user.user_metadata?.privacy_accepted_at,
          terms_accepted: remoteProfile?.terms_accepted !== undefined 
            ? remoteProfile.terms_accepted 
            : existingProfile?.terms_accepted !== undefined 
              ? existingProfile.terms_accepted 
              : data.user.user_metadata?.terms_accepted === true,
          terms_accepted_at: remoteProfile?.terms_accepted_at || existingProfile?.terms_accepted_at || data.user.user_metadata?.terms_accepted_at,
        };

        // Persist profile to server disk
        try {
          fetch('/api/admin/persist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'profile', data: profile }),
          }).catch(() => {});
        } catch {}

        LocalDataService.setCurrentUser(profile);
        window.dispatchEvent(new Event('storage'));

        return {
          success: true,
          user: profile,
          message: 'Signed in successfully with Supabase!',
        };
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign in failed';
      return { success: false, error: msg };
    }
  }

  // Fallback for offline mode when Supabase is not reachable
  const allProfiles = LocalDataService.getAllProfiles();
  const localMatched = allProfiles.find(
    (p) => p.email && p.email.toLowerCase() === cleanEmail
  );
  if (localMatched) {
    LocalDataService.setCurrentUser(localMatched);
    window.dispatchEvent(new Event('storage'));
    return {
      success: true,
      user: localMatched,
      message: 'Signed in successfully!',
    };
  }

  return {
    success: false,
    error: 'Invalid email or password. Please verify your credentials or register a new account.',
  };
}

/**
 * Sign out current session
 */
export async function signOutUser(): Promise<void> {
  try {
    const { signOutFromKeycloak } = await import('@/lib/keycloak/client');
    await signOutFromKeycloak();
  } catch (err) {
    console.warn('Keycloak sign out error:', err);
  }

  try {
    const { signOutFirebase } = await import('@/lib/firebase/auth');
    await signOutFirebase();
  } catch (err) {
    console.warn('Firebase sign out error:', err);
  }

  const supabase = createClient();
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn('Supabase sign out error:', err);
    }
  }

  LocalDataService.logout();
  window.dispatchEvent(new Event('storage'));
}

/**
 * Sync Supabase session with local state
 */
export async function syncSupabaseSession(): Promise<Profile | null> {
  const supabase = createClient();
  if (!isSupabaseConfigured() || !supabase) {
    return LocalDataService.getCurrentUser();
  }

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session || !session.user) {
      return LocalDataService.getCurrentUser();
    }

    const { user } = session;
    const existing = LocalDataService.getCurrentUser();
    if (existing && existing.id === user.id && existing.role && existing.role !== 'student') {
      return existing;
    }

    // Check profiles from server/local cache
    const allProfiles = LocalDataService.getAllProfiles();
    const cachedProfile = allProfiles.find(
      (p) => p.id === user.id || (p.email && p.email.toLowerCase() === user.email?.toLowerCase())
    );
    let userRole: UserRole = cachedProfile?.role || (user.user_metadata?.role as UserRole) || 'student';
    let fullName = cachedProfile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';
    let avatarUrl = cachedProfile?.avatar_url || user.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.email || 'U')}`;
    let registrationCompleted = cachedProfile?.registration_completed || false;

    // Check Supabase profiles table
    try {
      const { data: profileRow } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      if (profileRow) {
        if (profileRow.role && profileRow.role !== 'student') {
          userRole = profileRow.role as UserRole;
        } else if (cachedProfile?.role && cachedProfile.role !== 'student') {
          userRole = cachedProfile.role;
        }
        fullName = profileRow.full_name || fullName;
        avatarUrl = profileRow.avatar_url || avatarUrl;
        if (profileRow.registration_completed !== undefined) {
          registrationCompleted = profileRow.registration_completed;
        }
      }
    } catch {}

    const profile: Profile = {
      id: user.id,
      email: user.email?.toLowerCase() || '',
      full_name: fullName,
      avatar_url: avatarUrl,
      role: userRole,
      created_at: user.created_at || new Date().toISOString(),
      subscription_status: 'active',
      admin_granted: true,
      registration_completed: registrationCompleted,
    };

    LocalDataService.setCurrentUser(profile);
    window.dispatchEvent(new Event('storage'));
    return profile;
  } catch {
    return LocalDataService.getCurrentUser();
  }
}

/**
 * Send password reset email link
 */
export async function sendPasswordResetEmail(
  email: string,
  redirectTo?: string
): Promise<AuthResponse> {
  const supabase = createClient();
  const cleanEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured() && supabase) {
    try {
      const targetRedirect = redirectTo || (typeof window !== 'undefined' ? `${window.location.origin}/auth?mode=reset` : undefined);
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: targetRedirect,
      });

      if (error) {
        let msg = error.message;
        if (msg.toLowerCase().includes('rate limit') || msg.toLowerCase().includes('over_email_send_rate_limit')) {
          msg = 'Email Rate Limit Exceeded: Supabase allows only 3-4 emails per hour on default SMTP. Please wait a few minutes or configure custom SMTP in Supabase Settings.';
        }
        return {
          success: false,
          error: msg,
        };
      }

      return {
        success: true,
        message: 'Password reset link sent! Check your inbox for instructions to reset your password.',
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Password reset request failed';
      return { success: false, error: msg };
    }
  }

  // Fallback demo/mock
  return {
    success: true,
    message: 'Demo Mode: Password reset link generated for ' + email,
  };
}

/**
 * Update user password (used during password recovery or while logged in)
 */
export async function updateUserPassword(
  newPassword: string
): Promise<AuthResponse> {
  const supabase = createClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
        message: 'Password updated successfully! You can now sign in with your new password.',
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update password';
      return { success: false, error: msg };
    }
  }

  return {
    success: true,
    message: 'Demo Mode: Password updated successfully.',
  };
}
