import React from 'react';
import clsx from 'clsx';
import type { CardProps } from '@/types';

const Card: React.FC<CardProps> = ({ 
  children, 
  hover = false, 
  className,
  onClick,
  ...props 
}) => {
  return (
    <div
      className={clsx(
        'card',
        hover && 'card-hover group cursor-pointer transition-all duration-300',
        hover && 'hover:shadow-2xl hover:shadow-primary-500/10',
        hover && 'hover:scale-[1.02] hover:-translate-y-1',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {/* Glow effect on hover */}
      {hover && (
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/0 via-primary-500/5 to-success-500/0" />
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Card;