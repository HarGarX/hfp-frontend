import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { User, Mail, Lock, Shield, Activity, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { currentUser, household } = useApp();
  const [showPassword, setShowPassword] = useState(false);

  // Mock activity data
  const recentActivity = [
    { action: 'Updated transaction', date: '2 hours ago', type: 'edit' },
    { action: 'Created new goal', date: 'Yesterday', type: 'create' },
    { action: 'Logged in', date: '2 days ago', type: 'login' },
    { action: 'Changed password', date: '1 week ago', type: 'security' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'security':
        return <Shield className="h-4 w-4 text-red-600" />;
      case 'create':
        return <Activity className="h-4 w-4 text-emerald-600" />;
      case 'edit':
        return <Activity className="h-4 w-4 text-indigo-600" />;
      default:
        return <Activity className="h-4 w-4 text-slate-600" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profile</h1>
        <p className="text-slate-500 mt-1">Manage your account and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your profile details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              {currentUser?.avatarUrl ? (
                <img 
                  src={currentUser.avatarUrl} 
                  alt={currentUser.name} 
                  className="h-20 w-20 rounded-full object-cover border-2 border-slate-200" 
                />
              ) : (
                <div className="h-20 w-20 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-2xl">
                  {currentUser?.name?.charAt(0) || 'U'}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <Button variant="outline" size="sm">Change Photo</Button>
                <Button variant="ghost" size="sm" className="text-red-600">Remove</Button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={currentUser?.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="alex@example.com" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <select 
                id="timezone"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>America/New_York (EST)</option>
                <option>America/Los_Angeles (PST)</option>
                <option>Europe/London (GMT)</option>
                <option>Asia/Tokyo (JST)</option>
              </select>
            </div>

            <div className="pt-4 flex gap-3">
              <Button variant="primary">Save Changes</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Info Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Account Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Status</span>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Role</span>
                <Badge variant="default">{currentUser?.role}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Member Since</span>
                <span className="text-sm font-medium text-slate-900">Jan 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Household</span>
                <span className="text-sm font-medium text-slate-900">{household?.name}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  ✓
                </div>
                <span className="text-slate-600">Email verified</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-6 w-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                  ✗
                </div>
                <span className="text-slate-600">Phone not verified</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2">
                Verify Phone
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>Keep your account secure.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Change Password */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Change Password</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <div className="relative">
                  <Input 
                    id="current-password" 
                    type={showPassword ? "text" : "password"} 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div></div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Lock className="h-4 w-4" />
              Update Password
            </Button>
          </div>

          {/* Two-Factor Authentication */}
          <div className="pt-6 border-t border-slate-100">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Two-Factor Authentication</h3>
                <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
              </div>
              <Badge variant="outline" className="text-slate-500">Not Enabled</Badge>
            </div>
            <Button variant="outline" className="mt-4 gap-2">
              <Shield className="h-4 w-4" />
              Enable 2FA
            </Button>
          </div>

          {/* Active Sessions */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4">Active Sessions</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">MacBook Pro • Chrome</p>
                    <p className="text-xs text-slate-500">San Francisco, US • Active now</p>
                  </div>
                </div>
                <Badge variant="success">Current</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">iPhone 14 • Safari</p>
                    <p className="text-xs text-slate-500">San Francisco, US • 2 hours ago</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-red-600">Revoke</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your account activity history.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 py-2">
                <div className="p-2 bg-slate-50 rounded-lg">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                  <p className="text-xs text-slate-500">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">View Full History</Button>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-700">Danger Zone</CardTitle>
          <CardDescription>Irreversible actions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3 p-4 border border-red-100 rounded-lg bg-red-50">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-slate-900 text-sm">Delete Account</p>
              <p className="text-xs text-slate-500 mt-1">
                Once you delete your account, there is no going back. All your data will be permanently removed.
              </p>
            </div>
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 shrink-0">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
