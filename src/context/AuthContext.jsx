import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as authService from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(authService.getSession());
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    const session = await authService.loginUser(credentials);
    setUser(session);
    return session;
  }, []);

  const register = useCallback(async (details) => {
    const session = await authService.registerUser(details);
    setUser(session);
    return session;
  }, []);

  const logout = useCallback(() => {
    authService.logoutUser();
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    const next = authService.updateProfile(updates);
    if (next) setUser(next);
    return next;
  }, []);

  const value = { user, loading, login, register, logout, updateUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
