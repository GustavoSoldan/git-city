import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Em produção a hospedagem executa os arquivos da pasta api.
 * No computador quem faz esse papel é este plugin, para bastar um `npm run dev`.
 */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      // Sem o prefixo VITE_, o token fica só no servidor e não entra no site
      const env = loadEnv(server.config.mode, server.config.root, '')
      process.env.GITHUB_TOKEN = env.GITHUB_TOKEN ?? ''

      server.middlewares.use('/api/city', async (req, res, next) => {
        try {
          const { GET } = await server.ssrLoadModule('/api/city.ts')
          const url = new URL(req.originalUrl ?? '/', 'http://localhost')
          const response: Response = await GET(new Request(url))

          res.statusCode = response.status
          response.headers.forEach((value, name) => res.setHeader(name, value))
          res.end(await response.text())
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
