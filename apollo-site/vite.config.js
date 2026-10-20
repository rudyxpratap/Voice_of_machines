import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { apiPlugin } from './server/api.mjs'

export default defineConfig({
  plugins: [react(), tailwindcss(), apiPlugin()],
  server: {
    // Bind IPv4 explicitly so `localhost` resolves in every browser
    // (Vite 8 defaulted to ::1 only on this Windows setup, which fails on IPv4 clients).
    host: '127.0.0.1',
    watch: {
      ignored: ['**/node_modules_old_*', '**/node_modules_old_*/**']
    }
  }
})
