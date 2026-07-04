import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface FloatingButtonProps {
  onPress?: () => void;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({ onPress }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: c.primary,
          shadowColor: c.primary,
        },
      ]}
    >
      <Text style={styles.icon}>＋</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 90, // clears the bottom nav bar
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
  icon: {
    fontSize: 28,
    color: '#FFFFFF',
    lineHeight: 32,
    textAlign: 'center',
    // nudge up slightly on some platforms
    marginTop: -2,
  },
});
