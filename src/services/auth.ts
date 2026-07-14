import { FUNCTIONS_URL, ANON_KEY } from "../lib/supabase";

export interface VerifyOtpResponse {
  status: "authenticated" | "partial" | "register" | "invalid";
  token?: string;
  user?: any | null;
  identifier?: string | null;
}

async function callFunction<T = any>(fnName: string, body: object): Promise<T> {
  const res = await fetch(`${FUNCTIONS_URL}/${fnName}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: ANON_KEY,
    },
    body: JSON.stringify(body),
  });

  const payload = await res.json();

  if (payload.success && "data" in payload) return payload.data as T;
  if (payload.success) return payload as T;
  throw new Error(payload.error || payload.message || "Request failed");
}

export async function sendOtp(identifier: string): Promise<string> {
  return callFunction<string>("send-otp", { identifier });
}

export async function verifyOtpRequest(identifier: string, otp: string): Promise<VerifyOtpResponse> {
  return callFunction<VerifyOtpResponse>("verify-otp", { identifier, otp });
}

export async function registerRequest(payload: any): Promise<{ userId: string; token: string; message: string }> {
  return callFunction("register", payload);
}

export default { sendOtp, verifyOtpRequest, registerRequest };
