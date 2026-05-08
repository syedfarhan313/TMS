import { initializeApp, getApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

type CampusKey = 'muhammad' | 'ayesha' | 'baitul';

type CampusFirebaseConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
};

const campusConfigs: Record<CampusKey, CampusFirebaseConfig> = {
  muhammad: {
    apiKey: import.meta.env.VITE_FIREBASE_MUHAMMAD_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_MUHAMMAD_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_MUHAMMAD_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_MUHAMMAD_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MUHAMMAD_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_MUHAMMAD_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MUHAMMAD_MEASUREMENT_ID,
  },
  ayesha: {
    apiKey: import.meta.env.VITE_FIREBASE_AYESHA_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AYESHA_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_AYESHA_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_AYESHA_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_AYESHA_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_AYESHA_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_AYESHA_MEASUREMENT_ID,
  },
  baitul: {
    apiKey: import.meta.env.VITE_FIREBASE_BAITUL_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_BAITUL_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_BAITUL_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_BAITUL_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_BAITUL_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_BAITUL_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_BAITUL_MEASUREMENT_ID,
  },
};

const campusApps: Partial<Record<CampusKey, FirebaseApp>> = {};

function getCampusConfig(campusId: CampusKey) {
  const config = campusConfigs[campusId];
  if (!config.apiKey || !config.authDomain || !config.projectId || !config.appId) {
    return null;
  }
  return config;
}

export function getCampusApp(campusId: CampusKey) {
  if (campusApps[campusId]) return campusApps[campusId]!;

  const config = getCampusConfig(campusId);
  if (!config) return null;

  const appName = `tms-${campusId}`;
  const existing = getApps().find((app) => app.name === appName);
  const app = existing ?? initializeApp(config, appName);
  campusApps[campusId] = app;
  return app;
}

export function getCampusFirestore(campusId: CampusKey) {
  const app = getCampusApp(campusId);
  return app ? getFirestore(app) : null;
}

export function getCampusAuth(campusId: CampusKey) {
  const app = getCampusApp(campusId);
  return app ? getAuth(app) : null;
}

