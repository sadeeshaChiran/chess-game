
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  base: '',
  server: {
    port: 3000,
    watch: {
      usePolling: true,
    },
  },
  build: {
    assetsDir: 'assets',
  },
  publicDir: 'public', // this is enough for serving static files
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  }
})





