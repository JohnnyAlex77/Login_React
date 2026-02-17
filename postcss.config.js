// Exportamos la configuración de PostCSS (procesador de CSS)
export default {
  // Los plugins que PostCSS va a utilizar (en orden)
  plugins: {
    // Plugin de Tailwind CSS - Procesa las directivas @tailwind
    tailwindcss: {},  // Las llaves vacías significan "usar configuración por defecto"
    
    // Plugin de Autoprefixer - Añade prefijos CSS automáticamente
    autoprefixer: {}, // Ejemplo: "user-select" → "-webkit-user-select", "-moz-user-select"
  }
}