import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User } from '../types';
import { loginApi, registerApi } from '../services/authService';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('jackvision_currentUser');
    if (!saved) return null;
    try {
      const parsed = JSON.parse(saved);
      const validRoles = ['ADMIN', 'FARMER'];
      if (!parsed.role || !validRoles.includes(parsed.role)) {
        localStorage.removeItem('jackvision_currentUser');
        localStorage.removeItem('token');
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    const result = await loginApi(email, password);
    if (result.success && result.user) {
      setUser(result.user);
      localStorage.setItem('jackvision_currentUser', JSON.stringify(result.user));
      if (result.token) {
        localStorage.setItem('token', result.token);
      }
    }
  }, []);

  const register = useCallback(async (email: string, password: string, fullName: string): Promise<void> => {
    const result = await registerApi(email, password, fullName);
    if (result.success && result.user) {
      setUser(result.user);
      localStorage.setItem('jackvision_currentUser', JSON.stringify(result.user));
      if (result.token) {
        localStorage.setItem('token', result.token);
      }
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('jackvision_currentUser');
    localStorage.removeItem('token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
