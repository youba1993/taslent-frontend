// Public identifiers of the Firebase project, set as environment variables (see .env.example).
// They are not secrets: access is controlled by firestore.rules.
export const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

/** Without configuration the site still works, with the built-in content of src/data. */
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

/** Local development against the Firebase emulators instead of the real project. */
export const emulatorsEnabled = process.env.REACT_APP_FIREBASE_EMULATORS === 'true';
