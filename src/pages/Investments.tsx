import React, { useState } from 'react';
import {
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieIcon,
  Edit,
  Trash2,
  Sparkles,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import EmptyState from '@/components/common/EmptyState';
import LineChart from '@/components/charts/LineChart';
import DonutChart from '@/components/charts/DonutChart';
import AIPortfolioInsightsModal from '@/components/insights/AIPortfolioInsightsModal';
import { mockInvestmentGrowth, mockAssetAllocation } from '@/services/mockData';
import { formatCurrency, formatPercentage } from '@/utils/formatters';

const investmentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  symbol: z.string().min(1, 'Symbol is required'),
  type: z.string().min(1, 'Type is required'),
  quantity: z.string().min(1, 'Quantity is required'),
  purchasePrice: z.string().min(1, 'Purchase price is required'),
  currentPrice: z.string().min(1, 'Current price is required'),
});

type InvestmentFormData = z.infer<typeof investmentSchema>;

interface Investment {
  id: string;
  name: string;
  symbol: string;
  type: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  risk: 'Low' | 'Medium' | 'High';
}

const Investments: React.FC = () => {
  const [holdings, setHoldings] = useState<Investment[]>([
    {
      id: '1',
      name: 'Apple Inc.',
      symbol: 'AAPL',
      type: 'Stocks',
      quantity: 50,
      purchasePrice: 150.00,
      currentPrice: 182.50,
      totalValue: 9125.00,
      gainLoss: 1625.00,
      gainLossPercent: 21.67,
      risk: 'Medium',
    },
    {
      id: '2',
      name: 'Bitcoin',
      symbol: 'BTC',
      type: 'Crypto',
      quantity: 0.5,
      purchasePrice: 35000.00,
      currentPrice: 42000.00,
      totalValue: 21000.00,
      gainLoss: 3500.00,
      gainLossPercent: 20.00,
      risk: 'High',
    },
    {
      id: '3',
      name: 'Vanguard S&P 500 ETF',
      symbol: 'VOO',
      type: 'ETFs',
      quantity: 25,
      purchasePrice: 380.00,
      currentPrice: 425.00,
      totalValue: 10625.00,
      gainLoss: 1125.00,
      gainLossPercent: 11.84,
      risk: 'Low',
    },
    {
      id: '4',
      name: 'US Treasury Bonds',
      symbol: 'TLT',
      type: 'Bonds',
      quantity: 100,
      purchasePrice: 95.00,
      currentPrice: 97.50,
      totalValue: 9750.00,
      gainLoss: 250.00,
      gainLossPercent: 2.63,
      risk: 'Low',
    },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingInvestment, setEditingInvestment] = useState<Investment | null>(null);
  const [showInsightsModal, setShowInsightsModal] = useState(false); // NEW: Modal state

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InvestmentFormData>({
    resolver: zodResolver(investmentSchema),
  });

  const onSubmit = (data: InvestmentFormData) => {
    const qty = parseFloat(data.quantity);
    const purchaseP = parseFloat(data.purchasePrice);
    const currentP = parseFloat(data.currentPrice);
    const totalVal = qty * currentP;
    const gain = totalVal - (qty * purchaseP);
    const gainPercent = ((currentP - purchaseP) / purchaseP) * 100;

    if (editingInvestment) {
      setHoldings(holdings.map(h => 
        h.id === editingInvestment.id 
          ? {
              ...h,
              ...data,
              quantity: qty,
              purchasePrice: purchaseP,
              currentPrice: currentP,
              totalValue: totalVal,
              gainLoss: gain,
              gainLossPercent: gainPercent,
            }
          : h
      ));
    } else {
      const newHolding: Investment = {
        id: Date.now().toString(),
        name: data.name,
        symbol: data.symbol.toUpperCase(),
        type: data.type,
        quantity: qty,
        purchasePrice: purchaseP,
        currentPrice: currentP,
        totalValue: totalVal,
        gainLoss: gain,
        gainLossPercent: gainPercent,
        risk: data.type === 'Crypto' ? 'High' : data.type === 'Bonds' ? 'Low' : 'Medium',
      };
      setHoldings([...holdings, newHolding]);
    }
    setIsAddModalOpen(false);
    setEditingInvestment(null);
    reset();
  };

  const handleEdit = (investment: Investment) => {
    setEditingInvestment(investment);
    reset({
      name: investment.name,
      symbol: investment.symbol,
      type: investment.type,
      quantity: investment.quantity.toString(),
      purchasePrice: investment.purchasePrice.toString(),
      currentPrice: investment.currentPrice.toString(),
    });
    setIsAddModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setHoldings(holdings.filter(h => h.id !== id));
  };

  const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0);
  const totalGainLoss = holdings.reduce((sum, h) => sum + h.gainLoss, 0);
  const totalGainLossPercent = totalValue > 0 ? (totalGainLoss / (totalValue - totalGainLoss)) * 100 : 0;

  // NEW: Calculate portfolio allocation
  const portfolioData = {
    totalValue,
    holdings,
    allocation: {
      stocks: Math.round((holdings.find(h => h.type === 'Stocks')?.totalValue || 0) / totalValue * 100),
      bonds: Math.round((holdings.find(h => h.type === 'Bonds')?.totalValue || 0) / totalValue * 100),
      crypto: Math.round((holdings.find(h => h.type === 'Crypto')?.totalValue || 0) / totalValue * 100),
      etfs: Math.round((holdings.find(h => h.type === 'ETFs')?.totalValue || 0) / totalValue * 100),
    },
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-success-400 bg-success-500/10';
      case 'Medium': return 'text-warning-400 bg-warning-500/10';
      case 'High': return 'text-danger-400 bg-danger-500/10';
      default: return 'text-slate-400 bg-slate-500/10';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'Low': return <Info className="w-3 h-3" />;
      case 'Medium': return <AlertTriangle className="w-3 h-3" />;
      case 'High': return <AlertTriangle className="w-3 h-3" />;
      default: return <Info className="w-3 h-3" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
            Investment Portfolio
          </h1>
          <p className="text-slate-400 mt-1">
            Track and manage your investment holdings
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setEditingInvestment(null);
            reset();
            setIsAddModalOpen(true);
          }}
        >
          Add Investment
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center text-white">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Total Value</div>
            <div className="text-2xl font-bold gradient-text">
              {formatCurrency(totalValue)}
            </div>
            <div className="text-xs text-slate-500">Portfolio value</div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${totalGainLoss >= 0 ? 'from-success-600 to-success-500' : 'from-danger-600 to-danger-500'} rounded-xl flex items-center justify-center text-white`}>
              {totalGainLoss >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Total Gain/Loss</div>
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? 'text-success-400' : 'text-danger-400'}`}>
              {totalGainLoss >= 0 ? '+' : ''}{formatCurrency(totalGainLoss)}
            </div>
            <div className={`text-xs ${totalGainLoss >= 0 ? 'text-success-400' : 'text-danger-400'}`}>
              {totalGainLoss >= 0 ? '+' : ''}{formatPercentage(totalGainLossPercent, 2)}
            </div>
          </div>
        </Card>

        <Card hover className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center text-white">
              <PieIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-slate-400">Holdings</div>
            <div className="text-2xl font-bold text-slate-100">
              {holdings.length}
            </div>
            <div className="text-xs text-slate-500">Total investments</div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Portfolio Performance
          </h3>
          <div className="h-80">
            <LineChart
              data={mockInvestmentGrowth}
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

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Asset Allocation
          </h3>
          <div className="h-80">
            <DonutChart
              data={mockAssetAllocation}
              innerRadius={70}
              outerRadius={110}
              showLegend={false}
              centerContent={{
                value: formatCurrency(totalValue),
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
                      backgroundColor: ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][index],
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

      {/* Holdings Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-100 mb-6">
          Holdings
        </h3>

        {holdings.length === 0 ? (
          <EmptyState
            icon={PieIcon}
            title="No investments yet"
            description="Add your first investment to start tracking your portfolio"
            actionLabel="Add Investment"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Asset</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Type</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Quantity</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Price</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Total Value</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Gain/Loss</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-400">Risk</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((holding) => (
                  <tr
                    key={holding.id}
                    className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-slate-100">{holding.name}</div>
                        <div className="text-sm text-slate-500">{holding.symbol}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-slate-300">{holding.type}</span>
                    </td>
                    <td className="py-3 px-4 text-right text-sm text-slate-100">
                      {holding.quantity}
                    </td>
                    <td className="py-3 px-4 text-right text-sm text-slate-100">
                      {formatCurrency(holding.currentPrice)}
                    </td>
                    <td className="py-3 px-4 text-right text-sm font-semibold text-slate-100">
                      {formatCurrency(holding.totalValue)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className={`text-sm font-semibold ${holding.gainLoss >= 0 ? 'text-success-400' : 'text-danger-400'}`}>
                        {holding.gainLoss >= 0 ? '+' : ''}{formatCurrency(holding.gainLoss)}
                      </div>
                      <div className={`text-xs ${holding.gainLoss >= 0 ? 'text-success-400' : 'text-danger-400'}`}>
                        {holding.gainLoss >= 0 ? '+' : ''}{formatPercentage(holding.gainLossPercent, 2)}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${getRiskColor(holding.risk)}`}>
                        {getRiskIcon(holding.risk)}
                        {holding.risk}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(holding)}
                          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4 text-slate-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(holding.id)}
                          className="p-2 hover:bg-danger-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-danger-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* AI Insights */}
      <Card className="p-6 border border-primary-500/20 bg-gradient-to-br from-primary-500/5 to-purple-500/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-100 mb-1">
              AI Portfolio Insights
            </h3>
            <p className="text-sm text-slate-400">
              Your portfolio has 60% exposure to tech stocks. Consider diversifying with bonds or real estate for better risk balance.
            </p>
          </div>
          <Button 
            variant="ghost"
            onClick={() => setShowInsightsModal(true)} // FIXED: Added onClick handler
          >
            View Details
          </Button>
        </div>
      </Card>

      {/* AI Portfolio Insights Modal - NEW! */}
      <AIPortfolioInsightsModal
        isOpen={showInsightsModal}
        onClose={() => setShowInsightsModal(false)}
        portfolioData={portfolioData}
      />

      {/* Add/Edit Investment Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingInvestment(null);
          reset();
        }}
        title={editingInvestment ? 'Edit Investment' : 'Add New Investment'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Asset Name"
            placeholder="e.g., Apple Inc."
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Symbol/Ticker"
            placeholder="e.g., AAPL"
            error={errors.symbol?.message}
            {...register('symbol')}
          />

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Asset Type
            </label>
            <select
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              {...register('type')}
            >
              <option value="">Select type</option>
              <option value="Stocks">Stocks</option>
              <option value="Bonds">Bonds</option>
              <option value="Crypto">Crypto</option>
              <option value="ETFs">ETFs</option>
              <option value="Mutual Funds">Mutual Funds</option>
              <option value="Real Estate">Real Estate</option>
            </select>
            {errors.type && (
              <p className="text-sm text-danger-400 mt-1">{errors.type.message}</p>
            )}
          </div>

          <Input
            label="Quantity"
            type="number"
            step="0.00001"
            placeholder="0"
            error={errors.quantity?.message}
            {...register('quantity')}
          />

          <Input
            label="Purchase Price"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.purchasePrice?.message}
            {...register('purchasePrice')}
          />

          <Input
            label="Current Price"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.currentPrice?.message}
            {...register('currentPrice')}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => {
                setIsAddModalOpen(false);
                setEditingInvestment(null);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              {editingInvestment ? 'Update' : 'Add'} Investment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Investments;