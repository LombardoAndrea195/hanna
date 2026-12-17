import Guilloche from './Guilloche.jsx'
import SectionHead from './SectionHead.jsx'

export default function Observations({ t }) {
  return (
    <section className="section" aria-labelledby="observations-title">
      <div className="container">
        <SectionHead num="03" id="observations-title" title={t.observationsTitle} />
        <div className="sheet sheet--split">
          <Guilloche variant="waves" className="visa__bg" />
          <header className="running-head">
            <span>{t.pageObservations}</span>
            <span className="tnum">11</span>
          </header>
          <div className="obs">
            <blockquote className="manifesto">{t.credo}</blockquote>
            <ul className="dash">
              {t.observations.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div className="obs obs--skills">
            <h3 className="label">{t.skillsTitle}</h3>
            <ul className="tags">
              {t.skills.map((s) => (
                <li className="tag" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
