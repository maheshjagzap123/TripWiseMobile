import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outlined';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}


export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  const getStyles = () => {
    switch (variant) {
      case 'outlined':
        return {
          container: [styles.common, styles.outlined, { borderColor: c.primary, backgroundColor: 'transparent' }],
          text: [styles.commonText, { color: c.primary }],
        };
      case 'secondary':
        return {
          container: [styles.common, styles.secondary, { backgroundColor: c.transparentBg }],
          text: [styles.commonText, { color: c.primary }],
        };
      case 'primary':
      default:
        return {
          container: [styles.common, styles.primary, { backgroundColor: c.primary }],
          text: [styles.commonText, { color: '#FFFFFF' }],
        };
    }
  };

  const currentStyle = getStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        currentStyle.container,
        disabled && { opacity: 0.5, backgroundColor: variant === 'outlined' ? 'transparent' : theme.dark ? '#334155' : '#E2E8F0', borderColor: variant === 'outlined' ? c.border : 'transparent' },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : c.primary} size="small" />
      ) : (
        <Text
          style={[
            currentStyle.text,
            {
              fontFamily: theme.typography.fontFamily.medium,
              fontSize: theme.typography.sizes.md,
            },
            disabled && { color: c.textMuted },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  common: {
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  primary: {
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 2,
  },
  secondary: {},
  outlined: {},
  commonText: {
    textAlign: 'center',
    letterSpacing: 0.2,
  },
});
