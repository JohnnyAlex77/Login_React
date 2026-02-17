// src/services/authService.mock.js

/**
 * Versión mock del servicio de autenticación
 * Para desarrollo sin backend
 */

class AuthServiceMock {
    constructor() {
        // Usuarios de prueba
        this.mockUsers = [
            {
                username: 'demo',
                email: 'demo@example.com',
                password: '123456',
                name: 'Usuario Demo'
            },
            {
                username: 'admin',
                email: 'admin@example.com',
                password: 'admin123',
                name: 'Administrador'
            }
        ];
        
        this.TOKEN_KEY = import.meta.env.VITE_JWT_STORAGE_KEY || 'auth_token';
    }

    async login(credentials) {
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Buscar usuario
        const user = this.mockUsers.find(u => 
            (u.username === credentials.username || u.email === credentials.username) && 
            u.password === credentials.password
        );

        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        // Generar token mock
        const token = btoa(JSON.stringify({
            sub: user.username,
            email: user.email,
            name: user.name,
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000
        }));

        return {
            access_token: token,
            token_type: 'bearer',
            user: {
                username: user.username,
                email: user.email,
                name: user.name
            }
        };
    }

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
    }

    setToken(token) {
        localStorage.setItem(this.TOKEN_KEY, token);
    }

    getToken() {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated() {
        const token = this.getToken();
        if (!token) return false;
        
        try {
            const payload = JSON.parse(atob(token));
            return payload.exp > Date.now();
        } catch {
            return false;
        }
    }

    getAuthHeaders() {
        const token = this.getToken();
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }
}

export default new AuthServiceMock();