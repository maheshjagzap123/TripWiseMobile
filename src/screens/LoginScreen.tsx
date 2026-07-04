import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
} from 'react-native';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Smartphone, User, ArrowLeft } from 'lucide-react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { loginSchema, LoginFormData } from '../schemas/validation';
import { TextField } from '../components/TextField';
import { Button } from '../components/Button';
import { LoginIllustration } from '../assets/illustrations';
import { ThemeToggle } from '../components/ThemeToggle';
import { testPingApi } from '../services/pingTest';
import { Snackbar, SnackbarType } from '../components/Snackbar';

type LoginScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const { login } = useAuth();
  
  const [submitting, setSubmitting] = useState(false);
  const [inputType, setInputType] = useState<'unknown' | 'email' | 'mobile'>('unknown');
  const [testingApi, setTestingApi] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState('');
  const [snackbarType, setSnackbarType] = useState<SnackbarType>('info');

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: {
      identifier: '',
    },
  });

  // Watch field to auto-detect input type
  const identifierValue = watch('identifier');

  React.useEffect(() => {
    if (!identifierValue) {
      setInputType('unknown');
      return;
    }
    const clean = identifierValue.trim();
    if (clean.includes('@')) {
      setInputType('email');
    } else if (/^\+?[0-9\s()\-]*$/.test(clean) && clean.replace(/[^0-9]/g, '').length > 0) {
      setInputType('mobile');
    } else {
      setInputType('unknown');
    }
  }, [identifierValue]);

  const getLeftIcon = () => {
    switch (inputType) {
      case 'email':
        return <Mail size={20} color={c.primary} />;
      case 'mobile':
        return <Smartphone size={20} color={c.primary} />;
      case 'unknown':
      default:
        return <User size={20} color={c.textMuted} />;
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    const normalizedIdentifier = data.identifier.trim();
    setSubmitting(true);
    try {
      await login(normalizedIdentifier);
      
      // Show success message
      setSnackbarType('success');
      setSnackbarMsg('OTP sent successfully! Check your email.');
      setSnackbarVisible(true);

      // Redirect to OTP screen after 1.5 seconds
      setTimeout(() => {
        navigation.replace('OtpVerification', {
          identifier: normalizedIdentifier,
          type: inputType === 'mobile' ? 'mobile' : 'email',
        });
      }, 1500);
    } catch (err: any) {
      setSnackbarType('error');
      setSnackbarMsg(err.message || 'Failed to send OTP. Try again.');
      setSnackbarVisible(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTestApi = async () => {
    setTestingApi(true);
    try {
      await testPingApi();
    } finally {
      setTestingApi(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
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
              <ThemeToggle />
            </View>

            {/* Illustration */}
            <View style={styles.artContainer}>
              <LoginIllustration />
            </View>

            {/* Title / Header */}
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
                Welcome Back
              </Text>
              <Text
                style={[
                  styles.subtitle,
                  { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
                ]}
              >
                Enter your email address or mobile number to continue. No passwords required.
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
              <Controller
                control={control}
                name="identifier"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="Email or Mobile Number"
                    placeholder="e.g. traveler@mail.com or +919876543210"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.identifier?.message}
                    leftIcon={getLeftIcon()}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType={inputType === 'mobile' ? 'phone-pad' : 'email-address'}
                  />
                )}
              />

              {/* Test API Button */}
              <TouchableOpacity
                onPress={handleTestApi}
                disabled={testingApi}
                style={[styles.testButton, { borderColor: c.border, opacity: testingApi ? 0.5 : 1 }]}
              >
                <Text style={[styles.testButtonText, { color: c.primary }]}>
                  {testingApi ? '⏳ Testing...' : '🔍 Test API Connection'}
                </Text>
              </TouchableOpacity>

              {/* Submit / Back Buttons */}
              <View style={styles.actions}>
                <Button
                  title="Continue"
                  onPress={handleSubmit(onSubmit)}
                  variant="primary"
                  loading={submitting}
                  disabled={!isValid || submitting}
                  style={styles.submitBtn}
                />
              </View>
            </View>

            {/* Footer Consent */}
            <View style={styles.footer}>
              <Text
                style={[
                  styles.consentText,
                  { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular },
                ]}
              >
                By continuing, you agree to our Terms of Service & Privacy Policy.
              </Text>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* Snackbar for feedback */}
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
  artContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  titleContainer: {
    marginBottom: 24,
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
  form: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  testButton: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  actions: {
    marginTop: 12,
  },
  submitBtn: {
    width: '100%',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 8,
  },
  consentText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 16,
  },
});
