import React, { useState, useEffect } from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Search, Filter, Download, Plus, ShoppingCart, Home, Car, Utensils, Zap, Coffee, ArrowUpRight, RefreshCw, AlertCircle, TrendingDown, TrendingUp } from "lucide-react";
import { transactionsService, Transaction, TransactionSummary } from "../lib/transactions.service";
import { accountsService } from "../lib/accounts.service";
import { TransactionModal } from "../components/ui/TransactionModal";

const EXPENSE_CATEGORIES = [
  { name: 'Shopping', icon: ShoppingCart, color: 'text-pink-600 bg-pink-50' },
  { name: 'Housing', icon: Home, color: 'text-indigo-600 bg-indigo-50' },
  { name: 'Transport', icon: Car, color: 'text-blue-600 bg-blue-50' },
  { name: 'Food', icon: Utensils, color: 'text-orange-600 bg-orange-50' },
  { name: 'Utilities', icon: Zap, color: 'text-yellow-600 bg-yellow-50' },
  { name: 'Lifestyle', icon: Coffee, color: 'text-emerald-600 bg-emerald-50' },
];

const getCategoryIcon = (categoryName?: string) => {
  const category = EXPENSE_CATEGORIES.find(c => 
    c.name.toLowerCase() === categoryName?.toLowerCase()
  );
  return category || { icon: ShoppingCart, color: 'text-slate-600 bg-slate-50' };
};

export default function Expenses() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<TransactionSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Get current month date range
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

      const [transactionsData, summaryData, accountsData] = await Promise.all([
        transactionsService.getTransactions({ 
          limit: 50,
          start_date: startOfMonth,
          end_date: endOfMonth,
        }),
        transactionsService.getTransactionSummary(startOfMonth, endOfMonth),
        accountsService.getAccounts({ limit: 100 }),
      ]);

      setTransactions(transactionsData.transactions);
      setSummary(summaryData);
      setAccounts(accountsData.accounts.map(a => ({ id: a.id, name: a.name })));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load transactions';
      setError(errorMessage);
      console.error('Error loading transactions:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateTransaction = async (data: any) => {
    await transactionsService.createTransaction(data);
    await loadData();
  };

  const filteredTransactions = searchTerm
    ? transactions.filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.merchant?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : transactions;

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

  if (isLoading) {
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
            <h3 className="text-lg font-semibold text-rose-900 mb-2">Error Loading Transactions</h3>
            <p className="text-rose-700 mb-4">{error}</p>
            <Button onClick={loadData}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Transactions</h1>
          <p className="text-slate-500 mt-1">Track your income and expenses with clarity.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={loadData} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="secondary">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500">Total Spent</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
              ${summary ? (Number(summary.totalExpenses) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
            </h3>
            <div className="mt-2 text-sm text-slate-500">
              {summary && summary.totalExpenses !== 0 && (
                <span className="text-rose-600 font-medium inline-flex items-center">
                  <TrendingDown className="h-3 w-3 mr-1"/> Total Expenses
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500">Total Income</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
              ${summary ? (Number(summary.totalIncome) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
            </h3>
            <div className="mt-2 text-sm text-slate-500">
              {summary && summary.totalIncome !== 0 && (
                <span className="text-emerald-600 font-medium inline-flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1"/> Income
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500">Net Cash Flow</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
              ${summary ? (Number(summary.netAmount) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
            </h3>
            <div className="mt-2 text-sm text-slate-500">
              {summary && `${summary.totalTransactions} transactions`}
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
              <Input 
                placeholder="Search..." 
                className="pl-9 w-[200px] md:w-[300px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Transactions Found</h3>
              <p className="text-slate-500">
                {searchTerm ? 'Try a different search term' : 'Start by adding your first transaction'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTransactions.map((tx) => {
                const categoryInfo = getCategoryIcon(tx.category?.name);
                const Icon = categoryInfo.icon;
                const isExpense = tx.transaction_type === 'expense';
                const amount = Number(tx.amount);
                
                return (
                  <Link key={tx.id} to={`/transactions/${tx.id}`}>
                    <div className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                      <div className="flex items-center gap-4">
                        <div className={`h-12 w-12 rounded-full flex items-center justify-center ${categoryInfo.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {tx.merchant || tx.description}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            {tx.category && (
                              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] uppercase">
                                {tx.category.name}
                              </Badge>
                            )}
                            <span className="text-xs text-slate-500">{formatDate(tx.date)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${isExpense ? 'text-slate-900' : 'text-emerald-600'}`}>
                          {isExpense ? '-' : '+'}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                        <p className="text-xs text-slate-400 capitalize">{tx.status}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTransaction}
        accounts={accounts}
        mode="create"
      />
    </div>
  );
}
