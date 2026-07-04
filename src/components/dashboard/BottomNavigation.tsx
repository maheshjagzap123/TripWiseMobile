import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Map, Receipt, User } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';

export type BottomTab = 'Trips' | 'Expenses' | 'Profile';

interface BottomNavigationProps {
  activeTab?: BottomTab;
  onTabPress?: (tab: BottomTab) => void;
}

interface TabConfig {
  key: BottomTab;
  label: string;
  Icon: React.FC<{ size: number; color: string; strokeWidth?: number }>;
}

const TABS: TabConfig[] = [
  { key: 'Trips',    label: 'Trips',    Icon: Map },
  { key: 'Expenses', label: 'Expenses', Icon: Receipt },
  { key: 'Profile',  label: 'Profile',  Icon: User },
];

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab = 'Trips',
  onTabPress,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: c.card,
          borderTopColor: c.border,
          shadowColor: c.shadow,
        },
      ]}
    >
      {TABS.map(({ key, label, Icon }) => {
        const isActive = activeTab === key;
        const color = isActive ? c.primary : c.textMuted;

        return (
          <TouchableOpacity
            key={key}
            activeOpacity={0.7}
            onPress={() => onTabPress?.(key)}
            style={styles.tab}
          >
            {/* Active indicator pill */}
            {isActive && (
              <View style={[styles.activePill, { backgroundColor: c.transparentBg }]} />
            )}
            <Icon
              size={22}
              color={color}
              strokeWidth={isActive ? 2.2 : 1.6}
            />
            <Text
              style={[
                styles.label,
                {
                  color,
                  fontFamily: isActive
                    ? theme.typography.fontFamily.bold
                    : theme.typography.fontFamily.regular,
                },
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingVertical: 8,
    paddingBottom: 12,
    elevation: 12,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    position: 'relative',
  },
  activePill: {
    position: 'absolute',
    top: 0,
    width: 48,
    height: 3,
    borderRadius: 2,
  },
  label: {
    fontSize: 11,
    marginTop: 4,
    letterSpacing: 0.2,
  },
});
