// src/store/budgetStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Budget,
  Expense,
  CategorySpending,
  MonthlySpending,
  BudgetFormData,
  ExpenseFormData,
  ApiResponse,
} from '@/types';
import { mockBudgetCategories, mockExpenseBreakdown, mockMonthlySpending } from '@/services/mockData';

interface BudgetState {
  // State
  budgets: Budget[];
  expenses: Expense[];
  categorySpending: CategorySpending[];
  monthlySpending: MonthlySpending[];
  isLoading: boolean;
  error: string | null;

  // Budget Actions
  fetchBudgets: () => Promise<void>;
  createBudget: (data: BudgetFormData) => Promise<ApiResponse<Budget>>;
  updateBudget: (id: string, data: Partial<Budget>) => Promise<ApiResponse<Budget>>;
  deleteBudget: (id: string) => Promise<ApiResponse<{ id: string }>>;

  // Expense Actions
  fetchExpenses: (filters?: any) => Promise<void>;
  createExpense: (data: ExpenseFormData) => Promise<ApiResponse<Expense>>;
  updateExpense: (id: string, data: Partial<Expense>) => Promise<ApiResponse<Expense>>;
  deleteExpense: (id: string) => Promise<ApiResponse<{ id: string }>>;

  // Analytics Actions
  fetchCategorySpending: () => Promise<void>;
  fetchMonthlySpending: () => Promise<void>;
  getBudgetUtilization: (categoryId: string) => number;
  getTotalSpent: () => number;
  getTotalBudgeted: () => number;

  // Utility Actions
  clearError: () => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set, get) => ({
      // Initial State
      budgets: [],
      expenses: [],
      categorySpending: [],
      monthlySpending: [],
      isLoading: false,
      error: null,

      // Fetch all budgets
      fetchBudgets: async () => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800));

          // Convert mock data to Budget type
          const budgets: Budget[] = mockBudgetCategories.map((cat) => ({
            id: cat.id,
            category: cat.category,
            allocated: cat.allocated,
            spent: cat.spent,
            remaining: cat.remaining,
            period: 'monthly' as const,
            startDate: new Date().toISOString(),
          }));

          set({ budgets, isLoading: false });
        } catch (error) {
          set({
            error: 'Failed to fetch budgets',
            isLoading: false,
          });
        }
      },

      // Create new budget
      createBudget: async (data: BudgetFormData) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const newBudget: Budget = {
            id: Date.now().toString(),
            category: data.category,
            allocated: Number(data.amount),
            spent: 0,
            remaining: Number(data.amount),
            period: data.period,
            startDate: typeof data.startDate === 'string' ? data.startDate : data.startDate.toISOString(),
            endDate: data.endDate
              ? typeof data.endDate === 'string'
                ? data.endDate
                : data.endDate.toISOString()
              : undefined,
          };

          set((state) => ({
            budgets: [...state.budgets, newBudget],
            isLoading: false,
          }));

          return { success: true, data: newBudget };
        } catch (error) {
          set({ error: 'Failed to create budget', isLoading: false });
          return { success: false, error: 'Failed to create budget' };
        }
      },

      // Update existing budget
      updateBudget: async (id: string, data: Partial<Budget>) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => ({
            budgets: state.budgets.map((budget) =>
              budget.id === id
                ? {
                    ...budget,
                    ...data,
                    remaining: data.allocated !== undefined
                      ? data.allocated - budget.spent
                      : budget.remaining,
                  }
                : budget
            ),
            isLoading: false,
          }));

          const updatedBudget = get().budgets.find((b) => b.id === id);
          return { success: true, data: updatedBudget! };
        } catch (error) {
          set({ error: 'Failed to update budget', isLoading: false });
          return { success: false, error: 'Failed to update budget' };
        }
      },

      // Delete budget
      deleteBudget: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => ({
            budgets: state.budgets.filter((budget) => budget.id !== id),
            isLoading: false,
          }));

          return { success: true, data: { id } };
        } catch (error) {
          set({ error: 'Failed to delete budget', isLoading: false });
          return { success: false, error: 'Failed to delete budget' };
        }
      },

      // Fetch all expenses
      fetchExpenses: async (filters?: any) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 800));

          // Generate mock expenses based on category spending
          const expenses: Expense[] = mockExpenseBreakdown.map((cat, index) => ({
            id: `exp-${index}`,
            amount: cat.value,
            category: cat.name,
            description: `${cat.name} expenses`,
            date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
            paymentMethod: ['Credit Card', 'Debit Card', 'Cash'][Math.floor(Math.random() * 3)],
            merchant: 'Various',
          }));

          set({ expenses, isLoading: false });
        } catch (error) {
          set({ error: 'Failed to fetch expenses', isLoading: false });
        }
      },

      // Create new expense
      createExpense: async (data: ExpenseFormData) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const newExpense: Expense = {
            id: Date.now().toString(),
            amount: Number(data.amount),
            category: data.category,
            description: data.description,
            date: typeof data.date === 'string' ? data.date : data.date.toISOString(),
            paymentMethod: data.paymentMethod,
          };

          // Update budget spent amount
          set((state) => {
            const budget = state.budgets.find((b) => b.category === data.category);
            if (budget) {
              return {
                budgets: state.budgets.map((b) =>
                  b.id === budget.id
                    ? {
                        ...b,
                        spent: b.spent + Number(data.amount),
                        remaining: b.remaining - Number(data.amount),
                      }
                    : b
                ),
                expenses: [...state.expenses, newExpense],
                isLoading: false,
              };
            }
            return {
              expenses: [...state.expenses, newExpense],
              isLoading: false,
            };
          });

          return { success: true, data: newExpense };
        } catch (error) {
          set({ error: 'Failed to create expense', isLoading: false });
          return { success: false, error: 'Failed to create expense' };
        }
      },

      // Update existing expense
      updateExpense: async (id: string, data: Partial<Expense>) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const oldExpense = get().expenses.find((e) => e.id === id);
          
          set((state) => {
            // If category or amount changed, update budget
            if (oldExpense && (data.category || data.amount)) {
              const oldBudget = state.budgets.find((b) => b.category === oldExpense.category);
              const newBudget = state.budgets.find((b) => b.category === (data.category || oldExpense.category));
              
              let updatedBudgets = state.budgets;

              // Remove old amount from old budget
              if (oldBudget) {
                updatedBudgets = updatedBudgets.map((b) =>
                  b.id === oldBudget.id
                    ? {
                        ...b,
                        spent: b.spent - oldExpense.amount,
                        remaining: b.remaining + oldExpense.amount,
                      }
                    : b
                );
              }

              // Add new amount to new budget
              if (newBudget) {
                const newAmount = data.amount !== undefined ? Number(data.amount) : oldExpense.amount;
                updatedBudgets = updatedBudgets.map((b) =>
                  b.id === newBudget.id
                    ? {
                        ...b,
                        spent: b.spent + newAmount,
                        remaining: b.remaining - newAmount,
                      }
                    : b
                );
              }

              return {
                budgets: updatedBudgets,
                expenses: state.expenses.map((expense) =>
                  expense.id === id ? { ...expense, ...data } : expense
                ),
                isLoading: false,
              };
            }

            return {
              expenses: state.expenses.map((expense) =>
                expense.id === id ? { ...expense, ...data } : expense
              ),
              isLoading: false,
            };
          });

          const updatedExpense = get().expenses.find((e) => e.id === id);
          return { success: true, data: updatedExpense! };
        } catch (error) {
          set({ error: 'Failed to update expense', isLoading: false });
          return { success: false, error: 'Failed to update expense' };
        }
      },

      // Delete expense
      deleteExpense: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const expense = get().expenses.find((e) => e.id === id);

          set((state) => {
            if (expense) {
              const budget = state.budgets.find((b) => b.category === expense.category);
              if (budget) {
                return {
                  budgets: state.budgets.map((b) =>
                    b.id === budget.id
                      ? {
                          ...b,
                          spent: b.spent - expense.amount,
                          remaining: b.remaining + expense.amount,
                        }
                      : b
                  ),
                  expenses: state.expenses.filter((e) => e.id !== id),
                  isLoading: false,
                };
              }
            }
            return {
              expenses: state.expenses.filter((e) => e.id !== id),
              isLoading: false,
            };
          });

          return { success: true, data: { id } };
        } catch (error) {
          set({ error: 'Failed to delete expense', isLoading: false });
          return { success: false, error: 'Failed to delete expense' };
        }
      },

      // Fetch category spending analytics
      fetchCategorySpending: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));
          set({ categorySpending: mockExpenseBreakdown, isLoading: false });
        } catch (error) {
          set({ error: 'Failed to fetch category spending', isLoading: false });
        }
      },

      // Fetch monthly spending trend
      fetchMonthlySpending: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));
          set({ monthlySpending: mockMonthlySpending, isLoading: false });
        } catch (error) {
          set({ error: 'Failed to fetch monthly spending', isLoading: false });
        }
      },

      // Get budget utilization percentage
      getBudgetUtilization: (categoryId: string) => {
        const budget = get().budgets.find((b) => b.id === categoryId);
        if (!budget || budget.allocated === 0) return 0;
        return (budget.spent / budget.allocated) * 100;
      },

      // Get total spent across all budgets
      getTotalSpent: () => {
        return get().budgets.reduce((total, budget) => total + budget.spent, 0);
      },

      // Get total budgeted amount
      getTotalBudgeted: () => {
        return get().budgets.reduce((total, budget) => total + budget.allocated, 0);
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'budget-storage',
      partialize: (state) => ({
        budgets: state.budgets,
        expenses: state.expenses,
        categorySpending: state.categorySpending,
        monthlySpending: state.monthlySpending,
      }),
    }
  )
);