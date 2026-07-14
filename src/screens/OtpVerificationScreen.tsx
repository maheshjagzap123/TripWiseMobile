import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ArrowLeft, RefreshCw, Edit2 } from 'lucide-react-native';
import { AuthStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { OtpInput } from '../components/OtpInput';
import { Button } from '../components/Button';
import { OtpIllustration } from '../assets/illustrations';
import { Snackbar, SnackbarType } from '../components/Snackbar';
import { webScrollViewStyle, webScrollContentStyle } from '../utils/webStyles';

type OtpVerificationScreenRouteProp = RouteProp<AuthStackParamList, 'OtpVerification'>;
type OtpVerificationScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'OtpVerification'>;

interface Props {
  route: OtpVerificationScreenRouteProp;
  navigation: OtpVerificationScreenNavigationProp;
}

export const OtpVerificationScreen: React.FC<Props> = ({ route, navigation }) => {
  const { identifier, type } = route.params;
  const { theme } = useTheme();
  const c = theme.colors;
  const { verifyOtp, login } = useAuth();

  const [otpCode, setOtpCode] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Timer: 30 seconds
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Snackbar Feedback
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState('');
  const [snackbarType, setSnackbarType] = useState<SnackbarType>('info');

  const timerRef = useRef<any>(null);


  // Start timer on mount
  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const startTimer = () => {
    setTimerSeconds(30);
    setCanResend(false);
    stopTimer();
    
    timerRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          stopTimer();
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
  };

  const handleVerify = async (codeToSubmit = otpCode) => {
    if (codeToSubmit.length < 6 || verifying) return;
    
    setVerifying(true);
    setHasError(false);
    Keyboard.dismiss();

    try {
      const result = await verifyOtp(codeToSubmit);
      if (result.success) {
        if (result.nextStep === 'completeProfile') {
          navigation.navigate('CompleteProfile');
        }
        // If nextStep is 'dashboard', AppNavigator will auto-redirect when isAuthenticated becomes true
      }
    } catch (err: any) {
      setHasError(true);
      setSnackbarType('error');
      setSnackbarMsg(err.message || 'Verification failed. Try again.');
      setSnackbarVisible(true);
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    try {
      await login(identifier);
      setSnackbarType('success');
      setSnackbarMsg('A new verification code was sent.');
      setSnackbarVisible(true);
      startTimer();
    } catch (err: any) {
      setSnackbarType('error');
      setSnackbarMsg(err.message || 'Failed to resend verification code.');
      setSnackbarVisible(true);
    }
  };

  const handleCodeFilled = (code: string) => {
    setOtpCode(code);
    handleVerify(code);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContainer, webScrollContentStyle]}
          style={webScrollViewStyle}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Toolbar */}
          <View style={styles.header}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              style={[styles.backButton, { borderColor: c.border }]}
            >
              <ArrowLeft size={20} color={c.text} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Login')}
              style={styles.changeMethodBtn}
            >
              <Edit2 size={14} color={c.primary} style={{ marginRight: 4 }} />
              <Text
                style={{
                  color: c.primary,
                  fontFamily: theme.typography.fontFamily.medium,
                  fontSize: theme.typography.sizes.sm,
                }}
              >
                Change {type === 'mobile' ? 'Mobile' : 'Email'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Art */}
          <View style={styles.artContainer}>
            <OtpIllustration />
          </View>

          {/* Titles */}
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
              Enter Verification Code
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
              ]}
            >
              We've sent a 6-digit OTP verification code to{' '}
              <Text style={{ fontFamily: theme.typography.fontFamily.bold, color: c.text }}>
                {identifier}
              </Text>
              .
            </Text>
            <Text style={[styles.tip, { color: c.textMuted }]}>
              Hint: Enter 111111 for registered, 222222 for new profile setup.
            </Text>
          </View>

          {/* OTP Code Fields */}
          <OtpInput
            length={6}
            onCodeChanged={setOtpCode}
            onCodeFilled={handleCodeFilled}
            hasError={hasError}
          />

          {/* Timer details */}
          <View style={styles.timerContainer}>
            {canResend ? (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleResend}
                style={styles.resendBtn}
              >
                <RefreshCw size={14} color={c.primary} style={{ marginRight: 6 }} />
                <Text
                  style={{
                    color: c.primary,
                    fontFamily: theme.typography.fontFamily.bold,
                  }}
                >
                  Resend Verification Code
                </Text>
              </TouchableOpacity>
            ) : (
              <Text
                style={[
                  styles.timerText,
                  { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
                ]}
              >
                Resend code in:{' '}
                <Text style={{ fontFamily: theme.typography.fontFamily.bold, color: c.accent }}>
                  {formatTimer(timerSeconds)}
                </Text>
              </Text>
            )}
          </View>

          {/* Manual Submit Button */}
          <Button
            title="Verify Code"
            onPress={() => handleVerify()}
            variant="primary"
            loading={verifying}
            disabled={otpCode.length < 6 || verifying}
            style={styles.submitBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Floating Alerts */}
      <Snackbar
        visible={snackbarVisible}
        message={snackbarMsg}
        type={snackbarType}
        onDismiss={() => setSnackbarVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeMethodBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  artContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  titleContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.9,
  },
  tip: {
    fontSize: 12,
    marginTop: 8,
    fontStyle: 'italic',
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 20,
    height: 40,
    justifyContent: 'center',
  },
  timerText: {
    fontSize: 14,
  },
  resendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  submitBtn: {
    width: '100%',
    marginTop: 10,
  },
});
