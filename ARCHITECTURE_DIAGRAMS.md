# API Integration Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          Your Development Setup                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ Your Machine (Windows/Mac)                                       │  │
│  │ IP: 192.168.1.100                                               │  │
│  │                                                                  │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │ Backend Server                                             │ │  │
│  │  │ https://localhost:7160                                     │ │  │
│  │  │                                                            │ │  │
│  │  │ Endpoints:                                                 │ │  │
│  │  │ • GET  /api/auth/ping                                     │ │  │
│  │  │ • POST /api/auth/send-otp                                 │ │  │
│  │  │ • POST /api/auth/verify-otp                               │ │  │
│  │  │ • POST /api/auth/register                                 │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ Expo Dev Server                                                  │  │
│  │ npm start                                                        │  │
│  │                                                                  │  │
│  │ Broadcasts:                                                      │  │
│  │ • QR Code                                                        │  │
│  │ • Debugger Host: 192.168.1.100:19000                           │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ WiFi Network
                                    │ (Same WiFi)
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                          iPhone (Expo Go)                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ React Native App                                                 │  │
│  │                                                                  │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │ src/services/auth.ts                                       │ │  │
│  │  │                                                            │ │  │
│  │  │ 1. Detect Host IP from Expo debugger                      │ │  │
│  │  │    → 192.168.1.100                                        │ │  │
│  │  │                                                            │ │  │
│  │  │ 2. Build BASE_URL                                         │ │  │
│  │  │    → https://192.168.1.100:7160/api/auth                 │ │  │
│  │  │                                                            │ │  │
│  │  │ 3. Enable SSL bypass (dev only)                           │ │  │
│  │  │    → Allow self-signed certificate                        │ │  │
│  │  │                                                            │ │  │
│  │  │ 4. Export functions:                                      │ │  │
│  │  │    • ping()                                               │ │  │
│  │  │    • sendOtp(identifier)                                  │ │  │
│  │  │    • verifyOtpRequest(identifier, otp)                    │ │  │
│  │  │    • registerRequest(payload)                             │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                  │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │ src/context/AuthContext.tsx                                │ │  │
│  │  │                                                            │ │  │
│  │  │ login(identifier)                                          │ │  │
│  │  │   ├─ Call ping() → Verify connectivity                    │ │  │
│  │  │   ├─ Call sendOtp(identifier)                             │ │  │
│  │  │   └─ Return success or error                              │ │  │
│  │  │                                                            │ │  │
│  │  │ verifyOtp(otp)                                             │ │  │
│  │  │   ├─ Call verifyOtpRequest(identifier, otp)               │ │  │
│  │  │   ├─ Handle response (authenticated/partial/register)     │ │  │
│  │  │   └─ Store token if authenticated                         │ │  │
│  │  │                                                            │ │  │
│  │  │ completeProfile(profileData)                               │ │  │
│  │  │   ├─ Call registerRequest(payload)                        │ │  │
│  │  │   ├─ Create user                                          │ │  │
│  │  │   └─ Set authenticated                                    │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                  │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │ Screens                                                    │ │  │
│  │  │                                                            │ │  │
│  │  │ LoginScreen                                                │ │  │
│  │  │   └─ Input: email/mobile                                  │ │  │
│  │  │   └─ Call: login(identifier)                              │ │  │
│  │  │   └─ Navigate: OtpVerificationScreen                      │ │  │
│  │  │                                                            │ │  │
│  │  │ OtpVerificationScreen                                      │ │  │
│  │  │   └─ Input: 6-digit OTP                                   │ │  │
│  │  │   └─ Call: verifyOtp(otp)                                 │ │  │
│  │  │   └─ Navigate: Dashboard or CompleteProfileScreen         │ │  │
│  │  │                                                            │ │  │
│  │  │ CompleteProfileScreen                                      │ │  │
│  │  │   └─ Input: profile data                                  │ │  │
│  │  │   └─ Call: completeProfile(profileData)                   │ │  │
│  │  │   └─ Navigate: Dashboard                                  │ │  │
│  │  │                                                            │ │  │
│  │  │ DashboardScreen                                            │ │  │
│  │  │   └─ User authenticated                                   │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Request Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         User Interaction Flow                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  1. User Opens App                                                      │
│     ↓                                                                   │
│  2. LoginScreen Displayed                                               │
│     ↓                                                                   │
│  3. User Enters Email/Mobile                                            │
│     ↓                                                                   │
│  4. User Clicks "Continue"                                              │
│     ↓                                                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ AuthContext.login(identifier)                                   │   │
│  │                                                                 │   │
│  │  Step 1: Call ping()                                            │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │ GET https://192.168.1.100:7160/api/auth/ping            │  │   │
│  │  │                                                          │  │   │
│  │  │ Response:                                                │  │   │
│  │  │ {                                                        │  │   │
│  │  │   "success": true,                                       │  │   │
│  │  │   "data": "pong",                                        │  │   │
│  │  │   "error": null                                          │  │   │
│  │  │ }                                                        │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  │  ✅ Connectivity verified                                      │   │
│  │                                                                 │   │
│  │  Step 2: Call sendOtp(identifier)                              │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │ POST https://192.168.1.100:7160/api/auth/send-otp       │  │   │
│  │  │ Body: { "identifier": "user@example.com" }              │  │   │
│  │  │                                                          │  │   │
│  │  │ Response:                                                │  │   │
│  │  │ {                                                        │  │   │
│  │  │   "success": true,                                       │  │   │
│  │  │   "data": "OTP has been sent to email.",                │  │   │
│  │  │   "error": null                                          │  │   │
│  │  │ }                                                        │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  │  ✅ OTP sent successfully                                      │   │
│  │                                                                 │   │
│  │  Return: { success: true }                                     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│     ↓                                                                   │
│  5. Navigate to OtpVerificationScreen                                   │
│     ↓                                                                   │
│  6. User Enters 6-Digit OTP                                             │
│     ↓                                                                   │
│  7. User Clicks "Verify Code"                                           │
│     ↓                                                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ AuthContext.verifyOtp(otp)                                      │   │
│  │                                                                 │   │
│  │  Call verifyOtpRequest(identifier, otp)                        │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │ POST https://192.168.1.100:7160/api/auth/verify-otp     │  │   │
│  │  │ Body: {                                                  │  │   │
│  │  │   "identifier": "user@example.com",                      │  │   │
│  │  │   "otp": "123456"                                        │  │   │
│  │  │ }                                                        │  │   │
│  │  │                                                          │  │   │
│  │  │ Response (Authenticated):                                │  │   │
│  │  │ {                                                        │  │   │
│  │  │   "success": true,                                       │  │   │
│  │  │   "data": {                                              │  │   │
│  │  │     "status": "authenticated",                           │  │   │
│  │  │     "token": "eyJ...",                                   │  │   │
│  │  │     "user": { ... },                                     │  │   │
│  │  │     "userId": "...",                                     │  │   │
│  │  │     "identifier": "user@example.com"                     │  │   │
│  │  │   },                                                     │  │   │
│  │  │   "error": null                                          │  │   │
│  │  │ }                                                        │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  │  ✅ OTP verified, user authenticated                           │   │
│  │                                                                 │   │
│  │  Store token in AsyncStorage                                   │   │
│  │  Set isAuthenticated = true                                    │   │
│  │  Return: { success: true, isNewUser: false }                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│     ↓                                                                   │
│  8. Navigate to DashboardScreen                                         │
│     ↓                                                                   │
│  9. User Authenticated ✅                                               │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Error Handling Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         Error Handling Flow                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  User Clicks "Continue"                                                 │
│     ↓                                                                   │
│  Call login(identifier)                                                 │
│     ↓                                                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Try: Call ping()                                                │   │
│  │                                                                 │   │
│  │ Catch: Network Error                                            │   │
│  │   ↓                                                             │   │
│  │   Throw: "Cannot connect to server. Please check your          │   │
│  │           internet connection and ensure the backend is        │   │
│  │           running."                                            │   │
│  │   ↓                                                             │   │
│  │   Show Error to User                                            │   │
│  │   ↓                                                             │   │
│  │   Log to Console:                                               │   │
│  │   [auth] ping error: Network request failed                    │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│     ↓                                                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Try: Call sendOtp(identifier)                                   │   │
│  │                                                                 │   │
│  │ Catch: API Error                                                │   │
│  │   ↓                                                             │   │
│  │   Check response.success                                        │   │
│  │   ↓                                                             │   │
│  │   If false:                                                     │   │
│  │     Throw: response.error message                               │   │
│  │     ↓                                                           │   │
│  │     Show Error to User                                          │   │
│  │     ↓                                                           │   │
│  │     Log to Console:                                             │   │
│  │     [auth] sendOtp error: {error message}                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│     ↓                                                                   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Try: Call verifyOtpRequest(identifier, otp)                     │   │
│  │                                                                 │   │
│  │ Catch: Invalid OTP                                              │   │
│  │   ↓                                                             │   │
│  │   Check response.data.status                                    │   │
│  │   ↓                                                             │   │
│  │   If "invalid":                                                 │   │
│  │     Throw: "Invalid verification code. Please try again."       │   │
│  │     ↓                                                           │   │
│  │     Show Error to User                                          │   │
│  │     ↓                                                           │   │
│  │     Clear OTP input                                             │   │
│  │     ↓                                                           │   │
│  │     Log to Console:                                             │   │
│  │     [auth] verifyOtp error: Invalid verification code...       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
┌──────────────────────────────────────────────────────────────────────────┐
│                            Data Flow                                     │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  User Input                                                              │
│  ├─ Email/Mobile (LoginScreen)                                          │
│  ├─ OTP Code (OtpVerificationScreen)                                    │
│  └─ Profile Data (CompleteProfileScreen)                                │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  AuthContext (State Management)                                          │
│  ├─ tempIdentifier: string                                              │
│  ├─ tempType: 'email' | 'mobile'                                        │
│  ├─ user: User | null                                                   │
│  ├─ isAuthenticated: boolean                                            │
│  └─ isLoading: boolean                                                  │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  API Service (auth.ts)                                                   │
│  ├─ ping()                                                              │
│  ├─ sendOtp(identifier)                                                 │
│  ├─ verifyOtpRequest(identifier, otp)                                   │
│  └─ registerRequest(payload)                                            │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  Network Request                                                         │
│  ├─ Method: GET/POST                                                    │
│  ├─ URL: https://192.168.1.100:7160/api/auth/{endpoint}               │
│  ├─ Headers: { 'Content-Type': 'application/json' }                    │
│  └─ Body: JSON payload                                                  │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  Backend Server                                                          │
│  ├─ Validate request                                                    │
│  ├─ Process business logic                                              │
│  ├─ Generate response                                                   │
│  └─ Return ApiResponse<T>                                               │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  Response Handling                                                       │
│  ├─ Parse JSON                                                          │
│  ├─ Check success flag                                                  │
│  ├─ Extract data or error                                               │
│  └─ Return to caller                                                    │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  AuthContext Update                                                      │
│  ├─ Store token in AsyncStorage                                         │
│  ├─ Update user state                                                   │
│  ├─ Set isAuthenticated                                                 │
│  └─ Trigger navigation                                                  │
│                                                                          │
│  ↓                                                                       │
│                                                                          │
│  UI Update                                                               │
│  ├─ Navigate to next screen                                             │
│  ├─ Show success message                                                │
│  └─ Update user profile display                                         │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

## Component Interaction

```
┌──────────────────────────────────────────────────────────────────────────┐
│                      Component Interaction                               │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  LoginScreen                                                             │
│  ├─ Uses: useAuth() hook                                                │
│  ├─ Calls: login(identifier)                                            │
│  └─ Navigates: OtpVerificationScreen                                    │
│                                                                          │
│  OtpVerificationScreen                                                   │
│  ├─ Uses: useAuth() hook                                                │
│  ├─ Calls: verifyOtp(otp)                                               │
│  ├─ Calls: login(identifier) for resend                                 │
│  └─ Navigates: Dashboard or CompleteProfileScreen                       │
│                                                                          │
│  CompleteProfileScreen                                                   │
│  ├─ Uses: useAuth() hook                                                │
│  ├─ Calls: completeProfile(profileData)                                 │
│  └─ Navigates: Dashboard                                                │
│                                                                          │
│  DashboardScreen                                                         │
│  ├─ Uses: useAuth() hook                                                │
│  ├─ Reads: user, isAuthenticated                                        │
│  └─ Calls: logout()                                                     │
│                                                                          │
│  AuthContext                                                             │
│  ├─ Provides: useAuth() hook                                            │
│  ├─ Manages: user, isAuthenticated, isLoading                           │
│  ├─ Implements: login, verifyOtp, completeProfile, logout               │
│  └─ Uses: auth.ts service                                               │
│                                                                          │
│  auth.ts Service                                                         │
│  ├─ Exports: ping, sendOtp, verifyOtpRequest, registerRequest           │
│  ├─ Handles: HTTPS, SSL bypass, error handling                          │
│  └─ Logs: All API calls and responses                                   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

## Configuration

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         Configuration                                    │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  src/services/auth.ts                                                    │
│  ├─ HOST: Detected from Expo debugger                                   │
│  │  └─ Fallback: 10.0.2.2 (Android) or localhost (iOS)                 │
│  ├─ PORT: 7160                                                          │
│  ├─ BASE_URL: https://{HOST}:{PORT}/api/auth                           │
│  ├─ SSL Bypass: Enabled in __DEV__ mode                                 │
│  └─ Logging: Enabled in __DEV__ mode                                    │
│                                                                          │
│  Environment Variables                                                   │
│  ├─ __DEV__: true (development) / false (production)                    │
│  └─ Platform.OS: 'ios' / 'android' / 'web'                             │
│                                                                          │
│  AsyncStorage                                                            │
│  ├─ auth_token: JWT token (stored after authentication)                 │
│  └─ user_data: User profile (optional)                                  │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```
