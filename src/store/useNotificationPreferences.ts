import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface NotificationPreferences {
  budgetAlerts: boolean;
  aiInsights: boolean;
  goalCompletionAlerts: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  savingsReminders: boolean;
  investmentUpdates: boolean;
  transactionAlerts: boolean;
}

interface NotificationPreferencesStore {
  preferences: NotificationPreferences;
  updatePreference: (key: keyof NotificationPreferences, value: boolean) => void;
  updatePreferences: (prefs: Partial<NotificationPreferences>) => void;
  resetPreferences: () => void;
  isEnabled: (key: keyof NotificationPreferences) => boolean;
}

const DEFAULT_PREFERENCES: NotificationPreferences = {
  budgetAlerts: true,
  aiInsights: true,
  goalCompletionAlerts: true,
  emailNotifications: false,
  pushNotifications: false,
  savingsReminders: true,
  investmentUpdates: true,
  transactionAlerts: true,
};

export const useNotificationPreferences = create<NotificationPreferencesStore>()(
  persist(
    (set, get) => ({
      preferences: DEFAULT_PREFERENCES,

      updatePreference: (key, value) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            [key]: value,
          },
        })),

      updatePreferences: (prefs) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            ...prefs,
          },
        })),

      resetPreferences: () =>
        set({
          preferences: DEFAULT_PREFERENCES,
        }),

      isEnabled: (key) => get().preferences[key],
    }),
    {
      name: 'notification-preferences',
    }
  )
);