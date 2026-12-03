import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
  icon: LucideIcon;
}

export const KPICard: React.FC<KPICardProps> = ({ label, value, change, trend, icon: Icon }) => {
  return (
    <div className="glass-card-hover p-6 animate-slide-up">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p className="text-3xl font-bold mb-2">{value}</p>
          <div className="flex items-center gap-1">
            <span
              className={`text-sm font-medium ${
                trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {trend === 'up' ? '↑' : '↓'} {Math.abs(change)}%
            </span>
            <span className="text-xs text-gray-500">vs last month</span>
          </div>
        </div>
        <div className="p-3 bg-primary-500/10 rounded-xl">
          <Icon className="w-6 h-6 text-primary-400" />
        </div>
      </div>
    </div>
  );
};
