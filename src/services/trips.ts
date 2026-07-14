import AsyncStorage from "@react-native-async-storage/async-storage";
import { FUNCTIONS_URL, ANON_KEY } from "../lib/supabase";

export type TripStatus = "upcoming" | "completed" | "cancelled";

export interface TripItem {
  id: string;
  tripName: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  memberCount: number;
  totalExpense: number;
  coverImageUrl: string | null;
}

export interface TripSummary {
  totalTrips: number;
  upcomingTrips: number;
  completedTrips: number;
  cancelledTrips: number;
}

export interface TripListResponse {
  items: TripItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  mobileNumber: string | null;
  profileImageUrl: string | null;
  gender: number;
  dateOfBirth: string | null;
  preferredCurrency: string | null;
  city: string | null;
  country: string | null;
  travelStyle: string | null;
  interests: string[] | null;
}

export interface CreateTripRequest {
  tripName: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImageUrl?: string;
}

async function callTripsApi<T = any>(method: string, path: string, body?: object): Promise<T> {
  const token = await AsyncStorage.getItem("auth_token");
  console.log('[Trips API] Token present:', !!token);
  
  if (!token) throw new Error("Not authenticated");

  const url = `${FUNCTIONS_URL}/trips${path}`;
  console.log('[Trips API] Request:', { method, url, body });
  
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      apikey: ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  console.log('[Trips API] Response status:', res.status);
  
  const payload = await res.json();
  console.log('[Trips API] Response payload:', payload);
  
  if (payload.success) return payload.data as T;
  throw new Error(payload.error || payload.message || "Request failed");
}

export async function getMyProfile(): Promise<UserProfile> {
  return callTripsApi<UserProfile>("GET", "/me");
}

export async function getTripSummary(): Promise<TripSummary> {
  return callTripsApi<TripSummary>("GET", "/summary");
}

export async function getTripList(params?: {
  page?: number;
  pageSize?: number;
  status?: TripStatus | "";
  search?: string;
}): Promise<TripListResponse> {
  const qs = new URLSearchParams();
  if (params?.page) qs.set("page", String(params.page));
  if (params?.pageSize) qs.set("pageSize", String(params.pageSize));
  if (params?.status) qs.set("status", params.status);
  if (params?.search) qs.set("search", params.search);
  const query = qs.toString() ? `?${qs.toString()}` : "";
  return callTripsApi<TripListResponse>("GET", `/${query}`);
}

export async function createTrip(data: CreateTripRequest): Promise<TripItem> {
  return callTripsApi<TripItem>("POST", "/", data);
}
