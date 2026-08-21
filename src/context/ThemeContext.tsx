import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type ThemeId = 'orbit-light' | 'cosmic-dark' | 'nebula' | 'solar' | 'midnight';

interface ThemeConfig {
  id: ThemeId;
  label: string;
  accent: string;
}

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (id: ThemeId) => void;
  themes: ThemeConfig[];
}

const THEMES: ThemeConfig[] = [
  { id: 'orbit-light', label: 'Orbit', accent: '#C34A36' },
  { id: 'cosmic-dark', label: 'Cosmic', accent: '#FF8066' },
  { id: 'nebula', label: 'Nebula', accent: '#845EC2' },
  { id: 'solar', label: 'Solar', accent: '#FFD93D' },
  { id: 'midnight', label: 'Midnight', accent: '#5696C7' },
];

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('pluto-theme') as ThemeId) || 'orbit-light';
    }
    return 'orbit-light';
  });

  const setTheme = useCallback((id: ThemeId) => {
    setThemeState(id);
    localStorage.setItem('pluto-theme', id);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export type { ThemeId, ThemeConfig };
