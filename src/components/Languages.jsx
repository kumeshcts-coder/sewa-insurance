import { useState } from 'react'
import { LANGUAGES } from '../data/site.js'
import { WhatsAppLink } from './ui.jsx'

export default function Languages() {
  const [i, setI] = useState(0)
  const lang = LANGUAGES[i]
  return (
    <div className="languages">
      <div className="lang-buttons" role="group" aria-label="Choose a language">
        {LANGUAGES.map((l, n) => <button type="button" key={l.code} lang={l.code} aria-pressed={n === i} onClick={() => setI(n)}>{l.name}</button>)}
      </div>
      <div lang={lang.code} aria-live="polite">
        <h2>{lang.title}</h2>
        <p>{lang.body}</p>
        <WhatsAppLink className="btn btn-wa" message={lang.message}>{lang.button}</WhatsAppLink>
      </div>
    </div>
  )
}
