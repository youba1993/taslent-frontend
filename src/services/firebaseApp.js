import { initializeApp } from 'firebase/app';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite';
import { firebaseConfig, emulatorsEnabled } from './firebaseConfig';

export const app = initializeApp(firebaseConfig);

// The "lite" SDK is enough here (no realtime updates) and much smaller for visitors.
export const db = getFirestore(app);
if (emulatorsEnabled) {
  connectFirestoreEmulator(db, '127.0.0.1', 8085);
}
