import React from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Landmark, AlertCircle, CheckCircle2 } from "lucide-react";

const LoanItem = ({ id, title, provider, balance, original, rate, monthly, status }: any) => {
    const progress = ((original - balance) / original) * 100;
    
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 hidden sm:block">
                            <Landmark className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                                {status === 'Good' && <Badge variant="success" className="gap-1"><CheckCircle2 className="h-3 w-3"/> On Track</Badge>}
                            </div>
                            <p className="text-sm text-slate-500">{provider} • {rate}% APR</p>
                        </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6">
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase">Balance</p>
                            <p className="font-bold text-slate-900 text-lg">${balance.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase">Monthly</p>
                            <p className="font-medium text-slate-700">${monthly}</p>
                        </div>
                        <div className="col-span-2 sm:col-span-2">
                             <div className="flex justify-between text-xs mb-2">
                                <span className="text-slate-500">Progress</span>
                                <span className="font-medium text-slate-900">{Math.round(progress)}% Paid</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                         <Link to={`/loans/${id}`}>
                            <Button variant="outline">Details</Button>
                         </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default function Loans() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Loans & Liabilities</h1>
          <p className="text-slate-500 mt-1">Clear overview of your obligations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="bg-slate-900 text-white border-slate-800">
               <CardContent className="p-6">
                   <p className="text-indigo-200 text-sm font-medium">Total Debt</p>
                   <h2 className="text-3xl font-bold mt-2">$245,000</h2>
                   <p className="text-slate-400 text-xs mt-2">Mortgage makes up 85% of this.</p>
               </CardContent>
           </Card>
           <Card>
               <CardContent className="p-6">
                   <p className="text-slate-500 text-sm font-medium">Debt-to-Income Ratio</p>
                   <div className="flex items-end gap-2 mt-2">
                       <h2 className="text-3xl font-bold text-slate-900">28%</h2>
                       <span className="mb-1 text-emerald-600 text-sm font-medium">Healthy</span>
                   </div>
               </CardContent>
           </Card>
           <Card>
               <CardContent className="p-6">
                   <p className="text-slate-500 text-sm font-medium">Next Payment</p>
                   <h2 className="text-3xl font-bold text-slate-900 mt-2">Mar 1</h2>
                   <p className="text-slate-500 text-xs mt-2">$2,100 total due</p>
               </CardContent>
           </Card>
      </div>

      <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Active Loans</h2>
          <LoanItem 
             id="1"
             title="Home Mortgage" 
             provider="Chase Bank" 
             balance={210000} 
             original={350000} 
             rate={3.5} 
             monthly={1850} 
             status="Good"
          />
          <LoanItem 
             id="2"
             title="Tesla Model Y" 
             provider="Tesla Finance" 
             balance={28000} 
             original={45000} 
             rate={4.2} 
             monthly={650} 
             status="Good"
          />
           <LoanItem 
             id="3"
             title="Student Loan" 
             provider="Navient" 
             balance={7000} 
             original={25000} 
             rate={5.1} 
             monthly={250} 
             status="Good"
          />
      </div>
    </div>
  );
}
