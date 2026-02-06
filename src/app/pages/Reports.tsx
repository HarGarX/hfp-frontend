import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { FileText, Download, Calendar, TrendingUp, TrendingDown, DollarSign, PieChart } from "lucide-react";
import { BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const expenseByCategory = [
  { name: 'Housing', value: 2100, color: '#6366f1' },
  { name: 'Food', value: 850, color: '#10b981' },
  { name: 'Transport', value: 450, color: '#f59e0b' },
  { name: 'Entertainment', value: 300, color: '#8b5cf6' },
  { name: 'Utilities', value: 280, color: '#ef4444' },
];

const monthlyTrend = [
  { month: 'Aug', income: 5200, expenses: 4100 },
  { month: 'Sep', income: 5200, expenses: 3900 },
  { month: 'Oct', income: 5400, expenses: 4200 },
  { month: 'Nov', income: 5200, expenses: 3800 },
  { month: 'Dec', income: 6500, expenses: 4500 },
  { month: 'Jan', income: 5200, expenses: 3980 },
];

const ReportCard = ({ title, description, date, status }: any) => (
  <Card className="hover:shadow-md transition-shadow cursor-pointer">
    <CardContent className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500 mt-1">{description}</p>
          </div>
        </div>
        <Badge variant={status === 'ready' ? 'success' : 'outline'}>
          {status === 'ready' ? 'Ready' : 'Generating'}
        </Badge>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-500 flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          {date}
        </span>
        {status === 'ready' && (
          <Button variant="ghost" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Download
          </Button>
        )}
      </div>
    </CardContent>
  </Card>
);

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedReport, setSelectedReport] = useState('overview');

  const savedReports = [
    { id: 1, title: 'January 2026 Summary', description: 'Monthly financial overview', date: 'Feb 1, 2026', status: 'ready' },
    { id: 2, title: 'Q4 2025 Tax Report', description: 'Quarterly tax summary', date: 'Jan 5, 2026', status: 'ready' },
    { id: 3, title: '2025 Annual Report', description: 'Full year analysis', date: 'Jan 1, 2026', status: 'ready' },
  ];

  const netWorth = monthlyTrend[monthlyTrend.length - 1].income - monthlyTrend[monthlyTrend.length - 1].expenses;
  const savingsRate = ((netWorth / monthlyTrend[monthlyTrend.length - 1].income) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="text-slate-500 mt-1">Comprehensive financial insights and reports.</p>
        </div>
        <Button className="gap-2">
          <FileText className="h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-500 font-medium">Net Worth</p>
              <TrendingUp className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">$142,500</h3>
            <p className="text-xs text-emerald-600 mt-1">+12.5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-500 font-medium">Avg Income</p>
              <TrendingUp className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">$5,450</h3>
            <p className="text-xs text-slate-600 mt-1">Per month (6 mo avg)</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-500 font-medium">Avg Expenses</p>
              <TrendingDown className="h-5 w-5 text-rose-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">$4,080</h3>
            <p className="text-xs text-slate-600 mt-1">Per month (6 mo avg)</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-500 font-medium">Savings Rate</p>
              <DollarSign className="h-5 w-5 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{savingsRate}%</h3>
            <p className="text-xs text-emerald-600 mt-1">Above target (20%)</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Type Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button 
          variant={selectedReport === 'overview' ? 'primary' : 'ghost'} 
          size="sm"
          onClick={() => setSelectedReport('overview')}
        >
          Overview
        </Button>
        <Button 
          variant={selectedReport === 'income' ? 'primary' : 'ghost'} 
          size="sm"
          onClick={() => setSelectedReport('income')}
        >
          Income Analysis
        </Button>
        <Button 
          variant={selectedReport === 'expenses' ? 'primary' : 'ghost'} 
          size="sm"
          onClick={() => setSelectedReport('expenses')}
        >
          Expense Breakdown
        </Button>
        <Button 
          variant={selectedReport === 'goals' ? 'primary' : 'ghost'} 
          size="sm"
          onClick={() => setSelectedReport('goals')}
        >
          Goals Progress
        </Button>
        <Button 
          variant={selectedReport === 'tax' ? 'primary' : 'ghost'} 
          size="sm"
          onClick={() => setSelectedReport('tax')}
        >
          Tax Summary
        </Button>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Income vs Expenses Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
            <CardDescription>6-month trend comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Distribution</CardTitle>
            <CardDescription>By category (This month)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={expenseByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {expenseByCategory.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-slate-600">{cat.name}</span>
                  </div>
                  <span className="font-medium text-slate-900">${cat.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Top Expense Categories</CardTitle>
          <CardDescription>Ranked by spending amount</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseByCategory} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={100} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Saved Reports */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Saved Reports</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedReports.map((report) => (
            <ReportCard key={report.id} {...report} />
          ))}
        </div>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Export Options</CardTitle>
          <CardDescription>Download your financial data in various formats</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="gap-2 justify-start">
              <Download className="h-4 w-4" />
              Export as PDF
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Download className="h-4 w-4" />
              Export as Excel
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Download className="h-4 w-4" />
              Export as CSV
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
