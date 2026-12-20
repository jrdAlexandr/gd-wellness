import { defineConfig, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Локально повторяем rewrites из vercel.json: /healthy-club без слэша → страница клуба
const cleanRoutes = (): Plugin => {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    if (req.url && /^\/healthy-club(\?|$)/.test(req.url)) {
      req.url = req.url.replace('/healthy-club', '/healthy-club/')
    }
    next()
  }
  return {
    name: 'clean-routes',
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  }
}

export default defineConfig({
  plugins: [react(), cleanRoutes()],
  server: {
    host: true,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        club: resolve(__dirname, 'healthy-club/index.html'),
      },
    },
  },
})
