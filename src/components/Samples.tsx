import { samples } from '../content'
import { mailto } from '../mailto'
import { contactEmail } from '../settings'
import { CopyButton, EmailAddress } from './ContactActions'
import { Icon } from './Icons'

export function Samples() {
  return <section id="free-sample" className="section section-tint sample-section" aria-labelledby="samples-heading">
    <div className="container">
      <div className="section-heading sample-heading">
        <h2 id="samples-heading">Choose Your Free Sample</h2>
        <p className="lede">Curious what AI and automation could do for your business? Pick something below, and I’ll personally put together a free, personalized sample. No payment.</p>
      </div>
      <ul className="sample-track" id="sample-options" role="list" aria-label="Free sample options">
        {samples.map(sample => <li key={sample.id}>
          <a className="sample-card" href={mailto(contactEmail, 'Free Sample — ' + sample.title, sample.body)} aria-labelledby={sample.id + '-title'} aria-describedby={sample.id + '-description ' + sample.id + '-deliverable'}>
            <div className="sample-card-top">
              <span className="icon-tile"><Icon name={sample.icon} /></span>
              <span className="sample-mark" aria-hidden="true"><Icon name="plus" /><Icon name="tick" /></span>
            </div>
            <div className="sample-card-intro">
              <h3 id={sample.id + '-title'}>{sample.title}</h3>
              <p id={sample.id + '-description'}>{sample.description}</p>
            </div>
            <p className="sample-deliverable" id={sample.id + '-deliverable'}><strong>What you’ll get</strong>{sample.deliverable}</p>
          </a>
        </li>)}
      </ul>
      <div className="sample-pagination" id="sample-pagination" role="group" aria-label="Browse free samples" hidden>
        {samples.map(sample => <button type="button" key={sample.id} aria-label={'Show ' + sample.title} aria-controls="sample-options" />)}
      </div>
      <div className="sample-request" id="sample-request" role="region" aria-labelledby="request-heading" hidden>
        <div className="request-intro">
          <h3 id="request-heading">Great choice! Let’s make it happen.</h3>
          <p>Send me a little about your business and I’ll prepare your sample personally.</p>
          <EmailAddress id="sample-email" />
        </div>
        <div className="request-draft" data-copy-group>
          <p className="request-subject"><strong>Subject</strong><span id="sample-subject" /></p>
          <label htmlFor="sample-message">Your message</label>
          <textarea id="sample-message" rows={9} spellCheck={false} />
          <div className="request-actions">
            <a className="button button-primary" id="open-sample-email" href={mailto(contactEmail)}><Icon name="mail" /> Open Email</a>
            <CopyButton target="sample-message">Copy Message</CopyButton>
          </div>
          <p className="copy-status" role="status" />
        </div>
      </div>
      <p className="sample-alternative">Have something else in mind? <a className="text-link" href="#contact">Let’s talk.</a></p>
    </div>
  </section>
}
