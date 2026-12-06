import { useCallback, useState } from 'react';

const read = () => document.documentElement.getAttribute('data-theme') || 'light';

/** Light is the default (no attribute). Other themes set data-theme on <html> and persist. */
export function useTheme() {
  const [theme, setThemeState] = useState(read);

  const setTheme = useCallback((name) => {
    if (name === 'light') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', name);
    try { localStorage.setItem('site-theme', name === 'light' ? '' : name); } catch (e) { /* storage blocked */ }
    setThemeState(name);
  }, []);

  return [theme, setTheme];
}
