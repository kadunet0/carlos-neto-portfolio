import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Em CI/GitHub Pages: VITE_BASE=/<nome-do-repo>/
// Local: /
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
