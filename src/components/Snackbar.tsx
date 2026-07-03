import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, Animated, ViewStyle } from 'react-native';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';

export type SnackbarType = 'success' | 'error' | 'info';

interface SnackbarProps {
  visible: boolean;
  message: string;
  type?: SnackbarType;
  duration?: number;
  onDismiss: () => void;
  style?: ViewStyle;
}

export const Snackbar: React.FC<SnackbarProps> = ({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onDismiss,
  style,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      // Animate entry
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Setup dismiss timer
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    } else {
      fadeAnim.setValue(0);
      translateAnim.setValue(20);
    }
  }, [visible, message]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 15,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss();
    });
  };

  if (!visible) return null;

  const getThemeDetails = () => {
    switch (type) {
      case 'success':
        return {
          bgColor: theme.dark ? '#064e3b' : '#DCFCE7',
          textColor: theme.dark ? '#a7f3d0' : '#15803d',
          icon: <CheckCircle size={18} color={theme.dark ? '#a7f3d0' : '#15803d'} />,
        };
      case 'error':
        return {
          bgColor: theme.dark ? '#7f1d1d' : '#FEE2E2',
          textColor: theme.dark ? '#fca5a5' : '#b91c1c',
          icon: <AlertTriangle size={18} color={theme.dark ? '#fca5a5' : '#b91c1c'} />,
        };
      case 'info':
      default:
        return {
          bgColor: theme.dark ? '#1e3a8a' : '#DBEAFE',
          textColor: theme.dark ? '#bfdbfe' : '#1d4ed8',
          icon: <Info size={18} color={theme.dark ? '#bfdbfe' : '#1d4ed8'} />,
        };
    }
  };

  const details = getThemeDetails();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: details.bgColor,
          borderRadius: theme.borderRadius.md,
          transform: [{ translateY: translateAnim }],
          opacity: fadeAnim,
          borderColor: theme.dark ? c.border : 'transparent',
          borderWidth: theme.dark ? 1 : 0,
        },
        style,
      ]}
    >
      {details.icon}
      <Text
        numberOfLines={2}
        style={[
          styles.text,
          {
            color: details.textColor,
            fontFamily: theme.typography.fontFamily.medium,
            fontSize: theme.typography.sizes.sm,
          },
        ]}
      >
        {message}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    zIndex: 9999,
  },
  text: {
    flex: 1,
    marginLeft: 10,
    lineHeight: 18,
  },
});
