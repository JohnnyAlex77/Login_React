// src/components/auth/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/authService';

// Crear y exportar el contexto
export const AuthContext = createContext(null);

/**
 * Proveedor de autenticación
 * Envuelve la aplicación y provee estado global de auth
 */
export const AuthProvider = ({ children }) => {
    // Estados
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /**
     * Verificar autenticación al cargar la app
     */
    useEffect(() => {
        checkAuth();
    }, []);

    /**
     * Verifica si hay un token válido y obtiene datos del usuario
     */
    const checkAuth = async () => {
        try {
            setLoading(true);
            if (authService.isAuthenticated()) {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
                    headers: authService.getAuthHeaders()
                });
                
                if (response.ok) {
                    const userData = await response.json();
                    setUser(userData);
                } else {
                    authService.logout();
                    setUser(null);
                }
            }
        } catch (error) {
            console.error('Error verificando autenticación:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Función de login
     */
    const login = async (credentials) => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await authService.login(credentials);
            
            if (response.access_token) {
                await checkAuth();
            }
            
            return response;
        } catch (error) {
            setError(error.message || 'Error en el login');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    /**
     * Función de logout
     */
    const logout = () => {
        authService.logout();
        setUser(null);
    };

    // Valor del contexto
    const value = {
        user,
        loading,
        error,
        login,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};