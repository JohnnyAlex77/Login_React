// Importamos la función defineConfig desde vite para tener autocompletado y validación
import { defineConfig } from 'vite'

// Importamos el plugin oficial de React para Vite
// Este plugin permite usar JSX y proporciona React Refresh (Hot Reload)
import react from '@vitejs/plugin-react'

// fileURLToPath convierte una URL de archivo (file://) a una ruta del sistema de archivos
// Esto es necesario porque en ES Modules no tenemos __dirname directamente
import { fileURLToPath } from 'url'

// Path es un módulo nativo de Node.js para manejar rutas de archivos
// Útil para construir rutas independientemente del sistema operativo
import path from 'path'

// Convertimos la URL del archivo actual (import.meta.url) a una ruta del sistema
// En ES Modules, import.meta.url nos da la URL del archivo actual (ej: file:///ruta/a/vite.config.js)
const __filename = fileURLToPath(import.meta.url)

// Obtenemos el directorio donde se encuentra este archivo
// Por ejemplo: si __filename es "/proyecto/vite.config.js", __dirname será "/proyecto"
const __dirname = path.dirname(__filename)

// Exportamos la configuración usando defineConfig para tener mejor autocompletado
export default defineConfig({
  // Array de plugins que Vite utilizará
  plugins: [
    react(), // Plugin de React: transforma JSX y permite Hot Reload
  ],
  
  // Configuración de resolución de módulos
  resolve: {
    alias: {
      // Creamos un alias '@' que apunta a la carpeta src
      // Ejemplo: import Button from '@/components/Button'
      // Vite reemplazará '@' por la ruta completa a src
      '@': path.resolve(__dirname, './src')
    }
  },
  
  // Configuración del servidor de desarrollo
  server: {
    port: 5173,           // Puerto donde correrá el servidor
    open: true,           // Abre automáticamente el navegador al iniciar
    strictPort: true,     // Si el puerto 5173 está ocupado, falla en lugar de buscar otro
    
    // Configuración del sistema de archivos
    watch: {
      usePolling: true,   // Útil para Windows y sistemas de archivos de red
                          // Polling verifica cambios cada cierto tiempo
                          // Alternativa más estable aunque menos eficiente
    }
  }
})