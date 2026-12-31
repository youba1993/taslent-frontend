import { doc, getDoc, runTransaction, serverTimestamp } from 'firebase/firestore/lite';
import { db } from './firebaseApp';

// Each editable section is one document: content/{section} = { items, version, updatedAt, updatedBy }.
const sectionRef = (section) => doc(db, 'content', section);

/** Thrown when somebody else published the section while it was being edited. */
export class ConflictError extends Error {}

/** Returns { items, version }, or null when the section was never published. */
export async function fetchSection(section) {
  const snapshot = await getDoc(sectionRef(section));
  if (!snapshot.exists()) {
    return null;
  }
  const { items, version } = snapshot.data();
  return { items, version };
}

/**
 * Publishes a section and returns its new version.
 * `loadedVersion` is the version the edit started from (0 if never published).
 */
export async function publishSection(section, items, loadedVersion, email) {
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(sectionRef(section));
    const currentVersion = snapshot.exists() ? snapshot.data().version : 0;
    if (currentVersion !== loadedVersion) {
      throw new ConflictError();
    }
    const version = currentVersion + 1;
    transaction.set(sectionRef(section), {
      items,
      version,
      updatedAt: serverTimestamp(),
      updatedBy: email.toLowerCase(),
    });
    return version;
  });
}
