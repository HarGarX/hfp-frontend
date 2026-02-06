import React from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Search, Filter, Download, Plus, ShoppingCart, Home, Car, Utensils, Zap, Coffee, ArrowUpRight } from "lucide-react";

const EXPENSE_CATEGORIES = [
  { name: 'Shopping', icon: ShoppingCart, color: 'text-pink-600 bg-pink-50' },
  { name: 'Housing', icon: Home, color: 'text-indigo-600 bg-indigo-50' },
  { name: 'Transport', icon: Car, color: 'text-blue-600 bg-blue-50' },
  { name: 'Food', icon: Utensils, color: 'text-orange-600 bg-orange-50' },
  { name: 'Utilities', icon: Zap, color: 'text-yellow-600 bg-yellow-50' },
  { name: 'Lifestyle', icon: Coffee, color: 'text-emerald-600 bg-emerald-50' },
];

const TRANSACTIONS = [
  { id: 1, title: 'Whole Foods Market', category: 'Food', date: 'Today, 2:30 PM', amount: 145.20, status: 'completed' },
  { id: 2, title: 'Shell Station', category: 'Transport', date: 'Today, 8:15 AM', amount: 45.00, status: 'completed' },
  { id: 3, title: 'Netflix Subscription', category: 'Lifestyle', date: 'Yesterday', amount: 15.99, status: 'pending' },
  { id: 4, title: 'Electric Company', category: 'Utilities', date: 'Feb 24', amount: 124.50, status: 'completed' },
  { id: 5, title: 'Zara Clothing', category: 'Shopping', date: 'Feb 23', amount: 89.90, status: 'completed' },
  { id: 6, title: 'Starbucks', category: 'Lifestyle', date: 'Feb 23', amount: 6.50, status: 'completed' },
  { id: 7, title: 'Uber Trip', category: 'Transport', date: 'Feb 22', amount: 24.20, status: 'completed' },
];

export default function Expenses() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Expenses</h1>
          <p className="text-slate-500 mt-1">Track every penny with clarity.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="secondary">
                <Download className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Transaction
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                  <p className="text-sm font-medium text-slate-500">Total Spent (Feb)</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">$2,450.00</h3>
                  <div className="mt-2 text-sm text-slate-500">
                      <span className="text-rose-600 font-medium inline-flex items-center"><ArrowUpRight className="h-3 w-3 mr-1"/> 12%</span> vs last month
                  </div>
              </CardContent>
          </Card>
          <Card className="bg-white border-slate-200">
               <CardContent className="p-6">
                  <p className="text-sm font-medium text-slate-500">Top Category</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">Housing</h3>
                  <div className="mt-2 text-sm text-slate-500">
                      $1,200.00 (48% of total)
                  </div>
              </CardContent>
          </Card>
          <Card className="bg-white border-slate-200">
               <CardContent className="p-6">
                  <p className="text-sm font-medium text-slate-500">Daily Average</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">$85.40</h3>
                  <div className="mt-2 text-sm text-slate-500">
                      Projecting $2,800 total
                  </div>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
              <div>
                 <CardTitle>Transaction History</CardTitle>
                 <CardDescription>Recent transactions from all accounts</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                  <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                      <Input placeholder="Search..." className="pl-9 w-[200px] md:w-[300px]" />
                  </div>
                  <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                  </Button>
              </div>
          </CardHeader>
          <CardContent>
              <div className="space-y-4">
                  {TRANSACTIONS.map((tx) => {
                      const categoryInfo = EXPENSE_CATEGORIES.find(c => c.name === tx.category) || EXPENSE_CATEGORIES[0];
                      const Icon = categoryInfo.icon;
                      return (
                        <Link key={tx.id} to={`/transactions/${tx.id}`}>
                          <div className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                             <div className="flex items-center gap-4">
                                 <div className={`h-12 w-12 rounded-full flex items-center justify-center ${categoryInfo.color}`}>
                                     <Icon className="h-5 w-5" />
                                 </div>
                                 <div>
                                     <p className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">{tx.title}</p>
                                     <div className="flex items-center gap-2 mt-0.5">
                                         <Badge variant="secondary" className="px-1.5 py-0 text-[10px] uppercase">{tx.category}</Badge>
                                         <span className="text-xs text-slate-500">{tx.date}</span>
                                     </div>
                                 </div>
                             </div>
                             <div className="text-right">
                                 <p className="font-bold text-slate-900">-${tx.amount.toFixed(2)}</p>
                                 <p className="text-xs text-slate-400 capitalize">{tx.status}</p>
                             </div>
                          </div>
                        </Link>
                      )
                  })}
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
