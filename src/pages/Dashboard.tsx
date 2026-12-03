import React, { useEffect, useState } from 'react';
import { KPICard } from '../components/KPICard';
import { SkeletonCard } from '../components/Skeleton';
import { DollarSign, Users, Target, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../services/api';
import type { Activity } from '../types';
import { formatDistanceToNow } from 'date-fns';

const revenueData = [
  { name: 'Jan', revenue: 45000, deals: 12 },
  { name: 'Feb', revenue: 52000, deals: 15 },
  { name: 'Mar', revenue: 48000, deals: 13 },
  { name: 'Apr', revenue: 61000, deals: 18 },
  { name: 'May', revenue: 55000, deals: 16 },
  { name: 'Jun', revenue: 67000, deals: 21 },
];

const leadsData = [
  { name: 'Mon', new: 12, qualified: 8 },
  { name: 'Tue', new: 19, qualified: 12 },
  { name: 'Wed', new: 15, qualified: 10 },
  { name: 'Thu', new: 22, qualified: 15 },
  { name: 'Fri', new: 18, qualified: 13 },
  { name: 'Sat', new: 8, qualified: 5 },
  { name: 'Sun', new: 5, qualified: 3 },
];

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await api.getActivities();
        setActivities(data);
      } catch (error) {
        console.error('Error fetching activities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            Download Report
          </button>
          <button className="btn-primary">
            + New Deal
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <KPICard
              label="Total Revenue"
              value="$328,500"
              change={12.5}
              trend="up"
              icon={DollarSign}
            />
            <KPICard
              label="Active Leads"
              value="156"
              change={8.2}
              trend="up"
              icon={Users}
            />
            <KPICard
              label="Deals Closed"
              value="42"
              change={3.1}
              trend="down"
              icon={Target}
            />
            <KPICard
              label="Conversion Rate"
              value="24.8%"
              change={5.4}
              trend="up"
              icon={TrendingUp}
            />
          </>
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold">Revenue Overview</h2>
              <p className="text-sm text-gray-400 mt-1">Monthly performance</p>
            </div>
            <select className="glass-card px-3 py-2 text-sm">
              <option >Last 6 months</option>
              <option >Last year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0072ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0072ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  backdropFilter: 'blur(10px)',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#0072ff"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Leads Chart */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold">Lead Generation</h2>
              <p className="text-sm text-gray-400 mt-1">Weekly breakdown</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={leadsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  backdropFilter: 'blur(10px)',
                }}
              />
              <Bar dataKey="new" fill="#0072ff" radius={[8, 8, 0, 0]} />
              <Bar dataKey="qualified" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2 glass-card p-6 animate-slide-up">
          <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 hover:bg-white/5 rounded-lg transition-colors">
                <div className="p-2 bg-primary-500/10 rounded-lg">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{' '}
                    <span className="text-gray-400">{activity.action}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-neon-purple rounded-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-bold">AI Insights</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-br from-primary-500/10 to-neon-purple/10 border border-primary-500/20 rounded-lg">
              <p className="text-sm font-medium mb-2">🎯 High Priority</p>
              <p className="text-sm text-gray-300">
                3 deals worth $420K are closing this week. Focus on Enterprise Software License.
              </p>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm font-medium mb-2">📊 Trend Alert</p>
              <p className="text-sm text-gray-300">
                Lead quality from LinkedIn increased by 35% this month.
              </p>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm font-medium mb-2">⚡ Quick Win</p>
              <p className="text-sm text-gray-300">
                5 qualified leads haven't been contacted in 48+ hours.
              </p>
              <button className="mt-3 text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
                View leads <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
