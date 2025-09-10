import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({


  plugins: [react()], // Remove explicit `jsxRuntime`/`jsxImportSource`
  define: {
    global: {}, // Only keep this if you need it for legacy polyfills
  },
  assetsInclude: ['**/*.ttf'],  
});