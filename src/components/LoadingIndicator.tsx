import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface LoadingIndicatorProps {
  size?: number;
  message?: string;
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  size = 48,
  message,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotate = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    rotate.start();
    return () => rotate.stop();
  }, [rotateAnim]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.spinner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: size / 10,
            borderTopColor: c.primary,
            borderRightColor: c.secondary,
            borderBottomColor: c.border,
            borderLeftColor: c.border,
            transform: [{ rotate: rotation }],
          },
        ]}
      />
      {message && (
        <Text
          style={[
            styles.message,
            {
              color: c.textSecondary,
              fontFamily: theme.typography.fontFamily.medium,
              fontSize: theme.typography.sizes.sm,
            },
          ]}
        >
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  spinner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    marginTop: 12,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
});
