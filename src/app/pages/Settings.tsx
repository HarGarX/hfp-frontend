import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { User, Shield, Bell, Moon, Lock, Users, Settings as SettingsIcon, Crown } from "lucide-react";

type TabType = 'general' | 'household' | 'notifications' | 'security';

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>('general');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Manage household preferences and roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-1">
              <Button 
                variant="ghost" 
                className={`w-full justify-start ${activeTab === 'general' ? 'font-medium text-indigo-600 bg-indigo-50' : 'font-normal text-slate-600'}`}
                onClick={() => setActiveTab('general')}
              >
                General
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start ${activeTab === 'household' ? 'font-medium text-indigo-600 bg-indigo-50' : 'font-normal text-slate-600'}`}
                onClick={() => setActiveTab('household')}
              >
                Household & Roles
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start ${activeTab === 'notifications' ? 'font-medium text-indigo-600 bg-indigo-50' : 'font-normal text-slate-600'}`}
                onClick={() => setActiveTab('notifications')}
              >
                Notifications
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start ${activeTab === 'security' ? 'font-medium text-indigo-600 bg-indigo-50' : 'font-normal text-slate-600'}`}
                onClick={() => setActiveTab('security')}
              >
                Security
              </Button>
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-6">
              {activeTab === 'general' && <GeneralSettings />}
              {activeTab === 'household' && <HouseholdSettings />}
              {activeTab === 'notifications' && <NotificationSettings />}
              {activeTab === 'security' && <SecuritySettings />}
          </div>
      </div>
    </div>
  );
}

function GeneralSettings() {
  return (
    <>
      {/* Profile */}
      <Card>
          <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                      <User className="h-8 w-8" />
                  </div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input defaultValue="Alex Smith" />
                  </div>
                  <div className="space-y-2">
                      <Label>Email</Label>
                      <Input defaultValue="alex@example.com" />
                  </div>
              </div>
              <div className="pt-2">
                  <Button>Save Changes</Button>
              </div>
          </CardContent>
      </Card>

       {/* Preferences */}
       <Card>
          <CardHeader>
              <CardTitle>Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
               <div className="flex items-center justify-between">
                  <div>
                      <p className="font-medium text-slate-900 text-sm">Dark Mode</p>
                      <p className="text-slate-500 text-xs">Switch between light and dark themes</p>
                  </div>
                  <Button variant="outline" size="sm">
                      <Moon className="h-4 w-4 mr-2" /> Toggle
                  </Button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                      <p className="font-medium text-slate-900 text-sm">Currency</p>
                      <p className="text-slate-500 text-xs">Default currency for all accounts</p>
                  </div>
                  <select className="border rounded px-3 py-1.5 text-sm">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                  </select>
              </div>
          </CardContent>
      </Card>
    </>
  );
}

function HouseholdSettings() {
  return (
    <>
      <Card>
          <CardHeader>
              <CardTitle>Household Information</CardTitle>
              <CardDescription>Manage your household details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="space-y-2">
                  <Label>Household Name</Label>
                  <Input defaultValue="Smith Family" />
              </div>
              <div className="space-y-2">
                  <Label>Description</Label>
                  <Input defaultValue="Primary household for Alex & Sam Smith" />
              </div>
              <div className="pt-2">
                  <Button>Update Household</Button>
              </div>
          </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle>Household Members</CardTitle>
              <CardDescription>Manage access and permissions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {[
                  { name: "Alex Smith", role: "Admin", email: "alex@example.com", avatar: "AS", isOwner: true },
                  { name: "Sam Smith", role: "Member", email: "sam@example.com", avatar: "SS", isOwner: false },
                  { name: "Leo Smith", role: "Viewer", email: "leo@example.com", avatar: "LS", isOwner: false },
              ].map((member, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                      <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                              {member.avatar}
                          </div>
                          <div>
                              <div className="flex items-center gap-2">
                                  <p className="font-medium text-slate-900 text-sm">{member.name}</p>
                                  {member.isOwner && <Crown className="h-3 w-3 text-yellow-500" />}
                              </div>
                              <p className="text-xs text-slate-500">{member.email}</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-2">
                          <Badge variant="secondary">{member.role}</Badge>
                          {!member.isOwner && (
                              <Button variant="ghost" size="sm" className="text-rose-600">
                                  Remove
                              </Button>
                          )}
                      </div>
                  </div>
              ))}
              <Button variant="outline" className="w-full">
                  <Users className="h-4 w-4 mr-2" /> Invite Member
              </Button>
          </CardContent>
      </Card>

      <Card className="border-rose-200 bg-rose-50/50">
          <CardHeader>
              <CardTitle className="text-rose-900">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent>
              <Button variant="destructive">Leave Household</Button>
          </CardContent>
      </Card>
    </>
  );
}

function NotificationSettings() {
  return (
    <>
      <Card>
          <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>Control when you receive email notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {[
                  { title: "Weekly Digest", description: "Summary of your financial activity", enabled: true },
                  { title: "Budget Alerts", description: "When you exceed budget limits", enabled: true },
                  { title: "Goal Milestones", description: "When you reach savings milestones", enabled: true },
                  { title: "Payment Reminders", description: "Upcoming loan and bill payments", enabled: false },
                  { title: "Account Sync", description: "When accounts are synced or fail", enabled: true },
              ].map((notif, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                      <div>
                          <p className="font-medium text-slate-900 text-sm">{notif.title}</p>
                          <p className="text-slate-500 text-xs">{notif.description}</p>
                      </div>
                      <input type="checkbox" defaultChecked={notif.enabled} className="h-4 w-4" />
                  </div>
              ))}
          </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle>Push Notifications</CardTitle>
              <CardDescription>Mobile and desktop notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {[
                  { title: "Real-time Transactions", description: "Get notified instantly for new transactions" },
                  { title: "Critical Alerts", description: "Overdrafts, suspicious activity" },
              ].map((notif, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                      <div>
                          <p className="font-medium text-slate-900 text-sm">{notif.title}</p>
                          <p className="text-slate-500 text-xs">{notif.description}</p>
                      </div>
                      <input type="checkbox" className="h-4 w-4" />
                  </div>
              ))}
          </CardContent>
      </Card>
    </>
  );
}

function SecuritySettings() {
  return (
    <>
      <Card>
          <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your account password</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="space-y-2">
                  <Label>Current Password</Label>
                  <Input type="password" />
              </div>
              <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input type="password" />
              </div>
              <div className="space-y-2">
                  <Label>Confirm New Password</Label>
                  <Input type="password" />
              </div>
              <div className="pt-2">
                  <Button>Update Password</Button>
              </div>
          </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                  <div>
                      <p className="font-medium text-slate-900 text-sm">2FA Status</p>
                      <p className="text-slate-500 text-xs">Currently disabled</p>
                  </div>
                  <Button variant="outline">
                      <Shield className="h-4 w-4 mr-2" /> Enable 2FA
                  </Button>
              </div>
          </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
              <CardDescription>Manage your logged-in devices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {[
                  { device: "MacBook Pro", location: "San Francisco, CA", time: "Active now", current: true },
                  { device: "iPhone 13", location: "San Francisco, CA", time: "2 hours ago", current: false },
              ].map((session, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                      <div>
                          <div className="flex items-center gap-2">
                              <p className="font-medium text-slate-900 text-sm">{session.device}</p>
                              {session.current && <Badge variant="success" className="text-[10px]">Current</Badge>}
                          </div>
                          <p className="text-xs text-slate-500">{session.location} • {session.time}</p>
                      </div>
                      {!session.current && (
                          <Button variant="ghost" size="sm" className="text-rose-600">
                              Revoke
                          </Button>
                      )}
                  </div>
              ))}
          </CardContent>
      </Card>

      <Card className="border-rose-200 bg-rose-50/50">
          <CardHeader>
              <CardTitle className="text-rose-900">Delete Account</CardTitle>
              <CardDescription>Permanently delete your account and all data</CardDescription>
          </CardHeader>
          <CardContent>
              <Button variant="destructive">Delete My Account</Button>
          </CardContent>
      </Card>
    </>
  );
}
