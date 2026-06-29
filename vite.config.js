import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for ConstructTrack Admin Panel
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    // Proxy API calls to backend during development
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
