import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { questions, services, solutions } from './content'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { Solutions } from './pages/Solutions'
import { allowAiTraining, contactEmail, name, siteName, url } from './settings'

type Page = {
  path: '/' | `/${string}/`
  title: string
  description: string
  component: ComponentType
  label?: string
  type?: 'FAQPage' | 'CollectionPage' | 'ProfilePage'
}

export const pages: readonly Page[] = [
  {
    path: '/',
    title: 'Nebraska AI Consulting for Small Businesses | Nate Finck',
    description: 'I help small businesses in Omaha, across Nebraska, and remotely with practical AI consulting, workflow automation, and custom software.',
    component: Home,
  },
  {
    path: '/services/',
    title: 'Small Business AI Automation & Consulting Services | Nate Finck',
    description: 'Explore AI workflow automation, lead generation, custom AI apps, dashboards, assistants, and hands-on training for small businesses.',
    component: Services,
    label: 'Services',
    type: 'FAQPage',
  },
  {
    path: '/solutions/',
    title: 'Real-World AI Applications for Small Businesses | Nate Finck',
    description: 'See practical AI workflows for Shopify analytics, wholesale outreach, and commercial lead generation, with examples of how each works.',
    component: Solutions,
    label: 'Real-World Applications',
    type: 'CollectionPage',
  },
  {
    path: '/about/',
    title: 'About Nate Finck | Nebraska Software Engineer & AI Consultant',
    description: 'Meet Nate Finck, a Nebraska-based software engineer, AI consultant, and small business owner. Learn how I approach implementation, privacy, and support.',
    component: About,
    label: 'About',
    type: 'ProfilePage',
  },
]

const homeUrl = url('/')
const personId = url('/about/#nate-finck')
const siteId = homeUrl + '#website'
const primaryServiceId = homeUrl + '#ai-consulting'
const provider = { '@id': personId }
const areaServed = [
  { '@type': 'State', name: 'Nebraska' },
  { '@type': 'City', name: 'Omaha', containedInPlace: { '@type': 'State', name: 'Nebraska' } },
]
const availableChannel = {
  '@type': 'ServiceChannel',
  name: 'Remote AI consulting',
  serviceUrl: homeUrl + '#contact',
}

function structuredData(page: Page) {
  const canonical = url(page.path)
  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name,
      url: url('/about/'),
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
      '@type': page.type ?? 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': siteId },
      ...(page.label && { breadcrumb: { '@id': canonical + '#breadcrumb' } }),
      ...(page.path === '/' && { mainEntity: { '@id': primaryServiceId } }),
      ...(page.type === 'ProfilePage' && { mainEntity: provider }),
      ...(page.type === 'FAQPage' && {
        about: services.map(service => ({ '@id': url('/services/#' + service.id) })),
        mainEntity: questions.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      }),
      ...(page.type === 'CollectionPage' && {
        hasPart: solutions.map(solution => ({
          '@type': 'CreativeWork',
          '@id': url('/solutions/#' + solution.id),
          url: url('/solutions/#' + solution.id),
          name: solution.title,
          description: solution.summary,
          creator: provider,
        })),
      }),
    },
    ...(page.path === '/' ? [{
      '@type': 'Service',
      '@id': primaryServiceId,
      name: 'AI consulting for small businesses',
      description: page.description,
      url: homeUrl,
      provider,
      areaServed,
      availableChannel,
    }] : []),
    ...(page.type === 'FAQPage' ? services.map(service => ({
      '@type': 'Service',
      '@id': url('/services/#' + service.id),
      url: url('/services/#' + service.id),
      name: service.title,
      description: service.details,
      provider,
      areaServed,
      availableChannel,
    })) : []),
    ...(page.label ? [{
      '@type': 'BreadcrumbList',
      '@id': canonical + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: page.label, item: canonical },
      ],
    }] : []),
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

function PageHead({ page }: { page: Page }) {
  const canonical = url(page.path)
  const image = url('/social-card.png')
  const imageAlt = 'Nate Finck AI Consulting. Practical AI. Real business solutions.'
  return <>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta name="robots" content="max-image-preview:large" />
    <link rel="canonical" href={canonical} />
    <meta property="og:type" content={page.type === 'ProfilePage' ? 'profile' : 'website'} />
    <meta property="og:site_name" content={siteName} />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content={canonical} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(page) }} />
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

export function renderPage(template: string, page?: Page) {
  const Content = page?.component ?? NotFound
  const head = page
    ? <PageHead page={page} />
    : <><title>Page not found | Nate Finck</title><meta name="robots" content="noindex" /></>
  return template
    .replace('<!-- page-head -->', () => renderToStaticMarkup(head))
    .replace('<!-- page-body -->', () => renderToStaticMarkup(<Layout path={page?.path}><Content /></Layout>))
}

export function sitemap() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(({ path }) => `  <url><loc>${url(path)}</loc></url>`),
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
