import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // INLINE_ASSETS=1 produces a build with images embedded (used for single-file previews)
    assetsInlineLimit: process.env.INLINE_ASSETS ? 100_000_000 : 4096,
  },
})
