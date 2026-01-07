import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, TrendingUp, DollarSign, PieChart as PieChartIcon, BarChart3, LineChart as LineChartIcon } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import { sendMessageToGemini, getFallbackResponse, type GeminiResponse } from '@/services/geminiService';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  chartType?: 'line' | 'bar' | 'pie' | 'donut';
  chartData?: any;
  chartTitle?: string;
}

const CHART_COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI financial advisor. I can help you analyze your spending, investments, budget, and provide personalized financial insights. Try asking me:\n\n• Show my investment growth\n• What's my spending breakdown?\n• How's my budget looking?\n• Show my portfolio performance",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Call Gemini API
      const response: GeminiResponse = await sendMessageToGemini(input);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date(),
        chartType: response.chartType,
        chartData: response.chartData,
        chartTitle: getChartTitle(response.chartType),
      };

      // Simulate typing delay
      setTimeout(() => {
        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
      }, 500);
    } catch (error) {
      console.error('Error calling Gemini:', error);

      // Use fallback response
      const fallbackResponse = getFallbackResponse(input);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fallbackResponse.text,
        timestamp: new Date(),
        chartType: fallbackResponse.chartType,
        chartData: fallbackResponse.chartData,
        chartTitle: getChartTitle(fallbackResponse.chartType),
      };

      setTimeout(() => {
        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getChartTitle = (chartType?: string): string => {
    switch (chartType) {
      case 'line':
        return 'Investment Growth Over Time';
      case 'bar':
        return 'Monthly Spending Comparison';
      case 'pie':
        return 'Expense Breakdown by Category';
      case 'donut':
        return 'Asset Allocation';
      default:
        return 'Financial Chart';
    }
  };

  const renderChart = (type: string, data: any, title?: string) => {
    if (!data) return null;

    return (
      <div className="mt-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
        {title && (
          <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
            {type === 'line' && <LineChartIcon className="w-4 h-4 text-primary-400" />}
            {type === 'bar' && <BarChart3 className="w-4 h-4 text-primary-400" />}
            {(type === 'pie' || type === 'donut') && <PieChartIcon className="w-4 h-4 text-primary-400" />}
            {title}
          </h4>
        )}
        {renderChartContent(type, data)}
      </div>
    );
  };

  const renderChartContent = (type: string, data: any) => {
    switch (type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#F1F5F9',
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#8B5CF6" 
                strokeWidth={3} 
                dot={{ fill: '#8B5CF6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Portfolio Value"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey={data[0]?.category ? 'category' : 'month'} stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#F1F5F9',
                }}
              />
              <Legend />
              <Bar dataKey={data[0]?.budget ? 'budget' : 'amount'} fill="#3B82F6" name="Budget" />
              {data[0]?.actual && <Bar dataKey="actual" fill="#10B981" name="Actual" />}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percentage }) => `${category}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {data.map((_: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#F1F5F9',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'donut':
        return (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ type, value }) => `${type}: ${value}%`}
                outerRadius={80}
                innerRadius={50}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((_: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#F1F5F9',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const quickActions = [
    { 
      icon: TrendingUp, 
      label: 'Investment growth', 
      query: 'Show my investment growth over the last 6 months'
    },
    { 
      icon: PieChartIcon, 
      label: 'Expense breakdown', 
      query: 'Break down my expenses by category'
    },
    { 
      icon: BarChart3, 
      label: 'Budget analysis', 
      query: "How's my budget performing this month?"
    },
    { 
      icon: DollarSign, 
      label: 'Portfolio overview', 
      query: 'Show my asset allocation'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">AI Financial Advisor</h1>
              <p className="text-slate-400 text-sm">Ask me anything about your finances</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="mb-6 animate-slide-up">
            <p className="text-slate-400 text-sm mb-3">Try these questions:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInput(action.query)}
                  className="flex items-center gap-3 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-primary-500 transition-all duration-200 text-left group"
                >
                  <action.icon className="w-5 h-5 text-primary-400 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-300 text-sm group-hover:text-white transition-colors">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <Card className="mb-6 p-6 max-h-[600px] overflow-y-auto custom-scrollbar">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in`}
              >
                <div className={`max-w-[80%] ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white'
                        : 'bg-slate-900 border border-slate-800 text-slate-100'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  </div>

                  {/* Chart - Only for assistant messages */}
                  {message.role === 'assistant' && message.chartType && message.chartData && (
                    renderChart(message.chartType, message.chartData, message.chartTitle)
                  )}

                  {/* Timestamp */}
                  <p className="text-xs text-slate-500 mt-2 px-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-slide-in">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Input */}
        <Card className="p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your finances... (e.g., 'Show my investment growth')"
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 transition-colors"
              disabled={isTyping}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-6"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>💡 Try: "Show my investment growth" or "What's my spending breakdown?"</span>
            <span className="text-primary-400">Powered by Gemini AI</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AIChat;