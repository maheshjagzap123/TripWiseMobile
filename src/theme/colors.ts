export const colors = {
  light: {
    primary: '#2563EB',
    secondary: '#06B6D4',
    accent: '#F59E0B',
    success: '#22C55E',
    danger: '#EF4444',
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    shadow: 'rgba(15, 23, 42, 0.08)',
    activeInput: '#2563EB',
    inactiveInput: '#E2E8F0',
    inputBg: '#FFFFFF',
    transparentBg: 'rgba(37, 99, 235, 0.08)',
    overlay: 'rgba(15, 23, 42, 0.4)',
    divider: '#F1F5F9',
    statusBar: 'dark-content',
    gradientStart: '#2563EB',
    gradientEnd: '#1D4ED8',
  },
  dark: {
    primary: '#3B82F6',
    secondary: '#22D3EE',
    accent: '#FBBF24',
    success: '#4ADE80',
    danger: '#F87171',
    background: '#0F172A',
    card: '#1E293B',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: '#334155',
    shadow: 'rgba(0, 0, 0, 0.35)',
    activeInput: '#3B82F6',
    inactiveInput: '#334155',
    inputBg: '#1E293B',
    transparentBg: 'rgba(59, 130, 246, 0.15)',
    overlay: 'rgba(0, 0, 0, 0.6)',
    divider: '#334155',
    statusBar: 'light-content',
    gradientStart: '#1E293B',
    gradientEnd: '#0F172A',
  },
} as const;

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  danger: string;
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  shadow: string;
  activeInput: string;
  inactiveInput: string;
  inputBg: string;
  transparentBg: string;
  overlay: string;
  divider: string;
  statusBar: string;
  gradientStart: string;
  gradientEnd: string;
}

