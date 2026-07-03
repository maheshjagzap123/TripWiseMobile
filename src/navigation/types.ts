export type AuthStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  OtpVerification: { identifier: string; type: 'email' | 'mobile' };
  CompleteProfile: undefined;
  Dashboard: undefined;
};
