import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, DollarSign, PieChart, RefreshCw } from 'lucide-react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { getCompleteHealthScore, type HealthScoreData, type FinancialData } from '@/services/healthScoreService';

interface FinancialHealthScoreProps {
  financialData: FinancialData;
}

const FinancialHealthScore: React.FC<FinancialHealthScoreProps> = ({ financialData }) => {
  const [healthScore, setHealthScore] = useState<HealthScoreData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadHealthScore();
  }, [financialData]);

  const loadHealthScore = async (forceRefresh = false) => {
    try {
      if (forceRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const score = await getCompleteHealthScore(financialData);
      setHealthScore(score);
    } catch (error) {
      console.error('Error loading health score:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadHealthScore(true);
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-800 rounded w-1/3" />
          <div className="h-32 bg-slate-800 rounded-full w-32 mx-auto" />
          <div className="h-4 bg-slate-800 rounded w-2/3 mx-auto" />
        </div>
      </Card>
    );
  }

  if (!healthScore) return null;

  return (
    <Card className="p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Financial Health Score</h2>
            <p className="text-xs text-slate-400">AI-powered analysis of your financial wellness</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          leftIcon={<RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />}
        >
          {isRefreshing ? 'Updating...' : 'Refresh'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circular Progress Score */}
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="relative w-40 h-40">
            {/* Background Circle */}
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-slate-800"
              />
              {/* Progress Circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke={healthScore.color}
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - healthScore.totalScore / 100)}`}
                className="transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            
            {/* Score Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-slate-100">{healthScore.totalScore}</span>
              <span className="text-sm text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Rating Badge */}
          <div
            className="px-4 py-2 rounded-full font-semibold text-sm"
            style={{
              backgroundColor: `${healthScore.color}20`,
              color: healthScore.color,
            }}
          >
            {healthScore.rating}
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Score Breakdown</h3>
          
          {healthScore.breakdown.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.factor === 'Savings Rate' && <TrendingUp className="w-4 h-4 text-slate-400" />}
                  {item.factor === 'Expense Ratio' && <DollarSign className="w-4 h-4 text-slate-400" />}
                  {item.factor === 'Portfolio Diversification' && <PieChart className="w-4 h-4 text-slate-400" />}
                  <span className="text-sm font-medium text-slate-300">{item.factor}</span>
                  <span className="text-xs text-slate-500">({item.weight}%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <span className="text-sm font-bold text-slate-100 min-w-[3ch] text-right">
                    {item.score}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                  style={{
                    width: `${item.score}%`,
                    backgroundColor: getStatusColor(item.status),
                  }}
                />
              </div>

              <p className="text-xs text-slate-500">{item.description}</p>
            </div>
          ))}

          {/* AI Recommendation */}
          <div className="mt-6 p-4 bg-primary-500/5 border border-primary-500/20 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-100 mb-1">AI Recommendation</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{healthScore.recommendation}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};


const StatusBadge: React.FC<{ status: 'excellent' | 'good' | 'moderate' | 'poor' }> = ({ status }) => {
  const styles = {
    excellent: { bg: 'bg-success-500/10', text: 'text-success-400', label: 'Excellent' },
    good: { bg: 'bg-primary-500/10', text: 'text-primary-400', label: 'Good' },
    moderate: { bg: 'bg-warning-500/10', text: 'text-warning-400', label: 'Moderate' },
    poor: { bg: 'bg-danger-500/10', text: 'text-danger-400', label: 'Poor' },
  };

  const style = styles[status];

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${style.bg} ${style.text}`}>
      {style.label}
    </span>
  );
};


function getStatusColor(status: 'excellent' | 'good' | 'moderate' | 'poor'): string {
  switch (status) {
    case 'excellent':
      return '#10B981'; 
    case 'good':
      return '#3B82F6'; 
    case 'moderate':
      return '#F59E0B'; 
    case 'poor':
      return '#EF4444'; 
  }
}

export default FinancialHealthScore;