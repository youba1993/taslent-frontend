import { useEffect, useState } from 'react';
import { defaultContent } from '../data/defaultContent';
import { isFirebaseConfigured } from '../services/firebaseConfig';

const cacheKey = (section) => `taslent-content-${section}`;

// Storage can be unavailable (private browsing, quota): the cache is only an optimisation.
function readCache(section) {
  try {
    return JSON.parse(localStorage.getItem(cacheKey(section)));
  } catch {
    return null;
  }
}

function writeCache(section, items) {
  try {
    localStorage.setItem(cacheKey(section), JSON.stringify(items));
  } catch {
    // Nothing to do.
  }
}

/**
 * Items of an editable section. Shows the last known content immediately (or the built-in
 * one on a first visit), then the published content once it is loaded.
 */
export function useContent(section) {
  const [items, setItems] = useState(
    () => (isFirebaseConfigured && readCache(section)) || defaultContent[section],
  );

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return undefined;
    }
    let active = true;
    // Loaded on demand, so that Firebase does not delay the first display.
    import('../services/contentService')
      .then(({ fetchSection }) => fetchSection(section))
      .then((published) => {
        const latest = published ? published.items : defaultContent[section];
        writeCache(section, latest);
        if (active) {
          setItems(latest);
        }
      })
      .catch((error) => console.error(`Could not load "${section}"`, error));
    return () => {
      active = false;
    };
  }, [section]);

  return items;
}
