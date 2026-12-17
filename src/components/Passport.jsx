import { useEffect, useRef, useState } from 'react'
import { contact } from '../content.js'
import { prefersReducedMotion } from '../hooks.js'
import ContactActions from './ContactActions.jsx'
import DataPage from './DataPage.jsx'
import Guilloche from './Guilloche.jsx'
import { Chip, Emblem } from './Glyphs.jsx'

export default function Passport({ t }) {
  const [open, setOpen] = useState(prefersReducedMotion)
  const touched = useRef(false)

  // Open the passport by itself shortly after load, unless the visitor already did.
  useEffect(() => {
    const id = setTimeout(() => {
      if (!touched.current) setOpen(true)
    }, 1600)
    return () => clearTimeout(id)
  }, [])

  const toggle = (next) => {
    touched.current = true
    setOpen(next)
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="visually-hidden">
        {contact.name}, {t.data.occupation}
      </h1>
      <p className="hero-mark" aria-hidden="true">
        HS
      </p>

      <div className={`book${open ? ' is-open' : ''}`}>
        <article className="page page--data" aria-label={`${contact.name}: Passport · Passaporto`}>
          <DataPage t={t} />
        </article>

        <div className="cover">
          <button
            type="button"
            className="cover__face cover__front"
            onClick={() => toggle(true)}
            aria-expanded={open}
            aria-label={t.openCover}
            tabIndex={open ? -1 : 0}
          >
            <Guilloche variant="cover" className="cover__pattern" />
            <span className="cover__top">
              <span className="cover__eyebrow">Passport</span>
              <span className="cover__eyebrow cover__eyebrow--sub">Passaporto</span>
            </span>
            <Emblem className="cover__emblem" />
            <span className="cover__name">
              <span>{contact.name}</span>
              <span className="cover__kicker">{t.coverKicker}</span>
            </span>
            <Chip className="cover__chip" />
          </button>

          <button
            type="button"
            className="cover__face cover__back"
            onClick={() => toggle(false)}
            aria-label={t.closeCover}
            tabIndex={open ? 0 : -1}
          >
            <Emblem className="cover__watermark" />
            <span className="cover__eyebrow">{t.noticeTitle}</span>
            <span className="cover__notice">{t.notice}</span>
            <span className="cover__close">← {t.closeCover}</span>
          </button>
        </div>
      </div>

      <p className={`hero-hint${open ? ' is-hidden' : ''}`} aria-hidden={open}>
        {t.openHint}
      </p>

      <div className="hero-copy">
        <p className="hero-role">{t.coverRole}</p>
        <p className="hero-lede">{t.lede}</p>
        <ContactActions t={t} />
      </div>
    </section>
  )
}
