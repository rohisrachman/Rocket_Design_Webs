# PRD Refresh — Implementation Status

**Version:** 1.1 (delta to [PRD.md](PRD.md) v1.0)
**Date:** 2026-06-03
**Owner:** Rohis Rachman (hello@therocketdesign.com)
**Status:** Reflects shipped code as of this date

This is a delta, not a replacement. It maps the v1.0 requirements to what is actually built today and records the remaining gaps. Read alongside [PRD.md](PRD.md).

---

## 1. What changed since v1.0

| Area | v1.0 assumption | Current state |
|---|---|---|
| Language | JavaScript (JSX) | **TypeScript (strict)** — all components typed, `tsc --noEmit` clean |
| Animation | Manual CSS + IntersectionObserver | CSS system retained + **framer-motion** for the mobile menu |
| Contact form | `mailto:` form, no validation | **react-hook-form + Zod** client validation, typed, success state |
| Stack | Next.js 15 + React 19 + Tailwind | Unchanged — confirmed on App Router, static export |

---

## 2. Requirement → Implementation map

| PRD ref | Requirement | Status | Evidence / gap |
|---|---|---|---|
| G1 | Generate inbound leads | ⚠️ Partial | Form validates but still hands off to `mailto:` — no server capture, no analytics event. **Gap:** real submission backend. |
| G2 | Credibility (time on site) | ⚠️ Partial | Strong visual hero, metrics counter. **Gap:** no case studies / social proof (named in v1.0 problem statement). |
| G3 | Communicate expertise | ✅ Met | 8 services + 4-step process clearly presented. |
| G4 | Fast & accessible (Lighthouse ≥90 perf / ≥95 a11y) | ⚠️ Unverified | Bundle 100/100; skip-link, ARIA, reduced-motion in place. **Gap:** no Lighthouse run in CI; no security headers. |

---

## 3. New user stories (surfaced by the refresh)

- **US-11** — As a visitor, when I submit the contact form with invalid data, I see inline field errors before anything is sent, so I can fix mistakes immediately. **(✅ shipped)**
- **US-12** — As the owner, when a visitor submits the form, the enquiry is captured server-side (email + stored record) even if their mail client is misconfigured, so I never lose a lead. **(❌ not built — needs `app/api/contact/route.ts` + email provider)**
- **US-13** — As a visitor on a slow connection, animations respect my `prefers-reduced-motion` setting. **(✅ shipped)**

### Acceptance criteria for US-12 (next priority)
1. `POST /api/contact` validates the body with the **same Zod schema** used on the client (shared module).
2. Rate-limited (e.g. 5 req/min/IP) to prevent spam.
3. Sends a notification email (Resend/Postmark) and returns `{ ok: true }`.
4. Client shows success/error based on the response, not just on mailto handoff.

---

## 4. Metrics & success thresholds (unchanged from v1.0, plus)

| Metric | Target | Current measurability |
|---|---|---|
| Qualified submissions / month | ≥ 5 | Not measurable until US-12 (server capture + analytics) |
| Lighthouse Performance (mobile) | ≥ 90 | Add Lighthouse CI to verify each deploy |
| Lighthouse Accessibility | ≥ 95 | Add `@axe-core` check to test suite |
| Test coverage | ≥ 70% (eng. bar) | Currently 0% → Vitest setup added |

---

## 5. Scope for next iteration (recommended order)

1. **US-12 contact backend** (closes G1 measurability) — small, high leverage.
2. **Security headers** (closes part of G4) — `next.config.mjs` headers block.
3. **CI** (lint + typecheck + build + test + Lighthouse) — protects all of the above.
4. **Case studies section** (closes G2) — content + a `work/` route. Larger; defer behind 1–3.

Out of scope (confirmed): e-commerce, client portal, blog, i18n — same as v1.0 Non-Goals.
