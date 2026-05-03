import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  getRoleDashboardPath: (role: UserRole) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('progresspad_user');
    return stored ? JSON.parse(stored) : null;
  });

  const getRoleDashboardPath = useCallback((role: UserRole): string => {
    const paths: Record<UserRole, string> = {
      admin: '/admin/dashboard',
      manager: '/manager/dashboard',
      leader: '/leader/dashboard',
      employee: '/employee/dashboard',
    };
    return paths[role];
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        // Map backend role to frontend role format
        const roleMap: Record<string, UserRole> = {
          'admin': 'admin',
          'manager': 'manager',
          'team_leader': 'leader',
          'employee': 'employee'
        };

        const mappedUser: User = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          role: roleMap[data.user.role] || 'employee'
        };

        // Store token and user
        localStorage.setItem('progresspad_token', data.token);
        localStorage.setItem('progresspad_user', JSON.stringify(mappedUser));
        setUser(mappedUser);
        
        return { success: true };
      } else {
        return { success: false, error: data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error. Make sure backend is running.' };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('progresspad_user');
    localStorage.removeItem('progresspad_token');
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    getRoleDashboardPath,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};