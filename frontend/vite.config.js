import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import basicSsl from '@vitejs/plugin-basic-ssl'

export default defineConfig({
  plugins: [
    react(),
    basicSsl(),
  ],
  server: {
    host: true,
    port: 5173,
    https: true,

    proxy: {
      '/api': {
        target: process.env.VITE_DEV_BACKEND_URL,
        changeOrigin: true,
      },
    },
  },
});
