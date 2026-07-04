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
// HTTP — not HTTPS. Expo Go cannot bypass self-signed TLS certs.
// NSAllowsArbitraryLoads is set in app.json to permit this on iOS.
const BASE_URL = `http://${HOST}:${PORT}/api/auth`;

console.log('[auth] BASE_URL ->', BASE_URL);

async function request(method: string, path: string, body?: object): Promise<any> {
  const url = `${BASE_URL}${path}`;
  console.log('[auth] -->', method, url);

  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  console.log('[auth] <--', response.status, text);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${text}`);
  }

  return JSON.parse(text);
}

export async function ping(): Promise<string> {
  const data = await request('GET', '/ping');
  return data.data;
}

export async function sendOtp(identifier: string): Promise<string> {
  const data = await request('POST', '/send-otp', { identifier });
  return data.data;
}

export async function verifyOtpRequest(identifier: string, otp: string): Promise<VerifyOtpResponse> {
  const data = await request('POST', '/verify-otp', { identifier, otp });
  return data.data;
}

export async function registerRequest(payload: any): Promise<{ userId: string; message: string }> {
  const data = await request('POST', '/register', payload);
  return data.data;
}

export default { ping, sendOtp, verifyOtpRequest, registerRequest };
