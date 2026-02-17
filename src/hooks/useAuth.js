// src/hooks/useAuth.js
import { useContext } from 'react';
import { AuthContext } from '@/providers/authProvider';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error(
      'useAuth debe usarse dentro de un AuthProvider\n\n' +
      'Asegúrate de que tu componente está envuelto en <AuthProvider>:\n\n' +
      '<AuthProvider>\n' +
      '  <App />\n' +
      '</AuthProvider>'
    );
  }
  
  return context;
};