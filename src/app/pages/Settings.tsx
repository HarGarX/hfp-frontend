import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { User, Shield, Bell, Moon, Lock, Users, Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Manage household preferences and roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-1">
              <Button variant="ghost" className="w-full justify-start font-medium text-indigo-600 bg-indigo-50">General</Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-slate-600">Household & Roles</Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-slate-600">Notifications</Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-slate-600">Security</Button>
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-6">
              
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
                  </CardContent>
              </Card>

              {/* Household */}
              <Card>
                  <CardHeader>
                      <CardTitle>Household Members</CardTitle>
                      <CardDescription>Manage access and permissions.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {[
                          { name: "Alex Smith", role: "Head", email: "alex@example.com", avatar: "AS" },
                          { name: "Sam Smith", role: "Partner", email: "sam@example.com", avatar: "SS" },
                          { name: "Leo Smith", role: "Child", email: "leo@example.com", avatar: "LS" },
                      ].map((member, i) => (
                          <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                              <div className="flex items-center gap-3">
                                  <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                                      {member.avatar}
                                  </div>
                                  <div>
                                      <p className="font-medium text-slate-900 text-sm">{member.name}</p>
                                      <p className="text-xs text-slate-500">{member.email}</p>
                                  </div>
                              </div>
                              <div className="flex items-center gap-2">
                                  <Badge variant="secondary">{member.role}</Badge>
                                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                      <SettingsIcon className="h-4 w-4" />
                                  </Button>
                              </div>
                          </div>
                      ))}
                      <Button variant="outline" className="w-full">
                          <Users className="h-4 w-4 mr-2" /> Invite Member
                      </Button>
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
                          <Button variant="outline" size="sm">System Default</Button>
                       </div>
                       <div className="flex items-center justify-between">
                          <div>
                              <p className="font-medium text-slate-900 text-sm">Currency</p>
                              <p className="text-slate-500 text-xs">Display currency for all accounts</p>
                          </div>
                          <Button variant="outline" size="sm">USD ($)</Button>
                       </div>
                  </CardContent>
              </Card>

          </div>
      </div>
    </div>
  );
}
