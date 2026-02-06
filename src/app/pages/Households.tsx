import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Home, Users, Plus, Settings as SettingsIcon, Trash2, UserPlus, Shield, Crown } from "lucide-react";
import { useApp } from "../context/AppContext";

const HouseholdCard = ({ household, isActive, onSwitch, onEdit }: any) => {
  return (
    <Card className={isActive ? "border-indigo-500 border-2 shadow-md" : ""}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-lg">{household.name}</h3>
                {isActive && <Badge variant="default">Active</Badge>}
              </div>
              <p className="text-sm text-slate-500 mt-1">{household.members.length} members • {household.currency}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => onEdit(household)}>
            <SettingsIcon className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Total Accounts</span>
            <span className="font-medium text-slate-900">8</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Monthly Budget</span>
            <span className="font-medium text-slate-900">$5,240</span>
          </div>
        </div>

        {!isActive && (
          <Button 
            variant="outline" 
            className="w-full mt-4"
            onClick={() => onSwitch(household)}
          >
            Switch to this household
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

const MemberItem = ({ member, onEditRole, onRemove, isCurrentUser }: any) => {
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Head':
        return 'bg-purple-100 text-purple-700';
      case 'Partner':
        return 'bg-blue-100 text-blue-700';
      case 'Admin':
        return 'bg-indigo-100 text-indigo-700';
      case 'Member':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getRoleIcon = (role: string) => {
    if (role === 'Head' || role === 'Admin') return <Crown className="h-3 w-3" />;
    if (role === 'Partner') return <Shield className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
      <div className="flex items-center gap-3">
        {member.avatarUrl ? (
          <img src={member.avatarUrl} alt={member.name} className="h-10 w-10 rounded-full object-cover border border-slate-200" />
        ) : (
          <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
            {member.name.charAt(0)}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-slate-900 text-sm">{member.name}</p>
            {isCurrentUser && <Badge variant="outline" className="text-xs">You</Badge>}
          </div>
          <p className="text-xs text-slate-500">{member.email || 'No email'}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge className={`gap-1 ${getRoleColor(member.role)}`}>
          {getRoleIcon(member.role)}
          {member.role}
        </Badge>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 text-slate-400 hover:text-indigo-600"
          onClick={() => onEditRole(member)}
        >
          <SettingsIcon className="h-4 w-4" />
        </Button>
        {!isCurrentUser && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-slate-400 hover:text-red-600"
            onClick={() => onRemove(member)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default function Households() {
  const { currentUser, household, updateHouseholdName } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [editingHousehold, setEditingHousehold] = useState<any>(null);

  // Mock additional households for demo
  const allHouseholds = [
    household,
    { id: 'h2', name: 'Investment Property LLC', members: [currentUser], currency: 'USD' },
  ].filter(Boolean);

  const handleSwitchHousehold = (newHousehold: any) => {
    // TODO: Implement household switching logic
    console.log('Switch to household:', newHousehold);
  };

  const handleEditRole = (member: any) => {
    // TODO: Implement role editing
    console.log('Edit role for:', member);
  };

  const handleRemoveMember = (member: any) => {
    // TODO: Implement member removal
    console.log('Remove member:', member);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Households</h1>
          <p className="text-slate-500 mt-1">Manage your households and members.</p>
        </div>
        <Button className="gap-2" onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4" />
          Create Household
        </Button>
      </div>

      {/* My Households */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">My Households</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allHouseholds.map((h: any) => (
            <HouseholdCard
              key={h.id}
              household={h}
              isActive={h.id === household?.id}
              onSwitch={handleSwitchHousehold}
              onEdit={setEditingHousehold}
            />
          ))}
        </div>
      </div>

      {/* Current Household Members */}
      {household && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Members of {household.name}</CardTitle>
                <CardDescription>Manage household access and roles.</CardDescription>
              </div>
              <Button variant="outline" className="gap-2" onClick={() => setShowInviteModal(true)}>
                <UserPlus className="h-4 w-4" />
                Invite Member
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {household.members.map((member: any) => (
              <MemberItem
                key={member.id}
                member={member}
                isCurrentUser={member.id === currentUser?.id}
                onEditRole={handleEditRole}
                onRemove={handleRemoveMember}
              />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Household Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Household Settings</CardTitle>
          <CardDescription>Configure your household preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Household Name</Label>
            <Input 
              defaultValue={household?.name} 
              onBlur={(e) => updateHouseholdName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Currency</Label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
            </select>
          </div>
          <div className="pt-4">
            <Button variant="primary">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-700">Danger Zone</CardTitle>
          <CardDescription>Irreversible actions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 border border-red-100 rounded-lg bg-red-50">
            <div>
              <p className="font-medium text-slate-900 text-sm">Leave Household</p>
              <p className="text-xs text-slate-500 mt-1">You will lose access to all household data.</p>
            </div>
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
              Leave
            </Button>
          </div>
          {currentUser?.role === 'Head' && (
            <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
              <div>
                <p className="font-medium text-slate-900 text-sm">Delete Household</p>
                <p className="text-xs text-slate-500 mt-1">Permanently delete this household and all data.</p>
              </div>
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                Delete
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
