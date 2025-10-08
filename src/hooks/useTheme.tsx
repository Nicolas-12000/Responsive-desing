"use client"
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Estado para el tema seleccionado
  const [theme, setTheme] = useState<Theme>('system');
  // Estado para el tema resuelto (después de considerar la preferencia del sistema)
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  // Efecto para cargar el tema guardado
  useEffect(() => {
    const storedTheme = localStorage.getItem('netflix-theme') as Theme | null;
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, []);

  // Efecto para aplicar el tema
  useEffect(() => {
    // Guardar el tema en localStorage
    localStorage.setItem('netflix-theme', theme);

    // Resolver el tema basado en la preferencia del sistema si es necesario
    const updateResolvedTheme = () => {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const newResolvedTheme = theme === 'system' ? systemTheme : theme;
      
      setResolvedTheme(newResolvedTheme);
      
      // Aplicar clase al documento
      if (newResolvedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    updateResolvedTheme();

    // Escuchar cambios en la preferencia del sistema
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => updateResolvedTheme();
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}