import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Bell, Check, Clock, AlertTriangle, Info } from "lucide-react";
import { cn } from "../lib/utils";

const NOTIFICATIONS = [
  { id: 1, title: 'Unusual Expense Detected', message: '$240 at Electronics Store was flagged as unusual for your "Food" category.', type: 'alert', time: '10 min ago', read: false },
  { id: 2, title: 'Savings Goal Reached', message: 'Congratulations! You hit your $5,000 Vacation goal.', type: 'success', time: '2 hours ago', read: false },
  { id: 3, title: 'Bill Due Tomorrow', message: 'Electric bill ($124.50) is due tomorrow.', type: 'info', time: '5 hours ago', read: true },
  { id: 4, title: 'Weekly Digest Ready', message: 'Your weekly financial summary is available.', type: 'info', time: 'Yesterday', read: true },
  { id: 5, title: 'Interest Rate Update', message: 'Your savings account rate increased to 4.5% APY.', type: 'success', time: '2 days ago', read: true },
];

export default function Notifications() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? NOTIFICATIONS : filter === 'unread' ? NOTIFICATIONS.filter(n => !n.read) : NOTIFICATIONS;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-slate-500 mt-1">Stay updated, without the noise.</p>
        </div>
        <Button variant="outline">Mark all as read</Button>
      </div>

      <div className="flex gap-2">
          <Button variant={filter === 'all' ? 'primary' : 'ghost'} size="sm" onClick={() => setFilter('all')}>All</Button>
          <Button variant={filter === 'unread' ? 'primary' : 'ghost'} size="sm" onClick={() => setFilter('unread')}>Unread</Button>
      </div>

      <div className="space-y-4">
          {filtered.map((note) => (
              <Card key={note.id} className={cn("transition-colors", !note.read ? "bg-white border-indigo-100 shadow-sm" : "bg-slate-50 border-slate-200")}>
                  <CardContent className="p-4 flex gap-4">
                      <div className={cn("p-2 rounded-full h-fit shrink-0", 
                          note.type === 'alert' ? "bg-rose-100 text-rose-600" :
                          note.type === 'success' ? "bg-emerald-100 text-emerald-600" :
                          "bg-blue-100 text-blue-600"
                      )}>
                          {note.type === 'alert' ? <AlertTriangle className="h-5 w-5" /> :
                           note.type === 'success' ? <Check className="h-5 w-5" /> :
                           <Info className="h-5 w-5" />
                          }
                      </div>
                      <div className="flex-1">
                          <div className="flex justify-between items-start">
                              <h3 className={cn("font-semibold text-sm", !note.read ? "text-slate-900" : "text-slate-600")}>{note.title}</h3>
                              <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {note.time}
                              </span>
                          </div>
                          <p className="text-sm text-slate-500 mt-1 leading-relaxed">{note.message}</p>
                          {!note.read && (
                              <div className="mt-3 flex gap-2">
                                  <Button size="sm" variant="outline" className="h-7 text-xs">Dismiss</Button>
                                  {note.type === 'alert' && <Button size="sm" variant="primary" className="h-7 text-xs bg-rose-600 hover:bg-rose-700">Review Transaction</Button>}
                              </div>
                          )}
                      </div>
                  </CardContent>
              </Card>
          ))}
      </div>
    </div>
  );
}
