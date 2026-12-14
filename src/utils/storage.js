const STORAGE_PREFIX = 'chatconnect_v1_';

export const storageKey = (name) => `${STORAGE_PREFIX}${name}`;

export function readStorage(storageEngine, key, fallbackValue) {
  try {
    if (!storageEngine) return fallbackValue;
    const raw = storageEngine.getItem(storageKey(key));
    if (raw === null) return fallbackValue;
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

export function writeStorage(storageEngine, key, value) {
  try {
    if (!storageEngine) return false;
    storageEngine.setItem(storageKey(key), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(storageEngine, key) {
  try {
    if (!storageEngine) return false;
    storageEngine.removeItem(storageKey(key));
    return true;
  } catch {
    return false;
  }
}

export function clearAppStorage() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => window.localStorage.removeItem(k));
    Object.keys(window.sessionStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => window.sessionStorage.removeItem(k));
    return true;
  } catch {
    return false;
  }
}

export function getStorageStats() {
  try {
    const keys = Object.keys(window.localStorage).filter((k) => k.startsWith(STORAGE_PREFIX));
    let totalBytes = 0;
    const breakdown = keys.map((k) => {
      const value = window.localStorage.getItem(k) || '';
      const bytes = (k.length + value.length) * 2;
      totalBytes += bytes;
      return {
        key: k.replace(STORAGE_PREFIX, ''),
        bytes,
      };
    });
    return {
      itemCount: keys.length,
      totalBytes,
      totalKB: (totalBytes / 1024).toFixed(2),
      breakdown,
    };
  } catch {
    return { itemCount: 0, totalBytes: 0, totalKB: '0.00', breakdown: [] };
  }
}
