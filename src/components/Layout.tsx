import type { ReactNode } from 'react'
import { contactEmail, name } from '../settings'
import { BrandMark, Icon } from './Icons'

const nav = [
  ['/', 'Home'],
  ['/services/', 'Services'],
  ['/solutions/', 'Applications'],
  ['/about/', 'About'],
] as const

function Brand() {
  return <a className="brand" href="/">
    <BrandMark />
    <span><strong>{name}</strong><small>AI Consulting</small></span>
  </a>
}

export function Contact() {
  return <section id="contact" className="section contact" aria-labelledby="contact-heading">
    <div className="container contact-inner">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-heading">Let’s talk about your business.</h2>
        <p>Not sure where to start with AI? Tell me a little about your business and what you’d like to improve. We’ll figure out what’s possible.</p>
      </div>
      <div className="contact-action">
        <a className="button button-primary" href={'mailto:' + contactEmail}><Icon name="mail" /> Email Nate</a>
        <span>{contactEmail}</span>
      </div>
    </div>
  </section>
}

export function Layout({ path, children }: { path?: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Main navigation">
          {nav.map(([href, label]) => <a key={href} href={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <a className="button button-outline nav-cta" href="#contact">Let’s Talk</a>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>
      {children}
      <Contact />
    </main>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Brand />
          <p>Nebraska, including Omaha · Remote consulting</p>
        </div>
        <p className="footer-note">AI-generated information may require human review. Outcomes vary, and I tailor each engagement to the needs of the business.</p>
      </div>
    </footer>
  </>
}
