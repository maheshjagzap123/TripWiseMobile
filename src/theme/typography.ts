import { Platform } from 'react-native';

export const typography = {
  fontFamily: {
    // Rely on clean system typography that matches Google Fonts style out of the box
    regular: Platform.select({ ios: 'System', android: 'sans-serif' }),
    medium: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
    bold: Platform.select({ ios: 'System', android: 'sans-serif-bold' }),
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,     // Primary body text
    lg: 18,
    xl: 20,     // Card headers
    xxl: 24,    // Screen titles
    xxxl: 32,   // Main branding headers
    jumbo: 40,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 26,
    xl: 28,
    xxl: 32,
    xxxl: 40,
    jumbo: 48,
  },
} as const;

export type Typography = typeof typography;
