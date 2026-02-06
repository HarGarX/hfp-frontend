import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ArrowLeft, Edit, Trash2, RefreshCw, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { accountsService, Account } from "../lib/accounts.service";
import { transactionsService, Transaction } from "../lib/transactions.service";
import { AccountModal } from "../components/ui/AccountModal";

export default function AccountDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState<Account | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const loadAccount = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const [accountData, transactionsData] = await Promise.all([
        accountsService.getAccountById(id),
        transactionsService.getTransactions({ account_id: id, limit: 10 }),
      ]);
      setAccount(accountData);
      setTransactions(transactionsData.transactions);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load account';
      setError(errorMessage);
      console.error('Error loading account:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAccount();
  }, [id]);

  const handleUpdate = async (data: any) => {
    if (!id) return;
    await accountsService.updateAccount(id, data);
    await loadAccount();
  };

  const handleDelete = async () => {
    if (!id) return;
    try {
      await accountsService.deleteAccount(id);
      navigate('/accounts');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete account';
      alert(errorMessage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error || !account) {
    return (
      <div className="p-8">
        <Card className="border-rose-200 bg-rose-50">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-rose-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-rose-900 mb-2">Error Loading Account</h3>
            <p className="text-rose-700 mb-4">{error || 'Account not found'}</p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => navigate('/accounts')} variant="outline">
                Back to Accounts
              </Button>
              <Button onClick={loadAccount}>
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const balance = parseFloat(account.current_balance.toString());
  const availableBalance = parseFloat(account.available_balance.toString());

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/accounts')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{account.name}</h1>
            <Badge variant={account.status === 'active' ? 'default' : 'outline'}>
              {account.status}
            </Badge>
          </div>
          <p className="text-slate-500 mt-1">
            {account.bank_name && `${account.bank_name} • `}
            {account.account_number || 'No account number'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={loadAccount} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button variant="outline" onClick={() => setShowEditModal(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button 
            variant="outline" 
            className="text-red-600 hover:text-red-700 hover:border-red-600"
            onClick={() => setShowDeleteConfirm(true)}
          >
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
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
              ${Math.abs(balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
            {balance < 0 && (
              <p className="text-xs text-rose-600 mt-1">Debt/Liability</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Available Balance</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
              ${Math.abs(availableBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
            {account.account_type === 'credit_card' && account.credit_limit && (
              <p className="text-xs text-slate-500 mt-1">
                Limit: ${parseFloat(account.credit_limit.toString()).toLocaleString()}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Account Type</p>
            <h3 className="text-xl font-bold text-slate-900 mt-2 capitalize">
              {account.account_type.replace('_', ' ')}
            </h3>
            <p className="text-xs text-slate-500 mt-1">{account.currency || 'USD'}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Last Updated</p>
            <h3 className="text-xl font-bold text-slate-900 mt-2">
              {account.last_synced_at 
                ? new Date(account.last_synced_at).toLocaleDateString()
                : 'Never'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {account.is_external ? 'External sync' : 'Manual entry'}
            </p>
          </CardContent>
        </Card>
      </div>
      {/* Account Details */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Details and settings for this account</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-500 mb-1">Account Name</p>
              <p className="text-base font-medium text-slate-900">{account.name}</p>
            </div>
            {account.description && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Description</p>
                <p className="text-base font-medium text-slate-900">{account.description}</p>
              </div>
            )}
            {account.bank_name && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Institution</p>
                <p className="text-base font-medium text-slate-900">{account.bank_name}</p>
              </div>
            )}
            {account.account_number && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Account Number</p>
                <p className="text-base font-medium text-slate-900 font-mono">{account.account_number}</p>
              </div>
            )}
            {account.routing_number && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Routing Number</p>
                <p className="text-base font-medium text-slate-900 font-mono">{account.routing_number}</p>
              </div>
            )}
            {account.credit_limit && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Credit Limit</p>
                <p className="text-base font-medium text-slate-900">
                  ${parseFloat(account.credit_limit.toString()).toLocaleString()}
                </p>
              </div>
            )}
            {account.interest_rate && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Interest Rate</p>
                <p className="text-base font-medium text-slate-900">{account.interest_rate}%</p>
              </div>
            )}
            <div>
              <p className="text-sm text-slate-500 mb-1">Created</p>
              <p className="text-base font-medium text-slate-900">
                {new Date(account.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest 10 transactions for this account</CardDescription>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p>No transactions found for this account</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-900">{tx.description || 'No description'}</p>
                      <Badge 
                        variant={tx.transaction_type === 'income' ? 'success' : 'default'}
                        className="text-xs"
                      >
                        {tx.transaction_type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
                      <span>{new Date(tx.date).toLocaleDateString()}</span>
                      {tx.merchant && <span>• {tx.merchant}</span>}
                      {tx.category && <span>• {tx.category.name}</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-semibold ${
                      tx.transaction_type === 'income' 
                        ? 'text-green-600' 
                        : 'text-slate-900'
                    }`}>
                      {tx.transaction_type === 'income' ? '+' : '-'}${Math.abs(Number(tx.amount)).toFixed(2)}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">{tx.status}</p>
                  </div>
                </div>
              ))}
              {transactions.length >= 10 && (
                <div className="text-center pt-4">
                  <Button
                    variant="outline"
                    onClick={() => navigate('/transactions', { state: { accountId: account?.id } })}
                    className="text-sm"
                  >
                    View All Transactions
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Modal */}
      <AccountModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleUpdate}
        initialData={{
          name: account.name,
          description: account.description,
          account_type: account.account_type,
          bank_name: account.bank_name,
          account_number: account.account_number,
          routing_number: account.routing_number,
          credit_limit: account.credit_limit ? parseFloat(account.credit_limit.toString()) : undefined,
          interest_rate: account.interest_rate ? parseFloat(account.interest_rate.toString()) : undefined,
        }}
        mode="edit"
      />

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Delete Account</CardTitle>
              <CardDescription>Are you sure you want to delete this account?</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                This will permanently delete <strong>{account.name}</strong> and remove all associated data. 
                This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
