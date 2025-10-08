"use client"
import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Sun, Moon, Monitor } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    // Cambia el tema en secuencia: light -> dark -> system -> light
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <button 
      onClick={toggleTheme}
      className="relative p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-[var(--text-primary)]"
      title={`Tema actual: ${theme}`}
      aria-label="Cambiar tema"
    >
      <span className="sr-only">Cambiar tema</span>
      {theme === 'light' ? (
        <Sun className="w-5 h-5 md:w-6 md:h-6" />
      ) : theme === 'dark' ? (
        <Moon className="w-5 h-5 md:w-6 md:h-6" />
      ) : (
        <Monitor className="w-5 h-5 md:w-6 md:h-6" />
      )}
    </button>
  );
};

export default ThemeToggle;