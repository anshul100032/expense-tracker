import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true, // Allow access from any host
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '3d6p3s-3000.csb.app', // CodeSandbox host
      '.csb.app', // Any CodeSandbox subdomain
      '.gitpod.io', // Gitpod hosts
      '.repl.co', // Repl.it hosts
    ],
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  preview: {
    port: 4173,
    host: true, // Allow access from any host
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '3d6p3s-4173.csb.app', // CodeSandbox preview host
      '.csb.app', // Any CodeSandbox subdomain
      '.gitpod.io', // Gitpod hosts
      '.repl.co', // Repl.it hosts
    ],
  },
  build: {
    outDir: 'build',
    sourcemap: true
  },
  define: {
    // Remove the global process polyfill since we're migrating away from CRA
    global: 'globalThis',
  }
})