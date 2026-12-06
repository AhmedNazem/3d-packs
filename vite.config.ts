import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  resolve: {
    // Lets examples/ import the package by its published name.
    alias: { 'r3f-3d-icons': fileURLToPath(new URL('./src/index.ts', import.meta.url)) },
  },
})
