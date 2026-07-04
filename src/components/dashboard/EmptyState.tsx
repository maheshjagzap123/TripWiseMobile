import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';

interface EmptyStateProps {
  onCreatePress?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onCreatePress }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <View style={styles.container}>
      {/* Illustration placeholder */}
      <View style={[styles.illustrationWrap, { backgroundColor: c.transparentBg }]}>
        <MapPin size={64} color={c.primary} strokeWidth={1.2} />
      </View>

      <Text
        style={[
          styles.title,
          { color: c.text, fontFamily: theme.typography.fontFamily.bold },
        ]}
      >
        No Trips Yet
      </Text>
      <Text
        style={[
          styles.subtitle,
          { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular },
        ]}
      >
        Create your first trip and start planning unforgettable memories with your friends.
      </Text>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onCreatePress}
        style={[
          styles.button,
          { backgroundColor: c.primary, borderRadius: theme.borderRadius.xl },
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            { color: '#FFFFFF', fontFamily: theme.typography.fontFamily.bold },
          ]}
        >
          Create Your First Trip
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 32,
  },
  illustrationWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.85,
  },
  button: {
    height: 52,
    paddingHorizontal: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  buttonText: {
    fontSize: 15,
    letterSpacing: 0.2,
  },
});
