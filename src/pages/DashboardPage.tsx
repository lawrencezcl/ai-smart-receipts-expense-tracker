import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Receipt, 
  Upload,
  DollarSign,
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Zap,
  FileText,
  Clock
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';

// Type assertion helpers for Recharts components (fixes TS2786)
const XAxisComponent = XAxis as any;
const YAxisComponent = YAxis as any;
const TooltipComponent = Tooltip as any;
const AreaComponent = Area as any;
const PieComponent = Pie as any;
import { supabase } from '../lib/supabase';

// Demo data for visualization
const monthlyData = [
  { month: 'Jul', amount: 1250 },
  { month: 'Aug', amount: 1480 },
  { month: 'Sep', amount: 1320 },
  { month: 'Oct', amount: 1590 },
  { month: 'Nov', amount: 1420 },
  { month: 'Dec', amount: 1680 },
];

const categoryData = [
  { name: 'Groceries', value: 485, color: '#22C55E' },
  { name: 'Food & Dining', value: 312, color: '#F97316' },
  { name: 'Transportation', value: 256, color: '#8B5CF6' },
  { name: 'Shopping', value: 198, color: '#3B82F6' },
  { name: 'Healthcare', value: 145, color: '#EF4444' },
  { name: 'Entertainment', value: 124, color: '#EC4899' },
];

const recentExpenses = [
  { id: 1, merchant: 'Whole Foods Market', amount: 78.54, category: 'Groceries', date: '2024-12-02', premium: true },
  { id: 2, merchant: 'Uber', amount: 24.50, category: 'Transportation', date: '2024-12-01', premium: false },
  { id: 3, merchant: 'Amazon', amount: 156.99, category: 'Shopping', date: '2024-11-30', premium: true },
  { id: 4, merchant: 'Starbucks', amount: 12.45, category: 'Food & Dining', date: '2024-11-29', premium: false },
  { id: 5, merchant: 'CVS Pharmacy', amount: 45.00, category: 'Healthcare', date: '2024-11-28', premium: true },
];

const x402Stats = {
  totalPayments: 12,
  totalSpent: 0.24,
  avgSettlement: 1.8,
  savingsGenerated: 156.80
};

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const [expenses, setExpenses] = useState(recentExpenses);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // In production, fetch real data from Supabase
    // fetchExpenses();
  }, []);

  const totalThisMonth = categoryData.reduce((sum, cat) => sum + cat.value, 0);
  const lastMonthTotal = 1420;
  const percentChange = ((totalThisMonth - lastMonthTotal) / lastMonthTotal * 100).toFixed(1);
  const isIncrease = parseFloat(percentChange) > 0;

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Groceries': 'bg-green-100 text-green-700',
      'Food & Dining': 'bg-orange-100 text-orange-700',
      'Shopping': 'bg-blue-100 text-blue-700',
      'Transportation': 'bg-purple-100 text-purple-700',
      'Healthcare': 'bg-red-100 text-red-700',
      'Entertainment': 'bg-pink-100 text-pink-700',
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-avalanche flex items-center justify-center">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Smart Receipts</span>
            </Link>
            <Link 
              to="/upload" 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Upload className="w-4 h-4" />
              Upload Receipt
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Expense Dashboard</h1>
            <p className="text-slate-600">Track and analyze your spending patterns</p>
          </div>
          <div className="flex items-center gap-2">
            {(['week', 'month', 'year'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                  timeRange === range
                    ? 'bg-primary text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Spending */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${isIncrease ? 'text-red-500' : 'text-green-500'}`}>
                {isIncrease ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {Math.abs(parseFloat(percentChange))}%
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">${totalThisMonth.toLocaleString()}</p>
            <p className="text-sm text-slate-500">Total this month</p>
          </div>

          {/* Receipts Processed */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-500">
                <ArrowUpRight className="w-4 h-4" />
                12%
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">47</p>
            <p className="text-sm text-slate-500">Receipts processed</p>
          </div>

          {/* x402 Payments */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl gradient-avalanche flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-500">
                ${x402Stats.totalSpent} USDC
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{x402Stats.totalPayments}</p>
            <p className="text-sm text-slate-500">Premium analyses unlocked</p>
          </div>

          {/* Savings Generated */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-500">
                from AI tips
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">${x402Stats.savingsGenerated}</p>
            <p className="text-sm text-slate-500">Estimated savings</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Spending Trend */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Spending Trend</h3>
                <p className="text-sm text-slate-500">Monthly overview</p>
              </div>
              <BarChart3 className="w-5 h-5 text-slate-400" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxisComponent dataKey="month" stroke="#94A3B8" />
                  <YAxisComponent stroke="#94A3B8" />
                  <TooltipComponent 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value: number) => [`$${value}`, 'Amount']}
                  />
                  <AreaComponent 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#6366F1" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorAmount)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">By Category</h3>
                <p className="text-sm text-slate-500">This month</p>
              </div>
              <PieChart className="w-5 h-5 text-slate-400" />
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <PieComponent
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </PieComponent>
                  <TooltipComponent 
                    formatter={(value: number) => [`$${value}`, '']}
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px'
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {categoryData.slice(0, 4).map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-slate-600">{cat.name}</span>
                  </div>
                  <span className="font-medium text-slate-900">${cat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Expenses & x402 Stats */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Expenses */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Recent Expenses</h3>
                  <p className="text-sm text-slate-500">Latest processed receipts</p>
                </div>
                <Link 
                  to="/upload"
                  className="text-sm text-primary hover:underline"
                >
                  Add new
                </Link>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {expenses.map((expense) => (
                <div key={expense.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{expense.merchant}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getCategoryColor(expense.category)}`}>
                            {expense.category}
                          </span>
                          <span className="text-xs text-slate-400">{expense.date}</span>
                          {expense.premium && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                              Premium
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="font-semibold text-slate-900">${expense.amount.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* x402 Protocol Stats */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-avalanche flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">x402 Protocol</h3>
                <p className="text-sm text-slate-500">Payment analytics</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Settlement Speed */}
              <div className="bg-gradient-to-r from-primary/5 to-avalanche/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-slate-900">Avg Settlement</span>
                </div>
                <p className="text-2xl font-bold text-primary">{x402Stats.avgSettlement}s</p>
                <p className="text-xs text-slate-500 mt-1">vs 2-7 days traditional</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <p className="text-xl font-bold text-slate-900">${x402Stats.totalSpent}</p>
                  <p className="text-xs text-slate-500">USDC Spent</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <p className="text-xl font-bold text-slate-900">$0</p>
                  <p className="text-xs text-slate-500">Gas Fees</p>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-slate-600">Gasless payments</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-slate-600">Instant settlement</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-slate-600">No account required</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-slate-600">Micropayments enabled</span>
                </div>
              </div>

              {/* Learn More */}
              <a 
                href="https://x402.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-sm"
              >
                Learn more about x402
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
