import { journeyStamps } from '../content.js'
import Guilloche from './Guilloche.jsx'
import SectionHead from './SectionHead.jsx'
import Stamp from './Stamp.jsx'

const pad = (n) => String(n).padStart(2, '0')

function VisaPage({ t, item, stamp, pageNo }) {
  return (
    <article className="visa">
      <Guilloche variant="waves" className="visa__bg" />
      <header className="running-head">
        <span>{t.pageVisas}</span>
        <span className="tnum">{pad(pageNo)}</span>
      </header>
      <div className="visa__stamp">
        <Stamp {...stamp} />
      </div>
      <p className="visa__meta">{item.meta}</p>
      <h3 className="visa__title">{item.title}</h3>
      <p className="visa__body">{item.body}</p>
    </article>
  )
}

export default function Journey({ t }) {
  const spreads = []
  for (let i = 0; i < t.journey.length; i += 2) spreads.push([i, i + 1].filter((n) => n < t.journey.length))

  return (
    <section className="section" aria-labelledby="journey-title">
      <div className="container">
        <SectionHead num="01" id="journey-title" title={t.journeyTitle} lede={t.journeyIntro} />
        <div className="spreads">
          {spreads.map((pair) => (
            <div className="spread" key={pair[0]}>
              {pair.map((n) => (
                <VisaPage key={n} t={t} item={t.journey[n]} stamp={journeyStamps[n]} pageNo={n + 2} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
