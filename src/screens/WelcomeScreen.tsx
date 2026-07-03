import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import { WelcomeIllustration } from '../assets/illustrations';
import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import { BottomSheet } from '../components/BottomSheet';

type WelcomeScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Welcome'>;

interface Props {
  navigation: WelcomeScreenNavigationProp;
}

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  const [sheetVisible, setSheetVisible] = useState(false);
  const [sheetContent, setSheetContent] = useState({ title: '', text: '' });

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const openSheet = (type: 'terms' | 'privacy') => {
    if (type === 'terms') {
      setSheetContent({
        title: 'Terms & Conditions',
        text: 'Welcome to TripWise. By using our travel budgeting and planning services, you agree to comply with our code of conduct, group expense calculation policies, and user agreements. All split payments must be settled directly or through supported integrations. We do not store or process real banking credentials on this layout.',
      });
    } else {
      setSheetContent({
        title: 'Privacy Policy',
        text: 'At TripWise, your travel privacy is paramount. We only store registration profile fields, mock billing details, and trip locations for coordinating shared records. We do not sell user data to advertising networks. Your credentials are securely cached locally.',
      });
    }
    setSheetVisible(true);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      {/* Header controls (Theme toggle) */}
      <View style={styles.header}>
        <ThemeToggle />
      </View>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Illustration */}
        <WelcomeIllustration />

        {/* Brand Label */}
        <Text style={[styles.brand, { color: c.primary, fontFamily: theme.typography.fontFamily.bold }]}>
          Trip<Text style={{ color: c.secondary }}>Wise</Text>
        </Text>

        {/* Copy text */}
        <Text style={[styles.title, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
          Explore the world together
        </Text>

        <Text style={[styles.description, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular }]}>
          Plan unforgettable trips, manage group expenses, split bills, and travel with absolute peace of mind.
        </Text>

        {/* Buttons Stack */}
        <View style={styles.buttonStack}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('Login')}
            variant="primary"
            style={styles.btn}
          />

          <Button
            title="I Already Have an Account"
            onPress={() => navigation.navigate('Login')}
            variant="secondary"
            style={styles.btn}
          />
        </View>
      </Animated.View>

      {/* Footer Legal Links */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
          By continuing, you agree to our{' '}
        </Text>
        <View style={styles.legalLinks}>
          <TouchableOpacity onPress={() => openSheet('terms')}>
            <Text style={[styles.linkText, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>
              Terms of Service
            </Text>
          </TouchableOpacity>
          <Text style={[styles.footerText, { color: c.textMuted }]}> & </Text>
          <TouchableOpacity onPress={() => openSheet('privacy')}>
            <Text style={[styles.linkText, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Sheet for Legal Content */}
      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        title={sheetContent.title}
      >
        <Text
          style={{
            color: c.textSecondary,
            fontSize: theme.typography.sizes.md,
            lineHeight: 24,
            fontFamily: theme.typography.fontFamily.regular,
            marginVertical: 12,
          }}
        >
          {sheetContent.text}
        </Text>
        <Button title="Close" onPress={() => setSheetVisible(false)} variant="secondary" style={{ marginTop: 16 }} />
      </BottomSheet>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  brand: {
    fontSize: 28,
    marginVertical: 12,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
    marginBottom: 32,
    opacity: 0.8,
  },
  buttonStack: {
    width: '100%',
    gap: 12,
  },
  btn: {
    width: '100%',
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  footerText: {
    fontSize: 12,
  },
  legalLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  linkText: {
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});
