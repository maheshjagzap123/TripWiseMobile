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
  fullName: z.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be under 50 characters'),
  email: z.string()
    .trim()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  mobileNumber: z.string()
    .trim()
    .min(1, 'Mobile number is required')
    .refine((val) => {
      const strippedPhone = val.replace(/[\s()\-+]/g, '');
      return strippedPhone.length >= 7 && strippedPhone.length <= 15 && /^\d+$/.test(strippedPhone);
    }, 'Invalid mobile number format'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['Male', 'Female', 'Other'], {
    message: 'Please select a gender option',
  }),
  profession: z.string().min(1, 'Please select your profession'),
  preferredCurrency: z.enum(['INR', 'USD', 'EUR', 'GBP'], {
    message: 'Please select a preferred currency',
  }),

  city: z.string().trim().min(1, 'City is required'),
  country: z.string().trim().min(1, 'Country is required'),
  travelStyle: z.string().min(1, 'Please select a preferred travel style'),
  interests: z.array(z.string()),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

