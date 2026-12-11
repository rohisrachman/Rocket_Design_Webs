# User Stories — The Rocket Design Website
**Dari PRD v1.0 | 2026-05-31**

---

## Epic A — Cinematic First Impression

> *Goal: Visitor yang baru masuk langsung merasakan bahwa ini bukan agency biasa — setiap gerakan punya bobot.*

---

**US-A1 — Hero yang terasa hidup**
> Sebagai pengunjung baru, saya ingin hero section terasa bergerak dan responsif saat saya scroll, supaya saya tahu ini bukan website template biasa dan saya mau terus menjelajah.

**Acceptance Criteria:**
- [ ] Headline "Data. Story. Impact." masuk ke layar dengan animasi — bukan langsung tampil diam
- [ ] Elemen dekoratif (image/card) bergerak pada kecepatan parallax berbeda dari teks
- [ ] Animasi berhenti atau disederhanakan jika `prefers-reduced-motion: reduce` aktif
- [ ] Di mobile, efek parallax dimatikan — hanya fade-in yang dipertahankan
- [ ] Hero tetap terasa impactful meski tanpa animasi (fallback static tetap bagus)

**Priority:** P0 | **Estimate:** 3 hari

---

**US-A2 — Teks masuk dengan intention**
> Sebagai pengunjung, saya ingin setiap headline muncul dengan cara yang terasa disengaja — bukan sekadar fade — supaya saya membacanya dengan perhatian penuh.

**Acceptance Criteria:**
- [ ] Headline hero muncul dengan split atau reveal animasi (per kata atau per baris)
- [ ] Subheadline dan body copy muncul setelah headline selesai (stagger, bukan bersamaan)
- [ ] CTA button muncul terakhir setelah body copy
- [ ] Timing keseluruhan entrance: selesai dalam ≤ 1.2 detik dari page load
- [ ] Tidak ada layout shift saat animasi berjalan (tidak menggunakan transform yang mempengaruhi layout)

**Priority:** P0 | **Estimate:** 2 hari

---

**US-A3 — Mobile hero tetap impactful**
> Sebagai pengguna mobile, saya ingin hero tetap terasa powerful meski tanpa efek parallax, supaya pengalaman saya tidak terasa "second class".

**Acceptance Criteria:**
- [ ] Di layar < 768px, parallax dimatikan via `pointer: coarse` detection
- [ ] Animasi entrance tetap ada di mobile — hanya parallax yang dihilangkan
- [ ] Image/visual kanan (atau bawah di mobile) tetap muncul dengan cara yang menarik
- [ ] CTA button mudah dijangkau jempol (min 48px, tidak tertutup elemen lain)
- [ ] Load time hero di mobile ≤ 3 detik pada koneksi 4G

**Priority:** P0 | **Estimate:** 1 hari

---

## Epic B — Scroll-Driven Storytelling

> *Goal: Setiap section terasa seperti chapter baru yang terbuka dengan sengaja — bukan halaman yang hanya di-scroll.*

---

**US-B1 — Service cards masuk berurutan**
> Sebagai pengunjung yang scroll ke section Services, saya ingin kartu-kartu muncul satu per satu (bukan serentak), supaya mata saya bisa mengikuti dengan nyaman dan setiap service "dihargai".

**Acceptance Criteria:**
- [ ] 8 service cards muncul dengan stagger animation (delay antar card: 60–80ms)
- [ ] Animasi baru trigger saat card masuk viewport — bukan saat page load
- [ ] Kartu yang sudah terlihat tidak re-animate jika user scroll balik ke atas
- [ ] Di mobile (1 kolom), cards masuk dari bawah satu per satu
- [ ] Di desktop (4 kolom), cards masuk baris per baris atau diagonal

**Priority:** P1 | **Estimate:** 1 hari

---

**US-B2 — Metrics about section terasa berbobot**
> Sebagai pengunjung yang melihat angka "8+", "3x", "100%", saya ingin angka-angka itu terasa seperti pernyataan tegas — bukan sekadar teks statis — supaya saya benar-benar membaca maknanya.

**Acceptance Criteria:**
- [ ] Setiap metric value (8+, 3x, 100%) muncul dengan animasi count-up atau reveal yang kuat
- [ ] Animasi hanya berjalan sekali saat metric pertama kali masuk viewport
- [ ] Label di bawah metric muncul setelah angka selesai (stagger kecil)
- [ ] Di reduced-motion mode, angka langsung tampil tanpa animasi
- [ ] Kontras warna tetap ≥ 4.5:1 selama dan setelah animasi

**Priority:** P1 | **Estimate:** 0.5 hari

---

**US-B3 — Process section terbuka berurutan**
> Sebagai pengunjung yang membaca proses kerja, saya ingin setiap langkah (Discover → Frame → Build → Launch) terungkap secara berurutan saat saya scroll, supaya saya benar-benar membaca satu per satu.

**Acceptance Criteria:**
- [ ] 4 process cards reveal dari kiri ke kanan dengan stagger (delay: 100ms antar step)
- [ ] Arrow/connector antar step muncul setelah kedua card di kanan-kirinya sudah ada
- [ ] Di mobile (1 kolom), cards reveal dari bawah satu per satu
- [ ] Animasi trigger dari IntersectionObserver, bukan scroll position hardcoded

**Priority:** P1 | **Estimate:** 0.5 hari

---

**US-B4 — About section image reveal yang kuat**
> Sebagai pengunjung yang scroll ke section About, saya ingin foto/image muncul dengan cara yang terasa cinematic — bukan langsung muncul — supaya bagian paling personal dari website ini mendapat perhatian lebih.

**Acceptance Criteria:**
- [ ] Image panel muncul dengan clip-path reveal (dari bawah, atau curtain dari kiri)
- [ ] Teks di sebelah kanan masuk setelah image sudah 50% terlihat
- [ ] Gradient caption band di foto muncul dengan fade setelah image selesai reveal
- [ ] Timing total reveal: ≤ 0.8 detik
- [ ] Di mobile, image reveal sederhana: fade + translateY(20px) → translateY(0)

**Priority:** P1 | **Estimate:** 1 hari

---

## Epic C — Konversi: Contact Form yang Berfungsi

> *Goal: Tidak ada lead yang hilang karena form tidak bekerja atau UX form yang buruk.*

---

**US-C1 — Form terkirim dengan konfirmasi**
> Sebagai calon klien yang mengisi form, saya ingin tahu pesan saya sudah terkirim supaya saya tidak menebak-nebak apakah harus mencoba lagi.

**Acceptance Criteria:**
- [ ] Submit button berubah state saat proses pengiriman: "Send Message" → spinner → "Sent ✓"
- [ ] Pesan sukses muncul di dalam form setelah submit berhasil: *"We'll be in touch within 24 hours."*
- [ ] Jika gagal kirim, muncul pesan error yang actionable: *"Sending failed. Try emailing us directly at hello@therocketdesign.com"*
- [ ] Form submission dikirim ke endpoint nyata (Formspree atau Resend API route)
- [ ] Email notifikasi diterima di hello@therocketdesign.com

**Priority:** P0 | **Estimate:** 1 hari

---

**US-C2 — Validasi field yang jelas**
> Sebagai pengunjung yang mengisi form, saya ingin tahu field mana yang belum terisi dengan benar sebelum saya submit, supaya saya tidak bingung kenapa form tidak mau jalan.

**Acceptance Criteria:**
- [ ] Validasi client-side: Name (required), Email (required + format), Message (required, min 20 karakter)
- [ ] Error state menggunakan class `text-input-error` yang sudah ada di design system
- [ ] Error message muncul di bawah field yang bermasalah — bukan alert popup
- [ ] Field yang error di-focus otomatis saat user klik submit
- [ ] Setelah field diperbaiki, error hilang segera (onChange, bukan hanya onSubmit)
- [ ] Submit button disabled selama pengiriman berlangsung

**Priority:** P0 | **Estimate:** 0.5 hari

---

**US-C3 — Form mudah dipakai di mobile**
> Sebagai calon klien yang mengisi form di HP, saya ingin pengalaman mengisi form tidak frustrasi, supaya saya tidak menyerah di tengah jalan.

**Acceptance Criteria:**
- [ ] Input type yang benar: `type="email"` untuk email (keyboard berbeda di mobile)
- [ ] Tidak ada field yang terpotong horizontal di viewport mobile
- [ ] Textarea tidak perlu pinch-zoom untuk melihat isi yang diketik
- [ ] Submit button mudah dijangkau jempol — tidak tersembunyi di bawah keyboard
- [ ] Form tidak auto-zoom saat field di-tap (font-size input ≥ 16px)

**Priority:** P0 | **Estimate:** 0.5 hari

---

## Epic D — Kredibilitas: Social Proof

> *Goal: Visitor punya cukup bukti untuk percaya sebelum mengisi form.*

---

**US-D1 — Testimonial terlihat dan meyakinkan**
> Sebagai calon klien yang sedang mengevaluasi, saya ingin membaca apa kata klien sebelumnya supaya saya punya alasan konkret untuk menghubungi The Rocket Design.

**Acceptance Criteria:**
- [ ] Minimum 3 testimonial ditampilkan di homepage
- [ ] Setiap testimonial: quote (max 2 baris tampil, "Read more" untuk panjang), nama/peran, dan industri atau foto
- [ ] Testimonial section terletak antara Services dan Contact — bukan di footer
- [ ] Jika nama klien tidak bisa dipublikasi, gunakan role + industri: *"Head of Analytics, FinTech startup"*
- [ ] Di mobile, testimonial tampil dalam carousel swipeable (1 card per swipe)

**Priority:** P1 | **Estimate:** 2 hari (termasuk komponen + konten)

---

**US-D2 — Portfolio/Case Study dapat diakses**
> Sebagai decision maker, saya ingin melihat minimal 1 contoh nyata hasil kerja supaya saya bisa bayangkan apa yang akan saya dapatkan.

**Acceptance Criteria:**
- [ ] Minimal 3 case study card di homepage atau halaman `/work`
- [ ] Setiap card: industri, service yang dikerjakan, dan 1 outcome terukur
- [ ] Minimal 1 case study punya halaman detail dengan visual before/after atau dashboard screenshot
- [ ] Jika belum ada case study publik, gunakan internal project atau dummy yang realistis dengan label "Recent work"
- [ ] Cards link ke detail page atau ke contact form dengan service pre-filled

**Priority:** P1 | **Estimate:** 3–5 hari (tergantung konten tersedia)

---

## Epic E — Performa & Aksesibilitas

---

**US-E1 — Halaman cepat dimuat**
> Sebagai semua pengunjung, saya ingin halaman siap berinteraksi dalam 3 detik di koneksi 4G, supaya saya tidak pergi sebelum konten tampil.

**Acceptance Criteria:**
- [ ] Lighthouse Performance (mobile) ≥ 90
- [ ] LCP (Largest Contentful Paint) < 2.5 detik
- [ ] Tidak ada render-blocking resources
- [ ] `next/image` digunakan dengan `sizes` prop yang tepat untuk semua gambar
- [ ] Font Inter di-serve via `next/font` (sudah ✅)
- [ ] `lucide-react` menggunakan `optimizePackageImports` (sudah ✅)

**Priority:** P0 | **Estimate:** 0.5 hari

---

**US-E2 — Dapat diakses keyboard dan screen reader**
> Sebagai pengguna yang menggunakan keyboard atau screen reader, saya ingin bisa mengakses semua konten dan fitur website tanpa hambatan.

**Acceptance Criteria:**
- [ ] Skip-to-main link ada dan berfungsi (sudah ✅)
- [ ] Tab order logis — mengikuti urutan visual kiri ke kanan, atas ke bawah
- [ ] Semua elemen interaktif punya visible focus ring yang jelas
- [ ] Form labels terhubung dengan input (`htmlFor` + `id`)
- [ ] Semua gambar punya `alt` text yang deskriptif
- [ ] Animasi dimatikan atau disederhanakan jika `prefers-reduced-motion: reduce` aktif
- [ ] Lighthouse Accessibility ≥ 95

**Priority:** P0 | **Estimate:** 1 hari

---

## Ringkasan Backlog

| ID | Story | Epic | Priority | Estimasi | Status |
|---|---|---|---|---|---|
| A1 | Hero yang terasa hidup | Cinematic | P0 | 3 hari | ❌ Todo |
| A2 | Teks masuk dengan intention | Cinematic | P0 | 2 hari | ❌ Todo |
| A3 | Mobile hero impactful | Cinematic | P0 | 1 hari | ❌ Todo |
| B1 | Service cards stagger | Scroll | P1 | 1 hari | ❌ Todo |
| B2 | Metrics count-up | Scroll | P1 | 0.5 hari | ❌ Todo |
| B3 | Process sequential reveal | Scroll | P1 | 0.5 hari | ❌ Todo |
| B4 | About image reveal | Scroll | P1 | 1 hari | ❌ Todo |
| C1 | Form terkirim + konfirmasi | Konversi | P0 | 1 hari | ❌ Todo |
| C2 | Validasi field | Konversi | P0 | 0.5 hari | ❌ Todo |
| C3 | Form mobile UX | Konversi | P0 | 0.5 hari | ❌ Todo |
| D1 | Testimonial | Kredibilitas | P1 | 2 hari | ❌ Todo |
| D2 | Portfolio/Case Study | Kredibilitas | P1 | 3–5 hari | ❌ Todo |
| E1 | Performa | Teknis | P0 | 0.5 hari | ⚠️ Partial |
| E2 | Aksesibilitas | Teknis | P0 | 1 hari | ⚠️ Partial |

**Total estimasi Phase 1 (P0):** ~9.5 hari kerja  
**Total estimasi Phase 1+2 (P0+P1):** ~18.5 hari kerja
