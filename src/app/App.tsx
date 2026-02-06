import React from 'react';
import { MemoryRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router';
import { AppProvider, useApp } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';

// Pages
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Expenses from './pages/Expenses';
import Goals from './pages/Goals';
import Loans from './pages/Loans';
import Insights from './pages/Insights';
import Simulation from './pages/Simulation';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Onboarding from './pages/Onboarding';
import Households from './pages/Households';
import Profile from './pages/Profile';
import Categories from './pages/Categories';
import Reports from './pages/Reports';
import AccountDetail from './pages/AccountDetail';
import TransactionDetail from './pages/TransactionDetail';
import GoalDetail from './pages/GoalDetail';
import LoanDetail from './pages/LoanDetail';

// Protected Route Guard
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // We can use useApp here because this component is rendered INSIDE AppProvider
  // BUT Router is also needed.
  // The hierarchy in App() below is Provider -> Router -> AppContent -> Routes
  // So ProtectedRoute is inside Router context.
  const { isAuthenticated, isInitializing } = useApp();
  const location = useLocation();

  // Show loading state while checking authentication
  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <AppLayout>{children}</AppLayout>;
};

function AppContent() {
  const { isAuthenticated, isInitializing } = useApp();
  
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/onboarding" element={<Onboarding />} />
      
      {/* Root redirect based on auth status - wait for initialization */}
      <Route path="/" element={
        isInitializing ? (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-4 text-slate-600">Loading...</p>
            </div>
          </div>
        ) : (
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        )
      } />
      
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
      <Route path="/accounts/:id" element={<ProtectedRoute><AccountDetail /></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
      <Route path="/transactions/:id" element={<ProtectedRoute><TransactionDetail /></ProtectedRoute>} />
      <Route path="/goals" element={<ProtectedRoute><Goals /></ProtectedRoute>} />
      <Route path="/goals/:id" element={<ProtectedRoute><GoalDetail /></ProtectedRoute>} />
      <Route path="/loans" element={<ProtectedRoute><Loans /></ProtectedRoute>} />
      <Route path="/loans/:id" element={<ProtectedRoute><LoanDetail /></ProtectedRoute>} />
      <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
      <Route path="/simulation" element={<ProtectedRoute><Simulation /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/households" element={<ProtectedRoute><Households /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
       <Router>
         <AppContent />
       </Router>
    </AppProvider>
  );
}
