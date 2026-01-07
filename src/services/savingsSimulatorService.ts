// ============================================
// SAVINGS SIMULATOR SERVICE
// ============================================

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export interface SimulationResult {
  monthsToGoal: number;
  yearsToGoal: number;
  completionDate: Date;
  totalSaved: number;
  projectionData: MonthlyProjection[];
  tips: string[];
  recommendedMonthly: number;
  interestEarned: number;
}

export interface MonthlyProjection {
  month: number;
  monthName: string;
  saved: number;
  cumulative: number;
  interest: number;
}

export interface SimulationInput {
  targetAmount: number;
  monthlySaving: number;
  currentSavings?: number;
  interestRate?: number;
  goalName?: string;
}

/**
 * Calculate months to reach goal
 */
function calculateMonthsToGoal(
  target: number,
  monthly: number,
  current: number = 0,
  annualRate: number = 0
): number {
  if (monthly <= 0) return Infinity;
  
  const monthlyRate = annualRate / 12 / 100;
  let balance = current;
  let months = 0;
  
  while (balance < target && months < 1200) { // Cap at 100 years
    balance += monthly;
    balance += balance * monthlyRate; // Add interest
    months++;
  }
  
  return months;
}

/**
 * Generate monthly projection data
 */
function generateProjectionData(
  target: number,
  monthly: number,
  current: number = 0,
  annualRate: number = 0,
  months: number
): MonthlyProjection[] {
  const monthlyRate = annualRate / 12 / 100;
  const projections: MonthlyProjection[] = [];
  let balance = current;
  let totalInterest = 0;
  
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const startDate = new Date();
  
  for (let i = 1; i <= Math.min(months, 120); i++) { // Cap display at 10 years
    const interest = balance * monthlyRate;
    balance += monthly + interest;
    totalInterest += interest;
    
    const projectionDate = new Date(startDate);
    projectionDate.setMonth(startDate.getMonth() + i);
    
    projections.push({
      month: i,
      monthName: `${monthNames[projectionDate.getMonth()]} ${projectionDate.getFullYear().toString().slice(-2)}`,
      saved: monthly,
      cumulative: Math.min(balance, target),
      interest: totalInterest,
    });
    
    if (balance >= target) break;
  }
  
  return projections;
}

/**
 * Calculate recommended monthly savings
 */
function calculateRecommendedMonthly(
  target: number,
  desiredMonths: number,
  current: number = 0,
  annualRate: number = 0
): number {
  const monthlyRate = annualRate / 12 / 100;
  
  if (monthlyRate === 0) {
    // Simple calculation without interest
    return Math.ceil((target - current) / desiredMonths);
  }
  
  // Binary search for optimal monthly amount
  let low = 0;
  let high = target;
  let result = 0;
  
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    const monthsNeeded = calculateMonthsToGoal(target, mid, current, annualRate);
    
    if (monthsNeeded <= desiredMonths) {
      result = mid;
      high = mid;
    } else {
      low = mid;
    }
  }
  
  return Math.ceil(result);
}

/**
 * Simulate savings goal
 */
export function simulateSavings(input: SimulationInput): Omit<SimulationResult, 'tips'> {
  const {
    targetAmount,
    monthlySaving,
    currentSavings = 0,
    interestRate = 0,
  } = input;
  
  // Calculate months to goal
  const months = calculateMonthsToGoal(targetAmount, monthlySaving, currentSavings, interestRate);
  const years = months / 12;
  
  // Calculate completion date
  const completionDate = new Date();
  completionDate.setMonth(completionDate.getMonth() + months);
  
  // Generate projection data
  const projectionData = generateProjectionData(
    targetAmount,
    monthlySaving,
    currentSavings,
    interestRate,
    months
  );
  
  // Calculate total saved and interest
  const totalSaved = monthlySaving * months + currentSavings;
  const interestEarned = projectionData.length > 0 
    ? projectionData[projectionData.length - 1].interest 
    : 0;
  
  // Calculate recommended monthly (to reach in 1 year)
  const recommendedMonthly = calculateRecommendedMonthly(
    targetAmount,
    12,
    currentSavings,
    interestRate
  );
  
  return {
  monthsToGoal: months,
  yearsToGoal: parseFloat(years.toFixed(1)),
  completionDate,
  totalSaved,
  projectionData,
  recommendedMonthly,
  interestEarned,
};

}

/**
 * Generate AI tips using Gemini
 */
export async function generateAITips(simulation: Omit<SimulationResult, 'tips'>, input: SimulationInput): Promise<string[]> {
  // If no API key, return default tips
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'AIzaSyBmGtMi2JP23zmKzjIZ_BdDHhZCK9Ls3MA') {
    return getDefaultTips(simulation, input);
  }
  
  try {
    const prompt = `You are a financial advisor. Help someone reach their savings goal faster.

Goal: ${input.goalName || 'Savings goal'} - $${input.targetAmount.toLocaleString()}
Current Monthly Savings: $${input.monthlySaving.toLocaleString()}
Current Savings: $${input.currentSavings || 0}
Time to Goal: ${simulation.monthsToGoal} months (${simulation.yearsToGoal} years)

Generate EXACTLY 4 actionable tips to reach this goal faster. Each tip should be:
- Specific and actionable
- Under 80 characters
- Practical and realistic
- Numbered (1., 2., 3., 4.)

Focus on:
1. Increasing income
2. Reducing expenses
3. Optimizing savings strategy
4. Smart financial habits

Generate 4 tips now (one per line):`;
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 300,
        },
      }),
    });
    
    if (!response.ok) {
      return getDefaultTips(simulation, input);
    }
    
    const data = await response.json();
    const aiText = data.candidates[0].content.parts[0].text.trim();
    
    // Parse tips (split by newlines, clean up)
    const tips = aiText
  .split('\n')
  .filter((line: string) => line.trim().length > 0)
  .map((line: string) => line.replace(/^\d+\.\s*/, '').trim())
  .filter((tip: string) => tip.length > 10)
  .slice(0, 4);

    
    return tips.length >= 4 ? tips : getDefaultTips(simulation, input);
  } catch (error) {
    console.error('Error generating AI tips:', error);
    return getDefaultTips(simulation, input);
  }
}

/**
 * Get default tips based on simulation
 */
function getDefaultTips(simulation: Omit<SimulationResult, 'tips'>, input: SimulationInput): string[] {
  const tips: string[] = [];
  const monthsToGoal = simulation.monthsToGoal;
  const yearsToGoal = simulation.yearsToGoal;
  
  // Tip 1: Increase monthly savings
  if (monthsToGoal > 24) {
    const increaseAmount = Math.ceil((simulation.recommendedMonthly - input.monthlySaving) / 2);
    tips.push(`Increase monthly savings by $${increaseAmount} to reach goal ${Math.floor(monthsToGoal / 2)} months faster`);
  } else {
    tips.push(`Great pace! You'll reach your goal in ${yearsToGoal} years. Stay consistent!`);
  }
  
  // Tip 2: Cut expenses
  tips.push('Review subscriptions and cut 1-2 unused services to boost savings');
  
  // Tip 3: Side income
  if (monthsToGoal > 12) {
    tips.push('Consider a side gig or freelance work to add extra $200-500/month');
  } else {
    tips.push('Automate savings on payday to avoid spending temptation');
  }
  
  // Tip 4: Smart savings
  if (input.interestRate && input.interestRate > 0) {
    tips.push(`Your savings earn $${simulation.interestEarned.toFixed(0)} in interest. Keep it up!`);
  } else {
    tips.push('Move savings to high-yield account (4-5% APY) to earn interest');
  }
  
  return tips;
}

/**
 * Get complete simulation with AI tips
 */
export async function getCompleteSimulation(input: SimulationInput): Promise<SimulationResult> {
  const simulation = simulateSavings(input);
  const tips = await generateAITips(simulation, input);
  
  return {
    ...simulation,
    tips,
  };
}