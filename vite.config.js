import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE } from './src/config.js'

// `vite build --mode preview` builds for the GitHub Pages folder instead of the domain root.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? `${new URL(SITE.previewUrl).pathname}/` : '/',
  plugins: [react()],
}))
