import { useId } from 'react'
import { Link } from 'react-router-dom'
import { Accessibility, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, ClipboardList, HandHeart, LockKeyhole, PiggyBank, Plus, ShieldPlus, UsersRound } from 'lucide-react'
import { siWhatsapp } from 'simple-icons'
import { bookingUrl, whatsappUrl } from '../config.js'
import { track } from '../lib.js'
import life from '../assets/photos/life.webp'
import health from '../assets/photos/health.webp'
import medicare from '../assets/photos/medicare.webp'
import disability from '../assets/photos/disability.webp'
import ltc from '../assets/photos/long-term-care.webp'
import annuities from '../assets/photos/annuities.webp'
import retirement from '../assets/photos/retirement.webp'
import wealth from '../assets/photos/wealth.webp'

// Swap a service photo by replacing the file in src/assets/photos.
export const PHOTOS = {
  life: [life, 'Parents walking hand in hand with their young son'],
  health: [health, 'Smiling parents with their daughter and son'],
  medicare: [medicare, 'An advisor explaining a plan to a couple on a sofa'],
  disability: [disability, 'A man working at his laptop, smiling'],
  ltc: [ltc, 'A couple reviewing paperwork at home with an advisor'],
  annuities: [annuities, 'An advisor showing a couple figures on a tablet'],
  retirement: [retirement, 'A couple planning together with a tablet'],
  wealth: [wealth, 'A family in their new home making a roof with their arms'],
  business: [annuities, 'An advisor meeting two business owners'],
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

// Anything the client still has to confirm is wrapped in this so it cannot be mistaken for final copy.
export const ToConfirm = ({ children }) => <mark className="confirm">{children}</mark>

export function Disclosures({ items }) {
  return (
    <section className="disclosures" aria-label="Disclosures">
      <div className="wrap">
        {items.map((text) => <p key={text}>{text.split(/(\[[^\]]+\])/).map((part, i) => part.startsWith('[') ? <ToConfirm key={i}>{part}</ToConfirm> : part)}</p>)}
        <p>New Jersey producer license: <ToConfirm>[license number to be supplied by Sewa Insurance]</ToConfirm></p>
      </div>
    </section>
  )
}

export function Cta({ topic, title = 'Let’s build a secure future together.', text = 'Talk with an advisor in English, Hindi or Punjabi. No obligation.' }) {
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
