import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Plus, Wallet, Users, Receipt } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { TripItem } from '../services/trips';
import {
  getTripExpenses,
  getTripBalances,
  ExpenseItem,
  TripBalances,
} from '../services/expenses';
import { AddExpenseScreen } from './AddExpenseScreen';

interface TripDetailScreenProps {
  trip: TripItem;
  onBack: () => void;
}

export const TripDetailScreen: React.FC<TripDetailScreenProps> = ({ trip, onBack }) => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;

  const [activeSection, setActiveSection] = useState<'expenses' | 'balances'>('expenses');
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [balances, setBalances] = useState<TripBalances | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [expData, balData] = await Promise.all([
        getTripExpenses(trip.id),
        getTripBalances(trip.id),
      ]);
      setExpenses(expData);
      setBalances(balData);
    } catch (err: any) {
      console.log('[TripDetail] error:', err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [trip.id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const onRefresh = () => { setRefreshing(true); fetchData(true); };

  if (showAddExpense) {
    return (
      <AddExpenseScreen
        tripId={trip.id}
        onBack={() => setShowAddExpense(false)}
        onAdded={() => { setShowAddExpense(false); fetchData(); }}
      />
    );
  }

  const formatCurrency = (amt: number) => `₹${amt.toLocaleString('en-IN')}`;
  const formatDate = (iso: string) => {
    try { return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }); }
    catch { return iso; }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={24} color={c.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]} numberOfLines={1}>
            {trip.tripName}
          </Text>
          <Text style={[styles.headerSub, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
            {trip.destination}
          </Text>
        </View>
        <TouchableOpacity onPress={() => setShowAddExpense(true)} style={[styles.addBtn, { backgroundColor: c.primary }]}>
          <Plus size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Total Expense Card */}
      <View style={[styles.totalCard, { backgroundColor: c.card, borderColor: c.border }]}>
        <Wallet size={20} color={c.primary} />
        <Text style={[styles.totalLabel, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular }]}>Total Spent</Text>
        <Text style={[styles.totalAmount, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
          {formatCurrency(balances?.totalExpense || 0)}
        </Text>
      </View>

      {/* Tab Switcher */}
      <View style={[styles.tabs, { borderColor: c.border }]}>
        <TouchableOpacity
          style={[styles.tab, activeSection === 'expenses' && { borderBottomColor: c.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveSection('expenses')}
        >
          <Receipt size={16} color={activeSection === 'expenses' ? c.primary : c.textMuted} />
          <Text style={[styles.tabText, { color: activeSection === 'expenses' ? c.primary : c.textMuted, fontFamily: theme.typography.fontFamily.medium }]}>
            Expenses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeSection === 'balances' && { borderBottomColor: c.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveSection('balances')}
        >
          <Users size={16} color={activeSection === 'balances' ? c.primary : c.textMuted} />
          <Text style={[styles.tabText, { color: activeSection === 'balances' ? c.primary : c.textMuted, fontFamily: theme.typography.fontFamily.medium }]}>
            Balances
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.center}><ActivityIndicator size="large" color={c.primary} /></View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.primary} colors={[c.primary]} />}
        >
          {activeSection === 'expenses' ? (
            expenses.length === 0 ? (
              <View style={styles.empty}>
                <Receipt size={48} color={c.textMuted} />
                <Text style={[styles.emptyText, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
                  No expenses yet. Tap + to add one.
                </Text>
              </View>
            ) : (
              expenses.map((exp) => (
                <View key={exp.id} style={[styles.expenseCard, { backgroundColor: c.card, borderColor: c.border }]}>
                  <View style={styles.expenseRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.expenseTitle, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>{exp.title}</Text>
                      <Text style={[styles.expenseMeta, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
                        Paid by {exp.paidBy} • {formatDate(exp.expenseDate)}
                      </Text>
                      {exp.category && (
                        <View style={[styles.categoryBadge, { backgroundColor: c.transparentBg || '#EFF6FF' }]}>
                          <Text style={[styles.categoryText, { color: c.primary, fontFamily: theme.typography.fontFamily.medium }]}>{exp.category}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.expenseAmount, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
                      {formatCurrency(exp.amount)}
                    </Text>
                  </View>
                  <View style={[styles.splitInfo, { borderTopColor: c.divider || c.border }]}>
                    <Text style={[styles.splitText, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.regular }]}>
                      Split among {exp.participants.length} • {formatCurrency(exp.participants[0]?.share_amount || 0)} each
                    </Text>
                  </View>
                </View>
              ))
            )
          ) : (
            // Balances section
            <View>
              {balances?.settlements && balances.settlements.length > 0 ? (
                <>
                  <Text style={[styles.sectionLabel, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.bold }]}>
                    WHO OWES WHOM
                  </Text>
                  {balances.settlements.map((s, i) => (
                    <View key={i} style={[styles.settlementCard, { backgroundColor: c.card, borderColor: c.border }]}>
                      <View style={styles.settlementRow}>
                        <View style={[styles.avatar, { backgroundColor: '#FEE2E2' }]}>
                          <Text style={styles.avatarText}>{s.from[0]}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.settlementName, { color: c.text, fontFamily: theme.typography.fontFamily.medium }]}>
                            {s.from}
                          </Text>
                          <Text style={[styles.settlementAction, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
                            owes {s.to}
                          </Text>
                        </View>
                        <Text style={[styles.settlementAmount, { color: c.danger || '#DC2626', fontFamily: theme.typography.fontFamily.bold }]}>
                          {formatCurrency(s.amount)}
                        </Text>
                      </View>
                    </View>
                  ))}
                </>
              ) : (
                <View style={styles.empty}>
                  <Users size={48} color={c.textMuted} />
                  <Text style={[styles.emptyText, { color: c.textMuted, fontFamily: theme.typography.fontFamily.regular }]}>
                    All settled up! No pending balances.
                  </Text>
                </View>
              )}

              {balances?.memberBalances && balances.memberBalances.length > 0 && (
                <>
                  <Text style={[styles.sectionLabel, { color: c.textSecondary, fontFamily: theme.typography.fontFamily.bold, marginTop: 24 }]}>
                    MEMBER BALANCES
                  </Text>
                  {balances.memberBalances.map((m) => (
                    <View key={m.userId} style={[styles.balanceRow, { borderBottomColor: c.divider || c.border }]}>
                      <Text style={[styles.balanceName, { color: c.text, fontFamily: theme.typography.fontFamily.medium }]}>{m.name}</Text>
                      <Text style={[styles.balanceAmount, { color: m.balance >= 0 ? (c.success || '#16A34A') : (c.danger || '#DC2626'), fontFamily: theme.typography.fontFamily.bold }]}>
                        {m.balance >= 0 ? '+' : ''}{formatCurrency(Math.abs(m.balance))}
                      </Text>
                    </View>
                  ))}
                </>
              )}
            </View>
          )}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { height: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 17 },
  headerSub: { fontSize: 12 },
  addBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  totalCard: { marginHorizontal: 16, padding: 16, borderRadius: 16, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  totalLabel: { fontSize: 13, flex: 1 },
  totalAmount: { fontSize: 22 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, marginHorizontal: 16 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, gap: 6 },
  tabText: { fontSize: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: 16 },
  empty: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 14, textAlign: 'center' },
  expenseCard: { borderRadius: 14, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  expenseRow: { flexDirection: 'row', padding: 14, alignItems: 'flex-start' },
  expenseTitle: { fontSize: 15, marginBottom: 4 },
  expenseMeta: { fontSize: 12 },
  categoryBadge: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, alignSelf: 'flex-start' },
  categoryText: { fontSize: 11 },
  expenseAmount: { fontSize: 16 },
  splitInfo: { borderTopWidth: 1, paddingHorizontal: 14, paddingVertical: 8 },
  splitText: { fontSize: 12 },
  sectionLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 12, marginLeft: 4 },
  settlementCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 10 },
  settlementRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 14, fontWeight: '700', color: '#DC2626' },
  settlementName: { fontSize: 14 },
  settlementAction: { fontSize: 12 },
  settlementAmount: { fontSize: 16 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1 },
  balanceName: { fontSize: 14 },
  balanceAmount: { fontSize: 14 },
});
