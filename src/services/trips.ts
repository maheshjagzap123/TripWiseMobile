import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Base config ─────────────────────────────────────────────────────────────
const HOST = '172.20.10.2';
const PORT = 5091;
const BASE_URL = `http://${HOST}:${PORT}/api`;

// ─── Shared types ─────────────────────────────────────────────────────────────
export type TripStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface TripItem {
  id: string;
  tripName: string;
  destination: string;
  startDate: string;       // ISO 8601
  endDate: string;         // ISO 8601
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
  startDate: string;   // ISO 8601
  endDate: string;     // ISO 8601
  coverImageUrl?: string;
}

// ─── HTTP helper ──────────────────────────────────────────────────────────────
async function request<T = any>(
  method: string,
  path: string,
  body?: object,
): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const token = await AsyncStorage.getItem('auth_token');

  console.log(`\n[trips] 📤 ${method} ${url}`);
  if (body) console.log('[trips] Body:', JSON.stringify(body));

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    console.log('[trips] Status:', response.status);
    const text = await response.text();

    let payload: any = null;
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = null;
      }
    }

    // Unwrap ApiResponse<T> envelope
    if (payload && typeof payload === 'object' && 'success' in payload) {
      if (payload.success) {
        console.log('[trips] ✅ Success');
        return payload.data as T;
      }
      console.log('[trips] ❌ API error:', payload.error);
      throw new Error(payload.error || 'Request failed');
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return payload as T;
  } catch (err: any) {
    console.log('[trips] ❌ FETCH ERROR:', err.message);
    throw err;
  }
}

// ─── Public API functions ─────────────────────────────────────────────────────

/** GET /api/trips/summary */
export async function getTripSummary(): Promise<TripSummary> {
  return request<TripSummary>('GET', '/trips/summary');
}

/** GET /api/trips?page=&pageSize=&status=&search= */
export async function getTripList(params?: {
  page?: number;
  pageSize?: number;
  status?: TripStatus | '';
  search?: string;
}): Promise<TripListResponse> {
  const qs = new URLSearchParams();
  if (params?.page)     qs.set('page',     String(params.page));
  if (params?.pageSize) qs.set('pageSize', String(params.pageSize));
  if (params?.status)   qs.set('status',   params.status);
  if (params?.search)   qs.set('search',   params.search);

  const query = qs.toString() ? `?${qs.toString()}` : '';
  return request<TripListResponse>('GET', `/trips${query}`);
}

/** POST /api/trips */
export async function createTrip(data: CreateTripRequest): Promise<TripItem> {
  return request<TripItem>('POST', '/trips', data);
}

/** GET /api/users/me */
export async function getMyProfile(): Promise<UserProfile> {
  return request<UserProfile>('GET', '/users/me');
}
