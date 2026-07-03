import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { ChevronDown, Check } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  label: string;
  options: DropdownOption[] | string[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  options,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
  error,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const [modalVisible, setModalVisible] = useState(false);

  // Normalize options to object array
  const normalizedOptions: DropdownOption[] = options.map((opt) => {
    if (typeof opt === 'string') {
      return { label: opt, value: opt };
    }
    return opt;
  });

  const selectedOption = normalizedOptions.find((opt) => opt.value === selectedValue);

  const handleSelect = (value: string) => {
    onValueChange(value);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          {
            color: error ? c.danger : c.textSecondary,
            fontFamily: theme.typography.fontFamily.medium,
            fontSize: theme.typography.sizes.sm,
          },
        ]}
      >
        {label}
      </Text>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setModalVisible(true)}
        style={[
          styles.selector,
          {
            borderColor: error ? c.danger : c.border,
            backgroundColor: theme.dark ? '#1E293B' : '#F8FAFC',
            borderRadius: theme.borderRadius.lg,
          },
        ]}
      >
        <Text
          style={[
            styles.valueText,
            {
              color: selectedOption ? c.text : c.textMuted,
              fontFamily: theme.typography.fontFamily.regular,
              fontSize: theme.typography.sizes.md,
            },
          ]}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <ChevronDown size={20} color={c.textSecondary} />
      </TouchableOpacity>

      {error ? (
        <Text
          style={[
            styles.errorText,
            {
              color: c.danger,
              fontFamily: theme.typography.fontFamily.regular,
              fontSize: theme.typography.sizes.xs,
            },
          ]}
        >
          {error}
        </Text>
      ) : null}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.modalOverlay, { backgroundColor: c.overlay }]}
          onPress={() => setModalVisible(false)}
        >
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: c.card,
                borderTopLeftRadius: theme.borderRadius.xl,
                borderTopRightRadius: theme.borderRadius.xl,
                borderTopWidth: 1,
                borderTopColor: c.border,
              },
            ]}
          >
            <View style={styles.sheetHeader}>
              <View style={[styles.dragIndicator, { backgroundColor: c.border }]} />
              <Text
                style={[
                  styles.sheetTitle,
                  {
                    color: c.text,
                    fontFamily: theme.typography.fontFamily.bold,
                    fontSize: theme.typography.sizes.lg,
                  },
                ]}
              >
                Select {label}
              </Text>
            </View>

            <FlatList
              data={normalizedOptions}
              keyExtractor={(item) => item.value}
              contentContainerStyle={styles.listContent}
              renderItem={({ item }) => {
                const isSelected = item.value === selectedValue;
                return (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => handleSelect(item.value)}
                    style={[
                      styles.optionItem,
                      { borderBottomColor: c.divider },
                      isSelected && { backgroundColor: c.transparentBg },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        {
                          color: isSelected ? c.primary : c.text,
                          fontFamily: isSelected
                            ? theme.typography.fontFamily.bold
                            : theme.typography.fontFamily.regular,
                          fontSize: theme.typography.sizes.md,
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && <Check size={20} color={c.primary} />}
                  </TouchableOpacity>
                );
              }}
            />
            <SafeAreaView style={styles.bottomSafety} />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    marginBottom: 6,
    marginLeft: 4,
  },
  selector: {
    height: 52,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  valueText: {
    flex: 1,
  },
  errorText: {
    marginTop: 4,
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '60%',
    width: '100%',
  },
  sheetHeader: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  dragIndicator: {
    width: 36,
    height: 5,
    borderRadius: 2.5,
    marginBottom: 12,
  },
  sheetTitle: {
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  optionItem: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
  },
  optionText: {
    flex: 1,
  },
  bottomSafety: {
    height: 20,
  },
});
