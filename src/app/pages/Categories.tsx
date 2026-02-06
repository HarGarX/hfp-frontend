import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Plus, Edit2, Trash2, Tag, TrendingDown, TrendingUp, DollarSign } from "lucide-react";

const CategoryCard = ({ category, onEdit, onDelete }: any) => {
  const typeColors: Record<string, string> = {
    expense: 'bg-rose-100 text-rose-700',
    income: 'bg-emerald-100 text-emerald-700',
    transfer: 'bg-blue-100 text-blue-700',
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: category.color }}
            >
              {category.icon || <Tag className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{category.name}</h3>
              <Badge className={`mt-1 text-xs ${typeColors[category.type] || 'bg-slate-100 text-slate-700'}`}>
                {category.type === 'expense' && <TrendingDown className="h-3 w-3 mr-1" />}
                {category.type === 'income' && <TrendingUp className="h-3 w-3 mr-1" />}
                {category.type === 'transfer' && <DollarSign className="h-3 w-3 mr-1" />}
                {category.type}
              </Badge>
            </div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(category)}>
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600" onClick={() => onDelete(category)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {category.description && (
          <p className="text-sm text-slate-500 mb-3">{category.description}</p>
        )}

        <div className="space-y-2">
          {category.budget_limit && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Monthly Budget</span>
              <span className="font-medium text-slate-900">${category.budget_limit.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">This Month</span>
            <span className="font-medium text-slate-900">${category.spent || 0}</span>
          </div>
          {category.budget_limit && (
            <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
              <div 
                className="h-2 rounded-full bg-indigo-600" 
                style={{ width: `${Math.min((category.spent / category.budget_limit) * 100, 100)}%` }}
              ></div>
            </div>
          )}
        </div>

        {category.parent && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <span className="text-xs text-slate-500">Subcategory of: </span>
            <span className="text-xs font-medium text-slate-700">{category.parent}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function Categories() {
  const [filter, setFilter] = useState<'all' | 'expense' | 'income' | 'transfer'>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);

  // Mock categories data
  const categories = [
    { id: 1, name: 'Groceries', type: 'expense', color: '#10b981', icon: '🛒', budget_limit: 800, spent: 620, description: 'Food and household supplies' },
    { id: 2, name: 'Utilities', type: 'expense', color: '#f59e0b', icon: '💡', budget_limit: 300, spent: 285 },
    { id: 3, name: 'Transportation', type: 'expense', color: '#3b82f6', icon: '🚗', budget_limit: 400, spent: 320 },
    { id: 4, name: 'Entertainment', type: 'expense', color: '#8b5cf6', icon: '🎬', budget_limit: 200, spent: 150 },
    { id: 5, name: 'Salary', type: 'income', color: '#059669', icon: '💰', spent: 4250 },
    { id: 6, name: 'Freelance', type: 'income', color: '#0891b2', icon: '💼', spent: 850 },
    { id: 7, name: 'Dining Out', type: 'expense', color: '#ef4444', icon: '🍽️', budget_limit: 300, spent: 280, parent: 'Food' },
    { id: 8, name: 'Gas', type: 'expense', color: '#6366f1', icon: '⛽', budget_limit: 150, spent: 120, parent: 'Transportation' },
  ];

  const filteredCategories = filter === 'all' 
    ? categories 
    : categories.filter(c => c.type === filter);

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setShowCreateModal(true);
  };

  const handleDelete = (category: any) => {
    // TODO: Implement delete logic
    console.log('Delete category:', category);
  };

  const handleCreateDefaults = () => {
    // TODO: Call API to create default categories
    console.log('Creating default categories');
  };

  // Calculate stats
  const totalBudget = categories
    .filter(c => c.type === 'expense' && c.budget_limit)
    .reduce((sum, c) => sum + (c.budget_limit || 0), 0);
  
  const totalSpent = categories
    .filter(c => c.type === 'expense')
    .reduce((sum, c) => sum + (c.spent || 0), 0);

  const totalIncome = categories
    .filter(c => c.type === 'income')
    .reduce((sum, c) => sum + (c.spent || 0), 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Categories</h1>
          <p className="text-slate-500 mt-1">Organize your transactions and set budgets.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCreateDefaults}>
            Create Defaults
          </Button>
          <Button className="gap-2" onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4" />
            New Category
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Budget</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalBudget.toLocaleString()}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                <TrendingDown className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Spent</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalSpent.toLocaleString()}</h3>
                <p className="text-xs text-emerald-600 mt-1">
                  {totalBudget > 0 ? `${Math.round((totalSpent / totalBudget) * 100)}% of budget` : ''}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-rose-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-rose-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Income</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalIncome.toLocaleString()}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <Button 
          variant={filter === 'all' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setFilter('all')}
        >
          All Categories
        </Button>
        <Button 
          variant={filter === 'expense' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setFilter('expense')}
        >
          Expense Categories
        </Button>
        <Button 
          variant={filter === 'income' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setFilter('income')}
        >
          Income
        </Button>
        <Button 
          variant={filter === 'transfer' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setFilter('transfer')}
        >
          Transfers
        </Button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Tag className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No categories found</h3>
            <p className="text-slate-500 mb-4">Create your first category to start organizing transactions.</p>
            <Button onClick={() => setShowCreateModal(true)}>
              Create Category
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Create/Edit Modal would go here */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>{editingCategory ? 'Edit Category' : 'Create Category'}</CardTitle>
              <CardDescription>
                {editingCategory ? 'Update category details' : 'Add a new category for organizing transactions'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Category Name</Label>
                <Input placeholder="e.g., Groceries" defaultValue={editingCategory?.name} />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                  <option value="transfer">Transfer</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Color</Label>
                <Input type="color" defaultValue={editingCategory?.color || '#6366f1'} />
              </div>
              <div className="space-y-2">
                <Label>Monthly Budget (Optional)</Label>
                <Input type="number" placeholder="0.00" defaultValue={editingCategory?.budget_limit} />
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="primary" className="flex-1">
                  {editingCategory ? 'Update' : 'Create'}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1" 
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingCategory(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
