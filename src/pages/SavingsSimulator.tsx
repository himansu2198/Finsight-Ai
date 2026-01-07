import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Calendar, DollarSign, Zap, RefreshCw, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { getCompleteSimulation, type SimulationResult, type SimulationInput } from '@/services/savingsSimulatorService';
import { formatCurrency } from '@/utils/formatters';

const SavingsSimulator: React.FC = () => {
  // Input states
  const [targetAmount, setTargetAmount] = useState(10000);
  const [monthlySaving, setMonthlySaving] = useState(500);
  const [currentSavings, setCurrentSavings] = useState(0);
  const [interestRate, setInterestRate] = useState(5);
  const [goalName, setGoalName] = useState('Emergency Fund');
  
  // Simulation results
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Run simulation whenever inputs change
  useEffect(() => {
    runSimulation();
  }, [targetAmount, monthlySaving, currentSavings, interestRate]);
  
  const runSimulation = async () => {
    setIsLoading(true);
    
    const input: SimulationInput = {
      targetAmount,
      monthlySaving,
      currentSavings,
      interestRate,
      goalName,
    };
    
    try {
      const result = await getCompleteSimulation(input);
      setSimulation(result);
    } catch (error) {
      console.error('Error running simulation:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRefresh = () => {
    runSimulation();
  };
  
  if (!simulation && isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-800 rounded w-1/3" />
          <div className="h-64 bg-slate-800 rounded" />
        </div>
      </Card>
    );
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-success-600 to-primary-600 rounded-xl flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Savings Simulator</h1>
            <p className="text-slate-400 text-sm">Plan your financial goals with AI-powered insights</p>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={handleRefresh}
          leftIcon={<RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />}
          disabled={isLoading}
        >
          Recalculate
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <Card className="p-6 lg:col-span-1">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">Your Goal</h3>
          
          <div className="space-y-6">
            {/* Goal Name */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Goal Name
              </label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Emergency Fund"
              />
            </div>
            
            {/* Target Amount */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Target Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="100"
                  step="100"
                />
              </div>
              <input
                type="range"
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
                min="100"
                max="100000"
                step="100"
                className="w-full mt-3 slider"
              />
            </div>
            
            {/* Monthly Saving */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Monthly Savings
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <input
                  type="number"
                  value={monthlySaving}
                  onChange={(e) => setMonthlySaving(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="10"
                  step="10"
                />
              </div>
              <input
                type="range"
                value={monthlySaving}
                onChange={(e) => setMonthlySaving(Number(e.target.value))}
                min="10"
                max="5000"
                step="10"
                className="w-full mt-3 slider"
              />
            </div>
            
            {/* Current Savings */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Current Savings
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <input
                  type="number"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="0"
                  step="100"
                />
              </div>
            </div>
            
            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Annual Interest Rate
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full pr-8 pl-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="0"
                  max="20"
                  step="0.1"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">%</span>
              </div>
              <input
                type="range"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                min="0"
                max="20"
                step="0.1"
                className="w-full mt-3 slider"
              />
            </div>
          </div>
        </Card>
        
        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {simulation && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 hover:scale-105 transition-transform duration-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-500 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm text-slate-400">Time to Goal</div>
                  </div>
                  <div className="text-3xl font-bold gradient-text">
                    {simulation.yearsToGoal < 1 
                      ? `${simulation.monthsToGoal} mo`
                      : `${simulation.yearsToGoal} yr`}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {simulation.completionDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </div>
                </Card>
                
                <Card className="p-4 hover:scale-105 transition-transform duration-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-success-600 to-success-500 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm text-slate-400">Total Saved</div>
                  </div>
                  <div className="text-3xl font-bold text-success-400">
                    {formatCurrency(simulation.totalSaved)}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    +{formatCurrency(simulation.interestEarned)} interest
                  </div>
                </Card>
                
                <Card className="p-4 hover:scale-105 transition-transform duration-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm text-slate-400">Recommended</div>
                  </div>
                  <div className="text-3xl font-bold text-purple-400">
                    {formatCurrency(simulation.recommendedMonthly)}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    for 1-year goal
                  </div>
                </Card>
              </div>
              
              {/* Projection Graph */}
              <Card className="p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-slate-100 mb-1">Savings Projection</h3>
                  <p className="text-sm text-slate-400">Your path to {formatCurrency(targetAmount)}</p>
                </div>
                
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={simulation.projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis 
                        dataKey="monthName" 
                        stroke="#94A3B8"
                        tick={{ fontSize: 12 }}
                        interval="preserveStartEnd"
                      />
                      <YAxis 
                        stroke="#94A3B8"
                        tick={{ fontSize: 12 }}
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1E293B',
                          border: '1px solid #334155',
                          borderRadius: '8px',
                          color: '#F1F5F9',
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'Savings']}
                      />
                      <ReferenceLine 
                        y={targetAmount} 
                        stroke="#10B981" 
                        strokeDasharray="5 5"
                        label={{ value: 'Goal', fill: '#10B981', fontSize: 12 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#8B5CF6"
                        strokeWidth={3}
                        dot={{ fill: '#8B5CF6', r: 4 }}
                        activeDot={{ r: 6 }}
                        animationDuration={1000}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
              
              {/* AI Tips */}
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">AI Tips to Reach Faster</h3>
                    <p className="text-xs text-slate-400">Powered by Google Gemini</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {simulation.tips.map((tip, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-primary-500 transition-colors animate-slide-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-8 h-8 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="w-4 h-4 text-primary-400" />
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavingsSimulator;