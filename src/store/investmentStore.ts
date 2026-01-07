// src/store/investmentStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Investment,
  Portfolio,
  PortfolioPerformance,
  AssetAllocation,
  InvestmentFormData,
  ApiResponse,
} from '@/types';
import { mockAssetAllocation, mockInvestmentGrowth } from '@/services/mockData';

interface InvestmentState {
  // State
  portfolio: Portfolio;
  performance: PortfolioPerformance[];
  assetAllocation: AssetAllocation[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchPortfolio: () => Promise<void>;
  fetchPerformance: (period?: '1M' | '3M' | '6M' | '1Y' | 'ALL') => Promise<void>;
  fetchAssetAllocation: () => Promise<void>;
  addInvestment: (data: InvestmentFormData) => Promise<ApiResponse<Investment>>;
  updateInvestment: (id: string, data: Partial<Investment>) => Promise<ApiResponse<Investment>>;
  deleteInvestment: (id: string) => Promise<ApiResponse<{ id: string }>>;
  refreshPrices: () => Promise<void>;

  // Utility Methods
  getTotalValue: () => number;
  getTotalGainLoss: () => number;
  getTotalGainLossPercent: () => number;
  getAssetTypeTotal: (type: string) => number;
  getTopPerformers: (limit?: number) => Investment[];
  getWorstPerformers: (limit?: number) => Investment[];

  // Clear error
  clearError: () => void;
}

export const useInvestmentStore = create<InvestmentState>()(
  persist(
    (set, get) => ({
      // Initial State
      portfolio: {
        holdings: [],
        totalValue: 0,
        totalGainLoss: 0,
      },
      performance: [],
      assetAllocation: [],
      isLoading: false,
      error: null,

      // Fetch portfolio holdings
      fetchPortfolio: async () => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800));

          // Generate mock portfolio data
          const mockHoldings: Investment[] = [
            {
              id: '1',
              name: 'Apple Inc.',
              symbol: 'AAPL',
              type: 'stocks',
              quantity: 50,
              purchasePrice: 150.0,
              currentPrice: 178.5,
              totalValue: 8925.0,
              gainLoss: 1425.0,
              gainLossPercent: 19.0,
              purchaseDate: '2023-06-15',
            },
            {
              id: '2',
              name: 'Tesla Inc.',
              symbol: 'TSLA',
              type: 'stocks',
              quantity: 30,
              purchasePrice: 180.0,
              currentPrice: 242.8,
              totalValue: 7284.0,
              gainLoss: 1884.0,
              gainLossPercent: 34.89,
              purchaseDate: '2023-08-20',
            },
            {
              id: '3',
              name: 'Bitcoin',
              symbol: 'BTC',
              type: 'crypto',
              quantity: 0.5,
              purchasePrice: 35000.0,
              currentPrice: 43500.0,
              totalValue: 21750.0,
              gainLoss: 4250.0,
              gainLossPercent: 24.29,
              purchaseDate: '2023-09-10',
            },
            {
              id: '4',
              name: 'Vanguard S&P 500 ETF',
              symbol: 'VOO',
              type: 'etf',
              quantity: 100,
              purchasePrice: 380.0,
              currentPrice: 425.3,
              totalValue: 42530.0,
              gainLoss: 4530.0,
              gainLossPercent: 11.92,
              purchaseDate: '2023-05-01',
            },
            {
              id: '5',
              name: 'US Treasury Bonds',
              symbol: 'TLT',
              type: 'bonds',
              quantity: 200,
              purchasePrice: 95.0,
              currentPrice: 98.2,
              totalValue: 19640.0,
              gainLoss: 640.0,
              gainLossPercent: 3.37,
              purchaseDate: '2023-07-12',
            },
          ];

          const totalValue = mockHoldings.reduce((sum, h) => sum + h.totalValue, 0);
          const totalGainLoss = mockHoldings.reduce((sum, h) => sum + h.gainLoss, 0);

          const portfolio: Portfolio = {
            holdings: mockHoldings,
            totalValue,
            totalGainLoss,
          };

          set({ portfolio, isLoading: false });
        } catch (error) {
          set({
            error: 'Failed to fetch portfolio',
            isLoading: false,
          });
        }
      },

      // Fetch portfolio performance over time
      fetchPerformance: async (period = '6M') => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 600));

          // Use mock investment growth data and convert to performance format
          const performance: PortfolioPerformance[] = mockInvestmentGrowth.map((item) => ({
            date: item.month,
            value: item.value,
          }));

          set({ performance, isLoading: false });
        } catch (error) {
          set({
            error: 'Failed to fetch performance data',
            isLoading: false,
          });
        }
      },

      // Fetch asset allocation breakdown
      fetchAssetAllocation: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Calculate asset allocation from holdings
          const { holdings } = get().portfolio;
          const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0);

          if (totalValue === 0) {
            // Convert mock data to proper AssetAllocation type
            const convertedMockData: AssetAllocation[] = mockAssetAllocation.map((item) => ({
              type: item.name,
              value: item.value,
              percentage: item.percentage,
            }));
            set({ assetAllocation: convertedMockData, isLoading: false });
            return;
          }

          const allocationMap = new Map<string, number>();

          holdings.forEach((holding) => {
            const typeLabel =
              holding.type === 'stocks'
                ? 'Stocks'
                : holding.type === 'bonds'
                ? 'Bonds'
                : holding.type === 'crypto'
                ? 'Crypto'
                : holding.type === 'etf'
                ? 'ETFs'
                : holding.type === 'mutual'
                ? 'Mutual Funds'
                : 'Real Estate';

            const current = allocationMap.get(typeLabel) || 0;
            allocationMap.set(typeLabel, current + holding.totalValue);
          });

          const assetAllocation: AssetAllocation[] = Array.from(allocationMap.entries()).map(
            ([type, value]) => ({
              type,
              value,
              percentage: Math.round((value / totalValue) * 100 * 100) / 100,
            })
          );

          set({ assetAllocation, isLoading: false });
        } catch (error) {
          set({
            error: 'Failed to fetch asset allocation',
            isLoading: false,
          });
        }
      },

      // Add new investment
      addInvestment: async (data: InvestmentFormData) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          const quantity = Number(data.quantity);
          const purchasePrice = Number(data.purchasePrice);
          const currentPrice = data.currentPrice ? Number(data.currentPrice) : purchasePrice;
          const totalValue = quantity * currentPrice;
          const totalCost = quantity * purchasePrice;
          const gainLoss = totalValue - totalCost;
          const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

          const newInvestment: Investment = {
            id: Date.now().toString(),
            name: data.name,
            symbol: data.name.substring(0, 4).toUpperCase(),
            type: data.type as any,
            quantity,
            purchasePrice,
            currentPrice,
            totalValue,
            gainLoss,
            gainLossPercent,
            purchaseDate:
              typeof data.purchaseDate === 'string'
                ? data.purchaseDate
                : data.purchaseDate.toISOString(),
          };

          set((state) => {
            const newHoldings = [...state.portfolio.holdings, newInvestment];
            const newTotalValue = newHoldings.reduce((sum, h) => sum + h.totalValue, 0);
            const newTotalGainLoss = newHoldings.reduce((sum, h) => sum + h.gainLoss, 0);

            return {
              portfolio: {
                holdings: newHoldings,
                totalValue: newTotalValue,
                totalGainLoss: newTotalGainLoss,
              },
              isLoading: false,
            };
          });

          // Refresh asset allocation
          await get().fetchAssetAllocation();

          return { success: true, data: newInvestment };
        } catch (error) {
          set({ error: 'Failed to add investment', isLoading: false });
          return { success: false, error: 'Failed to add investment' };
        }
      },

      // Update existing investment
      updateInvestment: async (id: string, data: Partial<Investment>) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => {
            const newHoldings = state.portfolio.holdings.map((holding) => {
              if (holding.id === id) {
                const updated = { ...holding, ...data };

                // Recalculate values if price or quantity changed
                if (data.currentPrice !== undefined || data.quantity !== undefined) {
                  updated.totalValue = updated.quantity * updated.currentPrice;
                  const totalCost = updated.quantity * updated.purchasePrice;
                  updated.gainLoss = updated.totalValue - totalCost;
                  updated.gainLossPercent =
                    totalCost > 0 ? (updated.gainLoss / totalCost) * 100 : 0;
                }

                return updated;
              }
              return holding;
            });

            const newTotalValue = newHoldings.reduce((sum, h) => sum + h.totalValue, 0);
            const newTotalGainLoss = newHoldings.reduce((sum, h) => sum + h.gainLoss, 0);

            return {
              portfolio: {
                holdings: newHoldings,
                totalValue: newTotalValue,
                totalGainLoss: newTotalGainLoss,
              },
              isLoading: false,
            };
          });

          // Refresh asset allocation
          await get().fetchAssetAllocation();

          const updatedInvestment = get().portfolio.holdings.find((h) => h.id === id);
          return { success: true, data: updatedInvestment! };
        } catch (error) {
          set({ error: 'Failed to update investment', isLoading: false });
          return { success: false, error: 'Failed to update investment' };
        }
      },

      // Delete investment
      deleteInvestment: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          set((state) => {
            const newHoldings = state.portfolio.holdings.filter((h) => h.id !== id);
            const newTotalValue = newHoldings.reduce((sum, h) => sum + h.totalValue, 0);
            const newTotalGainLoss = newHoldings.reduce((sum, h) => sum + h.gainLoss, 0);

            return {
              portfolio: {
                holdings: newHoldings,
                totalValue: newTotalValue,
                totalGainLoss: newTotalGainLoss,
              },
              isLoading: false,
            };
          });

          // Refresh asset allocation
          await get().fetchAssetAllocation();

          return { success: true, data: { id } };
        } catch (error) {
          set({ error: 'Failed to delete investment', isLoading: false });
          return { success: false, error: 'Failed to delete investment' };
        }
      },

      // Refresh current prices (simulate market data update)
      refreshPrices: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 1000));

          set((state) => {
            const newHoldings = state.portfolio.holdings.map((holding) => {
              // Simulate price change (-3% to +3%)
              const priceChange = (Math.random() - 0.5) * 0.06;
              const newPrice = holding.currentPrice * (1 + priceChange);
              const totalValue = holding.quantity * newPrice;
              const totalCost = holding.quantity * holding.purchasePrice;
              const gainLoss = totalValue - totalCost;
              const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

              return {
                ...holding,
                currentPrice: Math.round(newPrice * 100) / 100,
                totalValue: Math.round(totalValue * 100) / 100,
                gainLoss: Math.round(gainLoss * 100) / 100,
                gainLossPercent: Math.round(gainLossPercent * 100) / 100,
              };
            });

            const newTotalValue = newHoldings.reduce((sum, h) => sum + h.totalValue, 0);
            const newTotalGainLoss = newHoldings.reduce((sum, h) => sum + h.gainLoss, 0);

            return {
              portfolio: {
                holdings: newHoldings,
                totalValue: newTotalValue,
                totalGainLoss: newTotalGainLoss,
              },
              isLoading: false,
            };
          });
        } catch (error) {
          set({ error: 'Failed to refresh prices', isLoading: false });
        }
      },

      // Get total portfolio value
      getTotalValue: () => {
        return get().portfolio.totalValue;
      },

      // Get total gain/loss
      getTotalGainLoss: () => {
        return get().portfolio.totalGainLoss;
      },

      // Get total gain/loss percentage
      getTotalGainLossPercent: () => {
        const { holdings } = get().portfolio;
        const totalCost = holdings.reduce((sum, h) => sum + h.quantity * h.purchasePrice, 0);
        const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0);
        return totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0;
      },

      // Get total value of specific asset type
      getAssetTypeTotal: (type: string) => {
        const { holdings } = get().portfolio;
        return holdings
          .filter((h) => h.type === type)
          .reduce((sum, h) => sum + h.totalValue, 0);
      },

      // Get top performing investments
      getTopPerformers: (limit = 5) => {
        const { holdings } = get().portfolio;
        return [...holdings]
          .sort((a, b) => b.gainLossPercent - a.gainLossPercent)
          .slice(0, limit);
      },

      // Get worst performing investments
      getWorstPerformers: (limit = 5) => {
        const { holdings } = get().portfolio;
        return [...holdings]
          .sort((a, b) => a.gainLossPercent - b.gainLossPercent)
          .slice(0, limit);
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'investment-storage',
      partialize: (state) => ({
        portfolio: state.portfolio,
        performance: state.performance,
        assetAllocation: state.assetAllocation,
      }),
    }
  )
);