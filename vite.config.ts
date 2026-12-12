import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { metaCondivisione } from './src/lib/metaCondivisione.ts'

const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL
const urlSito = dominio ? `https://${dominio}` : ''

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'meta-condivisione', transformIndexHtml: () => metaCondivisione(urlSito) },
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { include: [/index\.css/] },
  },
})
