import { sendOtp } from './auth';
import { FUNCTIONS_URL, ANON_KEY } from '../lib/supabase';

export async function testApiConnectivity() {
  console.log('=== Supabase API Connectivity Test ===\n');

  try {
    console.log('1. Testing Supabase Edge Function reachability...');
    const res = await fetch(`${FUNCTIONS_URL}/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY },
      body: JSON.stringify({ identifier: "" }),
    });
    const data = await res.json();
    console.log('✅ Edge Function reachable:', data);
  } catch (error: any) {
    console.log('❌ Connection failed:', error.message);
    return;
  }

  console.log('\n=== Test Complete ===');
}
