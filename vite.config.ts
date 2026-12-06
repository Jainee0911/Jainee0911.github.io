import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Jainee0911.github.io is a user site, so it is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  // Listen on all network interfaces so phones and other computers on the
  // same network can open the dev and preview servers.
  server: {
    host: true,
    // Hosts allowed to reach the dev server besides localhost (e.g. an ngrok tunnel).
    allowedHosts: ['7f4a-2405-201-2002-8227-fde4-6c85-1968-4f42.ngrok-free.app'],
  },
  preview: { host: true },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
