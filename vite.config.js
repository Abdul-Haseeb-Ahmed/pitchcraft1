import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Ye line ADD karein agar nahi hai
  server: {
    port: 5173,
    open: '/',
    base: "/PitchCraft",
  }
})