import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
  PieChart,
  Target,
  Brain,
  BarChart3,
  Wallet,
  Lock,
  ArrowRight,
  Check,
  Star,
} from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import AnimatedHero from '@/components/AnimatedHero';

const Landing: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Get personalized financial advice powered by advanced AI technology',
      color: 'from-primary-600 to-primary-500',
    },
    {
      icon: PieChart,
      title: 'Smart Budget Tracking',
      description: 'Track expenses automatically with intelligent categorization',
      color: 'from-success-600 to-success-500',
    },
    {
      icon: Target,
      title: 'Savings Goals',
      description: 'Set and achieve your financial goals with visual progress tracking',
      color: 'from-purple-600 to-purple-500',
    },
    {
      icon: BarChart3,
      title: 'Investment Portfolio',
      description: 'Monitor your investments with real-time performance metrics',
      color: 'from-warning-600 to-warning-500',
    },
    {
      icon: Zap,
      title: 'Real-Time Analytics',
      description: 'Beautiful charts and insights updated in real-time',
      color: 'from-cyan-600 to-cyan-500',
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your data is protected with enterprise-grade encryption',
      color: 'from-slate-600 to-slate-500',
    },
  ];

  const benefits = [
    'Track expenses across multiple accounts',
    'Set and achieve savings goals faster',
    'Get AI-powered financial recommendations',
    'Visualize spending patterns with charts',
    'Monitor investment portfolio performance',
    'Bank-level security and encryption',
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Small Business Owner',
      content: 'FinSight AI helped me reduce my monthly expenses by 30% in just 3 months!',
      avatar: '👩‍💼',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      content: 'The AI insights are incredibly accurate. Best financial tool I\'ve ever used.',
      avatar: '👨‍💻',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Manager',
      content: 'Beautiful interface and powerful features. Finally hit my savings goals!',
      avatar: '👩‍🎨',
      rating: 5,
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '$50M+', label: 'Money Saved' },
    { value: '4.9/5', label: 'User Rating' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-success-500 rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-primary-600 to-success-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
              </div>
              <span className="text-xl font-bold gradient-text">FinSight AI</span>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-400 hover:text-slate-100 transition-colors">
                Features
              </a>
              <a href="#benefits" className="text-slate-400 hover:text-slate-100 transition-colors">
                Benefits
              </a>
              <a href="#testimonials" className="text-slate-400 hover:text-slate-100 transition-colors">
                Reviews
              </a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-success-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Financial Management
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 leading-tight">
              Take Control of Your
              <br />
              <span className="gradient-text">Financial Future</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Track expenses, achieve savings goals, and grow your wealth with AI-powered insights. All in one beautiful platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">
                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
              {stats.map((stat, index) => (
                <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="text-3xl md:text-4xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-slate-100 mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-400">
              Powerful features to help you achieve financial freedom
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                hover
                className="p-6 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-semibold text-slate-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Visual */}
            <div className="relative animate-slide-in">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-success-500/20 rounded-3xl blur-3xl" />
              <Card className="relative p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-success-600 rounded-2xl flex items-center justify-center">
                      <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-100">$2,450</div>
                      <div className="text-sm text-slate-400">Total Saved This Month</div>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary-500 to-success-500 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-800/50 rounded-xl">
                      <div className="text-success-400 font-semibold">+23%</div>
                      <div className="text-xs text-slate-500">Savings Rate</div>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-xl">
                      <div className="text-primary-400 font-semibold">$125K</div>
                      <div className="text-xs text-slate-500">Portfolio</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right - Benefits List */}
            <div className="animate-slide-in">
              <h2 className="text-4xl font-bold text-slate-100 mb-6">
                Why Choose FinSight AI?
              </h2>
              <p className="text-xl text-slate-400 mb-8">
                Join thousands of users who have transformed their financial lives
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 animate-slide-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-6 h-6 bg-success-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-success-400" strokeWidth={3} />
                    </div>
                    <span className="text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link to="/register" className="inline-block mt-8">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Start Your Journey
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-slate-100 mb-4">
              Loved by Thousands
            </h2>
            <p className="text-xl text-slate-400">
              See what our users have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                hover
                className="p-6 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warning-400 text-warning-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-success-600 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-100">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-slate-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-success-500/10" />
            <div className="relative z-10 space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-400 text-sm font-medium mb-4">
                <Lock className="w-4 h-4" />
                No credit card required
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
                Ready to Transform Your Finances?
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Join thousands of users who are already achieving their financial goals with FinSight AI
              </p>
              <Link to="/register">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Get Started Free
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-success-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold gradient-text">FinSight AI</span>
              </div>
              <p className="text-sm text-slate-500">
                Smart financial management powered by AI
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-4">Product</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <a href="#" className="block hover:text-slate-100 transition-colors">Features</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Pricing</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Security</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-4">Company</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <a href="#" className="block hover:text-slate-100 transition-colors">About</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Blog</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Careers</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-4">Legal</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <a href="#" className="block hover:text-slate-100 transition-colors">Privacy</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Terms</a>
                <a href="#" className="block hover:text-slate-100 transition-colors">Contact</a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
            © 2024 FinSight AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;