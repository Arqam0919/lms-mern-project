import React, { createContext, useEffect, useMemo, useState } from 'react';
import { login as loginApi, register as registerApi } from '../services/authService';

export const AuthContext = createContext({
  user: null,
  token: null,
  loading: false,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (values) => {
    setLoading(true);
    try {
      const { data } = await loginApi(values);
      setUser(data.user);
      setToken(data.token);
      return { success: true };
    } catch (error) {
      return { success: false, message: error?.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (values) => {
    setLoading(true);
    try {
      const { data } = await registerApi(values);
      setUser(data.user);
      setToken(data.token);
      return { success: true };
    } catch (error) {
      return { success: false, message: error?.response?.data?.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
// const [user, setUser] = useState(() => {
//   try {
//     const stored = localStorage.getItem('user');
//     if (stored) return JSON.parse(stored);
    
//     // <-- temporary test user
//     return { name: 'Admin', role: 'admin' };
//   } catch {
//     return { name: 'Admin', role: 'admin' };
//   }
// });