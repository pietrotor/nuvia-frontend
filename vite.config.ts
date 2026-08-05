import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: [{ find: '@', replacement: '/src' }],
    // Keeps a single React instance when design-system-eduno is consumed via pnpm link
    // while iterating on it locally.
    dedupe: ['react', 'react-dom']
  }
})
