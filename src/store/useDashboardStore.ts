// ============================================
// DASHBOARD STORE - Zustand State Management
// ============================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TimeRange = '7days' | '30days' | '3months' | '1year';

interface DashboardState {
  // Time Range Filter
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;

  // AI Insights Toggle
  aiInsightsEnabled: boolean;
  setAiInsightsEnabled: (enabled: boolean) => void;

  // User Preferences
  notificationPreferences: {
    aiInsightsEnabled: boolean;
    emailNotifications: boolean;
    pushNotifications: boolean;
  };
  setNotificationPreferences: (prefs: Partial<DashboardState['notificationPreferences']>) => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      // Default time range is 30 days
      timeRange: '30days',
      setTimeRange: (range) => set({ timeRange: range }),

      // AI Insights enabled by default
      aiInsightsEnabled: true,
      setAiInsightsEnabled: (enabled) => set({ aiInsightsEnabled: enabled }),

      // Notification preferences
      notificationPreferences: {
        aiInsightsEnabled: true,
        emailNotifications: true,
        pushNotifications: false,
      },
      setNotificationPreferences: (prefs) =>
        set((state) => ({
          notificationPreferences: {
            ...state.notificationPreferences,
            ...prefs,
          },
        })),
    }),
    {
      name: 'dashboard-storage', // localStorage key
    }
  )
);

export default useDashboardStore;