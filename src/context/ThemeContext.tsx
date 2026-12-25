import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

/** `night` is the studio with its lamps on, `day` is the same room in window light. */
export type Theme = 'night' | 'day';

const THEME_COLOR: Record<Theme, string> = { night: '#07090F', day: '#E3E9EF' };

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: 'night',
  toggleTheme: () => undefined,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The inline script in index.html has already applied the saved theme before first paint.
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'day' ? 'day' : 'night'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
    try {
      localStorage.setItem('ys-theme', theme);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'night' ? 'day' : 'night')), []);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
