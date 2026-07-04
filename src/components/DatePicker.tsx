import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Platform,
  ScrollView,
} from 'react-native';
import { Calendar } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';

interface DatePickerProps {
  label: string;
  selectedValue: string; // YYYY-MM-DD format
  onDateChange: (dateString: string) => void;
  placeholder?: string;
  error?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

const COLUMN_ITEM_HEIGHT = 44;
const COLUMNS_HEIGHT = COLUMN_ITEM_HEIGHT * 5; // show ~5 items at once

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  selectedValue,
  onDateChange,
  placeholder = 'Select Date of Birth',
  error,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const [modalVisible, setModalVisible] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  // Decode selected value or default to 1995-01-01
  const parseInitial = () => {
    if (selectedValue) {
      const d = new Date(selectedValue);
      if (!isNaN(d.getTime())) {
        return { day: d.getDate(), month: d.getMonth(), year: d.getFullYear() };
      }
    }
    return { day: 1, month: 0, year: 1995 };
  };

  const initial = parseInitial();
  const [selectedDay, setSelectedDay] = useState(initial.day);
  const [selectedMonth, setSelectedMonth] = useState(initial.month);
  const [selectedYear, setSelectedYear] = useState(initial.year);

  const handleConfirm = () => {
    const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
    const formattedDay = String(selectedDay).padStart(2, '0');
    onDateChange(`${selectedYear}-${formattedMonth}-${formattedDay}`);
    setModalVisible(false);
  };

  const getFormattedDisplayDate = () => {
    if (!selectedValue) return placeholder;
    const date = new Date(selectedValue);
    if (isNaN(date.getTime())) return placeholder;
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderColumn = <T extends number | string>(
    items: T[],
    selected: T,
    onSelect: (val: T) => void,
    flex = 1,
  ) => (
    <View style={[styles.column, { flex }]}>
      <ScrollView
        style={{ height: COLUMNS_HEIGHT }}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {items.map((item) => {
          const isSelected = item === selected;
          return (
            <TouchableOpacity
              key={String(item)}
              onPress={() => onSelect(item)}
              style={[
                styles.cell,
                { height: COLUMN_ITEM_HEIGHT },
                isSelected && {
                  backgroundColor: c.transparentBg,
                  borderRadius: 8,
                },
              ]}
            >
              <Text
                style={[
                  styles.cellText,
                  { color: isSelected ? c.primary : c.text },
                  isSelected && { fontFamily: theme.typography.fontFamily.bold },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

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
              color: selectedValue ? c.text : c.textMuted,
              fontFamily: theme.typography.fontFamily.regular,
              fontSize: theme.typography.sizes.md,
            },
          ]}
        >
          {getFormattedDisplayDate()}
        </Text>
        <Calendar size={20} color={c.textSecondary} />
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
        transparent
        statusBarTranslucent
        onRequestClose={() => setModalVisible(false)}
      >
        {/* Tap backdrop to dismiss */}
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        />

        {/* Sheet slides up from bottom */}
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: c.card,
              borderTopLeftRadius: theme.borderRadius.xl,
              borderTopRightRadius: theme.borderRadius.xl,
              borderTopWidth: 1,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderColor: c.border,
            },
          ]}
        >
          {/* Handle bar */}
          <View style={styles.handleBar}>
            <View style={[styles.handle, { backgroundColor: c.border }]} />
          </View>

          {/* Title */}
          <Text
            style={[
              styles.title,
              {
                color: c.text,
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: theme.typography.sizes.lg,
              },
            ]}
          >
            Date of Birth
          </Text>

          {/* Column headers */}
          <View style={styles.columnsHeader}>
            <Text style={[styles.colHeader, { color: c.textSecondary, flex: 1, textAlign: 'center' }]}>Day</Text>
            <Text style={[styles.colHeader, { color: c.textSecondary, flex: 2, textAlign: 'center' }]}>Month</Text>
            <Text style={[styles.colHeader, { color: c.textSecondary, flex: 1, textAlign: 'center' }]}>Year</Text>
          </View>

          {/* Scrollable columns */}
          <View style={styles.columnsContainer}>
            {renderColumn(DAYS, selectedDay, setSelectedDay, 1)}
            {renderColumn(MONTHS, MONTHS[selectedMonth], (val) => setSelectedMonth(MONTHS.indexOf(val)), 2)}
            {renderColumn(years, selectedYear, setSelectedYear, 1)}
          </View>

          {/* Actions */}
          <View style={[styles.actions, { borderTopColor: c.divider }]}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.cancelBtn}
            >
              <Text style={{ color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium, fontSize: 15 }}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleConfirm}
              style={[styles.confirmBtn, { backgroundColor: c.primary, borderRadius: theme.borderRadius.md }]}
            >
              <Text style={{ color: '#FFFFFF', fontFamily: theme.typography.fontFamily.bold, fontSize: 15 }}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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

  // Modal
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    paddingBottom: Platform.OS === 'ios' ? 34 : 16, // safe area for iOS home bar
  },
  handleBar: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  title: {
    textAlign: 'center',
    paddingVertical: 12,
  },
  columnsHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  colHeader: {
    fontSize: 12,
    opacity: 0.7,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  columnsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  column: {
    alignItems: 'center',
  },
  cell: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: {
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    padding: 16,
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtn: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 110,
  },
});
