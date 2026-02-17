// src/services/authService.js

/**
 * Servicio de autenticación
 * Maneja todas las comunicaciones con el backend relacionadas con auth
 * 
 * NOTA: Esta capa es fácilmente modificable cuando el backend defina:
 * - Endpoints exactos
 * - Formato de request/response
 * - Campos requeridos
 */

const API_URL = import.meta.env.VITE_API_URL;
const TOKEN_KEY = import.meta.env.VITE_JWT_STORAGE_KEY || 'auth_token';

class AuthService {
    /**
     * Login flexible que acepta username o email
     * @param {Object} credentials - { username: string, password: string }
     * @returns {Promise<Object>} - Respuesta del servidor con token
     */
    async login(credentials) {
        try {
            // Construir payload dinámico
            // Aquí asumimos que el backend espera { username, password }
            // PERO username puede ser un email o nombre de usuario
            const payload = {
                username: credentials.username, // Puede ser email o username
                password: credentials.password
            };

            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Error en el login');
            }

            const data = await response.json();
            
            // Guardar token inmediatamente
            if (data.access_token) {
                this.setToken(data.access_token);
            }
            
            return data;
        } catch (error) {
            console.error('Error en login:', error);
            throw error;
        }
    }

    /**
     * Cierra sesión eliminando el token
     */
    logout() {
        localStorage.removeItem(TOKEN_KEY);
    }

    /**
     * Guarda el token en localStorage
     * @param {string} token - JWT token
     */
    setToken(token) {
        localStorage.setItem(TOKEN_KEY, token);
    }

    /**
     * Obtiene el token guardado
     * @returns {string|null} - Token o null
     */
    getToken() {
        return localStorage.getItem(TOKEN_KEY);
    }

    /**
     * Verifica si hay un token válido
     * @returns {boolean} - true si hay token
     */
    isAuthenticated() {
        const token = this.getToken();
        // Opcional: Verificar expiración del token
        if (!token) return false;
        
        try {
            // Decodificar payload del JWT (solo para verificar expiración)
            const payload = JSON.parse(atob(token.split('.')[1]));
            const expired = payload.exp * 1000 < Date.now();
            return !expired;
        } catch {
            return false;
        }
    }

    /**
     * Obtiene los headers con el token para peticiones autenticadas
     * @returns {Object} - Headers con Authorization
     */
    getAuthHeaders() {
        const token = this.getToken();
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }
}

// Exportar una instancia única (singleton)
export default new AuthService();