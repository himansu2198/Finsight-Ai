import React, { useState, useMemo } from 'react';
import {
  Plus,
  Download,
  Edit,
  Trash2,
  Search,
  Calendar,
  TrendingUp,
  TrendingDown,
  Bell,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import EmptyState from '@/components/common/EmptyState';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { useBudgetAlerts } from '@/hooks/useBudgetAlerts';
import { mockBudgetCategories, mockExpenseBreakdown, mockMonthlySpending } from '@/services/mockData';
import { EXPENSE_CATEGORIES } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/formatters';

const expenseSchema = z.object({
  amount: z.string().min(1, 'Amount is required'),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(3, 'Description must be at least 3 characters'),
  date: z.string().min(1, 'Date is required'),
  paymentMethod: z.string().optional(),
});

type ExpenseFormData = z.infer<typeof expenseSchema>;

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  paymentMethod?: string;
}

const Budget: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', amount: 87.50, category: 'food', description: 'Whole Foods Market', date: '2024-01-15', paymentMethod: 'Credit Card' },
    { id: '2', amount: 45.00, category: 'transport', description: 'Gas Station', date: '2024-01-14', paymentMethod: 'Debit Card' },
    { id: '3', amount: 129.99, category: 'shopping', description: 'Amazon Purchase', date: '2024-01-13', paymentMethod: 'Credit Card' },
    { id: '4', amount: 15.99, category: 'entertainment', description: 'Netflix Subscription', date: '2024-01-14', paymentMethod: 'Credit Card' },
    { id: '5', amount: 250.00, category: 'utilities', description: 'Electric Bill', date: '2024-01-12', paymentMethod: 'Bank Transfer' },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
  });

  // ============================================
  // SMART BUDGET ALERTS INTEGRATION (NEW!)
  // ============================================
  
  // Calculate budget data for alerts
  const budgetData = useMemo(() => {
    return mockBudgetCategories.map(budget => ({
      category: budget.category,
      allocated: budget.allocated,
      spent: budget.spent,
      remaining: budget.allocated - budget.spent,
    }));
  }, []);

  // Mock savings goals (you can replace with real data from your store)
  const savingsGoals = useMemo(() => [
    {
      id: 'goal-1',
      name: 'Emergency Fund',
      target: 100000,
      current: 75000,
      progress: 75,
    },
    {
      id: 'goal-2',
      name: 'Vacation',
      target: 50000,
      current: 50000,
      progress: 100,
    },
    {
      id: 'goal-3',
      name: 'New Laptop',
      target: 80000,
      current: 20000,
      progress: 25,
    },
  ], []);

  // Enable smart budget alerts with AI
  useBudgetAlerts({
    budgets: budgetData,
    goals: savingsGoals,
    enabled: true,
    useAI: true,
  });

  // ============================================
  // END SMART ALERTS INTEGRATION
  // ============================================

  const onSubmit = (data: ExpenseFormData) => {
    if (editingExpense) {
      setExpenses(expenses.map(exp => 
        exp.id === editingExpense.id 
          ? { ...exp, ...data, amount: parseFloat(data.amount) }
          : exp
      ));
    } else {
      const newExpense: Expense = {
        id: Date.now().toString(),
        amount: parseFloat(data.amount),
        category: data.category,
        description: data.description,
        date: data.date,
        paymentMethod: data.paymentMethod,
      };
      setExpenses([newExpense, ...expenses]);
    }
    setIsAddModalOpen(false);
    setEditingExpense(null);
    reset();
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    reset({
      amount: expense.amount.toString(),
      category: expense.category,
      description: expense.description,
      date: expense.date,
      paymentMethod: expense.paymentMethod,
    });
    setIsAddModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const filteredExpenses = expenses.filter(expense => {
    const matchesCategory = selectedCategory === 'all' || expense.category === selectedCategory;
    const matchesSearch = expense.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredExpenses.length / itemsPerPage);
  const paginatedExpenses = filteredExpenses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalBudget = mockBudgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  const budgetRemaining = totalBudget - totalSpent;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
            Budget & Expenses
          </h1>
          <p className="text-slate-400 mt-1">
            Track your spending and manage budgets
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Export
          </Button>
          <Button
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => {
              setEditingExpense(null);
              reset();
              setIsAddModalOpen(true);
            }}
          >
            Add Expense
          </Button>
        </div>
      </div>

      {/* Smart Alerts Info Banner - NEW! */}
      <Card className="p-4 bg-primary-500/5 border border-primary-500/20">
        <div className="flex items-start gap-3">
          <Bell className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-slate-100 mb-1">
              Smart Budget Alerts Active
            </h3>
            <p className="text-xs text-slate-400">
              You'll receive real-time notifications when budgets exceed limits or savings goals are reached. 
              Powered by AI for personalized insights.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center text-white">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Total Spent</div>
            <div className="text-2xl font-bold text-slate-100">
              {formatCurrency(totalSpent)}
            </div>
            <div className="text-xs text-slate-500">This month</div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-success-600 to-success-500 rounded-xl flex items-center justify-center text-white">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Budget Remaining</div>
            <div className="text-2xl font-bold text-success-400">
              {formatCurrency(budgetRemaining)}
            </div>
            <div className="text-xs text-slate-500">
              of {formatCurrency(totalBudget)} allocated
            </div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center text-white">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Transactions</div>
            <div className="text-2xl font-bold text-slate-100">
              {expenses.length}
            </div>
            <div className="text-xs text-slate-500">This month</div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-100 mb-6">
          Budget Categories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockBudgetCategories.map((budget) => {
            const percentage = (budget.spent / budget.allocated) * 100;
            const isOverBudget = percentage > 100;

            return (
              <div key={budget.id} className="p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{budget.icon}</span>
                    <span className="font-medium text-slate-100">{budget.category}</span>
                  </div>
                  {/* Alert indicator - NEW! */}
                  {isOverBudget && (
                    <span className="px-2 py-0.5 bg-danger-500/10 text-danger-400 text-xs font-medium rounded-full">
                      Over Budget
                    </span>
                  )}
                  {percentage >= 80 && percentage < 100 && (
                    <span className="px-2 py-0.5 bg-warning-500/10 text-warning-400 text-xs font-medium rounded-full">
                      Warning
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Spent</span>
                    <span className="font-semibold text-slate-100">
                      {formatCurrency(budget.spent)}
                    </span>
                  </div>
                  <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                        isOverBudget ? 'bg-danger-500' : 'bg-gradient-to-r from-primary-600 to-success-600'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">
                      of {formatCurrency(budget.allocated)}
                    </span>
                    <span className={isOverBudget ? 'text-danger-400' : 'text-success-400'}>
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Expense Breakdown
          </h3>
          <div className="h-80">
            <PieChart
              data={mockExpenseBreakdown}
              colors={mockExpenseBreakdown.map(item => item.color)}
            />
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Monthly Spending
          </h3>
          <div className="h-80">
            <BarChart
              data={mockMonthlySpending}
              xKey="month"
              bars={[{ key: 'amount', color: '#8b5cf6', name: 'Spending' }]}
              gradient
            />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-slate-100">
            Recent Expenses
          </h3>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Categories</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {paginatedExpenses.length === 0 ? (
          <EmptyState
            title="No expenses found"
            description="Start tracking your expenses by adding your first transaction"
            actionLabel="Add Expense"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Description</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Category</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Amount</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedExpenses.map((expense) => {
                    const category = EXPENSE_CATEGORIES.find(c => c.id === expense.category);
                    return (
                      <tr
                        key={expense.id}
                        className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-3 px-4 text-sm text-slate-400">
                          {formatDate(expense.date)}
                        </td>
                        <td className="py-3 px-4 text-sm font-medium text-slate-100">
                          {expense.description}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 text-sm">
                            <span>{category?.icon}</span>
                            <span className="text-slate-300">{category?.name}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-sm font-semibold text-slate-100">
                          {formatCurrency(expense.amount)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEdit(expense)}
                              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                            >
                              <Edit className="w-4 h-4 text-slate-400" />
                            </button>
                            <button
                              onClick={() => handleDelete(expense.id)}
                              className="p-2 hover:bg-danger-500/10 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-danger-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-slate-400">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, filteredExpenses.length)} of{' '}
                  {filteredExpenses.length} expenses
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingExpense(null);
          reset();
        }}
        title={editingExpense ? 'Edit Expense' : 'Add New Expense'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.amount?.message}
            {...register('amount')}
          />

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Category
            </label>
            <select
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              {...register('category')}
            >
              <option value="">Select a category</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-sm text-danger-400 mt-1">{errors.category.message}</p>
            )}
          </div>

          <Input
            label="Description"
            type="text"
            placeholder="e.g., Grocery shopping"
            error={errors.description?.message}
            {...register('description')}
          />

          <Input
            label="Date"
            type="date"
            error={errors.date?.message}
            {...register('date')}
          />

          <Input
            label="Payment Method (Optional)"
            type="text"
            placeholder="e.g., Credit Card"
            {...register('paymentMethod')}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => {
                setIsAddModalOpen(false);
                setEditingExpense(null);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              {editingExpense ? 'Update' : 'Add'} Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Budget;