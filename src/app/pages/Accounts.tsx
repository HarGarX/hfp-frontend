import React from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Plus, CreditCard, Building, Wallet, MoreHorizontal, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const AccountCard = ({ id, type, name, balance, number, color }: any) => (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
        <div className={`h-2 w-full ${color}`}></div>
        <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-lg ${color.replace('bg-', 'bg-opacity-10 bg-').replace('500', '100 text-' + color.replace('bg-', ''))}`}>
                     {type === 'bank' && <Building className={`h-6 w-6 text-${color.replace('bg-', '600')}`} />}
                     {type === 'credit' && <CreditCard className={`h-6 w-6 text-${color.replace('bg-', '600')}`} />}
                     {type === 'cash' && <Wallet className={`h-6 w-6 text-${color.replace('bg-', '600')}`} />}
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </div>
            <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">{name}</p>
                <h3 className="text-2xl font-bold text-slate-900">{balance}</h3>
                <p className="text-xs text-slate-400 font-mono tracking-wider">•••• {number}</p>
            </div>
        </CardContent>
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
            <span className="text-xs text-slate-500 font-medium">Updated 2h ago</span>
            <Link to={`/accounts/${id}`}>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-indigo-600 hover:text-indigo-700 hover:bg-transparent font-medium text-xs flex items-center gap-1">
                    View Details <ArrowRight className="h-3 w-3" />
                </Button>
            </Link>
        </div>
    </Card>
)

export default function Accounts() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Accounts</h1>
          <p className="text-slate-500 mt-1">Manage your connected bank accounts and wallets.</p>
        </div>
        <Button>
            <Plus className="h-4 w-4 mr-2" />
            Connect Account
        </Button>
      </div>

      <div className="space-y-6">
          <h2 className="text-lg font-semibold text-slate-900">Liquid Assets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AccountCard id="1" type="bank" name="Main Checking" balance="$8,450.20" number="4582" color="bg-indigo-500" />
              <AccountCard id="2" type="bank" name="Joint Savings" balance="$24,100.00" number="9921" color="bg-emerald-500" />
              <AccountCard id="3" type="cash" name="Petty Cash" balance="$450.00" number="--" color="bg-slate-500" />
          </div>

          <h2 className="text-lg font-semibold text-slate-900 mt-8">Investments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AccountCard id="4" type="bank" name="Vanguard Index" balance="$105,240.55" number="1122" color="bg-blue-500" />
              <AccountCard id="5" type="bank" name="Kids Education Fund" balance="$12,500.00" number="5543" color="bg-sky-500" />
          </div>

           <h2 className="text-lg font-semibold text-slate-900 mt-8">Liabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AccountCard id="6" type="credit" name="Amex Platinum" balance="-$1,240.00" number="8876" color="bg-rose-500" />
          </div>
      </div>
    </div>
  );
}
