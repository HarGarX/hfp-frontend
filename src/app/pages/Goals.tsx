import React from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Plus, Target, Calendar, TrendingUp } from "lucide-react";

const GoalCard = ({ id, title, target, current, deadline, icon: Icon, color }: any) => {
    const percentage = Math.min(100, Math.round((current / target) * 100));
    
    return (
        <Link to={`/goals/${id}`}>
          <Card className="flex flex-col hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-xl ${color.bg} ${color.text}`}>
                        <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Target</span>
                        <p className="font-bold text-slate-900">${target.toLocaleString()}</p>
                    </div>
                </div>
                <div className="mt-4">
                    <CardTitle className="text-xl">{title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3" /> Target: {deadline}
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent className="pb-6 flex-1">
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-slate-700">${current.toLocaleString()} saved</span>
                        <span className="font-bold text-slate-900">{percentage}%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ease-out ${color.bar}`} style={{ width: `${percentage}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 pt-2">
                        You're on track! Save <span className="font-medium text-slate-900">$450/mo</span> to reach this goal.
                    </p>
                 </div>
            </CardContent>
            <CardFooter className="pt-0">
                <Button className="w-full" variant="outline" onClick={(e) => e.preventDefault()}>Contribute</Button>
            </CardFooter>
          </Card>
        </Link>
    );
}

export default function Goals() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Goals</h1>
          <p className="text-slate-500 mt-1">Visualizing your dreams and tracking progress.</p>
        </div>
        <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GoalCard 
            id="1"
            title="Emergency Fund" 
            target={15000} 
            current={12500} 
            deadline="Dec 2024" 
            icon={Target}
            color={{ bg: 'bg-emerald-50', text: 'text-emerald-600', bar: 'bg-emerald-500' }}
          />
          <GoalCard 
            id="2"
            title="Summer Vacation" 
            target={5000} 
            current={1200} 
            deadline="Jul 2024" 
            icon={TrendingUp}
            color={{ bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-500' }}
          />
          <GoalCard 
            id="3"
            title="New Home Downpayment" 
            target={80000} 
            current={32000} 
            deadline="Aug 2026" 
            icon={Target}
            color={{ bg: 'bg-indigo-50', text: 'text-indigo-600', bar: 'bg-indigo-500' }}
          />
           <Card className="flex flex-col items-center justify-center border-dashed border-2 border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-300 transition-colors cursor-pointer min-h-[300px]">
               <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-indigo-600">
                   <Plus className="h-6 w-6" />
               </div>
               <h3 className="font-semibold text-slate-900">Add New Goal</h3>
               <p className="text-sm text-slate-500">Saving for something special?</p>
           </Card>
      </div>
    </div>
  );
}
