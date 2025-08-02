'use client';

import { type ThemeKey, themes } from '@/lib/themes';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface ColorThemeContextType {
  currentTheme: ThemeKey;
  setTheme: (theme: ThemeKey) => void;
  isDark: boolean;
  toggleDarkMode: () => void;
}

const ColorThemeContext = createContext<ColorThemeContextType | undefined>(
  undefined,
);

export function useColorTheme() {
  const context = useContext(ColorThemeContext);
  if (context === undefined) {
    throw new Error('useColorTheme must be used within a ColorThemeProvider');
  }
  return context;
}

interface ColorThemeProviderProps {
  children: React.ReactNode;
}

export function ColorThemeProvider({ children }: ColorThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeKey>('baby_blue');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('color-theme') as ThemeKey;
    const savedDarkMode = localStorage.getItem('dark-mode') === 'true';

    if (savedTheme && savedTheme in themes) {
      setCurrentTheme(savedTheme);
    }
    setIsDark(savedDarkMode);
  }, []);

  useEffect(() => {
    // Apply CSS variables when theme or dark mode changes
    const root = document.documentElement;
    const themeColors = themes[currentTheme].colors[isDark ? 'dark' : 'light'];

    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });

    // Update dark class
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Save to localStorage
    localStorage.setItem('color-theme', currentTheme);
    localStorage.setItem('dark-mode', isDark.toString());
  }, [currentTheme, isDark]);

  const setTheme = (theme: ThemeKey) => {
    setCurrentTheme(theme);
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  return (
    <ColorThemeContext.Provider
      value={{ currentTheme, setTheme, isDark, toggleDarkMode }}
    >
      {children}
    </ColorThemeContext.Provider>
  );
}
