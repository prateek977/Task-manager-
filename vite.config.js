import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite.config.js — tells Vite to use the React plugin (enables JSX transform)
export default defineConfig({
  plugins: [react()],
})
