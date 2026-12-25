<div align="center">

<img src="docs/images/readme-card.png" alt="Pengopal" width="600">

**The company site for Pengopal, a founder-led studio building web apps, AI features and secure multi-tenant SaaS.**

<sub><b>Built with</b></sub><br>

[![Astro](https://img.shields.io/badge/Astro-bc52ee?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-f38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Turnstile](https://img.shields.io/badge/Turnstile-f38020?logo=cloudflare&logoColor=white)](https://www.cloudflare.com/products/turnstile/)
[![Vitest](https://img.shields.io/badge/Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-2ead33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![axe](https://img.shields.io/badge/axe-663399?logo=accessibility&logoColor=white)](https://github.com/dequelabs/axe-core)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-f44b21?logo=lighthouse&logoColor=white)](https://github.com/GoogleChrome/lighthouse-ci)

</div>

![The Pengopal homepage](docs/images/hero-light.png)

## What it is

Pengopal's homepage introduces the studio and lets visitors try five product workflows. Each product has a case study with screenshots, architecture, source code and a link to the live app.

## Features

### Opal flight

A transparent WebP illustration renders with the page in light and dark themes. The penguin moves gently after the page loads when motion is enabled.

![Dark mode](docs/images/hero-dark.png)

### What we've built

The project tabs switch between a bakery wage calculator, a checkout policy, an elevator dispatcher and a branded sign-in preview. The examples run in the browser using sample data.

- [**PengEmployee**](https://github.com/Pengopal/peng-employee): who to hire first, what they earn locally and what they really cost, for small businesses in Canada, the US and the UK ([live demo](https://employee.pengopal.com)).
- [**PengOPA**](https://github.com/Pengopal/peng-opa): business rules and access policies, decided in milliseconds, on Open Policy Agent ([live demo](https://opa.pengopal.com)).
- [**PengLift**](https://github.com/Pengopal/peng-lift): elevator dispatch algorithms side by side in 3D, on the same passengers ([live demo](https://lift.pengopal.com)).
- [**PengSynth**](https://github.com/Pengopal/peng-synth): private synthetic data from a CSV of real people, made in the browser with Rust and WebAssembly ([live demo](https://synth.pengopal.com)).
- [**Tenantry**](https://github.com/mfurqanwork/tenantry-keycloak-multitenancy): multi-tenant sign-in on Keycloak ([live demo](https://tenantry.pengopal.com)).

Project content lives in `src/content/site.ts`. The homepage previews use `src/components/ProjectDemo.astro` and `src/content/showcase.ts`.

![What we've built](docs/images/work.png)

### Services

Three opal illustrations introduce web apps, AI features and identity management.

![Services](docs/images/services.png)

### How we work

A showcase timeline: horizontal on desktop, vertical on phones. Its opal rail draws as you scroll, only ever grows, and survives a resize across the breakpoint.

![How we work](docs/images/process.png)

### A contact form that never loses an enquiry

A quiet band opens the form in a native dialog. The Cloudflare Turnstile spam check loads only when the dialog first opens.

The form is a Cloudflare Worker. It:

- validates every field;
- rejects line breaks in header fields (no email header injection);
- counts characters the way people do (one emoji is one character);
- emails the enquiry to the owner's inbox.

On any failure, the visitor gets a ready-filled email link instead. Without JavaScript, the form folds out in the band.

<p align="center"><img src="docs/images/contact-dialog.png" alt="The contact dialog" width="640"> <img src="docs/images/phone.png" alt="The page on a phone" width="180"></p>

### Analytics without cookies

A 1 KB script sends events to PostHog's EU cloud through the Worker (`/ingest`), so there's no third-party script and no consent banner:

- no cookies or storage: a visit's id lives only in the page's memory, and visitors stay anonymous;
- nothing at all under Do Not Track or Global Privacy Control;
- addresses without their query string, except `utm_*` tags;
- the relay passes on only event posts carrying our own project key, at most 64 KB.

Every event carries `product: pengopal-home`, so this site's numbers can share one PostHog project with PengOPA and Tenantry.

| Event | Sent by | When |
| --- | --- | --- |
| `$pageview`, `$pageleave` | Page | The page opens and closes |
| `section_viewed` | Page | Work, Services, How we work or Contact scrolls into view (`section`) |
| `cta_clicked` | Page | A "Start a project" or secondary hero button (`location`, `cta`) |
| `project_link_clicked` | Page | A product's demo or code link (`project`, `link`) |
| `contact_opened` | Page | The contact dialog opens (`from`) |
| `contact_sent` | Worker | An enquiry is emailed (`timeline` only: never name, email or message) |
| `contact_failed` | Worker, page | Sending failed (`stage`) |
| `email_clicked`, `social_clicked` | Page | The email address or LinkedIn link |

Without `PUBLIC_POSTHOG_KEY` (a repository variable for the deploy), nothing is sent.

## Quality

A small test suite covers what would actually hurt if it broke, and runs on every push:

| Check | Tool | Tests |
| --- | --- | --- |
| Contact Worker: sends a valid enquiry, rejects bad input and header injection, blocks failed spam checks, reports mail failures, www → apex redirect | Vitest | 5 |
| The page loads cleanly and fits a phone, the form sends, a failed send offers the email link, 404 / robots / sitemap | Playwright (Chromium) | 4 |
| Accessibility: WCAG 2.1 AA in light and dark | axe + Playwright | 1 |
| Types | `astro check` + `tsc` | 0 errors |

Search: `sitemap-index.xml` lists this site's pages and each product's own sitemap (PengEmployee, PengOPA, PengLift, PengSynth, Tenantry), so one submission in Google Search Console covers every Pengopal site. `robots.txt` keeps crawlers off `/api/` and `/ingest`, which only take POSTs from the page.

Lighthouse is run by hand before big changes (last run: 96 performance · 100 accessibility · 100 best practices · 100 SEO).

## Architecture

```mermaid
flowchart LR
  browser([Visitor]) --> worker

  subgraph cf[Cloudflare]
    direction TB
    worker["Worker<br/>static assets + /api/contact"]
    assets[("Astro build<br/>dist/")]
    turnstile["Turnstile<br/>siteverify"]
    email["Email Service<br/>send_email binding"]
  end

  worker -- "GET /" --> assets
  worker -- "POST /api/contact" --> turnstile
  worker --> email --> inbox([Owner's inbox])
```

- **The page is static.** Astro renders everything at build time. JavaScript adds interactive previews, motion, theme controls and the contact dialog.
- **One Worker** serves the assets and handles `POST /api/contact`. The handler is a pure function with injected Turnstile and mail dependencies, so it is unit-tested without Cloudflare.
- **Secrets never live in the repository:** `TURNSTILE_SECRET` and `CONTACT_TO` are Worker secrets.

## Where things live

| What | Where |
| --- | --- |
| All page text, links and project data | `src/content/site.ts` |
| Colours, type, spacing, motion, the mosaic | `src/styles/tokens.css` |
| Shared styles (buttons, opal text, focus ring) | `src/styles/global.css` |
| Homepage components | `src/components/` |
| Product case studies | `src/pages/work/[project].astro` |
| Motion helpers (reveal, contact burst, timeline rail) | `src/motion/` |
| Contact form server side | `worker/` |
| Brand asset generators | `scripts/` |
| Design specs and implementation plans | `docs/superpowers/` |

## Try it locally

You need Node 22.12 or newer. Astro is pinned to 7.3.8, because 7.4+ needs Node 22.23.4.

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:4321>. The contact form needs the Worker; to run it locally:

```bash
npm run build && npx wrangler dev
```

### Tests

```bash
npx playwright install chromium
```

```bash
npm run check && npm test
```

```bash
npm run build && npm run test:e2e && npm run lhci
```

### Brand assets

All of these are generated, never hand-edited:

```bash
npm run assets                      # Opal Mosaic texture, dark logo, share image
```

```bash
node scripts/sample-palette.mjs     # contact burst colours, sampled from the logo
```

```bash
node scripts/import-tenantry.mjs    # Tenantry screenshots
```

```bash
node scripts/import-peng-opa.mjs    # PengOPA screenshots
```

```bash
node scripts/import-peng-lift.mjs   # PengLift mark and screenshots
```

```bash
node scripts/import-peng-synth.mjs  # PengSynth mark and screenshots
```

```bash
# PengEmployee screenshots and logo; the wordmark is outlined from Geist Medium
# (dist/fonts/geist-sans/Geist-Medium.ttf in the tarball from `npm pack geist`)
GEIST_TTF=path/to/Geist-Medium.ttf node scripts/import-peng-employee.mjs
```

```bash
node scripts/readme-images.mjs      # the images in this README
```
