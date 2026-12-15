import { EmailAddress } from '../components/ContactActions'
import { Icon } from '../components/Icons'
import { Samples } from '../components/Samples'
import { caseStudies, consultation, questions, services } from '../content'
import { mailto } from '../mailto'
import { contactEmail } from '../settings'

function Hero() {
  return <section className="hero">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow"><span className="label-line" /> Independent AI consulting</p>
        <h1>Less busywork.<br /><span>More room to grow.</span></h1>
        <p className="lede">I’m Nate, a Nebraska software engineer and small business owner. I help businesses find customers, save time, and make everyday work easier with practical AI, automation, and custom software.</p>
        <div className="button-row">
          <a className="button button-primary" href="#free-sample">Choose Your Free Sample</a>
          <a className="button button-outline" href="#contact">Free Consultation</a>
        </div>
      </div>
      <figure className="workflow">
        <figcaption><span className="workflow-indicator" /> Example workflow</figcaption>
        <ol role="list">
          <li><span className="icon-tile"><Icon name="mail" /></span><span><strong>New customer inquiry</strong><small>Capture the details</small></span></li>
          <li><span className="icon-tile"><Icon name="workflow" /></span><span><strong>Organize & prepare</strong><small>Log the request and draft a reply</small></span></li>
          <li><span className="icon-tile"><Icon name="check" /></span><span><strong>Review & send</strong><small>Keep your team in control</small></span></li>
        </ol>
      </figure>
    </div>
    <div className="container service-area"><Icon name="pin" /> Serving Nebraska, including Omaha, and working remotely</div>
  </section>
}

function CaseStudies() {
  return <section id="case-studies" className="section" aria-labelledby="case-studies-heading">
    <div className="container">
      <div className="section-heading">
        <h2 id="case-studies-heading">Real Businesses. Real Solutions.</h2>
        <p className="lede">See how practical technology can make a difference for small businesses like yours.</p>
      </div>
      <div className="case-grid">
        {caseStudies.map(study => <article className="case-card" id={study.id} key={study.id}>
          <span className="icon-tile"><Icon name={study.icon} /></span>
          <p className="eyebrow">{study.category}</p>
          <h3>{study.title}</h3>
          <p>{study.summary}</p>
          <ul>{study.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          {'ongoing' in study && <p className="case-ongoing">{study.ongoing}</p>}
        </article>)}
        <article className="case-card case-invitation">
          <span className="icon-tile"><Icon name="shop" /></span>
          <p className="eyebrow">The Next Success Story</p>
          <h3>Your Business</h3>
          <p>Every business has something that could run a little smarter. Whether it’s finding new customers, saving hours of repetitive work, or building something entirely custom, your business could be next.</p>
          <a className="button button-outline case-link" href="#free-sample">Let’s Build Something Together</a>
        </article>
      </div>
    </div>
  </section>
}

function Services() {
  return <section id="services" className="section section-tint" aria-labelledby="services-heading">
    <div className="container">
      <div className="section-heading">
        <h2 id="services-heading">How I Can Help</h2>
        <p className="lede">Start with the work you’d like to make easier or the part of your business you want to grow.</p>
      </div>
      <div className="service-grid">
        {services.map(service => <article className="service-card" id={service.id} key={service.id}>
          <span className="icon-tile"><Icon name={service.icon} /></span>
          <h3>{service.title}</h3>
          <p>{service.summary}</p>
          <ul>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </article>)}
      </div>
      <div className="service-faq">
        <h3>Common questions</h3>
        <div className="faq-list">
          {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="section" aria-labelledby="about-heading">
    <div className="container split">
      <div className="section-heading">
        <p className="eyebrow">About me</p>
        <h2 id="about-heading">Hi, I’m Nate.</h2>
      </div>
      <div className="prose">
        <p>I’m a professional software engineer and a Nebraska small business owner. I use the same kinds of tools I build for clients to track sales, research wholesale partners, and manage the day-to-day work of my own business.</p>
        <p>You’ll work directly with me. We’ll start with something useful for your team, build around the tools you already use where it makes sense, and talk through how to keep it running.</p>
      </div>
    </div>
  </section>
}

function Consultation() {
  return <section id="contact" className="section contact" aria-labelledby="contact-heading">
    <div className="container contact-inner">
      <div>
        <h2 id="contact-heading">Let’s Talk About Your Business.</h2>
        <p>Not sure where to start? Tell me a little about your business, what’s taking up your time, or what you’d like to improve. We can spend 20 minutes exploring what AI, automation, or custom software could do for you.</p>
        <p className="consultation-promise">Free.</p>
      </div>
      <div className="contact-action">
        <a className="button contact-email-link" href={mailto(contactEmail, consultation.subject, consultation.body)}><Icon name="mail" /> Request a Free Consultation</a>
        <EmailAddress id="contact-email" />
      </div>
    </div>
  </section>
}

export function Home() {
  return <><Hero /><Samples /><CaseStudies /><Services /><About /><Consultation /></>
}
