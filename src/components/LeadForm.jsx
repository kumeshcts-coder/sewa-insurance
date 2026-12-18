import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SITE } from '../config.js'
import { ALL_SERVICES, byKey } from '../data/services.js'
import { STATES } from '../data/site.js'
import { submitLead, track } from '../lib.js'

const EMPTY = { name: '', email: '', phone: '', state: '', language: 'English', contact: 'Phone', time: '', comments: '' }

const RULES = {
  name: (v) => v.trim().length < 2 && 'Enter your full name.',
  email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Enter an email address, such as name@example.com.',
  phone: (v) => !/^1?\d{10}$/.test(v.replace(/\D/g, '')) && 'Enter a 10-digit phone number.',
  service: (v) => !v && 'Choose the coverage you are interested in.',
}

const QuoteIcon = () => (
  <svg viewBox="0 0 72 60" width="68" height="56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M20 3h32v44H20zM26 11h20M26 17h20M26 23h20" /><path d="M20 20 5 25l6 27 9-2M52 32l14 4-7 22-21-6 1-5" />
    <path d="M39.5 31.500c-1-1-2-1.500-3.500-1.500-2 0-3.500 1-3.500 2.800 0 3.700 7 1.700 7 5.400 0 1.800-1.500 2.800-3.500 2.800-1.500 0-2.700-.5-3.700-1.500M36 28v2M36 41v2" />
  </svg>
)

function Field({ id, label, required, error, half, children }) {
  return (
    <div className={`field ${error ? 'invalid' : ''} ${half ? 'half' : ''}`}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true">*</span>}</label>
      {children}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

// One form for the whole site. With `service` fixed it becomes that service's own inquiry form.
export default function LeadForm({ service, initialService = '', source = 'website', interest }) {
  const navigate = useNavigate()
  const [values, setValues] = useState({ ...EMPTY, service: service || initialService })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const selected = byKey(values.service)

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((all) => ({ ...all, [key]: RULES[key]?.(e.target.value) || undefined }))
  }
  const bind = (key) => ({
    id: `f-${key}`, name: key, value: values[key] ?? '', onChange: set(key),
    ...(RULES[key] && { 'aria-required': true, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `f-${key}-error` : undefined }),
  })

  async function onSubmit(e) {
    e.preventDefault()
    const found = Object.fromEntries(Object.entries(RULES).map(([k, rule]) => [k, rule(values[k])]).filter(([, m]) => m))
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { document.getElementById(`f-${first}`)?.focus(); return }
    setStatus('sending')
    const details = Object.fromEntries(selected.fields.map((f) => [f.label, values[f.key]]).filter(([, v]) => v))
    const lead = {
      name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(),
      category: selected.name, ...(interest && { product: interest }), details,
      state: values.state, preferredLanguage: values.language, preferredContact: values.contact, preferredTime: values.time,
      comments: values.comments.trim(), source, submittedAt: new Date().toISOString(),
    }
    try {
      const delivered = await submitLead(lead)
      if (delivered) track('quote_request', { service: values.service, source })
      navigate('/thank-you', { state: { lead, delivered, topic: values.service } })
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate aria-labelledby="quote-title">
      <div className="lead-head">
        <QuoteIcon />
        <h2 id="quote-title">{service ? `Get a ${selected.name.replace(' Solutions', '')} Quote` : 'Get a Quote'}</h2>
      </div>
      <div className="grid">
        <Field id="f-name" label="Full Name" required error={errors.name}><input {...bind('name')} autoComplete="name" /></Field>
        <Field id="f-email" label="Email Address" required error={errors.email}><input {...bind('email')} type="email" autoComplete="email" /></Field>
        <Field id="f-phone" label="Phone Number" required error={errors.phone}><input {...bind('phone')} type="tel" autoComplete="tel" /></Field>
        <Field id="f-state" label="State of Residence">
          <select {...bind('state')} autoComplete="address-level1"><option value="">Select your state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
        </Field>
        {!service && (
          <div className="wide">
            <Field id="f-service" label="What policies are you interested in?" required error={errors.service}>
              <select {...bind('service')}><option value="">Select a policy type</option>{ALL_SERVICES.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}</select>
            </Field>
          </div>
        )}
        {selected?.fields.map((f) => (
          <Field key={f.key} id={`f-${f.key}`} label={f.label}>
            <select {...bind(f.key)}><option value="">Select one</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          </Field>
        ))}
        <Field id="f-language" label="Preferred Language" half><select {...bind('language')}><option>English</option><option>Hindi</option><option>Punjabi</option><option>Telugu</option><option>Kannada</option></select></Field>
        <Field id="f-contact" label="Contact Me By" half><select {...bind('contact')}><option>Phone</option><option>WhatsApp</option><option>Email</option></select></Field>
        <div className="wide">
          <Field id="f-time" label="Preferred Consultation Time"><select {...bind('time')}><option value="">Any time</option><option>Weekday morning</option><option>Weekday afternoon</option><option>Weekday evening</option><option>Weekend</option></select></Field>
        </div>
        <div className="wide"><Field id="f-comments" label="Questions or Comments"><textarea {...bind('comments')} rows={4} /></Field></div>
      </div>
      {selected?.formNote && <p className="form-note">{selected.formNote}</p>}
      <p className="form-note">By submitting, you agree that Sewa Insurance may contact you about this request. See our <Link to="/privacy">privacy and disclosures</Link>.</p>
      {status === 'failed' && <p className="form-error" role="alert">We could not send your request. Please try again, or call <a href={SITE.tel}>{SITE.phone}</a>.</p>}
      <button className="btn btn-blue" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Submit'}</button>
    </form>
  )
}
