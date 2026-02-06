import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Label } from "../components/ui/Label";
import { Input } from "../components/ui/Input";
import { ArrowLeft, Edit, Trash2, Receipt, Tag, Calendar, MapPin, FileText, Image as ImageIcon } from "lucide-react";

export default function TransactionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  // Mock transaction data
  const transaction = {
    id: id || '1',
    description: 'Whole Foods Market',
    amount: 145.20,
    type: 'expense',
    category: 'Groceries',
    account: 'Main Checking',
    date: '2026-02-25',
    time: '2:30 PM',
    status: 'completed',
    merchant: {
      name: 'Whole Foods Market',
      location: '123 Market St, San Francisco, CA',
      phone: '(415) 555-0123',
    },
    notes: 'Weekly grocery shopping',
    tags: ['groceries', 'weekly', 'essential'],
    receipt: null,
    splits: [
      { category: 'Groceries', amount: 120.00 },
      { category: 'Household', amount: 25.20 },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/transactions')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Transaction Details</h1>
          <p className="text-slate-500 mt-1">View and manage transaction information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? 'Cancel' : 'Edit'}
          </Button>
          {isEditing && (
            <Button variant="primary">
              Save Changes
            </Button>
          )}
          <Button variant="outline" className="text-red-600">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Description</Label>
                {isEditing ? (
                  <Input defaultValue={transaction.description} />
                ) : (
                  <p className="text-lg font-medium text-slate-900">{transaction.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount</Label>
                  {isEditing ? (
                    <Input type="number" defaultValue={transaction.amount} />
                  ) : (
                    <p className="text-2xl font-bold text-slate-900">${transaction.amount}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  {isEditing ? (
                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                      <option>Expense</option>
                      <option>Income</option>
                      <option>Transfer</option>
                    </select>
                  ) : (
                    <Badge variant={transaction.type === 'expense' ? 'default' : 'success'} className="capitalize">
                      {transaction.type}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  {isEditing ? (
                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                      <option>Groceries</option>
                      <option>Transport</option>
                      <option>Utilities</option>
                    </select>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-slate-500" />
                      <span className="font-medium text-slate-900">{transaction.category}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Account</Label>
                  {isEditing ? (
                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                      <option>Main Checking</option>
                      <option>Savings</option>
                      <option>Credit Card</option>
                    </select>
                  ) : (
                    <p className="font-medium text-slate-900">{transaction.account}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  {isEditing ? (
                    <Input type="date" defaultValue={transaction.date} />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      <span className="font-medium text-slate-900">{transaction.date}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <p className="font-medium text-slate-900">{transaction.time}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                {isEditing ? (
                  <textarea 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm min-h-[80px]"
                    defaultValue={transaction.notes}
                  />
                ) : (
                  <p className="text-slate-600">{transaction.notes || 'No notes added'}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex flex-wrap gap-2">
                  {transaction.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                  {isEditing && (
                    <Button variant="outline" size="sm">+ Add Tag</Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Split */}
          {transaction.splits && transaction.splits.length > 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Category Split</CardTitle>
                <CardDescription>This transaction is split across multiple categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transaction.splits.map((split, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Tag className="h-4 w-4 text-slate-500" />
                        <span className="font-medium text-slate-900">{split.category}</span>
                      </div>
                      <span className="font-bold text-slate-900">${split.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Receipt */}
          <Card>
            <CardHeader>
              <CardTitle>Receipt</CardTitle>
            </CardHeader>
            <CardContent>
              {transaction.receipt ? (
                <div className="border border-slate-200 rounded-lg p-4">
                  <img src={transaction.receipt} alt="Receipt" className="w-full" />
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center">
                  <ImageIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 mb-4">No receipt attached</p>
                  <Button variant="outline" size="sm">
                    <Receipt className="h-4 w-4 mr-2" />
                    Upload Receipt
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="success" className="w-full justify-center py-2">
                {transaction.status}
              </Badge>
            </CardContent>
          </Card>

          {/* Merchant Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Merchant</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-slate-900">{transaction.merchant.name}</p>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <p className="text-slate-600">{transaction.merchant.location}</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-slate-400" />
                <p className="text-slate-600">{transaction.merchant.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Tag className="h-4 w-4 mr-2" />
                Change Category
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Receipt className="h-4 w-4 mr-2" />
                Add Receipt
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Create Rule
              </Button>
            </CardContent>
          </Card>

          {/* Activity Log */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="font-medium text-slate-900">Transaction imported</p>
                    <p className="text-xs text-slate-500">Feb 25, 2:45 PM</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-slate-300 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="font-medium text-slate-900">Categorized automatically</p>
                    <p className="text-xs text-slate-500">Feb 25, 2:46 PM</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
