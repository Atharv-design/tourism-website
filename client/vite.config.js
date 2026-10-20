import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/graphql': {
        target: 'https://safar-world.vercel.app',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 5173,
    host: true,
    proxy: {
      '/graphql': {
        target: 'https://safar-world.vercel.app',
        changeOrigin: true,
      },
    },
  },
});
