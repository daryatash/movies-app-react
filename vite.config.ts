import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { githubPagesSpa } from "@sctg/vite-plugin-github-pages-spa"


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    githubPagesSpa({
      verbose: true, // показывает логи при сборке
    }),
  ],
  base: '/movies-app-react/',
  server: {
    proxy: {
      '/api': {
        target: 'https://kinopoiskapiunofficial.tech',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
