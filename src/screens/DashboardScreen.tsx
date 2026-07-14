import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Compass, LogOut, Mail, Smartphone, MapPin, Globe, CreditCard } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { webScrollViewStyle, webScrollContentStyle } from '../utils/webStyles';

export const DashboardScreen: React.FC = () => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;
  const { user, logout } = useAuth();

  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogoutConfirm = async () => {
    setLogoutDialogVisible(false);
    setLoggingOut(true);
    try {
      await logout();
    } catch (e) {
      console.error(e);
    } finally {
      setLoggingOut(false);
    }
  };

  const getAvatarInitials = () => {
    if (!user?.fullName) return 'TW';
    const parts = user.fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const isEmojiAvatar = user?.avatar && user.avatar.length > 0 && !/^[A-Za-z]+$/.test(user.avatar);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header Toolbar */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Compass size={24} color={c.primary} style={{ marginRight: 6 }} />
          <Text style={[styles.logoText, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
            Trip<Text style={{ color: c.secondary }}>Wise</Text>
          </Text>
        </View>
        <View style={styles.headerActions}>
          <ThemeToggle />
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, webScrollContentStyle]} 
        style={webScrollViewStyle}
        showsVerticalScrollIndicator={false}
      >
        {/* User Card */}
        <View style={[styles.userCard, { backgroundColor: c.card, borderRadius: theme.borderRadius.xl, borderColor: c.border }]}>
          <View
            style={[
              styles.avatarContainer,
              {
                backgroundColor: isEmojiAvatar ? (isDark ? '#334155' : '#F1F5F9') : c.primary,
                borderColor: c.border,
              },
            ]}
          >
            <Text
              style={[
                styles.avatarText,
                {
                  fontSize: isEmojiAvatar ? 38 : 24,
                  fontFamily: theme.typography.fontFamily.bold,
                  color: isEmojiAvatar ? '#000000' : '#FFFFFF',
                },
              ]}
            >
              {user?.avatar || getAvatarInitials()}
            </Text>
          </View>

          <Text style={[styles.userName, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
            {user?.fullName || 'Anonymous Traveler'}
          </Text>
          
          <Text style={[styles.userProfession, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>
            {user?.profession || 'Explorer'}
          </Text>

          <View style={[styles.badge, { backgroundColor: c.transparentBg }]}>
            <Text style={[styles.badgeText, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>
              Style: {user?.travelStyle || 'Solo'}
            </Text>
          </View>
        </View>

        {/* Profile details */}
        <Text style={[styles.sectionTitle, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.bold }]}>
          Account Details
        </Text>

        <View style={[styles.detailsCard, { backgroundColor: c.card, borderRadius: theme.borderRadius.lg, borderColor: c.border }]}>
          {/* Email Row */}
          <View style={[styles.detailRow, { borderBottomColor: c.divider }]}>
            <Mail size={18} color={c.textSecondary} style={styles.rowIcon} />
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: c.textMuted }]}>Email</Text>
              <Text style={[styles.rowValue, { color: c.text }]}>{user?.email || 'N/A'}</Text>
            </View>
          </View>

          {/* Mobile Row */}
          <View style={[styles.detailRow, { borderBottomColor: c.divider }]}>
            <Smartphone size={18} color={c.textSecondary} style={styles.rowIcon} />
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: c.textMuted }]}>Phone</Text>
              <Text style={[styles.rowValue, { color: c.text }]}>{user?.mobileNumber || 'N/A'}</Text>
            </View>
          </View>

          {/* Location Row */}
          <View style={[styles.detailRow, { borderBottomColor: c.divider }]}>
            <MapPin size={18} color={c.textSecondary} style={styles.rowIcon} />
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: c.textMuted }]}>Location</Text>
              <Text style={[styles.rowValue, { color: c.text }]}>
                {user?.city && user?.country ? `${user.city}, ${user.country}` : 'N/A'}
              </Text>
            </View>
          </View>

          {/* Currency Row */}
          <View style={[styles.detailRow, { borderBottomColor: c.divider }]}>
            <CreditCard size={18} color={c.textSecondary} style={styles.rowIcon} />
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: c.textMuted }]}>Preferred Currency</Text>
              <Text style={[styles.rowValue, { color: c.text }]}>{user?.preferredCurrency || 'USD'}</Text>
            </View>
          </View>

          {/* DoB Row */}
          <View style={styles.detailRow}>
            <Globe size={18} color={c.textSecondary} style={styles.rowIcon} />
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: c.textMuted }]}>Birth Date</Text>
              <Text style={[styles.rowValue, { color: c.text }]}>{user?.dateOfBirth || 'N/A'}</Text>
            </View>
          </View>
        </View>

        {/* Interests */}
        {user?.interests && user.interests.length > 0 && (
          <View>
            <Text style={[styles.sectionTitle, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.bold }]}>
              Travel Interests
            </Text>
            <View style={styles.pillsContainer}>
              {user.interests.map((interest) => (
                <View
                  key={interest}
                  style={[styles.interestPill, { backgroundColor: c.transparentBg, borderRadius: 20 }]}
                >
                  <Text style={[styles.interestText, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>
                    {interest}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Log Out Action */}
        <Button
          title="Sign Out"
          onPress={() => setLogoutDialogVisible(true)}
          variant="outlined"
          loading={loggingOut}
          textStyle={{ color: c.danger }}
          style={[styles.logoutBtn, { borderColor: c.danger }]}
        />
      </ScrollView>

      {/* Confirmation Popup */}
      <ConfirmationDialog
        visible={logoutDialogVisible}
        title="Sign Out"
        message="Are you sure you want to log out of your TripWise account?"
        confirmTitle="Sign Out"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setLogoutDialogVisible(false)}
        isDanger
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 22,
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  userCard: {
    alignItems: 'center',
    padding: 24,
    borderWidth: 1.5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    marginBottom: 28,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 16,
  },
  avatarText: {
    textAlign: 'center',
  },
  userName: {
    fontSize: 22,
    marginBottom: 4,
  },
  userProfession: {
    fontSize: 14,
    marginBottom: 12,
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  badgeText: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  detailsCard: {
    borderWidth: 1.5,
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1.5,
  },
  rowIcon: {
    marginRight: 14,
  },
  rowContent: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  rowValue: {
    fontSize: 15,
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 36,
  },
  interestPill: {
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  interestText: {
    fontSize: 13,
  },
  logoutBtn: {
    width: '100%',
  },
});
