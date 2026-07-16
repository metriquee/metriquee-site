import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static, no-backend SPA.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
