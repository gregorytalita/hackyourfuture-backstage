import { useState, useCallback } from 'react';

const STORAGE_KEY = 'quicknotespad-content';

export function useLocalStorage(): [string, (value: string) => void] {
  const [content, setContent] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const save = useCallback((value: string) => {
    setContent(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // localStorage may be full or unavailable
    }
  }, []);

  return [content, save];
}
