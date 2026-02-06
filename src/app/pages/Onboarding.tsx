import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { Check, User, Users, ArrowRight, Home } from "lucide-react";

const steps = [
    { id: 'welcome', title: 'Welcome' },
    { id: 'household', title: 'Create Household' },
    { id: 'role', title: 'Your Role' },
    { id: 'invite', title: 'Invite Members' },
    { id: 'finish', title: 'All Set' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { updateHouseholdName, login } = useApp();
  const [householdName, setHouseholdName] = useState('');
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      login(); // Mock login completion
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="flex justify-between mb-8 px-2">
            {steps.map((step, i) => (
                <div key={step.id} className="flex flex-col items-center">
                    <div className={`h-2 w-full rounded-full mb-2 transition-colors ${i <= currentStep ? 'bg-indigo-600' : 'bg-slate-200'}`} style={{width: '60px'}}></div>
                </div>
            ))}
        </div>

        <AnimatePresence mode="wait">
            <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
            >
                <Card className="border-slate-200 shadow-xl shadow-slate-200/50">
                    <CardContent className="p-8">
                        {/* Step 0: Welcome */}
                        {currentStep === 0 && (
                            <div className="text-center space-y-6">
                                <div className="h-16 w-16 bg-indigo-100 text-indigo-600 rounded-2xl mx-auto flex items-center justify-center">
                                    <Home className="h-8 w-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Welcome to Household</h2>
                                    <p className="text-slate-500 mt-2">Financial clarity for your entire family. Let's get you set up in minutes.</p>
                                </div>
                            </div>
                        )}

                        {/* Step 1: Household Name */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Name your Household</h2>
                                    <p className="text-slate-500 mt-2">This is the shared space for your family.</p>
                                </div>
                                <div className="space-y-2">
                                    <Label>Household Name</Label>
                                    <Input 
                                        placeholder="e.g. The Smith Family" 
                                        value={householdName}
                                        onChange={(e) => {
                                            setHouseholdName(e.target.value);
                                            updateHouseholdName(e.target.value);
                                        }}
                                        autoFocus
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Role */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">What's your role?</h2>
                                    <p className="text-slate-500 mt-2">Roles determine what you can see and do.</p>
                                </div>
                                <div className="grid gap-3">
                                    {['Head of Household', 'Partner', 'Child (Read Only)'].map((role) => (
                                        <button key={role} className="flex items-center p-4 border border-slate-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all text-left group">
                                            <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center border border-slate-100 mr-4 shadow-sm group-hover:scale-110 transition-transform">
                                                <User className="h-5 w-5 text-indigo-600" />
                                            </div>
                                            <div>
                                                <span className="block font-medium text-slate-900">{role}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 3: Invite */}
                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Invite Family</h2>
                                    <p className="text-slate-500 mt-2">Add members now or skip for later.</p>
                                </div>
                                <div className="space-y-4">
                                     <div className="flex gap-2">
                                         <Input placeholder="Email address" />
                                         <Button variant="secondary">Invite</Button>
                                     </div>
                                     <div className="flex gap-2">
                                         <Input placeholder="Email address" />
                                         <Button variant="secondary">Invite</Button>
                                     </div>
                                </div>
                            </div>
                        )}

                         {/* Step 4: Finish */}
                         {currentStep === 4 && (
                            <div className="text-center space-y-6">
                                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center animate-bounce">
                                    <Check className="h-8 w-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">All Set!</h2>
                                    <p className="text-slate-500 mt-2">Your dashboard is ready. Let's start tracking.</p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                            <Button onClick={handleNext} className="w-full md:w-auto min-w-[120px]">
                                {currentStep === steps.length - 1 ? "Go to Dashboard" : "Continue"}
                                {currentStep !== steps.length - 1 && <ArrowRight className="h-4 w-4 ml-2" />}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
