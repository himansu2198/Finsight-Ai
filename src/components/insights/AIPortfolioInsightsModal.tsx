import React, { useState, useEffect } from 'react';
import { X, TrendingUp, AlertTriangle, CheckCircle, Lightbulb, PieChart, Target } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';

interface PortfolioInsight {
  id: string;
  type: 'warning' | 'success' | 'info';
  category: string;
  title: string;
  description: string;
  recommendation: string;
  impact: 'high' | 'medium' | 'low';
}

interface AIPortfolioInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioData: {
    totalValue: number;
    holdings: any[];
    allocation: {
      stocks: number;
      bonds: number;
      crypto: number;
      etfs: number;
    };
  };
}

const AIPortfolioInsightsModal: React.FC<AIPortfolioInsightsModalProps> = ({
  isOpen,
  onClose,
  portfolioData,
}) => {
  const [insights, setInsights] = useState<PortfolioInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      generateInsights();
    }
  }, [isOpen]);

  const generateInsights = async () => {
    setIsLoading(true);

    
    setTimeout(() => {
      const generatedInsights: PortfolioInsight[] = [
        {
          id: '1',
          type: 'warning',
          category: 'Diversification',
          title: 'High Tech Stock Exposure',
          description: 'Your portfolio has 60% exposure to tech stocks, which creates concentration risk.',
          recommendation: 'Consider diversifying with bonds or real estate for better risk balance.',
          impact: 'high',
        },
        {
          id: '2',
          type: 'success',
          category: 'Performance',
          title: 'Strong Crypto Returns',
          description: 'Your crypto holdings have gained 20% in the last month.',
          recommendation: 'Consider taking some profits and rebalancing to maintain your target allocation.',
          impact: 'medium',
        },
        {
          id: '3',
          type: 'info',
          category: 'Rebalancing',
          title: 'Quarterly Rebalancing Due',
          description: 'Your portfolio has drifted from target allocations.',
          recommendation: 'Rebalance by selling 5% of tech stocks and buying bonds.',
          impact: 'medium',
        },
        {
          id: '4',
          type: 'warning',
          category: 'Risk Management',
          title: 'Insufficient Low-Risk Assets',
          description: 'Only 19% of your portfolio is in low-risk assets (bonds).',
          recommendation: 'Increase bond allocation to 30% for better stability.',
          impact: 'high',
        },
        {
          id: '5',
          type: 'success',
          category: 'Cost Efficiency',
          title: 'Low Expense Ratios',
          description: 'Your ETF holdings have excellent expense ratios below 0.1%.',
          recommendation: 'Continue focusing on low-cost index funds.',
          impact: 'low',
        },
      ];

      setInsights(generatedInsights);
      setIsLoading(false);
    }, 1000);
  };

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning-400" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success-400" />;
      case 'info':
        return <Lightbulb className="w-5 h-5 text-primary-400" />;
      default:
        return <TrendingUp className="w-5 h-5 text-slate-400" />;
    }
  };

  const getImpactBadge = (impact: string) => {
    const styles = {
      high: 'bg-danger-500/10 text-danger-400 border-danger-500/20',
      medium: 'bg-warning-500/10 text-warning-400 border-warning-500/20',
      low: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    };

    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium border ${styles[impact as keyof typeof styles]}`}>
        {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
      </span>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl flex items-center justify-center">
                <PieChart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-100">AI Portfolio Insights</h2>
                <p className="text-sm text-slate-400">Powered by Google Gemini</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Portfolio Summary */}
          <div className="p-6 bg-slate-900/50 border-b border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-slate-400 mb-1">Total Value</p>
                <p className="text-xl font-bold text-slate-100">
                  ₹{portfolioData.totalValue.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Stocks</p>
                <p className="text-xl font-bold text-primary-400">{portfolioData.allocation.stocks}%</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Bonds</p>
                <p className="text-xl font-bold text-success-400">{portfolioData.allocation.bonds}%</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Crypto</p>
                <p className="text-xl font-bold text-warning-400">{portfolioData.allocation.crypto}%</p>
              </div>
            </div>
          </div>

          {/* Insights List */}
          <div className="p-6 overflow-y-auto max-h-[50vh] custom-scrollbar">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
              </div>
            ) : (
              <div className="space-y-4">
                {insights.map((insight, index) => (
                  <div
                    key={insight.id}
                    className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-primary-500 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getIcon(insight.type)}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-medium text-slate-500 uppercase">
                              {insight.category}
                            </span>
                            {getImpactBadge(insight.impact)}
                          </div>
                          <h3 className="text-base font-semibold text-slate-100">{insight.title}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 mb-3 leading-relaxed">
                      {insight.description}
                    </p>

                    <div className="flex items-start gap-2 p-3 bg-primary-500/5 border border-primary-500/20 rounded-lg">
                      <Target className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-primary-400 mb-1">Recommendation</p>
                        <p className="text-sm text-slate-300">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-slate-800">
            <p className="text-xs text-slate-500">
              Last updated: {new Date().toLocaleString('en-IN')}
            </p>
            <Button variant="primary" onClick={onClose}>
              Close
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
};

export default AIPortfolioInsightsModal;