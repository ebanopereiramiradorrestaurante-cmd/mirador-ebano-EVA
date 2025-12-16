import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Carga de variables de entorno robusta.
  // process.cwd() puede fallar en ciertos entornos restringidos, por lo que usamos un fallback si es necesario,
  // pero con @types/node instalado, process debe estar disponible.
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Inyección segura de la API KEY. Usamos JSON.stringify para asegurar que sea un string válido en el bundle.
      'process.env.API_KEY': JSON.stringify(env.API_KEY || '')
    }
  };
});