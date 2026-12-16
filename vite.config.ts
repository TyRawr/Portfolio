import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const GAME_ORIGIN = 'https://alien-blacksite.vercel.app'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '^/alien-extract/?(?:[?]|$)': {
        target: GAME_ORIGIN,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/alien-extract\/?/, '/'),
      },
      '^/game(?:/|[?]|$)': {
        target: GAME_ORIGIN,
        changeOrigin: true,
      },
    },
  },
})
