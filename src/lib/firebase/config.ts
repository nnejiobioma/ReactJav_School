import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  Auth, 
  GoogleAuthProvider, 
  GithubAuthProvider 
} from 'firebase/auth';
import { registerFirebaseAuth } from '@/lib/supabase/client';

import { firebaseConfig, isFirebaseConfigured } from './env';

export { firebaseConfig, isFirebaseConfigured };

// Initialize Firebase safely (avoid multiple initializations in SSR / Next.js)
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;
let githubProvider: GithubAuthProvider | null = null;

if (typeof window !== 'undefined' || isFirebaseConfigured()) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    // Lets API requests attach the user's token without loading Firebase themselves
    if (typeof window !== 'undefined') registerFirebaseAuth(auth);
    
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    githubProvider = new GithubAuthProvider();
    // Needed to read the address of people who keep their GitHub email private
    githubProvider.addScope('user:email');
  } catch (err) {
    console.warn('Firebase initialization warning:', err);
  }
}

export { app, auth, googleProvider, githubProvider };
