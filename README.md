# The Rocket Design — Website

Marketing site for The Rocket Design, a data-storytelling agency. Built as a fast,
accessible, statically-rendered Next.js app.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS 3 |
| Icons | lucide-react |
| Animation | framer-motion (+ CSS scroll-reveal) |
| Forms | react-hook-form + Zod |
| Tests | Vitest + React Testing Library |

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (next lint) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Run unit tests once |
| `npm run test:watch` | Tests in watch mode |
| `npm run coverage` | Tests with coverage report |

## Project structure

```
app/
  layout.tsx              # Root layout, fonts, metadata, skip-link
  page.tsx                # Home page (Hero, Services, About, Process, Contact, Footer)
  error.tsx               # Error boundary
  not-found.tsx           # 404
  globals.css             # Tailwind layers, design tokens, animation system
  components/
    Header.tsx            # Sticky nav + animated mobile menu
    ContactForm.tsx       # Validated contact form (react-hook-form + Zod)
    MetricCounter.tsx     # Count-up metric, respects reduced motion
    AnimationObserver.tsx # Scroll-reveal via IntersectionObserver
    *.test.tsx            # Unit tests (Vitest + RTL)
docs/                     # PRD, design notes, changelog
```

## Quality gates

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs lint, type check, tests,
and build on every push and PR to `main`. Security headers (CSP, HSTS, X-Frame-Options,
etc.) are configured in [next.config.mjs](next.config.mjs).

## Deployment

Optimized for **Vercel** (zero-config for Next.js). The security headers in
`next.config.mjs` are honored by the Next server / Vercel. If you instead export to a
static CDN, replicate those headers at the CDN edge.

## Notes / roadmap

The contact form currently validates client-side and hands off to the visitor's mail
client. To capture leads server-side, add `app/api/contact/route.ts` reusing the same Zod
schema. See [docs/PRD-refresh.md](docs/PRD-refresh.md) for the prioritized backlog.
