import React from 'react';
import { useTheme, ThemeId } from '../../context/ThemeContext';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="flex items-center gap-1 p-1 rounded-full border transition-colors duration-300"
         style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className="relative w-6 h-6 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center"
          style={{
            background: theme === t.id ? t.accent : 'transparent',
            boxShadow: theme === t.id ? `0 0 10px ${t.accent}40` : 'none',
          }}
          title={t.label}
          aria-label={`Switch to ${t.label} theme`}
        >
          {theme === t.id && (
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
          )}
        </button>
      ))}
    </div>
  );
};
