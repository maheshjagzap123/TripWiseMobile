/**
 * API Test Utility
 * 
 * Use this to test API connectivity directly from your app.
 * Add a debug button in your app that calls testApiConnectivity()
 */

import { ping, sendOtp, verifyOtpRequest } from './auth';

export async function testApiConnectivity() {
  console.log('=== API Connectivity Test ===\n');

  try {
    // Test 1: Ping
    console.log('1. Testing ping endpoint...');
    const pingResult = await ping();
    console.log('✅ Ping successful:', pingResult);
  } catch (error: any) {
    console.log('❌ Ping failed:', error.message);
    return;
  }

  try {
    // Test 2: Send OTP
    console.log('\n2. Testing send-otp endpoint...');
    const testEmail = 'test@example.com';
    const otpResult = await sendOtp(testEmail);
    console.log('✅ Send OTP successful:', otpResult);
  } catch (error: any) {
    console.log('❌ Send OTP failed:', error.message);
  }

  try {
    // Test 3: Verify OTP (with test code)
    console.log('\n3. Testing verify-otp endpoint...');
    const testEmail = 'test@example.com';
    const testOtp = '111111'; // Mock OTP for testing
    const verifyResult = await verifyOtpRequest(testEmail, testOtp);
    console.log('✅ Verify OTP successful:', verifyResult);
  } catch (error: any) {
    console.log('❌ Verify OTP failed:', error.message);
  }

  console.log('\n=== Test Complete ===');
}

/**
 * Manual URL Test
 * 
 * If the above fails, try this to get the exact URL being used:
 */
export function getDebugInfo() {
  const { Platform } = require('react-native');
  const Constants = require('expo-constants').default;

  try {
    const manifest: any = (Constants as any).manifest || (Constants as any).manifest2 || {};
    const debuggerHost = manifest?.debuggerHost as string | undefined;
    
    console.log('=== Debug Info ===');
    console.log('Platform:', Platform.OS);
    console.log('Debugger Host:', debuggerHost);
    console.log('Derived Host:', debuggerHost ? debuggerHost.split(':')[0] : 'N/A');
    console.log('Expected BASE_URL: https://' + (debuggerHost ? debuggerHost.split(':')[0] : 'localhost') + ':7160/api/auth');
  } catch (e) {
    console.log('Error getting debug info:', e);
  }
}
