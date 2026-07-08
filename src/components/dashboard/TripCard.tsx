import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { MapPin, Calendar, Users, Wallet } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { TripItem, TripStatus } from '../../services/trips';

interface TripCardProps {
  trip: TripItem;
  onPress?: (trip: TripItem) => void;
}

const STATUS_CONFIG: Record<TripStatus, { label: string; bg: string; text: string }> = {
  Upcoming:  { label: 'Upcoming',  bg: '#EFF6FF', text: '#2563EB' },
  Completed: { label: 'Completed', bg: '#F0FDF4', text: '#16A34A' },
  Cancelled: { label: 'Cancelled', bg: '#FEF2F2', text: '#DC2626' },
};

const formatCurrency = (amount: number, currency = '₹') => {
  if (amount === 0) return 'N/A';
  return `${currency}${amount.toLocaleString('en-IN')}`;
};

const formatDate = (iso: string): string => {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
};

export const TripCard: React.FC<TripCardProps> = ({ trip, onPress }) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const statusCfg = STATUS_CONFIG[trip.status];

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(trip)}
      style={[
        styles.card,
        {
          backgroundColor: c.card,
          borderColor: c.border,
          borderRadius: 20,
          shadowColor: c.shadow,
        },
      ]}
    >
      {/* Cover Image */}
      <View style={styles.imageContainer}>
        {trip.coverImageUrl ? (
          <Image
            source={{ uri: trip.coverImageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder, { backgroundColor: c.divider }]}>
            <MapPin size={32} color={c.textMuted} strokeWidth={1.2} />
          </View>
        )}
        {/* Status badge over image */}
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: statusCfg.bg },
          ]}
        >
          <View
            style={[styles.statusDot, { backgroundColor: statusCfg.text }]}
          />
          <Text
            style={[
              styles.statusText,
              { color: statusCfg.text, fontFamily: theme.typography.fontFamily.bold },
            ]}
          >
            {statusCfg.label}
          </Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text
          style={[
            styles.tripName,
            { color: c.text, fontFamily: theme.typography.fontFamily.bold },
          ]}
          numberOfLines={1}
        >
          {trip.tripName}
        </Text>

        {/* Row: destination + dates */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MapPin size={13} color={c.primary} style={styles.metaIcon} />
            <Text
              style={[styles.metaText, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular }]}
              numberOfLines={1}
            >
              {trip.destination}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Calendar size={13} color={c.textMuted} style={styles.metaIcon} />
            <Text
              style={[styles.metaText, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}
              numberOfLines={1}
            >
              {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: c.divider }]} />

        {/* Row: members + expense */}
        <View style={styles.footerRow}>
          <View style={styles.footerItem}>
            <Users size={14} color={c.textMuted} style={styles.metaIcon} />
            <Text
              style={[
                styles.footerText,
                { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium },
              ]}
            >
              {trip.memberCount} Members
            </Text>
          </View>
          <View style={styles.footerItem}>
            <Wallet size={14} color={c.success} style={styles.metaIcon} />
            <Text
              style={[
                styles.footerText,
                { color: c.success, fontFamily: theme.typography.fontFamily.bold },
              ]}
            >
              {formatCurrency(trip.totalExpense)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderWidth: 1.5,
    overflow: 'hidden',
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  imageContainer: {
    height: 160,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
  content: {
    padding: 16,
  },
  tripName: {
    fontSize: 17,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  metaRow: {
    gap: 6,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    marginRight: 6,
  },
  metaText: {
    fontSize: 13,
    flex: 1,
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
  },
});
