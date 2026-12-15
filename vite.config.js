import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The manifest lets scripts/prerender-seo.js link each route's CSS in its pre-rendered HTML.
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        // React and the router change rarely; a separate chunk stays cached across site deploys.
        manualChunks: (id) => (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id) ? 'vendor' : undefined),
      },
    },
  },
})
