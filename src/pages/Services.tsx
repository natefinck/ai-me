import { Icon } from '../components/Icons'
import { FAQs, PageIntro } from '../components/Sections'
import { services } from '../content'

export function Services() {
  return <>
    <PageIntro label="Services" title="AI consulting for small businesses">I help small businesses with business process automation, custom AI application development, and hands-on training. I serve Omaha and the rest of Nebraska and work remotely.</PageIntro>
    <section className="section" aria-label="Consulting services">
      <div className="container detail-layout">
        <nav className="contents-nav" aria-label="On this page">
          <p className="eyebrow">On this page</p>
          {services.map(service => <a key={service.id} href={'#' + service.id}>{service.title}</a>)}
          <a href="#faq-heading">Common questions</a>
        </nav>
        <div className="detail-list">
          {services.map(service => <article className="detail-item" key={service.id} id={service.id}>
            <span className="icon-tile"><Icon name={service.icon} /></span>
            <h2>{service.title}</h2>
            <p>{service.details}</p>
            <p className="detail-example"><strong>Example</strong> {service.example}</p>
          </article>)}
          <a className="text-link" href="/solutions/">See Real-World Applications</a>
        </div>
      </div>
    </section>
    <FAQs />
  </>
}
