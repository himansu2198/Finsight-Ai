import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';
import type { EmptyStateProps } from '@/types';

const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Inbox,
  title = 'No data found',
  description = 'Get started by creating your first item',
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      {/* Icon Container with Glow */}
      <div className="relative mb-6">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-success-500/20 rounded-full blur-2xl" />
        
        {/* Icon */}
        <div className="relative w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center border border-slate-800 shadow-xl">
          <Icon className="w-12 h-12 text-slate-400" strokeWidth={1.5} />
        </div>
      </div>

      {/* Text Content */}
      <div className="space-y-2 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 tracking-tight">
          {title}
        </h3>
        <p className="text-slate-400 max-w-md text-balance">
          {description}
        </p>
      </div>

      {/* Action Button */}
      {actionLabel && onAction && (
        <Button 
          variant="primary" 
          onClick={onAction}
          className="animate-slide-up"
        >
          {actionLabel}
        </Button>
      )}

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-success-500/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default EmptyState;