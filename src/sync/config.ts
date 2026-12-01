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

export const firebaseConfig: FirebaseWebConfig | null = {
  apiKey: 'AIzaSyCDI8e4sNL-P5VtXZWcKacMc7UfrHeEo90',
  authDomain: 'mete-learning.firebaseapp.com',
  projectId: 'mete-learning',
  storageBucket: 'mete-learning.firebasestorage.app',
  messagingSenderId: '600837902318',
  appId: '1:600837902318:web:2313110c9587677e0388ff',
}
