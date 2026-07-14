import AsyncStorage from "@react-native-async-storage/async-storage";
import { FUNCTIONS_URL, ANON_KEY } from "../lib/supabase";

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: string | null;
  currency: string;
  expenseDate: string;
  notes: string | null;
  paidBy: string;
  paidByUserId: string;
  participants: { user_id: string; share_amount: number; settlement_status: string }[];
  createdAt: string;
}

export interface TripMember {
  userId: string;
  name: string;
  email: string | null;
  role: string;
}

export interface BalanceInfo {
  userId: string;
  name: string;
  balance: number;
}

export interface Settlement {
  from: string;
  fromUserId: string;
  to: string;
  toUserId: string;
  amount: number;
}

export interface TripBalances {
  totalExpense: number;
  memberBalances: BalanceInfo[];
  settlements: Settlement[];
}

export interface AddExpenseRequest {
  tripId: string;
  title: string;
  amount: number;
  category?: string;
  currency?: string;
  expenseDate?: string;
  participants?: string[];
  notes?: string;
}

async function callExpensesApi<T = any>(method: string, path: string, body?: object): Promise<T> {
  const token = await AsyncStorage.getItem("auth_token");
  if (!token) throw new Error("Not authenticated");

  const url = `${FUNCTIONS_URL}/expenses/${path}`;
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      apikey: ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const payload = await res.json();
  if (payload.success) return payload.data as T;
  throw new Error(payload.error || payload.message || "Request failed");
}

export async function addExpense(data: AddExpenseRequest) {
  return callExpensesApi("POST", "add", data);
}

export async function getTripExpenses(tripId: string): Promise<ExpenseItem[]> {
  return callExpensesApi<ExpenseItem[]>("GET", `trip/${tripId}`);
}

export async function getTripBalances(tripId: string): Promise<TripBalances> {
  return callExpensesApi<TripBalances>("GET", `balances/${tripId}`);
}

export async function getTripMembers(tripId: string): Promise<TripMember[]> {
  return callExpensesApi<TripMember[]>("GET", `members/${tripId}`);
}

export async function settleUp(tripId: string, toUserId: string, amount: number) {
  return callExpensesApi("POST", "settle", { tripId, toUserId, amount });
}
