import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url';
import VitePluginWebpCompress from 'vite-plugin-webp-compress';


const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePluginWebpCompress()
  ],
  resolve:{
    alias:{
      "@": path.resolve(__dirname, './src'),
      "~": path.resolve(__dirname, './public'),
    }
  },
  build: {
    target: 'esnext',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('tanstack')) {
            return 'tanstack';
          }
        }
      },
    },
  },
})
