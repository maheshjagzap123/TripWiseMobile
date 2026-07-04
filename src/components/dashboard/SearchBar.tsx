import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Search } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';

interface SearchBarProps {
  onPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onPress }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: c.card,
          borderColor: c.border,
          borderRadius: theme.borderRadius.xl,
          shadowColor: c.shadow,
        },
      ]}
    >
      <Search size={18} color={c.textMuted} style={styles.icon} />
      <Text
        style={[
          styles.placeholder,
          { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular },
        ]}
      >
        Search your trips...
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  icon: {
    marginRight: 10,
  },
  placeholder: {
    fontSize: 14,
    flex: 1,
  },
});
