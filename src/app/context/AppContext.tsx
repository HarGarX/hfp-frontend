import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- Types ---
export type Role = 'Head' | 'Partner' | 'Child' | 'Guest' | 'Admin';
export type Currency = 'USD' | 'EUR' | 'GBP';

export interface User {
  id: string;
  name: string;
  role: Role;
  avatarUrl?: string;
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
  theme: 'light' | 'dark';
}

interface AppContextType extends AppState {
  login: (role?: Role) => void;
  logout: () => void;
  setRole: (role: Role) => void;
  updateHouseholdName: (name: string) => void;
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

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]); // Default logged in for demo ease, or null
  const [household, setHousehold] = useState<Household | null>(MOCK_HOUSEHOLD);
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default true for demo
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const login = (role: Role = 'Head') => {
    setIsAuthenticated(true);
    // Find mock user or create temp
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser({ ...user, role });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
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
        theme,
        login,
        logout,
        setRole,
        updateHouseholdName,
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
