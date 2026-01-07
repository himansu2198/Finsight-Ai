import React from 'react';
import clsx from 'clsx';

interface LoadingSkeletonProps {
  count?: number;
  className?: string;
  height?: string;
  width?: string;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  count = 1,
  className = '',
  height,
  width,
}) => {
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <div
          key={index}
          className={clsx(
            'skeleton relative overflow-hidden',
            className
          )}
          style={{ height, width }}
        >
          {/* Shimmer Effect */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite]">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
          </div>
        </div>
      ))}
    </>
  );
};


export const CardSkeleton: React.FC = () => (
  <div className="glass-card p-6 space-y-4 animate-fade-in">
    <LoadingSkeleton className="h-6 w-32 rounded-lg" />
    <LoadingSkeleton className="h-24 w-full rounded-xl" />
    <div className="flex gap-2">
      <LoadingSkeleton className="h-4 w-20 rounded" />
      <LoadingSkeleton className="h-4 w-20 rounded" />
      <LoadingSkeleton className="h-4 w-20 rounded" />
    </div>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="space-y-4 animate-fade-in">
    {[...Array(rows)].map((_, index) => (
      <div key={index} className="flex items-center gap-4">
        <LoadingSkeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <LoadingSkeleton className="h-4 w-3/4 rounded" />
          <LoadingSkeleton className="h-3 w-1/2 rounded" />
        </div>
        <LoadingSkeleton className="h-8 w-24 rounded-lg" />
      </div>
    ))}
  </div>
);

export const ChartSkeleton: React.FC = () => (
  <div className="glass-card p-6 animate-fade-in">
    <LoadingSkeleton className="h-6 w-40 rounded-lg mb-6" />
    <div className="space-y-3">
      <div className="flex items-end gap-2 h-64">
        {[...Array(7)].map((_, i) => (
          <LoadingSkeleton
            key={i}
            className="flex-1 rounded-t-lg"
            height={`${Math.random() * 60 + 40}%`}
          />
        ))}
      </div>
    </div>
    <div className="flex justify-center gap-4 mt-4">
      <LoadingSkeleton className="h-3 w-20 rounded" />
      <LoadingSkeleton className="h-3 w-20 rounded" />
      <LoadingSkeleton className="h-3 w-20 rounded" />
    </div>
  </div>
);

export const StatCardSkeleton: React.FC = () => (
  <div className="glass-card p-6 space-y-4 animate-fade-in">
    <div className="flex items-center justify-between">
      <LoadingSkeleton className="h-12 w-12 rounded-xl" />
      <LoadingSkeleton className="h-6 w-16 rounded" />
    </div>
    <div className="space-y-2">
      <LoadingSkeleton className="h-4 w-24 rounded" />
      <LoadingSkeleton className="h-8 w-32 rounded-lg" />
    </div>
  </div>
);


const shimmerStyles = `
  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`;


if (typeof document !== 'undefined') {
  const styleId = 'shimmer-keyframes';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = shimmerStyles;
    document.head.appendChild(style);
  }
}

export default LoadingSkeleton;