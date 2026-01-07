const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
// FIXED: Changed from gemini-pro to gemini-1.5-flash
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface Insight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'danger';
  category: 'spending' | 'saving' | 'investing' | 'budget';
  icon: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
}

// Mock financial data for analysis
const FINANCIAL_DATA = {
  currentMonth: {
    income: 85000,
    expenses: 48200,
    spending: {
      food: 12500,
      transport: 8500,
      entertainment: 6200,
      bills: 4500,
      other: 16500,
    },
    budget: {
      food: 15000,
      transport: 10000,
      entertainment: 8000,
      bills: 5000,
    },
  },
  lastMonth: {
    expenses: 45000,
    spending: {
      food: 11000,
      transport: 8000,
      entertainment: 5500,
      bills: 4500,
    },
  },
  portfolio: {
    currentValue: 1254300,
    lastMonthValue: 1180000,
    change: 74300,
  },
  savingsGoals: [
    { name: 'Emergency Fund', progress: 75, target: 100000, current: 75000 },
    { name: 'Vacation', progress: 64, target: 50000, current: 32000 },
    { name: 'New Car', progress: 40, target: 500000, current: 200000 },
  ],
  savingsRate: {
    current: 43.2,
    lastMonth: 40.0,
  },
};

/**
 * Build prompt for Gemini to generate financial insights
 */
function buildInsightsPrompt(): string {
  const { currentMonth, lastMonth, portfolio, savingsGoals, savingsRate } = FINANCIAL_DATA;

  // Calculate key metrics
  const foodChangeRaw =
    ((currentMonth.spending.food - lastMonth.spending.food) /
      lastMonth.spending.food) *
    100;

  const foodChange = foodChangeRaw.toFixed(1);

  const savingsRateChange = (savingsRate.current - savingsRate.lastMonth).toFixed(1);
  const portfolioChange = ((portfolio.change / portfolio.lastMonthValue) * 100).toFixed(1);
  const foodOverBudget = currentMonth.spending.food > currentMonth.budget.food;
  const foodOverBudgetPercent = foodOverBudget
    ? (((currentMonth.spending.food - currentMonth.budget.food) / currentMonth.budget.food) * 100).toFixed(1)
    : '0';

  return `You are a financial advisor AI. Analyze this financial data and generate exactly 4 insights in JSON format.

FINANCIAL DATA (INR):
- Monthly Income: ₹${currentMonth.income}
- Monthly Expenses: ₹${currentMonth.expenses}
- Savings Rate: ${savingsRate.current}% (was ${savingsRate.lastMonth}% last month)

SPENDING THIS MONTH:
- Food: ₹${currentMonth.spending.food} (budget: ₹${currentMonth.budget.food})
- Transport: ₹${currentMonth.spending.transport}
- Entertainment: ₹${currentMonth.spending.entertainment}
- Bills: ₹${currentMonth.spending.bills}

SPENDING CHANGES (vs last month):
- Food: ${foodChangeRaw > 0 ? '+' : ''}${foodChange}%
- Overall expenses: ${currentMonth.expenses < lastMonth.expenses ? 'decreased' : 'increased'}

PORTFOLIO:
- Current Value: ₹${portfolio.currentValue}
- Monthly Change: +₹${portfolio.change} (+${portfolioChange}%)

SAVINGS GOALS:
${savingsGoals.map((g) => `- ${g.name}: ${g.progress}% complete (₹${g.current}/₹${g.target})`).join('\n')}

Generate exactly 4 insights as a JSON array. Each insight must follow this structure:
{
  "type": "success" | "warning" | "info" | "danger",
  "category": "spending" | "saving" | "investing" | "budget",
  "icon": "💰" | "⚠️" | "✅" | "📈" | "🎯" | "💡",
  "title": "Short title (max 50 chars)",
  "description": "Brief description (max 100 chars)",
  "priority": "high" | "medium" | "low"
}

IMPORTANT RULES:
1. Focus on actionable insights
2. Be specific with numbers (e.g., "12% over budget", "₹25,000 growth")
3. Mix positive and constructive insights
4. Prioritize by financial impact
5. Use appropriate emojis and types
6. Return ONLY the JSON array, no other text

Generate 4 insights now:`;
}

/**
 * Generate insights using Gemini API
 */
export async function generateInsights(): Promise<Insight[]> {
  // Check if API key is configured
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.warn('Gemini API key not configured, using fallback insights');
    return getFallbackInsights();
  }

  try {
    const prompt = buildInsightsPrompt();

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Gemini API request failed');
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    // Extract JSON from response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const insightsData = JSON.parse(jsonMatch[0]);

    // Convert to Insight objects with IDs and timestamps
    const insights: Insight[] = insightsData.map((data: any, index: number) => ({
      id: `insight-${Date.now()}-${index}`,
      type: data.type,
      category: data.category,
      icon: data.icon,
      title: data.title,
      description: data.description,
      priority: data.priority,
      timestamp: new Date(),
    }));

    return insights;
  } catch (error) {
    console.error('Error generating insights:', error);
    return getFallbackInsights();
  }
}

/**
 * Get fallback insights when API fails or AI is disabled
 */
function getFallbackInsights(): Insight[] {
  const { currentMonth, lastMonth, portfolio, savingsGoals, savingsRate } = FINANCIAL_DATA;

  const foodOverBudget = currentMonth.spending.food > currentMonth.budget.food;
  const foodDiff = currentMonth.spending.food - currentMonth.budget.food;
  const foodPercent = ((foodDiff / currentMonth.budget.food) * 100).toFixed(0);

  const savingsRateChange = savingsRate.current - savingsRate.lastMonth;
  const portfolioGrowth = portfolio.change;
  const emergencyFund = savingsGoals[0];

  const insights: Insight[] = [];

  // Insight 1: Food spending (warning if over budget)
  if (foodOverBudget) {
    insights.push({
      id: `insight-${Date.now()}-1`,
      type: 'warning',
      category: 'spending',
      icon: '⚠️',
      title: `Food spending up ${foodPercent}%`,
      description: `You're ₹${foodDiff} over your monthly food budget. Consider meal planning to save.`,
      priority: 'high',
      timestamp: new Date(),
    });
  } else {
    insights.push({
      id: `insight-${Date.now()}-1`,
      type: 'success',
      category: 'budget',
      icon: '✅',
      title: 'Staying within food budget',
      description: `Great job! You're ₹${Math.abs(foodDiff)} under budget this month.`,
      priority: 'medium',
      timestamp: new Date(),
    });
  }

  // Insight 2: Savings rate improvement
  if (savingsRateChange > 0) {
    insights.push({
      id: `insight-${Date.now()}-2`,
      type: 'success',
      category: 'saving',
      icon: '💰',
      title: `Savings rate improved ${savingsRateChange.toFixed(1)}%`,
      description: `You're now saving ${savingsRate.current}% of your income. Keep it up!`,
      priority: 'medium',
      timestamp: new Date(),
    });
  } else {
    insights.push({
      id: `insight-${Date.now()}-2`,
      type: 'info',
      category: 'saving',
      icon: '💡',
      title: 'Boost your savings rate',
      description: `Try to increase from ${savingsRate.current}% to ${savingsRate.current + 5}% next month.`,
      priority: 'medium',
      timestamp: new Date(),
    });
  }

  // Insight 3: Portfolio growth
  insights.push({
    id: `insight-${Date.now()}-3`,
    type: 'success',
    category: 'investing',
    icon: '📈',
    title: `Portfolio grew ₹${portfolioGrowth.toLocaleString('en-IN')}`,
    description: `Your investments gained ${((portfolioGrowth / portfolio.lastMonthValue) * 100).toFixed(1)}% this month. Strong performance!`,
    priority: 'low',
    timestamp: new Date(),
  });

  // Insight 4: Emergency fund progress
  insights.push({
    id: `insight-${Date.now()}-4`,
    type: 'info',
    category: 'saving',
    icon: '🎯',
    title: `${emergencyFund.name} ${emergencyFund.progress}% complete`,
    description: `Only ₹${(emergencyFund.target - emergencyFund.current).toLocaleString('en-IN')} away from your goal!`,
    priority: 'low',
    timestamp: new Date(),
  });

  return insights;
}

/**
 * Get insights with caching and AI toggle support
 * @param forceRefresh - Force refresh the insights
 * @param useAI - Whether to use AI or fallback insights
 * @param financialData - Optional financial data (for future use)
 */
let cachedInsights: { data: Insight[]; timestamp: number; isAI: boolean } | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function getInsights(
  forceRefresh: boolean = false,
  useAI: boolean = true,
  financialData?: any
): Promise<Insight[]> {
  // If AI is disabled, always return fallback insights
  if (!useAI) {
    return getFallbackInsights();
  }

  // Return cached AI insights if available and not expired
  if (
    !forceRefresh &&
    cachedInsights &&
    cachedInsights.isAI &&
    Date.now() - cachedInsights.timestamp < CACHE_DURATION
  ) {
    return cachedInsights.data;
  }

  // Generate new AI insights
  const insights = await generateInsights();

  // Cache the results
  cachedInsights = {
    data: insights,
    timestamp: Date.now(),
    isAI: true,
  };

  return insights;
}