// ============================================
// FINSIGHT AI - TYPE DEFINITIONS
// ============================================

// ========== USER & AUTH ==========
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  dateOfBirth?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// ========== BUDGET & EXPENSES ==========
export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  paymentMethod?: string;
  merchant?: string;
}

export interface Budget {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  remaining: number;
  period: 'monthly' | 'weekly' | 'yearly';
  startDate: string;
  endDate?: string;
}

export interface CategorySpending {
  name: string;
  value: number;
  percentage: number;
  color?: string;
}

export interface MonthlySpending {
  month: string;
  amount: number;
}

// ========== SAVINGS ==========
export interface SavingsGoal {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category?: string;
  monthlyContribution?: number;
  status: 'in_progress' | 'completed' | 'paused';
  createdAt: string;
  completedAt?: string;
}

// ========== INVESTMENTS ==========
export interface Investment {
  id: string;
  name: string;
  symbol: string;
  type: 'stocks' | 'bonds' | 'crypto' | 'etf' | 'mutual' | 'realestate';
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  purchaseDate: string;
}

export interface Portfolio {
  holdings: Investment[];
  totalValue: number;
  totalGainLoss: number;
}

export interface PortfolioPerformance {
  date: string;
  value: number;
}

export interface AssetAllocation {
  type: string;
  value: number;
  percentage?: number;
}

// ========== AI CHAT ==========
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  hasChart?: boolean;
  chartType?: 'pie' | 'line' | 'bar' | 'donut';
  chartData?: any;
  isError?: boolean;
}

export interface AIRecommendation {
  id: string;
  type: 'spending' | 'saving' | 'budget' | 'investment';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  action?: string;
  potentialSavings?: number;
}

// ========== DASHBOARD ==========
export interface DashboardSummary {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsRate: number;
  investmentValue: number;
  investmentChange: number;
  budgetUtilization: number;
  savingsGoals: {
    total: number;
    completed: number;
    inProgress: number;
  };
}

export interface FinancialInsight {
  id: string;
  type: 'warning' | 'success' | 'info' | 'danger';
  category: 'spending' | 'saving' | 'investing' | 'budget';
  title: string;
  description: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
}

// ========== API RESPONSES ==========
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages?: number;
}

// ========== FORM TYPES ==========
export interface ExpenseFormData {
  amount: number | string;
  category: string;
  description: string;
  date: string | Date;
  paymentMethod?: string;
}

export interface BudgetFormData {
  category: string;
  amount: number | string;
  period: 'monthly' | 'weekly' | 'yearly';
  startDate: string | Date;
  endDate?: string | Date;
}

export interface SavingsGoalFormData {
  name: string;
  targetAmount: number | string;
  currentAmount?: number | string;
  deadline: string | Date;
  category?: string;
  icon?: string;
}

export interface InvestmentFormData {
  name: string;
  type: string;
  amount: number | string;
  purchasePrice: number | string;
  currentPrice?: number | string;
  quantity: number | string;
  purchaseDate: string | Date;
}

export interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string | Date;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

// ========== COMPONENT PROPS ==========
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showClose?: boolean;
}

export interface ToastProps {
  id: string | number;
  type?: 'info' | 'success' | 'warning' | 'error';
  message: string;
  duration?: number;
  onClose: (id: string | number) => void;
}

export interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

// ========== CHART PROPS ==========
export interface ChartDataPoint {
  [key: string]: string | number;
}

export interface LineConfig {
  key: string;
  color: string;
  name: string;
}

export interface BarConfig {
  key: string;
  color: string;
  name: string;
}

// ========== CONSTANTS ==========
export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface InvestmentType {
  id: string;
  name: string;
  color: string;
}

export interface RiskLevel {
  label: string;
  color: string;
  description: string;
}

// ========== STORE TYPES ==========
export interface BudgetStore {
  budgets: Budget[];
  expenses: Expense[];
  categorySpending: CategorySpending[];
  monthlySpending: MonthlySpending[];
  isLoading: boolean;
  error: string | null;
  fetchBudgets: () => Promise<void>;
  createBudget: (data: BudgetFormData) => Promise<ApiResponse<Budget>>;
  updateBudget: (id: string, data: Partial<Budget>) => Promise<ApiResponse<Budget>>;
  deleteBudget: (id: string) => Promise<ApiResponse<{ id: string }>>;
  fetchExpenses: (filters?: any) => Promise<void>;
  createExpense: (data: ExpenseFormData) => Promise<ApiResponse<Expense>>;
  updateExpense: (id: string, data: Partial<Expense>) => Promise<ApiResponse<Expense>>;
  deleteExpense: (id: string) => Promise<ApiResponse<{ id: string }>>;
  fetchCategorySpending: () => Promise<void>;
  fetchMonthlySpending: () => Promise<void>;
  clearError: () => void;
}

export interface SavingsStore {
  goals: SavingsGoal[];
  isLoading: boolean;
  error: string | null;
  fetchGoals: () => Promise<void>;
  createGoal: (data: SavingsGoalFormData) => Promise<ApiResponse<SavingsGoal>>;
  updateGoal: (id: string, data: Partial<SavingsGoal>) => Promise<ApiResponse<SavingsGoal>>;
  deleteGoal: (id: string) => Promise<ApiResponse<{ id: string }>>;
  addContribution: (id: string, amount: number) => Promise<ApiResponse<void>>;
  calculateProgress: (goal: SavingsGoal) => number;
  calculateMonthsRemaining: (goal: SavingsGoal) => number | null;
  clearError: () => void;
}

export interface InvestmentStore {
  portfolio: Portfolio;
  performance: PortfolioPerformance[];
  assetAllocation: AssetAllocation[];
  isLoading: boolean;
  error: string | null;
  fetchPortfolio: () => Promise<void>;
  fetchPerformance: (period?: string) => Promise<void>;
  fetchAssetAllocation: () => Promise<void>;
  addInvestment: (data: InvestmentFormData) => Promise<ApiResponse<Investment>>;
  updateInvestment: (id: string, data: Partial<Investment>) => Promise<ApiResponse<Investment>>;
  deleteInvestment: (id: string) => Promise<ApiResponse<{ id: string }>>;
  clearError: () => void;
}

export interface AIChatStore {
  messages: ChatMessage[];
  suggestions: string[];
  isTyping: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<ApiResponse<ChatMessage>>;
  clearChat: () => void;
  deleteMessage: (id: string) => void;
  clearError: () => void;
}

export interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<ApiResponse<{ user: User; token: string }>>;
  register: (data: RegisterData) => Promise<ApiResponse<{ user: User; token: string }>>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
  clearError: () => void;
  checkAuth: () => Promise<void>;
}