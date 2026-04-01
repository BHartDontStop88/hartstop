import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { LightTheme, DarkTheme } from '@/constants/theme';

type ThemeType = typeof LightTheme | typeof DarkTheme;

interface ThemeContextProps {
  theme: any; // using any to bypass strict literal inference between light/dark definitions
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  mode: 'light' | 'dark' | 'system';
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: DarkTheme,
  isDark: true,
  toggleTheme: () => {},
  setThemeMode: () => {},
  mode: 'dark',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('dark');

  const isDark = mode === 'system' ? systemColorScheme === 'dark' : mode === 'dark';
  const theme = isDark ? DarkTheme : LightTheme;

  const toggleTheme = () => {
    setMode(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setThemeMode: setMode, mode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
