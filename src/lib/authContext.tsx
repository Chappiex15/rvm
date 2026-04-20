'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { RVMRole, mockRvmProfiles } from './mockRvmData';

interface User {
  id: string;
  email: string;
  full_name: string;
  role: RVMRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('rvm_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    // Simple mock logic
    const mockAccounts = [
      { email: 'user@wecorvm.com', role: 'user', id: 'u1' },
      { email: 'isp@wecorvm.com', role: 'isp', id: 'i1' },
      { email: 'institution@wecorvm.com', role: 'institution', id: 's1' },
      { email: 'admin@wecorvm.com', role: 'admin', id: 'a1' },
    ];

    const match = mockAccounts.find(a => a.email === email && pass === 'pass123');

    if (match) {
      const profile = mockRvmProfiles.find(p => p.id === match.id);
      const userData = {
        id: match.id,
        email: match.email,
        full_name: profile?.full_name || 'RVM User',
        role: match.role as RVMRole
      };
      setUser(userData);
      localStorage.setItem('rvm_user', JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rvm_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
