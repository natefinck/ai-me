import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages, renderPage, robots, sitemap } from './site'

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!-- page-head -->') || !template.includes('<!-- page-body -->')) {
  throw new Error('The Vite output is missing the prerender placeholders.')
}

for (const page of pages) {
  const file = `dist${page.path}index.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, renderPage(template, page))
}

await Promise.all([
  writeFile('dist/404.html', renderPage(template)),
  writeFile('dist/sitemap.xml', sitemap()),
  writeFile('dist/robots.txt', robots()),
])
console.log(`Prerendered ${pages.length} public pages, the 404 page, sitemap.xml, and robots.txt.`)
