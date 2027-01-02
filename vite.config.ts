import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { gameTextPlugin } from './scripts/lib/embedded-text.mjs'

export default defineConfig({
  base: './',
  plugins: [react(), gameTextPlugin()],
  server: { host: '0.0.0.0', port: 5173 },
  preview: { host: '0.0.0.0', port: 4173 },
})
