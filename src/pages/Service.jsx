import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ExternalLink, TriangleAlert } from 'lucide-react'
import { STEPS } from '../data/site.js'
import { useIsPhone, useSeo } from '../lib.js'
import LeadForm from '../components/LeadForm.jsx'
import { Tool } from '../components/Tools.jsx'
import { Banner, BookButton, Cta, Disclosures, Faqs, Fold, Talk } from '../components/ui.jsx'

function Options({ service }) {
  const [active, setActive] = useState(0)
  const o = service.options[active]
  return (
    <div className="options">
      <div className="option-list" role="group" aria-label="Coverage options">
        {service.options.map((item, i) => <button type="button" key={item.name} aria-pressed={i === active} onClick={() => setActive(i)}>{item.name}</button>)}
      </div>
      <div className="option-detail" aria-live="polite">
        <h3>{o.name}</h3>
        <p className="option-text">{o.text}</p>
        <dl>
          <div><dt>Often suits</dt><dd>{o.suits}</dd></div>
          <div><dt>Keep in mind</dt><dd>{o.consider}</dd></div>
        </dl>
        {o.slug
          ? <Link className="btn btn-blue" to={`/${o.parent || service.slug}/${o.slug}`}>Learn about {o.name.replace(' Insurance', '')}</Link>
          : <a className="btn btn-blue" href="#quote">Ask about this</a>}
      </div>
    </div>
  )
}

export function Compare({ data, caption }) {
  const small = useIsPhone()
  const [col, setCol] = useState(0)
  if (small) return (
    <div className="compare-tabs">
      <div className="tool-tabs" role="group" aria-label={`${caption}: choose one`}>{data.cols.map((c, i) => <button type="button" key={c} aria-pressed={i === col} onClick={() => setCol(i)}>{c}</button>)}</div>
      <dl aria-live="polite">{data.rows.map(([label, ...cells]) => <div key={label}><dt>{label}</dt><dd>{cells[col]}</dd></div>)}</dl>
    </div>
  )
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead><tr><td />{data.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{data.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

// Section menu that marks where you are and keeps that item in view when the menu scrolls sideways.
function SectionMenu({ name, sections }) {
  const [current, setCurrent] = useState(null)
  const row = useRef(null)
  useEffect(() => {
    const find = () => {
      const line = window.innerHeight * .35
      setCurrent(sections.findLast(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= line)?.[0] ?? null)
    }
    find()
    window.addEventListener('scroll', find, { passive: true })
    return () => window.removeEventListener('scroll', find)
  }, [name])
  useEffect(() => {
    const link = row.current.querySelector('[aria-current]')
    if (link) row.current.scrollTo({ left: link.offsetLeft - 24 })
  }, [current])
  return (
    <nav className="subnav" aria-label={`${name} page sections`}>
      <div className="wrap" ref={row}>{sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={id === current ? 'true' : undefined}>{label}</a>)}</div>
    </nav>
  )
}

export default function Service({ service: s }) {
  useSeo(s.name, s.meta)
  const sections = [['options', 'Options'], ['compare', 'Compare'], ['benefits', 'Benefits'], s.tool && ['tool', s.tool === 'medicare' ? 'Enrollment dates' : s.tool === 'wealth' ? 'Checkup' : 'Calculator'], ['process', 'Process'], ['questions', 'Questions'], ['quote', 'Get a quote']].filter(Boolean)
  return (
    <>
      <Banner trail={[['Services', '/services'], [s.name]]} title={s.headline} lead={s.tagline} photo={s.key}>
        <div className="actions">
          <a className="btn btn-gold" href="#quote">{s.cta}</a>
          <BookButton topic={s.key} className="btn btn-ghost" />
        </div>
      </Banner>

      <SectionMenu name={s.name} sections={sections} />

      <section className="section">
        <div className="wrap intro">
          <div className="prose"><h2>{s.name}</h2>{s.intro.map((p) => <p key={p}>{p}</p>)}</div>
          <Fold title="Who we often help" className="helps"><dl className="segments">{s.segments.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Fold>
        </div>
      </section>

      <section className="section soft" id="options">
        <div className="wrap"><h2>Your coverage options</h2><Options service={s} /></div>
      </section>

      <section className="section" id="compare">
        <div className="wrap"><h2>Compare side by side</h2><Compare data={s.compare} caption={`${s.name} comparison`} /></div>
      </section>

      <section className="section soft" id="benefits">
        <div className="wrap pros">
          <Fold title="Key benefits"><ul>{s.benefits.map((b) => <li key={b}><Check aria-hidden="true" />{b}</li>)}</ul></Fold>
          <Fold title="Before you decide" className="cons"><ul>{s.considerations.map((b) => <li key={b}><TriangleAlert aria-hidden="true" />{b}</li>)}</ul></Fold>
        </div>
      </section>

      {s.tool && <section className="section" id="tool"><div className="wrap"><h2 className="sr-only">Try the numbers</h2><Tool name={s.tool} /></div></section>}

      <section className={`section ${s.tool ? 'soft' : ''}`} id="process">
        <div className="wrap">
          <Fold title="From first call to coverage"><ol className="steps across">{[...STEPS, ['Apply with support', s.process]].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></Fold>
        </div>
      </section>

      <section className="section" id="questions">
        <div className="wrap quote-row">
          <div className="beside-form">
            <h2>Questions people ask</h2>
            <Faqs items={s.faqs} />
            <h3 className="learn">Learn more</h3>
            <ul className="links">
              <li><Link to={`/resources/${s.guide.slug}`}>{s.guide.title}<ArrowRight size={17} aria-hidden="true" /></Link></li>
              {s.links.map(([t, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{t}<ExternalLink size={16} aria-label="opens in a new tab" /></a></li>)}
            </ul>
            <Talk topic={s.key} />
          </div>
          <div id="quote"><LeadForm key={s.key} service={s.key} source={`service:${s.slug}`} /></div>
        </div>
      </section>

      <Disclosures items={s.disclosures} />
      <Cta topic={s.key} />
    </>
  )
}
