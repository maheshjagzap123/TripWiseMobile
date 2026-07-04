import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

interface DashboardHeaderProps {
  userName: string;
  avatarLabel: string;
  onAvatarPress?: () => void;
}

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName,
  avatarLabel,
  onAvatarPress,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  const firstName = userName.split(' ')[0] || 'Traveler';
  const isEmoji = avatarLabel.length <= 2 && /\p{Emoji}/u.test(avatarLabel);

  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        <Text
          style={[
            styles.greeting,
            { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
          ]}
        >
          {getGreeting()} 👋
        </Text>
        <Text
          style={[
            styles.name,
            { color: c.text, fontFamily: theme.typography.fontFamily.bold },
          ]}
          numberOfLines={1}
        >
          {firstName}
        </Text>
        <Text
          style={[
            styles.sub,
            { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular },
          ]}
        >
          Ready for your next adventure?
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onAvatarPress}
        style={[
          styles.avatar,
          {
            backgroundColor: isEmoji
              ? (theme.dark ? '#334155' : '#F1F5F9')
              : c.primary,
            borderColor: c.border,
          },
        ]}
      >
        <Text
          style={[
            styles.avatarText,
            {
              fontSize: isEmoji ? 26 : 18,
              color: isEmoji ? c.text : '#FFFFFF',
              fontFamily: theme.typography.fontFamily.bold,
            },
          ]}
        >
          {avatarLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  textBlock: {
    flex: 1,
    marginRight: 16,
  },
  greeting: {
    fontSize: 13,
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  name: {
    fontSize: 26,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  sub: {
    fontSize: 13,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    textAlign: 'center',
  },
});
