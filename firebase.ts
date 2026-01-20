import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if config is valid
const isFirebaseConfigured = Object.values(firebaseConfig).every(val => val && val.length > 0);

if (!isFirebaseConfigured) {
  console.error("FIREBASE CONFIGURATION MISSING in .env file. The app will not function correctly.");
}

// Initialize Firebase only if configured, otherwise allow app to load (handlers will fail gracefully)
export const firebaseApp = isFirebaseConfigured ? initializeApp(firebaseConfig) : undefined;
export const firebaseAuth = isFirebaseConfigured ? getAuth(firebaseApp) : undefined;
export const firebaseDb = isFirebaseConfigured ? getDatabase(firebaseApp) : undefined;

// Messaging is not supported in all browsers (and not in some dev contexts)
export async function getFirebaseMessaging() {
  const supported = await isSupported();
  if (!supported) return null;
  return getMessaging(firebaseApp);
}

