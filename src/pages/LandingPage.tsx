import { Link } from 'react-router-dom';
import { 
  Receipt, 
  Zap, 
  Shield, 
  BarChart3, 
  Wallet,
  Clock,
  ArrowRight,
  Upload,
  Sparkles,
  DollarSign,
  TrendingUp
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-avalanche flex items-center justify-center">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Smart Receipts</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="text-slate-600 hover:text-slate-900 transition-colors"
              >
                Dashboard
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
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Powered by x402 Protocol on Avalanche</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              AI-Powered Expense Tracking
              <span className="block text-primary">with Instant Web3 Payments</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Upload receipts, get AI-powered insights, and unlock premium features with 
              micropayments that settle in 2 seconds. Built for the future of expense management.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/upload" 
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
              >
                <Upload className="w-5 h-5" />
                Upload Your First Receipt
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/dashboard" 
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-100 text-slate-700 font-semibold text-lg hover:bg-slate-200 transition-colors"
              >
                <BarChart3 className="w-5 h-5" />
                View Demo Dashboard
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2s</div>
              <div className="text-slate-600">Payment Settlement</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-avalanche mb-2">$0.02</div>
              <div className="text-slate-600">Per Premium Insight</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-success mb-2">$0</div>
              <div className="text-slate-600">Gas Fees for Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-usdc mb-2">USDC</div>
              <div className="text-slate-600">Stablecoin Payments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Smart Features for Smart Spending
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our AI analyzes your receipts and provides actionable insights to help you save money and manage expenses better.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Receipt className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Smart Receipt Scanning</h3>
              <p className="text-slate-600">
                Upload any receipt image and our AI extracts merchant name, amount, date, and category automatically.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-avalanche/10 flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-avalanche" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">AI-Powered Insights</h3>
              <p className="text-slate-600">
                Get tax advice, budget impact analysis, savings tips, and spending trend predictions powered by AI.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-usdc/10 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-usdc" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">x402 Micropayments</h3>
              <p className="text-slate-600">
                Pay only for premium features you use. $0.02 per insight, settled instantly on Avalanche.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-success/10 flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Expense Analytics</h3>
              <p className="text-slate-600">
                Visualize spending patterns with beautiful charts. Track by category, time period, or merchant.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-warning/10 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-warning" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Privacy First</h3>
              <p className="text-slate-600">
                Your data stays yours. No accounts required. Gasless payments mean no blockchain traces.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Instant Settlement</h3>
              <p className="text-slate-600">
                Payments settle in ~2 seconds on Avalanche. No waiting, no confirmations needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Three simple steps to smarter expense tracking with Web3 payments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">1</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Upload Receipt</h3>
                <p className="text-slate-600">
                  Snap a photo or upload an image of your receipt. We support JPG, PNG, and PDF formats.
                </p>
              </div>
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary to-transparent"></div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full gradient-avalanche flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">2</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Get Free Analysis</h3>
                <p className="text-slate-600">
                  AI extracts merchant, amount, and category for free. See basic expense details instantly.
                </p>
              </div>
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-avalanche to-transparent"></div>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-usdc flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">3</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Unlock Premium</h3>
              <p className="text-slate-600">
                Pay $0.02 USDC via x402 for tax advice, savings tips, and budget insights. Settled in 2s.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Pay Only For What You Use
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              No subscriptions. No monthly fees. Just instant micropayments for premium features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Receipt className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Basic Analysis</h3>
                  <p className="text-success font-bold">FREE</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Unlimited receipt uploads
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Merchant identification
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Amount extraction
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Category suggestions
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Expense dashboard
                </li>
              </ul>
              <Link
                to="/upload"
                className="block w-full text-center py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Get Started Free
              </Link>
            </div>

            {/* Premium Tier */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-primary relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-white text-sm font-medium">
                Pay Per Use
              </div>
              <div className="flex items-center gap-3 mb-6 mt-2">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Premium Insights</h3>
                  <p className="text-primary font-bold">$0.02 USDC / analysis</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Everything in Basic
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Tax deduction advice
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Budget impact analysis
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Personalized savings tips
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Spending trend predictions
                </li>
              </ul>
              <Link
                to="/upload"
                className="block w-full text-center py-3 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Try Premium Analysis
              </Link>
            </div>
          </div>

          {/* x402 Explainer */}
          <div className="mt-12 max-w-3xl mx-auto bg-gradient-to-r from-primary/5 to-avalanche/5 rounded-2xl p-8 border border-primary/10">
            <div className="flex items-center gap-4 mb-4">
              <Wallet className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-semibold text-slate-900">Powered by x402 Protocol</h3>
            </div>
            <p className="text-slate-600 mb-4">
              x402 enables instant, gasless micropayments using HTTP 402 "Payment Required" status. 
              You sign a payment authorization, and the facilitator handles blockchain submission. 
              Settlement happens in ~2 seconds on Avalanche.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">$0 Gas Fees</span>
              <span className="px-3 py-1 rounded-full bg-avalanche/10 text-avalanche font-medium">~2s Settlement</span>
              <span className="px-3 py-1 rounded-full bg-usdc/10 text-usdc font-medium">USDC Payments</span>
              <span className="px-3 py-1 rounded-full bg-success/10 text-success font-medium">No Account Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-avalanche flex items-center justify-center">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Smart Receipts</span>
            </div>
            <p className="text-center md:text-left">
              Built for Avalanche Hack2Build Hackathon 2024
            </p>
            <div className="flex items-center gap-6">
              <a href="https://x402.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">x402 Protocol</a>
              <a href="https://avax.network" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Avalanche</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
