import React, { useEffect } from 'react';
import { X, CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';
import clsx from 'clsx';
import type { ToastProps } from '@/types';

const Toast: React.FC<ToastProps> = ({
  id,
  type = 'info',
  message,
  duration = 3000,
  onClose,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, id, onClose]);

  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info,
  };

  const styles = {
    success: 'bg-success-500/10 border-success-500/30 text-success-400',
    error: 'bg-danger-500/10 border-danger-500/30 text-danger-400',
    warning: 'bg-warning-500/10 border-warning-500/30 text-warning-400',
    info: 'bg-primary-500/10 border-primary-500/30 text-primary-400',
  };

  const glowStyles = {
    success: 'shadow-success-500/20',
    error: 'shadow-danger-500/20',
    warning: 'shadow-warning-500/20',
    info: 'shadow-primary-500/20',
  };

  const Icon = icons[type];

  return (
    <div
      className={clsx(
        'flex items-center gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl',
        'animate-slide-in transition-all duration-300',
        'hover:scale-105 cursor-pointer',
        styles[type],
        glowStyles[type]
      )}
      onClick={() => onClose(id)}
      role="alert"
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        <Icon className="w-5 h-5" />
      </div>

      {/* Message */}
      <p className="flex-1 text-sm font-medium text-slate-100">
        {message}
      </p>

      {/* Close Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose(id);
        }}
        className="flex-shrink-0 p-1 hover:bg-slate-800/50 rounded-lg transition-colors duration-200"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress Bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800 rounded-b-xl overflow-hidden">
          <div
            className={clsx(
              'h-full transition-all ease-linear',
              type === 'success' && 'bg-success-500',
              type === 'error' && 'bg-danger-500',
              type === 'warning' && 'bg-warning-500',
              type === 'info' && 'bg-primary-500'
            )}
            style={{
              animation: `shrink ${duration}ms linear`,
            }}
          />
        </div>
      )}
    </div>
  );
};


interface ToastContainerProps {
  toasts: Array<{
    id: string | number;
    type?: 'info' | 'success' | 'warning' | 'error';
    message: string;
    duration?: number;
  }>;
  onClose: (id: string | number) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast {...toast} onClose={onClose} />
        </div>
      ))}
    </div>
  );
};


const progressBarStyles = `
  @keyframes shrink {
    from {
      width: 100%;
    }
    to {
      width: 0%;
    }
  }
`;


if (typeof document !== 'undefined') {
  const styleId = 'toast-progress-animation';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = progressBarStyles;
    document.head.appendChild(style);
  }
}

export default Toast;