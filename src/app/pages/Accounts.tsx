import React, { useState, useEffect } from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Plus, CreditCard, Building, Wallet, MoreHorizontal, ArrowRight, RefreshCw, AlertCircle, TrendingUp, Landmark } from "lucide-react";
import { motion } from "motion/react";
import { accountsService, Account, AccountType } from "../lib/accounts.service";
import { AccountModal } from "../components/ui/AccountModal";

const getAccountIcon = (type: AccountType) => {
  switch (type) {
    case 'checking':
    case 'savings':
    case 'business':
      return Building;
    case 'credit_card':
      return CreditCard;
    case 'cash':
      return Wallet;
    case 'investment':
      return TrendingUp;
    case 'loan':
      return Landmark;
    default:
      return Wallet;
  }
};

const getAccountColor = (type: AccountType) => {
  switch (type) {
    case 'checking':
      return 'bg-indigo-500';
    case 'savings':
      return 'bg-emerald-500';
    case 'credit_card':
      return 'bg-rose-500';
    case 'investment':
      return 'bg-blue-500';
    case 'cash':
      return 'bg-slate-500';
    case 'loan':
      return 'bg-amber-500';
    case 'business':
      return 'bg-purple-500';
    default:
      return 'bg-gray-500';
  }
};

interface AccountCardProps {
  account: Account;
}

const AccountCard = ({ account }: AccountCardProps) => {
  const Icon = getAccountIcon(account.account_type);
  const color = getAccountColor(account.account_type);
  const balance = parseFloat(account.current_balance.toString());
  const lastFour = account.account_number?.slice(-4) || '--';

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className={`h-2 w-full ${color}`}></div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-2.5 rounded-lg bg-opacity-10 ${color.replace('bg-', 'bg-')} ${color.replace('500', '100')}`}>
            <Icon className={`h-6 w-6 ${color.replace('bg-', 'text-').replace('500', '600')}`} />
          </div>
          <Badge variant={account.status === 'active' ? 'default' : 'outline'} className="text-xs">
            {account.status}
          </Badge>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-500">{account.name}</p>
          <h3 className="text-2xl font-bold text-slate-900">
            ${Math.abs(balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          {account.bank_name && (
            <p className="text-xs text-slate-400">{account.bank_name}</p>
          )}
          <p className="text-xs text-slate-400 font-mono tracking-wider">•••• {lastFour}</p>
        </div>
      </CardContent>
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <span className="text-xs text-slate-500 font-medium">
          {account.last_synced_at 
            ? `Updated ${new Date(account.last_synced_at).toLocaleDateString()}` 
            : 'Manual entry'}
        </span>
        <Link to={`/accounts/${account.id}`}>
          <Button variant="ghost" size="sm" className="h-auto p-0 text-indigo-600 hover:text-indigo-700 hover:bg-transparent font-medium text-xs flex items-center gap-1">
            View Details <ArrowRight className="h-3 w-3" />
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [summary, setSummary] = useState<{ total_balance: number; total_accounts: number } | null>(null);

  const loadAccounts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [accountsData, summaryData] = await Promise.all([
        accountsService.getAccounts({ limit: 100 }),
        accountsService.getAccountSummary(),
      ]);
      setAccounts(accountsData.accounts);
      setSummary(summaryData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load accounts';
      setError(errorMessage);
      console.error('Error loading accounts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleCreateAccount = async (data: any) => {
    await accountsService.createAccount(data);
    await loadAccounts();
  };

  const groupedAccounts = {
    liquid: accounts.filter(a => ['checking', 'savings', 'cash'].includes(a.account_type)),
    investments: accounts.filter(a => a.account_type === 'investment'),
    liabilities: accounts.filter(a => ['credit_card', 'loan'].includes(a.account_type)),
    other: accounts.filter(a => ['business', 'other'].includes(a.account_type)),
  };

  if (isLoading && accounts.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error && accounts.length === 0) {
    return (
      <div className="p-8">
        <Card className="border-rose-200 bg-rose-50">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-rose-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-rose-900 mb-2">Error Loading Accounts</h3>
            <p className="text-rose-700 mb-4">{error}</p>
            <Button onClick={loadAccounts} variant="outline">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Accounts</h1>
          <p className="text-slate-500 mt-1">Manage your financial accounts and track balances.</p>
          {summary && (
            <div className="flex gap-4 mt-2">
              <span className="text-sm text-slate-600">
                <strong>{summary.total_accounts}</strong> accounts
              </span>
              <span className="text-sm text-slate-600">
                Total: <strong>${summary.total_balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
              </span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadAccounts} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Account
          </Button>
        </div>
      </div>

      {accounts.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Wallet className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No accounts yet</h3>
            <p className="text-slate-500 mb-6">Create your first account to start tracking your finances.</p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Account
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {groupedAccounts.liquid.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-slate-900">Liquid Assets</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedAccounts.liquid.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}

          {groupedAccounts.investments.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-slate-900 mt-8">Investments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedAccounts.investments.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}

          {groupedAccounts.liabilities.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-slate-900 mt-8">Liabilities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedAccounts.liabilities.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}

          {groupedAccounts.other.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-slate-900 mt-8">Other Accounts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedAccounts.other.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <AccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAccount}
        mode="create"
      />
    </div>
  );
}
