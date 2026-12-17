import { languages } from '../content.js'
import Guilloche from './Guilloche.jsx'
import SectionHead from './SectionHead.jsx'
import Stamp from './Stamp.jsx'

export default function Languages({ t }) {
  return (
    <section className="section" aria-labelledby="languages-title">
      <div className="container">
        <SectionHead num="02" id="languages-title" title={t.languagesTitle} lede={t.languagesNote} />
        <div className="sheet">
          <Guilloche variant="waves" className="visa__bg" />
          <header className="running-head">
            <span>{t.pageLanguages}</span>
            <span className="tnum">10</span>
          </header>
          <ul className="lang-grid">
            {languages.map((l, i) => {
              const info = t.languageList[i]
              return (
                <li className="lang" key={l.hello}>
                  <Stamp
                    shape={l.shape}
                    ink={l.strength}
                    rot={l.rot}
                    top={info.name.toUpperCase()}
                    big={l.hello}
                    bottom={info.level.toUpperCase()}
                    label={`${l.hello}: ${info.name}, ${info.level}`}
                  />
                  <p className="lang__name">
                    {info.name} <span className="lang__level">{info.level}</span>
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
