import { useEffect, useState } from 'react'
import { copy } from './content.js'
import LangSwitch from './components/LangSwitch.jsx'
import Passport from './components/Passport.jsx'
import Journey from './components/Journey.jsx'
import Languages from './components/Languages.jsx'
import Observations from './components/Observations.jsx'
import BackCover from './components/BackCover.jsx'
import InkDefs from './components/InkDefs.jsx'

const STORAGE_KEY = 'hs-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && copy[saved]) return saved
  } catch {
    // storage unavailable (private mode): fall back to the browser language
  }
  return navigator.language?.toLowerCase().startsWith('it') ? 'it' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore
    }
  }, [lang])

  return (
    <>
      <InkDefs />
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <LangSwitch lang={lang} onChange={setLang} />
      <main id="main">
        <Passport t={t} />
        <Journey t={t} />
        <Languages t={t} />
        <Observations t={t} />
      </main>
      <BackCover t={t} />
    </>
  )
}
