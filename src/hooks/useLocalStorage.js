import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    const engine = typeof window !== 'undefined' ? window.localStorage : null;
    return readStorage(engine, key, initialValue);
  });

  useEffect(() => {
    const engine = typeof window !== 'undefined' ? window.localStorage : null;
    writeStorage(engine, key, storedValue);
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
