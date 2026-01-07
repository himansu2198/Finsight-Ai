import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  description = 'An error occurred while loading the data. Please try again.',
  actionLabel = 'Try Again',
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      {/* Error Icon with Animation */}
      <div className="relative mb-6">
        {/* Pulse Effect */}
        <div className="absolute inset-0 bg-danger-500/20 rounded-full blur-2xl animate-pulse" />
        
        {/* Icon Container */}
        <div className="relative w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center border border-danger-500/30 shadow-xl">
          <AlertCircle className="w-12 h-12 text-danger-400 animate-pulse" strokeWidth={1.5} />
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
      {onAction && (
        <Button
          variant="danger"
          onClick={onAction}
          leftIcon={<RefreshCw className="w-4 h-4" />}
          className="animate-slide-up"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default ErrorState;