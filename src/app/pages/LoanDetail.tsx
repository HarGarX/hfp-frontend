import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ArrowLeft, Edit, Trash2, DollarSign, Calendar, TrendingDown, Check } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const balanceHistory = [
  { month: 'Aug', balance: 215000 },
  { month: 'Sep', balance: 213200 },
  { month: 'Oct', balance: 211500 },
  { month: 'Nov', balance: 209800 },
  { month: 'Dec', balance: 208100 },
  { month: 'Jan', balance: 210000 },
];

const payments = [
  { id: 1, date: 'Jan 1, 2026', amount: 1850, principal: 950, interest: 900, balance: 210000, status: 'paid' },
  { id: 2, date: 'Dec 1, 2025', amount: 1850, principal: 945, interest: 905, balance: 210950, status: 'paid' },
  { id: 3, date: 'Nov 1, 2025', amount: 1850, principal: 940, interest: 910, balance: 211895, status: 'paid' },
  { id: 4, date: 'Oct 1, 2025', amount: 1850, principal: 935, interest: 915, balance: 212835, status: 'paid' },
];

export default function LoanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const loan = {
    id: id || '1',
    name: 'Home Mortgage',
    lender: 'Chase Bank',
    type: 'Mortgage',
    originalAmount: 350000,
    currentBalance: 210000,
    interestRate: 3.5,
    monthlyPayment: 1850,
    startDate: '2020-01-15',
    endDate: '2050-01-15',
    remainingPayments: 288,
    status: 'active',
    accountNumber: '****1234',
  };

  const progress = ((loan.originalAmount - loan.currentBalance) / loan.originalAmount) * 100;
  const totalPaid = loan.originalAmount - loan.currentBalance;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/loans')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{loan.name}</h1>
          <p className="text-slate-500 mt-1">{loan.lender} • {loan.accountNumber}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" className="text-red-600">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Current Balance</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${loan.currentBalance.toLocaleString()}</h3>
            <p className="text-sm text-slate-500 mt-2">{progress.toFixed(1)}% paid off</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Monthly Payment</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">${loan.monthlyPayment}</h3>
            <p className="text-sm text-slate-500 mt-2">Due on 1st</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Interest Rate</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loan.interestRate}%</h3>
            <p className="text-sm text-slate-500 mt-2">APR</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500 font-medium">Remaining</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loan.remainingPayments}</h3>
            <p className="text-sm text-slate-500 mt-2">payments</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Balance Over Time</CardTitle>
              <CardDescription>Your loan paydown progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={balanceHistory}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                    <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Recent payments and breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {payments.map((payment) => (
                  <div key={payment.id} className="p-4 border border-slate-100 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                          <Check className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">${payment.amount} Payment</p>
                          <p className="text-sm text-slate-500">{payment.date}</p>
                        </div>
                      </div>
                      <Badge variant="success">{payment.status}</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Principal</p>
                        <p className="font-medium text-slate-900">${payment.principal}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Interest</p>
                        <p className="font-medium text-slate-900">${payment.interest}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Balance</p>
                        <p className="font-medium text-slate-900">${payment.balance.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">View All Payments</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Loan Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Original Amount</span>
                <span className="font-medium text-slate-900">${loan.originalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Total Paid</span>
                <span className="font-medium text-emerald-600">${totalPaid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Loan Type</span>
                <span className="font-medium text-slate-900">{loan.type}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Start Date</span>
                <span className="font-medium text-slate-900">{loan.startDate}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Payoff Date</span>
                <span className="font-medium text-slate-900">{loan.endDate}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payoff Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium text-slate-900">{progress.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full">
                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  <p>At current pace, you'll be debt-free by:</p>
                  <p className="font-bold text-slate-900 mt-1">{loan.endDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <DollarSign className="h-4 w-4 mr-2" />
                Make Extra Payment
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <TrendingDown className="h-4 w-4 mr-2" />
                Payoff Calculator
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Payment Schedule
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
