import { ping } from './auth';

export async function testPingApi() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║     TESTING PING API                ║');
  console.log('╚════════════════════════════════════╝\n');

  try {
    console.log('🔍 Calling ping()...');
    const result = await ping();
    
    console.log('\n✅ PING API IS WORKING!');
    console.log('Result:', result);
    console.log('\n╔════════════════════════════════════╗');
    console.log('║     PING TEST PASSED ✅             ║');
    console.log('╚════════════════════════════════════╝\n');
    
    return true;
  } catch (error) {
    console.log('\n❌ PING API FAILED!');
    console.log('Error:', error);
    console.log('\n╔════════════════════════════════════╗');
    console.log('║     PING TEST FAILED ❌             ║');
    console.log('╚════════════════════════════════════╝\n');
    
    return false;
  }
}
