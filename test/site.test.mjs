import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { loadEnv } from 'vite'

const environment = loadEnv('production', process.cwd())

const origin = 'https://ai.natefinck.com'
const publicPages = new Map([
  ['/', 'Practical AI.'],
  ['/services/', 'AI consulting for small businesses'],
  ['/solutions/', 'AI workflows in practice'],
  ['/about/', 'I’m Nate Finck.'],
])
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8')
const htmlFor = path => read(`dist${path}index.html`)
const jsonLd = html => JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
const meta = (html, kind, name) => html.match(new RegExp(`<meta ${kind}="${name}" content="([^"]+)"`))?.[1]

test('all public pages contain static content and route-specific search and sharing metadata', async () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const [path, heading] of publicPages) {
    const html = await htmlFor(path)
    const canonical = origin + path
    assert.equal([...html.matchAll(/<h1>/g)].length, 1)
    assert.ok(html.match(/<h1>(.*?)<\/h1>/s)[1].includes(heading))
    assert.ok(html.includes('<main id="main-content"'))
    assert.ok(html.includes('href="#contact"'))
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`))
    assert.ok(html.includes(`href="${path}" aria-current="page"`))
    const scripts = [...html.matchAll(/<script[^>]*>/g)].map(match => match[0])
    assert.equal(scripts.length, 2)
    assert.equal(scripts[0], '<script type="application/ld+json">')
    assert.match(scripts[1], /^<script type="module" crossorigin src="\/assets\/index-[\w-]+\.js">$/)
    assert.doesNotMatch(html, /page-(?:head|body)/)
    const title = html.match(/<title>(.*?)<\/title>/)[1]
    const description = meta(html, 'name', 'description')
    assert.equal(meta(html, 'property', 'og:title'), title)
    assert.ok(description)
    assert.equal(meta(html, 'property', 'og:description'), description)
    assert.equal(meta(html, 'property', 'og:url'), canonical)
    assert.equal(meta(html, 'name', 'twitter:title'), title)
    assert.equal(meta(html, 'name', 'twitter:description'), description)
    assert.equal(meta(html, 'name', 'twitter:card'), 'summary_large_image')
    assert.equal(meta(html, 'name', 'twitter:image'), origin + '/social-card.png')
    titles.add(title)
    descriptions.add(description)

    const schema = jsonLd(html)
    assert.equal(schema['@context'], 'https://schema.org')
    assert.ok(schema['@graph'].some(node => node['@type'] === 'Person' && node.name === 'Nate Finck'))
    assert.ok(schema['@graph'].some(node => node['@id'] === canonical + '#webpage'))
    assert.doesNotMatch(JSON.stringify(schema), /PostalAddress|streetAddress|addressLocality/)
  }
  assert.equal(titles.size, publicPages.size)
  assert.equal(descriptions.size, publicPages.size)
})

test('service and FAQ schema match their visible HTML', async () => {
  const html = await htmlFor('/services/')
  const graph = jsonLd(html)['@graph']
  const faq = graph.find(node => node['@type'] === 'FAQPage')
  assert.equal(faq.mainEntity.length, 7)
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    assert.ok(html.includes(name))
    assert.ok(html.includes(acceptedAnswer.text))
  }
  const entries = graph.filter(node => node['@type'] === 'Service')
  assert.equal(entries.length, 6)
  for (const service of entries) {
    assert.ok(html.includes(`id="${new URL(service.url).hash.slice(1)}"`))
    assert.ok(service.areaServed.some(area => area.name === 'Nebraska'))
    assert.ok(service.areaServed.some(area => area.name === 'Omaha'))
    assert.ok(service.availableChannel.name.includes('Remote'))
  }
})

test('sitemap, robots, icon assets and error-page deployment settings are valid', async () => {
  const [sitemap, robots, notFound, rawConfig] = await Promise.all(
    ['dist/sitemap.xml', 'dist/robots.txt', 'dist/404.html', 'wrangler.jsonc'].map(read),
  )
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(result => result[1]), [...publicPages.keys()].map(path => origin + path))
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.match(robots, /User-agent: \*\nAllow: \/\n/)
  for (const bot of ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot']) {
    assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /\n`))
  }
  const trainingDirective = environment.VITE_ALLOW_AI_TRAINING === 'true' ? 'Allow' : 'Disallow'
  for (const bot of ['GPTBot', 'ClaudeBot']) {
    assert.ok(robots.includes(`User-agent: ${bot}\n${trainingDirective}: /\n`))
  }
  assert.match(notFound, /<h1>Page not found<\/h1>/)
  assert.match(notFound, /name="robots" content="noindex"/)
  assert.doesNotMatch(notFound, /rel="canonical"/)

  const config = JSON.parse(rawConfig)
  assert.deepEqual(config.routes, [{ pattern: 'ai.natefinck.com', custom_domain: true }])
  assert.equal(config.assets.directory, './dist')
  assert.equal(config.assets.not_found_handling, '404-page')
  assert.equal(config.assets.html_handling, 'auto-trailing-slash')
  assert.equal(config.preview_urls, false)
  assert.equal(config.workers_dev, false)
  for (const [file, width, height] of [['favicon.png', 32, 32], ['apple-touch-icon.png', 180, 180], ['social-card.png', 1200, 630]]) {
    const png = await readFile(new URL('../dist/' + file, import.meta.url))
    assert.equal(png.subarray(1, 4).toString(), 'PNG')
    assert.equal(png.readUInt32BE(16), width)
    assert.equal(png.readUInt32BE(20), height)
  }
})

test('contact links and structured data use the public inbox', async () => {
  const email = environment.VITE_CONTACT_EMAIL?.trim() || 'ai@natefinck.com'
  for (const path of publicPages.keys()) {
    const html = await htmlFor(path)
    assert.ok(html.includes('id="contact"'))
    assert.ok(html.includes('href="mailto:' + email + '"'))
    assert.ok(html.includes('<span id="contact-email">' + email + '</span>'))
    assert.match(html, /<button[^>]+id="copy-email"[^>]+hidden="">Copy<\/button>/)
    assert.match(html, /id="copy-status" role="status"/)
    assert.equal(jsonLd(html)['@graph'].find(node => node['@type'] === 'Person').email, email)
  }
})
