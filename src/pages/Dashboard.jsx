// src/pages/Dashboard.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth'; 
import { Button } from '../components/ui/button';

const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700">
                                Bienvenido, {user?.name || user?.username || 'Usuario'}
                            </span>
                            <Button variant="outline" onClick={logout}>
                                Cerrar Sesión
                            </Button>
                        </div>
                    </div>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold mb-4">Contenido Protegido</h2>
                    <p className="text-gray-600">
                        Esta página solo es visible para usuarios autenticados.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;