# Sewa Insurance & Financial Solutions website

React design prototype, built with Vite. Output is fully static: no server code and no AI assistant.

    npm install
    npm run dev        # local preview
    npm run build      # static site in dist/

Every build writes `dist/sitemap.xml`.

For the GitHub Pages preview, set these before `npm run build`. Setting `BASE_PATH` also adds `noindex, nofollow` to every page. A normal build for sewainsurance.com does not have that tag.

    BASE_PATH=/sewa-insurance/
    SITE_URL=https://kumeshcts-coder.github.io/sewa-insurance

## Where to change things

| What | Where |
| --- | --- |
| Phone, email, Calendly, WhatsApp, form delivery | `src/config.js` |
| Text for the eight services and Business | `src/data/services.js` |
| The 15 product pages | `src/data/products.js` |
| Life stages, languages, general FAQs, quiz | `src/data/site.js` |
| Service photos (replace the file, keep the name) | `src/assets/photos/` |
| Logo files | `public/sewa-logo.svg`, `public/sewa-logo-white.svg` |

## Changes from the PDF brief

The PDF and the later service-page requirements disagree in places. The later document was followed.

- Colors are navy, gold and white. Teal was dropped.
- The headline is "Protecting Your Today. Securing Your Tomorrow.", as on the card and brochure.
- Eight service pages replace the original four. Business Insurance and all 15 product pages were kept.
- Built in React instead of plain HTML, at the project owner's request.
- Added: Find My Insurance, eight tools, nine guides, life stages.
- Email is preet@sewainsurance.com, from the new card. The old site uses info@.
