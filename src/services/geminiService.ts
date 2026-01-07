// ============================================
// GEMINI API SERVICE
// ============================================



const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
// FIXED: Changed from gemini-pro to gemini-1.5-flash
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface GeminiResponse {
  text: string;
  chartType?: 'line' | 'bar' | 'pie' | 'donut';
  chartData?: any;
}

/**
 * Mock Financial Context - Always injected into prompts (INR)
 */
export const FINANCIAL_CONTEXT = {
  monthlySpending: [
    { month: 'Jan', amount: 32000 },
    { month: 'Feb', amount: 28000 },
    { month: 'Mar', amount: 35000 },
    { month: 'Apr', amount: 31000 },
    { month: 'May', amount: 29000 },
    { month: 'Jun', amount: 33000 },
  ],
  expenseBreakdown: [
    { category: 'Food', amount: 12000, percentage: 35 },
    { category: 'Transport', amount: 6000, percentage: 18 },
    { category: 'Entertainment', amount: 4000, percentage: 12 },
    { category: 'Bills', amount: 8000, percentage: 24 },
    { category: 'Other', amount: 3000, percentage: 11 },
  ],
  portfolioGrowth: [
    { month: 'Jan', value: 100000 },
    { month: 'Feb', value: 105000 },
    { month: 'Mar', value: 112000 },
    { month: 'Apr', value: 108000 },
    { month: 'May', value: 120000 },
    { month: 'Jun', value: 125000 },
  ],
  assetAllocation: [
    { type: 'Stocks', value: 50, amount: 62500 },
    { type: 'Bonds', value: 30, amount: 37500 },
    { type: 'Crypto', value: 15, amount: 18750 },
    { type: 'Cash', value: 5, amount: 6250 },
  ],
  budgetVsActual: [
    { category: 'Food', budget: 15000, actual: 12000 },
    { category: 'Transport', budget: 8000, actual: 6000 },
    { category: 'Entertainment', budget: 5000, actual: 4000 },
    { category: 'Bills', budget: 10000, actual: 8000 },
  ],
  savingsGoals: [
    { name: 'Emergency Fund', target: 100000, current: 75000, progress: 75 },
    { name: 'Vacation', target: 50000, current: 20000, progress: 40 },
    { name: 'New Car', target: 500000, current: 200000, progress: 40 },
  ],
  totalBalance: 452300,
  monthlyIncome: 55000,
  monthlyExpenses: 33000,
  savingsRate: 40,
};

/**
 * Detect chart type from user message
 */
export function detectChartType(message: string): { type: string | null; data: any } {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('spending trend') || lowerMessage.includes('monthly spending')) {
    return {
      type: 'bar',
      data: FINANCIAL_CONTEXT.monthlySpending,
    };
  }

  if (lowerMessage.includes('expense') || lowerMessage.includes('breakdown') || lowerMessage.includes('categories')) {
    return {
      type: 'pie',
      data: FINANCIAL_CONTEXT.expenseBreakdown,
    };
  }

  if (lowerMessage.includes('portfolio') || lowerMessage.includes('investment') || lowerMessage.includes('growth')) {
    return {
      type: 'line',
      data: FINANCIAL_CONTEXT.portfolioGrowth,
    };
  }

  if (lowerMessage.includes('asset') || lowerMessage.includes('allocation') || lowerMessage.includes('distribution')) {
    return {
      type: 'donut',
      data: FINANCIAL_CONTEXT.assetAllocation,
    };
  }

  if (lowerMessage.includes('budget') || lowerMessage.includes('vs actual')) {
    return {
      type: 'bar',
      data: FINANCIAL_CONTEXT.budgetVsActual,
    };
  }

  return { type: null, data: null };
}

/**
 * Build financial context string for Gemini (INR)
 */
function buildFinancialContext(): string {
  return `
You are a professional financial advisor AI assistant. Here is the user's current financial data (all amounts in Indian Rupees - ₹):

ACCOUNT OVERVIEW:
- Total Balance: ₹${FINANCIAL_CONTEXT.totalBalance.toLocaleString('en-IN')}
- Monthly Income: ₹${FINANCIAL_CONTEXT.monthlyIncome.toLocaleString('en-IN')}
- Monthly Expenses: ₹${FINANCIAL_CONTEXT.monthlyExpenses.toLocaleString('en-IN')}
- Savings Rate: ${FINANCIAL_CONTEXT.savingsRate}%

MONTHLY SPENDING (Last 6 Months):
${FINANCIAL_CONTEXT.monthlySpending.map(m => `- ${m.month}: ₹${m.amount.toLocaleString('en-IN')}`).join('\n')}

EXPENSE BREAKDOWN:
${FINANCIAL_CONTEXT.expenseBreakdown.map(e => `- ${e.category}: ₹${e.amount.toLocaleString('en-IN')} (${e.percentage}%)`).join('\n')}

PORTFOLIO GROWTH:
${FINANCIAL_CONTEXT.portfolioGrowth.map(p => `- ${p.month}: ₹${p.value.toLocaleString('en-IN')}`).join('\n')}

ASSET ALLOCATION:
${FINANCIAL_CONTEXT.assetAllocation.map(a => `- ${a.type}: ${a.value}% (₹${a.amount.toLocaleString('en-IN')})`).join('\n')}

BUDGET VS ACTUAL:
${FINANCIAL_CONTEXT.budgetVsActual.map(b => `- ${b.category}: Budget ₹${b.budget.toLocaleString('en-IN')}, Actual ₹${b.actual.toLocaleString('en-IN')}`).join('\n')}

SAVINGS GOALS:
${FINANCIAL_CONTEXT.savingsGoals.map(g => `- ${g.name}: ₹${g.current.toLocaleString('en-IN')}/₹${g.target.toLocaleString('en-IN')} (${g.progress}%)`).join('\n')}

Based on this data, provide clear, concise, and actionable financial advice. Be conversational but professional. Use ₹ symbol for all amounts.
`;
}

/**
 * Send message to Gemini API
 */
export async function sendMessageToGemini(userMessage: string): Promise<GeminiResponse> {
  // Check if API key is configured
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  // Build prompt with financial context
  const contextualPrompt = `${buildFinancialContext()}

USER QUESTION: ${userMessage}

Please provide a helpful response based on the financial data above. Keep it concise (2-3 sentences). Always use ₹ symbol for Indian Rupees.`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: contextualPrompt,
              },
            ],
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
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to get response from Gemini');
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    // Detect if chart is needed
    const chartInfo = detectChartType(userMessage);

    return {
      text,
      chartType: chartInfo.type as any,
      chartData: chartInfo.data,
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

/**
 * Get fallback response when API fails (INR)
 */
export function getFallbackResponse(userMessage: string): GeminiResponse {
  const lowerMessage = userMessage.toLowerCase();

  let fallbackText = "I'm currently having trouble connecting. Here's what I can tell you based on your financial data: ";

  if (lowerMessage.includes('spending') || lowerMessage.includes('expense')) {
    fallbackText += `Your monthly expenses average ₹${Math.round(
      FINANCIAL_CONTEXT.monthlySpending.reduce((sum, m) => sum + m.amount, 0) / FINANCIAL_CONTEXT.monthlySpending.length
    ).toLocaleString('en-IN')}. Your largest expense category is ${FINANCIAL_CONTEXT.expenseBreakdown[0].category} at ₹${
      FINANCIAL_CONTEXT.expenseBreakdown[0].amount.toLocaleString('en-IN')
    }.`;
  } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('investment')) {
    const latest = FINANCIAL_CONTEXT.portfolioGrowth[FINANCIAL_CONTEXT.portfolioGrowth.length - 1];
    const first = FINANCIAL_CONTEXT.portfolioGrowth[0];
    const growth = ((latest.value - first.value) / first.value * 100).toFixed(1);
    fallbackText += `Your portfolio has grown ${growth}% over the last 6 months, currently valued at ₹${latest.value.toLocaleString('en-IN')}.`;
  } else if (lowerMessage.includes('save') || lowerMessage.includes('goal')) {
    fallbackText += `You're saving ${FINANCIAL_CONTEXT.savingsRate}% of your income. Your Emergency Fund is ${
      FINANCIAL_CONTEXT.savingsGoals[0].progress
    }% complete.`;
  } else {
    fallbackText += `You have a total balance of ₹${FINANCIAL_CONTEXT.totalBalance.toLocaleString('en-IN')} with a ${
      FINANCIAL_CONTEXT.savingsRate
    }% savings rate. Great job!`;
  }

  const chartInfo = detectChartType(userMessage);

  return {
    text: fallbackText,
    chartType: chartInfo.type as any,
    chartData: chartInfo.data,
  };
}