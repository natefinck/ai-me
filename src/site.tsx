import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { caseStudies, questions, services } from './content'
import { Home } from './pages/Home'
import { allowAiTraining, contactEmail, name, siteName, url } from './settings'

const title = 'Nebraska AI Consulting & Automation for Small Businesses | Nate Finck'
const description = 'I help small businesses in Omaha, across Nebraska, and remotely find customers, save time, and grow with practical AI, automation, and custom software. Request a free sample.'
const homeUrl = url('/')
const personId = url('/#about')
const siteId = url('/#website')
const primaryServiceId = url('/#services')
const provider = { '@id': personId }
const areaServed = [
  { '@type': 'State', name: 'Nebraska' },
  { '@type': 'City', name: 'Omaha', containedInPlace: { '@type': 'State', name: 'Nebraska' } },
]
const availableChannel = {
  '@type': 'ServiceChannel',
  name: 'Remote AI consulting',
  serviceUrl: url('/#contact'),
}

function structuredData() {
  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name,
      url: personId,
      jobTitle: 'Software engineer and AI consultant',
      email: contactEmail,
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      name: siteName,
      url: homeUrl,
      publisher: provider,
      inLanguage: 'en-US',
    },
    {
      '@type': 'FAQPage',
      '@id': url('/#webpage'),
      url: homeUrl,
      name: title,
      description,
      inLanguage: 'en-US',
      isPartOf: { '@id': siteId },
      about: { '@id': primaryServiceId },
      mainEntity: questions.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
      hasPart: caseStudies.map(study => ({
        '@type': 'CreativeWork',
        '@id': url('/#' + study.id),
        url: url('/#' + study.id),
        name: study.title,
        description: study.summary,
        creator: provider,
      })),
    },
    {
      '@type': 'Service',
      '@id': primaryServiceId,
      name: 'AI consulting for small businesses',
      description,
      url: primaryServiceId,
      provider,
      areaServed,
      availableChannel,
    },
    ...services.map(service => ({
      '@type': 'Service',
      '@id': url('/#' + service.id),
      url: url('/#' + service.id),
      name: service.title,
      description: service.summary,
      provider,
      areaServed,
      availableChannel,
    })),
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

function PageHead() {
  const image = url('/social-card.png')
  const imageAlt = 'Nate Finck AI Consulting. Practical AI. Real business solutions.'
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="max-image-preview:large" />
    <link rel="canonical" href={homeUrl} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={siteName} />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content={homeUrl} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
  </>
}

function NotFound() {
  return <section className="page-intro">
    <div className="container">
      <h1>Page not found</h1>
      <p className="lede">The page you’re looking for may have moved.</p>
      <a className="button button-primary" href="/">Back to Home</a>
    </div>
  </section>
}

export function renderPage(template: string, home: boolean) {
  const head = home
    ? <PageHead />
    : <><title>Page not found | Nate Finck</title><meta name="robots" content="noindex" /></>
  const content = home ? <Home /> : <NotFound />

  return template
    .replace('<!-- page-head -->', () => renderToStaticMarkup(head))
    .replace('<!-- page-body -->', () => renderToStaticMarkup(<Layout home={home}>{content}</Layout>))
}

export function sitemap() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${homeUrl}</loc></url>`,
    '</urlset>',
    '',
  ].join('\n')
}

export function robots() {
  return [
    '# Search and user-directed retrieval',
    ...['*', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User']
      .map(bot => `User-agent: ${bot}\nAllow: /\n`),
    '# Separate controls for identified training crawlers',
    ...['GPTBot', 'ClaudeBot'].map(bot => `User-agent: ${bot}\n${allowAiTraining ? 'Allow' : 'Disallow'}: /\n`),
    `Sitemap: ${url('/sitemap.xml')}\n`,
  ].join('\n')
}
