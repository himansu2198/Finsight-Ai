import type { ExpenseCategory, InvestmentType, RiskLevel } from '@/types';

// ============================================
// FINSIGHT AI - APPLICATION CONSTANTS
// ============================================

export const APP_NAME = 'FinSight AI';
export const APP_DESCRIPTION = 'Premium AI-Powered Personal Finance Platform';

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.finsight-ai.com';

// Expense Categories
export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#ef4444' },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: '#f59e0b' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#8b5cf6' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#ec4899' },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: '#06b6d4' },
  { id: 'healthcare', name: 'Healthcare', icon: '⚕️', color: '#10b981' },
  { id: 'education', name: 'Education', icon: '📚', color: '#3b82f6' },
  { id: 'other', name: 'Other', icon: '📦', color: '#6b7280' },
];

// Investment Types
export const INVESTMENT_TYPES: InvestmentType[] = [
  { id: 'stocks', name: 'Stocks', color: '#3b82f6' },
  { id: 'bonds', name: 'Bonds', color: '#10b981' },
  { id: 'crypto', name: 'Cryptocurrency', color: '#f59e0b' },
  { id: 'realestate', name: 'Real Estate', color: '#8b5cf6' },
  { id: 'mutual', name: 'Mutual Funds', color: '#ec4899' },
  { id: 'etf', name: 'ETFs', color: '#06b6d4' },
];

// Risk Levels
export const RISK_LEVELS: Record<'LOW' | 'MEDIUM' | 'HIGH', RiskLevel> = {
  LOW: { label: 'Low Risk', color: 'success', description: 'Conservative portfolio' },
  MEDIUM: { label: 'Medium Risk', color: 'warning', description: 'Balanced portfolio' },
  HIGH: { label: 'High Risk', color: 'danger', description: 'Aggressive portfolio' },
};

// Time Periods
export const TIME_PERIODS = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 3 Months' },
  { value: '1y', label: 'Last Year' },
  { value: 'all', label: 'All Time' },
] as const;

// Chart Colors (Premium Palette)
export const CHART_COLORS = [
  '#06b6d4', // cyan
  '#10b981', // emerald
  '#8b5cf6', // purple
  '#f59e0b', // amber
  '#ef4444', // red
  '#ec4899', // pink
  '#3b82f6', // blue
  '#84cc16', // lime
];

// Currency Configuration - UPDATED TO INR
export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_CODE = 'INR';

// Date Formats
export const DATE_FORMAT = 'MMM dd, yyyy';
export const DATETIME_FORMAT = 'MMM dd, yyyy hh:mm a';

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Toast Duration
export const TOAST_DURATION = 3000;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'finsight_auth_token',
  USER_DATA: 'finsight_user_data',
  THEME: 'finsight_theme',
  PREFERENCES: 'finsight_preferences',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  BUDGET: '/budget',
  SAVINGS: '/savings',
  INVESTMENTS: '/investments',
  AI_CHAT: '/ai-chat',
  PROFILE: '/profile',
} as const;

// AI Chat Suggestions
export const AI_SUGGESTIONS = [
  'Analyze my spending patterns',
  'How can I save more money?',
  'Show me my investment performance',
  'Create a budget plan for me',
  'What are my top expenses?',
  'Give me financial advice',
];

// Savings Goals Templates - UPDATED TO INR
export const SAVINGS_TEMPLATES = [
  { name: 'Emergency Fund', icon: '🚨', targetAmount: 100000, duration: 12 },
  { name: 'Vacation', icon: '✈️', targetAmount: 50000, duration: 6 },
  { name: 'New Car', icon: '🚗', targetAmount: 500000, duration: 24 },
  { name: 'Home Down Payment', icon: '🏠', targetAmount: 1000000, duration: 36 },
  { name: 'Wedding', icon: '💍', targetAmount: 500000, duration: 18 },
  { name: 'Retirement', icon: '🏖️', targetAmount: 5000000, duration: 120 },
];

// Financial Insights Types
export const INSIGHTS_TYPES = {
  SPENDING: 'spending',
  SAVING: 'saving',
  INVESTING: 'investing',
  BUDGET: 'budget',
} as const;

// Animation Delays (for staggered animations)
export const ANIMATION_DELAYS = {
  CARD: 100, // ms between each card
  LIST_ITEM: 50, // ms between each list item
};

// Breakpoints (matches Tailwind defaults)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Z-Index Layers
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
  NOTIFICATION: 1080,
} as const;

export default {
  APP_NAME,
  APP_DESCRIPTION,
  EXPENSE_CATEGORIES,
  INVESTMENT_TYPES,
  RISK_LEVELS,
  TIME_PERIODS,
  CHART_COLORS,
  CURRENCY_SYMBOL,
  ROUTES,
};