import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // No GitHub Pages o site fica em /fort-rental-demo/; localmente, na raiz.
  base: process.env.GH_PAGES ? '/fort-rental-demo/' : '/',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1' },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
} as never)
