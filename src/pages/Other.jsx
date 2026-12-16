import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowRight, Info, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '../config.js'
import { ALL_SERVICES, GUIDES, bySlug, byKey } from '../data/services.js'
import { productsOf } from '../data/products.js'
import { GENERAL_FAQS, WHY } from '../data/site.js'
import { useSeo } from '../lib.js'
import about from '../assets/photos/about.webp'
import LeadForm from '../components/LeadForm.jsx'
import Languages from '../components/Languages.jsx'
import { Quiz, Tool } from '../components/Tools.jsx'
import { Banner, BookButton, Cta, Disclosures, Faqs, ServiceIcon, ToConfirm, WhatsAppLink } from '../components/ui.jsx'
import { CeoCard, ServiceCards } from './Home.jsx'

export function Services() {
  useSeo('Insurance & Financial Services', 'All eight Sewa services: life, health, Medicare, disability, long-term care, annuities, retirement planning and wealth protection.')
  return (
    <>
      <Banner trail={[['Services']]} title="Protection for every stage of life." lead="Comprehensive insurance and financial solutions designed to protect your health, family, income and financial future." />
      <section className="section"><div className="wrap">
        <h2 className="sr-only">Our services</h2>
        <ServiceCards />
        <Link className="business-row" to="/business-insurance"><ServiceIcon name="business" /><span><b>Business Insurance</b>Small group health, SHOP plans, ICHRA and employee benefits for your team.</span><ArrowRight aria-hidden="true" /></Link>
      </div></section>
      <Cta />
    </>
  )
}

export function Product({ product: p }) {
  useSeo(p.name, p.lead)
  const parent = bySlug(p.parent)
  const others = productsOf(p.parent).filter((x) => x !== p)
  return (
    <>
      <Banner trail={[[parent.name, `/${parent.slug}`], [p.name]]} title={p.headline} lead={p.lead}>
        <div className="actions"><a className="btn btn-gold" href="#quote">Get a Quote</a><BookButton topic={p.slug} className="btn btn-ghost" /></div>
      </Banner>
      <section className="section"><div className="wrap quote-row">
        <div className="product">
          {p.note && <p className="notice"><Info aria-hidden="true" />{p.note}</p>}
          <h2>How {p.name} works</h2>
          <ol className="steps">{p.how.map((t) => <li key={t}><p>{t}</p></li>)}</ol>
          <h2>Questions to ask before you choose</h2>
          <ul className="asks">{p.ask.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>Good to know</h2>
          <Faqs items={p.faqs} />
          <h3 className="learn">Other {parent.name.toLowerCase().replace('medicare', 'Medicare')} options</h3>
          <ul className="links">
            {others.map((o) => <li key={o.slug}><Link to={`/${o.parent}/${o.slug}`}>{o.name}<ArrowRight size={17} aria-hidden="true" /></Link></li>)}
            <li><Link to={`/${parent.slug}#compare`}>Compare them side by side<ArrowRight size={17} aria-hidden="true" /></Link></li>
          </ul>
        </div>
        <div id="quote" className="stick"><LeadForm key={p.slug} service={parent.key} interest={p.name} source={`product:${p.slug}`} /></div>
      </div></section>
      <Disclosures items={parent.disclosures} />
    </>
  )
}

export function About() {
  useSeo('About Us', 'Sewa Insurance is led by Gurpreet Singh in Princeton, New Jersey, with insurance and financial guidance in English, Hindi and Punjabi.')
  return (
    <>
      <Banner trail={[['About']]} title="Service comes first. It is in our name." lead="Sewa means selfless service. We bring that to insurance and financial protection." />
      <section className="section"><div className="wrap about">
        <div className="prose">
          <h2>Our story</h2>
          <p>Sewa Insurance began by helping New Jersey families find health insurance they could understand. With 22 years of experience, we now guide individuals, families, seniors and business owners across life, health, Medicare, income protection and retirement.</p>
          <p>We are not a call center. You get real answers from a real person, in the language you are most comfortable with, all through the year.</p>
          <h2>Our mission</h2>
          <p>To protect every family’s health, income and future with clear, honest guidance.</p>
          <h2>Our vision</h2>
          <p>A community where no family goes without protection because insurance was too confusing to ask about.</p>
        </div>
        <img src={about} alt="A Sewa advisor showing a couple their options" width="1100" height="940" loading="lazy" />
      </div></section>
      <section className="section soft"><div className="wrap people">
        <div>
          <h2>{SITE.ceo}</h2>
          <p>Gurpreet is Chief Executive Officer of Sewa Insurance and your direct contact. Call, write or book a time. <ToConfirm>[Biography, photo and credentials to be supplied]</ToConfirm></p>
          <CeoCard />
        </div>
        <Languages />
      </div></section>
      <section className="section"><div className="wrap why single"><div><h2>What you can expect</h2><dl>{WHY.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></div></section>
      <section className="section soft"><div className="wrap awaiting">
        <h2>Client reviews and insurance partners</h2>
        <p><ToConfirm>[Reserved. Reviews and carrier logos appear here only after Sewa Insurance confirms each one]</ToConfirm></p>
      </div></section>
      <Cta />
    </>
  )
}

export function Advisors() {
  useSeo('Our Advisors', 'Meet the advisors at Sewa Insurance in Princeton, New Jersey. Help in English, Hindi and Punjabi.')
  return (
    <>
      <Banner trail={[['About', '/about'], ['Our advisors']]} title="People you can call by name." lead="Licensed advisors who speak English, Hindi and Punjabi." />
      <section className="section"><div className="wrap advisors">
        <article><h2>{SITE.ceo}</h2><p className="tagline">Chief Executive Officer</p><CeoCard /></article>
        {['Health insurance advisor', 'Life and Medicare advisor'].map((role) => (
          <article key={role} className="pending"><h2>{role}</h2><p><ToConfirm>[Name, photo, license number, states and languages to be supplied]</ToConfirm></p></article>
        ))}
      </div></section>
      <Cta title="Ready to talk?" />
    </>
  )
}

export function FindMyInsurance() {
  useSeo('Find My Insurance', 'Answer four short questions and see which types of insurance to look at first.')
  return (
    <>
      <Banner trail={[['Resources', '/resources'], ['Find My Insurance']]} title="Find the right place to start." lead="Four short questions. No personal details needed." />
      <section className="section"><div className="wrap"><Quiz /></div></section>
    </>
  )
}

const TOOLS = [['life', 'Life coverage'], ['health', 'Health plan cost'], ['medicare', 'Medicare dates'], ['disability', 'Income gap'], ['ltc', 'Care costs'], ['annuities', 'Tax deferral'], ['retirement', 'Retirement income'], ['wealth', 'Protection checkup']]

export function Resources() {
  useSeo('Guides and Calculators', 'Plain-language insurance guides and eight calculators for life, health, Medicare, disability, long-term care, annuities and retirement.')
  const [tool, setTool] = useState('life')
  return (
    <>
      <Banner trail={[['Resources']]} title="Work it out before you talk to anyone." lead="Calculators and plain-language guides. Nothing you enter here is saved or sent." />
      <section className="section" id="calculators"><div className="wrap">
        <h2>Calculators</h2>
        <div className="tool-tabs" role="group" aria-label="Choose a calculator">{TOOLS.map(([k, label]) => <button type="button" key={k} aria-pressed={k === tool} onClick={() => setTool(k)}>{label}</button>)}</div>
        <Tool name={tool} />
      </div></section>
      <section className="section soft" id="guides"><div className="wrap">
        <h2>Guides</h2>
        <ul className="guides">{GUIDES.map((g) => <li key={g.slug}><Link to={`/resources/${g.slug}`}><span className="tagline">{g.service.name}</span><h3>{g.title}</h3><p>{g.summary}</p></Link></li>)}</ul>
      </div></section>
      <section className="cta"><div className="wrap"><div><h2>Not sure where to begin?</h2><p>Answer four questions and see which coverage to look at first.</p></div><Link className="btn btn-gold" to="/find-my-insurance">Find My Insurance</Link></div></section>
    </>
  )
}

export function Guide({ guide: g }) {
  useSeo(g.title, g.summary)
  return (
    <>
      <Banner trail={[['Resources', '/resources'], [g.title]]} title={g.title} lead={g.summary} />
      <article className="section"><div className="wrap prose guide">
        {g.sections.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
        <div className="actions">
          <Link className="btn btn-blue" to={`/${g.service.slug}${g.service.tool ? '#tool' : ''}`}>{g.service.tool ? 'Try it with your own numbers' : `See ${g.service.name}`}</Link>
          <BookButton topic={g.service.key} />
        </div>
      </div></article>
      <Disclosures items={g.service.disclosures} />
    </>
  )
}

export function Faq() {
  useSeo('Frequently Asked Questions', 'Answers about life, health, Medicare, disability, long-term care, annuities and retirement coverage from Sewa Insurance.')
  const groups = [['General', GENERAL_FAQS, 'general'], ...ALL_SERVICES.map((s) => [s.name, s.faqs, s.key])]
  return (
    <>
      <Banner trail={[['Resources', '/resources'], ['FAQ']]} title="Straight answers to common questions." />
      <section className="section"><div className="wrap faq-page">
        <nav aria-label="Question topics"><ul>{groups.map(([name, , id]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul></nav>
        <div>{groups.map(([name, items, id]) => <section key={id} id={id}><h2>{name}</h2><Faqs items={items} /></section>)}</div>
      </div></section>
      <Disclosures items={byKey('medicare').disclosures} />
      <Cta title="Didn’t find your answer?" />
    </>
  )
}

export function Contact() {
  useSeo('Contact Us and Get a Quote', 'Request a quote, book a 30-minute consultation, or call 646-243-0077. Sewa Insurance, Princeton, New Jersey.')
  const [params] = useSearchParams()
  const wanted = byKey(params.get('service'))?.key || ''
  return (
    <>
      <Banner trail={[['Contact']]} title="Let’s talk about what you need." lead="Choose the way that suits you. We reply in English, Hindi or Punjabi." />
      <section className="section"><div className="wrap quote-row">
        <div className="contact-ways">
          <h2>Reach us directly</h2>
          <a href={SITE.tel}><Phone aria-hidden="true" /><span><b>{SITE.phone}</b>Call us</span></a>
          <WhatsAppLink><span><b>WhatsApp</b>Message us any time</span></WhatsAppLink>
          <a href={`mailto:${SITE.email}`}><Mail aria-hidden="true" /><span><b>{SITE.email}</b>Write to us</span></a>
          <p><MapPin aria-hidden="true" /><span><b>{SITE.location}</b>Where we are based</span></p>
          <h2>Prefer to pick a time?</h2>
          <p className="plain">Book a 30-minute consultation on our calendar.</p>
          <BookButton topic={wanted || undefined} className="btn btn-blue" />
        </div>
        <div id="quote"><LeadForm key={wanted} initialService={wanted} source="contact" /></div>
      </div></section>
    </>
  )
}

export function Legal({ kind }) {
  const privacy = kind === 'privacy'
  useSeo(privacy ? 'Privacy and Disclosures' : 'Terms and Conditions', privacy ? 'Privacy information and insurance disclosures for Sewa Insurance.' : 'Terms for using the Sewa Insurance website.')
  return (
    <>
      <Banner trail={[[privacy ? 'Privacy and disclosures' : 'Terms and conditions']]} title={privacy ? 'Privacy and disclosures' : 'Terms and conditions'} />
      <section className="section"><div className="wrap prose guide">
        <p><ToConfirm>[{privacy ? 'Privacy policy' : 'Terms and conditions'} text to be supplied by Sewa Insurance]</ToConfirm></p>
        {privacy && <><h2>Insurance disclosures</h2><p>The disclosures below appear on the service pages they apply to.</p></>}
        <p>Questions? Call <a href={SITE.tel}>{SITE.phone}</a> or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div></section>
      {privacy && <Disclosures items={[...new Set(ALL_SERVICES.flatMap((s) => s.disclosures))]} />}
    </>
  )
}

export function ThankYou() {
  useSeo('Thank You', 'Your request to Sewa Insurance.')
  const { state } = useLocation()
  const lead = state?.lead
  const rows = lead && Object.entries({ Category: lead.category, Product: lead.product, ...lead.details, Name: lead.name, Email: lead.email, Phone: lead.phone, State: lead.state, Language: lead.preferredLanguage, 'Contact by': lead.preferredContact, Time: lead.preferredTime, Comments: lead.comments, Source: lead.source }).filter(([, v]) => v)
  return (
    <>
      <Banner trail={[['Thank you']]} title={lead ? `Thank you, ${lead.name.split(' ')[0]}.` : 'Thank you.'} lead={lead && !state.delivered ? 'This is a design preview, so your request was not sent.' : 'An advisor will contact you soon. If you would like to choose a time now, book below.'}>
        <div className="actions"><BookButton topic={state?.topic} className="btn btn-gold">Book a time</BookButton><WhatsAppLink className="btn btn-ghost">WhatsApp us</WhatsAppLink></div>
      </Banner>
      {lead && !state.delivered && (
        <section className="section"><div className="wrap prose guide">
          <p className="notice"><Info aria-hidden="true" />Once an inbox or CRM is connected, Sewa Insurance will receive this record for every request.</p>
          <h2>Lead record</h2>
          <dl className="record">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div></section>
      )}
    </>
  )
}

export function NotFound() {
  useSeo('Page Not Found', 'This page could not be found.')
  return (
    <Banner trail={[['Page not found']]} title="We can’t find that page." lead="It may have moved. These links will get you back on track.">
      <div className="actions"><Link className="btn btn-gold" to="/">Go to the homepage</Link><Link className="btn btn-ghost" to="/services">See all services</Link></div>
    </Banner>
  )
}
