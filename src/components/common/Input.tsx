import React, { forwardRef } from 'react';
import clsx from 'clsx';
import type { InputProps } from '@/types';

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-sm font-medium text-slate-300 transition-colors duration-200">
            {label}
          </label>
        )}
        
        <div className="relative group">
          {/* Left Icon */}
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-primary-400 transition-colors duration-200">
              {leftIcon}
            </div>
          )}

          {/* Input Field */}
          <input
            ref={ref}
            className={clsx(
              'input',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              error && 'input-error border-danger-500 focus:ring-danger-500',
              !error && 'focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500',
              'transition-all duration-200',
              'placeholder:text-slate-600',
              className
            )}
            {...props}
          />

          {/* Right Icon */}
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 group-focus-within:text-primary-400 transition-colors duration-200 z-10">
              {rightIcon}
            </div>
          )}

          {/* Focus Ring Animation */}
          <div className={clsx(
            'absolute inset-0 rounded-xl pointer-events-none',
            'opacity-0 group-focus-within:opacity-100',
            'transition-opacity duration-300',
            error ? 'ring-2 ring-danger-500/20' : 'ring-2 ring-primary-500/20'
          )} />
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-sm text-danger-400 animate-slide-in flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}

        {/* Helper Text */}
        {helperText && !error && (
          <p className="text-sm text-slate-500">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;