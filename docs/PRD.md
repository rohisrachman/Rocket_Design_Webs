# PRD — The Rocket Design Website
**Version:** 1.0  
**Date:** 2026-05-30  
**Owner:** Rohis Rachman (hello@therocketdesign.com)  
**Status:** Draft

---

## 1. Problem Statement

The Rocket Design is a data-storytelling agency offering 8 service disciplines (data processing, visualization, pitch decks, ML, dashboards, web apps, website design, and brand consultancy). Currently the website functions as a **brochure** — it describes what the agency does but gives visitors no evidence, no social proof, and no frictionless path to becoming a client.

A potential client who lands on the site today cannot answer:
- *"Has this agency done work like mine before?"*
- *"What does working with them actually look like?"*
- *"Can I trust them with a serious project?"*

Without answers to those three questions, visitors leave without converting. The website needs to become a **conversion machine**, not just a brand statement.

---

## 2. Goals

| Goal | Measure |
|---|---|
| **G1** — Generate inbound leads | ≥ 5 qualified contact form submissions / month within 90 days of launch |
| **G2** — Establish credibility | Visitors spend ≥ 2 min average on site (bounce rate < 55%) |
| **G3** — Communicate expertise clearly | ≥ 70% of surveyed visitors can name 2+ services unprompted |
| **G4** — Fast and accessible** | Lighthouse Performance ≥ 90, Accessibility ≥ 95 on mobile |

## Non-Goals

- **Not** an e-commerce or self-serve purchase flow
- **Not** a client portal or project management tool
- **Not** a blog (yet — deferred to Phase 2)
- **Not** a multi-language site (English only, Phase 1)

---

## 3. Target Users

### Primary — The Decision Maker
**Who:** Startup founder, head of strategy, or marketing director at a company with data that isn't working hard enough.  
**Goal:** Find an agency that can turn their data into something their board or customers will actually act on.  
**Pain point:** Most agencies speak tech, not story. They want a partner who understands both.  
**Behavior:** Arrives from referral or LinkedIn. Skims hero → checks portfolio → reads about → contacts if credible.

### Secondary — The Evaluator
**Who:** A junior team member sent to shortlist agencies for a project.  
**Goal:** Build a "yes, they're legit" case to present internally.  
**Pain point:** Needs concrete evidence (past work, process, named deliverables) to justify the recommendation.  
**Behavior:** Reads every section, looks for case study specifics, downloads or screenshots proof points.

### Tertiary — The Referral Checker
**Who:** Someone who has already been recommended The Rocket Design by a mutual contact.  
**Goal:** Quick credibility check before agreeing to an intro call.  
**Behavior:** 60-second scan of the homepage. If it looks serious, they book the call.

---

## 4. User Stories & Acceptance Criteria

### Epic 1 — Social Proof & Credibility

**US-01 — Portfolio / Case Studies**
> As a decision maker, I want to see real examples of past work so I can judge whether The Rocket Design can handle my type of project.

Acceptance Criteria:
- [ ] At least 3 case study cards visible on the homepage or a dedicated `/work` page
- [ ] Each card shows: client industry, service type, one key outcome (e.g. "reduced reporting time by 60%")
- [ ] At least 1 case study has a full detail page with before/after visuals
- [ ] No case study uses a client name without permission — anonymized industry is acceptable

**US-02 — Testimonials**
> As an evaluator, I want to read what previous clients say so I can build a credibility case for my team.

Acceptance Criteria:
- [ ] Minimum 3 testimonials displayed on the homepage
- [ ] Each testimonial shows: quote, name (or role + industry if anonymous), and optionally a photo/logo
- [ ] Testimonials are near the Services or About section, not buried in the footer

---

### Epic 2 — Lead Conversion

**US-03 — Working Contact Form**
> As a decision maker, I want to send a message and know it was received so I can start the conversation without waiting for an email client to open.

Acceptance Criteria:
- [ ] Form submits to a real endpoint (Formspree, Resend, or equivalent) — not `mailto:`
- [ ] Confirmation message displayed in-page after submit ("We'll be in touch within 24 hours")
- [ ] Form fields: Name, Email, Service (select), Message
- [ ] Form validates required fields with inline error messages before submit
- [ ] Submissions stored or forwarded to hello@therocketdesign.com

**US-04 — Clear Primary CTA**
> As a visitor, I want one obvious action to take at every scroll depth so I never have to hunt for how to get in touch.

Acceptance Criteria:
- [ ] "Let's Talk" CTA present in the nav (desktop)
- [ ] CTA present at the end of the Services section
- [ ] CTA present at the end of the About section
- [ ] Contact section is the last full section before the footer
- [ ] Mobile sticky CTA or prominent bottom bar on mobile

---

### Epic 3 — Service Clarity

**US-05 — Service Detail Pages**
> As an evaluator, I want to read a dedicated page for each service so I can confirm it matches the specific deliverable my company needs.

Acceptance Criteria:
- [ ] Each of the 8 services has a dedicated route (e.g. `/services/data-visualization`)
- [ ] Each page includes: what it is, what you get, who it's for, and one relevant example
- [ ] Internal linking: homepage service cards link to their respective service pages
- [ ] Each service page has its own CTA to contact for that specific service

**US-06 — Process Visibility**
> As a decision maker, I want to understand what working with The Rocket Design actually looks like so I can set expectations before committing.

Acceptance Criteria:
- [ ] The 4-step process (Discover → Frame → Build → Launch) is visible on the homepage ✅ *(exists)*
- [ ] Each step has an estimated timeframe or deliverable listed
- [ ] A "What you'll receive at the end of each stage" callout is added

---

### Epic 4 — Performance & Trust Signals

**US-07 — Page Speed**
> As any visitor, I want the site to load fast so I don't leave before seeing the content.

Acceptance Criteria:
- [ ] Lighthouse Performance ≥ 90 on mobile
- [ ] LCP (Largest Contentful Paint) < 2.5s on 4G
- [ ] No render-blocking resources
- [ ] `next/image` with correct `sizes` prop on all images *(partially done)*

**US-08 — Accessibility**
> As any visitor including those using assistive technology, I want to navigate the site without barriers.

Acceptance Criteria:
- [ ] Lighthouse Accessibility ≥ 95
- [ ] Skip-to-main link present ✅ *(done)*
- [ ] All images have meaningful `alt` text
- [ ] Color contrast ratio ≥ 4.5:1 for all body text
- [ ] All interactive elements are keyboard-navigable with visible focus states
- [ ] Form labels are properly associated with their inputs

---

## 5. Feature Scope

### Phase 1 — Launch Ready (now → 30 days)

| Feature | Priority | Status |
|---|---|---|
| Hero section with clear value prop | P0 | ✅ Done |
| Services section (8 cards) | P0 | ✅ Done |
| About section with founder profile | P0 | ✅ Done |
| Process section (4 steps) | P0 | ✅ Done |
| Contact form (working endpoint) | P0 | ❌ Needed |
| Footer with legal band | P1 | ✅ Done |
| Testimonials (min. 3) | P1 | ❌ Needed |
| Mobile responsiveness | P0 | ✅ Done |
| Skip link + basic a11y | P1 | ✅ Done |
| next/font optimization | P1 | ✅ Done |

### Phase 2 — Post-Launch (30–90 days)

| Feature | Priority | Notes |
|---|---|---|
| Portfolio / Case Studies (3+) | P0 | Biggest conversion lever |
| Service detail pages (8 routes) | P1 | Required for SEO and evaluator journey |
| CTA after each section | P1 | Reduces reliance on nav CTA |
| Process timeframes / deliverables | P2 | Increases conversion confidence |
| Analytics (Plausible or GA4) | P1 | Needed to measure G1–G3 |
| OG image + meta for social sharing | P2 | LinkedIn link previews matter for referrals |

### Phase 3 — Growth (90+ days)

| Feature | Priority | Notes |
|---|---|---|
| Blog / Thought leadership | P2 | SEO and authority building |
| Client portal (login) | P3 | Deferred — adds significant complexity |
| Pricing page | P2 | Only if moving to transparent pricing model |
| Multi-language (EN/ID) | P3 | Indonesia market expansion |

---

## 6. Success Metrics

| Metric | Baseline | Target (90 days) | How to Measure |
|---|---|---|---|
| Contact form submissions | 0/month | ≥ 5/month | Form backend logs |
| Avg. time on site | Unknown | ≥ 2 min | Plausible / GA4 |
| Bounce rate | Unknown | < 55% | Plausible / GA4 |
| Lighthouse Performance (mobile) | Unknown | ≥ 90 | `npx lighthouse` |
| Lighthouse Accessibility | Unknown | ≥ 95 | `npx lighthouse` |
| Portfolio page views | N/A | ≥ 40% of sessions | Plausible |

---

## 7. Technical Assumptions

- Stack remains **Next.js 15 / React 19 / Tailwind CSS** (no stack change in Phase 1)
- Form backend: **Formspree** (free tier: 50 submissions/month) or **Resend** with a simple API route
- Analytics: **Plausible** (privacy-first, no cookie banner needed) preferred over GA4
- Hosting: assumed Vercel (given Next.js stack) — no change needed
- No CMS in Phase 1; content is hardcoded. Phase 2 may introduce **Contentlayer** or **Sanity** for case studies and blog
- No auth in Phase 1 or 2

---

## 8. Open Questions

| # | Question | Owner | Due |
|---|---|---|---|
| Q1 | Do we have 3 case studies ready to publish (even anonymized)? | Rohis | Before Phase 2 start |
| Q2 | Do we have client testimonials we can use with permission? | Rohis | Before Phase 1 launch |
| Q3 | What is the preferred form backend — Formspree vs. custom API route? | Rohis | Before Phase 1 launch |
| Q4 | Is there a target launch date? | Rohis | ASAP |
| Q5 | Are service detail pages needed before launch or can they 404 initially? | Rohis | Before Phase 2 |

---

## 9. Out of Scope (explicitly)

- Real-time chat / live support
- E-commerce / payment processing
- Client-facing project management or file delivery
- Dark mode
- Video background or animation-heavy hero
- Multi-page PDF brochure generator
