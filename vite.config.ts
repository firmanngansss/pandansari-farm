import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Gambar pratinjau link harus beralamat lengkap. Alamat diambil dari SITE_URL,
 * atau otomatis dari Vercel/Netlify saat build.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (host && `https://${host}`) || process.env.URL || '').replace(/\/$/, '')

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl) },
  ],
})
