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
        <div className="contact-email-row">
          <a className="button contact-email-link" href={'mailto:' + contactEmail}>
            <Icon name="mail" />
            <span id="contact-email">{contactEmail}</span>
          </a>
          <button className="copy-button" id="copy-email" type="button" aria-label="Copy email address" hidden>Copy</button>
        </div>
        <p className="copy-status" id="copy-status" role="status" />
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
        <p className="footer-bitcoin">
          Interested in Bitcoin? <a className="text-link" href="https://bitcoin.natefinck.com/" aria-label="Learn more about Bitcoin">
            Learn more.<svg className="bitcoin-icon" aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 3.5h5.1a2.25 2.25 0 0 1 0 4.5H5.5m3.9 0a2.4 2.4 0 0 1 0 4.8H4m1.5-9.3v9.3m2-11.2v1.9m2.6-1.9v2m-2.6 9.2v1.7m2.6-1.8v1.8" />
            </svg>
          </a>
        </p>
      </div>
    </footer>
  </>
}
