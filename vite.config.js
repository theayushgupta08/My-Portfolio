import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need full addresses. Vercel provides the site's production domain.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'theayushgupta08.vercel.app'
process.env.VITE_SITE_URL = `https://${domain}`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
