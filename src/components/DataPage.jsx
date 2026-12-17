import photo from '../assets/hanna.jpg'
import { contact, fieldLabels } from '../content.js'
import Guilloche from './Guilloche.jsx'

const mrz = (s) => s.toUpperCase().replace(/[^A-Z0-9<]/g, '<').padEnd(44, '<').slice(0, 44)

const MRZ_LINES = [
  mrz(`P<ROM${contact.lastName}<<${contact.firstName}`),
  mrz('HS2026<<ROMA<IT<<SIX<LANGUAGES<<EIGHT<STAMPS'),
]

function Field({ label, children, className = '' }) {
  return (
    <div className={`dp-field ${className}`}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export default function DataPage({ t }) {
  return (
    <div className="dp">
      <Guilloche className="dp-bg" />
      <header className="dp-head">
        <span>Passport · Passaporto</span>
        <span className="dp-head__codes">
          <span>
            <small>{fieldLabels.type}</small> P
          </span>
          <span>
            <small>{fieldLabels.code}</small> ROM
          </span>
        </span>
      </header>

      <div className="dp-main">
        <figure className="dp-photo">
          <img src={photo} alt={contact.name} width="512" height="512" />
        </figure>
        <dl className="dp-fields">
          <Field label={fieldLabels.surname} className="dp-field--name">
            {contact.lastName.toUpperCase()}
          </Field>
          <Field label={fieldLabels.given} className="dp-field--name">
            {contact.firstName.toUpperCase()}
          </Field>
          <Field label={fieldLabels.nationality}>{t.data.nationality}</Field>
          <Field label={fieldLabels.residence}>{t.data.residence}</Field>
        </dl>
      </div>

      <dl className="dp-wide">
        <Field label={fieldLabels.occupation}>{t.data.occupation}</Field>
        <div className="dp-row">
          <Field label={fieldLabels.languages}>{t.data.languages}</Field>
          <Field label={fieldLabels.authority}>{t.authority}</Field>
          <img className="dp-ghost" src={photo} alt="" width="512" height="512" />
        </div>
      </dl>

      <p className="dp-mrz" aria-hidden="true">
        {MRZ_LINES[0]}
        <br />
        {MRZ_LINES[1]}
      </p>
    </div>
  )
}
