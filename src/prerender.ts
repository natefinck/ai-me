import { readFile, writeFile } from 'node:fs/promises'
import { redirects } from './routes'
import { renderPage, robots, sitemap } from './site'

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!-- page-head -->') || !template.includes('<!-- page-body -->')) {
  throw new Error('The Vite output is missing the prerender placeholders.')
}

await Promise.all([
  writeFile('dist/index.html', renderPage(template, true)),
  writeFile('dist/404.html', renderPage(template, false)),
  writeFile('dist/sitemap.xml', sitemap()),
  writeFile('dist/robots.txt', robots()),
  writeFile('dist/_redirects', [...redirects].map(([path, target]) => `${path} ${target} 301\n`).join('')),
])
console.log('Prerendered the homepage and 404 page, and generated discovery and redirect files.')
