# Changelog — The Rocket Design Website
**Periode:** 2026-05-30 s/d 2026-05-31  
**Dimulai dari:** perintah `/prd`

---

## [Session 2026-05-30] — Perencanaan & Implementasi

### `/prd` — Product Requirements Document

**File baru:**
- `docs/PRD.md` — PRD lengkap untuk website

**Isi PRD:**
- Problem statement: website berfungsi sebagai brosur, bukan conversion machine
- 3 target user: Decision Maker, Evaluator, Referral Checker
- Goals terukur: ≥5 leads/bulan, bounce rate <55%, Lighthouse ≥90
- 14 user stories dibagi 4 epic: Credibility, Conversion, Service Clarity, Performance
- Feature scope Phase 1 (P0) dan Phase 2–3
- Identifikasi 4 gap kritis: form tidak kirim, tidak ada testimonial, tidak ada portfolio, tidak ada analytics

---

### `/epic-design /user-story` — User Stories + Cinematic Animations

**File baru:**
- `docs/USER-STORIES.md` — 14 user stories terstruktur dari PRD
- `app/components/AnimationObserver.jsx` — client component, `IntersectionObserver` tunggal untuk semua `[data-animate]` elements
- `app/components/MetricCounter.jsx` — client component, count-up animation dengan `requestAnimationFrame`

**File diubah:**

`app/globals.css` — Ditambahkan animation system:
```
@keyframes rise { from opacity:0 translateY(24px) → to opacity:1 translateY(0) }
[data-hero="1"–"7"] — hero entrance, CSS-driven, delay 0–640ms
.js-animations [data-animate] — scroll-triggered, class .visible ditambah IntersectionObserver  
[data-delay="1"–"8"].visible — stagger delay 60–480ms per element
```

`app/layout.jsx` — Ditambahkan:
- Import `AnimationObserver`
- `<AnimationObserver />` sebelum `{children}`

`app/page.jsx` — Ditambahkan/diubah:
- Import `MetricCounter`
- `metrics` array diubah dari `["8+", label]` ke `[8, "+", label]` agar MetricCounter bisa parse nilai & suffix
- Hero: `data-hero="1"–"7"` pada setiap elemen (step indicators, badge, 3 baris h1, body text, CTAs)
- Hero h1: `<br />` diganti `<span className="block" data-hero="N">` agar tiap kata animate sendiri
- Services: `data-animate` pada header section + `data-animate data-delay="N"` pada setiap card
- About: `data-animate` pada image panel, eyebrow, h2, body text
- About metrics: `<MetricCounter value={N} suffix="+" />` mengganti teks statis
- Process: `data-animate data-delay="1"–"4"` pada setiap step card

---

### `/senior-frontend` — Frontend Quality Audit

**Temuan & perbaikan:**

`app/page.jsx`:
- `const process` → `const steps` — menghindari naming collision dengan Node.js global `process` object

`app/error.jsx` — **File baru** (branded error boundary):
- Halaman error dengan "Try again" button + email fallback
- Menggunakan `reset` prop dari Next.js App Router error boundary

`app/not-found.jsx` — **File baru** (branded 404 page):
- Halaman 404 dengan link "Back to home"

`package.json`:
- `autoprefixer`, `postcss`, `tailwindcss` dipindah dari `dependencies` ke `devDependencies`
- Build tools tidak perlu masuk runtime bundle production

---

### `/code-review` — Code Review (Correctness + A11y + Tech-Stack)

**9 findings, 7 di-fix:**

**`app/page.jsx`:**
- Form `<label>` ditambahkan `htmlFor` yang cocok dengan `id` di setiap `<input>`, `<textarea>`, `<select>` — fix WCAG 1.3.1
  - `htmlFor="contact-name"` ↔ `id="contact-name"`
  - `htmlFor="contact-email"` ↔ `id="contact-email"`
  - `htmlFor="contact-message"` ↔ `id="contact-message"`
  - `htmlFor="contact-service"` ↔ `id="contact-service"`
- Footer Privacy Policy & Terms of Service: `href="#"` → `href="mailto:hello@therocketdesign.com"` — fix dead link WCAG 2.4.4
- `data-delay={String(index + 1)}` → `data-delay={String(Math.min(index + 1, 8))}` — mencegah CSS/JS coupling break jika services > 8

**`app/components/Header.jsx`:**
- Toggle button: ditambahkan `aria-controls="mobile-nav"` — fix WCAG 4.1.2
- Mobile nav drawer: ditambahkan `id="mobile-nav"`, `role="region"`, `aria-label="Mobile navigation"`
- Mobile nav drawer: ditambahkan `onKeyDown={(e) => e.key === "Escape" && setOpen(false)}` — fix WCAG 2.1.1

**`app/components/MetricCounter.jsx`:**
- Ditambahkan state `done` yang menjadi `true` saat animasi selesai
- JSX diubah: angka animasi dibungkus `<span aria-hidden="true">` — AT tidak announce setiap frame
- Ditambahkan `<span aria-live="polite" aria-atomic="true" className="sr-only">` yang hanya berisi nilai final saat `done === true` — fix WCAG 4.1.3

**`app/error.jsx`:**
- Import `useRef`
- Ditambahkan `ref={headingRef}` + `tabIndex={-1}` pada `<h1>`
- `useEffect` memindahkan fokus ke heading saat error boundary mount — fix focus management

**`app/globals.css`:**
- `[data-animate]` → `.js-animations [data-animate]` — elemen hanya invisible jika JS sudah load dan class `.js-animations` ditambahkan; fallback tanpa JS = elemen selalu terlihat

**`app/components/AnimationObserver.jsx`:**
- Ditambahkan `document.documentElement.classList.add("js-animations")` di awal `useEffect` — class ini yang mengaktifkan CSS invisibility, jadi jika JS error sebelum effect jalan, elemen tetap visible

---

## Ringkasan File yang Berubah

| File | Status | Perubahan |
|---|---|---|
| `docs/PRD.md` | 🆕 Baru | Product Requirements Document |
| `docs/USER-STORIES.md` | 🆕 Baru | 14 user stories dari PRD |
| `docs/CHANGELOG.md` | 🆕 Baru | File ini |
| `app/components/AnimationObserver.jsx` | 🆕 Baru | IntersectionObserver untuk scroll animations |
| `app/components/MetricCounter.jsx` | 🆕 Baru | Count-up animation dengan a11y |
| `app/error.jsx` | 🆕 Baru | Branded error boundary page |
| `app/not-found.jsx` | 🆕 Baru | Branded 404 page |
| `app/layout.jsx` | ✏️ Diubah | Import AnimationObserver |
| `app/components/Header.jsx` | ✏️ Diubah | aria-controls, Escape handler, id on drawer |
| `app/globals.css` | ✏️ Diubah | Animation system (keyframes, data-hero, data-animate) |
| `app/page.jsx` | ✏️ Diubah | data-hero, data-animate, MetricCounter, form labels, steps rename |
| `package.json` | ✏️ Diubah | Build tools ke devDependencies |

---

## Gap yang Belum Dikerjakan (dari PRD)

| Gap | Priority | Keterangan |
|---|---|---|
| Contact form benar-benar kirim | P0 | Masih `action="mailto:"` — perlu Formspree atau API route |
| Testimonial section | P1 | Belum ada komponen maupun konten |
| Portfolio / Case studies | P1 | Belum ada halaman `/work` |
| Analytics (Plausible/GA4) | P1 | Belum dipasang |
| TypeScript migration | P2 | Semua file masih `.jsx` |
| ESLint config | P2 | `next lint` berjalan tanpa rules |
| Service detail pages | P2 | 8 service belum punya halaman individual |
| Privacy Policy & Terms | P3 | Footer link masih pointing ke mailto |
