import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore/lite';
import { app, db } from './firebaseApp';
import { emulatorsEnabled } from './firebaseConfig';

const auth = getAuth(app);
auth.languageCode = 'fr';
if (emulatorsEnabled) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
}

/** Calls `callback` with the signed-in user, or null. Returns the unsubscribe function. */
export const onUserChange = (callback) => onAuthStateChanged(auth, callback);

export function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export const signOut = () => firebaseSignOut(auth);

/**
 * Tells whether the user is in the "admins" list. This only decides what to display:
 * the actual protection is in firestore.rules.
 */
export async function isAdmin(user) {
  const snapshot = await getDoc(doc(db, 'admins', user.email.toLowerCase()));
  return snapshot.exists();
}
