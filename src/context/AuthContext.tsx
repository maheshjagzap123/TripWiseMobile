import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileFormData } from '../schemas/validation';
import { sendOtp, verifyOtpRequest, registerRequest } from '../services/auth';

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
  verifyOtp: (otp: string) => Promise<{ success: boolean; isNewUser: boolean }>;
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
    // Quick check for existing token (non-blocking)
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
          setIsAuthenticated(true);
        }
      } catch (e) {
        // ignore
      }
    };
    checkToken();
  }, []);

  const login = async (identifier: string) => {
    setIsLoading(true);
    try {
      setTempIdentifier(identifier);
      const isEmail = identifier.includes('@');
      setTempType(isEmail ? 'email' : 'mobile');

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
        return { success: true, isNewUser: false };
      }

      if (resp.status === 'partial' || resp.status === 'register') {
        return { success: true, isNewUser: true };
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
      const payload: any = { ...profileData };
      if (tempType === 'email' && tempIdentifier) payload.email = tempIdentifier;
      if (tempType === 'mobile' && tempIdentifier) payload.mobileNumber = tempIdentifier;

      await registerRequest(payload);

      const newUser: User = {
        fullName: payload.fullName || `${payload.firstName || ''} ${payload.lastName || ''}`.trim(),
        email: payload.email || '',
        mobileNumber: payload.mobileNumber || '',
        avatar: payload.avatar,
        dateOfBirth: payload.dateOfBirth,
        gender: payload.gender,
        profession: payload.profession,
        preferredCurrency: payload.preferredCurrency,
        city: payload.city,
        country: payload.country,
        travelStyle: payload.travelStyle,
        interests: payload.interests,
      };

      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true };
    } catch (e: any) {
      throw new Error(e.message || 'Failed to complete profile');
    } finally {
      setIsLoading(false)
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
