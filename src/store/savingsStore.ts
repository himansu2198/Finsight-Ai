// src/store/savingsStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  SavingsGoal,
  SavingsGoalFormData,
  ApiResponse,
} from '@/types';
import { mockSavingsProgress } from '@/services/mockData';

interface SavingsState {
  // State
  goals: SavingsGoal[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchGoals: () => Promise<void>;
  createGoal: (data: SavingsGoalFormData) => Promise<ApiResponse<SavingsGoal>>;
  updateGoal: (id: string, data: Partial<SavingsGoal>) => Promise<ApiResponse<SavingsGoal>>;
  deleteGoal: (id: string) => Promise<ApiResponse<{ id: string }>>;
  addContribution: (id: string, amount: number) => Promise<ApiResponse<void>>;
  pauseGoal: (id: string) => Promise<ApiResponse<SavingsGoal>>;
  resumeGoal: (id: string) => Promise<ApiResponse<SavingsGoal>>;
  completeGoal: (id: string) => Promise<ApiResponse<SavingsGoal>>;

  // Utility Methods
  calculateProgress: (goal: SavingsGoal) => number;
  calculateMonthsRemaining: (goal: SavingsGoal) => number | null;
  getTotalSaved: () => number;
  getTotalTarget: () => number;
  getCompletedGoalsCount: () => number;
  getActiveGoalsCount: () => number;

  // Clear error
  clearError: () => void;
}

export const useSavingsStore = create<SavingsState>()(
  persist(
    (set, get) => ({
      // Initial State
      goals: [],
      isLoading: false,
      error: null,

      // Fetch all savings goals
      fetchGoals: async () => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800));

          // Convert mock data to SavingsGoal type
          const goals: SavingsGoal[] = mockSavingsProgress.map((goal) => ({
            id: goal.id,
            name: goal.name,
            icon: goal.icon,
            targetAmount: goal.targetAmount,
            currentAmount: goal.currentAmount,
            deadline: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(), // 6 months from now
            category: 'general',
            monthlyContribution: Math.floor((goal.targetAmount - goal.currentAmount) / 6),
            status: goal.progress === 100 ? 'completed' : 'in_progress',
            createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days ago
            completedAt: goal.progress === 100 ? new Date().toISOString() : undefined,
          }));

          set({ goals, isLoading: false });
        } catch (error) {
          set({
            error: 'Failed to fetch savings goals',
            isLoading: false,
          });
        }
      },

      // Create new savings goal
      createGoal: async (data: SavingsGoalFormData) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const newGoal: SavingsGoal = {
            id: Date.now().toString(),
            name: data.name,
            icon: data.icon || '🎯',
            targetAmount: Number(data.targetAmount),
            currentAmount: data.currentAmount ? Number(data.currentAmount) : 0,
            deadline: typeof data.deadline === 'string' ? data.deadline : data.deadline.toISOString(),
            category: data.category || 'general',
            monthlyContribution: 0,
            status: 'in_progress',
            createdAt: new Date().toISOString(),
          };

          // Calculate suggested monthly contribution
          const now = new Date();
          const deadlineDate = new Date(newGoal.deadline);
          const monthsRemaining = Math.max(
            1,
            Math.ceil((deadlineDate.getTime() - now.getTime()) / (30 * 24 * 60 * 60 * 1000))
          );
          const remaining = newGoal.targetAmount - newGoal.currentAmount;
          newGoal.monthlyContribution = Math.ceil(remaining / monthsRemaining);

          set((state) => ({
            goals: [...state.goals, newGoal],
            isLoading: false,
          }));

          return { success: true, data: newGoal };
        } catch (error) {
          set({ error: 'Failed to create savings goal', isLoading: false });
          return { success: false, error: 'Failed to create savings goal' };
        }
      },

      // Update existing savings goal
      updateGoal: async (id: string, data: Partial<SavingsGoal>) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => ({
            goals: state.goals.map((goal) => {
              if (goal.id === id) {
                const updatedGoal = { ...goal, ...data };

                // Recalculate monthly contribution if target or deadline changed
                if (data.targetAmount || data.deadline) {
                  const now = new Date();
                  const deadlineDate = new Date(updatedGoal.deadline);
                  const monthsRemaining = Math.max(
                    1,
                    Math.ceil((deadlineDate.getTime() - now.getTime()) / (30 * 24 * 60 * 60 * 1000))
                  );
                  const remaining = updatedGoal.targetAmount - updatedGoal.currentAmount;
                  updatedGoal.monthlyContribution = Math.ceil(remaining / monthsRemaining);
                }

                // Check if goal is completed
                if (updatedGoal.currentAmount >= updatedGoal.targetAmount && updatedGoal.status !== 'completed') {
                  updatedGoal.status = 'completed';
                  updatedGoal.completedAt = new Date().toISOString();
                }

                return updatedGoal;
              }
              return goal;
            }),
            isLoading: false,
          }));

          const updatedGoal = get().goals.find((g) => g.id === id);
          return { success: true, data: updatedGoal! };
        } catch (error) {
          set({ error: 'Failed to update savings goal', isLoading: false });
          return { success: false, error: 'Failed to update savings goal' };
        }
      },

      // Delete savings goal
      deleteGoal: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => ({
            goals: state.goals.filter((goal) => goal.id !== id),
            isLoading: false,
          }));

          return { success: true, data: { id } };
        } catch (error) {
          set({ error: 'Failed to delete savings goal', isLoading: false });
          return { success: false, error: 'Failed to delete savings goal' };
        }
      },

      // Add contribution to a savings goal
      addContribution: async (id: string, amount: number) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => ({
            goals: state.goals.map((goal) => {
              if (goal.id === id) {
                const newAmount = goal.currentAmount + amount;
                const isCompleted = newAmount >= goal.targetAmount;

                return {
                  ...goal,
                  currentAmount: newAmount,
                  status: isCompleted ? 'completed' : goal.status,
                  completedAt: isCompleted ? new Date().toISOString() : goal.completedAt,
                };
              }
              return goal;
            }),
            isLoading: false,
          }));

          return { success: true };
        } catch (error) {
          set({ error: 'Failed to add contribution', isLoading: false });
          return { success: false, error: 'Failed to add contribution' };
        }
      },

      // Pause a savings goal
      pauseGoal: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 300));

          set((state) => ({
            goals: state.goals.map((goal) =>
              goal.id === id ? { ...goal, status: 'paused' } : goal
            ),
            isLoading: false,
          }));

          const updatedGoal = get().goals.find((g) => g.id === id);
          return { success: true, data: updatedGoal! };
        } catch (error) {
          set({ error: 'Failed to pause goal', isLoading: false });
          return { success: false, error: 'Failed to pause goal' };
        }
      },

      // Resume a paused savings goal
      resumeGoal: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 300));

          set((state) => ({
            goals: state.goals.map((goal) =>
              goal.id === id ? { ...goal, status: 'in_progress' } : goal
            ),
            isLoading: false,
          }));

          const updatedGoal = get().goals.find((g) => g.id === id);
          return { success: true, data: updatedGoal! };
        } catch (error) {
          set({ error: 'Failed to resume goal', isLoading: false });
          return { success: false, error: 'Failed to resume goal' };
        }
      },

      // Manually complete a goal
      completeGoal: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 300));

          set((state) => ({
            goals: state.goals.map((goal) =>
              goal.id === id
                ? {
                    ...goal,
                    status: 'completed',
                    completedAt: new Date().toISOString(),
                    currentAmount: goal.targetAmount,
                  }
                : goal
            ),
            isLoading: false,
          }));

          const updatedGoal = get().goals.find((g) => g.id === id);
          return { success: true, data: updatedGoal! };
        } catch (error) {
          set({ error: 'Failed to complete goal', isLoading: false });
          return { success: false, error: 'Failed to complete goal' };
        }
      },

      // Calculate progress percentage
      calculateProgress: (goal: SavingsGoal) => {
        if (goal.targetAmount === 0) return 0;
        const progress = (goal.currentAmount / goal.targetAmount) * 100;
        return Math.min(Math.round(progress), 100);
      },

      // Calculate months remaining to reach goal - FIXED!
      calculateMonthsRemaining: (goal: SavingsGoal) => {
        if (goal.status === 'completed') return 0;
        
        // FIXED: Check if monthlyContribution exists and is greater than 0
        if (!goal.monthlyContribution || goal.monthlyContribution === 0) return null;

        const remaining = goal.targetAmount - goal.currentAmount;
        const months = Math.ceil(remaining / goal.monthlyContribution);
        
        // Also check deadline
        const now = new Date();
        const deadlineDate = new Date(goal.deadline);
        const monthsUntilDeadline = Math.ceil(
          (deadlineDate.getTime() - now.getTime()) / (30 * 24 * 60 * 60 * 1000)
        );

        return Math.min(months, Math.max(0, monthsUntilDeadline));
      },

      // Get total saved across all goals
      getTotalSaved: () => {
        return get().goals.reduce((total, goal) => total + goal.currentAmount, 0);
      },

      // Get total target across all goals
      getTotalTarget: () => {
        return get().goals.reduce((total, goal) => total + goal.targetAmount, 0);
      },

      // Get count of completed goals
      getCompletedGoalsCount: () => {
        return get().goals.filter((goal) => goal.status === 'completed').length;
      },

      // Get count of active goals
      getActiveGoalsCount: () => {
        return get().goals.filter((goal) => goal.status === 'in_progress').length;
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'savings-storage',
      partialize: (state) => ({
        goals: state.goals,
      }),
    }
  )
);