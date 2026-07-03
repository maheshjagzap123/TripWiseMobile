import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { AlertCircle, WifiOff, CloudAlert, Hourglass, ShieldAlert } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { Button } from './Button';

type ErrorType = 'inline' | 'empty-state';
type ErrorVariant = 'general' | 'no-internet' | 'otp-expired' | 'invalid-otp' | 'server-error' | 'session-expired';

interface ErrorMessageProps {
  type?: ErrorType;
  variant?: ErrorVariant;
  message: string;
  title?: string;
  onActionPress?: () => void;
  actionTitle?: string;
  style?: ViewStyle;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  type = 'inline',
  variant = 'general',
  message,
  title,
  onActionPress,
  actionTitle = 'Try Again',
  style,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  if (type === 'inline') {
    return (
      <View style={[styles.inlineContainer, { backgroundColor: theme.dark ? '#451a1a' : '#FEF2F2', borderRadius: 8 }, style]}>
        <AlertCircle size={16} color={c.danger} style={styles.inlineIcon} />
        <Text
          style={[
            styles.inlineText,
            {
              color: theme.dark ? '#fca5a5' : c.danger,
              fontFamily: theme.typography.fontFamily.medium,
              fontSize: theme.typography.sizes.sm,
            },
          ]}
        >
          {message}
        </Text>
      </View>
    );
  }

  // Large Empty/Error State
  const getIcon = () => {
    switch (variant) {
      case 'no-internet':
        return <WifiOff size={48} color={c.danger} />;
      case 'server-error':
        return <CloudAlert size={48} color={c.danger} />;
      case 'otp-expired':
        return <Hourglass size={48} color={c.accent} />;
      case 'invalid-otp':
        return <ShieldAlert size={48} color={c.danger} />;
      case 'session-expired':
        return <Hourglass size={48} color={c.accent} />;
      case 'general':
      default:
        return <AlertCircle size={48} color={c.danger} />;
    }
  };

  const getDefaultTitle = () => {
    switch (variant) {
      case 'no-internet':
        return 'Connection Lost';
      case 'server-error':
        return 'Server Unreachable';
      case 'otp-expired':
        return 'OTP Expired';
      case 'invalid-otp':
        return 'Invalid Verification Code';
      case 'session-expired':
        return 'Session Expired';
      case 'general':
      default:
        return 'Something Went Wrong';
    }
  };

  return (
    <View style={[styles.emptyContainer, { backgroundColor: c.card, borderRadius: theme.borderRadius.xl }, style]}>
      <View style={[styles.iconWrapper, { backgroundColor: theme.dark ? '#2d1f1f' : '#FEF2F2' }]}>
        {getIcon()}
      </View>

      <Text
        style={[
          styles.emptyTitle,
          {
            color: c.text,
            fontFamily: theme.typography.fontFamily.bold,
            fontSize: theme.typography.sizes.lg,
          },
        ]}
      >
        {title || getDefaultTitle()}
      </Text>

      <Text
        style={[
          styles.emptyText,
          {
            color: c.textSecondary,
            fontFamily: theme.typography.fontFamily.regular,
            fontSize: theme.typography.sizes.md,
          },
        ]}
      >
        {message}
      </Text>

      {onActionPress && (
        <Button
          title={actionTitle}
          onPress={onActionPress}
          variant="secondary"
          style={styles.actionButton}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: '100%',
    marginVertical: 8,
  },
  inlineIcon: {
    marginRight: 8,
  },
  inlineText: {
    flex: 1,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
    paddingHorizontal: 12,
  },
  actionButton: {
    minWidth: 140,
    height: 44,
  },
});
