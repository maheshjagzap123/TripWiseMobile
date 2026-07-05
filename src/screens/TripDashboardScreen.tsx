import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Map, Clock, CheckCircle } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';

// Dashboard-specific components
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { SearchBar } from '../components/dashboard/SearchBar';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TripCard } from '../components/dashboard/TripCard';
import { EmptyState } from '../components/dashboard/EmptyState';
import { FloatingButton } from '../components/dashboard/FloatingButton';
import { BottomNavigation, BottomTab } from '../components/dashboard/BottomNavigation';
import { ConfirmationDialog } from '../components/ConfirmationDialog';

// Mock data
import { mockTrips, tripStats, Trip } from '../data/mockTrips';

export const TripDashboardScreen: React.FC = () => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;
  const { user, isAuthenticated, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<BottomTab>('Trips');
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Guard: if somehow we land here with no user, clear the stale token
  // and let AppNavigator redirect back to Auth automatically.
  useEffect(() => {
    if (isAuthenticated && !user) {
      logout();
    }
  }, [isAuthenticated, user]);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const getAvatarLabel = (): string => {
    if (user?.avatar) return user.avatar;
    if (!user?.fullName) return 'TW';
    const parts = user.fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleTripPress = (trip: Trip) => {
    console.log('Trip pressed:', trip.tripName);
  };

  const handleCreateTrip = () => {
    console.log('Create Trip');
  };

  const handleLogoutConfirm = async () => {
    setLogoutDialogVisible(false);
    setLoggingOut(true);
    try {
      await logout();
      // AppNavigator will automatically switch to Auth stack once
      // isAuthenticated becomes false — no explicit navigation needed.
    } finally {
      setLoggingOut(false);
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={[styles.root, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <DashboardHeader
        userName={user?.fullName ?? 'Traveler'}
        avatarLabel={getAvatarLabel()}
        onLogoutPress={() => setLogoutDialogVisible(true)}
        loggingOut={loggingOut}
      />

      {/* ── Search ─────────────────────────────────────────────────────────── */}
      <SearchBar />

      {/* ── Scrollable body ────────────────────────────────────────────────── */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <StatsCard
            icon={<Map size={18} color={c.primary} strokeWidth={2} />}
            value={tripStats.total}
            label="Trips"
            accentColor={c.primary}
          />
          <View style={styles.statGap} />
          <StatsCard
            icon={<Clock size={18} color="#0EA5E9" strokeWidth={2} />}
            value={tripStats.upcoming}
            label="Upcoming"
            accentColor="#0EA5E9"
          />
          <View style={styles.statGap} />
          <StatsCard
            icon={<CheckCircle size={18} color={c.success} strokeWidth={2} />}
            value={tripStats.completed}
            label="Completed"
            accentColor={c.success}
          />
        </View>

        {/* Section header */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: c.text, fontFamily: theme.typography.fontFamily.bold },
            ]}
          >
            Your Trips
          </Text>
          <Text
            style={[
              styles.seeAll,
              { color: c.primary, fontFamily: theme.typography.fontFamily.medium },
            ]}
          >
            See All
          </Text>
        </View>

        {/* Trip list or empty state */}
        {mockTrips.length === 0 ? (
          <EmptyState onCreatePress={handleCreateTrip} />
        ) : (
          mockTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onPress={handleTripPress} />
          ))
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── Floating Action Button ──────────────────────────────────────────── */}
      <FloatingButton onPress={handleCreateTrip} />

      {/* ── Bottom Navigation ──────────────────────────────────────────────── */}
      <BottomNavigation activeTab={activeTab} onTabPress={setActiveTab} />

      {/* ── Logout Confirmation ────────────────────────────────────────────── */}
      <ConfirmationDialog
        visible={logoutDialogVisible}
        title="Sign Out"
        message="Are you sure you want to sign out of TripWise?"
        confirmTitle="Sign Out"
        cancelTitle="Cancel"
        isDanger
        onConfirm={handleLogoutConfirm}
        onCancel={() => setLogoutDialogVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  statGap: {
    width: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    letterSpacing: -0.3,
  },
  seeAll: {
    fontSize: 13,
  },
});
