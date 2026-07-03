import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProfileFormData } from '../schemas/validation';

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
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tempIdentifier, setTempIdentifier] = useState<string>('');
  const [tempType, setTempType] = useState<'email' | 'mobile'>('email');

  useEffect(() => {
    // Simulate reading a token from local storage
    const checkToken = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        // For demonstration: not authenticated initially
        setIsAuthenticated(false);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    checkToken();
  }, []);

  const login = async (identifier: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setTempIdentifier(identifier);
    const isEmail = identifier.includes('@');
    setTempType(isEmail ? 'email' : 'mobile');
    setIsLoading(false);
    return { success: true };
  };

  const verifyOtp = async (otp: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);

    // Mock validation rules:
    // 111111 = Registered user
    // 222222 = New user
    // Anything else = Error code
    if (otp === '111111') {
      const isEmail = tempIdentifier.includes('@');
      const mockUser: User = {
        fullName: 'Alex Mercer',
        email: isEmail ? tempIdentifier : 'alex.mercer@gmail.com',
        mobileNumber: isEmail ? '+919876543210' : tempIdentifier,
        avatar: 'AM',
        dateOfBirth: '1995-08-15',
        gender: 'Male',
        profession: 'Digital Nomad',
        preferredCurrency: 'USD',
        city: 'San Francisco',
        country: 'United States',
        travelStyle: 'Adventure',
        interests: ['Mountains', 'Road Trips', 'Photography'],
      };
      setUser(mockUser);
      setIsAuthenticated(true);
      return { success: true, isNewUser: false };
    } else if (otp === '222222') {
      return { success: true, isNewUser: true };
    } else {
      throw new Error('Invalid verification code. Please try again.');
    }
  };

  const completeProfile = async (profileData: ProfileFormData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const mockUser: User = {
      ...profileData,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    setIsLoading(false);
    return { success: true };
  };

  const logout = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser(null);
    setIsAuthenticated(false);
    setTempIdentifier('');
    setIsLoading(false);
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
