import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For a GitHub Pages project site, build with BASE_PATH=/repository-name/
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
