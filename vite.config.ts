import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function devPages(): Plugin {
  return {
    name: 'dev-pages',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const { pathname, search } = new URL(request.url ?? '/', 'http://localhost')
        const isHead = request.method === 'HEAD'
        const isDiscoveryFile = pathname === '/robots.txt' || pathname === '/sitemap.xml'

        if ((!isHead && request.method !== 'GET') || pathname.startsWith('/@') ||
            (pathname.includes('.') && !isDiscoveryFile && pathname !== '/404.html')) {
          return next()
        }

        try {
          const site = await server.ssrLoadModule('/src/site.tsx') as typeof import('./src/site')
          if (isDiscoveryFile) {
            const isRobots = pathname === '/robots.txt'
            response.writeHead(200, { 'Content-Type': `${isRobots ? 'text/plain' : 'application/xml'}; charset=utf-8` })
            response.end(isHead ? undefined : isRobots ? site.robots() : site.sitemap())
            return
          }

          const page = site.pages.find(({ path }) => path === pathname || path === pathname + '/')
          if (page && page.path !== pathname) {
            response.writeHead(308, { Location: page.path + search }).end()
            return
          }

          const template = await readFile(resolve(server.config.root, 'index.html'), 'utf8')
          const html = await server.transformIndexHtml(pathname, site.renderPage(template, page))
          response.writeHead(page ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' })
          response.end(isHead ? undefined : html)
        } catch (error) {
          if (error instanceof Error) server.ssrFixStacktrace(error)
          next(error)
        }
      })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [react(), devPages()],
  build: { copyPublicDir: !isSsrBuild, modulePreload: { polyfill: false } },
}))
