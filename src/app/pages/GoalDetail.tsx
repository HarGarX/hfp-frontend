import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { ArrowLeft, Edit, Trash2, Target, Calendar, DollarSign, TrendingUp, Plus } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const progressData = [
  { month: 'Aug', amount: 8000 },
  { month: 'Sep', amount: 9200 },
  { month: 'Oct', amount: 10500 },
  { month: 'Nov', amount: 11200 },
  { month: 'Dec', amount: 12000 },
  { month: 'Jan', amount: 12500 },
];

const contributions = [
  { id: 1, date: 'Jan 25, 2026', amount: 500, type: 'manual', note: 'Monthly contribution' },
  { id: 2, date: 'Dec 25, 2025', amount: 800, type: 'bonus', note: 'Holiday bonus allocation' },
  { id: 3, date: 'Nov 25, 2025', amount: 200, type: 'manual', note: 'Extra savings' },
  { id: 4, date: 'Oct 25, 2025', amount: 500, type: 'automatic', note: 'Auto-transfer' },
];

export default function GoalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);

  const goal = {
    id: id || '1',
    title: 'Emergency Fund',
    description: 'Build a 6-month emergency fund for financial security',
    targetAmount: 15000,
    currentAmount: 12500,
    startDate: '2024-01-15',
    targetDate: '2024-12-31',
    status: 'on-track',
    category: 'savings',
    priority: 'high',
    monthlyTarget: 500,
    color: 'emerald',
  };

  const percentage = Math.round((goal.currentAmount / goal.targetAmount) * 100);
  const remaining = goal.targetAmount - goal.currentAmount;
  const monthsRemaining = 11;
  const requiredMonthly = Math.ceil(remaining / monthsRemaining);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/goals')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{goal.title}</h1>
          <p className="text-slate-500 mt-1">{goal.description}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowContributeModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Contribute
          </Button>
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? 'Cancel' : 'Edit'}
          </Button>
          <Button variant="outline" className="text-red-600">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Progress</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{percentage}%</h3>
            <div className="mt-3 h-2 w-full bg-slate-100 rounded-full">
              <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${percentage}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Current Amount</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${goal.currentAmount.toLocaleString()}</h3>
            <p className="text-sm text-emerald-600 mt-2">+$500 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Remaining</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${remaining.toLocaleString()}</h3>
            <p className="text-sm text-slate-500 mt-2">to reach target</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Monthly Target</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${requiredMonthly}</h3>
            <p className="text-sm text-slate-500 mt-2">for {monthsRemaining} months</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Progress Over Time</CardTitle>
              <CardDescription>Your savings growth trajectory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Goal Details */}
          <Card>
            <CardHeader>
              <CardTitle>Goal Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Goal Name</Label>
                {isEditing ? (
                  <Input defaultValue={goal.title} />
                ) : (
                  <p className="font-medium text-slate-900">{goal.title}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                {isEditing ? (
                  <textarea 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm min-h-[80px]"
                    defaultValue={goal.description}
                  />
                ) : (
                  <p className="text-slate-600">{goal.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Target Amount</Label>
                  {isEditing ? (
                    <Input type="number" defaultValue={goal.targetAmount} />
                  ) : (
                    <p className="font-medium text-slate-900">${goal.targetAmount.toLocaleString()}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Monthly Contribution</Label>
                  {isEditing ? (
                    <Input type="number" defaultValue={goal.monthlyTarget} />
                  ) : (
                    <p className="font-medium text-slate-900">${goal.monthlyTarget}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  {isEditing ? (
                    <Input type="date" defaultValue={goal.startDate} />
                  ) : (
                    <p className="font-medium text-slate-900">{goal.startDate}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Target Date</Label>
                  {isEditing ? (
                    <Input type="date" defaultValue={goal.targetDate} />
                  ) : (
                    <p className="font-medium text-slate-900">{goal.targetDate}</p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="pt-4">
                  <Button>Save Changes</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contribution History */}
          <Card>
            <CardHeader>
              <CardTitle>Contribution History</CardTitle>
              <CardDescription>Recent deposits toward this goal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contributions.map((contrib) => (
                  <div key={contrib.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <DollarSign className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{contrib.note}</p>
                        <p className="text-sm text-slate-500">{contrib.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">+${contrib.amount}</p>
                      <Badge variant="outline" className="text-xs">{contrib.type}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">View All Contributions</Button>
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
              <Badge variant="success" className="w-full justify-center py-2 capitalize">
                {goal.status}
              </Badge>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Category</span>
                <Badge variant="outline" className="capitalize">{goal.category}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Priority</span>
                <Badge variant="default" className="capitalize">{goal.priority}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Time Remaining</span>
                <span className="text-sm font-medium text-slate-900">{monthsRemaining} months</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Avg Monthly</span>
                <span className="text-sm font-medium text-slate-900">$450</span>
              </div>
            </CardContent>
          </Card>

          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">25% Complete</p>
                    <p className="text-xs text-slate-500">Achieved Sep 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">50% Complete</p>
                    <p className="text-xs text-slate-500">Achieved Nov 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 shrink-0 animate-pulse"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">75% Complete</p>
                    <p className="text-xs text-slate-500">Target: Mar 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-slate-300 shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">100% Complete</p>
                    <p className="text-xs text-slate-500">Target: Dec 2026</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => setShowContributeModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Contribution
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Set Reminder
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Target className="h-4 w-4 mr-2" />
                Adjust Target
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contribute Modal */}
      {showContributeModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Add Contribution</CardTitle>
              <CardDescription>Record a deposit toward your goal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Note (Optional)</Label>
                <Input placeholder="e.g., Bonus allocation" />
              </div>
              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Add Contribution</Button>
                <Button variant="outline" className="flex-1" onClick={() => setShowContributeModal(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
