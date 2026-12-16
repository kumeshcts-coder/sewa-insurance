import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/figtree'
import '@fontsource/caveat/600.css'
import './styles.css'
import { ALL_SERVICES, GUIDES } from './data/services.js'
import { PRODUCTS } from './data/products.js'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Service from './pages/Service.jsx'
import { About, Advisors, Contact, Faq, FindMyInsurance, Guide, Legal, NotFound, Product, Resources, Services, ThankYou } from './pages/Other.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          {ALL_SERVICES.map((s) => <Route key={s.slug} path={s.slug} element={<Service key={s.slug} service={s} />} />)}
          {PRODUCTS.map((p) => <Route key={p.slug} path={`${p.parent}/${p.slug}`} element={<Product key={p.slug} product={p} />} />)}
          <Route path="about" element={<About />} />
          <Route path="our-advisors" element={<Advisors />} />
          <Route path="resources" element={<Resources />} />
          {GUIDES.map((g) => <Route key={g.slug} path={`resources/${g.slug}`} element={<Guide guide={g} />} />)}
          <Route path="find-my-insurance" element={<FindMyInsurance />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal kind="privacy" />} />
          <Route path="terms" element={<Legal kind="terms" />} />
          <Route path="thank-you" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
