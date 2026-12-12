import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { metaCondivisione } from './src/lib/metaCondivisione.ts'
import { precaricaFont } from './src/lib/precaricaFont.ts'

const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL
const urlSito = dominio ? `https://${dominio}` : ''

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    tailwindcss(),
    { name: 'meta-condivisione', transformIndexHtml: () => metaCondivisione(urlSito) },
    {
      name: 'precarica-font',
      transformIndexHtml: (_html, { bundle }) => precaricaFont(Object.keys(bundle ?? {})),
    },
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { include: [/index\.css/] },
  },
})
