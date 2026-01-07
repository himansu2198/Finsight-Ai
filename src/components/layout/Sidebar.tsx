import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  Target,
  TrendingUp,
  Bot,
  User,
  Sparkles,
} from 'lucide-react';
import clsx from 'clsx';
import { ROUTES } from '@/utils/constants';

const Sidebar: React.FC = () => {
  const navItems = [
    { to: ROUTES.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { to: ROUTES.BUDGET, icon: Wallet, label: 'Budget & Expenses' },
    { to: ROUTES.SAVINGS, icon: Target, label: 'Savings Goals' },
    { to: ROUTES.INVESTMENTS, icon: TrendingUp, label: 'Investments' },
    { to: ROUTES.AI_CHAT, icon: Bot, label: 'AI Assistant', badge: 'AI' },
    { to: ROUTES.PROFILE, icon: User, label: 'Profile' },
  ];

  return (
    <aside className="w-64 glass-card border-r border-slate-800/50 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-success-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-primary-600 to-success-600 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
          </div>
          <div>
            <div className="text-xl font-bold gradient-text">
              FinSight AI
            </div>
            <div className="text-xs text-slate-500">
              Smart Finance
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                
                'flex items-center gap-3 px-4 py-3 rounded-xl relative overflow-hidden group',
                
                'transition-all duration-300 ease-in-out',
                
                isActive
                  ? [
                      
                      'border-l-4 border-pink-500',
                      
                      'bg-pink-500/10',
                      
                      'text-pink-400',
                      
                      'font-semibold',
                      
                      'shadow-[0_0_20px_rgba(236,72,153,0.3)]',
                      
                      'border-r border-r-pink-500/20',
                      
                      'border-t border-t-pink-500/20',
                      'border-b border-b-pink-500/20',
                    ]
                  : [
                      
                      'border-l-4 border-transparent',
                      'text-slate-400',
                      'hover:text-slate-100',
                      'hover:bg-slate-800/50',
                      'hover:border-l-slate-700',
                    ]
              )
            }
          >
            {({ isActive }) => (
              <>
                {/* Active glow background - ANIMATED */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-pink-500/5 to-transparent animate-pulse" />
                )}

                {/* Icon with scale animation */}
                <item.icon 
                  className={clsx(
                    'w-5 h-5 relative z-10 transition-all duration-300',
                    'group-hover:scale-110',
                    isActive && 'drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]'
                  )} 
                />

                {/* Label */}
                <span className="flex-1 relative z-10 transition-all duration-300">
                  {item.label}
                </span>

                {/* Badge with pink theme when active */}
                {item.badge && (
                  <span 
                    className={clsx(
                      'relative z-10 text-xs px-2 py-0.5 rounded-full font-semibold transition-all duration-300',
                      isActive 
                        ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30 animate-pulse' 
                        : 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    )}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Hover glow for inactive items */}
                {!isActive && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-700/20 to-transparent" />
                  </div>
                )}

                {/* Active indicator line (right edge) */}
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-transparent via-pink-500 to-transparent rounded-l-full animate-pulse" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Upgrade Card */}
      <div className="p-4 border-t border-slate-800/50">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-900/20 to-success-900/20 border border-primary-500/20 p-4 group cursor-pointer hover:border-primary-500/40 transition-all duration-300">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-success-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative z-10 space-y-3">
            <div className="text-sm font-semibold text-slate-100">
              Upgrade to Pro
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Unlock advanced AI insights and unlimited analytics
            </p>
            <button className="btn btn-primary btn-sm w-full">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;