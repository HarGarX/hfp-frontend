import React, { useState } from 'react';
import { Link } from '../components/ui/RouterLink';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { authService } from "../lib/auth.service";
import { Lock, AlertCircle, CheckCircle2, ArrowLeft, Mail } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      await authService.forgotPassword({ email });
      setIsSubmitted(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send reset email. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 flex flex-col items-center justify-center p-4">
        {/* Logo & Branding */}
        <div className="mb-8 text-center">
          <div className="h-12 w-12 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-200 mb-4">
            H
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Household Financial</h1>
        </div>

        {/* Success Card */}
        <Card className="w-full max-w-md shadow-xl shadow-slate-200/50 border-slate-200">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl">Check your email</CardTitle>
            <CardDescription>
              We've sent a password reset link to
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 justify-center">
                <Mail className="h-4 w-4 text-slate-500" />
                <span className="font-medium text-slate-900">{email}</span>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-600">
              <p>Click the link in the email to reset your password.</p>
              <p className="text-xs text-slate-500">
                Didn't receive the email? Check your spam folder or{' '}
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-indigo-600 hover:underline font-medium"
                >
                  try another email address
                </button>
              </p>
            </div>

            <Link to="/login">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Security Badge */}
        <p className="mt-6 text-center text-xs text-slate-400 flex items-center gap-1">
          <Lock className="h-3 w-3" /> Secure 256-bit encryption
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 flex flex-col items-center justify-center p-4">
      {/* Logo & Branding */}
      <div className="mb-8 text-center">
        <div className="h-12 w-12 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-200 mb-4">
          H
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Household Financial</h1>
      </div>

      {/* Forgot Password Card */}
      <Card className="w-full max-w-md shadow-xl shadow-slate-200/50 border-slate-200">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Reset your password</CardTitle>
          <CardDescription className="text-center">
            Enter your email address and we'll send you a link to reset your password
          </CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-2 text-rose-700 text-sm">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex-col space-y-2">
          <Link to="/login" className="w-full">
            <Button variant="ghost" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Button>
          </Link>

          <p className="text-sm text-slate-500 text-center">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-indigo-600 hover:underline font-medium hover:text-indigo-700 transition-colors"
            >
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>

      {/* Security Badge */}
      <p className="mt-6 text-center text-xs text-slate-400 flex items-center gap-1">
        <Lock className="h-3 w-3" /> Secure 256-bit encryption
      </p>
    </div>
  );
}
