// Writes one index.html per page so static hosts serve every URL directly, each with its own title,
// description, canonical, sharing tags and structured data. Also writes 404.html, sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { SITE } from '../src/config.js'
import { ALL_SERVICES, GUIDES, bySlug } from '../src/data/services.js'
import { PRODUCTS } from '../src/data/products.js'
import { GENERAL_FAQS } from '../src/data/site.js'

// --preview is the GitHub Pages copy: it stays out of search engines and shares its own URLs.
const preview = process.argv.includes('--preview')
const base = preview ? SITE.previewUrl : SITE.url
const html = readFileSync('dist/index.html', 'utf8')
const homeTitle = `${SITE.name} | Princeton, New Jersey`
const homeText = html.match(/<meta name="description" content="([^"]*)/)[1]
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const address = (path, site = base) => `${site}/${path && `${path}/`}`

// [path, title, description, breadcrumb parent, questions shown on the page]
const RESOURCES = ['Resources', 'resources']
const pages = [
  ['services', 'Insurance & Financial Services', 'All eight Sewa services: life, health, Medicare, disability, long-term care, annuities, retirement planning and wealth protection.'],
  ...ALL_SERVICES.map((s) => [s.slug, s.name, s.meta, ['Services', 'services'], s.faqs]),
  ...PRODUCTS.map((p) => [`${p.parent}/${p.slug}`, p.name, p.lead, [bySlug(p.parent).name, p.parent], p.faqs]),
  ...GUIDES.map((g) => [`resources/${g.slug}`, g.title, g.summary, RESOURCES]),
  ['about', 'About Us', 'Sewa Insurance is led by Gurpreet Singh in Princeton, New Jersey.'],
  ['our-advisors', 'Our Advisors', 'Meet the advisors at Sewa Insurance in Princeton, New Jersey.', ['About Us', 'about']],
  ['resources', 'Guides and Calculators', 'Plain-language insurance guides and eight calculators.'],
  ['find-my-insurance', 'Find My Insurance', 'Answer four short questions and see which types of insurance to look at first.', RESOURCES],
  ['faq', 'Frequently Asked Questions', 'Answers to common insurance questions from Sewa Insurance.', RESOURCES, [...GENERAL_FAQS, ...ALL_SERVICES.flatMap((s) => s.faqs)]],
  ['contact', 'Contact Us and Get a Quote', 'Request a quote, book a consultation, or call 646-243-0077.'],
  ['privacy', 'Privacy and Disclosures', 'Privacy information and insurance disclosures for Sewa Insurance.'],
  ['terms', 'Terms and Conditions', 'Terms for using the Sewa Insurance website.'],
  ['thank-you', 'Thank You', 'Your request to Sewa Insurance.'],
]

const ld = (data) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`
const breadcrumbs = (path, title, parent) => ld({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', ''], ...(parent ? [parent] : []), [title, path]].map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: address(to, SITE.url) })),
})
const questions = (faqs) => ld({ '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) })

function render({ path, title, description, schema = [], found = true }) {
  const text = esc(description)
  const head = [
    preview && '<meta name="robots" content="noindex, nofollow" />',
    !preview && !found && '<meta name="robots" content="noindex" />',
    found && `<link rel="canonical" href="${address(path, SITE.url)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${text}" />`,
    found && `<meta property="og:url" content="${address(path)}" />`,
    `<meta property="og:image" content="${base}/share.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(SITE.name)}. Protecting Your Today. Securing Your Tomorrow." />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${text}" />`,
    `<meta name="twitter:image" content="${base}/share.jpg" />`,
    ...schema,
  ].filter(Boolean).join('\n    ')
  return html
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + text)
    .replace(/<link rel="canonical"[^>]*>/, () => head)
}

const decode = (s) => s.replace(/&amp;/g, '&')
writeFileSync('dist/index.html', render({ path: '', title: homeTitle, description: decode(homeText), schema: [questions(GENERAL_FAQS)] }))
for (const [path, title, description, parent, faqs] of pages) {
  mkdirSync(`dist/${path}`, { recursive: true })
  writeFileSync(`dist/${path}/index.html`, render({ path, title: `${title} | ${SITE.name}`, description, schema: [breadcrumbs(path, title, parent), faqs && questions(faqs)].filter(Boolean) }))
}
writeFileSync('dist/404.html', render({ path: '', title: `Page Not Found | ${SITE.name}`, description: 'This page could not be found.', found: false }))

const listed = ['', ...pages.map(([p]) => p).filter((p) => p !== 'thank-you')]
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${address(p)}</loc></url>`).join('\n')}\n</urlset>\n`)
// Crawling stays allowed on the preview too: a crawler has to read a page to see its noindex tag.
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
if (preview) writeFileSync('dist/.nojekyll', '')
console.log(`${pages.length + 1} pages, 404, sitemap.xml and robots.txt written${preview ? ' (preview: noindex, nofollow)' : ''}`)
