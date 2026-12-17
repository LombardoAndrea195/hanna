import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { contact } from '../content.js'
import ContactActions from './ContactActions.jsx'
import { Emblem } from './Glyphs.jsx'

function useQr() {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    const css = getComputedStyle(document.documentElement)
    const dark = css.getPropertyValue('--accent').trim() || '#1b365d'
    const light = css.getPropertyValue('--surface').trim() || '#faf9f5'
    QRCode.toString(window.location.href.split('#')[0], {
      type: 'svg',
      margin: 0,
      errorCorrectionLevel: 'M',
      color: { dark, light },
    })
      .then(setSvg)
      .catch(() => setSvg(''))
  }, [])
  return svg
}

export default function BackCover({ t }) {
  const qr = useQr()
  return (
    <footer className="back" aria-labelledby="back-title">
      <div className="container back__grid">
        <div className="back__text">
          <Emblem className="back__emblem" />
          <h2 className="back__title" id="back-title">
            {t.backTitle}
          </h2>
          <p className="back__body">{t.backBody}</p>
          <ContactActions t={t} tone="dark" />
          <ul className="back__details">
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                {contact.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>
        {qr && (
          <figure className="qr-card">
            <div className="qr" role="img" aria-label={t.qr} dangerouslySetInnerHTML={{ __html: qr }} />
            <figcaption>{t.qr}</figcaption>
          </figure>
        )}
      </div>
      <p className="container back__foot">
        <span>{contact.name}</span>
        <span>{t.footer}</span>
        <span className="tnum">© {new Date().getFullYear()}</span>
      </p>
    </footer>
  )
}
