// ============================================
// FINSIGHT AI - MOCK DATA
// ============================================

// ============================================
// FINSIGHT AI - MOCK DATA (INR)
// ============================================

export const mockDashboardSummary = {
  totalBalance: 452300,
  monthlyIncome: 85000,
  monthlyExpenses: 48200,
  savingsRate: 43.2,
  investmentValue: 1254300,
  investmentChange: 8.5,
  budgetUtilization: 72.5,
  savingsGoals: {
    total: 5,
    completed: 2,
    inProgress: 3,
  },
};

export const mockExpenseBreakdown = [
  { name: 'Food & Dining', value: 12500, percentage: 25.9, color: '#ef4444' },
  { name: 'Transportation', value: 8500, percentage: 17.6, color: '#f59e0b' },
  { name: 'Entertainment', value: 6200, percentage: 12.9, color: '#8b5cf6' },
  { name: 'Shopping', value: 9500, percentage: 19.7, color: '#ec4899' },
  { name: 'Utilities', value: 4500, percentage: 9.3, color: '#06b6d4' },
  { name: 'Healthcare', value: 3800, percentage: 7.9, color: '#10b981' },
  { name: 'Other', value: 3200, percentage: 6.7, color: '#6b7280' },
];

export const mockInvestmentGrowth = [
  { month: 'Jan', value: 980000 },
  { month: 'Feb', value: 1020000 },
  { month: 'Mar', value: 1050000 },
  { month: 'Apr', value: 1090000 },
  { month: 'May', value: 1150000 },
  { month: 'Jun', value: 1180000 },
  { month: 'Jul', value: 1220000 },
  { month: 'Aug', value: 1254300 },
];

export const mockMonthlySpending = [
  { month: 'Jan', amount: 42000 },
  { month: 'Feb', amount: 45000 },
  { month: 'Mar', amount: 41000 },
  { month: 'Apr', amount: 48000 },
  { month: 'May', amount: 46000 },
  { month: 'Jun', amount: 48200 },
];

export const mockSavingsProgress = [
  {
    id: '1',
    name: 'Emergency Fund',
    icon: '🚨',
    targetAmount: 100000,
    currentAmount: 75000,
    progress: 75,
    color: '#06b6d4',
  },
  {
    id: '2',
    name: 'Vacation',
    icon: '✈️',
    targetAmount: 50000,
    currentAmount: 32000,
    progress: 64,
    color: '#10b981',
  },
  {
    id: '3',
    name: 'New Car',
    icon: '🚗',
    targetAmount: 500000,
    currentAmount: 200000,
    progress: 40,
    color: '#8b5cf6',
  },
];

export const mockAssetAllocation = [
  { name: 'Stocks', value: 627150, percentage: 50 },
  { name: 'Bonds', value: 250860, percentage: 20 },
  { name: 'Crypto', value: 188145, percentage: 15 },
  { name: 'ETFs', value: 125430, percentage: 10 },
  { name: 'Real Estate', value: 62715, percentage: 5 },
];

export const mockAIInsights = [
  {
    id: '1',
    type: 'success' as const,
    title: 'Great job on saving!',
    description: 'You saved 15% more than last month. Keep it up!',
    icon: '🎉',
  },
  {
    id: '2',
    type: 'warning' as const,
    title: 'Entertainment spending increased',
    description: 'Your entertainment expenses are 23% higher than average.',
    icon: '⚠️',
  },
  {
    id: '3',
    type: 'info' as const,
    title: 'Investment opportunity',
    description: 'Consider diversifying your portfolio with more bonds.',
    icon: '💡',
  },
];

export const mockRecentTransactions = [
  {
    id: '1',
    description: 'Big Bazaar',
    category: 'Food & Dining',
    amount: -1250,
    date: '2024-01-15',
    icon: '🍔',
  },
  {
    id: '2',
    description: 'Salary Deposit',
    category: 'Income',
    amount: 85000,
    date: '2024-01-15',
    icon: '💰',
  },
  {
    id: '3',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: -649,
    date: '2024-01-14',
    icon: '🎬',
  },
  {
    id: '4',
    description: 'Petrol Pump',
    category: 'Transportation',
    amount: -2500,
    date: '2024-01-14',
    icon: '⛽',
  },
  {
    id: '5',
    description: 'Amazon Purchase',
    category: 'Shopping',
    amount: -3499,
    date: '2024-01-13',
    icon: '📦',
  },
];

export const mockBudgetCategories = [
  {
    id: '1',
    category: 'Food & Dining',
    allocated: 15000,
    spent: 12500,
    remaining: 2500,
    icon: '🍔',
    color: '#ef4444',
  },
  {
    id: '2',
    category: 'Transportation',
    allocated: 10000,
    spent: 8500,
    remaining: 1500,
    icon: '🚗',
    color: '#f59e0b',
  },
  {
    id: '3',
    category: 'Entertainment',
    allocated: 8000,
    spent: 6200,
    remaining: 1800,
    icon: '🎬',
    color: '#8b5cf6',
  },
  {
    id: '4',
    category: 'Shopping',
    allocated: 12000,
    spent: 9500,
    remaining: 2500,
    icon: '🛍️',
    color: '#ec4899',
  },
  {
    id: '5',
    category: 'Utilities',
    allocated: 5000,
    spent: 4500,
    remaining: 500,
    icon: '💡',
    color: '#06b6d4',
  },
];

export default {
  mockDashboardSummary,
  mockExpenseBreakdown,
  mockInvestmentGrowth,
  mockMonthlySpending,
  mockSavingsProgress,
  mockAssetAllocation,
  mockAIInsights,
  mockRecentTransactions,
  mockBudgetCategories,
};