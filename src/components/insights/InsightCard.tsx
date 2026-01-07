import React from 'react';
import { X } from 'lucide-react';
import Card from '@/components/common/Card';

export interface InsightCardProps {
  id: string;
  type: 'success' | 'warning' | 'info' | 'danger';
  category: 'spending' | 'saving' | 'investing' | 'budget';
  icon: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
  onDismiss?: (id: string) => void;
}

const InsightCard: React.FC<InsightCardProps> = ({
  id,
  type,
  category,
  icon,
  title,
  description,
  priority,
  timestamp,
  onDismiss,
}) => {
  
  const getTypeColors = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-success-500/5',
          border: 'border-success-500/20 hover:border-success-500/40',
          badge: 'bg-success-500/10 text-success-400',
          text: 'text-success-400',
        };
      case 'warning':
        return {
          bg: 'bg-warning-500/5',
          border: 'border-warning-500/20 hover:border-warning-500/40',
          badge: 'bg-warning-500/10 text-warning-400',
          text: 'text-warning-400',
        };
      case 'danger':
        return {
          bg: 'bg-danger-500/5',
          border: 'border-danger-500/20 hover:border-danger-500/40',
          badge: 'bg-danger-500/10 text-danger-400',
          text: 'text-danger-400',
        };
      case 'info':
      default:
        return {
          bg: 'bg-primary-500/5',
          border: 'border-primary-500/20 hover:border-primary-500/40',
          badge: 'bg-primary-500/10 text-primary-400',
          text: 'text-primary-400',
        };
    }
  };

  
  const getPriorityBadge = () => {
    const badges = {
      high: { text: 'High Priority', color: 'bg-danger-500/10 text-danger-400' },
      medium: { text: 'Medium', color: 'bg-warning-500/10 text-warning-400' },
      low: { text: 'Low', color: 'bg-slate-500/10 text-slate-400' },
    };
    return badges[priority];
  };

  const colors = getTypeColors();
  const priorityBadge = getPriorityBadge();

  return (
    <div
      className={`relative p-5 rounded-xl border transition-all duration-300 hover:scale-[1.02] group animate-slide-in ${colors.bg} ${colors.border}`}
    >
      {/* Dismiss Button */}
      {onDismiss && (
        <button
          onClick={() => onDismiss(id)}
          className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-slate-100 opacity-0 group-hover:opacity-100 transition-all duration-200"
          aria-label="Dismiss insight"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Content */}
      <div className="flex gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 flex items-center justify-center text-2xl bg-slate-800/50 rounded-xl`}>
            {icon}
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0 space-y-2">
          {/* Header with badges */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-slate-100 mb-1 line-clamp-1">
                {title}
              </h4>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Footer */}
          <div className="flex items-center gap-2 pt-1">
            {/* Priority Badge */}
            <span className={`px-2 py-0.5 text-xs font-medium rounded-md ${priorityBadge.color}`}>
              {priorityBadge.text}
            </span>

            {/* Category Badge */}
            <span className={`px-2 py-0.5 text-xs font-medium rounded-md ${colors.badge} capitalize`}>
              {category}
            </span>

            {/* Timestamp */}
            <span className="text-xs text-slate-500 ml-auto">
              {getRelativeTime(timestamp)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};


function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString();
}

export default InsightCard;