import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '../config.js'
import { SERVICES, byKey } from '../data/services.js'
import { productsOf } from '../data/products.js'
import { GENERAL_FAQS, STEPS, WHY } from '../data/site.js'
import { useIsPhone, useSeo } from '../lib.js'
import family from '../assets/photos/family-hero.webp'
import gurpreet from '../assets/photos/gurpreet-singh.webp'
import LeadForm from '../components/LeadForm.jsx'
import { LifeStages } from '../components/Tools.jsx'
import Languages from '../components/Languages.jsx'
import { BookButton, Faqs, Fold, PhotoDisc, ServiceIcon, Talk } from '../components/ui.jsx'

// The brochure's hero artwork, redrawn as vector rings and shield around the approved family photo.
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="-14 0 489 568" preserveAspectRatio="xMaxYMin meet" role="img" aria-label="A smiling family of four outdoors. Shield reads: Your trust, our promise.">
      <defs><clipPath id="hero-clip"><circle cx="314.500" cy="193" r="302" /></clipPath></defs>
      <circle cx="306" cy="204" r="320" fill="#DCE9F6" />
      <circle cx="310" cy="199" r="313" fill="#0864A5" />
      <image href={family} width="475" height="545" clipPath="url(#hero-clip)" />
      <g className="hero-shield" transform="translate(277 371)">
        <path d="M84 0C108 14 138 22 170 25v76c0 46-32 70-86 92C30 171-2 147-2 101V25C30 22 60 14 84 0Z" fill="#C6A052" transform="translate(0 5)" />
        <path d="M84 0C108 14 138 22 170 25v76c0 46-32 70-86 92C30 171-2 147-2 101V25C30 22 60 14 84 0Z" fill="#fff" />
        <path d="M84 7c24 13 50 20 79 23v70c0 42-29 64-79 85C34 164 5 142 5 100V30C34 27 60 20 84 7Z" fill="#083464" />
        <circle cx="84" cy="54" r="20" fill="none" stroke="#fff" strokeWidth="2.500" /><path d="m75 54 7 7 12-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="84" y="99" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">YOUR TRUST</text>
        <text x="84" y="121" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">OUR PROMISE</text>
        <path d="M62 135h44" stroke="#C6A052" strokeWidth="2" />
      </g>
    </svg>
  )
}

function Division({ name }) {
  const s = byKey(name)
  return (
    <article className={`division ${name}`}>
      <PhotoDisc name={name} />
      <div>
        <h3><Link to={`/${s.slug}`}>{s.name}</Link></h3>
        <p>{s.headline}</p>
        <ul>{productsOf(s.slug).map((p) => <li key={p.slug}><Link to={`/${s.slug}/${p.slug}`}>{p.name.replace(/ (Insurance|Health|Plans)$/, '')}</Link></li>)}</ul>
        <Link className="btn btn-gold" to={`/${s.slug}#quote`}>Get a {name === 'life' ? 'life' : 'health'} quote</Link>
      </div>
    </article>
  )
}

// Bullets stay attached to the word before them when the line wraps.
const Keywords = ({ items }) => <p className="keywords">{items.map((k, i) => <span key={k}>{k}{i < items.length - 1 && '\u00a0•'} </span>)}</p>

export function ServiceCards() {
  const small = useIsPhone()
  if (small) return (
    <ul className="cards compact">
      {SERVICES.map((s) => (
        <li key={s.slug}>
          <details name="services">
            <summary><ServiceIcon name={s.key} /><span><h3>{s.name}</h3><span className="tagline">{s.tagline}</span></span><ChevronDown size={22} aria-hidden="true" /></summary>
            <div>
              <p>{s.card}</p>
              <Keywords items={s.keywords} />
              <Link className="more" to={`/${s.slug}`}>See {s.name} <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </details>
        </li>
      ))}
    </ul>
  )
  return (
    <ul className="cards">
      {SERVICES.map((s) => (
        <li key={s.slug}>
          <Link to={`/${s.slug}`}>
            <ServiceIcon name={s.key} />
            <h3>{s.name}</h3>
            <p className="tagline">{s.tagline}</p>
            <p>{s.card}</p>
            <Keywords items={s.keywords} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

// The portrait is a placeholder. Replace src/assets/photos/gurpreet-singh.webp when the final one arrives.
export function CeoCard({ as: Name = 'p' }) {
  return (
    <div className="ceo-card">
      <img src={gurpreet} alt={SITE.ceo} width="236" height="236" loading="lazy" />
      <Name className="ceo-name">{SITE.ceo}</Name>
      <p className="ceo-role">Chief Executive Officer</p>
      <a href={SITE.tel}><span><Phone aria-hidden="true" /></span>{SITE.phone}</a>
      <a href={`mailto:${SITE.email}`}><span><Mail aria-hidden="true" /></span>{SITE.email}</a>
      <p><span><MapPin aria-hidden="true" /></span>{SITE.location}</p>
    </div>
  )
}

export default function Home() {
  useSeo('Sewa Insurance & Financial Solutions | Princeton, New Jersey', 'Life, health, Medicare, disability, long-term care, annuities, retirement planning and wealth protection, explained in English, Hindi, Punjabi, Telugu and Kannada. Princeton, New Jersey.')
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>Protecting Your Today. <span>Securing Your Tomorrow.</span></h1>
            <p className="lead">Trusted guidance. Tailored solutions. A secure future for you and your loved ones.</p>
            <div className="actions">
              <Link className="btn btn-gold" to="/contact#quote">Get a Quote</Link>
              <BookButton />
            </div>
            <dl className="facts">
              <div><dt>Experience</dt><dd>22 years</dd></div>
              <div><dt>English and 4 Indian languages</dt><dd>5 languages</dd></div>
              <div><dt>Not only at enrollment</dt><dd>Year-round help</dd></div>
            </dl>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="divisions" aria-label="Life and health insurance">
        <Division name="life" />
        <Division name="health" />
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <h2>Eight ways we protect what matters</h2>
            <p>Comprehensive insurance and financial solutions designed to protect your health, family, income and financial future.</p>
          </div>
          <ServiceCards />
          <p className="aside-link">Running a company? See <Link to="/business-insurance">group health and employee benefits</Link>.</p>
        </div>
      </section>

      <section className="section navy">
        <div className="wrap">
          <div className="section-head">
            <h2>Find solutions for your life stage</h2>
            <p>Not sure what you need? Start with where you are today.</p>
          </div>
          <LifeStages />
          <p className="aside-link">Still not sure? <Link to="/find-my-insurance">Answer four questions</Link> and we will point you to a starting place.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap why">
          <Fold title="Why choose Sewa Insurance?">
            <dl>{WHY.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </Fold>
          <Fold title="How it works" className="process-card">
            <ol className="steps">
              {[...STEPS, ['Apply with support', 'We help with the paperwork and stay available afterward.']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
            <BookButton className="btn btn-blue" />
          </Fold>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap people">
          <div>
            <h2>Meet Gurpreet Singh</h2>
            <p>Gurpreet leads Sewa Insurance from Princeton, New Jersey. <i lang="pa-Latn">Sewa</i> means selfless service, and it is how we want every client to be treated.</p>
            <CeoCard />
            <Link className="more" to="/about">More about Sewa Insurance <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <Languages />
        </div>
      </section>

      <section className="section">
        <div className="wrap quote-row">
          <div className="beside-form">
            <h2>Common questions</h2>
            <Faqs items={GENERAL_FAQS} />
            <Link className="more" to="/faq">See all questions <ArrowRight size={17} aria-hidden="true" /></Link>
            <Talk />
          </div>
          <div id="quote"><LeadForm source="home" /></div>
        </div>
      </section>
    </>
  )
}
