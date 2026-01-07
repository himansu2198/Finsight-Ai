import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/useToast';
import { useNotificationPreferences } from '@/stores/useNotificationPreferences';
import {
  checkAllAlerts,
  type BudgetData,
  type SavingsGoal,
  type BudgetAlert,
} from '@/services/budgetAlertsService';

interface UseBudgetAlertsProps {
  budgets: BudgetData[];
  goals: SavingsGoal[];
  enabled?: boolean;
  useAI?: boolean;
}

/**
 * Smart Budget Alerts Hook
 * - Shows toast alerts
 * - Respects user notification preferences
 * - Supports AI insights
 */
export function useBudgetAlerts({
  budgets,
  goals,
  enabled = true,
  useAI = true,
}: UseBudgetAlertsProps) {
  const { showToast } = useToast();
  const { isEnabled } = useNotificationPreferences();

  // Track previous goal progress to avoid duplicate alerts
  const previousGoalProgress = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    if (!enabled) return;

    const checkForAlerts = async () => {
      const alerts = await checkAllAlerts(
        budgets,
        goals,
        previousGoalProgress.current,
        useAI
      );

      alerts.forEach((alert: BudgetAlert) => {
        let shouldShow = false;

        switch (alert.type) {
          case 'budget_exceeded':
          case 'budget_warning':
            shouldShow = isEnabled('budgetAlerts');
            break;

          case 'goal_reached':
          case 'goal_milestone':
            shouldShow = isEnabled('goalCompletionAlerts');
            break;

          case 'income_added':
          case 'transaction_alert':
            shouldShow = isEnabled('transactionAlerts');
            break;

          case 'ai_insight':
            shouldShow = isEnabled('aiInsights');
            break;

          case 'savings_reminder':
            shouldShow = isEnabled('savingsReminders');
            break;

          default:
            shouldShow = true;
        }

        if (shouldShow) {
          showToast(alert.message, alert.toastType, 5000);
        }
      });

      // Update goal progress snapshot
      goals.forEach((goal) => {
        previousGoalProgress.current.set(goal.id, goal.progress);
      });
    };

    checkForAlerts();
  }, [
    budgets,
    goals,
    enabled,
    useAI,
    showToast,
    isEnabled,
  ]);

  return null;
}


/**
 * Example usage in a component:
 * 
 * function BudgetPage() {
 *   const budgets = [
 *     { category: 'Food', allocated: 1000, spent: 1200, remaining: -200 },
 *     { category: 'Transport', allocated: 500, spent: 400, remaining: 100 },
 *   ];
 * 
 *   const goals = [
 *     { id: '1', name: 'Emergency Fund', target: 10000, current: 7500, progress: 75 },
 *     { id: '2', name: 'Vacation', target: 5000, current: 5000, progress: 100 },
 *   ];
 * 
 *   // Automatically shows alerts (respecting user preferences)
 *   useBudgetAlerts({ budgets, goals });
 * 
 *   // If user disabled "Budget Alerts" in settings, no budget alerts will show!
 *   // If user disabled "Goal Completion Alerts", no goal alerts will show!
 * 
 *   return <div>Your budget UI</div>;
 * }
 * 
 * // How preferences work:
 * // 1. User goes to Profile → Notifications
 * // 2. User toggles "Budget Alerts" OFF
 * // 3. Budget exceeds limit
 * // 4. This hook checks: isEnabled('budgetAlerts') → false
 * // 5. No toast shown! ✅
 * 
 * // Alert Type Mapping:
 * // - 'budget_exceeded' / 'budget_warning' → budgetAlerts
 * // - 'goal_reached' / 'goal_milestone' → goalCompletionAlerts
 * // - 'income_added' / 'transaction_alert' → transactionAlerts
 * // - 'ai_insight' → aiInsights
 * // - 'savings_reminder' → savingsReminders
 */