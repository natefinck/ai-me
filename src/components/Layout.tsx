import type { ReactNode } from 'react'
import { name } from '../settings'
import { BrandMark } from './Icons'

function Brand() {
  return <a className="brand" href="/">
    <BrandMark />
    <span><strong>{name}</strong><small>AI Consulting</small></span>
  </a>
}

export function Layout({ children, home }: { children: ReactNode; home: boolean }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <a className="button button-outline nav-cta" href={home ? "#contact" : "/#contact"}>Let’s Talk</a>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>
      {children}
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
