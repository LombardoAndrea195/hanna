import { copy } from '../content.js'

export default function LangSwitch({ lang, onChange }) {
  return (
    <nav className="lang-switch" aria-label="Language / Lingua">
      {Object.keys(copy).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang-switch__btn"
          aria-pressed={lang === code}
          aria-label={copy[code].langName}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </nav>
  )
}
