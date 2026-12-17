# Landscaping, Driveways & Garden Design — Website Template

A fast, static, single-page website template for UK landscaping, driveway and garden design businesses, built by **WINJO Digital**.

- **Live preview:** https://template-landscaping.vercel.app
- **Stack:** plain HTML5, modern CSS and vanilla JavaScript. No build step, no frameworks.
- **Demo brand:** *Greenstone Landscapes & Driveways* (Fylde Coast & Lancashire). All business details, reviews and projects are **examples**. The phone `01253 496005` and WhatsApp `07700 900105` are demo numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit for a new client.** Brand, colours, fonts, contact details, services, estimator, portfolio, reviews, areas, FAQs, SEO and feature switches. |
| `index.html` | Page structure. Contains fallback copy and JSON-LD structured data. |
| `styles.css` | All styling. Colours and fonts read CSS variables set from `site-config.js`. |
| `app.js` | Renders content from the config, draws the SVG garden plans, and runs the estimator, filters, menu and animations. |
| `favicon.svg`, `og-image.png` | Icon and social share image. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI search files. |
| `vercel.json` | Static hosting settings and security headers. |

## Rebranding for a new client

1. Click **Use this template** on GitHub (this repo is a template repository) or copy the folder.
2. Open `site-config.js` and update:
   - `template.isPreview` → `false` to hide the preview banner.
   - `brand` — name, short name, tagline, logo initials, region.
   - `theme.colors` and `theme.fonts` — the palette and typography.
   - `contact` — phone, `phoneLink` (e.g. `+441253...`), WhatsApp, `whatsappLink` (international format without `+`, e.g. `447700...`), email, town, hours.
   - `seo` — `siteUrl`, title and description.
   - `services`, `estimator`, `portfolio`, `reviews`, `areas`, `faqs`.
   - `features` — switch sections on or off (`estimator`, `portfolio`, `reviews`, `areas`, `faq`, `whatsapp`, `stickyMobileBar`).
3. Update the fallback text and JSON-LD in `index.html`, plus `sitemap.xml`, `robots.txt` and `llms.txt`, with the client's real domain and details. (Search engines that run JavaScript will see the config-driven content and structured data, but the static copies keep things consistent for everything else.)
4. Replace example reviews with genuine, sourced reviews, and only keep trust claims (insured, guarantee) the client can back up.
5. Optionally swap the SVG illustrations for the client's own photos.

## Features

- Editorial hero with an illustrated garden plan, project highlights and a **Book Free Garden Survey** call to action.
- **4-step project estimator**: project type → approximate area (m² slider with quick sizes) → access and site prep → contact details last. Shows a live summary, an optional example guide price range, and a WhatsApp / email summary. The template form does not send data anywhere; connect it to a form service or CRM for a live client if needed.
- **Filterable portfolio** (All / Patios / Driveways / Full Gardens) using custom SVG hardscape plans, so there are no photo files to break.
- Six service cards, four-step process, trust and guarantee bar, reviews, areas covered, FAQ accordion, sticky mobile call / WhatsApp / survey bar.
- SEO: meta tags, Open Graph, canonical, `HomeAndConstructionBusiness` and `FAQPage` JSON-LD, sitemap, robots and llms.txt.
- Accessible: skip link, labelled controls, keyboard-friendly radios, visible focus, reduced-motion support.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Import the repository into Vercel as a static project (no framework, no build command). Pushes to `main` deploy to production.
