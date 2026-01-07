import { z } from 'zod';


export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});


export const expenseSchema = z.object({
  amount: z.number().positive('Amount must be positive').or(
    z.string().min(1, 'Amount is required').transform((val) => parseFloat(val))
  ),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(3, 'Description must be at least 3 characters').max(200, 'Description too long'),
  date: z.string().or(z.date()),
  paymentMethod: z.string().optional(),
});


export const budgetSchema = z.object({
  category: z.string().min(1, 'Category is required'),
  amount: z.number().positive('Amount must be positive').or(
    z.string().min(1, 'Amount is required').transform((val) => parseFloat(val))
  ),
  period: z.enum(['monthly', 'weekly', 'yearly']).default('monthly'),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()).optional(),
});


export const savingsGoalSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').max(50, 'Name too long'),
  targetAmount: z.number().positive('Target amount must be positive').or(
    z.string().min(1, 'Target amount is required').transform((val) => parseFloat(val))
  ),
  currentAmount: z.number().min(0, 'Current amount cannot be negative').or(
    z.string().transform((val) => parseFloat(val || '0'))
  ).optional().default(0),
  deadline: z.string().or(z.date()),
  category: z.string().optional(),
  icon: z.string().optional(),
});


export const investmentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  type: z.string().min(1, 'Investment type is required'),
  amount: z.number().positive('Amount must be positive').or(
    z.string().min(1, 'Amount is required').transform((val) => parseFloat(val))
  ),
  purchasePrice: z.number().positive('Purchase price must be positive').or(
    z.string().min(1, 'Purchase price is required').transform((val) => parseFloat(val))
  ),
  currentPrice: z.number().positive('Current price must be positive').or(
    z.string().min(1, 'Current price is required').transform((val) => parseFloat(val))
  ).optional(),
  quantity: z.number().positive('Quantity must be positive').or(
    z.string().min(1, 'Quantity is required').transform((val) => parseFloat(val))
  ),
  purchaseDate: z.string().or(z.date()),
});


export const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits').optional().or(z.literal('')),
  dateOfBirth: z.string().or(z.date()).optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
});


export const settingsSchema = z.object({
  currency: z.string().default('USD'),
  language: z.string().default('en'),
  timezone: z.string().default('America/New_York'),
  notifications: z.object({
    email: z.boolean().default(true),
    push: z.boolean().default(true),
    sms: z.boolean().default(false),
  }).optional(),
  privacy: z.object({
    showProfile: z.boolean().default(true),
    showActivity: z.boolean().default(false),
  }).optional(),
});

// Password Change Schema
export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(6, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// TypeScript type inference from Zod schemas
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ExpenseInput = z.infer<typeof expenseSchema>;
export type BudgetInput = z.infer<typeof budgetSchema>;
export type SavingsGoalInput = z.infer<typeof savingsGoalSchema>;
export type InvestmentInput = z.infer<typeof investmentSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type PasswordChangeInput = z.infer<typeof passwordChangeSchema>;


export const validateForm = <T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: Record<string, string> } => {
  try {
    const result = schema.parse(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.errors.reduce((acc, curr) => {
        acc[curr.path[0]?.toString() || 'form'] = curr.message;
        return acc;
      }, {} as Record<string, string>);
      return { success: false, errors };
    }
    return { success: false, errors: { form: 'Validation failed' } };
  }
};

export default {
  loginSchema,
  registerSchema,
  expenseSchema,
  budgetSchema,
  savingsGoalSchema,
  investmentSchema,
  profileSchema,
  settingsSchema,
  passwordChangeSchema,
  validateForm,
};