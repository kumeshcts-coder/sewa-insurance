# Sewa Insurance & Financial Solutions website

React design prototype, built with Vite. Output is fully static: no server code and no AI assistant.

    npm install
    npm run dev        # local preview
    npm run build:preview   # client preview for GitHub Pages, in dist/
    npm run build           # the real site for sewainsurance.com, in dist/

`npm run build` stops and lists what is missing until the required license, Medicare and terms details are filled in.

Both builds write one HTML file per page with its own title, canonical, sharing tags and structured data, plus `sitemap.xml`, `robots.txt` and `404.html`. The preview also has `noindex, nofollow` on every page; the real site does not. Page text is still rendered by JavaScript (no prerendering yet).

## Where to change things

| What | Where |
| --- | --- |
| Phone, email, Calendly, WhatsApp, form delivery | `src/config.js` |
| Text for the eight services and Business | `src/data/services.js` |
| The 15 product pages | `src/data/products.js` |
| Life stages, languages, general FAQs, quiz | `src/data/site.js` |
| Details still missing: license, Medicare numbers, terms, biography, advisors, reviews | `src/data/pending.js` |
| Privacy policy text | `src/data/privacy.js` |
| Photos (replace the file, keep the name) | `src/assets/photos/`, sources in `PHOTO-CREDITS.md` |
| Image shown when a link is shared | `public/share.jpg` (1200x630) |
| Logo files | `public/sewa-logo.svg`, `public/sewa-logo-white.svg` |

## Changes from the PDF brief

The PDF and the later service-page requirements disagree in places. The later document was followed.

- Colors are navy, gold and white. Teal was dropped.
- The headline is "Protecting Your Today. Securing Your Tomorrow.", as on the card and brochure.
- Eight service pages replace the original four. Business Insurance and all 15 product pages were kept.
- Built in React instead of plain HTML, at the project owner's request.
- Added: Find My Insurance, eight tools, nine guides, life stages.
- Email is preet@sewainsurance.com, from the new card. The old site uses info@.
