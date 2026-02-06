import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, type User as ApiUser } from '../lib/auth.service';

// --- Types ---
export type Role = 'Head' | 'Partner' | 'Child' | 'Guest' | 'Admin';
export type Currency = 'USD' | 'EUR' | 'GBP';

export interface User {
  id: string;
  name: string;
  role: Role;
  avatarUrl?: string;
  email?: string;
}

export interface Household {
  id: string;
  name: string;
  members: User[];
  currency: Currency;
}

export interface AppState {
  currentUser: User | null;
  household: Household | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  theme: 'light' | 'dark';
}

interface AppContextType extends AppState {
  login: (user: ApiUser, token: string) => void;
  logout: () => void;
  setRole: (role: Role) => void;
  updateHouseholdName: (name: string) => void;
  initializeAuth: () => Promise<void>;
}

// --- Mock Data ---
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex', role: 'Head', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 'u2', name: 'Sam', role: 'Partner', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 'u3', name: 'Leo', role: 'Child' },
];

const MOCK_HOUSEHOLD: Household = {
  id: 'h1',
  name: 'The Smiths',
  members: MOCK_USERS,
  currency: 'USD',
};

// --- Context ---
const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper function to map backend role to frontend role
const mapBackendRole = (backendRole: string): Role => {
  switch (backendRole) {
    case 'ADMIN':
      return 'Admin';
    case 'HOUSEHOLD_ADMIN':
      return 'Head';
    case 'MEMBER':
      return 'Partner';
    case 'VIEWER':
      return 'Child';
    default:
      return 'Guest';
  }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [household, setHousehold] = useState<Household | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    initializeAuth();
    
    // Listen for unauthorized events from api-client
    const handleUnauthorized = () => {
      logout();
    };
    
    window.addEventListener('unauthorized', handleUnauthorized);
    return () => window.removeEventListener('unauthorized', handleUnauthorized);
  }, []);

  const initializeAuth = async () => {
    setIsInitializing(true);
    const token = authService.getToken();
    const storedUser = authService.getStoredUser();
    
    if (token && storedUser) {
      try {
        // Verify token is still valid by fetching current user
        const currentUserData = await authService.getCurrentUser();
        
        // Convert API user to app user format
        const appUser: User = {
          id: currentUserData.id,
          name: `${currentUserData.first_name} ${currentUserData.last_name}`,
          email: currentUserData.email,
          role: mapBackendRole(currentUserData.role),
        };
        
        setCurrentUser(appUser);
        setIsAuthenticated(true);
        
        // TODO: Fetch household data
        // For now, set mock household
        setHousehold({
          id: 'h1',
          name: 'My Household',
          members: [appUser],
          currency: 'USD',
        });
      } catch (error) {
        // Only clear auth if token is actually invalid
        // During hot reload or backend restart, keep the user logged in
        console.warn('Auth initialization failed (backend may be restarting):', error);
        
        // Use the stored user for now
        const appUser: User = {
          id: storedUser.id,
          name: `${storedUser.first_name} ${storedUser.last_name}`,
          email: storedUser.email,
          role: mapBackendRole(storedUser.role),
        };
        
        setCurrentUser(appUser);
        setIsAuthenticated(true);
        setHousehold({
          id: 'h1',
          name: 'My Household',
          members: [appUser],
          currency: 'USD',
        });
      }
    }
    setIsInitializing(false);
  };

  const login = (user: ApiUser, token: string) => {
    // Convert API user to app user format
    const appUser: User = {
      id: user.id,
      name: `${user.first_name} ${user.last_name}`,
      email: user.email,
      role: mapBackendRole(user.role),
    };
    
    setCurrentUser(appUser);
    setIsAuthenticated(true);
    
    // TODO: Fetch household data from API
    // For now, create a basic household
    setHousehold({
      id: 'h1',
      name: 'My Household',
      members: [appUser],
      currency: 'USD',
    });
  };

  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setHousehold(null);
  };

  const setRole = (role: Role) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, role });
    }
  };

  const updateHouseholdName = (name: string) => {
    if (household) {
      setHousehold({ ...household, name });
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        household,
        isAuthenticated,
        isInitializing,
        theme,
        login,
        logout,
        setRole,
        updateHouseholdName,
        initializeAuth,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
