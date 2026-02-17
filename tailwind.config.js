// Este es un comentario especial JSDoc que le dice a VSCode y otras herramientas
// qué tipo de objeto estamos exportando. Aquí indica que es el objeto de configuración de Tailwind CSS
// @type {import('tailwindcss').Config} significa: "esto sigue el formato de configuración de Tailwind"
/** @type {import('tailwindcss').Config} */

// Exportamos la configuración como default (principal)
export default {
  // Configuración para modo oscuro
  // ["class"] significa que el modo oscuro se activará mediante una clase CSS
  // Cuando agregas la clase 'dark' a un elemento HTML, se activa el modo oscuro
  // Alternativa: "media" usaría las preferencias del sistema operativo
  darkMode: ["class"],
  
  // Aquí le decimos a Tailwind QUÉ ARCHIVOS debe escanear en busca de clases
  // Tailwind leerá estos archivos para saber qué clases estás usando
  content: [
    "./index.html",                    // Escanea el archivo HTML principal
    
    "./src/**/*.{js,ts,jsx,tsx}",      // Escanea TODOS los archivos dentro de src
    // ** significa "cualquier carpeta, incluso subcarpetas"
    // * significa "cualquier nombre de archivo"
    // {js,ts,jsx,tsx} significa archivos con esas extensiones
    // Ejemplos que encontrará:
    // - src/components/Button.jsx
    // - src/pages/LoginPage.tsx
    // - src/hooks/useAuth.js
  ],
  
  // Aquí personalizamos el tema de Tailwind
  theme: {
    extend: {
      // extend: {} está vacío, pero aquí añadirías tus personalizaciones
      // EJEMPLOS de lo que podrías añadir:
      // colors: {
      //   primary: '#ff0000',        // Nuevo color personalizado
      //   secondary: '#00ff00',
      // },
      // fontFamily: {
      //   sans: ['Graphik', 'sans-serif'],  // Nuevas fuentes
      // },
      // spacing: {
      //   '128': '32rem',            // Nuevos tamaños de espaciado
      // },
      // borderRadius: {
      //   'xl': '1rem',              // Nuevos radios de borde
      // }
    },
  },
  
  // Plugins adicionales de Tailwind
  // Por ejemplo: @tailwindcss/forms, @tailwindcss/typography, etc.
  plugins: [
    // Aquí irían los plugins:
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
}