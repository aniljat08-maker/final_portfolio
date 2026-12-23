import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteConfig } from './src/data/siteConfig'

// index.html ke %NAME% aur %ROLE% build time par siteConfig se bharte hain
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-meta',
      transformIndexHtml: (html) =>
        html.replace(/%NAME%/g, siteConfig.name).replace(/%ROLE%/g, siteConfig.role),
    },
  ],
})
