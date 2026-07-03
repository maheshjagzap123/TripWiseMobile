import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  SafeAreaView,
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

  // Initial calculation values
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Decode selected value or set default to 1995-01-01
  const initialDate = selectedValue ? new Date(selectedValue) : new Date('1995-01-01');
  const [selectedDay, setSelectedDay] = useState(initialDate.getDate() || 1);
  const [selectedMonth, setSelectedMonth] = useState(initialDate.getMonth() || 0); // 0-indexed
  const [selectedYear, setSelectedYear] = useState(initialDate.getFullYear() || 1995);

  const handleConfirm = () => {
    // Format Month
    const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
    const formattedDay = String(selectedDay).padStart(2, '0');
    const dateStr = `${selectedYear}-${formattedMonth}-${formattedDay}`;
    onDateChange(dateStr);
    setModalVisible(false);
  };

  const getFormattedDisplayDate = () => {
    if (!selectedValue) return placeholder;
    const date = new Date(selectedValue);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: c.overlay }]}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: c.card,
                borderRadius: theme.borderRadius.xl,
                borderWidth: 1,
                borderColor: c.border,
              },
            ]}
          >
            {/* Header */}
            <View style={styles.header}>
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
                Select Date of Birth
              </Text>
            </View>

            {/* Selection Columns */}
            <View style={styles.columnsContainer}>
              {/* Day column */}
              <View style={styles.column}>
                <Text style={[styles.colHeader, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>Day</Text>
                <ScrollView contentContainerStyle={styles.scrollCol} showsVerticalScrollIndicator={false}>
                  {days.map((d) => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => setSelectedDay(d)}
                      style={[
                        styles.cell,
                        d === selectedDay && { backgroundColor: c.transparentBg, borderRadius: 8 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.cellText,
                          { color: d === selectedDay ? c.primary : c.text },
                          d === selectedDay && { fontFamily: theme.typography.fontFamily.bold },
                        ]}
                      >
                        {d}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Month Column */}
              <View style={[styles.column, { flex: 2 }]}>
                <Text style={[styles.colHeader, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>Month</Text>
                <ScrollView contentContainerStyle={styles.scrollCol} showsVerticalScrollIndicator={false}>
                  {months.map((m, index) => (
                    <TouchableOpacity
                      key={m}
                      onPress={() => setSelectedMonth(index)}
                      style={[
                        styles.cell,
                        index === selectedMonth && { backgroundColor: c.transparentBg, borderRadius: 8 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.cellText,
                          { color: index === selectedMonth ? c.primary : c.text },
                          index === selectedMonth && { fontFamily: theme.typography.fontFamily.bold },
                        ]}
                      >
                        {m}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Year Column */}
              <View style={styles.column}>
                <Text style={[styles.colHeader, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>Year</Text>
                <ScrollView contentContainerStyle={styles.scrollCol} showsVerticalScrollIndicator={false}>
                  {years.map((y) => (
                    <TouchableOpacity
                      key={y}
                      onPress={() => setSelectedYear(y)}
                      style={[
                        styles.cell,
                        y === selectedYear && { backgroundColor: c.transparentBg, borderRadius: 8 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.cellText,
                          { color: y === selectedYear ? c.primary : c.text },
                          y === selectedYear && { fontFamily: theme.typography.fontFamily.bold },
                        ]}
                      >
                        {y}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            {/* Actions */}
            <View style={[styles.actions, { borderTopColor: c.divider }]}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.actionBtn}
              >
                <Text style={{ color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirm}
                style={[styles.actionBtn, styles.confirmBtn, { backgroundColor: c.primary, borderRadius: theme.borderRadius.md }]}
              >
                <Text style={{ color: '#FFFFFF', fontFamily: theme.typography.fontFamily.bold }}>Confirm</Text>
              </TouchableOpacity>
            </View>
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxHeight: 400,
    overflow: 'hidden',
  },
  header: {
    padding: 16,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
  columnsContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  column: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
  },
  colHeader: {
    fontSize: 12,
    marginBottom: 8,
    opacity: 0.8,
  },
  scrollCol: {
    paddingBottom: 24,
  },
  cell: {
    paddingVertical: 10,
    width: '100%',
    alignItems: 'center',
  },
  cellText: {
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    padding: 12,
    justifyContent: 'flex-end',
    gap: 12,
  },
  actionBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtn: {
    minWidth: 100,
  },
});
