import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { profileSchema, ProfileFormData } from '../schemas/validation';
import { TextField } from '../components/TextField';
import { Dropdown } from '../components/Dropdown';
import { DatePicker } from '../components/DatePicker';
import { AvatarPicker } from '../components/AvatarPicker';
import { Button } from '../components/Button';
import { SuccessDialog } from '../components/SuccessDialog';
import { Snackbar } from '../components/Snackbar';
import { webScrollViewStyle, webScrollContentStyle } from '../utils/webStyles';

// Interest Choices for travelers
const INTERESTS_LIST = [
  'Beach', 'Mountains', 'Camping', 'Road Trips',
  'Trekking', 'Photography', 'Food', 'History', 'Adventure'
];

export const CompleteProfileScreen: React.FC<any> = ({ navigation }) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const { tempIdentifier, tempType, completeProfile } = useAuth();

  const [registering, setRegistering] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  
  // Snackbar Error feedback
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Default values based on login type
  const defaultEmail = tempType === 'email' ? tempIdentifier : '';
  const defaultMobile = tempType === 'mobile' ? tempIdentifier : '';

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    mode: 'onSubmit',
    defaultValues: {
      avatar: '',
      firstName: '',
      lastName: '',
      password: '',
      email: defaultEmail,
      mobileNumber: defaultMobile,
      dateOfBirth: '',
      gender: 'Male',
      profession: 'Traveller',
      preferredCurrency: 'USD',
      city: '',
      country: '',
      travelStyle: 'Friends',
      interests: [],
    },
  });

  const firstNameValue = watch('firstName');
  const lastNameValue = watch('lastName');
  const avatarValue = watch('avatar');
  const selectedInterests = watch('interests') || [];

  const handleInterestToggle = (interest: string) => {
    const current = [...selectedInterests];
    const index = current.indexOf(interest);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(interest);
    }
    setValue('interests', current, { shouldValidate: true });
  };

  const onSubmit = async (data: ProfileFormData) => {
    setRegistering(true);
    setErrorVisible(false);
    try {
      await completeProfile(data);
      // Show Success Dialog
      setSuccessVisible(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to complete profile registration.');
      setErrorVisible(true);
    } finally {
      setRegistering(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessVisible(false);
    // AppNavigator will auto-redirect to Dashboard when isAuthenticated becomes true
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
          {/* Header */}
          <View style={styles.header}>
            {navigation && navigation.goBack && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.goBack()}
                style={[styles.backButton, { borderColor: c.border }]}
              >
                <ArrowLeft size={20} color={c.text} />
              </TouchableOpacity>
            )}
            <Text
              style={[
                styles.headerTitle,
                { color: c.text, fontFamily: theme.typography.fontFamily.bold },
              ]}
            >
              Complete Profile
            </Text>
            <View style={{ width: 44 }} /> {/* Balancing spacer */}
          </View>

          {/* Form Header info */}
          <View style={styles.infoBlock}>
            <Text style={[styles.title, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
              Tell us about yourself
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
              ]}
            >
              Help us personalize your TripWise travel experience, currency calculations, and recommendations.
            </Text>
          </View>

          {/* Avatar Selector */}
          <Controller
            control={control}
            name="avatar"
            render={({ field: { onChange, value } }) => (
              <AvatarPicker
                fullName={`${firstNameValue} ${lastNameValue}`.trim()}
                value={value}
                onValueChange={onChange}
              />
            )}
          />

          {/* Fields */}
          <View style={styles.formContainer}>
            {/* First & Last Name row */}
            <View style={styles.row}>
              <View style={styles.rowCol}>
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                      label="First Name *"
                      placeholder="e.g. Alex"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.firstName?.message}
                      autoCorrect={false}
                    />
                  )}
                />
              </View>
              <View style={styles.rowCol}>
                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                      label="Last Name *"
                      placeholder="e.g. Mercer"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.lastName?.message}
                      autoCorrect={false}
                    />
                  )}
                />
              </View>
            </View>

            {/* Password */}
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  label="Password *"
                  placeholder="Create a password"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.password?.message}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}
            />

            {/* Email Address — pre-filled and locked if logged in with email */}
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  label={tempType === 'email' ? 'Email Address (verified)' : 'Email Address'}
                  placeholder="e.g. alex.mercer@gmail.com"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.email?.message}
                  editable={tempType !== 'email'}
                  style={tempType === 'email' ? { color: c.textMuted } : undefined}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              )}
            />

            {/* Mobile Number — pre-filled and locked if logged in with mobile */}
            <Controller
              control={control}
              name="mobileNumber"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  label={tempType === 'mobile' ? 'Mobile Number (verified)' : 'Mobile Number'}
                  placeholder="e.g. +919876543210"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.mobileNumber?.message}
                  editable={tempType !== 'mobile'}
                  style={tempType === 'mobile' ? { color: c.textMuted } : undefined}
                  keyboardType="phone-pad"
                />
              )}
            />

            {/* Date Of Birth */}
            <Controller
              control={control}
              name="dateOfBirth"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="Date of Birth *"
                  selectedValue={value}
                  onDateChange={onChange}
                  error={errors.dateOfBirth?.message}
                />
              )}
            />

            {/* Gender */}
            <Controller
              control={control}
              name="gender"
              render={({ field: { onChange, value } }) => (
                <Dropdown
                  label="Gender *"
                  options={['Male', 'Female', 'Other']}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={errors.gender?.message}
                />
              )}
            />

            {/* Profession */}
            <Controller
              control={control}
              name="profession"
              render={({ field: { onChange, value } }) => (
                <Dropdown
                  label="Profession *"
                  options={[
                    'Student', 'Working Professional', 'Business Owner',
                    'Freelancer', 'Traveller', 'Photographer', 'Digital Nomad', 'Other'
                  ]}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={errors.profession?.message}
                />
              )}
            />

            {/* Preferred Currency */}
            <Controller
              control={control}
              name="preferredCurrency"
              render={({ field: { onChange, value } }) => (
                <Dropdown
                  label="Preferred Currency *"
                  options={['INR', 'USD', 'EUR', 'GBP']}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={errors.preferredCurrency?.message}
                />
              )}
            />

            {/* City & Country */}
            <View style={styles.row}>
              <View style={styles.rowCol}>
                <Controller
                  control={control}
                  name="city"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                      label="City *"
                      placeholder="e.g. Paris"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.city?.message}
                    />
                  )}
                />
              </View>

              <View style={styles.rowCol}>
                <Controller
                  control={control}
                  name="country"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                      label="Country *"
                      placeholder="e.g. France"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.country?.message}
                    />
                  )}
                />
              </View>
            </View>

            {/* Travel Style */}
            <Controller
              control={control}
              name="travelStyle"
              render={({ field: { onChange, value } }) => (
                <Dropdown
                  label="Preferred Travel Style *"
                  options={['Solo', 'Friends', 'Family', 'Business', 'Adventure', 'Luxury', 'Budget']}
                  selectedValue={value}
                  onValueChange={onChange}
                  error={errors.travelStyle?.message}
                />
              )}
            />

            {/* Interests checklist */}
            <View style={styles.interestsBlock}>
              <Text
                style={[
                  styles.fieldLabel,
                  {
                    color: c.textSecondary,
                    fontFamily: theme.typography.fontFamily.medium,
                    fontSize: theme.typography.sizes.sm,
                  },
                ]}
              >
                Travel Interests (Optional)
              </Text>
              
              <View style={styles.pillsContainer}>
                {INTERESTS_LIST.map((interest) => {
                  const isSelected = selectedInterests.includes(interest);
                  return (
                    <TouchableOpacity
                      key={interest}
                      activeOpacity={0.7}
                      onPress={() => handleInterestToggle(interest)}
                      style={[
                        styles.pill,
                        {
                          borderColor: isSelected ? c.primary : c.border,
                          backgroundColor: isSelected ? c.transparentBg : c.card,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.pillText,
                          {
                            color: isSelected ? c.primary : c.textSecondary,
                            fontFamily: isSelected
                              ? theme.typography.fontFamily.bold
                              : theme.typography.fontFamily.regular,
                          },
                        ]}
                      >
                        {interest}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Action Buttons */}
            <Button
              title="Complete Registration"
              onPress={handleSubmit(onSubmit)}
              variant="primary"
              loading={registering}
              style={styles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Popups & Feedbacks */}
      <SuccessDialog
        visible={successVisible}
        title="Welcome to TripWise!"
        message={`Nice to meet you, ${firstNameValue}! Your account has been created successfully. Let's start tracking and splitting budgets.`}
        buttonTitle="Start Exploring"
        onButtonPress={handleSuccessClose}
      />

      <Snackbar
        visible={errorVisible}
        message={errorMsg}
        type="error"
        onDismiss={() => setErrorVisible(false)}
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
    paddingBottom: 40,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
  },
  infoBlock: {
    marginTop: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  formContainer: {
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowCol: {
    flex: 1,
  },
  interestsBlock: {
    marginVertical: 12,
  },
  fieldLabel: {
    marginBottom: 8,
    marginLeft: 4,
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  pillText: {
    fontSize: 13,
  },
  submitButton: {
    marginTop: 28,
  },
});
