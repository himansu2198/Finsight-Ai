// ============================================
// FINANCIAL HEALTH SCORE SERVICE
// ============================================

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export interface HealthScoreData {
  totalScore: number; // 0-100
  savingsScore: number; // 0-100
  expenseScore: number; // 0-100
  diversificationScore: number; // 0-100
  rating: 'Excellent' | 'Good' | 'Fair' | 'Needs Improvement' | 'Poor';
  color: string;
  recommendation: string;
  breakdown: {
    factor: string;
    score: number;
    weight: number;
    status: 'excellent' | 'good' | 'moderate' | 'poor';
    description: string;
  }[];
}

export interface FinancialData {
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsRate: number; // percentage
  totalBalance: number;
  assets: {
    stocks: number;
    bonds: number;
    crypto: number;
    cash: number;
  };
}

// Scoring weights
const WEIGHTS = {
  SAVINGS_RATE: 0.4,      // 40%
  EXPENSE_RATIO: 0.3,     // 30%
  DIVERSIFICATION: 0.3,   // 30%
};

/**
 * Calculate savings rate score (0-100)
 * Ideal savings rate: 20%+
 */
function calculateSavingsScore(savingsRate: number): number {
  if (savingsRate >= 30) return 100;
  if (savingsRate >= 20) return 80 + ((savingsRate - 20) / 10) * 20;
  if (savingsRate >= 10) return 50 + ((savingsRate - 10) / 10) * 30;
  if (savingsRate >= 5) return 25 + ((savingsRate - 5) / 5) * 25;
  return (savingsRate / 5) * 25;
}

/**
 * Calculate expense ratio score (0-100)
 * Ideal expense ratio: <50% of income
 */
function calculateExpenseScore(income: number, expenses: number): number {
  const ratio = (expenses / income) * 100;
  
  if (ratio <= 40) return 100;
  if (ratio <= 50) return 80 + ((50 - ratio) / 10) * 20;
  if (ratio <= 70) return 50 + ((70 - ratio) / 20) * 30;
  if (ratio <= 90) return 25 + ((90 - ratio) / 20) * 25;
  return Math.max(0, 25 - ((ratio - 90) / 10) * 25);
}

/**
 * Calculate portfolio diversification score (0-100)
 * Using Herfindahl-Hirschman Index (HHI)
 */
function calculateDiversificationScore(assets: { stocks: number; bonds: number; crypto: number; cash: number }): number {
  const total = assets.stocks + assets.bonds + assets.crypto + assets.cash;
  
  if (total === 0) return 0;
  
  // Calculate percentages
  const percentages = {
    stocks: (assets.stocks / total) * 100,
    bonds: (assets.bonds / total) * 100,
    crypto: (assets.crypto / total) * 100,
    cash: (assets.cash / total) * 100,
  };
  
  // Calculate HHI (sum of squared percentages)
  const hhi = Math.pow(percentages.stocks, 2) + 
              Math.pow(percentages.bonds, 2) + 
              Math.pow(percentages.crypto, 2) + 
              Math.pow(percentages.cash, 2);
  
  // Convert HHI to score (lower HHI = better diversification)
  // HHI range: 2500 (perfect, 4 equal parts) to 10000 (worst, all in one)
  // Score range: 100 (perfect) to 0 (worst)
  
  if (hhi <= 2500) return 100;
  if (hhi <= 4000) return 80 + ((4000 - hhi) / 1500) * 20;
  if (hhi <= 6000) return 50 + ((6000 - hhi) / 2000) * 30;
  if (hhi <= 8000) return 25 + ((8000 - hhi) / 2000) * 25;
  return Math.max(0, 25 - ((hhi - 8000) / 2000) * 25);
}

/**
 * Get rating and color based on score
 */
function getRatingAndColor(score: number): { rating: HealthScoreData['rating']; color: string } {
  if (score >= 80) return { rating: 'Excellent', color: '#10B981' }; // Green
  if (score >= 65) return { rating: 'Good', color: '#3B82F6' }; // Blue
  if (score >= 50) return { rating: 'Fair', color: '#F59E0B' }; // Orange
  if (score >= 30) return { rating: 'Needs Improvement', color: '#EF4444' }; // Red
  return { rating: 'Poor', color: '#DC2626' }; // Dark Red
}

/**
 * Get status for individual score
 */
function getStatus(score: number): 'excellent' | 'good' | 'moderate' | 'poor' {
  if (score >= 80) return 'excellent';
  if (score >= 65) return 'good';
  if (score >= 50) return 'moderate';
  return 'poor';
}

/**
 * Calculate complete health score
 */
export function calculateHealthScore(
  data: FinancialData
): Omit<HealthScoreData, 'recommendation'> {
  const savingsScore = calculateSavingsScore(data.savingsRate);
  const expenseScore = calculateExpenseScore(
    data.monthlyIncome,
    data.monthlyExpenses
  );
  const diversificationScore = calculateDiversificationScore(data.assets);

  const totalScore = Math.round(
    savingsScore * WEIGHTS.SAVINGS_RATE +
      expenseScore * WEIGHTS.EXPENSE_RATIO +
      diversificationScore * WEIGHTS.DIVERSIFICATION
  );

  const { rating, color } = getRatingAndColor(totalScore);

  const breakdown = [
    {
      factor: 'Savings Rate',
      score: Math.round(savingsScore),
      weight: WEIGHTS.SAVINGS_RATE * 100,
      status: getStatus(savingsScore),
      description: `${data.savingsRate.toFixed(1)}% of income saved monthly`,
    },
    {
      factor: 'Expense Ratio',
      score: Math.round(expenseScore),
      weight: WEIGHTS.EXPENSE_RATIO * 100,
      status: getStatus(expenseScore),
      description: `${(
        (data.monthlyExpenses / data.monthlyIncome) *
        100
      ).toFixed(1)}% of income spent`,
    },
    {
      factor: 'Portfolio Diversification',
      score: Math.round(diversificationScore),
      weight: WEIGHTS.DIVERSIFICATION * 100,
      status: getStatus(diversificationScore),
      description: 'Asset allocation across multiple categories',
    },
  ];

  return {
    totalScore,
    savingsScore: Math.round(savingsScore),
    expenseScore: Math.round(expenseScore),
    diversificationScore: Math.round(diversificationScore),
    rating,
    color,
    breakdown,
  };
}


/**
 * Generate AI recommendation using Gemini
 */
export async function generateRecommendation(scoreData: Omit<HealthScoreData, 'recommendation'>): Promise<string> {
  // If no API key, return default recommendation
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'AIzaSyBmGtMi2JP23zmKzjIZ_BdDHhZCK9Ls3MA') {
    return getDefaultRecommendation(scoreData);
  }
  
  try {
    const prompt = `You are a financial advisor. Analyze this financial health score and provide ONE actionable recommendation (max 100 characters).

Score: ${scoreData.totalScore}/100 (${scoreData.rating})

Breakdown:
- Savings Rate: ${scoreData.savingsScore}/100 (${scoreData.breakdown[0].description})
- Expense Ratio: ${scoreData.expenseScore}/100 (${scoreData.breakdown[1].description})
- Diversification: ${scoreData.diversificationScore}/100

Focus on the LOWEST scoring area and give a specific, actionable tip.
Keep it under 100 characters and encouraging.

Example: "Boost savings to 25% by automating transfers on payday"

Generate recommendation now:`;
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 100,
        },
      }),
    });
    
    if (!response.ok) {
      return getDefaultRecommendation(scoreData);
    }
    
    const data = await response.json();
    const aiRecommendation = data.candidates[0].content.parts[0].text.trim();
    
    // Clean up AI response
    return aiRecommendation.replace(/["']/g, '').trim();
  } catch (error) {
    console.error('Error generating AI recommendation:', error);
    return getDefaultRecommendation(scoreData);
  }
}

/**
 * Get default recommendation based on lowest score
 */
function getDefaultRecommendation(scoreData: Omit<HealthScoreData, 'recommendation'>): string {
  // Find lowest scoring factor
  const lowestFactor = scoreData.breakdown.reduce((lowest, current) => 
    current.score < lowest.score ? current : lowest
  );
  
  switch (lowestFactor.factor) {
    case 'Savings Rate':
      if (lowestFactor.score < 50) {
        return "Try to save at least 20% of your income. Set up automatic transfers!";
      }
      return "Great savings rate! Consider increasing to 25% for faster goal achievement.";
    
    case 'Expense Ratio':
      if (lowestFactor.score < 50) {
        return "Review and cut unnecessary expenses. Aim to spend less than 60% of income.";
      }
      return "Good expense control! Look for small optimizations in discretionary spending.";
    
    case 'Portfolio Diversification':
      if (lowestFactor.score < 50) {
        return "Diversify your portfolio across stocks, bonds, and other assets to reduce risk.";
      }
      return "Well-diversified portfolio! Maintain this balance for long-term stability.";
    
    default:
      return "Keep up the great work! Your financial health is on track.";
  }
}

/**
 * Get complete health score with AI recommendation
 */
export async function getCompleteHealthScore(data: FinancialData): Promise<HealthScoreData> {
  const scoreData = calculateHealthScore(data);
  const recommendation = await generateRecommendation(scoreData);
  
  return {
    ...scoreData,
    recommendation,
  };
}