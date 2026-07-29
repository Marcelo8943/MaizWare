import React, { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import { palette } from '@/constants/Colors';

export type AppThemeName = 'light' | 'dark';

export type AppTheme = {
  name: AppThemeName;
  background: string;
  surface: string;
  softSurface: string;
  inputBackground: string;
  text: string;
  mutedText: string;
  tabSurface: string;
};

const lightTheme: AppTheme = {
  name: 'light',
  background: palette.background,
  surface: palette.white,
  softSurface: palette.background,
  inputBackground: palette.white,
  text: palette.navy,
  mutedText: palette.inputText,
  tabSurface: palette.white,
};

const darkTheme: AppTheme = {
  name: 'dark',
  background: palette.navy,
  surface: '#06216F',
  softSurface: 'rgba(202, 240, 248, 0.14)',
  inputBackground: '#071B5F',
  text: palette.white,
  mutedText: '#B7C9F2',
  tabSurface: '#06175A',
};

type ThemeContextValue = {
  theme: AppTheme;
  themeName: AppThemeName;
  isDarkMode: boolean;
  setThemeName: (themeName: AppThemeName) => void;
  toggleTheme: (enabled: boolean) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [themeName, setThemeName] = useState<AppThemeName>('light');
  const theme = themeName === 'dark' ? darkTheme : lightTheme;

  const value = useMemo(
    () => ({
      theme,
      themeName,
      isDarkMode: themeName === 'dark',
      setThemeName,
      toggleTheme: (enabled: boolean) => setThemeName(enabled ? 'dark' : 'light'),
    }),
    [theme, themeName],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }

  return context;
}
