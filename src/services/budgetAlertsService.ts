// ============================================
// SMART BUDGET ALERTS SERVICE
// ============================================

// ============================================
// SMART BUDGET ALERTS SERVICE (UPDATED)
// ============================================

import { type ToastType } from '@/hooks/useToast';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// ✅ UPDATED: Added missing alert types
export type BudgetAlertType = 
  | 'budget_exceeded' 
  | 'budget_warning' 
  | 'goal_reached' 
  | 'goal_milestone' 
  | 'income_added'
  | 'transaction_alert'  // NEW
  | 'ai_insight'         // NEW
  | 'savings_reminder';  // NEW

export interface BudgetAlert {
  id: string;
  type: BudgetAlertType; // ✅ Now uses the updated type
  category: string;
  title: string;
  message: string;
  toastType: ToastType;
  priority: 'high' | 'medium' | 'low';
  data?: any;
  timestamp: Date;
}

export interface BudgetData {
  category: string;
  allocated: number;
  spent: number;
  remaining: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  progress: number;
}

// Alert thresholds
const ALERT_THRESHOLDS = {
  BUDGET_WARNING: 0.8,      // 80% of budget
  BUDGET_EXCEEDED: 1.0,     // 100% of budget
  GOAL_MILESTONE: [25, 50, 75, 90, 100], // Milestones to celebrate
};

/**
 * Check budget and generate alerts
 */
export function checkBudgetAlerts(budgets: BudgetData[]): BudgetAlert[] {
  const alerts: BudgetAlert[] = [];

  budgets.forEach((budget) => {
    const percentUsed = budget.spent / budget.allocated;

    // Budget exceeded
    if (percentUsed >= ALERT_THRESHOLDS.BUDGET_EXCEEDED && budget.remaining < 0) {
      const exceededAmount = Math.abs(budget.remaining);
      alerts.push({
        id: `alert-${Date.now()}-${budget.category}`,
        type: 'budget_exceeded',
        category: budget.category,
        title: `${budget.category} budget exceeded`,
        message: `You've exceeded your ${budget.category.toLowerCase()} budget by ₹${exceededAmount.toFixed(0)}`,
        toastType: 'error',
        priority: 'high',
        data: { budget, exceededAmount, percentUsed: (percentUsed * 100).toFixed(0) },
        timestamp: new Date(),
      });
    }
    // Budget warning (80%+)
    else if (percentUsed >= ALERT_THRESHOLDS.BUDGET_WARNING && percentUsed < ALERT_THRESHOLDS.BUDGET_EXCEEDED) {
      alerts.push({
        id: `alert-${Date.now()}-${budget.category}`,
        type: 'budget_warning',
        category: budget.category,
        title: `${budget.category} budget at ${(percentUsed * 100).toFixed(0)}%`,
        message: `Only ₹${budget.remaining.toFixed(0)} remaining in your ${budget.category.toLowerCase()} budget`,
        toastType: 'warning',
        priority: 'medium',
        data: { budget, percentUsed: (percentUsed * 100).toFixed(0) },
        timestamp: new Date(),
      });
    }
  });

  return alerts;
}

/**
 * Check savings goals and generate alerts
 */
export function checkSavingsGoalAlerts(
  goals: SavingsGoal[],
  previousProgress?: Map<string, number>
): BudgetAlert[] {
  const alerts: BudgetAlert[] = [];

  goals.forEach((goal) => {
    const currentProgress = goal.progress;
    const previousProg = previousProgress?.get(goal.id) || 0;

    // Goal reached (100%)
    if (currentProgress >= 100 && previousProg < 100) {
      alerts.push({
        id: `alert-${Date.now()}-${goal.id}`,
        type: 'goal_reached',
        category: goal.name,
        title: `🎉 ${goal.name} goal reached!`,
        message: `Congratulations! You've saved ₹${goal.target.toFixed(0)} for your ${goal.name}`,
        toastType: 'success',
        priority: 'high',
        data: { goal },
        timestamp: new Date(),
      });
    }
    // Milestone reached
    else {
      for (const milestone of ALERT_THRESHOLDS.GOAL_MILESTONE) {
        if (currentProgress >= milestone && previousProg < milestone && milestone < 100) {
          alerts.push({
            id: `alert-${Date.now()}-${goal.id}-${milestone}`,
            type: 'goal_milestone',
            category: goal.name,
            title: `${goal.name} - ${milestone}% complete!`,
            message: `You're ${milestone}% of the way to your ${goal.name} goal. Keep going!`,
            toastType: 'success',
            priority: 'low',
            data: { goal, milestone },
            timestamp: new Date(),
          });
          break; // Only trigger one milestone at a time
        }
      }
    }
  });

  return alerts;
}

/**
 * Generate AI-powered alert message using Gemini
 */
export async function generateAIAlertMessage(alert: BudgetAlert): Promise<string> {
  // If no API key, return default message
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    return alert.message;
  }

  try {
    let prompt = '';

    if (alert.type === 'budget_exceeded') {
      const { category, exceededAmount, percentUsed } = alert.data;
      prompt = `You are a friendly financial advisor. A user has exceeded their ${category} budget by ₹${exceededAmount} (${percentUsed}% used). 
      
Write a SHORT, friendly alert message (max 80 characters) that:
1. Acknowledges the overspending
2. Gives one quick actionable tip
3. Stays positive and encouraging

Example: "Food budget exceeded by ₹${exceededAmount}. Try meal planning this week to get back on track!"

Generate message now (max 80 chars):`;
    } else if (alert.type === 'budget_warning') {
      const { category, percentUsed, remaining } = alert.data.budget;
      prompt = `A user has used ${percentUsed}% of their ${category} budget with ₹${remaining} remaining.

Write a SHORT warning message (max 80 characters) that's friendly but alerts them to slow down spending.

Generate message now:`;
    } else if (alert.type === 'goal_reached') {
      const { name, target } = alert.data.goal;
      prompt = `A user just reached their savings goal of ₹${target} for "${name}"!

Write a SHORT celebratory message (max 80 characters) that congratulates them.

Generate message now:`;
    } else {
      return alert.message;
    }

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 100,
        },
      }),
    });

    if (!response.ok) {
      return alert.message;
    }

    const data = await response.json();
    const aiMessage = data.candidates[0].content.parts[0].text.trim();

    // Clean up AI response (remove quotes, extra spaces)
    return aiMessage.replace(/["']/g, '').trim();
  } catch (error) {
    console.error('Error generating AI alert message:', error);
    return alert.message;
  }
}

/**
 * Process and enhance alert with AI
 */
export async function enhanceAlertWithAI(alert: BudgetAlert): Promise<BudgetAlert> {
  const aiMessage = await generateAIAlertMessage(alert);
  return {
    ...alert,
    message: aiMessage,
  };
}

/**
 * Create alert for income added
 */
export function createIncomeAlert(amount: number, source: string = 'account'): BudgetAlert {
  return {
    id: `alert-${Date.now()}-income`,
    type: 'income_added',
    category: 'Income',
    title: '💰 Income received',
    message: `₹${amount.toFixed(0)} has been added to your ${source}`,
    toastType: 'success',
    priority: 'medium',
    data: { amount, source },
    timestamp: new Date(),
  };
}

/**
 * NEW: Create alert for transactions
 */
export function createTransactionAlert(amount: number, type: 'credit' | 'debit', description?: string): BudgetAlert {
  return {
    id: `alert-${Date.now()}-transaction`,
    type: 'transaction_alert',
    category: 'Transaction',
    title: type === 'credit' ? '💰 Money received' : '💳 Payment made',
    message: description || `₹${amount.toFixed(0)} ${type === 'credit' ? 'credited' : 'debited'}`,
    toastType: type === 'credit' ? 'success' : 'info',
    priority: 'low',
    data: { amount, type, description },
    timestamp: new Date(),
  };
}

/**
 * NEW: Create AI insight alert
 */
export function createAIInsightAlert(insight: string, category: string = 'General'): BudgetAlert {
  return {
    id: `alert-${Date.now()}-ai-insight`,
    type: 'ai_insight',
    category,
    title: '✨ AI Insight',
    message: insight,
    toastType: 'info',
    priority: 'low',
    data: { insight },
    timestamp: new Date(),
  };
}

/**
 * NEW: Create savings reminder alert
 */
export function createSavingsReminderAlert(goalName?: string): BudgetAlert {
  return {
    id: `alert-${Date.now()}-reminder`,
    type: 'savings_reminder',
    category: goalName || 'Savings',
    title: '📅 Savings Reminder',
    message: goalName 
      ? `Don't forget to contribute to your ${goalName} goal!`
      : `Time to contribute to your savings goals!`,
    toastType: 'info',
    priority: 'low',
    data: { goalName },
    timestamp: new Date(),
  };
}

/**
 * Alert manager to track and prevent duplicate alerts
 */
class AlertManager {
  private shownAlerts: Set<string> = new Set();
  private alertCooldown: Map<string, number> = new Map();
  private readonly COOLDOWN_DURATION = 60 * 60 * 1000; // 1 hour

  /**
   * Check if alert should be shown (not duplicate, not in cooldown)
   */
  shouldShowAlert(alert: BudgetAlert): boolean {
    const key = `${alert.type}-${alert.category}`;
    const now = Date.now();

    // Check if in cooldown
    const lastShown = this.alertCooldown.get(key);
    if (lastShown && now - lastShown < this.COOLDOWN_DURATION) {
      return false;
    }

    // Check if already shown in this session
    if (this.shownAlerts.has(alert.id)) {
      return false;
    }

    return true;
  }

  /**
   * Mark alert as shown
   */
  markAsShown(alert: BudgetAlert): void {
    const key = `${alert.type}-${alert.category}`;
    this.shownAlerts.add(alert.id);
    this.alertCooldown.set(key, Date.now());
  }

  /**
   * Clear alert history (for testing)
   */
  clearHistory(): void {
    this.shownAlerts.clear();
    this.alertCooldown.clear();
  }
}

export const alertManager = new AlertManager();

/**
 * Main function to check all alerts and return those to be shown
 */
export async function checkAllAlerts(
  budgets: BudgetData[],
  goals: SavingsGoal[],
  previousGoalProgress?: Map<string, number>,
  useAI: boolean = true
): Promise<BudgetAlert[]> {
  // Check budget alerts
  const budgetAlerts = checkBudgetAlerts(budgets);

  // Check savings goal alerts
  const goalAlerts = checkSavingsGoalAlerts(goals, previousGoalProgress);

  // Combine all alerts
  let allAlerts = [...budgetAlerts, ...goalAlerts];

  // Filter out alerts that shouldn't be shown
  allAlerts = allAlerts.filter((alert) => alertManager.shouldShowAlert(alert));

  // Enhance with AI if enabled
  if (useAI && allAlerts.length > 0) {
    allAlerts = await Promise.all(
      allAlerts.map((alert) => enhanceAlertWithAI(alert))
    );
  }

  // Mark alerts as shown
  allAlerts.forEach((alert) => alertManager.markAsShown(alert));

  // Sort by priority
  return allAlerts.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}