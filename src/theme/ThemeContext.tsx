import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { colors, ThemeColors } from './colors';
import { spacing, borderRadius, Spacing, BorderRadius } from './spacing';
import { typography, Typography } from './typography';

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  spacing: Spacing;
  borderRadius: BorderRadius;
  typography: Typography;
}

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  setScheme: (scheme: 'light' | 'dark' | 'system') => void;
  toggleTheme: () => void;
  currentScheme: 'light' | 'dark' | 'system';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [currentScheme, setSchemeState] = useState<'light' | 'dark' | 'system'>('system');
  const [isDark, setIsDark] = useState<boolean>(systemScheme === 'dark');

  useEffect(() => {
    if (currentScheme === 'system') {
      setIsDark(systemScheme === 'dark');
    } else {
      setIsDark(currentScheme === 'dark');
    }
  }, [currentScheme, systemScheme]);

  const setScheme = (scheme: 'light' | 'dark' | 'system') => {
    setSchemeState(scheme);
  };

  const toggleTheme = () => {
    setSchemeState((prev) => {
      const target = isDark ? 'light' : 'dark';
      return target;
    });
  };

  const theme: Theme = {
    dark: isDark,
    colors: isDark ? colors.dark : colors.light,
    spacing,
    borderRadius,
    typography,
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, setScheme, toggleTheme, currentScheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
