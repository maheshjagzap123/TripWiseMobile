import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { SplashIllustration } from '../assets/illustrations';
import { LoadingIndicator } from '../components/LoadingIndicator';

type SplashScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Splash'>;

interface Props {
  navigation: SplashScreenNavigationProp;
}

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { isAuthenticated } = useAuth();
  const c = theme.colors;

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Check authentication and navigate
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        // Safe redirect to main flow
        navigation.replace('Dashboard');
      } else {
        navigation.replace('Welcome');
      }
    }, 2800);

    return () => clearTimeout(timer);
  }, [navigation, isAuthenticated]);

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} translucent backgroundColor="transparent" />

      {/* Floating abstract backdrop shapes */}
      <View style={[styles.glowBall, { backgroundColor: c.secondary, opacity: theme.dark ? 0.08 : 0.05 }]} />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Vector Artwork */}
        <SplashIllustration />

        {/* Brand */}
        <Text style={[styles.logoText, { color: c.primary, fontFamily: theme.typography.fontFamily.bold }]}>
          Trip<Text style={{ color: c.secondary }}>Wise</Text>
        </Text>

        <Text style={[styles.tagline, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>
          Plan • Track • Travel Together
        </Text>
      </Animated.View>

      {/* Spinner at bottom */}
      <View style={styles.loadingWrapper}>
        <LoadingIndicator size={36} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  glowBall: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    top: -50,
    right: -50,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 42,
    marginTop: 20,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    marginTop: 8,
    opacity: 0.8,
    letterSpacing: 0.5,
  },
  loadingWrapper: {
    position: 'absolute',
    bottom: 60,
  },
});
