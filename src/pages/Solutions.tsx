import { Icon } from '../components/Icons'
import { PageIntro } from '../components/Sections'
import { solutions } from '../content'

export function Solutions() {
  return <>
    <PageIntro label="Real-world applications" title="AI workflows in practice">Explore three projects I’ve built or am developing for reporting, wholesale outreach, and commercial lead generation.</PageIntro>
    <section className="section" aria-label="Example projects">
      <div className="container project-list">
        {solutions.map(solution => <article className="project" id={solution.id} key={solution.id}>
          <div>
            <span className="icon-tile"><Icon name={solution.icon} /></span>
            <p className="eyebrow">{solution.category}</p>
            <h2>{solution.title}</h2>
            <p>{solution.problem}</p>
            <p>{solution.outcome}</p>
          </div>
          <div className="project-flow">
            <h3>Workflow</h3>
            <ol>{solution.workflow.map(step => <li key={step}>{step}</li>)}</ol>
          </div>
        </article>)}
      </div>
    </section>
  </>
}
