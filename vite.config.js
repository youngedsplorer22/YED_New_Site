import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development the React site runs on 5173 and passes /api calls to the Node server on 3001.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
});
