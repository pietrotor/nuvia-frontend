import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  build: {
    // Country flags are referenced as a whole set but only a handful are ever painted.
    // Inlining them as data URIs would add ~50 kB gzipped to the chunk that owns the phone
    // field; as emitted files the browser fetches only the flags it actually renders.
    assetsInlineLimit: (filePath) =>
      /country-flag-icons[/\\]3x2[/\\]/.test(filePath) ? false : undefined
  },
  resolve: {
    alias: [{ find: '@', replacement: '/src' }],
    // Keeps a single React instance when design-system-eduno is consumed via pnpm link
    // while iterating on it locally.
    dedupe: ['react', 'react-dom']
  }
})
