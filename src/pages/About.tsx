import { Heading, PageIntro, Process } from '../components/Sections'

export function About() {
  return <>
    <PageIntro label="About me" title="I’m Nate Finck.">I’m a Nebraska-based software engineer, consultant, and small business owner. I help other owners figure out where AI can make their day-to-day work easier.</PageIntro>
    <section className="section" aria-labelledby="experience-heading">
      <div className="container split">
        <Heading label="My background" title="Engineering experience and a small business perspective" id="experience-heading" />
        <div className="prose">
          <p>My software engineering and consulting work has taught me how to take a business problem, make sense of the details, and build a tool people can use. Running a small business has taught me how much an easier workflow can matter when time and attention are limited.</p>
          <p>You’ll work with me directly, from our first conversation through implementation and support. I help small businesses throughout Nebraska, including Omaha, and work remotely with businesses elsewhere.</p>
          <a className="text-link" href="/services/">Explore My Services</a>
        </div>
      </div>
    </section>
    <div className="section-tint"><Process /></div>
    <section className="section" aria-labelledby="responsible-heading">
      <div className="container split">
        <Heading label="Responsible AI" title="Your team stays in control" id="responsible-heading" />
        <div className="prose">
          <p>I set up AI workflows around the information your team is comfortable sharing and the decisions people need to make. Before implementation, I’ll review data access, vendor settings, and where a human should check an output or approve an action.</p>
          <p>I use scoped access and secure credential storage. For work that involves customer communication or business decisions, we can add review steps and keep the original information available for reference.</p>
        </div>
      </div>
    </section>
  </>
}
