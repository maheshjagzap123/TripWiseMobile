# Verification Checklist

Use this checklist to verify that the API integration is working correctly.

## Pre-Setup Verification

- [ ] Backend is running on `https://localhost:7160`
- [ ] You have your machine's IP address (from `ipconfig`)
- [ ] iPhone is on the same WiFi network as your machine
- [ ] Firewall allows port 7160
- [ ] Node.js and npm are installed
- [ ] Expo Go is installed on iPhone

## Code Verification

- [ ] `src/services/auth.ts` has been updated with HTTPS and SSL bypass
- [ ] `src/context/AuthContext.tsx` imports `ping` function
- [ ] `src/services/apiTest.ts` exists with debug utilities
- [ ] All documentation files are present:
  - [ ] `GETTING_STARTED.md`
  - [ ] `API_SETUP_GUIDE.md`
  - [ ] `QUICK_TROUBLESHOOTING.md`
  - [ ] `PROBLEM_AND_SOLUTION.md`
  - [ ] `IMPLEMENTATION_SUMMARY.md`
  - [ ] `README_API_INTEGRATION.md`
  - [ ] `ARCHITECTURE_DIAGRAMS.md`
  - [ ] `VERIFICATION_CHECKLIST.md`

## Runtime Verification

### Step 1: Start Expo

```bash
npm start
```

- [ ] Expo starts without errors
- [ ] QR code is displayed
- [ ] Terminal shows: `Expo Go`

### Step 2: Connect iPhone

- [ ] Open Expo Go on iPhone
- [ ] Scan QR code
- [ ] App loads successfully
- [ ] No "Network Request Failed" error

### Step 3: Check Console Logs

Look for these logs in terminal:

```
[auth] BASE_URL -> https://192.168.x.x:7160/api/auth
[auth] Platform -> ios
```

- [ ] BASE_URL shows your machine's IP (not `localhost`)
- [ ] Platform shows `ios` or `android`

### Step 4: Test Ping Endpoint

1. Navigate to Login screen
2. Enter any email: `test@example.com`
3. Click "Continue"

Expected:
- [ ] No "Network Request Failed" error
- [ ] Console shows: `[auth] ping response status 200`
- [ ] App navigates to OTP verification screen

### Step 5: Test Send OTP

Once on OTP verification screen:

- [ ] Message displays: "We've sent a 6-digit OTP..."
- [ ] Console shows: `[auth] sendOtp response status 200`
- [ ] No error messages

### Step 6: Test Verify OTP

Enter test OTP code:

```
111111  → Existing user
222222  → New user
```

- [ ] OTP accepted without error
- [ ] Console shows: `[auth] verifyOtp response status 200`
- [ ] Navigation to Dashboard or Complete Profile succeeds

### Step 7: Test Complete Profile (if using 222222)

Fill in profile and submit:

- [ ] No validation errors
- [ ] Console shows: `[auth] register response status 201`
- [ ] Navigation to Dashboard succeeds

## API Endpoint Verification

Test each endpoint directly from browser:

### Ping Endpoint

```
URL: https://your-machine-ip:7160/api/auth/ping
Method: GET
```

- [ ] Returns: `{"success": true, "data": "pong", "error": null}`
- [ ] Status: 200

### Send OTP Endpoint

```
URL: https://your-machine-ip:7160/api/auth/send-otp
Method: POST
Body: {"identifier": "test@example.com"}
```

- [ ] Returns: `{"success": true, "data": "OTP has been sent...", "error": null}`
- [ ] Status: 200

### Verify OTP Endpoint

```
URL: https://your-machine-ip:7160/api/auth/verify-otp
Method: POST
Body: {"identifier": "test@example.com", "otp": "111111"}
```

- [ ] Returns: `{"success": true, "data": {...}, "error": null}`
- [ ] Status: 200
- [ ] Response includes: `status`, `token`, `user`, `userId`

### Register Endpoint

```
URL: https://your-machine-ip:7160/api/auth/register
Method: POST
Body: {
  "email": "newuser@example.com",
  "password": "P@ssw0rd!",
  "firstName": "John",
  "lastName": "Doe"
}
```

- [ ] Returns: `{"success": true, "data": {"userId": "...", "message": "..."}, "error": null}`
- [ ] Status: 201

## Error Handling Verification

### Test Network Error

1. Stop backend server
2. Try to login
3. Expected: "Cannot connect to server..." error message

- [ ] Error message is specific and helpful
- [ ] Console shows: `[auth] ping error: ...`
- [ ] App doesn't crash

### Test Invalid OTP

1. Enter wrong OTP code (e.g., `000000`)
2. Expected: "Invalid verification code..." error message

- [ ] Error message is specific
- [ ] Console shows: `[auth] verifyOtp error: ...`
- [ ] OTP input is cleared
- [ ] Can retry

### Test Validation Error

1. Try to register with missing fields
2. Expected: Validation error message

- [ ] Error message lists missing fields
- [ ] Console shows: `[auth] register error: ...`
- [ ] Can correct and retry

## Debug Utility Verification

### Test getDebugInfo()

Add to a button or useEffect:

```typescript
import { getDebugInfo } from '../services/apiTest';
getDebugInfo();
```

Expected console output:

```
=== Debug Info ===
Platform: ios
Debugger Host: 192.168.x.x:19000
Derived Host: 192.168.x.x
Expected BASE_URL: https://192.168.x.x:7160/api/auth
```

- [ ] Platform is correct
- [ ] Debugger Host shows your machine's IP
- [ ] Derived Host is correct
- [ ] Expected BASE_URL is correct

### Test testApiConnectivity()

Add to a button or useEffect:

```typescript
import { testApiConnectivity } from '../services/apiTest';
testApiConnectivity();
```

Expected console output:

```
=== API Connectivity Test ===

1. Testing ping endpoint...
✅ Ping successful: pong

2. Testing send-otp endpoint...
✅ Send OTP successful: OTP has been sent to email.

3. Testing verify-otp endpoint...
✅ Verify OTP successful: { status: 'authenticated', ... }

=== Test Complete ===
```

- [ ] All tests pass
- [ ] No errors in console
- [ ] All endpoints are reachable

## Performance Verification

### Response Times

- [ ] Ping endpoint: < 100ms
- [ ] Send OTP endpoint: < 500ms
- [ ] Verify OTP endpoint: < 500ms
- [ ] Register endpoint: < 1000ms

### Network Usage

- [ ] No excessive retries
- [ ] No duplicate requests
- [ ] Proper error handling (no infinite loops)

## Security Verification

- [ ] SSL bypass is only enabled in `__DEV__` mode
- [ ] Token is stored in AsyncStorage
- [ ] No credentials logged in console (except in dev)
- [ ] No sensitive data in URLs
- [ ] HTTPS is used for all requests

## Documentation Verification

- [ ] All documentation files are present
- [ ] Documentation is clear and complete
- [ ] Examples are accurate
- [ ] Troubleshooting guide covers common issues
- [ ] Setup guide is easy to follow

## Final Verification

- [ ] App works on physical iPhone
- [ ] App works on Android emulator (if applicable)
- [ ] All screens navigate correctly
- [ ] Error messages are user-friendly
- [ ] No console errors or warnings
- [ ] No memory leaks
- [ ] App doesn't crash on network errors

## Sign-Off

- [ ] All checks passed
- [ ] API integration is working correctly
- [ ] Ready for development
- [ ] Ready for testing

## Notes

Use this space to document any issues or special configurations:

```
_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

_________________________________________________________________
```

## Troubleshooting Reference

If any check fails, refer to:

1. **QUICK_TROUBLESHOOTING.md** - Common issues and fixes
2. **API_SETUP_GUIDE.md** - Detailed setup instructions
3. **GETTING_STARTED.md** - Step-by-step guide
4. **PROBLEM_AND_SOLUTION.md** - Technical details

## Next Steps

Once all checks pass:

1. ✅ Start developing features
2. ✅ Add more API endpoints as needed
3. ✅ Test on multiple devices
4. ✅ Prepare for production deployment
5. ✅ Remove SSL bypass before production
