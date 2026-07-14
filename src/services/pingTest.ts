import { FUNCTIONS_URL, ANON_KEY } from '../lib/supabase';

export async function testPingApi() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║     TESTING SUPABASE CONNECTION     ║');
  console.log('╚════════════════════════════════════╝\n');

  try {
    const res = await fetch(`${FUNCTIONS_URL}/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY },
      body: JSON.stringify({ identifier: "" }),
    });
    const data = await res.json();
    console.log('\n✅ SUPABASE IS WORKING!');
    console.log('Result:', data);
    return true;
  } catch (error: any) {
    console.log('\n❌ SUPABASE CONNECTION FAILED!');
    console.log('Error:', error.message);
    return false;
  }
}
