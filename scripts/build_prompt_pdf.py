from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    ListFlowable,
    ListItem,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


OUTPUT = "docs/panduan-prompt-dan-pengembangan-website.pdf"


def p(text, style):
    return Paragraph(text, style)


def bullets(items, styles):
    return ListFlowable(
        [ListItem(p(item, styles["Body"]), leftIndent=8) for item in items],
        bulletType="bullet",
        leftIndent=14,
        bulletFontName="Helvetica",
        bulletFontSize=8,
    )


def numbered(items, styles):
    return ListFlowable(
        [ListItem(p(item, styles["Body"]), leftIndent=8) for item in items],
        bulletType="1",
        leftIndent=16,
    )


def code_block(text, styles):
    return Table(
        [[p(text.replace("\n", "<br/>"), styles["Code"])]],
        colWidths=[170 * mm],
        style=[
            ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#ffffff")),
            ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#d7d2c8")),
            ("LEFTPADDING", (0, 0), (-1, -1), 9),
            ("RIGHTPADDING", (0, 0), (-1, -1), 9),
            ("TOPPADDING", (0, 0), (-1, -1), 8),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
        ],
    )


def section(story, title, styles):
    story.append(Spacer(1, 9))
    story.append(p(title, styles["H2"]))
    story.append(Spacer(1, 4))


def make_table(rows, widths, styles):
    data = [[p(str(cell), styles["TableHeader"]) for cell in rows[0]]]
    for row in rows[1:]:
        data.append([p(str(cell), styles["TableCell"]) for cell in row])
    table = Table(data, colWidths=widths, repeatRows=1)
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dff06d")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#141414")),
                ("GRID", (0, 0), (-1, -1), 0.45, colors.HexColor("#d7d2c8")),
                ("BACKGROUND", (0, 1), (-1, -1), colors.HexColor("#fffdf8")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    return table


def build():
    base = getSampleStyleSheet()
    styles = {
        "Title": ParagraphStyle(
            "Title",
            parent=base["Title"],
            fontName="Helvetica-Bold",
            fontSize=38,
            leading=39,
            alignment=TA_LEFT,
            textColor=colors.HexColor("#141414"),
            spaceAfter=16,
        ),
        "Subtitle": ParagraphStyle(
            "Subtitle",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=12,
            leading=18,
            textColor=colors.HexColor("#5f5b55"),
        ),
        "Label": ParagraphStyle(
            "Label",
            parent=base["BodyText"],
            fontName="Helvetica-Bold",
            fontSize=8,
            leading=10,
            textColor=colors.HexColor("#6b1fc8"),
            uppercase=True,
        ),
        "H2": ParagraphStyle(
            "H2",
            parent=base["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=19,
            leading=22,
            textColor=colors.HexColor("#141414"),
            spaceBefore=8,
            spaceAfter=6,
        ),
        "H3": ParagraphStyle(
            "H3",
            parent=base["Heading3"],
            fontName="Helvetica-Bold",
            fontSize=12.5,
            leading=15,
            textColor=colors.HexColor("#141414"),
            spaceBefore=8,
            spaceAfter=4,
        ),
        "Body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=9.7,
            leading=14,
            textColor=colors.HexColor("#272727"),
            spaceAfter=6,
        ),
        "Small": ParagraphStyle(
            "Small",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=8,
            leading=11,
            textColor=colors.HexColor("#6b655f"),
        ),
        "Code": ParagraphStyle(
            "Code",
            parent=base["Code"],
            fontName="Courier",
            fontSize=7.6,
            leading=10.4,
            textColor=colors.HexColor("#22152e"),
        ),
        "TableHeader": ParagraphStyle(
            "TableHeader",
            parent=base["BodyText"],
            fontName="Helvetica-Bold",
            fontSize=8,
            leading=10,
            textColor=colors.HexColor("#141414"),
        ),
        "TableCell": ParagraphStyle(
            "TableCell",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=7.4,
            leading=9.4,
            textColor=colors.HexColor("#242424"),
        ),
    }

    doc = SimpleDocTemplate(
        OUTPUT,
        pagesize=A4,
        rightMargin=16 * mm,
        leftMargin=16 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title="Panduan Prompt dan Pengembangan Website The Rocket Design",
        author="The Rocket Design",
    )

    story = []
    story.append(p("THE ROCKET DESIGN", styles["Label"]))
    story.append(Spacer(1, 78))
    story.append(p("Panduan Prompt dan Pengembangan Website.", styles["Title"]))
    story.append(
        p(
            "Dokumen kerja untuk menulis prompt yang lebih presisi saat mengembangkan website berbasis Next.js, React, dan Tailwind CSS.",
            styles["Subtitle"],
        )
    )
    story.append(Spacer(1, 8))
    story.append(p("Versi: 27 Mei 2026", styles["Small"]))
    story.append(PageBreak())

    section(story, "1. Cara Berpikir Saat Prompting", styles)
    story.append(
        p(
            "Prompt yang baik tidak hanya menyebut 'buat lebih bagus'. Prompt harus menjelaskan tujuan bisnis, target pengguna, struktur halaman, gaya visual, prioritas konten, batasan teknis, dan kriteria keberhasilan.",
            styles["Body"],
        )
    )
    story.append(
        code_block(
            "Formula singkat:\n"
            "konteks + tujuan + target user + perubahan spesifik + batasan teknis + output yang diharapkan + cara validasi\n\n"
            "Contoh:\n"
            "Saya sedang membangun website agency data-design bernama The Rocket Design.\n"
            "Target user: founder, analis, NGO, dan enterprise team yang butuh dashboard, deck, ML, dan data storytelling.\n"
            "Tolong desain ulang section Services agar terasa seperti technical editorial poster: grid, nomor layanan, ikon data, hover state halus.\n"
            "Gunakan Next.js App Router, React component, Tailwind utility, tanpa library UI baru.\n"
            "Pastikan mobile 360px tetap rapi dan build Next.js berhasil.",
            styles,
        )
    )

    section(story, "2. Istilah Teknis Website yang Berguna untuk Prompt", styles)
    terms = [
        ["Istilah", "Makna Praktis", "Cara Memakai di Prompt"],
        ["Information Architecture", "Susunan informasi, section, halaman, dan alur baca.", "Audit information architecture agar user cepat memahami layanan utama."],
        ["Visual Hierarchy", "Prioritas visual melalui ukuran, jarak, warna, dan kontras.", "Perkuat visual hierarchy hero agar headline, subcopy, dan CTA terbaca berurutan."],
        ["Above the Fold", "Area yang terlihat sebelum user scroll.", "Pastikan value proposition terlihat jelas above the fold di desktop dan mobile."],
        ["CTA", "Call to Action, tombol atau aksi utama.", "Buat CTA primer untuk Start a Project dan CTA sekunder untuk Explore Services."],
        ["Conversion Path", "Jalur user dari memahami produk sampai menghubungi bisnis.", "Rancang conversion path dari hero ke services, proof, process, lalu contact."],
        ["Responsive Layout", "Layout adaptif di mobile, tablet, dan desktop.", "Gunakan grid 1 kolom mobile, 2 kolom tablet, 4 kolom desktop."],
        ["Breakpoint", "Titik perubahan layout seperti sm, md, lg.", "Atur service card menjadi 1 kolom sebelum md dan 4 kolom di lg."],
        ["Design Token", "Nilai desain konsisten: warna, spacing, radius, shadow, font.", "Gunakan token warna purple #6B1FC8 dan lime #BFE31D secara konsisten."],
        ["Componentization", "Memecah UI menjadi komponen reusable.", "Pecah page menjadi Header, Hero, Services, Process, Contact, Footer."],
        ["Props", "Data yang dikirim ke komponen React.", "Buat ServiceCard menerima props icon, title, description, dan index."],
        ["State", "Data interaktif di komponen, misalnya menu mobile terbuka atau tertutup.", "Gunakan state untuk toggle mobile navigation."],
        ["Accessibility / a11y", "Kemudahan akses untuk keyboard, screen reader, dan kontras visual.", "Pastikan tombol punya aria-label, focus ring, dan kontras teks cukup."],
        ["SEO Metadata", "Title, description, Open Graph, dan struktur heading.", "Tambahkan metadata SEO untuk jasa data visualization dan dashboard."],
        ["Performance Budget", "Batas ukuran JS, gambar, dan waktu load.", "Optimalkan gambar hero, gunakan Next/Image, dan hindari dependency UI berat."],
        ["Static Generation", "Halaman dirender saat build, cepat untuk landing page.", "Pertahankan homepage sebagai static page jika belum butuh data dinamis."],
        ["Content Model", "Struktur data untuk layanan, proses, testimonial.", "Buat array data untuk services agar mudah diedit tanpa mengulang markup."],
        ["Microcopy", "Teks kecil di tombol, label, badge, dan instruksi.", "Perbaiki microcopy agar profesional, ringkas, dan spesifik."],
        ["Motion Design", "Animasi transisi, reveal, hover, dan scroll behavior.", "Tambahkan motion ringan untuk chart cards tanpa mengganggu performa."],
        ["Design QA", "Pengecekan visual akhir: overlap, spacing, responsive, warna.", "Lakukan design QA untuk viewport 360, 768, 1440 px."],
    ]
    story.append(make_table(terms, [43 * mm, 61 * mm, 66 * mm], styles))

    section(story, "3. Bahasa Visual yang Cocok untuk Website Ini", styles)
    story.append(p("<b>Arah desain:</b>", styles["Body"]))
    story.append(
        bullets(
            [
                "Editorial technical poster dengan grid, compass, radar rings, dan measurement marks.",
                "Tipografi besar, tebal, dan percaya diri.",
                "Aksen ungu dan lime sebagai sinyal data, insight, dan aksi.",
                "Card data floating untuk menunjukkan analytics, dashboard, dan visualization.",
                "Background off-white agar terasa premium, bersih, dan fokus.",
            ],
            styles,
        )
    )
    story.append(p("<b>Yang perlu dihindari:</b>", styles["Body"]))
    story.append(
        bullets(
            [
                "Hero seperti template SaaS generik.",
                "Stock photo gelap yang tidak menjelaskan layanan.",
                "Gradient dekoratif tanpa fungsi.",
                "Copywriting terlalu abstrak dan tidak menjual layanan nyata.",
                "Gambar referensi dipakai sebagai tempelan tanpa integrasi ke desain halaman.",
            ],
            styles,
        )
    )

    section(story, "4. Template Prompt Siap Pakai", styles)
    story.append(p("Prompt untuk desain section", styles["H3"]))
    story.append(
        code_block(
            "Tolong redesign section [nama section] untuk website The Rocket Design.\n"
            "Tujuan section: [jelaskan tujuan bisnis].\n"
            "Target user: founder, analyst, NGO, dan enterprise team.\n"
            "Gaya visual: technical editorial poster, grid system, compass/radar geometry, purple-lime accents, premium data studio.\n"
            "Teknis: Next.js App Router, React component, Tailwind CSS, tanpa dependency UI baru.\n"
            "Responsif: mobile 360px, tablet 768px, desktop 1440px.\n"
            "Kriteria selesai: tidak ada overlap, CTA jelas, build berhasil, dan struktur komponen mudah diedit.",
            styles,
        )
    )
    story.append(p("Prompt untuk copywriting", styles["H3"]))
    story.append(
        code_block(
            "Tolong rewrite copy website The Rocket Design agar lebih jelas dan conversion-focused.\n"
            "Tone: profesional, tajam, percaya diri, tidak terlalu marketing.\n"
            "Audience: pemilik bisnis, analis data, NGO, enterprise decision maker.\n"
            "Fokus layanan: data processing, visualization, storytelling, pitch deck, ML, dashboard, web app, brand consultancy.\n"
            "Output: headline, subheadline, CTA, microcopy, dan 3 variasi alternatif.\n"
            "Batasan: jangan terlalu abstrak, sebutkan manfaat bisnis yang konkret.",
            styles,
        )
    )
    story.append(p("Prompt untuk audit UI/UX", styles["H3"]))
    story.append(
        code_block(
            "Audit UI/UX homepage ini dari perspektif conversion, readability, responsive design, dan accessibility.\n"
            "Cari masalah pada visual hierarchy, spacing, CTA, mobile navigation, section order, dan copy clarity.\n"
            "Berikan findings dengan prioritas: high, medium, low.\n"
            "Setelah itu berikan patch kode untuk memperbaiki masalah paling penting.",
            styles,
        )
    )

    section(story, "5. Saran Struktur Website", styles)
    story.append(
        numbered(
            [
                "<b>Hero:</b> value proposition Data. Story. Impact. dengan CTA primer.",
                "<b>Services:</b> 8 layanan utama, masing-masing dengan manfaat praktis.",
                "<b>Proof / Outcomes:</b> metrik, studi kasus singkat, atau before-after data.",
                "<b>Process:</b> Discover, Frame, Build, Launch.",
                "<b>Work Samples:</b> preview dashboard, infografis, deck, dan web app.",
                "<b>About / Founder:</b> profil singkat, positioning, dan cara kerja.",
                "<b>FAQ:</b> timeline, harga awal, jenis data, revisi, dan deliverables.",
                "<b>Contact:</b> form singkat, email, dan CTA untuk konsultasi.",
            ],
            styles,
        )
    )

    section(story, "6. Saran Struktur Folder Kode", styles)
    story.append(
        code_block(
            "app/\n"
            "  layout.jsx\n"
            "  page.jsx\n"
            "  globals.css\n"
            "components/\n"
            "  Header.jsx\n"
            "  Hero.jsx\n"
            "  Services.jsx\n"
            "  Process.jsx\n"
            "  WorkSamples.jsx\n"
            "  Contact.jsx\n"
            "  Footer.jsx\n"
            "data/\n"
            "  services.js\n"
            "  process.js\n"
            "  testimonials.js\n"
            "public/\n"
            "  assets/\n"
            "    logo.png\n"
            "    profile.png\n"
            "    case-study-dashboard.png",
            styles,
        )
    )
    story.append(
        p(
            "Untuk saat ini, satu file app/page.jsx masih bisa diterima karena websitenya kecil. Jika section mulai banyak, pindahkan komponen ke folder components/ dan data konten ke folder data/.",
            styles["Body"],
        )
    )

    section(story, "7. Fitur yang Disarankan", styles)
    features = [
        ["Fitur", "Manfaat", "Prioritas"],
        ["Portfolio / Work Samples", "Membuktikan kualitas desain, dashboard, deck, dan data product.", "Tinggi"],
        ["Case Study Page", "Menjelaskan masalah, proses, solusi, dan hasil proyek.", "Tinggi"],
        ["Contact Form", "Mengurangi friksi dibanding hanya mailto link.", "Tinggi"],
        ["Service Detail Pages", "SEO lebih kuat untuk tiap layanan: dashboard, ML, pitch deck, dll.", "Menengah"],
        ["FAQ Section", "Menjawab keberatan umum sebelum user menghubungi.", "Menengah"],
        ["Animated Data Cards", "Memberi rasa interaktif tanpa membuat website berat.", "Menengah"],
        ["Blog / Insight", "Membangun authority di data storytelling dan dashboard design.", "Rendah-Menengah"],
        ["Analytics Tracking", "Mengukur klik CTA, scroll depth, dan conversion.", "Tinggi setelah launch"],
    ]
    story.append(make_table(features, [48 * mm, 84 * mm, 38 * mm], styles))

    section(story, "8. Roadmap Pengembangan", styles)
    story.append(p("Fase 1: Fondasi Landing Page", styles["H3"]))
    story.append(
        bullets(
            [
                "Rapikan komponen dan data konten.",
                "Finalisasi copywriting layanan dan CTA.",
                "Pastikan responsive design rapi di mobile.",
                "Tambahkan metadata SEO dan Open Graph image.",
            ],
            styles,
        )
    )
    story.append(p("Fase 2: Kredibilitas dan Konversi", styles["H3"]))
    story.append(
        bullets(
            [
                "Tambahkan portfolio dan 2-3 case study.",
                "Bangun contact form dengan validasi.",
                "Tambahkan FAQ dan testimonial.",
                "Pasang analytics untuk event CTA.",
            ],
            styles,
        )
    )
    story.append(p("Fase 3: Scale Content dan SEO", styles["H3"]))
    story.append(
        bullets(
            [
                "Buat halaman detail untuk tiap service.",
                "Buat blog/insight untuk data storytelling, dashboard, dan ML product.",
                "Optimasi image, sitemap, robots.txt, dan schema markup.",
                "Pertimbangkan CMS ringan jika konten sering berubah.",
            ],
            styles,
        )
    )

    section(story, "9. Checklist Sebelum Publish", styles)
    story.append(
        bullets(
            [
                "npm run build berhasil tanpa error.",
                "Homepage rapi di 360px, 768px, 1024px, dan 1440px.",
                "Semua CTA mengarah ke email atau form yang benar.",
                "Logo punya alt text yang tepat.",
                "Heading hanya satu h1 utama.",
                "Kontras tombol dan teks aman dibaca.",
                "Gambar memakai next/image jika relevan.",
                "Metadata title dan description sudah spesifik.",
                "Tidak ada aset referensi yang tidak sengaja tampil di UI.",
            ],
            styles,
        )
    )

    section(story, "10. Prompt Master untuk Iterasi Berikutnya", styles)
    story.append(
        code_block(
            "Saya sedang mengembangkan website The Rocket Design, agency yang menggabungkan data processing, data visualization, storytelling, pitch deck, machine learning, dashboard, web app, dan brand consultancy.\n"
            "Tech stack: Next.js App Router, React, Tailwind CSS, lucide-react, static landing page.\n"
            "Visual direction: technical editorial poster, grid system, compass/radar geometry, data cards, bold typography, purple #6B1FC8, lime #BFE31D, off-white background.\n"
            "Tolong [tugas spesifik].\n"
            "Jaga agar desain profesional, responsive, tidak generic SaaS, tidak memakai gambar referensi sebagai tempelan, dan build Next.js tetap berhasil.\n"
            "Setelah implementasi, jalankan npm run build dan jelaskan file yang berubah.",
            styles,
        )
    )

    story.append(Spacer(1, 16))
    story.append(
        p(
            "Dokumen ini dibuat sebagai panduan internal untuk membantu prompting, desain, dan pengembangan website The Rocket Design secara lebih presisi.",
            styles["Small"],
        )
    )

    doc.build(story)


if __name__ == "__main__":
    build()
