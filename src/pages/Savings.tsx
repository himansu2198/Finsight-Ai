import React, { useState } from 'react';
import {
  Plus,
  Target,
  Calendar,
  TrendingUp,
  Edit,
  Trash2,
  Sparkles,
  DollarSign,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import EmptyState from '@/components/common/EmptyState';
import { formatCurrency } from '@/utils/formatters';

const savingsSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  targetAmount: z.string().min(1, 'Target amount is required'),
  currentAmount: z.string().optional(),
  deadline: z.string().min(1, 'Deadline is required'),
  icon: z.string().optional(),
});

type SavingsFormData = z.infer<typeof savingsSchema>;

interface SavingsGoal {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  progress: number;
  deadline: string;
  color: string;
}

const Savings: React.FC = () => {
  const [goals, setGoals] = useState<SavingsGoal[]>([
    {
      id: '1',
      name: 'Emergency Fund',
      icon: '🚨',
      targetAmount: 10000,
      currentAmount: 7500,
      progress: 75,
      deadline: '2024-12-31',
      color: '#06b6d4',
    },
    {
      id: '2',
      name: 'Dream Vacation',
      icon: '✈️',
      targetAmount: 5000,
      currentAmount: 3200,
      progress: 64,
      deadline: '2024-06-30',
      color: '#10b981',
    },
    {
      id: '3',
      name: 'New Car',
      icon: '🚗',
      targetAmount: 30000,
      currentAmount: 12000,
      progress: 40,
      deadline: '2025-12-31',
      color: '#8b5cf6',
    },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isContributeModalOpen, setIsContributeModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [contributeAmount, setContributeAmount] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SavingsFormData>({
    resolver: zodResolver(savingsSchema),
  });

  const onSubmit = (data: SavingsFormData) => {
    const targetAmt = parseFloat(data.targetAmount);
    const currentAmt = parseFloat(data.currentAmount || '0');
    
    const newGoal: SavingsGoal = {
      id: Date.now().toString(),
      name: data.name,
      icon: data.icon || '💰',
      targetAmount: targetAmt,
      currentAmount: currentAmt,
      progress: (currentAmt / targetAmt) * 100,
      deadline: data.deadline,
      color: ['#06b6d4', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 5)],
    };
    
    setGoals([...goals, newGoal]);
    setIsAddModalOpen(false);
    reset();
  };

  const handleContribute = () => {
    if (selectedGoal && contributeAmount) {
      const amount = parseFloat(contributeAmount);
      setGoals(goals.map(g => {
        if (g.id === selectedGoal.id) {
          const newCurrent = g.currentAmount + amount;
          return {
            ...g,
            currentAmount: newCurrent,
            progress: (newCurrent / g.targetAmount) * 100,
          };
        }
        return g;
      }));
      setIsContributeModalOpen(false);
      setContributeAmount('');
      setSelectedGoal(null);
    }
  };

  const handleDelete = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
            Savings Goals
          </h1>
          <p className="text-slate-400 mt-1">
            Track progress toward your financial dreams
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          New Goal
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-success-600 to-success-500 rounded-xl flex items-center justify-center text-white">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Total Saved</div>
            <div className="text-2xl font-bold gradient-text">
              {formatCurrency(totalSaved)}
            </div>
            <div className="text-xs text-slate-500">
              of {formatCurrency(totalTarget)} goal
            </div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center text-white">
              <Target className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Overall Progress</div>
            <div className="text-2xl font-bold text-slate-100">
              {overallProgress.toFixed(1)}%
            </div>
            <div className="text-xs text-slate-500">Across all goals</div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center text-white">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Active Goals</div>
            <div className="text-2xl font-bold text-slate-100">
              {goals.length}
            </div>
            <div className="text-xs text-slate-500">In progress</div>
          </div>
        </Card>
      </div>

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No savings goals yet"
          description="Create your first savings goal and start building your financial future"
          actionLabel="Create Goal"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const daysUntilDeadline = Math.ceil(
              (new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
            );
            const isCompleted = goal.progress >= 100;
            const isUrgent = daysUntilDeadline < 30 && !isCompleted;
            const remaining = goal.targetAmount - goal.currentAmount;

            return (
              <Card key={goal.id} hover className="p-6 relative overflow-hidden">
                {/* Background Glow */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 opacity-10 blur-3xl"
                  style={{ backgroundColor: goal.color }}
                />

                <div className="relative space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                        style={{ backgroundColor: `${goal.color}20` }}
                      >
                        {goal.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-100">
                          {goal.name}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"
                    >
                      <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-danger-400 transition-colors" />
                    </button>
                  </div>

                  {/* Progress Section */}
                  <div className="space-y-3">
                    {/* Progress Ring */}
                    <div className="relative w-32 h-32 mx-auto">
                      <svg className="transform -rotate-90 w-32 h-32">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-slate-800"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke={goal.color}
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 56}`}
                          strokeDashoffset={`${2 * Math.PI * 56 * (1 - Math.min(goal.progress, 100) / 100)}`}
                          className="transition-all duration-1000"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl font-bold" style={{ color: goal.color }}>
                            {Math.min(goal.progress, 100).toFixed(0)}%
                          </div>
                          <div className="text-xs text-slate-500">Complete</div>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 rounded-xl bg-slate-800/50">
                        <div className="text-xs text-slate-500 mb-1">Remaining</div>
                        <div className="text-sm font-semibold text-slate-100">
                          {formatCurrency(remaining)}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-800/50">
                        <div className="text-xs text-slate-500 mb-1">Per Month</div>
                        <div className="text-sm font-semibold text-slate-100">
                          {formatCurrency(remaining / Math.max(1, Math.ceil(daysUntilDeadline / 30)))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <div className="flex items-center gap-2 text-sm">
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-success-400" />
                          <span className="text-success-400 font-medium">Completed!</span>
                        </>
                      ) : isUrgent ? (
                        <>
                          <AlertCircle className="w-4 h-4 text-warning-400" />
                          <span className="text-warning-400 font-medium">
                            {daysUntilDeadline} days left
                          </span>
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 text-slate-500" />
                          <span className="text-slate-400">
                            {daysUntilDeadline > 0 ? `${daysUntilDeadline} days left` : 'Overdue'}
                          </span>
                        </>
                      )}
                    </div>

                    <Button
                      variant={isCompleted ? "success" : "primary"}
                      size="sm"
                      onClick={() => {
                        setSelectedGoal(goal);
                        setIsContributeModalOpen(true);
                      }}
                      disabled={isCompleted}
                    >
                      {isCompleted ? '🎉 Done!' : 'Contribute'}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* AI Suggestions */}
      <Card className="p-6 border border-primary-500/20 bg-gradient-to-br from-primary-500/5 to-purple-500/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-100 mb-1">
              AI Savings Recommendations
            </h3>
            <p className="text-sm text-slate-400">
              Based on your spending patterns, you could save an extra $450/month by reducing dining expenses by 20%
            </p>
          </div>
          <Button variant="ghost">View Insights</Button>
        </div>
      </Card>

      {/* Create Goal Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          reset();
        }}
        title="Create Savings Goal"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Goal Name"
            placeholder="e.g., Emergency Fund"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Target Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.targetAmount?.message}
            {...register('targetAmount')}
          />

          <Input
            label="Current Amount (Optional)"
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register('currentAmount')}
          />

          <Input
            label="Deadline"
            type="date"
            error={errors.deadline?.message}
            {...register('deadline')}
          />

          <Input
            label="Icon (Optional)"
            placeholder="🎯"
            helperText="Enter an emoji"
            {...register('icon')}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => {
                setIsAddModalOpen(false);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              Create Goal
            </Button>
          </div>
        </form>
      </Modal>

      {/* Contribute Modal */}
      <Modal
        isOpen={isContributeModalOpen}
        onClose={() => {
          setIsContributeModalOpen(false);
          setContributeAmount('');
          setSelectedGoal(null);
        }}
        title={`Contribute to ${selectedGoal?.name}`}
      >
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-800/50 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Current Progress</span>
              <span className="font-semibold" style={{ color: selectedGoal?.color }}>
                {selectedGoal?.progress.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Current Amount</span>
              <span className="font-semibold text-slate-100">
                {formatCurrency(selectedGoal?.currentAmount || 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Target Amount</span>
              <span className="font-semibold text-slate-100">
                {formatCurrency(selectedGoal?.targetAmount || 0)}
              </span>
            </div>
          </div>

          <Input
            label="Contribution Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={contributeAmount}
            onChange={(e) => setContributeAmount(e.target.value)}
          />

          {contributeAmount && parseFloat(contributeAmount) > 0 && (
            <div className="p-4 rounded-xl bg-success-500/10 border border-success-500/20">
              <div className="text-sm text-success-400">
                New total: {formatCurrency((selectedGoal?.currentAmount || 0) + parseFloat(contributeAmount))}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => {
                setIsContributeModalOpen(false);
                setContributeAmount('');
                setSelectedGoal(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleContribute}
              disabled={!contributeAmount || parseFloat(contributeAmount) <= 0}
            >
              Add Contribution
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Savings;