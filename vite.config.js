// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/images-sliding/',  // <-- Use your repo name here
  plugins: [react()],
})