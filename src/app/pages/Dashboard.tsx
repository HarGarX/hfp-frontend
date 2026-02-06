import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ArrowUpRight, ArrowDownRight, Activity, Wallet, Target, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from "../context/AppContext";
import { motion } from "motion/react";

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
];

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

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Good Morning, {currentUser?.name}
          </h1>
          <p className="text-slate-500 mt-1">Here's what's happening with {household?.name} finances today.</p>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
               Last updated: Just now
            </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Net Worth" value="$142,500" change="+2.5%" trend="up" icon={Wallet} />
        <StatCard title="Monthly Spending" value="$3,240" change="+12%" trend="down" icon={Activity} />
        <StatCard title="Active Goals" value="4" change="On Track" trend="up" icon={Target} />
        <StatCard title="Pressure Index" value="Low" change="Healthy" trend="up" icon={AlertCircle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Cash Flow Trend</CardTitle>
            <CardDescription>Income vs Expenses over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#1e293b' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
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
                  animate={{ rotate: 45 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full border-8 border-transparent border-t-emerald-500 border-r-emerald-500 transform rotate-45"
                ></motion.div>
                <div className="text-center">
                    <span className="text-4xl font-bold text-slate-900">85</span>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">Excellent</p>
                </div>
             </div>
             <div className="mt-8 space-y-3 w-full">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Liquidity</span>
                    <span className="font-medium text-emerald-600">High</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Debt Ratio</span>
                    <span className="font-medium text-indigo-600">Healthy</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '30%' }}></div>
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
                  <div className="space-y-6">
                      {[
                          { title: "Grocery Store", date: "Today, 10:23 AM", amount: "-$124.50", type: "expense" },
                          { title: "Salary Deposit", date: "Yesterday", amount: "+$4,250.00", type: "income" },
                          { title: "Electric Bill", date: "Yesterday", amount: "-$85.20", type: "expense" },
                          { title: "Investment Div", date: "Feb 12", amount: "+$120.40", type: "income" },
                      ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${item.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                                      {item.type === 'income' ? <ArrowDownRight className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                                  </div>
                                  <div>
                                      <p className="text-sm font-medium text-slate-900">{item.title}</p>
                                      <p className="text-xs text-slate-500">{item.date}</p>
                                  </div>
                              </div>
                              <span className={`font-medium ${item.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>{item.amount}</span>
                          </div>
                      ))}
                  </div>
              </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <CardTitle>Goals Progress</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="space-y-6">
                      {[
                          { title: "Emergency Fund", current: 8500, target: 10000, color: "bg-emerald-500" },
                          { title: "Family Vacation", current: 2400, target: 5000, color: "bg-blue-500" },
                          { title: "New Car", current: 15000, target: 35000, color: "bg-indigo-500" },
                      ].map((goal, i) => (
                          <div key={i}>
                              <div className="flex justify-between text-sm mb-2">
                                  <span className="font-medium text-slate-700">{goal.title}</span>
                                  <span className="text-slate-500">${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</span>
                              </div>
                              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                  <div className={`h-full rounded-full ${goal.color}`} style={{ width: `${(goal.current / goal.target) * 100}%` }}></div>
                              </div>
                          </div>
                      ))}
                  </div>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
