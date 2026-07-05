import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { LogOut } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';

interface DashboardHeaderProps {
  userName: string;
  avatarLabel: string;
  onAvatarPress?: () => void;
  onLogoutPress?: () => void;
  loggingOut?: boolean;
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
  onLogoutPress,
  loggingOut = false,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  const firstName = userName.split(' ')[0] || 'Traveler';
  const isEmoji = avatarLabel.length <= 2 && /\p{Emoji}/u.test(avatarLabel);

  return (
    <View style={styles.container}>
      {/* Left: greeting + name */}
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

      {/* Right: avatar + logout */}
      <View style={styles.rightBlock}>
        {/* Logout button */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onLogoutPress}
          disabled={loggingOut}
          style={[
            styles.logoutBtn,
            {
              backgroundColor: theme.dark ? '#2D1A1A' : '#FEF2F2',
              borderColor: theme.dark ? '#7F1D1D' : '#FECACA',
            },
          ]}
        >
          {loggingOut ? (
            <ActivityIndicator size={16} color={c.danger} />
          ) : (
            <LogOut size={17} color={c.danger} strokeWidth={2} />
          )}
        </TouchableOpacity>

        {/* Avatar */}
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
                fontSize: isEmoji ? 24 : 17,
                color: isEmoji ? c.text : '#FFFFFF',
                fontFamily: theme.typography.fontFamily.bold,
              },
            ]}
          >
            {avatarLabel}
          </Text>
        </TouchableOpacity>
      </View>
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
    marginRight: 12,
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
  rightBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoutBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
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
