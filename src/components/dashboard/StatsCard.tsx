import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface StatsCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  accentColor?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  value,
  label,
  accentColor,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const tint = accentColor ?? c.primary;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: c.card,
          borderColor: c.border,
          borderRadius: theme.borderRadius.xl,
          shadowColor: c.shadow,
        },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: tint + '18' }]}>
        {icon}
      </View>
      <Text
        style={[
          styles.value,
          { color: c.text, fontFamily: theme.typography.fontFamily.bold },
        ]}
      >
        {value}
      </Text>
      <Text
        style={[
          styles.label,
          { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  value: {
    fontSize: 22,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
});
