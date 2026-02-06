import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Info, HelpCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const savingsData = [
  { name: 'Aug', rate: 12 },
  { name: 'Sep', rate: 15 },
  { name: 'Oct', rate: 10 },
  { name: 'Nov', rate: 18 },
  { name: 'Dec', rate: 25 }, // Bonus month
  { name: 'Jan', rate: 15 },
];

const InsightCard = ({ title, score, status, description, tip }: any) => (
    <Card>
        <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
                <CardTitle className="text-lg text-slate-700">{title}</CardTitle>
                <Info className="h-4 w-4 text-slate-400" />
            </div>
        </CardHeader>
        <CardContent>
             <div className="flex items-baseline gap-2 mb-2">
                 <span className="text-3xl font-bold text-slate-900">{score}</span>
                 <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${status === 'Excellent' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                     {status}
                 </span>
             </div>
             <p className="text-sm text-slate-500 mb-4">{description}</p>
             <div className="bg-slate-50 p-3 rounded-lg flex gap-3">
                 <HelpCircle className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                 <p className="text-xs text-slate-600">
                     <span className="font-semibold text-indigo-900">Suggestion:</span> {tip}
                 </p>
             </div>
        </CardContent>
    </Card>
)

export default function Insights() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Insights</h1>
        <p className="text-slate-500 mt-1">Deep dives into your financial behavior, simplified.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InsightCard 
             title="Pressure Index" 
             score="12/100" 
             status="Excellent" 
             description="Your fixed costs are very low compared to your income, giving you high flexibility."
             tip="You have room to increase investments without risking monthly stability."
          />
          <InsightCard 
             title="Liquidity Buffer" 
             score="6.5 mo" 
             status="Solid" 
             description="You can cover 6.5 months of expenses with your current cash reserves."
             tip="Consider moving 1 month of expenses into a higher yield account."
          />
          <InsightCard 
             title="Debt Service Ratio" 
             score="28%" 
             status="Healthy" 
             description="28% of your income goes to debt repayment."
             tip="This is good. Anything below 30% is considered sustainable by lenders."
          />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
              <CardHeader>
                  <CardTitle>Savings Rate Trend</CardTitle>
                  <CardDescription>Percentage of income saved monthly</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={savingsData}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} unit="%" />
                              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                              <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                                  {savingsData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.rate > 15 ? '#10b981' : '#6366f1'} />
                                  ))}
                              </Bar>
                          </BarChart>
                      </ResponsiveContainer>
                  </div>
              </CardContent>
          </Card>

           <Card>
              <CardHeader>
                  <CardTitle>Income Distribution</CardTitle>
                  <CardDescription>Where your money goes (Last 30 days)</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-5 mt-4">
                      <div>
                          <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-600">Needs (Housing, Food, Bills)</span>
                              <span className="font-semibold text-slate-900">45%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-slate-900 w-[45%]"></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-600">Wants (Dining, Shopping)</span>
                              <span className="font-semibold text-slate-900">30%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-indigo-500 w-[30%]"></div>
                          </div>
                      </div>
                       <div>
                          <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-600">Savings & Debt</span>
                              <span className="font-semibold text-slate-900">25%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 w-[25%]"></div>
                          </div>
                      </div>
                  </div>
                  <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-600">
                      You are following the <strong>50/30/20 rule</strong> quite closely. Good job!
                  </div>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
