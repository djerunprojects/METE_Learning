// Firebase web config for "Sync across devices" (Google sign-in + Firestore).
// These values are public by design (they identify the project; access is controlled by the Firestore rules in
// firestore.rules). While this is null, sync is switched off and hidden.

export interface FirebaseWebConfig {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
  storageBucket?: string
  messagingSenderId?: string
  measurementId?: string
}

export const firebaseConfig: FirebaseWebConfig | null = null
