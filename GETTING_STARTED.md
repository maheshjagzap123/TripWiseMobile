# Getting Started - Step by Step

## Prerequisites

- ✅ Backend running on `https://localhost:7160`
- ✅ iPhone with Expo Go installed
- ✅ iPhone on same WiFi network as your machine
- ✅ Node.js and npm installed

## Step 1: Get Your Machine's IP Address

### Windows (Command Prompt)

```cmd
ipconfig
```

Look for **IPv4 Address** under your active network adapter:
```
Ethernet adapter Ethernet:
   IPv4 Address . . . . . . . . . . . : 192.168.1.100
```

**Your IP: `192.168.1.100`**

### Mac/Linux (Terminal)

```bash
ifconfig
```

Look for **inet** address:
```
en0: flags=...
    inet 192.168.1.100 netmask 0xffffff00 broadcast 192.168.1.255
```

**Your IP: `192.168.1.100`**

## Step 2: Verify Backend is Running

Open your browser and test:

```
https://localhost:7160/api/auth/ping
```

**Expected response:**
```json
{
  "success": true,
  "data": "pong",
  "error": null
}
```

**Note:** You may see a certificate warning (self-signed). Click "Advanced" → "Proceed" or equivalent.

If this fails:
- ❌ Backend is not running
- ❌ Port 7160 is blocked by firewall
- ❌ Wrong URL

## Step 3: Start Expo

In your project directory:

```bash
npm start
```

You should see:
```
Expo Go
To run your app, choose from:
  › Press i to open iOS simulator
  › Press a to open Android emulator
  › Press w to open web
  › Press e to send a link to your phone
  › Press s to sign in
  › Press c to clear cache
  › Press q to quit
```

## Step 4: Connect iPhone to Expo

### Option A: Scan QR Code (Recommended)

1. Open **Expo Go** app on your iPhone
2. Tap **Scan QR Code**
3. Point camera at the QR code shown in terminal
4. App will load

### Option B: Send Link

1. Press `e` in terminal
2. Enter your email
3. Check email on iPhone
4. Tap the link
5. App will load in Expo Go

## Step 5: Check Console Logs

Once the app loads on your iPhone:

1. Look at the terminal where you ran `npm start`
2. You should see logs like:

```
[auth] BASE_URL -> https://192.168.x.x:7160/api/auth
[auth] Platform -> ios
```

**✅ If you see your machine's IP:** Everything is configured correctly!

**❌ If you see `localhost`:** 
- Restart Expo: Press `q` to quit, then `npm start` again
- Rescan QR code on iPhone

## Step 6: Test the Login Flow

### Test 1: Connectivity Check

1. On iPhone, navigate to **Login** screen
2. Enter any email: `test@example.com`
3. Click **Continue**

**Expected:**
- ✅ App calls ping endpoint
- ✅ Navigates to OTP verification screen

**If error:**
- Check console logs for error message
- Verify backend is running
- Verify firewall allows port 7160

### Test 2: Send OTP

Once on OTP verification screen:

**Expected:**
- ✅ Message: "We've sent a 6-digit OTP..."
- ✅ Console shows: `[auth] sendOtp response status 200`

**If error:**
- Check backend logs
- Verify email service is configured

### Test 3: Verify OTP

Enter test OTP code:

```
111111  → Existing user (goes to Dashboard)
222222  → New user (goes to Complete Profile)
```

**Expected:**
- ✅ OTP accepted
- ✅ Navigation to Dashboard or Complete Profile

**If error:**
- Check console logs
- Verify OTP code is correct
- Check backend logs

## Step 7: Test Complete Profile (New User)

If you used OTP `222222`:

1. Fill in profile information
2. Click **Complete Profile**

**Expected:**
- ✅ User registered
- ✅ Navigation to Dashboard

**If error:**
- Check console logs
- Verify all required fields are filled
- Check backend logs

## Troubleshooting During Setup

### Issue: "Cannot connect to server"

**Step 1:** Check console logs
```
[auth] BASE_URL -> https://192.168.x.x:7160/api/auth
```

**Step 2:** Verify backend is accessible
```
https://your-ip:7160/api/auth/ping
```

**Step 3:** Check firewall
- Windows: Allow port 7160 in Windows Defender Firewall
- Mac: System Preferences → Security & Privacy → Firewall

**Step 4:** Verify same WiFi network
- iPhone WiFi: Same as machine
- Not on mobile data

### Issue: "localhost" in BASE_URL

**Solution:** Restart Expo
```bash
# Press q to quit
# Then:
npm start
# Rescan QR code on iPhone
```

### Issue: SSL Certificate Error

**Status:** Should be handled automatically

**If still seeing error:**
1. Check that `auth.ts` has SSL bypass code
2. Verify `__DEV__` is true (check console logs)
3. Restart Expo

### Issue: OTP Not Received

**Check:**
1. Backend logs for email service errors
2. Email address is valid
3. Not rate-limited (wait a few seconds)

## Quick Reference Commands

```bash
# Start Expo
npm start

# Clear cache and restart
npm start -- --clear

# Run on specific platform
npm run ios
npm run android
npm run web

# View logs
# Check terminal where npm start is running
```

## Console Log Reference

### Successful Connection

```
[auth] BASE_URL -> https://192.168.1.100:7160/api/auth
[auth] Platform -> ios
[auth] ping -> https://192.168.1.100:7160/api/auth/ping
[auth] ping response status 200
[auth] sendOtp -> https://192.168.1.100:7160/api/auth/send-otp
[auth] sendOtp response status 200
```

### Connection Error

```
[auth] BASE_URL -> https://192.168.1.100:7160/api/auth
[auth] Platform -> ios
[auth] ping -> https://192.168.1.100:7160/api/auth/ping
[auth] ping error: Network request failed
```

### Wrong IP

```
[auth] BASE_URL -> https://localhost:7160/api/auth
[auth] Platform -> ios
```

## Success Checklist

- [ ] Backend running on `https://localhost:7160`
- [ ] Machine IP obtained from `ipconfig`
- [ ] iPhone on same WiFi network
- [ ] Expo started with `npm start`
- [ ] QR code scanned on iPhone
- [ ] Console shows correct IP in BASE_URL
- [ ] Ping endpoint returns success
- [ ] Send OTP works
- [ ] Verify OTP with test code works
- [ ] Navigation to Dashboard/Complete Profile works

## Next Steps

1. ✅ Complete all steps above
2. ✅ Read `API_SETUP_GUIDE.md` for detailed info
3. ✅ Read `QUICK_TROUBLESHOOTING.md` if issues arise
4. ✅ Check `PROBLEM_AND_SOLUTION.md` for technical details

## Support

If you're still having issues:

1. **Check console logs** - Most detailed error info
2. **Run debug utility:**
   ```typescript
   import { testApiConnectivity, getDebugInfo } from '../services/apiTest';
   getDebugInfo();
   testApiConnectivity();
   ```
3. **Test backend directly** with browser
4. **Check firewall** settings
5. **Verify network** connectivity

## Important Notes

⚠️ **Development Only**
- SSL bypass is only enabled in development
- Remove before production
- Never use with untrusted servers

✅ **Auto-Detection**
- IP detection is automatic
- No manual configuration needed
- Works on physical devices and emulators

✅ **Error Messages**
- Specific error messages help debugging
- Check console logs for details
- All API calls are logged in development
