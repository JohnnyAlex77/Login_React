// src/providers/authProvider.jsx
import React, { createContext, useState, useEffect } from "react";
import authService from "@/services/authService.mock";

// Crear y exportar el contexto
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      if (authService.isAuthenticated()) {
        const token = authService.getToken();
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setUser({
            username: payload.sub || payload.username,
            email: payload.email,
            name: payload.name
          });
        } catch {
          authService.logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const response = await authService.login(credentials);
      
      if (response.user) {
        setUser(response.user);
      } else {
        const token = authService.getToken();
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({
          username: payload.sub || payload.username,
          email: payload.email,
          name: payload.name
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};