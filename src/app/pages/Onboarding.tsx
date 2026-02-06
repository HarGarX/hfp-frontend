import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, Home, Mail, UserPlus } from "lucide-react";

const steps = [
    { id: 'welcome', title: 'Welcome' },
    { id: 'invite', title: 'Invite Members' },
    { id: 'finish', title: 'All Set' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { currentUser } = useApp();
  const [inviteEmails, setInviteEmails] = useState(['', '']);
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding and go to dashboard
      navigate('/dashboard');
    }
  };

  const handleSkip = () => {
    // Skip to dashboard directly
    navigate('/dashboard');
  };

  const updateInviteEmail = (index: number, value: string) => {
    const newEmails = [...inviteEmails];
    newEmails[index] = value;
    setInviteEmails(newEmails);
  };

  const sendInvites = async () => {
    const validEmails = inviteEmails.filter(email => email.includes('@'));
    if (validEmails.length > 0) {
      // TODO: Call backend API to send invitations
      console.log('Sending invites to:', validEmails);
    }
    navigate('/dashboard');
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
                                    <h2 className="text-2xl font-bold text-slate-900">Welcome, {currentUser?.first_name || 'there'}!</h2>
                                    <p className="text-slate-500 mt-2">You're now the admin of your household. Let's invite your family members to get started.</p>
                                </div>
                                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-left">
                                    <div className="flex items-start gap-3">
                                        <div className="h-8 w-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <UserPlus className="h-4 w-4 text-white" />
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium text-indigo-900">As the household admin, you can:</p>
                                            <ul className="mt-2 space-y-1 text-indigo-700">
                                                <li>• Invite and manage family members</li>
                                                <li>• Control all financial accounts</li>
                                                <li>• Set budgets and goals</li>
                                                <li>• View all household activity</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 1: Invite Members */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Invite Family Members</h2>
                                    <p className="text-slate-500 mt-2">Add members now or skip and do it later from settings.</p>
                                </div>
                                <div className="space-y-3">
                                    {inviteEmails.map((email, index) => (
                                        <div key={index} className="flex gap-2">
                                            <div className="relative flex-1">
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                                <Input 
                                                    placeholder="family.member@email.com" 
                                                    value={email}
                                                    onChange={(e) => updateInviteEmail(index, e.target.value)}
                                                    className="pl-10"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-500">They'll receive an email invitation to join your household.</p>
                            </div>
                        )}

                        {/* Step 2: Finish */}
                        {currentStep === 2 && (
                            <div className="text-center space-y-6">
                                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center">
                                    <Check className="h-8 w-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">All Set!</h2>
                                    <p className="text-slate-500 mt-2">Your household is ready. Let's start managing your finances together.</p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between">
                            {currentStep === 1 && (
                                <Button onClick={handleSkip} variant="ghost">
                                    Skip for now
                                </Button>
                            )}
                            {currentStep !== 1 && <div></div>}
                            
                            <Button onClick={currentStep === 1 ? sendInvites : handleNext} className="min-w-[140px]">
                                {currentStep === steps.length - 1 ? "Go to Dashboard" : currentStep === 1 ? "Send Invites" : "Continue"}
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
