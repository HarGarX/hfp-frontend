import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./Card";
import { Button } from "./Button";
import { Input } from "./Input";
import { Label } from "./Label";
import { X } from "lucide-react";
import { AccountType, CreateAccountPayload, UpdateAccountPayload } from "../../lib/accounts.service";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAccountPayload | UpdateAccountPayload) => Promise<void>;
  initialData?: Partial<CreateAccountPayload>;
  mode: 'create' | 'edit';
}

const accountTypes: { value: AccountType; label: string }[] = [
  { value: 'checking', label: 'Checking Account' },
  { value: 'savings', label: 'Savings Account' },
  { value: 'credit_card', label: 'Credit Card' },
  { value: 'investment', label: 'Investment Account' },
  { value: 'cash', label: 'Cash' },
  { value: 'loan', label: 'Loan' },
  { value: 'business', label: 'Business Account' },
  { value: 'other', label: 'Other' },
];

export function AccountModal({ isOpen, onClose, onSubmit, initialData, mode }: AccountModalProps) {
  const [formData, setFormData] = useState<CreateAccountPayload>({
    name: '',
    account_type: 'checking',
    current_balance: 0,
    ...initialData,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({ ...formData, ...initialData });
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await onSubmit(formData);
      onClose();
      // Reset form
      setFormData({
        name: '',
        account_type: 'checking',
        current_balance: 0,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save account';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof CreateAccountPayload, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  if (!isOpen) return null;

  const isCreditCard = formData.account_type === 'credit_card';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{mode === 'create' ? 'Create New Account' : 'Edit Account'}</CardTitle>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <X className="h-5 w-5" />
            </button>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="name">Account Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. Main Checking"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="account_type">Account Type *</Label>
                  <select
                    id="account_type"
                    value={formData.account_type}
                    onChange={(e) => handleChange('account_type', e.target.value as AccountType)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    {accountTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="current_balance">Current Balance</Label>
                  <Input
                    id="current_balance"
                    type="number"
                    step="0.01"
                    value={formData.current_balance}
                    onChange={(e) => handleChange('current_balance', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>

                {isCreditCard && (
                  <>
                    <div>
                      <Label htmlFor="credit_limit">Credit Limit</Label>
                      <Input
                        id="credit_limit"
                        type="number"
                        step="0.01"
                        value={formData.credit_limit || ''}
                        onChange={(e) => handleChange('credit_limit', parseFloat(e.target.value) || undefined)}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="available_balance">Available Balance</Label>
                      <Input
                        id="available_balance"
                        type="number"
                        step="0.01"
                        value={formData.available_balance || ''}
                        onChange={(e) => handleChange('available_balance', parseFloat(e.target.value) || undefined)}
                        placeholder="0.00"
                      />
                    </div>
                  </>
                )}

                <div>
                  <Label htmlFor="bank_name">Bank/Institution Name</Label>
                  <Input
                    id="bank_name"
                    value={formData.bank_name || ''}
                    onChange={(e) => handleChange('bank_name', e.target.value)}
                    placeholder="e.g. Chase Bank"
                  />
                </div>

                <div>
                  <Label htmlFor="account_number">Account Number (Last 4 digits)</Label>
                  <Input
                    id="account_number"
                    value={formData.account_number || ''}
                    onChange={(e) => handleChange('account_number', e.target.value)}
                    placeholder="****1234"
                    maxLength={20}
                  />
                </div>

                {!isCreditCard && (
                  <div>
                    <Label htmlFor="routing_number">Routing Number</Label>
                    <Input
                      id="routing_number"
                      value={formData.routing_number || ''}
                      onChange={(e) => handleChange('routing_number', e.target.value)}
                      placeholder="123456789"
                      maxLength={20}
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="currency">Currency</Label>
                  <Input
                    id="currency"
                    value={formData.currency || 'USD'}
                    onChange={(e) => handleChange('currency', e.target.value)}
                    placeholder="USD"
                    maxLength={3}
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Add notes about this account..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Account' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
