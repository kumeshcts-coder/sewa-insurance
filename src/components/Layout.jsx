import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { CalendarDays, ChevronDown, FileText, Mail, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react'
import { SITE, bookingUrl } from '../config.js'
import { SERVICES, byKey } from '../data/services.js'
import { productsOf } from '../data/products.js'
import { track } from '../lib.js'
import Logo from './Logo.jsx'
import { BookButton, WhatsAppLink } from './ui.jsx'

const productLinks = (slug) => productsOf(slug).map((p) => [p.name.replace(' Insurance', ''), `/${slug}/${p.slug}`])
const serviceLinks = (...keys) => keys.map((k) => [byKey(k).name, `/${byKey(k).slug}`])

const NAV = [
  ['Life Insurance', '/life-insurance', productLinks('life-insurance')],
  ['Health Insurance', '/health-insurance', [...productLinks('health-insurance'), ['Group Health', '/business-insurance/small-group-health']]],
  ['Medicare', '/medicare', productLinks('medicare')],
  ['Other Insurance', '/services', [...serviceLinks('disability', 'ltc', 'business'), ['See all services', '/services']]],
  ['Financial Solutions', '/annuities', serviceLinks('annuities', 'retirement', 'wealth')],
  ['Resources', '/resources', [['Find My Insurance', '/find-my-insurance'], ['Guides and calculators', '/resources'], ['FAQ', '/faq']]],
  ['About', '/about', [['About us', '/about'], ['Our advisors', '/our-advisors'], ['Contact', '/contact']]],
]

// The main menu item a page belongs to. /services covers everything, so it highlights nothing.
const rootOf = (path) => `/${path.split('/')[1]}`
const sectionOf = (path) => NAV.findLastIndex(([, to, items]) => [to, ...items.map(([, href]) => href)].some((href) => href !== '/services' && rootOf(href) === rootOf(path)))

function Header() {
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)
  const { pathname } = useLocation()
  const burger = useRef(null)
  useEffect(() => { setMobile(false); setOpen(null) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); if (mobile) { setMobile(false); burger.current?.focus() } } }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [mobile])

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span><MapPin size={15} aria-hidden="true" />{SITE.location}</span>
          <span className="topbar-lang">We speak English, <span lang="hi">हिन्दी</span>, <span lang="pa">ਪੰਜਾਬੀ</span>, <span lang="te">తెలుగు</span>, <span lang="kn">ಕನ್ನಡ</span></span>
          <a href={`mailto:${SITE.email}`}><Mail size={15} aria-hidden="true" />{SITE.email}</a>
          <a href={SITE.tel} onClick={() => track('phone_click')}><Phone size={15} aria-hidden="true" />{SITE.phone}</a>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link to="/" className="logo-link"><Logo /></Link>
          <nav className="nav" aria-label="Main">
            {NAV.map(([label, to, items], i) => (
              <div key={label} className="nav-item" onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null) }}>
                <Link to={to} className={sectionOf(pathname) === i ? 'active' : undefined} onClick={() => setOpen(null)}>{label}</Link>
                <button type="button" aria-expanded={open === i} aria-label={`${label} menu`} onClick={() => setOpen(open === i ? null : i)}><ChevronDown size={16} aria-hidden="true" /></button>
                {open === i && (
                  <ul className={i === NAV.length - 1 ? 'align-right' : ''}>
                    {items.map(([text, href]) => <li key={text}><Link to={href} onClick={() => setOpen(null)}>{text}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <Link className="btn btn-gold header-cta" to="/contact#quote">Get a Quote</Link>
          <button ref={burger} type="button" className="burger" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? 'Close menu' : 'Open menu'} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
        {mobile && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {NAV.map(([label, to, items]) => (
              <details key={label} name="mobile-nav">
                <summary>{label}<ChevronDown size={20} aria-hidden="true" /></summary>
                <ul>
                  {!items.some(([, href]) => href === to) && <li><Link to={to} onClick={() => setMobile(false)}>{label} overview</Link></li>}
                  {items.map(([text, href]) => <li key={text}><Link to={href} onClick={() => setMobile(false)}>{text}</Link></li>)}
                </ul>
              </details>
            ))}
            <div className="actions">
              <BookButton />
              <a className="btn btn-line" href={SITE.tel}><Phone size={18} aria-hidden="true" />{SITE.phone}</a>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-strip">
        <div className="wrap">
          <p className="pillars"><ShieldCheck aria-hidden="true" /><span>Insurance</span><span>Wealth Protection</span><span>Retirement Security</span></p>
          <p className="covered"><i>We’ve Got You</i><b>COVERED.</b></p>
        </div>
      </div>
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Logo light />
          <p>Protecting Your Today.<br />Securing Your Tomorrow.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul className="two-col">{SERVICES.map((s) => <li key={s.slug}><Link to={`/${s.slug}`}>{s.name}</Link></li>)}<li><Link to="/business-insurance">Business Insurance</Link></li></ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {[['About us', '/about'], ['Our advisors', '/our-advisors'], ['Resources', '/resources'], ['FAQ', '/faq'], ['Privacy and disclosures', '/privacy'], ['Terms and conditions', '/terms']].map(([t, to]) => <li key={to}><Link to={to}>{t}</Link></li>)}
          </ul>
        </nav>
        <address>
          <h2>Contact</h2>
          <p>{SITE.ceo}<br /><span>Chief Executive Officer</span></p>
          <a href={SITE.tel}><Phone size={17} aria-hidden="true" />{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Mail size={17} aria-hidden="true" />{SITE.email}</a>
          <span><MapPin size={17} aria-hidden="true" />{SITE.location}</span>
        </address>
      </div>
      <div className="wrap fine">
        <p>Insurance products and services are offered through licensed insurance professionals. Product availability, benefits and features may vary by state and policy. Annuity guarantees are subject to contract terms and the issuing insurer’s claims-paying ability.</p>
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.querySelectorAll('.fold').forEach((fold) => { fold.open = true })
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  // The floating WhatsApp button steps aside while the quote form or footer is on screen.
  const [covering, setCovering] = useState(false)
  useEffect(() => {
    const visible = new Set()
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible[e.isIntersecting ? 'add' : 'delete'](e.target))
      setCovering(visible.size > 0)
    })
    document.querySelectorAll('.lead-form, .footer').forEach((el) => watcher.observe(el))
    return () => watcher.disconnect()
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
      <WhatsAppLink className={`wa-float ${covering ? 'away' : ''}`}><span className="sr-only">Message us on WhatsApp</span></WhatsAppLink>
      <nav className="mobile-bar" aria-label="Quick actions">
        <a href={SITE.tel} onClick={() => track('phone_click')}><Phone size={21} aria-hidden="true" />Call</a>
        <WhatsAppLink />
        <a href={bookingUrl('mobile-bar')} target="_blank" rel="noreferrer" onClick={() => track('book_consultation', { service: 'mobile-bar' })}><CalendarDays size={21} aria-hidden="true" />Book</a>
        <Link to="/contact#quote" className="primary"><FileText size={21} aria-hidden="true" />Quote</Link>
      </nav>
    </>
  )
}
