import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, TrendingUp } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import InsightCard from './InsightCard';
import { getInsights, type Insight } from '@/services/insightsService';
import { useDashboardStore } from '@/store/useDashboardStore';

interface AIInsightsProps {
  financialData?: any;  
}

const AIInsights: React.FC<AIInsightsProps> = ({ financialData }) => {  
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  
  const aiInsightsEnabled = useDashboardStore((state) => state.aiInsightsEnabled);
  const notificationPreferences = useDashboardStore((state) => state.notificationPreferences);

  
  const isAIAllowed = aiInsightsEnabled && notificationPreferences.aiInsightsEnabled;

  
  useEffect(() => {
    loadInsights();
  }, [isAIAllowed, financialData]);

  const loadInsights = async (forceRefresh: boolean = false) => {
    try {
      if (forceRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      
      const data = await getInsights(forceRefresh, isAIAllowed, financialData);
      setInsights(data);
    } catch (err) {
      console.error('Failed to load insights:', err);
      setError('Failed to load insights. Please try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadInsights(true);
  };

  const handleDismiss = (id: string) => {
    setInsights((prev) => prev.filter((insight) => insight.id !== id));
  };

  
  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-100">
                {isAIAllowed ? 'AI-Generated Insights' : 'Financial Insights'}
              </h2>
              <p className="text-sm text-slate-400">
                {isAIAllowed ? 'Analyzing your financial data...' : 'Showing static insights'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-40 bg-slate-800/50 rounded-xl" />
            </div>
          ))}
        </div>
      </Card>
    );
  }

  
  if (error && insights.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-100">
                {isAIAllowed ? 'AI-Generated Insights' : 'Financial Insights'}
              </h2>
              <p className="text-sm text-danger-400">{error}</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={handleRefresh} leftIcon={<RefreshCw className="w-4 h-4" />}>
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              {isAIAllowed ? 'AI-Generated Insights' : 'Financial Insights'}
            </h2>
            <p className="text-sm text-slate-400">
              {isAIAllowed
                ? `Powered by Google Gemini • Updated ${getRelativeTime(insights[0]?.timestamp || new Date())}`
                : 'Showing static insights (AI disabled)'}
            </p>
          </div>
        </div>

        {/* Refresh Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          leftIcon={
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          }
        >
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      {/* AI Status Warning */}
      {!notificationPreferences.aiInsightsEnabled && (
        <div className="mb-4 p-3 bg-warning-500/10 border border-warning-500/20 rounded-lg">
          <p className="text-sm text-warning-400">
            ⚠️ AI Insights are disabled in your notification preferences. Go to Settings to enable them.
          </p>
        </div>
      )}

      {/* Insights Grid */}
      {insights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {insights.map((insight, index) => (
            <div
              key={insight.id}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <InsightCard {...insight} onDismiss={handleDismiss} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <TrendingUp className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">No insights available at the moment.</p>
          <Button variant="primary" size="sm" onClick={handleRefresh} className="mt-4">
            Generate Insights
          </Button>
        </div>
      )}

      {/* Info Footer */}
      <div className="mt-6 pt-6 border-t border-slate-800">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isAIAllowed ? 'bg-success-500' : 'bg-slate-500'}`} />
            <span>
              {isAIAllowed 
                ? 'AI insights refresh every 5 minutes' 
                : 'Using cached insights (AI disabled)'}
            </span>
          </div>
          <div className="text-slate-500">
            {insights.length} {insights.length === 1 ? 'insight' : 'insights'} generated
          </div>
        </div>
      </div>
    </Card>
  );
};


function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString();
}

export default AIInsights;