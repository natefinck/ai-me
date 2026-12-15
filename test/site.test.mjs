import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { loadEnv } from 'vite'

const environment = loadEnv('production', process.cwd())
const address = environment.VITE_CONTACT_EMAIL?.trim() || 'ai@natefinck.com'
const origin = 'https://ai.natefinck.com'
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8')
const homepage = () => read('dist/index.html')
const jsonLd = html => JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
const meta = (html, kind, name) => html.match(new RegExp(`<meta ${kind}="${name}" content="([^"]+)"`))?.[1]

test('the homepage contains crawlable sections, a canonical URL, and social metadata', async () => {
  const html = await homepage()
  assert.equal([...html.matchAll(/<h1>/g)].length, 1)
  for (const id of ['free-sample', 'case-studies', 'services', 'about', 'contact']) {
    assert.ok(html.includes(`<section id="${id}"`))
  }
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${target}"`))
  }
  assert.match(html, /Good Life Tallow/)
  assert.match(html, /<h3>Cleaning Business<\/h3>/)
  const tallowCaseStudy = html.match(/<article class="case-card" id="good-life-tallow">(.*?)<\/article>/s)[1]
  assert.doesNotMatch(tallowCaseStudy, /<a\s/)
  assert.ok(html.includes(`<link rel="canonical" href="${origin}/"`))
  assert.doesNotMatch(html, /page-(?:head|body)/)
  const scripts = [...html.matchAll(/<script[^>]*>/g)].map(match => match[0])
  assert.equal(scripts.length, 2)
  assert.equal(scripts[0], '<script type="application/ld+json">')
  assert.match(scripts[1], /^<script type="module" crossorigin src="\/assets\/index-[\w-]+\.js">$/)
  const title = html.match(/<title>(.*?)<\/title>/)[1]
  const description = meta(html, 'name', 'description')
  assert.ok(description)
  assert.equal(meta(html, 'property', 'og:title'), title)
  assert.equal(meta(html, 'property', 'og:description'), description)
  assert.equal(meta(html, 'property', 'og:url'), origin + '/')
  assert.equal(meta(html, 'name', 'twitter:title'), title)
  assert.equal(meta(html, 'name', 'twitter:description'), description)
  assert.equal(meta(html, 'name', 'twitter:card'), 'summary_large_image')
  assert.equal(meta(html, 'name', 'twitter:image'), origin + '/social-card.png')
})

test('the consolidated schema describes visible services, FAQs and case studies', async () => {
  const html = await homepage()
  const schema = jsonLd(html)
  const graph = schema['@graph']
  assert.equal(schema['@context'], 'https://schema.org')
  assert.equal(graph.find(node => node['@type'] === 'Person').email, address)
  assert.doesNotMatch(JSON.stringify(schema), /PostalAddress|streetAddress|addressLocality/)
  const faq = graph.find(node => node['@type'] === 'FAQPage')
  assert.equal(faq.url, origin + '/')
  assert.equal(faq.mainEntity.length, 4)
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    assert.ok(html.includes(name))
    assert.ok(html.includes(acceptedAnswer.text))
  }
  const entries = graph.filter(node => node['@type'] === 'Service')
  assert.equal(entries.length, 5)
  for (const service of entries) {
    assert.ok(html.includes(`id="${new URL(service.url).hash.slice(1)}"`))
    assert.ok(service.areaServed.some(area => area.name === 'Nebraska'))
    assert.ok(service.areaServed.some(area => area.name === 'Omaha'))
    assert.ok(service.availableChannel.name.includes('Remote'))
  }
  assert.equal(faq.hasPart.length, 2)
  for (const study of faq.hasPart) {
    assert.ok(html.includes(`id="${new URL(study.url).hash.slice(1)}"`))
    assert.ok(html.includes(study.name))
  }
})

test('static mail links contain the consultation and all three sample drafts', async () => {
  const html = await homepage()
  const expected = new Map([
    ['Free Sample — Find My Next Customers', 'My ideal customers:'],
    ['Free Sample — Find My Automation Opportunities', 'A little about what we do:'],
    ['Free Sample — Analyze My Competitors', 'Industry or service area:'],
    ['Free Business Consultation', 'What I\'d like help with:'],
  ])
  for (const [, href] of html.matchAll(/href="(mailto:[^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&').replaceAll('&#x27;', "'"))
    assert.equal(decodeURIComponent(url.pathname), address)
    if (!url.search) continue
    const subject = url.searchParams.get('subject')
    assert.ok(expected.has(subject))
    assert.match(url.searchParams.get('body'), /^Hi Nate,\r\n\r\n/)
    assert.ok(url.searchParams.get('body').includes(expected.get(subject)))
    expected.delete(subject)
  }
  assert.equal(expected.size, 0)
  assert.match(html, /id="sample-request"[^>]+hidden=""/)
  assert.match(html, /data-copy-target="sample-message"[^>]+hidden=""/)
  assert.match(html, /data-copy-target="contact-email"[^>]+hidden=""/)
})

test('the sitemap lists only the homepage and old routes permanently redirect', async () => {
  const [sitemap, rules, robots, notFound, rawConfig, html] = await Promise.all(
    ['dist/sitemap.xml', 'dist/_redirects', 'dist/robots.txt', 'dist/404.html', 'wrangler.jsonc', 'dist/index.html'].map(read),
  )
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(result => result[1]), [origin + '/'])
  const redirectLines = []
  for (const [path, section] of [['services', 'services'], ['solutions', 'case-studies'], ['about', 'about']]) {
    for (const suffix of ['', '/', '/index.html']) redirectLines.push(`/${path}${suffix} /#${section} 301`)
    assert.ok(html.includes(`id="${section}"`))
    await assert.rejects(access(new URL(`../dist/${path}/index.html`, import.meta.url)), { code: 'ENOENT' })
  }
  assert.deepEqual(rules.trim().split('\n'), redirectLines)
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
