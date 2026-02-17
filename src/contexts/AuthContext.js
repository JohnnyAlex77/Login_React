// src/contexts/AuthContext.js
// ====================================================
// PROPÓSITO: Define la estructura del contexto de autenticación
// Este archivo es MUY simple a propósito - SOLO define la forma del contexto
// No contiene lógica, solo la creación del contexto para mantener la separación de responsabilidades
// ====================================================

import { createContext } from 'react';

/**
 * @typedef {Object} AuthContextType
 * @property {Object|null} user - Datos del usuario autenticado (null si no hay sesión)
 * @property {boolean} loading - Indica si se está verificando la autenticación o procesando login
 * @property {string|null} error - Mensaje de error si ocurrió alguno
 * @property {function} login - Función para iniciar sesión
 * @property {function} logout - Función para cerrar sesión
 * @property {boolean} isAuthenticated - true si hay usuario autenticado
 */

/**
 * Contexto de autenticación
 * Inicialmente es null, pero será llenado por AuthProvider con los valores reales
 * 
 * @type {React.Context<AuthContextType|null>}
 */
export const AuthContext = createContext(null);

// NOTA: No hay lógica aquí, solo la creación del contexto.
// La lógica y el estado viven en AuthProvider.jsx
// Los componentes consumen el contexto usando useAuth() desde hooks/useAuth.js