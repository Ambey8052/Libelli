import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    port: 5174, // 5173 is taken by another project on this PC
    // the Express API (server/) runs on 5050 in development
    proxy: { '/api': { target: 'http://localhost:5050', changeOrigin: true } },
  },
  build: { chunkSizeWarningLimit: 1200 },
})
