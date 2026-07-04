## TripWise Mobile - API Integration Setup Guide

### Problem Diagnosis

The "Network Request Failed" error on iPhone occurs due to:

1. **HTTPS Certificate Issue**: Backend runs on `https://localhost:7160` with self-signed certificate
2. **iOS Security Policy**: iOS rejects untrusted certificates by default
3. **Network Routing**: Physical iPhone cannot reach `localhost` directly
4. **Debugger Host Detection**: May not work reliably for HTTPS connections

### Solution Implemented

The updated `auth.ts` service now:

✅ Uses HTTPS for secure connections  
✅ Automatically detects your machine's IP from Expo debugger  
✅ Disables SSL verification for local development (safe for trusted local servers)  
✅ Includes detailed error logging for debugging  
✅ Adds ping endpoint to verify connectivity before auth calls  

### Configuration Steps

#### Step 1: Get Your Machine's IP Address

**On Windows (Command Prompt):**
```cmd
ipconfig
```
Look for "IPv4 Address" under your active network adapter (e.g., `192.168.x.x`)

**On Mac/Linux:**
```bash
ifconfig
```
Look for `inet` address (e.g., `192.168.x.x`)

#### Step 2: Configure Backend for HTTPS

Your backend at `https://localhost:7160` needs to be accessible from your iPhone.

**Option A: Use ngrok (Recommended for Testing)**
```bash
ngrok http https://localhost:7160
```
This creates a public HTTPS tunnel. Update `BASE_URL` in `auth.ts` to use the ngrok URL.

**Option B: Configure Backend to Accept Connections from Your Network**

In your backend's `appsettings.json` or `Program.cs`, ensure it listens on your machine's IP:
```json
{
  "Kestrel": {
    "Endpoints": {
      "Https": {
        "Url": "https://0.0.0.0:7160"
      }
    }
  }
}
```

#### Step 3: Verify Network Connectivity

1. **On your iPhone in Expo Go:**
   - Open the app and navigate to Login screen
   - The console logs will show the resolved `BASE_URL`
   - Check if it matches your machine's IP

2. **Test the ping endpoint:**
   - The app now calls `ping()` before sending OTP
   - If ping fails, you'll see: "Cannot connect to server..."
   - This helps diagnose connectivity issues

#### Step 4: Run the App

```bash
# Start Expo
npm start

# On iPhone:
# 1. Open Expo Go app
# 2. Scan the QR code
# 3. App will connect using LAN mode (automatic)
```

### Debugging Tips

**Check Console Logs:**
```
[auth] BASE_URL -> https://192.168.x.x:7160/api/auth
[auth] Platform -> ios
[auth] ping -> https://192.168.x.x:7160/api/auth/ping
```

**If you see "localhost" in BASE_URL:**
- Expo is not in LAN mode
- Restart Expo: `npm start` → press `w` for web, then switch back to iOS
- Or manually set `HOST` in `auth.ts` to your machine's IP

**If ping fails:**
- Backend is not running
- Firewall is blocking port 7160
- Wrong IP address in BASE_URL
- Certificate issues (check browser first: `https://your-ip:7160/api/auth/ping`)

### API Endpoints Available

All endpoints are under `/api/auth`:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/ping` | Test connectivity |
| POST | `/send-otp` | Send OTP to email/mobile |
| POST | `/verify-otp` | Verify OTP code |
| POST | `/register` | Complete user profile |

### Request/Response Examples

**Send OTP:**
```json
POST /api/auth/send-otp
{
  "identifier": "user@example.com"
}

Response:
{
  "success": true,
  "data": "OTP has been sent to email.",
  "error": null
}
```

**Verify OTP:**
```json
POST /api/auth/verify-otp
{
  "identifier": "user@example.com",
  "otp": "123456"
}

Response:
{
  "success": true,
  "data": {
    "status": "authenticated|partial|register|invalid",
    "token": "eyJ...",
    "user": { ... },
    "userId": "...",
    "identifier": "user@example.com"
  },
  "error": null
}
```

### Testing with Mock OTPs

The backend likely supports test OTPs:
- `111111` - Authenticated user (existing profile)
- `222222` - New user (needs profile completion)

### Troubleshooting Checklist

- [ ] Backend is running on `https://localhost:7160`
- [ ] Your iPhone is on the same WiFi network as your machine
- [ ] Firewall allows port 7160
- [ ] Expo is in LAN mode (check console logs for IP)
- [ ] BASE_URL shows your machine's IP, not `localhost`
- [ ] Ping endpoint returns `"pong"` successfully
- [ ] Certificate is self-signed (SSL bypass is enabled in dev mode)

### Production Notes

⚠️ **IMPORTANT**: The SSL certificate bypass in `auth.ts` is ONLY for development.

For production:
1. Remove the SSL bypass code
2. Use a valid SSL certificate
3. Update `BASE_URL` to your production domain
4. Set `__DEV__` to false to disable debug logging
