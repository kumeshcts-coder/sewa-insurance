import { useId } from 'react'
import { Link } from 'react-router-dom'
import { Accessibility, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, ChevronDown, ClipboardList, HandHeart, LockKeyhole, Phone, PiggyBank, Plus, ShieldPlus, UsersRound } from 'lucide-react'
import { siWhatsapp } from 'simple-icons'
import { SITE, bookingUrl, whatsappUrl } from '../config.js'
import { PENDING } from '../data/pending.js'
import { track, useIsPhone } from '../lib.js'
import life from '../assets/photos/life.webp'
import health from '../assets/photos/health.webp'
import medicare from '../assets/photos/medicare.webp'
import disability from '../assets/photos/disability.webp'
import ltc from '../assets/photos/long-term-care.webp'
import annuities from '../assets/photos/annuities.webp'
import retirement from '../assets/photos/retirement.webp'
import wealth from '../assets/photos/wealth.webp'
import business from '../assets/photos/business.webp'

// Swap a service photo by replacing the file in src/assets/photos. Sources and licenses are in PHOTO-CREDITS.md.
export const PHOTOS = {
  life: [life, 'A father reading a book with his young child'],
  health: [health, 'A young Sikh family holding their little boy outdoors'],
  medicare: [medicare, 'A doctor listening to an older Sikh man’s heart'],
  disability: [disability, 'A young man with glasses working at his laptop'],
  ltc: [ltc, 'A grandfather having tea with family in their kitchen'],
  annuities: [annuities, 'A smiling older man in a pink turban'],
  retirement: [retirement, 'A smiling older Indian couple in a garden'],
  wealth: [wealth, 'A couple working through their finances at home'],
  business: [business, 'A shop owner in a green sari in her store'],
}

const ICONS = { life: UsersRound, health: ShieldPlus, medicare: ClipboardList, disability: Accessibility, ltc: HandHeart, annuities: PiggyBank, retirement: ChartNoAxesCombined, wealth: LockKeyhole, business: BriefcaseBusiness }

export function ServiceIcon({ name }) {
  const Icon = ICONS[name]
  return <span className="icon-disc" aria-hidden="true"><Icon strokeWidth={1.8} /></span>
}

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
)

// The brochure's circular photo with the business card's gold crescent.
export function PhotoDisc({ name, eager }) {
  const [src, alt] = PHOTOS[name]
  return <div className="disc"><img src={src} alt={alt} width="720" height="720" loading={eager ? 'eager' : 'lazy'} /></div>
}

export function BookButton({ topic, className = 'btn btn-line', children = 'Book a Consultation' }) {
  return (
    <a className={className} href={bookingUrl(topic)} target="_blank" rel="noreferrer" onClick={() => track('book_consultation', { service: topic || 'general' })}>
      <CalendarDays size={19} aria-hidden="true" />{children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function WhatsAppLink({ className, message, children = 'WhatsApp' }) {
  return (
    <a className={className} href={whatsappUrl(message)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_click')}>
      <WhatsAppIcon />{children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Faqs({ items }) {
  const group = useId()
  return (
    <div className="faqs">
      {items.map(([q, a]) => (
        <details key={q} name={group}>
          <summary>{q}<Plus size={20} aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export function Crumbs({ trail }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        {trail.map(([label, to]) => <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
      </ol>
    </nav>
  )
}

export function Banner({ trail, title, lead, children, photo }) {
  return (
    <header className={`banner ${photo ? 'has-photo' : ''}`}>
      <div className="wrap">
        <div className="banner-copy">
          <Crumbs trail={trail} />
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        {photo && <PhotoDisc name={photo} eager />}
      </div>
    </header>
  )
}

// A titled section that folds up on phones, so long pages stay short without losing content.
export function Fold({ title, className = '', children }) {
  const small = useIsPhone()
  if (!small) return <div className={className}><h2>{title}</h2>{children}</div>
  return (
    <details className={`fold ${className}`}>
      <summary><h2>{title}</h2><ChevronDown size={24} aria-hidden="true" /></summary>
      <div>{children}</div>
    </details>
  )
}

export function Talk({ topic }) {
  return (
    <aside className="talk">
      <h3>Prefer to talk?</h3>
      <p>Ask your question in English, Hindi, Punjabi, Telugu or Kannada.</p>
      <div className="actions">
        <a className="btn btn-blue" href={SITE.tel} onClick={() => track('phone_click')}><Phone size={18} aria-hidden="true" />{SITE.phone}</a>
        <WhatsAppLink className="btn btn-wa" />
        <BookButton topic={topic}>Book a time</BookButton>
      </div>
    </aside>
  )
}

export function Disclosures({ items }) {
  return (
    <section className="disclosures" aria-label="Disclosures">
      <div className="wrap">
        {items.map((text) => <p key={text}>{text}</p>)}
        <p>{PENDING.licenseNumber ? `New Jersey producer license: ${PENDING.licenseNumber}` : 'License details will be added before launch.'}</p>
      </div>
    </section>
  )
}

export function Cta({ topic, title = 'Let’s build a secure future together.', text = 'Talk with an advisor in English, Hindi, Punjabi, Telugu or Kannada. No obligation.' }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="actions">
          <Link className="btn btn-gold" to={topic ? `/contact?service=${topic}#quote` : '/contact#quote'}>Get a Quote</Link>
          <BookButton topic={topic} className="btn btn-ghost" />
        </div>
      </div>
    </section>
  )
}
