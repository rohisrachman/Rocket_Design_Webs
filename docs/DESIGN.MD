# The Rocket Design — Design System

## Overview

The Rocket Design is a **data-storytelling agency site** — purposeful, precise, and built to communicate craft before any word is read. The base canvas is **warm cream** (`{colors.canvas}` — #f3f1ec) with near-black ink (`{colors.ink}` — #121212) for all headlines and body. Two brand accents carry the visual energy: **Rocket Purple** (`{colors.primary}` — #6B1FC8) as the primary identity color, and **Rocket Lime** (`{colors.accent}` — #BFE31D) as a deliberate electric counterpoint used for highlights, hover targets, and the compass-needle ornament.

Unlike consumer-marketplace systems that lean on photography for visual weight, Rocket Design generates its own weight through **typographic mass** — font-black (900) headlines at tight negative tracking, compressed leading, and display sizes that start at 64px and push past 168px on the hero. The layout complements this with a **geometric data aesthetic**: a 56px dot grid burns through the cream background, radial ambient gradients add depth, and floating UI cards (donut chart, sparkline, dot matrix) act as on-brand decoration rather than screenshots.

The shape language is **fully pill-first on interactive surfaces, generously rounded on containers**. All CTAs and nav pills use `{rounded.full}` (9999px). Cards use `{rounded.2xl}` (16–28px), the about-image panel hits `{rounded.28px}` — no hard corners anywhere interactive. This echoes Airbnb's soft-corner philosophy while adapting it to an agency identity rather than a marketplace.

**Key Characteristics:**
- Dual accent system: `{colors.primary}` (Purple) for CTAs, links, and emphasis; `{colors.accent}` (Lime) for highlights, hover moments, and the compass indicator. Purple is brand authority; Lime is kinetic energy.
- Heavy variable type: Inter at weight 900 (font-black). Display is aggressive — compressed leading (0.78–0.98), tight tracking (−0.075em). This is the opposite of Airbnb's modest weight system; Rocket trusts type, not photography, for hierarchy.
- Geometric ambient background: radial purple and lime gradients over a 56×56px dot grid on cream. Used on all light sections to unify the technical aesthetic.
- Fully pill-shaped CTAs: `{rounded.full}`, 48px height minimum, with a micro-lift hover (`-translate-y-0.5`) and `ring-4` focus state.
- Service cards are content-first: icon + counter + title + description, no image. Cards lift on hover and accent their border in Purple.
- Contact section is a two-column layout: tagline left, form right. Uses `text-input` and `input-label` components.
- Footer is three-column at desktop with a separate legal band beneath — modeled after Airbnb's `legal-band` pattern.
- One shadow tier used across the system for floating UI cards and the navbar.

---

## Colors

### Brand & Accent

| Token | Hex | Use |
|---|---|---|
| `{colors.primary}` | #6B1FC8 | Rocket Purple — primary CTAs, eyebrow badges, metric values, icon backgrounds, process numbers, focus rings, active underlines. The most recognizable color in the system. |
| `{colors.primary-hover}` | #5617a5 | Darker purple — button hover background, link hover state. |
| `{colors.primary-disabled}` | rgba(107,31,200,0.25) | Muted purple tint — disabled CTA surface, 50% white text. |
| `{colors.accent}` | #BFE31D | Rocket Lime — compass needle, "NEW"-style badge fills, selection highlight, hover targets on dark surfaces, arrow icon on process cards. Used sparingly as pure energy. |
| `{colors.accent-selection}` | #BFE31D | Text selection background (see `::selection`). |

### Surface

| Token | Hex | Use |
|---|---|---|
| `{colors.canvas}` | #f3f1ec | Warm cream — the page floor for all light sections. Not pure white; the warmth separates Rocket from typical tech/SaaS palettes. |
| `{colors.canvas-dark}` | #121212 | The contact section and nav-link active background. Same ink as the text — maximum contrast CTA. |
| `{colors.canvas-darker}` | #0d0d0d | Footer body. |
| `{colors.canvas-darkest}` | #080808 | Legal band. Slightly darker than the footer to create a visual terminus. |
| `{colors.surface-card}` | rgba(255,255,255,0.70) | Floating hero data cards, service card fill before hover, text-input background. White at partial opacity — allows cream to bleed through. |
| `{colors.surface-card-hover}` | #ffffff | Service card fill on hover — full opaque white for crispness. |
| `{colors.surface-form}` | rgba(255,255,255,0.05) | Contact form container on dark surface. |

### Hairlines & Borders

| Token | Value | Use |
|---|---|---|
| `{colors.hairline}` | rgba(18,18,18,0.10) | Default 1px border tone — nav bottom, section dividers, card borders, footer top. |
| `{colors.hairline-soft}` | rgba(255,255,255,0.10) | Hairline on dark surfaces — contact section form border, footer dividers. |
| `{colors.hairline-softest}` | rgba(255,255,255,0.05) | Legal band top divider. |
| `{colors.border-purple}` | rgba(107,31,200,0.25) | Card border on hover — used on service cards. |

### Text

| Token | Hex | Use |
|---|---|---|
| `{colors.ink}` | #121212 | Dominant text color — display headlines, body, nav links, metric labels. Near-black but not pure black. |
| `{colors.muted}` | #68645f | Secondary text — card descriptions, section subtitles, nav links at rest, input labels, form helper text. A warm gray matching the cream canvas undertone. |
| `{colors.on-primary}` | #ffffff | White text on Purple CTAs. |
| `{colors.on-dark}` | rgba(255,255,255,0.55) | Body copy on dark surfaces (contact section). |
| `{colors.on-dark-muted}` | rgba(255,255,255,0.35) | Footer tagline, secondary dark-surface text. |
| `{colors.on-dark-faint}` | rgba(255,255,255,0.25) | Legal band copyright and link text. |
| `{colors.footer-link-rest}` | rgba(255,255,255,0.40) | Footer column links at rest. |
| `{colors.footer-link-hover}` | rgba(255,255,255,0.70) | Footer column links on hover. |
| `{colors.error}` | #c13515 | Inline error text — form validation. Reserved for `text-input-error` states. |

### Scrim & Overlay

| Token | Value | Use |
|---|---|---|
| `{colors.scrim}` | rgba(0,0,0,0.80) | Photo overlay gradient in about section (image caption band). Applied via CSS gradient, not a flat scrim. |
| `{colors.grid-line}` | rgba(18,18,18,0.035) | The repeating 56px dot grid burned into the light canvas background. |

---

## Typography

### Font Family

The system runs **Inter** across all surfaces — display, body, captions, navigation, microcopy, form labels. Inter is used at its full optical-size range: 11px micro-labels up to 168px hero display. No separate display family.

Fallback stack: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

**Contrast with Airbnb Cereal:** Airbnb caps display at 28px / weight 500. Rocket Design starts at 64px and pushes to 168px at weight 900. The two systems share the same "one typeface, full range" philosophy but sit at opposite ends of the weight spectrum.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-hero}` | clamp(4rem,13vw,10.5rem) ≈ 64–168px | 900 | 0.78 | −0.075em | Hero h1 ("Data. Story. Impact.") — the loudest typographic moment in the system. |
| `{typography.display-xl}` | 60px | 900 | 0.98 | −0.05em | Contact section h2 ("Let's turn your data into a rocket.") |
| `{typography.display-lg}` | 48px (5xl) | 900 | tight | −0.04em | Section h2 ("Eight practical ways to rocket your data." etc.) |
| `{typography.display-md}` | 40px (4xl) | 900 | tight | −0.04em | Section h2 at mobile viewport. |
| `{typography.title-lg}` | 24px (2xl) | 900 | tight | −0.03em | Process card titles ("Discover", "Frame", etc.) |
| `{typography.title-md}` | 18px (lg) | 900 | tight | −0.02em | Service card titles. |
| `{typography.body-lg}` | 18px (lg) | 500 | 1.75 (leading-8) | 0 | Hero body copy on large viewports. |
| `{typography.body-md}` | 16px (base) | 500 | 1.75 (leading-8) | 0 | About section running text. |
| `{typography.body-sm}` | 14px (sm) | 400 | 1.75 (leading-7) | 0 | Card descriptions, section subtitles, footer body, form helper. |
| `{typography.nav-link}` | 14px (sm) | 600 | 1.25 | 0 | Main nav links at rest. |
| `{typography.eyebrow}` | 11px | 800 | 1.25 | 0.22em | Eyebrow tags ("02 Services", "03 Philosophy", etc.) — uppercase. |
| `{typography.footer-head}` | 12px | 800 | 1.25 | 0.18em | Footer column headings ("Services", "Company", "Connect") — uppercase. |
| `{typography.caption}` | 11px | 800 | 1.25 | 0.14em | Input labels (`input-label`) — uppercase. |
| `{typography.legal}` | 12px (xs) | 400 | 1 | 0 | Legal band copyright, privacy/terms links. |
| `{typography.metric}` | 36px (4xl) | 900 | 1 | −0.05em | Metric values ("8+", "3x", "100%") in about section. |
| `{typography.button-md}` | 14px (sm) | 700 | 1.25 | 0 | Primary, secondary, and dark button labels. |
| `{typography.badge-tag}` | 11px | 800 | 1.25 | 0.22em | Hero red tag ("the rocket frame") and eyebrow chips. |

### Principles

Rocket Design is one of the few systems where **type is the primary visual weight mechanism**. The hero h1 at weight 900 and 10.5rem on large screens is not decoration — it is the first data point a visitor processes. Sections below the hero drop in size but maintain weight 900 for all headings to keep the visual signature consistent.

Body and description copy intentionally contrasts at weight 400–500 to ensure headings snap forward. The muted gray (`{colors.muted}`) on body copy amplifies this separation without requiring a size change.

---

## Layout

### Spacing System

Base unit: **4px**, with a 2px micro-step. Tailwind's default 4px base is used throughout.

| Token | Value | Use |
|---|---|---|
| `{spacing.xxs}` | 2px (0.5) | Icon-to-label micro-gap. |
| `{spacing.xs}` | 4px (1) | Dense row gutters, badge padding micro-step. |
| `{spacing.sm}` | 8px (2) | Inner card padding, icon button padding, gap between metric dots. |
| `{spacing.md}` | 12px (3) | Eyebrow padding, caption row gap. |
| `{spacing.base}` | 16px (4) | Card grid gap (mobile). |
| `{spacing.lg}` | 24px (6) | Card internal padding, footer column gap, hero button row gap. |
| `{spacing.xl}` | 32px (8) | Between-element gaps inside about and process sections. |
| `{spacing.xxl}` | 48px (12) | Footer main padding (vertical). |
| `{spacing.section}` | 96px (24) | Major section vertical padding (`py-24`). Tighter than editorial-magazine systems (120px+) because the page carries a data-density expectation. |

### Grid & Container

- **Max content width:** `max-w-7xl` (1280px) — consistent across all sections via `.section-shell`.
- **Horizontal padding:** 20px mobile → 32px tablet → 48px desktop (`px-5 sm:px-8 lg:px-12`).
- **Hero inner block:** centered at `max-w-4xl` on mobile/tablet, pushed to `ml-18%` offset at desktop to account for the compass-dial decoration in the right margin.
- **Services grid:** 1-column mobile → 2-column tablet → 4-column desktop (`grid-cols-4`).
- **About:** 1-column mobile → 2-column desktop (`lg:grid-cols-[0.9fr_1.1fr]`), slight right-heavy split to weight the text column.
- **Process:** 1-column mobile → 4-column desktop (`md:grid-cols-4`), equal widths. Wrapped in a single rounded container with internal hairline dividers.
- **Contact:** 1-column mobile → 2-column desktop (`lg:grid-cols-[1fr_1.1fr]`), right-heavy split to weight the form.
- **Footer columns:** 1-column mobile → `sm:grid-cols-[1fr_auto_auto_auto]` at desktop — logo block expands, three link columns sit at natural width.

### Whitespace Philosophy

Sections breathe at 96px vertical padding, matching a design-agency expectation of generosity. The hero is full-viewport-height (`min-h-screen`) to give the typographic statement maximum room. Cards inside sections sit at 12px gap (`gap-3`) — tighter than sections, reinforcing the "rich service catalog" reading. The contrast between section air and card density is intentional: open arrival, dense content below.

---

## Elevation

The system has **one shadow tier** plus flat baseline — directly mirroring Airbnb's single-tier philosophy.

| State | Shadow | Used On |
|---|---|---|
| **Flat** | none | Body sections, hero, footer, all editorial bands. ~90% of surfaces. |
| **Float (tight)** | `0 10px 30px rgba(18,18,18,0.10)` | Floating hero data cards (DonutCard, TrendCard, DotMatrixCard), navbar, about-image panel. |
| **Float (soft)** | `0 20px 60px rgba(18,18,18,0.12)` | About-image container — slightly larger spread for the portrait panel. |

There is no multi-tier elevation stack. Depth comes from the cream-to-white card surface contrast, the opacity layers on floating cards (`bg-white/85`), rounded corners, and the backdrop-blur treatment — not from layered shadows.

---

## Components

### Buttons

**`button-primary`** — Purple fill, white text, `{rounded.full}`, 48px height, 24px horizontal padding, weight 700. Micro-lift on hover (`-translate-y-0.5`). 4-ring Purple focus state. Used for "Explore Services", "Start a Project", and form submit.

**`button-primary-active`** — Darker purple (#5617a5) fill, no lift or transform. Used for the pressed state of primary CTAs.

**`button-primary-disabled`** — Muted purple tint (25% opacity), white text at 50% opacity, `cursor-not-allowed`. No hover effects.

**`button-secondary`** — White/55 fill, hairline border, Ink text, `{rounded.full}`. Backdrop-blur. Lifts on hover to full white. 4-ring black/10 focus. Used for "See Process", "Review Services".

**`dark-button`** — Pure white fill, Ink text, `{rounded.full}`. Hover flips fill to Lime (#BFE31D). Used exclusively on the dark contact section — the Lime hover is the only time Lime appears on a dark surface.

**`button-pill-link`** — No surface, no border. Hairline rounded container with muted white text on dark. Used for "Review Services" secondary link inside the contact form row.

### Navigation

**`top-nav`** — Cream bg at 90% opacity, 80px height, 1px bottom hairline. Backdrop-blur-xl for frosted glass effect. Logo flush left, nav links centered (hidden mobile), "Let's Talk" CTA flush right.

**`nav-link-rest`** — `{typography.nav-link}`, muted color (`{colors.muted}`), weight 600. Transitions to Ink on hover.

**`nav-mobile-toggle`** — 44×44px circular button, white/60 fill, hairline border. Toggles between `<Menu>` and `<X>` icons.

**`nav-mobile-drawer`** — Full-width dropdown panel in cream bg, 16px padding, hairline top. Each link is a full-row tap target with 12px padding and a hover fill at black/5.

### Eyebrow

**`eyebrow`** — Rounded-full pill, white/60 fill, Purple/20 border, 1px shadow ring, 12px horizontal padding, 6px vertical. Font 11px / 800 / uppercase / 0.22em tracking. Purple text. Backdrop-blur. Appears at the top of every section above the h2. Used exactly once per section.

### Cards

**`service-card`** — White/70 fill, 1px hairline border, `{rounded.2xl}` (16px), 20px padding, 12px grid gap. On hover: lifts 4px (`-translate-y-1`), border goes Purple/25, fills to full white, shadow transitions to `shadow-tight`. Minimum height 220px. Contains icon block, counter, h3 title, description paragraph.

**`service-icon`** — 44×44px square, `rounded-xl` (12px), Purple/10 fill, Purple text/icon. Sits top-left inside service-card, juxtaposed with the counter top-right.

**`process-card`** — Lives inside a shared rounded container (`rounded-[24px]` on the grid wrapper). 24px padding. 1px hairline border-right divider between cards. Counter at `{typography.eyebrow}` Purple. Arrow icon top-right (`bg-rocket-lime`) on all cards except the last.

**`floating-data-card`** — Hero section decorations. White/85 fill, 1px hairline border, `{rounded.2xl}`, 20–24px padding, `shadow-tight`, backdrop-blur. Three variants: DonutCard (conic gradient + legend), DotMatrixCard (10×6 dot grid), TrendCard (SVG sparklines). Positioned absolutely off-grid; hidden below md/lg breakpoints.

**`metric-card`** — Inside the about section. No card surface — just a bordered cell inside a grid. 24px vertical padding, 1px hairline border-right (desktop) or border-bottom (mobile). Metric value at `{typography.metric}` Purple, label at `{typography.body-sm}` muted.

### Contact Form

**`text-input`** — White/70 fill, 1px black/10 border, `rounded-xl` (12px), 14px horizontal / 14px vertical padding. Transitions to Purple border + white fill + 4-ring Purple/10 on focus. Placeholder text at muted/60. Font 14px / 400. Works for `<input>`, `<textarea>`, and `<select>`.

**`text-input-error`** — Same geometry as `text-input`. Border shifts to error red (#c13515) at 40% opacity, focus ring shifts to error red. Use when form validation fails.

**`input-label`** — 11px / 800 / uppercase / 0.14em tracking / muted. Sits 8px above its field. On dark surfaces, override to `text-white/50`.

**`contact-form-shell`** — Rounded-2xl container, white/5 fill, white/10 border, 24–32px padding, backdrop-blur. Sits on the dark contact section surface.

### Badges

**`badge-lime`** — Rounded-full, Lime/20 fill, Ink text, 11px / 800 / uppercase / 0.18em. Used for status or "new" signals.

**`badge-purple`** — Rounded-full, Purple/10 fill, Purple text, same type spec. Used for category or capability tags.

**`eyebrow-dark`** — Rounded-full, white/10 border, no fill, Lime text, 12px / 800 / uppercase / 0.22em. Used on the dark contact section heading ("Ready when you are").

### About Panel

**`about-image-panel`** — `min-h-[520px]`, `rounded-[28px]`, 1px hairline border, white bg, `shadow-soft`. Contains a `next/image` fill. Overlaid at bottom by a gradient caption band (black/80 → transparent) holding an avatar + name + role.

**`about-caption-band`** — Absolute bottom, `bg-gradient-to-t from-black/80 via-black/20 to-transparent`, 24px padding, 112px top-fade. Contains a 56×56px avatar circle (white/70 border) and two lines of white text.

### Footer

**`footer-main`** — `bg-[#0d0d0d]`, white text. Grid: `[1fr_auto_auto_auto]` at `sm:`. Logo block at left, three link columns at right. 56px vertical padding.

**`footer-column-head`** — 12px / 800 / uppercase / 0.18em / white/40. Sits 16px above its link stack.

**`footer-link`** — 14px / 400 / white/40 at rest → white/70 on hover. `transition`.

**`legal-band`** — `bg-[#080808]`, 16px vertical padding, white/5 top border. Two items: copyright left (`{colors.on-dark-faint}`), privacy + terms links right (same tone, hover to white/40). Font at `{typography.legal}`.

### Compass Dial

**`compass-dial`** — Decorative hero element. Absolutely positioned, `aspect-square`, `rounded-full`, 10px border in `#c8c6c0`, `bg-[#111]`. Internal rings, crosshair lines, a Lime compass needle (38% height, origin bottom, rotated 45°), and two alphanumeric labels (N in Purple, NE in Lime). Pointer-events none. Two instances: top-right and bottom-left of the hero.

---

## Responsive Behavior

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 640px | Nav collapses to logo + hamburger; mobile drawer opens full-width; hero columns flatten; floating data cards hidden; service grid 1-column; process grid 1-column with border-bottom dividers; contact grid 1-column (tagline above form); footer collapses to 1-column. |
| Tablet | 640–1024px | Nav links visible but CTA is present; service grid 2-column; about grid 1-column; contact grid 1-column; footer 4-column grid appears at `sm:`. |
| Desktop | 1024–1280px | Full layout: hero with floating data cards (Donut + Dot visible at md, Trend at lg); about 2-column; contact 2-column; process 4-column; hero text left-offset to `ml-18%`. |
| Wide | > 1280px | Content caps at `max-w-7xl` (1280px); gutters absorb the rest. Compass dials push further off-canvas. |

### Touch Targets

- Primary CTA: 48px height minimum — meets WCAG AA.
- Mobile nav toggle: 44×44px circular button.
- Mobile nav links: full-row 48px+ tap area with 12px vertical padding.
- Footer links: 14px text, 10px vertical gap — borderline on mobile; acceptable for a desktop-primary site.

### Collapsing Strategy

- Nav: hamburger sheet replaces link row below 768px (`md:hidden` / `md:flex`).
- Floating data cards: hidden on mobile entirely (`hidden md:block`, `hidden lg:block`). They are pure decoration and not missed on smaller screens.
- Service grid: drops 4→2→1 cleanly, never reflows rows.
- Contact: form stacks below tagline at mobile; both expand to full width.
- Footer: 4-column grid at `sm:`, single column below.

---

## Decoration System

The page uses a **geometric ambient layer** that persists across all light sections. This is not photography-as-decoration (Airbnb's approach) but a systematized technical aesthetic:

1. **Dot grid:** 56×56px repeating grid of 1px lines at `rgba(18,18,18,0.035)` — visible across the cream canvas. Applied as `background` CSS in `body`.
2. **Radial gradients:** A Purple halo at `50% 34%` (28rem radius, 8% opacity) and a Lime halo at `72% 20%` (20rem radius, 12% opacity). These bleed through the grid and give warm-cool tension without a photo.
3. **Circle ornaments:** Thin hairline circles (`rounded-full border border-black/10`) positioned at section edges — decorative rhythm markers that echo the compass dials without repeating them.
4. **Vertical rule lines:** Thin hairline vertical bars at `left-[18%]` and `right-[18%]` inside the hero — establish a column structure behind the text offset.
5. **Technical panel:** The `technical-panel` utility applies a tighter 42×42px grid at `rgba(18,18,18,0.045)` over a white/54 surface — used on Services and Process sections to visually separate them from the body canvas without a solid color shift.

---

## Known Gaps

- **Hover state colors:** Service card hover border and shadow are documented; exact transition timing function not extracted.
- **Dark mode:** Not implemented. The contact section and footer use dark surfaces, but there is no system-level dark mode toggle. The cream canvas is a strong identity signal — dark mode would require a separate token set.
- **Form submission:** The contact form currently posts to `mailto:` as a static-site fallback. A real form endpoint (Formspree, Resend, or custom API) should replace this in production.
- **Animation tokens:** No formal animation/transition token system. Transitions use Tailwind's default `transition` (150ms ease-in-out). Duration and easing are not named.
- **Loading states / skeleton screens:** Not implemented.
- **Error state full spec:** `text-input-error` class is defined; the accompanying error message layout (icon + error text below field) is not yet built.
- **Select element styling:** The `<select>` inside the contact form uses `text-input` class but native browser chrome appears for the dropdown arrow — no custom select component implemented.
- **Social icons:** The footer `footerLinks.Connect` block currently holds only the email address. Social icon links (LinkedIn, Instagram, Behance) are not yet implemented.
- **Image optimization:** The about-section profile image uses `next/image` with `fill` — alt text is set but the `sizes` prop could be tightened for faster LCP on mobile.
