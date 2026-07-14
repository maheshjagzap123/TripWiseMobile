import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { TextField } from '../components/TextField';
import { Button } from '../components/Button';
import { addExpense, getTripMembers, TripMember } from '../services/expenses';
import { Alert } from '../utils/webAlert';

interface AddExpenseScreenProps {
  tripId: string;
  onBack: () => void;
  onAdded: () => void;
}

const CATEGORIES = ['Food', 'Transport', 'Accommodation', 'Shopping', 'Activities', 'Other'];

export const AddExpenseScreen: React.FC<AddExpenseScreenProps> = ({ tripId, onBack, onAdded }) => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [members, setMembers] = useState<TripMember[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getTripMembers(tripId).then((m) => {
      setMembers(m);
      setSelectedMembers(m.map((x) => x.userId)); // all selected by default
    }).catch(() => {});
  }, [tripId]);

  const toggleMember = (userId: string) => {
    setSelectedMembers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleSubmit = async () => {
    if (!title.trim()) { Alert.alert('Validation', 'Title is required'); return; }
    if (!amount || parseFloat(amount) <= 0) { Alert.alert('Validation', 'Enter a valid amount'); return; }
    if (selectedMembers.length === 0) { Alert.alert('Validation', 'Select at least one member to split with'); return; }

    setLoading(true);
    try {
      await addExpense({
        tripId,
        title: title.trim(),
        amount: parseFloat(amount),
        category: category || undefined,
        participants: selectedMembers,
        notes: notes.trim() || undefined,
      });
      Alert.alert('Success', 'Expense added and split!', [{ text: 'OK', onPress: onAdded }]);
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  const perPerson = amount && selectedMembers.length > 0
    ? (parseFloat(amount) / selectedMembers.length).toFixed(2)
    : '0.00';

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={24} color={c.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
          Add Expense
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TextField label="Title" placeholder="e.g. Dinner at Beach Shack" value={title} onChangeText={setTitle} />
        <TextField label="Amount (₹)" placeholder="0" value={amount} onChangeText={setAmount} keyboardType="numeric" />

        {/* Category Chips */}
        <Text style={[styles.label, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>Category</Text>
        <View style={styles.chips}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setCategory(category === cat ? '' : cat)}
              style={[
                styles.chip,
                { borderColor: category === cat ? c.primary : c.border, backgroundColor: category === cat ? (c.transparentBg || '#EFF6FF') : 'transparent' },
              ]}
            >
              <Text style={[styles.chipText, { color: category === cat ? c.primary : c.textSecondary, fontFamily: theme.typography.fontFamily.medium }]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextField label="Notes (optional)" placeholder="Any details..." value={notes} onChangeText={setNotes} />

        {/* Split Among */}
        <Text style={[styles.label, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.medium, marginTop: 8 }]}>
          Split Among ({selectedMembers.length} selected)
        </Text>
        {members.map((m) => (
          <TouchableOpacity
            key={m.userId}
            onPress={() => toggleMember(m.userId)}
            style={[styles.memberRow, { borderColor: selectedMembers.includes(m.userId) ? c.primary : c.border }]}
          >
            <View style={[styles.checkbox, { borderColor: c.primary, backgroundColor: selectedMembers.includes(m.userId) ? c.primary : 'transparent' }]}>
              {selectedMembers.includes(m.userId) && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.memberName, { color: c.text, fontFamily: theme.typography.fontFamily.regular }]}>{m.name}</Text>
          </TouchableOpacity>
        ))}

        {/* Split Preview */}
        {parseFloat(amount) > 0 && selectedMembers.length > 0 && (
          <View style={[styles.splitPreview, { backgroundColor: c.card, borderColor: c.border }]}>
            <Text style={[styles.splitPreviewText, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular }]}>
              Each person pays:
            </Text>
            <Text style={[styles.splitPreviewAmount, { color: c.primary, fontFamily: theme.typography.fontFamily.bold }]}>
              ₹{perPerson}
            </Text>
          </View>
        )}

        <View style={{ height: 16 }} />
        <Button title="Add & Split Expense" onPress={handleSubmit} loading={loading} />
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18 },
  content: { padding: 20, paddingBottom: 40 },
  label: { fontSize: 13, marginBottom: 8, marginLeft: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  chipText: { fontSize: 13 },
  memberRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1.5, marginBottom: 8, gap: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
  checkmark: { color: '#fff', fontSize: 13, fontWeight: '700' },
  memberName: { fontSize: 14 },
  splitPreview: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginTop: 16 },
  splitPreviewText: { fontSize: 14 },
  splitPreviewAmount: { fontSize: 20 },
});
