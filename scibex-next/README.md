# SCIBEX Biosciences Group — Corporate Website

A production-ready, multi-page corporate website for **SCIBEX Biosciences Group**, built with
Next.js (App Router), React, Tailwind CSS, Framer Motion and Lucide icons.

> *"Where Modern Science Meets Timeless Wellness"*

---

## Tech stack

- **Next.js** — App Router, server components, file-based routing
- **React 18**
- **Tailwind CSS** — custom SCIBEX brand tokens (navy / medical blue / emerald / gold)
- **Framer Motion** — page-load and scroll-reveal animations
- **Lucide React** — icon set
- SEO metadata per page, dynamic `sitemap.xml` and `robots.txt`, JSON-LD organisation schema

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open <http://localhost:3000>.

```bash
# Production build
npm run build
npm run start
```

---

## Project structure

```
scibex-next/
├── app/
│   ├── layout.js              # Root layout, fonts, metadata, header/footer
│   ├── page.js                # Homepage
│   ├── globals.css            # Tailwind + brand utilities
│   ├── not-found.js           # 404 page
│   ├── sitemap.js             # Dynamic sitemap
│   ├── robots.js              # robots.txt
│   ├── about/                 # About SCIBEX
│   ├── leadership/            # Leadership
│   ├── group-companies/       # Group companies overview
│   ├── scibex-pharma/         # Division pages (5) — share DivisionPage template
│   ├── truvedika/
│   ├── functional-beverages/
│   ├── scibex-imex/
│   ├── quantum-intelligence/
│   ├── products/
│   ├── research-innovation/
│   ├── quality-compliance/
│   ├── sustainability/
│   ├── investor-partners/
│   ├── news-media/
│   ├── careers/
│   └── contact/
├── components/                # Header, Footer, ContactForm, shared sections, UI primitives
├── lib/site-data.js           # Single source of truth for all company content
└── public/                    # Add logo files and images here
```

Most company content — divisions, addresses, navigation, metrics and news — lives in
**`lib/site-data.js`**.

---

## Editing guide

- **Leadership:** edit the ordered `leaders` list in `lib/leadership-data.mjs`. It feeds both the
  homepage and `/leadership`; use approved headshots only if they are supplied in `public/`.
- **Product labels:** update the division product names and tags in `lib/site-data.js`. Public
  components normalize a trailing `™` or ` TM` through `lib/product-name.mjs`.
- **Motion:** adjust the 3D molecular drift and division-card tilt in `app/globals.css`, and
  scroll-reveal behavior in `components/UI.js`. Keep interactions subtle and preserve the
  reduced-motion presentation.
- **Audio:** `components/SoundToggle.js` creates its quiet ambient audio only after an explicit
  opt-in (or a saved opt-in), remembers the choice, and pauses when the page is hidden.
- **Platform diagram:** the conceptual, non-clinical roadmap sequence is in
  `components/PlatformSequence.js`; keep its conceptual disclosure visible.
- **Website assistant:** update local, site-grounded replies in `lib/chatbot-replies.mjs` and
  the accessible chat interface in `components/ChatWidget.js`. It uses no external AI or email
  service.
- **Beverage product images:** update the `beverageProducts` list in `components/DivisionPage.js`
  and store corresponding assets in `public/images/functional-beverages/products/`.

Run the focused content tests with `npm test` and the site-wide lint check with `npm run lint`.

---

## Contact form

The contact form prepares an email addressed to `business@scibexbiosciences.com` in the
visitor's email app. No server-side email integration, API key, or automatic storage is used.

---

## Brand assets

The supplied company logos are **already integrated** and live in `public/`:

- `logo-scibex.png` / `logo-scibex-white.png` — master group logo (navy + white versions)
- `logo-pharma-division.png` — SCIBEX Pharma
- `logo-truvedika-division.jpg` — TruVedika
- `logo-imex-division.png` — SCIBEX IMEX
- `logo-ai-division.png` — SCIBEX Quantum Intelligence

The header uses the navy master logo; the footer uses the white version. The four divisions with supplied logos display them on the homepage, their individual pages and
the Group Companies page. Functional Beverages has no standalone logo asset, so its cards use the
master logo with a “Functional Beverages” text lockup; this is a co-branded fallback, not a new
official logo.

Division logo paths are maintained in `lib/site-data.js`. Keep the logo cards on a light
background so the supplied artwork remains legible.

---

## Deployment

The site is statically exported for GitHub Pages:

```bash
npm run build
```

The output is written to `out/`. The repository's Pages source must be set to **GitHub Actions**
for the deployment workflow in `.github/workflows/pages.yml` to publish it. No environment
variables are required.

---

## Important notes on content & claims

The copy has been written to be confident but **honest and legally careful**:

- No FDA or regulatory-approval claims. Quality language describes *principles and intent*.
- Functional beverage positioning is category-focused and aspirational — no health claims and no
  claims of superiority over named brands.
- "SCIBEX Quantum Intelligence" is presented as a *forward-looking roadmap*, not a finished
  product.
- The investor page explicitly states that **no public stock or securities** are offered.
- A legal disclaimer appears in the footer site-wide.

Please keep this framing — it protects the company and reads as more credible to serious
partners and investors. Before public launch, replace placeholder leadership initials with real
photographs and have the corporate copy reviewed by counsel.
