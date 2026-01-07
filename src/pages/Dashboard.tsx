import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Calendar,
  ChevronDown,
  Check,
  Power,
  PowerOff,
} from 'lucide-react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import LineChart from '@/components/charts/LineChart';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import DonutChart from '@/components/charts/DonutChart';
import AIInsights from '@/components/insights/AIInsights';
import FinancialHealthScore from '@/components/health/FinancialHealthScore';
import {
  mockDashboardSummary,
  mockExpenseBreakdown,
  mockInvestmentGrowth,
  mockMonthlySpending,
  mockSavingsProgress,
  mockAssetAllocation,
  mockRecentTransactions,
} from '@/services/mockData';
import { formatCurrency, formatPercentage } from '@/utils/formatters';
import { useDashboardStore } from '@/store/useDashboardStore';
import {
  filterInvestmentData,
  filterMonthlySpending,
  calculateAdjustedSummary,
  filterExpenseBreakdown,
  getTimeRangeLabel,
  TIME_RANGE_OPTIONS,
} from '@/utils/dataFilterUtils';
import type { TimeRange } from '@/store/useDashboardStore';

const Dashboard: React.FC = () => {
  // Get state from Zustand store
  const timeRange = useDashboardStore((state) => state.timeRange);
  const setTimeRange = useDashboardStore((state) => state.setTimeRange);
  const aiInsightsEnabled = useDashboardStore((state) => state.aiInsightsEnabled);
  const setAiInsightsEnabled = useDashboardStore((state) => state.setAiInsightsEnabled);
  const notificationPreferences = useDashboardStore((state) => state.notificationPreferences);

  // Local state for dropdowns
  const [showTimeRangeMenu, setShowTimeRangeMenu] = useState(false);
  const timeRangeRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (timeRangeRef.current && !timeRangeRef.current.contains(event.target as Node)) {
        setShowTimeRangeMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter data based on time range
  const filteredData = useMemo(() => {
    return {
      summary: calculateAdjustedSummary(mockDashboardSummary, timeRange),
      investmentGrowth: filterInvestmentData(mockInvestmentGrowth, timeRange),
      monthlySpending: filterMonthlySpending(mockMonthlySpending, timeRange),
      expenseBreakdown: filterExpenseBreakdown(mockExpenseBreakdown, timeRange),
    };
  }, [timeRange]);

  const summary = filteredData.summary;

  // Prepare financial data for health score and AI insights
  const financialData = useMemo(
    () => ({
      monthlyIncome: summary.monthlyIncome,
      monthlyExpenses: summary.monthlyExpenses,
      savingsRate: summary.savingsRate,
      totalBalance: summary.totalBalance,
      assets: {
        stocks: 627150,
        bonds: 250860,
        crypto: 188145,
        cash: 188145,
      },
    }),
    [summary]
  );

  const summaryCards = [
    {
      title: 'Total Balance',
      value: formatCurrency(summary.totalBalance),
      change: '+12.5%',
      isPositive: true,
      icon: Wallet,
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Monthly Income',
      value: formatCurrency(summary.monthlyIncome),
      change: '+8.2%',
      isPositive: true,
      icon: TrendingUp,
      gradient: 'from-success-500 to-success-600',
    },
    {
      title: 'Monthly Expenses',
      value: formatCurrency(summary.monthlyExpenses),
      change: '-5.1%',
      isPositive: true,
      icon: TrendingDown,
      gradient: 'from-warning-500 to-warning-600',
    },
    {
      title: 'Savings Rate',
      value: formatPercentage(summary.savingsRate, 1),
      change: '+3.2%',
      isPositive: true,
      icon: Target,
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  // Handle AI toggle
  const handleAIToggle = () => {
    if (!notificationPreferences.aiInsightsEnabled) {
      alert(
        'AI Insights are disabled in your notification preferences. Please enable them in Settings first.'
      );
      return;
    }
    setAiInsightsEnabled(!aiInsightsEnabled);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header - FIXED ALIGNMENT */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back! Here's your financial overview</p>
        </div>
        
        {/* FIXED: Added consistent height and alignment */}
        <div className="flex items-center gap-3">
          {/* Time Range Dropdown */}
          <div ref={timeRangeRef} className="relative">
            <button
              onClick={() => setShowTimeRangeMenu(!showTimeRangeMenu)}
              className="flex items-center gap-2 px-4 h-10 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-slate-300 hover:text-slate-100 transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">{getTimeRangeLabel(timeRange)}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {/* Dropdown Menu */}
            {showTimeRangeMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 py-2 animate-slide-up">
                {TIME_RANGE_OPTIONS.map((option: { value: TimeRange; label: string }) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setTimeRange(option.value);
                      setShowTimeRangeMenu(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors duration-200 flex items-center justify-between ${
                      timeRange === option.value
                        ? 'bg-primary-500/10 text-primary-400'
                        : 'text-slate-300 hover:bg-slate-700/50'
                    }`}
                  >
                    <span>{option.label}</span>
                    {timeRange === option.value && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI Insights Toggle - FIXED: Same height as dropdown */}
          <button
            onClick={handleAIToggle}
            className={`flex items-center gap-2 px-4 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
              aiInsightsEnabled
                ? 'bg-primary-600 hover:bg-primary-500 text-white border border-primary-500'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-slate-100 border border-slate-700'
            }`}
          >
            {aiInsightsEnabled ? (
              <Power className="w-4 h-4" />
            ) : (
              <PowerOff className="w-4 h-4" />
            )}
            <span>AI Insights {aiInsightsEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Financial Health Score */}
      <FinancialHealthScore financialData={financialData} />

      {/* AI-Generated Insights Section */}
      <AIInsights financialData={financialData} />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => (
          <Card
            key={index}
            hover
            className="p-6 space-y-4 animate-slide-up relative overflow-hidden"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Background Gradient */}
            <div
              className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${card.gradient} opacity-10 rounded-full blur-2xl`}
            />

            <div className="relative flex items-center justify-between">
              <div
                className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center text-white shadow-lg`}
              >
                <card.icon className="w-6 h-6" strokeWidth={2} />
              </div>
              <div
                className={`flex items-center gap-1 text-sm font-semibold ${
                  card.isPositive ? 'text-success-400' : 'text-danger-400'
                }`}
              >
                {card.isPositive ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                <span>{card.change}</span>
              </div>
            </div>

            <div className="relative space-y-1">
              <div className="text-sm text-slate-400">{card.title}</div>
              <div className="text-2xl font-bold text-slate-100">{card.value}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Investment Growth */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-100">Investment Growth</h3>
              <p className="text-sm text-slate-400 mt-1">Portfolio performance over time</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold gradient-text">
                {formatCurrency(summary.investmentValue)}
              </div>
              <div className="text-sm text-success-400 font-medium">
                +{formatPercentage(summary.investmentChange, 1)} this month
              </div>
            </div>
          </div>
          <div className="h-80">
            <LineChart
              data={filteredData.investmentGrowth}
              xKey="month"
              lines={[
                {
                  key: 'value',
                  color: '#06b6d4',
                  name: 'Portfolio Value',
                  strokeWidth: 3,
                },
              ]}
            />
          </div>
        </Card>

        {/* Expense Breakdown */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-100">Expense Breakdown</h3>
              <p className="text-sm text-slate-400 mt-1">Where your money goes</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-100">
                {formatCurrency(summary.monthlyExpenses)}
              </div>
              <div className="text-sm text-slate-400">This period</div>
            </div>
          </div>
          <div className="h-80">
            <PieChart
              data={filteredData.expenseBreakdown}
              colors={mockExpenseBreakdown.map((item) => item.color)}
            />
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Spending Trend */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-100">Monthly Spending Trend</h3>
              <p className="text-sm text-slate-400 mt-1">
                {timeRange === '7days' || timeRange === '30days'
                  ? 'Recent spending'
                  : timeRange === '3months'
                  ? 'Last 3 months comparison'
                  : 'Last 6 months comparison'}
              </p>
            </div>
          </div>
          <div className="h-80">
            <BarChart
              data={filteredData.monthlySpending}
              xKey="month"
              bars={[
                {
                  key: 'amount',
                  color: '#8b5cf6',
                  name: 'Spending',
                },
              ]}
              gradient
            />
          </div>
        </Card>

        {/* Asset Allocation */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-100">Asset Allocation</h3>
            <p className="text-sm text-slate-400 mt-1">Portfolio distribution</p>
          </div>
          <div className="h-80">
            <DonutChart
              data={mockAssetAllocation}
              innerRadius={70}
              outerRadius={110}
              showLegend={false}
              centerContent={{
                value: '₹12.5L',
                label: 'Total Value',
              }}
            />
          </div>
          <div className="mt-4 space-y-2">
            {mockAssetAllocation.map((asset, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][
                        index
                      ],
                    }}
                  />
                  <span className="text-slate-400">{asset.name}</span>
                </div>
                <span className="font-medium text-slate-100">{asset.percentage}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Savings Progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Savings Goals</h3>
            <p className="text-sm text-slate-400 mt-1">Track your progress</p>
          </div>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockSavingsProgress.map((goal) => (
            <div key={goal.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-xl">
                    {goal.icon}
                  </div>
                  <div>
                    <div className="font-medium text-slate-100">{goal.name}</div>
                    <div className="text-sm text-slate-400">
                      {formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold" style={{ color: goal.color }}>
                    {goal.progress}%
                  </div>
                </div>
              </div>
              <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                  style={{
                    width: `${goal.progress}%`,
                    backgroundColor: goal.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Transactions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Recent Transactions</h3>
            <p className="text-sm text-slate-400 mt-1">Your latest activity</p>
          </div>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {mockRecentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-800/30 transition-colors duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-lg">
                  {transaction.icon}
                </div>
                <div>
                  <div className="font-medium text-slate-100">{transaction.description}</div>
                  <div className="text-sm text-slate-400">
                    {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div
                className={`text-lg font-semibold ${
                  transaction.amount > 0 ? 'text-success-400' : 'text-slate-100'
                }`}
              >
                {transaction.amount > 0 ? '+' : ''}
                {formatCurrency(Math.abs(transaction.amount))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;