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
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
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
            setIsAuthenticated(true);
          } catch {
            await AsyncStorage.removeItem('auth_token');
          }
        }
      } catch {}
    };
    checkToken();
  }, []);

  const login = async (identifier: string) => {
    setIsLoading(true);
    try {
      setTempIdentifier(identifier);
      setTempType(identifier.includes('@') ? 'email' : 'mobile');
      await sendOtp(identifier);
      return { success: true };
    } catch (e: any) {
      throw new Error(e.message || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (otp: string) => {
    setIsLoading(true);
    try {
      const resp = await verifyOtpRequest(tempIdentifier, otp);

      if (resp.status === 'authenticated') {
        if (resp.token) {
          await AsyncStorage.setItem('auth_token', resp.token);
        }
        if (resp.user) {
          setUser(resp.user as User);
        }
        setIsAuthenticated(true);
        return { success: true, isNewUser: false, nextStep: 'dashboard' as const };
      }

      if (resp.status === 'register') {
        return { success: true, isNewUser: true, nextStep: 'completeProfile' as const };
      }

      throw new Error('Invalid verification code. Please try again.');
    } catch (e: any) {
      throw new Error(e.message || 'OTP verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const completeProfile = async (profileData: ProfileFormData) => {
    setIsLoading(true);
    try {
      const genderMap: Record<string, number> = {
        Unspecified: 0, Male: 1, Female: 2, Other: 3,
      };

      const payload: any = {
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: tempType === 'email' ? tempIdentifier : profileData.email?.trim() || undefined,
        mobileNumber: tempType === 'mobile' ? tempIdentifier : profileData.mobileNumber?.trim() || undefined,
        gender: profileData.gender ? genderMap[profileData.gender] : 0,
        dateOfBirth: profileData.dateOfBirth || undefined,
        profileImage: profileData.avatar || undefined,
      };

      const result = await registerRequest(payload);

      // Store token from registration
      if (result.token) {
        await AsyncStorage.setItem('auth_token', result.token);
      }

      const newUser: User = {
        fullName: `${payload.firstName} ${payload.lastName}`.trim(),
        email: payload.email || '',
        mobileNumber: payload.mobileNumber || '',
        avatar: profileData.avatar,
        dateOfBirth: profileData.dateOfBirth,
        gender: profileData.gender,
        profession: profileData.profession,
        preferredCurrency: profileData.preferredCurrency,
        city: profileData.city,
        country: profileData.country,
      };

      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true };
    } catch (e: any) {
      throw new Error(e.message || 'Failed to complete profile');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await AsyncStorage.removeItem('auth_token');
      setUser(null);
      setIsAuthenticated(false);
      setTempIdentifier('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isLoading, tempIdentifier, tempType, login, verifyOtp, completeProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
