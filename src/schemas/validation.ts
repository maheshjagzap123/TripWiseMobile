import { z } from 'zod';

export const phoneRegex = /^\+?[1-9]\d{1,14}$/;

export const loginSchema = z.object({
  identifier: z.string()
    .trim()
    .min(1, 'Email or Mobile Number is required')
    .refine((val) => {
      const cleanVal = val.trim();
      const isEmail = z.string().email().safeParse(cleanVal).success;
      // Strip formatting spaces, brackets, hyphens
      const strippedPhone = cleanVal.replace(/[\s()\-+]/g, '');
      const isPhone = strippedPhone.length >= 7 && strippedPhone.length <= 15 && /^\d+$/.test(strippedPhone);
      return isEmail || isPhone;
    }, {
      message: 'Please enter a valid email address or mobile number',
    }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const profileSchema = z.object({
  avatar: z.string().optional(),
  firstName: z.string()
    .trim()
    .min(1, 'First name is required')
    .max(50, 'First name must be under 50 characters'),
  lastName: z.string()
    .trim()
    .min(1, 'Last name is required')
    .max(50, 'Last name must be under 50 characters'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password too long'),
  email: z.string().trim().optional(),
  mobileNumber: z.string().trim().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['Male', 'Female', 'Other', 'Unspecified']).optional(),
  profession: z.string().optional(),
  preferredCurrency: z.enum(['INR', 'USD', 'EUR', 'GBP']).optional(),
  city: z.string().trim().optional(),
  country: z.string().trim().optional(),
  travelStyle: z.string().optional(),
  interests: z.array(z.string()).optional(),
}).refine(
  (data) => !!(data.email?.trim() || data.mobileNumber?.trim()),
  {
    message: 'Either email or mobile number is required',
    path: ['email'],
  }
).refine(
  (data) => !data.email?.trim() || z.string().email().safeParse(data.email.trim()).success,
  {
    message: 'Invalid email address',
    path: ['email'],
  }
).refine(
  (data) => {
    if (!data.mobileNumber?.trim()) return true;
    const stripped = data.mobileNumber.replace(/[\s()\-+]/g, '');
    return stripped.length >= 7 && stripped.length <= 15 && /^\d+$/.test(stripped);
  },
  {
    message: 'Invalid mobile number format',
    path: ['mobileNumber'],
  }
).refine(
  (data) => {
    if (!data.dateOfBirth) return true;
    return new Date(data.dateOfBirth) < new Date();
  },
  {
    message: 'Date of birth must be in the past',
    path: ['dateOfBirth'],
  }
);

export type ProfileFormData = z.infer<typeof profileSchema>;

