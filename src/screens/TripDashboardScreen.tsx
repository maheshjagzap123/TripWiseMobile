import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { Map, Clock, CheckCircle, AlertCircle } from 'lucide-react-native';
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
import { webScrollViewStyle, webScrollContentStyle } from '../utils/webStyles';
import { CreateTripScreen } from './CreateTripScreen';
import { TripDetailScreen } from './TripDetailScreen';

// API service
import {
  getTripSummary,
  getTripList,
  TripSummary,
  TripItem,
} from '../services/trips';

export const TripDashboardScreen: React.FC = () => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;
  const { user, isAuthenticated, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<BottomTab>('Trips');
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [showCreateTrip, setShowCreateTrip] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<TripItem | null>(null);

  // ── Data state ───────────────────────────────────────────────────────────────
  const [summary, setSummary] = useState<TripSummary>({
    totalTrips: 0,
    upcomingTrips: 0,
    completedTrips: 0,
    cancelledTrips: 0,
  });
  const [trips, setTrips] = useState<TripItem[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Auth guard ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (isAuthenticated && !user) {
      logout();
    }
  }, [isAuthenticated, user]);

  // ── Fetch dashboard data ─────────────────────────────────────────────────────
  const fetchDashboard = useCallback(async (silent = false) => {
    if (!silent) setLoadingData(true);
    setError(null);
    try {
      const [summaryData, listData] = await Promise.all([
        getTripSummary(),
        getTripList({ page: 1, pageSize: 10 }),
      ]);
      setSummary(summaryData);
      setTrips(listData.items);
    } catch (err: any) {
      console.log('[Dashboard] fetch error:', err.message);
      setError(err.message || 'Failed to load dashboard. Pull down to retry.');
    } finally {
      setLoadingData(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboard(true);
  };

  // ── Helpers ──────────────────────────────────────────────────────────────────
  const getAvatarLabel = (): string => {
    if (user?.avatar) return user.avatar;
    if (!user?.fullName) return 'TW';
    const parts = user.fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleTripPress = (trip: TripItem) => {
    setSelectedTrip(trip);
  };

  const handleCreateTrip = () => {
    setShowCreateTrip(true);
  };

  const handleLogoutConfirm = async () => {
    setLogoutDialogVisible(false);
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
    }
  };

  // ── Show Trip Detail Screen ──────────────────────────────────────────────────
  if (selectedTrip) {
    return (
      <TripDetailScreen
        trip={selectedTrip}
        onBack={() => { setSelectedTrip(null); fetchDashboard(); }}
      />
    );
  }

  // ── Show Create Trip Screen ──────────────────────────────────────────────────
  if (showCreateTrip) {
    return (
      <CreateTripScreen
        onBack={() => setShowCreateTrip(false)}
        onCreated={() => {
          setShowCreateTrip(false);
          fetchDashboard();
        }}
      />
    );
  }

  // ── Loading skeleton ─────────────────────────────────────────────────────────
  if (loadingData) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: c.background }]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <DashboardHeader
          userName={user?.fullName ?? 'Traveler'}
          avatarLabel={getAvatarLabel()}
          onLogoutPress={() => setLogoutDialogVisible(true)}
          loggingOut={loggingOut}
        />
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={c.primary} />
          <Text style={[styles.loadingText, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
            Loading your trips...
          </Text>
        </View>
        <BottomNavigation activeTab={activeTab} onTabPress={setActiveTab} />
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
  }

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
        contentContainerStyle={[styles.scrollContent, webScrollContentStyle]}
        style={webScrollViewStyle}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={c.primary}
            colors={[c.primary]}
          />
        }
      >
        {/* Error banner */}
        {error && (
          <View style={[styles.errorBanner, { backgroundColor: '#FEF2F2', borderColor: '#FECACA' }]}>
            <AlertCircle size={16} color={c.danger} style={{ marginRight: 8 }} />
            <Text style={[styles.errorText, { color: c.danger, fontFamily: theme.typography.fontFamily.regular }]}>
              {error}
            </Text>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <StatsCard
            icon={<Map size={18} color={c.primary} strokeWidth={2} />}
            value={summary.totalTrips}
            label="Trips"
            accentColor={c.primary}
          />
          <View style={styles.statGap} />
          <StatsCard
            icon={<Clock size={18} color="#0EA5E9" strokeWidth={2} />}
            value={summary.upcomingTrips}
            label="Upcoming"
            accentColor="#0EA5E9"
          />
          <View style={styles.statGap} />
          <StatsCard
            icon={<CheckCircle size={18} color={c.success} strokeWidth={2} />}
            value={summary.completedTrips}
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
        {trips.length === 0 ? (
          <EmptyState onCreatePress={handleCreateTrip} />
        ) : (
          trips.map((trip) => (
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
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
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
