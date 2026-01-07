import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  TrendingUp,
  TrendingDown,
  Target,
  Wallet,
  LayoutDashboard,
  User,
  MessageSquare,
  BarChart3,
  X,
} from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'transaction' | 'category' | 'goal' | 'page';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  amount?: string;
  path: string;
}

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  query: string;
  results: SearchResult[];
}

const SearchDropdown: React.FC<SearchDropdownProps> = ({
  isOpen,
  onClose,
  query,
  results,
}) => {
  const navigate = useNavigate();

  const handleResultClick = (path: string) => {
    navigate(path);
    onClose();
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'transaction':
        return 'Transaction';
      case 'category':
        return 'Budget Category';
      case 'goal':
        return 'Savings Goal';
      case 'page':
        return 'Page';
      default:
        return '';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'transaction':
        return 'bg-primary-500/10 text-primary-400 border-primary-500/20';
      case 'category':
        return 'bg-success-500/10 text-success-400 border-success-500/20';
      case 'goal':
        return 'bg-warning-500/10 text-warning-400 border-warning-500/20';
      case 'page':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      {/* Dropdown */}
      <div className="absolute left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 animate-slide-up overflow-hidden max-w-2xl">
        {results.length === 0 ? (
          
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-400 text-sm text-center">
              {query ? `No results found for "${query}"` : 'Start typing to search...'}
            </p>
            <p className="text-slate-500 text-xs text-center mt-2">
              Try searching for transactions, categories, goals, or pages
            </p>
          </div>
        ) : (
          
          <div className="max-h-96 overflow-y-auto">
            <div className="p-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-sm text-slate-400">
                {results.length} {results.length === 1 ? 'result' : 'results'} found
              </span>
              <button
                onClick={onClose}
                className="p-1 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="divide-y divide-slate-800">
              {results.map((result) => (
                <button
                  key={result.id}
                  onClick={() => handleResultClick(result.path)}
                  className="w-full p-4 hover:bg-slate-800/50 transition-colors text-left flex items-center gap-4 group"
                >
                  {/* Icon */}
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-slate-700 transition-colors flex-shrink-0">
                    {result.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-slate-100 truncate">
                        {result.title}
                      </h4>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getTypeBadgeColor(
                          result.type
                        )}`}
                      >
                        {getTypeLabel(result.type)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 truncate">{result.subtitle}</p>
                  </div>

                  {/* Amount (if applicable) */}
                  {result.amount && (
                    <div className="text-sm font-semibold text-slate-100 flex-shrink-0">
                      {result.amount}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchDropdown;