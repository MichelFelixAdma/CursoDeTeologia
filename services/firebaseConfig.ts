import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Handle the global variable expected by the original code
const rawConfig = (window as any).__firebase_config;
const firebaseConfig = rawConfig ? JSON.parse(rawConfig) : {
  // Fallback / Placeholder configuration
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "PLACEHOLDER",
  authDomain: "placeholder.firebaseapp.com",
  projectId: "placeholder",
  storageBucket: "placeholder.appspot.com",
  messagingSenderId: "00000",
  appId: "1:00000:web:00000"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
