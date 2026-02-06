import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from "../components/ui/RouterLink";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { useApp } from "../context/AppContext";
import { Lock } from "lucide-react";

export default function Auth({ mode = 'login' }: { mode?: 'login' | 'signup' }) {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') {
        navigate('/onboarding');
    } else {
        login();
        navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl mx-auto flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 mb-4">H</div>
          <h1 className="text-2xl font-bold text-slate-900">Household Financial</h1>
      </div>

      <Card className="w-full max-w-md shadow-xl shadow-slate-200/50 border-slate-200">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">
              {mode === 'login' ? 'Sign in' : 'Create an account'}
          </CardTitle>
          <CardDescription className="text-center">
            {mode === 'login' 
                ? 'Enter your email to access your account' 
                : 'Enter your email to get started'}
          </CardDescription>
        </CardHeader>
        <CardContent>
           <form onSubmit={handleSubmit} className="space-y-4">
               <div className="space-y-2">
                   <Label htmlFor="email">Email</Label>
                   <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
               </div>
               <div className="space-y-2">
                   <div className="flex justify-between items-center">
                        <Label htmlFor="password">Password</Label>
                        {mode === 'login' && <Link to="#" className="text-xs text-indigo-600 hover:underline">Forgot password?</Link>}
                   </div>
                   <Input id="password" type="password" required />
               </div>
               <Button type="submit" className="w-full">
                   {mode === 'login' ? 'Sign In' : 'Sign Up'}
               </Button>
           </form>

           <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-slate-500">Or continue with</span>
                </div>
            </div>

            <Button variant="outline" type="button" className="w-full">
               <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
               Google
            </Button>
        </CardContent>
        <CardFooter className="justify-center">
            <p className="text-sm text-slate-500">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <Link to={mode === 'login' ? '/signup' : '/login'} className="text-indigo-600 hover:underline font-medium">
                    {mode === 'login' ? 'Sign up' : 'Sign in'}
                </Link>
            </p>
        </CardFooter>
      </Card>
      
      <p className="mt-6 text-center text-xs text-slate-400 flex items-center gap-1">
          <Lock className="h-3 w-3" /> Secure 256-bit encryption
      </p>
    </div>
  );
}
