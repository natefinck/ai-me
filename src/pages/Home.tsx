import { Icon } from '../components/Icons'
import { Heading, Process, ServiceCards, SolutionCards } from '../components/Sections'
import { industries } from '../content'

function Workflow() {
  return <figure className="workflow">
    <figcaption><span className="workflow-indicator" /> Example workflow</figcaption>
    <ol role="list">
      <li><span className="icon-tile"><Icon name="mail" /></span><span><strong>New customer inquiry</strong><small>Capture the details</small></span></li>
      <li><span className="icon-tile"><Icon name="workflow" /></span><span><strong>Organize & prepare</strong><small>Log the request and draft a reply</small></span></li>
      <li><span className="icon-tile"><Icon name="check" /></span><span><strong>Review & send</strong><small>Keep your team in control</small></span></li>
    </ol>
  </figure>
}

export function Home() {
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="label-line" /> Independent AI consulting</p>
          <h1>Practical AI.<br /><span>Real business solutions.</span></h1>
          <p className="lede">I help small businesses save time, simplify operations, and grow through customized AI solutions, intelligent automation, and modern software.</p>
          <div className="button-row">
            <a className="button button-primary" href="#contact">Let’s Talk</a>
            <a className="button button-outline" href="/services/">Explore Services</a>
          </div>
        </div>
        <Workflow />
      </div>
      <div className="container service-area"><Icon name="pin" /> Serving Nebraska, including Omaha, and working remotely</div>
    </section>

    <section className="section" aria-labelledby="services-heading">
      <div className="container">
        <Heading label="Services" title="How I can help" id="services-heading">I offer hands-on AI implementation, custom software, and guidance for small businesses.</Heading>
        <ServiceCards />
        <a className="button button-outline section-action" href="/services/">View All Services</a>
      </div>
    </section>

    <section className="section section-tint" aria-labelledby="industries-heading">
      <div className="container">
        <Heading label="Who I help" title="Where AI can fit in your business" id="industries-heading">Here are examples of tasks different kinds of small businesses could simplify.</Heading>
        <ul className="industry-grid" role="list">
          {industries.map(([title, example]) => <li key={title}><h3>{title}</h3><p>{example}</p></li>)}
        </ul>
      </div>
    </section>

    <section className="section" aria-labelledby="applications-heading">
      <div className="container">
        <Heading label="Real-world applications" title="What practical AI looks like" id="applications-heading">These are projects I’ve built or am developing to solve everyday business problems.</Heading>
        <SolutionCards />
        <a className="button button-outline section-action" href="/solutions/">Explore the Workflows</a>
      </div>
    </section>

    <div className="section-tint"><Process /></div>

    <section className="section" aria-labelledby="about-heading">
      <div className="container split">
        <Heading label="About me" title="Hi, I’m Nate." id="about-heading" />
        <div className="prose">
          <p>I’m a Nebraska-based software engineer, consultant, and small business owner. I understand the technical work that goes into AI and the practical work of running a business.</p>
          <p>I’ll work with you directly to find a manageable place to start, build what fits, and help your team use it with confidence.</p>
          <a className="text-link" href="/about/">More About Me</a>
        </div>
      </div>
    </section>
  </>
}
