import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // requests to /api are sent to the Express server
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
