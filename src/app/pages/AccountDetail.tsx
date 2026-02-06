import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ArrowLeft, Edit, Trash2, RefreshCw, TrendingUp, TrendingDown, Download, ExternalLink } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const transactionHistory = [
  { date: 'Feb 25', amount: 2400, type: 'credit' },
  { date: 'Feb 20', amount: -150, type: 'debit' },
  { date: 'Feb 15', amount: -85, type: 'debit' },
  { date: 'Feb 10', amount: -240, type: 'debit' },
  { date: 'Feb 5', amount: 2400, type: 'credit' },
  { date: 'Jan 25', amount: 2400, type: 'credit' },
];

const recentTransactions = [
  { id: 1, description: 'Direct Deposit - Payroll', date: 'Feb 25, 2026', amount: 2400.00, type: 'credit' },
  { id: 2, description: 'Whole Foods Market', date: 'Feb 24, 2026', amount: -145.20, type: 'debit' },
  { id: 3, description: 'Shell Gas Station', date: 'Feb 23, 2026', amount: -45.00, type: 'debit' },
  { id: 4, description: 'Netflix Subscription', date: 'Feb 22, 2026', amount: -15.99, type: 'debit' },
  { id: 5, description: 'Electric Company', date: 'Feb 20, 2026', amount: -124.50, type: 'debit' },
];

export default function AccountDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);

  // Mock account data - would come from API
  const account = {
    id: id || '1',
    name: 'Main Checking',
    type: 'checking',
    institution: 'Chase Bank',
    balance: 8450.20,
    available: 8450.20,
    accountNumber: '****4582',
    routingNumber: '****1234',
    status: 'active',
    opened: 'Jan 15, 2020',
    lastSync: '2 hours ago',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/accounts')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{account.name}</h1>
          <p className="text-slate-500 mt-1">{account.institution} • {account.accountNumber}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={() => setShowEditModal(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" className="text-red-600">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Account Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Current Balance</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${account.balance.toLocaleString()}</h3>
            <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
              <TrendingUp className="h-4 w-4" />
              <span>+$450 this month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Available</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${account.available.toLocaleString()}</h3>
            <p className="text-sm text-slate-500 mt-2">Ready to spend</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Account Type</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-2 capitalize">{account.type}</h3>
            <Badge variant="success" className="mt-2">{account.status}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Last Synced</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-2">{account.lastSync}</h3>
            <p className="text-sm text-slate-500 mt-2">Auto-sync enabled</p>
          </CardContent>
        </Card>
      </div>

      {/* Balance Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Balance Trend</CardTitle>
          <CardDescription>Account balance over the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={transactionHistory}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest activity on this account</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tx.type === 'credit' ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{tx.description}</p>
                    <p className="text-sm text-slate-500">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {tx.type === 'credit' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                  </p>
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-indigo-600">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">View All Transactions</Button>
        </CardContent>
      </Card>

      {/* Account Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Account Number</span>
              <span className="font-medium text-slate-900">{account.accountNumber}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Routing Number</span>
              <span className="font-medium text-slate-900">{account.routingNumber}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Account Type</span>
              <span className="font-medium text-slate-900 capitalize">{account.type}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Opened</span>
              <span className="font-medium text-slate-900">{account.opened}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Bank Website
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="h-4 w-4 mr-2" />
              Download Statements
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Balance
            </Button>
            <Button variant="outline" className="w-full justify-start text-red-600">
              <Trash2 className="h-4 w-4 mr-2" />
              Disconnect Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
