

import type { TimeRange } from '../store/useDashboardStore';


export function getDateRange(timeRange: TimeRange): { start: Date; end: Date } {
  const end = new Date();
  const start = new Date();

  switch (timeRange) {
    case '7days':
      start.setDate(end.getDate() - 7);
      break;
    case '30days':
      start.setDate(end.getDate() - 30);
      break;
    case '3months':
      start.setMonth(end.getMonth() - 3);
      break;
    case '1year':
      start.setFullYear(end.getFullYear() - 1);
      break;
  }

  return { start, end };
}


export function filterInvestmentData(
  data: Array<{ month: string; value: number }>,
  timeRange: TimeRange
): Array<{ month: string; value: number }> {
  switch (timeRange) {
    case '7days':
      
      return data.slice(-7);
    case '30days':
      
      return data;
    case '3months':
      
      return data.slice(-3);
    case '1year':
      
      return data;
    default:
      return data;
  }
}


export function filterMonthlySpending(
  data: Array<{ month: string; amount: number }>,
  timeRange: TimeRange
): Array<{ month: string; amount: number }> {
  switch (timeRange) {
    case '7days':
      return data.slice(-1); 
    case '30days':
      return data.slice(-1); 
    case '3months':
      return data.slice(-3); 
    case '1year':
      return data; 
    default:
      return data;
  }
}

/**
 * Calculate adjusted summary based on time range
 */
export function calculateAdjustedSummary(
  baseSummary: any,
  timeRange: TimeRange
): any {
  
  const multipliers = {
    '7days': 0.25,  // ~1 week
    '30days': 1,     // 1 month (base)
    '3months': 3,    // 3 months
    '1year': 12,     // 12 months
  };

  const multiplier = multipliers[timeRange];

  return {
    ...baseSummary,
    monthlyExpenses: Math.round(baseSummary.monthlyExpenses * multiplier),
    // Keep income the same (it's per month)
    monthlyIncome: baseSummary.monthlyIncome,
    // Adjust savings rate slightly based on range
    savingsRate: baseSummary.savingsRate + (multiplier - 1) * 2,
  };
}

/**
 * Filter expense breakdown based on time range
 */
export function filterExpenseBreakdown(
  data: Array<{ name: string; value: number; percentage: number; color: string }>,
  timeRange: TimeRange
): Array<{ name: string; value: number; percentage: number; color: string }> {
  const multipliers = {
    '7days': 0.25,
    '30days': 1,
    '3months': 3,
    '1year': 12,
  };

  const multiplier = multipliers[timeRange];

  return data.map((item) => ({
    ...item,
    value: Math.round(item.value * multiplier),
  }));
}

/**
 * Get time range label for display
 */
export function getTimeRangeLabel(timeRange: TimeRange): string {
  const labels = {
    '7days': 'Last 7 Days',
    '30days': 'Last 30 Days',
    '3months': 'Last 3 Months',
    '1year': 'Last 1 Year',
  };
  return labels[timeRange];
}

/**
 * Get time range options for dropdown
 */
export const TIME_RANGE_OPTIONS = [
  { value: '7days' as TimeRange, label: 'Last 7 Days' },
  { value: '30days' as TimeRange, label: 'Last 30 Days' },
  { value: '3months' as TimeRange, label: 'Last 3 Months' },
  { value: '1year' as TimeRange, label: 'Last 1 Year' },
];

export default {
  getDateRange,
  filterInvestmentData,
  filterMonthlySpending,
  calculateAdjustedSummary,
  filterExpenseBreakdown,
  getTimeRangeLabel,
  TIME_RANGE_OPTIONS,
};