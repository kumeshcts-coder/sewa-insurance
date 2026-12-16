// Writes one index.html per page so static hosts serve every URL directly, each with its own title and description.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { ALL_SERVICES, GUIDES } from '../src/data/services.js'
import { PRODUCTS } from '../src/data/products.js'

const SITE = 'https://sewainsurance.com'
// A build with BASE_PATH is the GitHub Pages preview: keep it out of search engines and list its own URLs.
const preview = Boolean(process.env.BASE_PATH)
const SITEMAP_SITE = process.env.SITE_URL || SITE
let html = readFileSync('dist/index.html', 'utf8')
if (preview) {
  html = html.replace('<meta name="theme-color"', '<meta name="robots" content="noindex, nofollow" />\n    <meta name="theme-color"')
  writeFileSync('dist/index.html', html)
  writeFileSync('dist/.nojekyll', '')
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const pages = [
  ['services', 'Insurance & Financial Services', 'All eight Sewa services: life, health, Medicare, disability, long-term care, annuities, retirement planning and wealth protection.'],
  ...ALL_SERVICES.map((s) => [s.slug, s.name, s.meta]),
  ...PRODUCTS.map((p) => [`${p.parent}/${p.slug}`, p.name, p.lead]),
  ...GUIDES.map((g) => [`resources/${g.slug}`, g.title, g.summary]),
  ['about', 'About Us', 'Sewa Insurance is led by Gurpreet Singh in Princeton, New Jersey.'],
  ['our-advisors', 'Our Advisors', 'Meet the advisors at Sewa Insurance in Princeton, New Jersey.'],
  ['resources', 'Guides and Calculators', 'Plain-language insurance guides and eight calculators.'],
  ['find-my-insurance', 'Find My Insurance', 'Answer four short questions and see which types of insurance to look at first.'],
  ['faq', 'Frequently Asked Questions', 'Answers to common insurance questions from Sewa Insurance.'],
  ['contact', 'Contact Us and Get a Quote', 'Request a quote, book a consultation, or call 646-243-0077.'],
  ['privacy', 'Privacy and Disclosures', 'Privacy information and insurance disclosures for Sewa Insurance.'],
  ['terms', 'Terms and Conditions', 'Terms for using the Sewa Insurance website.'],
  ['thank-you', 'Thank You', 'Your request to Sewa Insurance.'],
]

const render = (path, title, description) => html
  .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)} | Sewa Insurance &amp; Financial Solutions</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
  .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => `${a}${SITE}/${path}`)

for (const [path, title, description] of pages) {
  mkdirSync(`dist/${path}`, { recursive: true })
  writeFileSync(`dist/${path}/index.html`, render(path, title, description))
}
writeFileSync('dist/404.html', render('', 'Page Not Found', 'This page could not be found.'))
const listed = ['', ...pages.map(([p]) => p).filter((p) => p !== 'thank-you')]
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${SITEMAP_SITE}/${p}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log(`${pages.length + 1} pages, 404 and sitemap.xml written${preview ? ' (preview: noindex, nofollow)' : ''}`)
