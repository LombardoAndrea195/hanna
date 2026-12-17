import { contact } from '../content.js'
import { downloadVCard } from '../vcard.js'
import { Icon } from './Glyphs.jsx'

export default function ContactActions({ t, tone = 'light' }) {
  const primary = tone === 'dark' ? 'btn btn-on-dark' : 'btn btn-primary'
  const secondary = tone === 'dark' ? 'btn btn-ghost-on-dark' : 'btn btn-secondary'
  return (
    <div className="actions">
      <a className={primary} href={`mailto:${contact.email}`}>
        <Icon name="mail" />
        {t.actions.email}
      </a>
      <a className={secondary} href={contact.phoneHref}>
        <Icon name="phone" />
        {t.actions.call}
      </a>
      <a className={secondary} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
        <Icon name="linkedin" />
        {t.actions.linkedin}
      </a>
      <button type="button" className={secondary} onClick={downloadVCard}>
        <Icon name="card" />
        {t.actions.save}
      </button>
    </div>
  )
}
