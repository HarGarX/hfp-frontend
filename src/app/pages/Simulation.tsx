import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { RefreshCw, PlayCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Simulation() {
  const [monthlySavings, setMonthlySavings] = useState(2000);
  const [majorPurchase, setMajorPurchase] = useState(0);
  const [investmentReturn, setInvestmentReturn] = useState(7);

  // Generate projection data
  const generateData = () => {
    const data = [];
    let currentBalance = 50000;
    const months = 24;

    for (let i = 0; i <= months; i++) {
       // Apply return
       currentBalance = currentBalance * (1 + (investmentReturn / 100 / 12));
       // Add savings
       currentBalance += monthlySavings;
       
       // Deduct major purchase at month 6
       if (i === 6) currentBalance -= majorPurchase;

       data.push({
           month: i,
           balance: Math.round(currentBalance)
       });
    }
    return data;
  };

  const data = generateData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Scenario Simulator</h1>
        <p className="text-slate-500 mt-1">"What if" playground. See how decisions affect your future.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls */}
          <Card className="h-fit">
              <CardHeader>
                  <CardTitle>Adjust Variables</CardTitle>
                  <CardDescription>Tweak parameters to see impact.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                  <div>
                      <div className="flex justify-between mb-2">
                         <Label>Monthly Savings</Label>
                         <span className="font-semibold text-indigo-600">${monthlySavings}</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="5000" 
                        step="100" 
                        value={monthlySavings}
                        onChange={(e) => setMonthlySavings(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                  </div>

                  <div>
                      <div className="flex justify-between mb-2">
                         <Label>Major Purchase (Month 6)</Label>
                         <span className="font-semibold text-indigo-600">${majorPurchase}</span>
                      </div>
                       <input 
                        type="range" 
                        min="0" 
                        max="50000" 
                        step="1000" 
                        value={majorPurchase}
                        onChange={(e) => setMajorPurchase(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                  </div>

                  <div>
                      <div className="flex justify-between mb-2">
                         <Label>Investment Return (%)</Label>
                         <span className="font-semibold text-indigo-600">{investmentReturn}%</span>
                      </div>
                       <input 
                        type="range" 
                        min="0" 
                        max="15" 
                        step="0.5" 
                        value={investmentReturn}
                        onChange={(e) => setInvestmentReturn(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                      <Button className="w-full" onClick={() => { setMonthlySavings(2000); setMajorPurchase(0); setInvestmentReturn(7); }}>
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Reset Defaults
                      </Button>
                  </div>
              </CardContent>
          </Card>

          {/* Visualization */}
          <div className="lg:col-span-2 space-y-6">
              <Card>
                  <CardHeader>
                      <CardTitle>Projected Balance (2 Years)</CardTitle>
                      <CardDescription>Estimated growth based on your inputs.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="month" 
                                label={{ value: 'Months', position: 'insideBottomRight', offset: -5 }} 
                                tickLine={false}
                                axisLine={false}
                                tick={{fill: '#64748b', fontSize: 12}}
                            />
                            <YAxis 
                                tickFormatter={(val) => `$${val/1000}k`} 
                                tickLine={false}
                                axisLine={false}
                                tick={{fill: '#64748b', fontSize: 12}}
                            />
                            <Tooltip 
                                formatter={(value: number) => [`$${value.toLocaleString()}`, "Balance"]}
                                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                            />
                            <Area type="monotone" dataKey="balance" stroke="#4f46e5" fillOpacity={1} fill="url(#colorBalance)" animationDuration={500} />
                            </AreaChart>
                        </ResponsiveContainer>
                      </div>
                  </CardContent>
              </Card>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-emerald-50 border-emerald-100">
                      <CardContent className="p-6">
                          <p className="text-emerald-700 font-medium text-sm">Projected Total (24mo)</p>
                          <p className="text-3xl font-bold text-emerald-900 mt-2">${data[data.length-1].balance.toLocaleString()}</p>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardContent className="p-6">
                          <p className="text-slate-500 font-medium text-sm">Total Contributed</p>
                          <p className="text-3xl font-bold text-slate-900 mt-2">${(monthlySavings * 24).toLocaleString()}</p>
                      </CardContent>
                  </Card>
              </div>
          </div>
      </div>
    </div>
  );
}
