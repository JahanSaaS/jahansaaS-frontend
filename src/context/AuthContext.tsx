import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  apiRequest,
  ensureCsrfToken,
  setCsrfMemoryToken,
  type UserProfile,
  type VerticalType,
} from '../lib/api';

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  login: (email: string, password: string) => Promise<UserProfile>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    companyName: string;
    vertical: VerticalType;
    phone?: string;
  }) => Promise<UserProfile>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const data = await apiRequest<{ success: boolean; user: UserProfile }>('/api/auth/me');
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void ensureCsrfToken().finally(() => {
      void refreshUser();
    });
  }, [refreshUser]);

  const login = async (email: string, password: string): Promise<UserProfile> => {
    const data = await apiRequest<{
      success: boolean;
      user: UserProfile;
      csrfToken?: string;
    }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.csrfToken) setCsrfMemoryToken(data.csrfToken);
    setUser(data.user);
    return data.user;
  };

  const register = async (input: {
    name: string;
    email: string;
    password: string;
    companyName: string;
    vertical: VerticalType;
    phone?: string;
  }): Promise<UserProfile> => {
    const data = await apiRequest<{
      success: boolean;
      user: UserProfile;
      csrfToken?: string;
    }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    if (data.csrfToken) setCsrfMemoryToken(data.csrfToken);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } finally {
      setCsrfMemoryToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
