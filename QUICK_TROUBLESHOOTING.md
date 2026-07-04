# Quick Troubleshooting Checklist

## Before Running the App

- [ ] Backend is running: `https://localhost:7160`
- [ ] Your iPhone is on the **same WiFi network** as your machine
- [ ] Firewall allows port 7160 (or temporarily disable for testing)
- [ ] You have your machine's IP address (run `ipconfig` on Windows)

## When Running the App

### Step 1: Check Console Logs

Open Expo Go on your iPhone and look for these logs:

```
[auth] BASE_URL -> https://192.168.x.x:7160/api/auth
[auth] Platform -> ios
```

**If you see `localhost` instead of an IP:**
- ❌ Expo is NOT in LAN mode
- ✅ Solution: Restart Expo (`npm start`), then rescan QR code

**If you see the correct IP:**
- ✅ Network detection is working
- Continue to Step 2

### Step 2: Test Ping Endpoint

The app automatically tests connectivity when you click "Continue" on Login screen.

**Expected behavior:**
1. Enter email/mobile
2. Click "Continue"
3. If successful → Navigate to OTP screen
4. If failed → See error: "Cannot connect to server..."

**If you see connection error:**
- Check console logs for exact error message
- Verify backend is running
- Verify firewall allows port 7160
- Try accessing from browser: `https://your-ip:7160/api/auth/ping`

### Step 3: Test Send OTP

Once ping succeeds, the app sends OTP.

**Expected response:**
```
✅ OTP has been sent to email.
```

**If it fails:**
- Check backend logs for errors
- Verify email/mobile is valid
- Check if backend has email service configured

### Step 4: Test Verify OTP

Enter the test OTP code:
- `111111` - For existing user (goes to Dashboard)
- `222222` - For new user (goes to Complete Profile)

**Expected response:**
```
✅ Verification successful
→ Navigate to Dashboard or Complete Profile
```

## Common Issues & Fixes

### Issue: "Network Request Failed"

**Cause 1: Wrong IP Address**
```
❌ BASE_URL shows localhost
✅ Fix: Restart Expo, rescan QR code
```

**Cause 2: Backend Not Running**
```
❌ Cannot reach https://your-ip:7160
✅ Fix: Start backend server
```

**Cause 3: Firewall Blocking**
```
❌ Connection timeout
✅ Fix: Allow port 7160 in firewall
```

**Cause 4: Different WiFi Networks**
```
❌ iPhone on mobile data, machine on WiFi
✅ Fix: Connect iPhone to same WiFi as machine
```

### Issue: "Cannot connect to server"

This is the NEW error message from the ping check.

**Means:** Backend is not reachable at the detected IP

**Fix:**
1. Check console logs for BASE_URL
2. Try accessing from browser: `https://base-url/api/auth/ping`
3. If browser fails → Backend issue
4. If browser works → Certificate issue (should be handled by SSL bypass)

### Issue: SSL Certificate Error

**Cause:** Self-signed certificate not trusted

**Status:** ✅ FIXED - SSL bypass is enabled in development

**If still seeing error:**
- Verify `__DEV__` is true (check console logs)
- Check that `auth.ts` has the SSL bypass code
- Try restarting Expo

### Issue: OTP Not Received

**Cause 1: Email Service Not Configured**
```
✅ Check backend logs
✅ Verify email service is running
```

**Cause 2: Invalid Email/Mobile**
```
✅ Use valid format: user@example.com or +919876543210
```

**Cause 3: Rate Limiting**
```
✅ Wait a few seconds before retrying
```

## Debug Commands

### Get Current BASE_URL

Add this to your app temporarily:

```typescript
import { getDebugInfo } from '../services/apiTest';

// In a button or useEffect:
getDebugInfo();
```

Check console output for:
```
Platform: ios
Debugger Host: 192.168.x.x:19000
Derived Host: 192.168.x.x
Expected BASE_URL: https://192.168.x.x:7160/api/auth
```

### Test All Endpoints

```typescript
import { testApiConnectivity } from '../services/apiTest';

// In a button or useEffect:
testApiConnectivity();
```

This will:
1. ✅ Test ping
2. ✅ Test send-otp
3. ✅ Test verify-otp
4. Show results in console

## Manual Testing with Browser

Test backend directly without the app:

```
1. Open browser on your machine
2. Go to: https://localhost:7160/api/auth/ping
3. Should see: {"success":true,"data":"pong","error":null}

4. Test send-otp:
   POST https://localhost:7160/api/auth/send-otp
   Body: {"identifier":"test@example.com"}

5. Test verify-otp:
   POST https://localhost:7160/api/auth/verify-otp
   Body: {"identifier":"test@example.com","otp":"111111"}
```

## Success Indicators

✅ **All working when you see:**

1. Console shows correct IP in BASE_URL
2. Ping endpoint returns "pong"
3. Send OTP returns success message
4. Verify OTP with test code works
5. Navigation to Dashboard/Complete Profile succeeds

## Still Having Issues?

1. **Check console logs** - Most detailed error info is there
2. **Read API_SETUP_GUIDE.md** - Comprehensive setup guide
3. **Run testApiConnectivity()** - Tests all endpoints
4. **Verify backend** - Test endpoints with browser first
5. **Check firewall** - Port 7160 must be open

## Quick Reference

| What | Command/Check |
|------|---------------|
| Get Machine IP | `ipconfig` (Windows) or `ifconfig` (Mac) |
| Check Backend | `https://localhost:7160/api/auth/ping` |
| Restart Expo | `npm start` |
| View Logs | Check Expo Go console on iPhone |
| Test Connectivity | Call `testApiConnectivity()` |
| Get Debug Info | Call `getDebugInfo()` |
