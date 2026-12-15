import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The manifest lets scripts/prerender-seo.js link each route's CSS in its pre-rendered HTML.
  build: { manifest: true },
})
