# Network Request Failed - Problem & Solution

## The Problem (Before)

```
┌─────────────────────────────────────────────────────────────┐
│ iPhone (Expo Go)                                            │
│                                                             │
│  User clicks "Continue"                                    │
│         ↓                                                   │
│  App tries: http://localhost:7160/api/auth/send-otp       │
│         ↓                                                   │
│  ❌ "Network Request Failed"                               │
│                                                             │
│  Why?                                                       │
│  • localhost doesn't resolve on physical device            │
│  • HTTP not HTTPS (backend requires HTTPS)                │
│  • No error details to debug                               │
└─────────────────────────────────────────────────────────────┘
```

## The Solution (After)

```
┌─────────────────────────────────────────────────────────────┐
│ iPhone (Expo Go)                                            │
│                                                             │
│  User clicks "Continue"                                    │
│         ↓                                                   │
│  App detects machine IP from Expo debugger                │
│  (e.g., 192.168.1.100)                                    │
│         ↓                                                   │
│  App calls: https://192.168.1.100:7160/api/auth/ping     │
│         ↓                                                   │
│  ✅ Ping succeeds → Continue to send OTP                  │
│  ❌ Ping fails → Show detailed error message              │
│         ↓                                                   │
│  App calls: https://192.168.1.100:7160/api/auth/send-otp │
│         ↓                                                   │
│  ✅ OTP sent → Navigate to verification screen            │
│  ❌ Error → Show specific error message                   │
└─────────────────────────────────────────────────────────────┘
```

## Key Improvements

### 1. Network Detection

**Before:**
```typescript
const BASE_URL = `http://localhost:7160/api/auth`;
// ❌ localhost doesn't work on physical device
```

**After:**
```typescript
const HOST = getHostIp(); // Detects 192.168.1.100
const BASE_URL = `https://${HOST}:7160/api/auth`;
// ✅ Uses actual machine IP
```

### 2. HTTPS Support

**Before:**
```typescript
const BASE_URL = `http://...`; // HTTP
// ❌ Backend requires HTTPS
```

**After:**
```typescript
const BASE_URL = `https://...`; // HTTPS
// ✅ Matches backend protocol
```

### 3. SSL Certificate Handling

**Before:**
```typescript
// No SSL handling
// ❌ iOS rejects self-signed certificate
```

**After:**
```typescript
if (__DEV__) {
  // Disable SSL verification for local dev
  // ✅ Allows self-signed certificates
  // ⚠️ Only in development mode
}
```

### 4. Connectivity Check

**Before:**
```typescript
// Directly try to send OTP
// ❌ Generic "Network Request Failed" on error
```

**After:**
```typescript
// First test connectivity with ping
try {
  await ping();
} catch {
  throw new Error('Cannot connect to server...');
}
// ✅ Specific error message
```

### 5. Error Logging

**Before:**
```typescript
// Minimal logging
// ❌ Hard to debug
```

**After:**
```typescript
if (__DEV__) {
  console.log('[auth] BASE_URL ->', BASE_URL);
  console.log('[auth] Platform ->', Platform.OS);
  console.log('[auth] sendOtp response status', resp.status);
  console.log('[auth] sendOtp error:', error);
}
// ✅ Detailed debug information
```

## How It Works Now

### Automatic IP Detection

```
Expo Debugger
    ↓
Constants.manifest.debuggerHost
    ↓
Extract IP (e.g., "192.168.1.100:19000")
    ↓
Use IP for BASE_URL
    ↓
https://192.168.1.100:7160/api/auth
```

### SSL Certificate Bypass (Dev Only)

```
fetch() request to https://192.168.1.100:...
    ↓
Check if __DEV__ is true
    ↓
Check if URL contains HOST
    ↓
If yes: Set rejectUnauthorized: false
    ↓
Allow self-signed certificate
    ↓
✅ Connection succeeds
```

### Connectivity Verification

```
User clicks "Continue"
    ↓
Call ping() endpoint
    ↓
✅ Ping succeeds
    ↓
Proceed with send-otp
    ↓
❌ Ping fails
    ↓
Show error: "Cannot connect to server..."
```

## Testing Flow

```
┌─────────────────────────────────────────────────────────────┐
│ Test Sequence                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 1. Check Console Logs                                      │
│    [auth] BASE_URL -> https://192.168.x.x:7160/api/auth   │
│    ✅ Correct IP detected                                  │
│                                                             │
│ 2. Test Ping                                               │
│    GET /api/auth/ping                                      │
│    ✅ Returns "pong"                                       │
│                                                             │
│ 3. Test Send OTP                                           │
│    POST /api/auth/send-otp                                 │
│    ✅ OTP sent successfully                                │
│                                                             │
│ 4. Test Verify OTP                                         │
│    POST /api/auth/verify-otp                               │
│    ✅ OTP verified, token received                         │
│                                                             │
│ 5. Test Register (New User)                                │
│    POST /api/auth/register                                 │
│    ✅ User profile created                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Files Changed

```
src/services/auth.ts
├─ ✅ Changed HTTP → HTTPS
├─ ✅ Added IP detection
├─ ✅ Added SSL bypass
├─ ✅ Added ping() function
├─ ✅ Better error handling
└─ ✅ Detailed logging

src/context/AuthContext.tsx
├─ ✅ Import ping function
├─ ✅ Call ping before login
└─ ✅ Better error messages

src/services/apiTest.ts (NEW)
├─ ✅ testApiConnectivity()
└─ ✅ getDebugInfo()

API_SETUP_GUIDE.md (NEW)
├─ ✅ Complete setup instructions
├─ ✅ Troubleshooting guide
└─ ✅ Production notes

QUICK_TROUBLESHOOTING.md (NEW)
├─ ✅ Quick checklist
├─ ✅ Common issues & fixes
└─ ✅ Debug commands

IMPLEMENTATION_SUMMARY.md (NEW)
├─ ✅ What was wrong
├─ ✅ What was fixed
└─ ✅ How to use
```

## Success Criteria

✅ **You'll know it's working when:**

1. Console shows: `[auth] BASE_URL -> https://192.168.x.x:7160/api/auth`
2. Ping endpoint returns success
3. Send OTP works without "Network Request Failed"
4. OTP verification succeeds
5. Navigation to Dashboard/Complete Profile works

## Next Steps

1. Read `API_SETUP_GUIDE.md` for detailed setup
2. Get your machine's IP: `ipconfig`
3. Ensure backend is running on `https://localhost:7160`
4. Start Expo: `npm start`
5. Scan QR code on iPhone
6. Check console logs for resolved BASE_URL
7. Test the login flow

## Important Reminders

⚠️ **SSL Bypass is Development Only**
- Only enabled when `__DEV__` is true
- Remove before production
- Never use with untrusted servers

✅ **LAN Mode Auto-Detection**
- Expo automatically detects your machine's IP
- Works on physical devices and emulators
- No manual configuration needed

✅ **Error Messages are Specific**
- "Cannot connect to server..." → Network issue
- "OTP verification failed" → Invalid OTP
- "Email already in use" → Registration conflict
