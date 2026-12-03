import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="glass-card p-6 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-white/10 rounded w-24"></div>
          <div className="h-8 bg-white/10 rounded w-32"></div>
          <div className="h-3 bg-white/10 rounded w-20"></div>
        </div>
        <div className="w-12 h-12 bg-white/10 rounded-xl"></div>
      </div>
    </div>
  );
};

export const SkeletonTable: React.FC = () => {
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-6 space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4 animate-pulse">
            <div className="w-10 h-10 bg-white/10 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-white/10 rounded w-1/4"></div>
              <div className="h-3 bg-white/10 rounded w-1/3"></div>
            </div>
            <div className="h-8 bg-white/10 rounded w-20"></div>
          </div>
        ))}
      </div>
    </div>
  );
};
