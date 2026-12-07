import react from '@vitejs/plugin-react'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        autoSubfolderIndex: true,
        failOnError: true,
      },
      pages: [
        { path: '/', prerender: { enabled: true } },
        { path: '/about', prerender: { enabled: true } },
        { path: '/research', prerender: { enabled: true } },
        { path: '/work', prerender: { enabled: true } },
      ],
    }),
    react(),
    tailwindcss(),
    nitro(),
  ],
})
