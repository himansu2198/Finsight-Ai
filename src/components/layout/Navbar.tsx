import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  Search,
  Moon,
  Sun,
  User,
  LogOut,
  Settings,
  TrendingUp,
  TrendingDown,
  Target,
  Wallet,
  LayoutDashboard,
  MessageSquare,
  BarChart3,
} from 'lucide-react';
import { getInitials } from '@/utils/formatters';
import { useTheme } from '@/hooks/useTheme';
import NotificationsDropdown from '@/components/layout/NotificationsDropdown';
import SearchDropdown from '@/components/layout/SearchDropdown';


const SEARCHABLE_ITEMS = [
  
  {
    id: 'trans-1',
    type: 'transaction' as const,
    title: 'Netflix Subscription',
    subtitle: 'Entertainment • Dec 25, 2025',
    icon: <TrendingDown className="w-5 h-5 text-danger-400" />,
    amount: '-₹649',
    path: '/budget',
    keywords: ['netflix', 'subscription', 'entertainment'],
  },
  {
    id: 'trans-2',
    type: 'transaction' as const,
    title: 'Salary Deposit',
    subtitle: 'Income • Jan 1, 2026',
    icon: <TrendingUp className="w-5 h-5 text-success-400" />,
    amount: '+₹85,000',
    path: '/budget',
    keywords: ['salary', 'income', 'deposit'],
  },
  {
    id: 'trans-3',
    type: 'transaction' as const,
    title: 'Big Bazaar',
    subtitle: 'Groceries • Jan 5, 2026',
    icon: <TrendingDown className="w-5 h-5 text-danger-400" />,
    amount: '-₹1,250',
    path: '/budget',
    keywords: ['grocery', 'groceries', 'food', 'bazaar', 'shopping'],
  },
  {
    id: 'trans-4',
    type: 'transaction' as const,
    title: 'Petrol - Shell',
    subtitle: 'Transport • Jan 6, 2026',
    icon: <TrendingDown className="w-5 h-5 text-danger-400" />,
    amount: '-₹2,500',
    path: '/budget',
    keywords: ['petrol', 'fuel', 'transport', 'shell', 'gas'],
  },

  
  {
    id: 'cat-1',
    type: 'category' as const,
    title: 'Food & Dining',
    subtitle: 'Budget Category',
    icon: <Wallet className="w-5 h-5 text-success-400" />,
    amount: '₹12,500',
    path: '/budget',
    keywords: ['food', 'dining', 'restaurant', 'groceries'],
  },
  {
    id: 'cat-2',
    type: 'category' as const,
    title: 'Transportation',
    subtitle: 'Budget Category',
    icon: <Wallet className="w-5 h-5 text-success-400" />,
    amount: '₹8,500',
    path: '/budget',
    keywords: ['transport', 'transportation', 'petrol', 'uber', 'ola'],
  },
  {
    id: 'cat-3',
    type: 'category' as const,
    title: 'Entertainment',
    subtitle: 'Budget Category',
    icon: <Wallet className="w-5 h-5 text-success-400" />,
    amount: '₹6,200',
    path: '/budget',
    keywords: ['entertainment', 'movies', 'netflix', 'fun'],
  },

  
  {
    id: 'goal-1',
    type: 'goal' as const,
    title: 'Emergency Fund',
    subtitle: 'Savings Goal • 75% complete',
    icon: <Target className="w-5 h-5 text-warning-400" />,
    amount: '₹75,000',
    path: '/savings',
    keywords: ['emergency', 'fund', 'savings', 'goal'],
  },
  {
    id: 'goal-2',
    type: 'goal' as const,
    title: 'Vacation',
    subtitle: 'Savings Goal • 64% complete',
    icon: <Target className="w-5 h-5 text-warning-400" />,
    amount: '₹32,000',
    path: '/savings',
    keywords: ['vacation', 'holiday', 'trip', 'travel'],
  },
  {
    id: 'goal-3',
    type: 'goal' as const,
    title: 'New Car',
    subtitle: 'Savings Goal • 40% complete',
    icon: <Target className="w-5 h-5 text-warning-400" />,
    amount: '₹2,00,000',
    path: '/savings',
    keywords: ['car', 'vehicle', 'automobile'],
  },

  
  {
    id: 'page-1',
    type: 'page' as const,
    title: 'Dashboard',
    subtitle: 'Financial Overview',
    icon: <LayoutDashboard className="w-5 h-5 text-purple-400" />,
    path: '/dashboard',
    keywords: ['dashboard', 'home', 'overview'],
  },
  {
    id: 'page-2',
    type: 'page' as const,
    title: 'Budget & Expenses',
    subtitle: 'Track your spending',
    icon: <BarChart3 className="w-5 h-5 text-purple-400" />,
    path: '/budget',
    keywords: ['budget', 'expenses', 'spending', 'transactions'],
  },
  {
    id: 'page-3',
    type: 'page' as const,
    title: 'Savings Goals',
    subtitle: 'Manage your goals',
    icon: <Target className="w-5 h-5 text-purple-400" />,
    path: '/savings',
    keywords: ['savings', 'goals', 'targets'],
  },
  {
    id: 'page-4',
    type: 'page' as const,
    title: 'Investments',
    subtitle: 'Portfolio tracking',
    icon: <TrendingUp className="w-5 h-5 text-purple-400" />,
    path: '/investments',
    keywords: ['investments', 'portfolio', 'stocks', 'crypto'],
  },
  {
    id: 'page-5',
    type: 'page' as const,
    title: 'AI Assistant',
    subtitle: 'Chat with AI',
    icon: <MessageSquare className="w-5 h-5 text-purple-400" />,
    path: '/ai-chat',
    keywords: ['ai', 'assistant', 'chat', 'help'],
  },
  {
    id: 'page-6',
    type: 'page' as const,
    title: 'Profile',
    subtitle: 'Account settings',
    icon: <User className="w-5 h-5 text-purple-400" />,
    path: '/profile',
    keywords: ['profile', 'settings', 'account'],
  },
];

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof SEARCHABLE_ITEMS>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'warning' as const,
      title: 'Budget Alert',
      message: 'You have exceeded your food budget by ₹250',
      time: '5 minutes ago',
      read: false,
    },
    {
      id: '2',
      type: 'success' as const,
      title: 'Goal Reached',
      message: 'Congratulations! You reached your Emergency Fund goal',
      time: '1 hour ago',
      read: false,
    },
    {
      id: '3',
      type: 'info' as const,
      title: 'AI Insight',
      message: 'Your savings rate increased by 15% this month',
      time: '3 hours ago',
      read: true,
    },
  ]);

  const user = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
  };

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      setShowSearch(false);
      return;
    }

    
    const filtered = SEARCHABLE_ITEMS.filter((item) => {
      const lowerQuery = query.toLowerCase();
      return (
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle.toLowerCase().includes(lowerQuery) ||
        item.keywords.some((keyword) => keyword.includes(lowerQuery))
      );
    }).slice(0, 8); 

    setSearchResults(filtered);
    setShowSearch(true);
  };

  const handleSearchFocus = () => {
    if (searchQuery.trim().length > 0) {
      setShowSearch(true);
    }
  };

  const handleCloseSearch = () => {
    setShowSearch(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleLogout = () => {
    localStorage.removeItem('finsight_auth_token');
    window.location.href = '/login';
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 glass-card border-b border-slate-800/50 backdrop-blur-xl">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Search Bar */}
        <div ref={searchRef} className="flex-1 max-w-2xl relative">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-primary-400 transition-colors duration-200" />
            <input
              type="text"
              placeholder="Search transactions, budgets, goals..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200"
            />
          </div>

          {/* Search Dropdown */}
          <SearchDropdown
            isOpen={showSearch}
            onClose={handleCloseSearch}
            query={searchQuery}
            results={searchResults}
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 ml-6">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 hover:bg-slate-800 rounded-xl transition-all duration-200 text-slate-400 hover:text-slate-100 group"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            ) : (
              <Moon className="w-5 h-5 group-hover:-rotate-90 transition-transform duration-300" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 hover:bg-slate-800 rounded-xl transition-all duration-200 text-slate-400 hover:text-slate-100 group"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-5 h-5 bg-danger-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                  {unreadCount}
                </span>
              )}
            </button>

            <NotificationsDropdown
              isOpen={showNotifications}
              onClose={() => setShowNotifications(false)}
              notifications={notifications}
              onMarkAsRead={handleMarkAsRead}
              onMarkAllAsRead={handleMarkAllAsRead}
              onDelete={handleDeleteNotification}
              onClearAll={handleClearAll}
            />
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-3 py-2 transition-all duration-200 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-success-500 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                <div className="relative w-9 h-9 bg-gradient-to-br from-primary-600 to-success-600 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-lg">
                  {getInitials(`${user.firstName} ${user.lastName}`)}
                </div>
              </div>
              <div className="text-left hidden lg:block">
                <div className="text-sm font-medium text-slate-100">
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-xs text-slate-500">{user.email}</div>
              </div>
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 animate-scale-in">
                  <div className="px-4 py-3 border-b border-slate-800">
                    <div className="text-sm font-medium text-slate-100">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>

                  <div className="py-2">
                    <a
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-2 hover:bg-slate-800/50 transition-colors duration-200 text-slate-300 hover:text-slate-100"
                    >
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </a>
                    <a
                      href="/profile#settings"
                      className="flex items-center gap-3 px-4 py-2 hover:bg-slate-800/50 transition-colors duration-200 text-slate-300 hover:text-slate-100"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </a>
                  </div>

                  <div className="border-t border-slate-800 pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-danger-500/10 transition-colors duration-200 text-danger-400"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;