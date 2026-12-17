import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative, so the build works on Netlify, Vercel,
// Cloudflare Pages and GitHub Pages sub-paths without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
})
