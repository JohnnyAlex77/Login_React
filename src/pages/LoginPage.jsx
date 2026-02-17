// src/pages/LoginPage.jsx
import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // Cambiado: hooks/useAuth
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, isAuthenticated, loading, error } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            const from = location.state?.from?.pathname || '/dashboard';
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, location]);

    const handleLogin = async (credentials) => {
        try {
            await login(credentials);
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Mi App</h1>
                    <p className="text-gray-600 mt-2">Accede a tu cuenta</p>
                </div>
                {error && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                        <p className="text-sm">{error}</p>
                    </div>
                )}
                <LoginForm onSubmit={handleLogin} loading={loading} />
            </div>
        </div>
    );
};

export default LoginPage;