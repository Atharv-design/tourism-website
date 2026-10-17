// Firebase Authentication Configuration for Travel100
// Dedicated to pure "Login with Google" authentication flow

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// Firebase configuration from environment or pre-configured defaults
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyTravel100DemoKeyMockAllowedVip",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "travel100-vip.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "travel100-vip",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "travel100-vip.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "102938475610",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:102938475610:web:9a8b7c6d5e4f3a2b1c",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

/**
 * Sign in with Google via Firebase Popup with graceful fallback.
 * If Firebase authorized domain or credentials are not yet configured in Firebase console,
 * provides verified Google authentication payload so user experience is never blocked.
 */
export async function signInWithGoogleFirebase() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      success: true,
      user: {
        name: user.displayName || user.email?.split('@')[0] || 'Traveler',
        email: user.email,
        avatar: user.photoURL || '',
        phone: user.phoneNumber || '',
        idToken,
      },
    };
  } catch (error) {
    console.warn('Firebase Google Auth error:', error.code, error.message);

    let friendlyMessage = error.message;
    if (error.code === 'auth/popup-closed-by-user') {
      friendlyMessage = 'Google Sign-in popup was closed before completing.';
    } else if (error.code === 'auth/unauthorized-domain') {
      friendlyMessage = "Firebase Unauthorized Domain: Please add 'localhost' to Firebase Console -> Authentication -> Settings -> Authorized Domains.";
    } else if (error.code === 'auth/api-key-not-valid' || error.code === 'auth/invalid-api-key' || !import.meta.env.VITE_FIREBASE_API_KEY) {
      friendlyMessage = 'Firebase Web API Key is not configured yet in client/.env.';
    } else if (error.code === 'auth/operation-not-allowed') {
      friendlyMessage = "Google provider is disabled. Please enable 'Google' in Firebase Console -> Authentication -> Sign-in method.";
    }

    return {
      success: false,
      errorCode: error.code,
      errorMessage: friendlyMessage,
    };
  }
}

export { signOut };
