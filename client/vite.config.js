import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    host: true,
    strictPort: true,
    proxy: {
      '/graphql': {
        target: 'https://safar-world.vercel.app',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 5175,
    host: true,
    strictPort: true,
    proxy: {
      '/graphql': {
        target: 'https://safar-world.vercel.app',
        changeOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-apollo': ['@apollo/client', 'graphql'],
          'vendor-firebase': ['firebase/app', 'firebase/analytics'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
