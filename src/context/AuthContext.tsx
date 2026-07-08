import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileFormData } from '../schemas/validation';
import { sendOtp, verifyOtpRequest, registerRequest } from '../services/auth';
import { getMyProfile } from '../services/trips';

export interface User {
  fullName: string;
  email: string;
  mobileNumber: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: string;
  profession?: string;
  preferredCurrency?: string;
  city?: string;
  country?: string;
  travelStyle?: string;
  interests?: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  tempIdentifier: string;
  tempType: 'email' | 'mobile';
  login: (identifier: string) => Promise<{ success: boolean }>;
  verifyOtp: (otp: string) => Promise<{ success: boolean; isNewUser: boolean; nextStep: 'dashboard' | 'completeProfile' }>;
  completeProfile: (profileData: ProfileFormData) => Promise<{ success: boolean }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tempIdentifier, setTempIdentifier] = useState<string>('');
  const [tempType, setTempType] = useState<'email' | 'mobile'>('email');

  useEffect(() => {
    console.log('[AuthContext] Checking for existing token...');
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('auth_token');
        console.log('[AuthContext] Token found:', !!token);
        if (token) {
          // Re-hydrate user profile from server so dashboard has real data
          try {
            const profile = await getMyProfile();
            const genderLabel = ['Unspecified', 'Male', 'Female', 'Other'];
            const hydratedUser: User = {
              fullName: profile.fullName ?? `${profile.firstName ?? ''} ${profile.lastName ?? ''}`.trim(),
              email: profile.email ?? '',
              mobileNumber: profile.mobileNumber ?? '',
              avatar: profile.profileImageUrl ?? undefined,
              dateOfBirth: profile.dateOfBirth ?? undefined,
              gender: genderLabel[profile.gender] ?? 'Unspecified',
              preferredCurrency: profile.preferredCurrency ?? undefined,
              city: profile.city ?? undefined,
              country: profile.country ?? undefined,
              travelStyle: profile.travelStyle ?? undefined,
              interests: profile.interests ?? undefined,
            };
            setUser(hydratedUser);
            console.log('[AuthContext] User re-hydrated from /api/users/me');
          } catch (profileErr) {
            // Token may be expired — clear it and force re-login
            console.log('[AuthContext] Failed to re-hydrate profile, clearing token:', profileErr);
            await AsyncStorage.removeItem('auth_token');
            return;
          }
          setIsAuthenticated(true);
        }
      } catch (e) {
        console.log('[AuthContext] Error checking token:', e);
      }
    };
    checkToken();
  }, []);

  const login = async (identifier: string) => {
    console.log('[AuthContext] >>> login() called with identifier:', identifier);
    setIsLoading(true);
    try {
      setTempIdentifier(identifier);
      const isEmail = identifier.includes('@');
      setTempType(isEmail ? 'email' : 'mobile');
      console.log('[AuthContext] Detected type:', isEmail ? 'email' : 'mobile');

      console.log('[AuthContext] Calling sendOtp()...');
      await sendOtp(identifier);
      console.log('[AuthContext] sendOtp() succeeded');
      
      console.log('[AuthContext] <<< login() returning success');
      return { success: true };
    } catch (e: any) {
      console.log('[AuthContext] ❌ login() error:', e.message);
      throw new Error(e.message || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (otp: string) => {
    console.log('[AuthContext] >>> verifyOtp() called with otp:', otp);
    console.log('[AuthContext] Using tempIdentifier:', tempIdentifier);
    setIsLoading(true);
    try {
      console.log('[AuthContext] Calling verifyOtpRequest()...');
      const resp = await verifyOtpRequest(tempIdentifier, otp);
      console.log('[AuthContext] verifyOtpRequest() returned:', JSON.stringify(resp, null, 2));

      if (resp.status === 'authenticated') {
        console.log('[AuthContext] Status is authenticated');
        if (resp.token) {
          console.log('[AuthContext] Saving token to AsyncStorage');
          await AsyncStorage.setItem('auth_token', resp.token);
        }
        if (resp.user) {
          console.log('[AuthContext] Setting user:', resp.user);
          setUser(resp.user as User);
        }
        console.log('[AuthContext] Setting isAuthenticated = true');
        setIsAuthenticated(true);
        console.log('[AuthContext] <<< verifyOtp() returning dashboard');
        return { success: true, isNewUser: false, nextStep: 'dashboard' as const };
      }

      if (resp.status === 'partial' || resp.status === 'register') {
        console.log('[AuthContext] Status is', resp.status, '- new user flow');
        console.log('[AuthContext] <<< verifyOtp() returning completeProfile');
        return { success: true, isNewUser: true, nextStep: 'completeProfile' as const };
      }

      console.log('[AuthContext] ❌ Invalid status:', resp.status);
      throw new Error('Invalid verification code. Please try again.');
    } catch (e: any) {
      console.log('[AuthContext] ❌ verifyOtp() error:', e.message);
      throw new Error(e.message || 'OTP verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const completeProfile = async (profileData: ProfileFormData) => {
    console.log('[AuthContext] >>> completeProfile() called');
    console.log('[AuthContext] Profile data:', JSON.stringify(profileData, null, 2));
    setIsLoading(true);
    try {
      // Map gender string -> int enum expected by server
      const genderMap: Record<string, number> = {
        Unspecified: 0,
        Male: 1,
        Female: 2,
        Other: 3,
      };

      const payload: any = {
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        password: profileData.password,
        // Identifier — always prefer the verified one from OTP flow
        email: tempType === 'email' ? tempIdentifier : profileData.email?.trim() || undefined,
        mobileNumber: tempType === 'mobile' ? tempIdentifier : profileData.mobileNumber?.trim() || undefined,
        gender: profileData.gender ? genderMap[profileData.gender] : 0,
        dateOfBirth: profileData.dateOfBirth || undefined,
        profileImage: profileData.avatar || undefined,
        // fullName is optional/backwards-compat — send it too
        fullName: `${profileData.firstName} ${profileData.lastName}`.trim(),
      };

      console.log('[AuthContext] Calling registerRequest() with payload:', JSON.stringify(payload, null, 2));
      await registerRequest(payload);
      console.log('[AuthContext] registerRequest() succeeded');

      const newUser: User = {
        fullName: payload.fullName,
        email: payload.email || '',
        mobileNumber: payload.mobileNumber || '',
        avatar: profileData.avatar,
        dateOfBirth: profileData.dateOfBirth,
        gender: profileData.gender,
        profession: profileData.profession,
        preferredCurrency: profileData.preferredCurrency,
        city: profileData.city,
        country: profileData.country,
        travelStyle: payload.travelStyle,
        interests: payload.interests,
      };

      console.log('[AuthContext] Setting user:', newUser);
      setUser(newUser);
      console.log('[AuthContext] Setting isAuthenticated = true');
      setIsAuthenticated(true);
      console.log('[AuthContext] <<< completeProfile() returning success');
      return { success: true };
    } catch (e: any) {
      console.log('[AuthContext] ❌ completeProfile() error:', e.message);
      throw new Error(e.message || 'Failed to complete profile');
    } finally {
      setIsLoading(false)
    }
  };

  const logout = async () => {
    console.log('[AuthContext] >>> logout() called');
    setIsLoading(true);
    try {
      await AsyncStorage.removeItem('auth_token');
      setUser(null);
      setIsAuthenticated(false);
      setTempIdentifier('');
      console.log('[AuthContext] <<< logout() completed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        tempIdentifier,
        tempType,
        login,
        verifyOtp,
        completeProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
