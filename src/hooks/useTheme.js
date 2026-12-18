import { useEffect, useState } from 'react';

const KEY = 'spendlaner:theme';

/** Dashboard theme: 'dark' (default) or 'light', saved in localStorage. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* private mode */
    }
  }, [theme]);
  return [theme, setTheme];
}
