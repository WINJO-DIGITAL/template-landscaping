# Landscaping, Driveways & Garden Design — Website Template

A fast, static, single-page website template for UK landscaping, driveway and garden design businesses, built by **WINJO Digital**.

- **Live preview:** https://template-landscaping-three.vercel.app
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
| `assets/images/` | Local portfolio and hero photos (JPEG, optimised). |
| `api/enquiry.js` | Serverless endpoint that emails estimator enquiries via Resend. |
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
- **4-step project estimator**: project type → approximate area (m² slider with quick sizes) → access and site prep → contact details last. Shows a live summary, an optional example guide price range, and a WhatsApp / email summary. On submit, the estimator sends the enquiry to `/api/enquiry` and shows a confirmation, while still offering WhatsApp and email buttons.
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

## Photo credits (template images)

Replace these with the client's own project photos before launch.

- `patio-garden.jpg`: "A patio Gibberd Garden Essex England", Wikimedia Commons, CC BY-SA 4.0
- `garden-path.jpg`: "Patio garden Gibberd Garden Essex Harlow England 01 darker", Wikimedia Commons, CC BY-SA 4.0
- `driveway-house.jpg`: "A house and driveway along Aquetong Lane, Ewing Township", Wikimedia Commons, CC BY-SA 4.0
- `decking-dining.jpg`: "National Autistic Society Garden, Chelsea Flower Show 2024", Wikimedia Commons, CC0

## Enquiry emails (Resend)

The estimator posts to `api/enquiry.js`. Add these environment variables in Vercel (Project, Settings, Environment Variables), then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send | Your Resend API key |
| `ENQUIRY_TO_EMAIL` | Yes, to send | Inbox that receives leads (comma-separate for more than one) |
| `ENQUIRY_FROM_EMAIL` | No | Sender on a domain verified in Resend, e.g. `Website <enquiries@yourdomain.co.uk>`. Defaults to Resend's `beth.t@example.com` |

If `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is missing, the endpoint runs in **demo mode** and returns HTTP 200 `{ "ok": true, "mode": "demo" }` without sending. Invalid submissions return 400, and a hidden honeypot field (`_hp`) silently drops bot submissions.
