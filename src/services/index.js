// src/services/index.js

// Determinar si usar mock basado en variable de entorno
const useMock = import.meta.env.VITE_USE_MOCK === 'true';

// Importar el servicio apropiado
let authService;

if (useMock) {
  // @ts-ignore - Ignorar error de TypeScript si no usas TypeScript
  authService = (await import('./authService.mock')).default;
  console.log('Usando AuthService MOCK (desarrollo sin backend)');
} else {
  // @ts-ignore
  authService = (await import('./authService')).default;
  console.log('Usando AuthService REAL');
}

export { authService };