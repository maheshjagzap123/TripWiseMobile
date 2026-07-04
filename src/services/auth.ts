export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

export interface VerifyOtpResponse {
  status: 'authenticated' | 'partial' | 'register' | 'invalid';
  token?: string;
  user?: any | null;
  userId?: string | null;
  identifier?: string | null;
}

const HOST = '172.20.10.2';
const PORT = 5091;
const BASE_URL = `http://${HOST}:${PORT}/api/auth`;

console.log('[auth] ========================================');
console.log('[auth] BASE_URL ->', BASE_URL);
console.log('[auth] HOST ->', HOST);
console.log('[auth] PORT ->', PORT);
console.log('[auth] ========================================');

async function request<T = any>(method: string, path: string, body?: object): Promise<T> {
  const url = `${BASE_URL}${path}`;
  console.log('\n[auth] 📤 REQUEST START');
  console.log('[auth] Method:', method);
  console.log('[auth] URL:', url);
  console.log('[auth] Body:', body ? JSON.stringify(body) : 'none');

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });

    console.log('[auth] Status:', response.status);
    console.log('[auth] Status Text:', response.statusText);

    const text = await response.text();
    console.log('[auth] Raw Response:', text);

    let payload: any = null;
    if (text) {
      try {
        payload = JSON.parse(text);
        console.log('[auth] Parsed Payload:', JSON.stringify(payload, null, 2));
      } catch (parseErr) {
        console.log('[auth] ❌ JSON Parse Error:', parseErr);
        payload = null;
      }
    }

    if (payload && typeof payload === 'object' && 'success' in payload && 'data' in payload) {
      if (payload.success) {
        console.log('[auth] ✅ SUCCESS - Returning data:', payload.data);
        console.log('[auth] 📥 REQUEST END\n');
        return payload.data as T;
      }

      console.log('[auth] ❌ API Error:', payload.error);
      console.log('[auth] 📥 REQUEST END\n');
      throw new Error(payload.error || 'Request failed');
    }

    if (!response.ok) {
      console.log('[auth] ❌ HTTP Error:', response.status);
      console.log('[auth] 📥 REQUEST END\n');
      throw new Error(payload?.error || payload?.message || `HTTP ${response.status}`);
    }

    console.log('[auth] ✅ Returning payload:', payload);
    console.log('[auth] 📥 REQUEST END\n');
    return payload as T;
  } catch (error: any) {
    console.log('[auth] ❌ FETCH ERROR:', error.message);
    console.log('[auth] Error Stack:', error.stack);
    console.log('[auth] 📥 REQUEST END\n');
    throw error;
  }
}

export async function ping(): Promise<string> {
  console.log('[auth] >>> ping() called');
  try {
    const data = await request<string>('GET', '/ping');
    console.log('[auth] <<< ping() returned:', data);
    return data;
  } catch (error) {
    console.log('[auth] <<< ping() threw error:', error);
    throw error;
  }
}

export async function sendOtp(identifier: string): Promise<string> {
  console.log('[auth] >>> sendOtp() called with identifier:', identifier);
  try {
    const data = await request<string>('POST', '/send-otp', { identifier });
    console.log('[auth] <<< sendOtp() returned:', data);
    return data;
  } catch (error) {
    console.log('[auth] <<< sendOtp() threw error:', error);
    throw error;
  }
}

export async function verifyOtpRequest(identifier: string, otp: string): Promise<VerifyOtpResponse> {
  console.log('[auth] >>> verifyOtpRequest() called with identifier:', identifier, 'otp:', otp);
  try {
    const data = await request<VerifyOtpResponse>('POST', '/verify-otp', { identifier, otp });
    console.log('[auth] <<< verifyOtpRequest() returned:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.log('[auth] <<< verifyOtpRequest() threw error:', error);
    throw error;
  }
}

export async function registerRequest(payload: any): Promise<{ userId: string; message: string }> {
  console.log('[auth] >>> registerRequest() called with payload:', JSON.stringify(payload, null, 2));
  try {
    const data = await request<{ userId: string; message: string }>('POST', '/register', payload);
    console.log('[auth] <<< registerRequest() returned:', data);
    return data;
  } catch (error) {
    console.log('[auth] <<< registerRequest() threw error:', error);
    throw error;
  }
}

export default { ping, sendOtp, verifyOtpRequest, registerRequest };
