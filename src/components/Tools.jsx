import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { byKey } from '../data/services.js'
import { LIFE_STAGES, MEDICARE_CHECK, QUIZ, WEALTH_CHECK, recommend } from '../data/site.js'
import { money, track } from '../lib.js'
import { CALCULATORS, medicareWindow } from './calc.js'
import { ServiceIcon } from './ui.jsx'

const show = (v, unit) => unit === 'money' ? money(v) : unit === '%' ? `${v}%` : `${v}${unit ? ` ${v === 1 && unit === 'years' ? 'year' : unit}` : ''}`

function Calculator({ name }) {
  const { title, fields, run, note } = CALCULATORS[name]
  const id = useId()
  const [v, setV] = useState(() => Object.fromEntries(fields.map((f) => [f.key, f.value])))
  const out = run(v)
  const top = Math.max(...out.bars.map((b) => b[1]), 1)
  return (
    <div className="tool">
      <div className="tool-in">
        <h3>{title}</h3>
        {fields.map((f) => (
          <div className="slider" key={f.key}>
            <label htmlFor={id + f.key}>{f.label}</label><output htmlFor={id + f.key}>{show(v[f.key], f.unit)}</output>
            <input id={id + f.key} type="range" min={f.min} max={f.max} step={f.step} value={v[f.key]} aria-valuetext={show(v[f.key], f.unit)}
              style={{ '--fill': `${((v[f.key] - f.min) / (f.max - f.min)) * 100}%` }}
              onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })} />
          </div>
        ))}
      </div>
      <div className="tool-out">
        <div aria-live="polite"><p>{out.label}</p><strong>{out.value}</strong>{out.detail && <p>{out.detail}</p>}</div>
        <dl className="bars">
          {out.bars.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{money(value)}</dd><span style={{ width: `${Math.max(0, value / top) * 100}%` }} aria-hidden="true" /></div>
          ))}
        </dl>
        <Link className="btn btn-gold" to={`/contact?service=${name}#quote`}>Talk this through with us</Link>
        <p className="tool-note">{note}</p>
      </div>
    </div>
  )
}

const MONTHS = Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleString('en-US', { month: 'long' }))
const day = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

function MedicareFinder() {
  const thisYear = new Date().getFullYear()
  const [year, setYear] = useState(thisYear - 64)
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [first, setFirst] = useState(false)
  const [done, setDone] = useState([])
  const w = medicareWindow(year, month, first)
  const now = new Date()
  const state = now < w.opens ? 'Your window has not opened yet.' : now > w.closes ? 'This window has closed. A special enrollment period may apply, for example if you had coverage through work. Call us.' : 'Your window is open now.'
  return (
    <div className="tool">
      <div className="tool-in">
        <h3>When can you first enroll in Medicare?</h3>
        <div className="pair">
          <div className="field"><label htmlFor="m-month">Birth month</label><select id="m-month" value={month} onChange={(e) => setMonth(+e.target.value)}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
          <div className="field"><label htmlFor="m-year">Birth year</label><select id="m-year" value={year} onChange={(e) => setYear(+e.target.value)}>{Array.from({ length: 26 }, (_, i) => thisYear - 50 - i).map((y) => <option key={y}>{y}</option>)}</select></div>
        </div>
        <label className="check"><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} /><span>I was born on the 1st of the month</span></label>
        <fieldset className="checklist">
          <legend>Get ready: {done.length} of {MEDICARE_CHECK.length} done</legend>
          {MEDICARE_CHECK.map((t, i) => <label className="check" key={t}><input type="checkbox" checked={done.includes(i)} onChange={() => setDone(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])} /><span>{t}</span></label>)}
        </fieldset>
      </div>
      <div className="tool-out">
        <div aria-live="polite"><p>Your Initial Enrollment Period</p><strong className="dates">{day(w.opens)} to {day(w.closes)}</strong><p>{state}</p></div>
        <p>Sign up before {day(w.coverage)} and coverage can start on that date.</p>
        <Link className="btn btn-gold" to="/contact?service=medicare#quote">Talk this through with us</Link>
        <p className="tool-note">For people who qualify by age. Different rules apply to disability, ESRD and ALS. Confirm your dates with Social Security.</p>
      </div>
    </div>
  )
}

function WealthCheckup() {
  const [yes, setYes] = useState([])
  const gaps = WEALTH_CHECK.filter((_, i) => !yes.includes(i))
  return (
    <div className="tool">
      <div className="tool-in">
        <h3>What is already protected?</h3>
        <p>Tick everything that is true for you today. Tick the last one if you do not own a business.</p>
        <div className="checklist">
          {WEALTH_CHECK.map(([t], i) => <label className="check" key={t}><input type="checkbox" checked={yes.includes(i)} onChange={() => setYes(yes.includes(i) ? yes.filter((x) => x !== i) : [...yes, i])} /><span>{t}</span></label>)}
        </div>
      </div>
      <div className="tool-out">
        <div aria-live="polite"><p>Areas to look at</p><strong>{gaps.length} of {WEALTH_CHECK.length}</strong></div>
        {gaps.length ? <ul className="gaps">{gaps.slice(0, 4).map(([t, key, why]) => <li key={t}><Link to={key === 'wealth' ? '/contact?service=wealth#quote' : `/${byKey(key).slug}`}>{key === 'wealth' ? 'Ask an advisor' : byKey(key).name}</Link>{why}</li>)}</ul> : <p>You have the main areas covered. A yearly review will keep it that way.</p>}
        <Link className="btn btn-gold" to="/contact?service=wealth#quote">Review this with us</Link>
      </div>
    </div>
  )
}

export function Tool({ name }) {
  if (name === 'medicare') return <MedicareFinder />
  if (name === 'wealth') return <WealthCheckup />
  return <Calculator name={name} key={name} />
}

export function LifeStages() {
  const [active, setActive] = useState(2)
  const stage = LIFE_STAGES[active]
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + LIFE_STAGES.length) % LIFE_STAGES.length
    setActive(next)
    document.getElementById(`stage-${LIFE_STAGES[next].id}`)?.focus()
  }
  return (
    <div className="stages">
      <div role="tablist" aria-label="Life stages" onKeyDown={onKey}>
        {LIFE_STAGES.map((s, i) => (
          <button key={s.id} id={`stage-${s.id}`} role="tab" type="button" aria-selected={i === active} aria-controls="stage-panel" tabIndex={i === active ? 0 : -1}
            onClick={() => { setActive(i); track('life_stage_select', { stage: s.id }) }}>{s.name}</button>
        ))}
      </div>
      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-${stage.id}`} key={stage.id}>
        <p className="stage-line">{stage.line}</p>
        <ul>
          {stage.picks.map(([key, why]) => (
            <li key={key}><Link to={`/${byKey(key).slug}`}><ServiceIcon name={key} /><span><b>{byKey(key).name}</b>{why}</span><ArrowRight aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Quiz() {
  const [answers, setAnswers] = useState([])
  const step = answers.length
  if (step === QUIZ.length) {
    const keys = recommend(answers)
    return (
      <div className="quiz">
        <h2 tabIndex={-1} ref={(el) => el?.focus()}>Start with these</h2>
        <p>Based on your answers. This is a starting point for a conversation, not a recommendation to buy.</p>
        <ol className="quiz-results">
          {keys.map((key) => {
            const s = byKey(key)
            return <li key={key}><ServiceIcon name={key} /><div><h3>{s.name}</h3><p>{s.card}</p><div className="actions"><Link className="more" to={`/${s.slug}`}>Read about it <ArrowRight size={17} aria-hidden="true" /></Link><Link className="more" to={`/contact?service=${key}#quote`}>Get a quote <ArrowRight size={17} aria-hidden="true" /></Link></div></div></li>
          })}
        </ol>
        <button type="button" className="btn btn-line" onClick={() => setAnswers([])}><RotateCcw size={18} aria-hidden="true" />Start again</button>
      </div>
    )
  }
  const { q, a } = QUIZ[step]
  const choose = (i) => {
    if (step === QUIZ.length - 1) track('find_my_insurance_complete')
    setAnswers([...answers, i])
  }
  return (
    <div className="quiz">
      <p className="quiz-count">Question {step + 1} of {QUIZ.length}</p>
      <div className="quiz-bar" aria-hidden="true"><span style={{ width: `${((step + 1) / QUIZ.length) * 100}%` }} /></div>
      <fieldset key={q}>
        <legend>{q}</legend>
        {a.map(([label], i) => <button type="button" key={label} onClick={() => choose(i)}>{label}<Check aria-hidden="true" /></button>)}
      </fieldset>
      {step > 0 && <button type="button" className="quiz-back" onClick={() => setAnswers(answers.slice(0, -1))}>Back to the last question</button>}
    </div>
  )
}
