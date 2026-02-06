import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ArrowUpRight, ArrowDownRight, Activity, Wallet, Target, AlertCircle, RefreshCw } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from "../context/AppContext";
import { motion } from "motion/react";
import { dashboardService, DashboardStats, CashFlowDataPoint, RecentActivity } from "../lib/dashboard.service";

const StatCard = ({ title, value, change, trend, icon: Icon }: any) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-indigo-50 rounded-full text-indigo-600">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          </div>
        </div>
        <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend === 'up' ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
          {change}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const { currentUser, household } = useApp();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [cashFlowData, setCashFlowData] = useState<CashFlowDataPoint[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const loadDashboardData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [statsData, cashFlow, activities] = await Promise.all([
        dashboardService.getDashboardStats('30d'),
        dashboardService.getCashFlowData('90d'),
        dashboardService.getRecentActivity(5),
      ]);
      setStats(statsData);
      setCashFlowData(cashFlow);
      setRecentActivities(activities);
      setLastUpdated(new Date());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard data';
      setError(errorMessage);
      console.error('Dashboard data loading error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'excellent': return 'text-emerald-600';
      case 'good': return 'text-indigo-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-rose-600';
      default: return 'text-slate-600';
    }
  };

  if (isLoading && !stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <Card className="border-rose-200 bg-rose-50">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-rose-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-rose-900 mb-2">Error Loading Dashboard</h3>
            <p className="text-rose-700 mb-4">{error}</p>
            <button
              onClick={loadDashboardData}
              className="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700"
            >
              Try Again
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Good Morning, {currentUser?.first_name || currentUser?.name}
          </h1>
          <p className="text-slate-500 mt-1">Here's what's happening with {household?.name || 'your household'} finances today.</p>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
               Last updated: {lastUpdated.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </Badge>
            <button
              onClick={loadDashboardData}
              disabled={isLoading}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
              title="Refresh data"
            >
              <RefreshCw className={`h-5 w-5 text-slate-600 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Net Worth" 
          value={formatCurrency(stats.net_worth.total)} 
          change={`${stats.net_worth.change_percentage > 0 ? '+' : ''}${stats.net_worth.change_percentage}%`} 
          trend={stats.net_worth.trend} 
          icon={Wallet} 
        />
        <StatCard 
          title="Monthly Spending" 
          value={formatCurrency(stats.monthly_spending.total)} 
          change={`${stats.monthly_spending.change_percentage > 0 ? '+' : ''}${stats.monthly_spending.change_percentage}%`} 
          trend={stats.monthly_spending.trend} 
          icon={Activity} 
        />
        <StatCard 
          title="Active Goals" 
          value={stats.goals.active_count.toString()} 
          change={`${stats.goals.on_track_count} On Track`} 
          trend="up" 
          icon={Target} 
        />
        <StatCard 
          title="Financial Health" 
          value={stats.financial_health.score.toString()} 
          change={stats.financial_health.rating.charAt(0).toUpperCase() + stats.financial_health.rating.slice(1)} 
          trend={stats.financial_health.score >= 70 ? 'up' : 'down'} 
          icon={AlertCircle} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Cash Flow Trend</CardTitle>
            <CardDescription>Income vs Expenses over the last 3 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {cashFlowData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cashFlowData}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value >= 1000 ? (value/1000).toFixed(1) + 'k' : value}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#1e293b' }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                    <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">
                  No cash flow data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Pressure Index / Health Widget */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Financial Health</CardTitle>
            <CardDescription>Your household stability score</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center py-6">
             <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Simple concentric circles simulation */}
                <div className="absolute inset-0 rounded-full border-8 border-slate-100"></div>
                <motion.div 
                  initial={{ rotate: -90 }}
                  animate={{ rotate: -90 + (stats.financial_health.score * 3.6 * 0.75) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`absolute inset-0 rounded-full border-8 border-transparent ${stats.financial_health.score >= 80 ? 'border-t-emerald-500 border-r-emerald-500' : stats.financial_health.score >= 60 ? 'border-t-indigo-500 border-r-indigo-500' : stats.financial_health.score >= 40 ? 'border-t-yellow-500 border-r-yellow-500' : 'border-t-rose-500 border-r-rose-500'} transform`}
                ></motion.div>
                <div className="text-center">
                    <span className="text-4xl font-bold text-slate-900">{stats.financial_health.score}</span>
                    <p className={`text-sm font-medium uppercase tracking-wider mt-1 ${getRatingColor(stats.financial_health.rating)}`}>
                      {stats.financial_health.rating}
                    </p>
                </div>
             </div>
             <div className="mt-8 space-y-3 w-full">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Liquidity</span>
                    <span className="font-medium text-emerald-600">{stats.financial_health.liquidity_percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${stats.financial_health.liquidity_percentage}%` }}></div>
                </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Debt Ratio</span>
                    <span className={`font-medium ${stats.financial_health.debt_ratio_percentage > 50 ? 'text-rose-600' : 'text-indigo-600'}`}>
                      {stats.financial_health.debt_ratio_percentage}%
                    </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${stats.financial_health.debt_ratio_percentage > 50 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${stats.financial_health.debt_ratio_percentage}%` }}></div>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
              <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                  {recentActivities.length > 0 ? (
                    <div className="space-y-6">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${activity.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                                        {activity.type === 'income' ? <ArrowDownRight className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                                        <p className="text-xs text-slate-500">{formatDate(activity.date)}</p>
                                    </div>
                                </div>
                                <span className={`font-medium ${activity.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                                  {activity.type === 'income' ? '+' : ''}{formatCurrency(Math.abs(activity.amount))}
                                </span>
                            </div>
                        ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-32 text-slate-400">
                      No recent activity
                    </div>
                  )}
              </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <CardTitle>Goals Summary</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                          <div>
                              <p className="text-sm text-emerald-700">On Track</p>
                              <p className="text-2xl font-bold text-emerald-900">{stats.goals.on_track_count}</p>
                          </div>
                          <Target className="h-8 w-8 text-emerald-600" />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                          <div>
                              <p className="text-sm text-yellow-700">At Risk</p>
                              <p className="text-2xl font-bold text-yellow-900">{stats.goals.at_risk_count}</p>
                          </div>
                          <AlertCircle className="h-8 w-8 text-yellow-600" />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                          <div>
                              <p className="text-sm text-indigo-700">Total Active</p>
                              <p className="text-2xl font-bold text-indigo-900">{stats.goals.active_count}</p>
                          </div>
                          <Activity className="h-8 w-8 text-indigo-600" />
                      </div>
                  </div>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
