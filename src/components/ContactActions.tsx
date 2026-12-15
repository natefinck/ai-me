import { contactEmail } from '../settings'
import { mailto } from '../mailto'
import { Icon } from './Icons'

export function CopyButton({ target, children, label }: { target: string; children: string; label?: string }) {
  return <button className="copy-button" data-copy-target={target} aria-label={label} type="button" hidden>
    <span className="copy-label">{children}</span>
    <span className="copied-label"><Icon name="tick" /> Copied!</span>
  </button>
}

export function EmailAddress({ id }: { id: string }) {
  return <div data-copy-group>
    <div className="contact-email-row">
      <a className="button contact-email-link" href={mailto(contactEmail)}>
        <Icon name="mail" />
        <span id={id}>{contactEmail}</span>
      </a>
      <CopyButton target={id} label="Copy email address">Copy</CopyButton>
    </div>
    <p className="copy-status" role="status" />
  </div>
}
