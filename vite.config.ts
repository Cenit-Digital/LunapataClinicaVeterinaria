import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const estilos = fileURLToPath(new URL('./src/styles', import.meta.url))
export default defineConfig({
  plugins: [react()],

  build: {
    rolldownOptions: { checks: { pluginTimings: false } },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@styles': estilos,
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [estilos],
        quietDeps: true,
        additionalData: '@use "api" as *;\n',
      },
    },
  },

})
