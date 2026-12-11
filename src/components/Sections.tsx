import type { ReactNode } from 'react'
import { process, questions, services, solutions } from '../content'
import { Icon } from './Icons'

export function Heading({ label, title, children, id }: { label: string; title: string; children?: ReactNode; id?: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{label}</p>
    <h2 id={id}>{title}</h2>
    {children && <p className="lede">{children}</p>}
  </div>
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="page-intro">
    <div className="container">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="lede">{children}</p>
      <a className="button button-primary" href="#contact">Let’s Talk</a>
    </div>
  </section>
}

export function ServiceCards() {
  return <div className="service-grid">
    {services.map(service => <article className="service-card" key={service.id}>
      <span className="icon-tile"><Icon name={service.icon} /></span>
      <h3><a href={'/services/#' + service.id}>{service.title}</a></h3>
      <p>{service.summary}</p>
      <p className="card-example"><strong>Example</strong> {service.example}</p>
    </article>)}
  </div>
}

export function SolutionCards() {
  return <div className="solution-grid">
    {solutions.map(solution => <article className="solution-card" key={solution.id}>
      <div className="solution-icon"><Icon name={solution.icon} /></div>
      <p className="eyebrow">{solution.category}</p>
      <h3><a href={'/solutions/#' + solution.id}>{solution.title}</a></h3>
      <p>{solution.summary}</p>
    </article>)}
  </div>
}

export function Process() {
  return <section className="section" aria-labelledby="process-heading">
    <div className="container">
      <Heading label="How it works" title="From first conversation to ongoing support" id="process-heading" />
      <ol className="process-grid" role="list">
        {process.map(([title, description], index) => <li key={title}>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

export function FAQs() {
  return <section className="section section-tint" aria-labelledby="faq-heading">
    <div className="container faq-layout">
      <h2 id="faq-heading">Common questions</h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}
