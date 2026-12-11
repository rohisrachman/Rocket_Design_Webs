import Image from "next/image";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import { Header } from "./components/Header";
import { RocketWorkspace } from "./components/RocketWorkspace";
import { SERVICE_PACKAGES, TICKER_ITEMS } from "./data/siteData";

function CompassDial({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute aspect-square overflow-hidden rounded-full border-[10px] border-[#c8c6c0] bg-[#111] shadow-soft ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-3 rounded-full border border-white/20" />
      <div className="absolute inset-8 rounded-full border border-rocket-lime/70" />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/20" />
      <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/20" />
      <div className="absolute left-1/2 top-1/2 h-[38%] w-3 origin-bottom -translate-x-1/2 -translate-y-full rotate-45 rounded-full bg-rocket-lime" />
      <div className="absolute left-[56%] top-[18%] text-3xl font-black text-rocket-purple">N</div>
      <div className="absolute bottom-[20%] left-[18%] text-3xl font-black text-rocket-lime">NE</div>
    </div>
  );
}

function DonutCard() {
  return (
    <div className="absolute right-4 top-[30%] hidden w-56 rounded-2xl border border-black/10 bg-white/85 p-5 shadow-tight backdrop-blur md:block xl:right-10">
      <div className="flex items-center gap-5">
        <div className="h-20 w-20 rounded-full bg-[conic-gradient(#6B1FC8_0_54%,#BFE31D_54%_100%)] p-4">
          <div className="h-full w-full rounded-full bg-white" />
        </div>
        <div className="space-y-2.5 text-sm font-bold">
          <div className="flex items-center gap-2 text-rocket-lime">
            <span className="h-0.5 w-6 bg-rocket-lime" />
            46%
          </div>
          <div className="flex items-center gap-2 text-rocket-purple">
            <span className="h-0.5 w-6 bg-rocket-purple" />
            54%
          </div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-rocket-muted">
            7 Packages
          </div>
          <div className="h-1.5 w-20 rounded-full bg-black/10" />
        </div>
      </div>
    </div>
  );
}

function DotMatrixCard() {
  return (
    <div className="absolute left-3 top-[55%] hidden w-56 rounded-2xl border border-black/10 bg-white/85 p-6 shadow-tight backdrop-blur lg:block">
      <div className="mb-3 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-rocket-muted">
        <span>Signal Grid</span>
        <span className="text-rocket-purple">ML · BI</span>
      </div>
      <div className="grid grid-cols-10 gap-2">
        {Array.from({ length: 60 }).map((_, index) => {
          const isPurple = [14, 24, 34, 44].includes(index);
          const isLime = [27, 28, 37, 38, 47, 48].includes(index);
          return (
            <span
              key={index}
              className={`h-2.5 w-2.5 rounded-full ${
                isPurple ? "bg-rocket-purple" : isLime ? "bg-rocket-lime" : "bg-black/10"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function TrendCard() {
  return (
    <div className="absolute bottom-14 right-6 hidden w-[31rem] rounded-2xl border border-black/10 bg-white/85 p-6 shadow-tight backdrop-blur xl:block">
      <svg viewBox="0 0 420 160" className="h-40 w-full" aria-hidden="true">
        <g stroke="rgba(0,0,0,0.10)" strokeDasharray="4 6">
          <line x1="20" y1="20" x2="20" y2="124" />
          <line x1="110" y1="20" x2="110" y2="124" />
          <line x1="200" y1="20" x2="200" y2="124" />
          <line x1="290" y1="20" x2="290" y2="124" />
          <line x1="380" y1="20" x2="380" y2="124" />
        </g>
        <path
          d="M18 118 C55 102 75 68 112 86 C145 100 155 64 190 72 C230 80 235 44 270 54 C308 66 325 32 382 24"
          fill="none"
          stroke="#6B1FC8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M18 130 C72 118 112 120 155 110 C215 96 258 106 295 76 C330 48 348 74 382 40"
          fill="none"
          stroke="#BFE31D"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="290" cy="54" r="9" fill="#fff" stroke="#6B1FC8" strokeWidth="4" />
        <line x1="18" y1="134" x2="390" y2="134" stroke="rgba(0,0,0,0.22)" />
      </svg>
      <div className="grid grid-cols-2 gap-5 border-t border-black/10 pt-4 text-sm font-bold">
        <div className="text-rocket-purple">▲ 12.5% signal gain</div>
        <div className="text-rocket-lime">▲ 8.7% action lift</div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-24">
      <CompassDial className="-right-28 top-16 w-72 sm:w-96 lg:-right-20 lg:w-[28rem]" />
      <CompassDial className="-bottom-36 -left-32 w-80 sm:w-[28rem]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[72vw] max-h-[920px] min-h-[520px] w-[72vw] min-w-[520px] max-w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10" />
      <div className="pointer-events-none absolute left-[18%] top-28 hidden h-[74%] w-px bg-black/10 md:block" />
      <div className="pointer-events-none absolute right-[18%] top-28 hidden h-[74%] w-px bg-black/10 md:block" />
      <div className="pointer-events-none absolute left-0 top-[46%] h-px w-full bg-black/10" />

      <DonutCard />
      <DotMatrixCard />
      <TrendCard />

      <div className="section-shell relative z-10 flex min-h-[calc(100vh-6rem)] items-center py-12">
        <div className="mx-auto w-full max-w-4xl lg:mx-0 lg:ml-[18%]">
          <div
            data-hero="1"
            className="mb-10 flex items-center justify-center gap-8 text-sm font-bold lg:justify-start"
          >
            {["01", "02", "03", "04"].map((item, index) => (
              <div
                key={item}
                className={index === 3 ? "text-rocket-purple" : "text-rocket-ink"}
              >
                {item}
                <span className="mx-auto mt-2 block h-1.5 w-1.5 rounded-full bg-current" />
              </div>
            ))}
          </div>

          <div
            data-hero="2"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4057] px-5 py-2 text-lg font-black tracking-[-0.03em] text-rocket-ink shadow-tight"
          >
            the rocket frame
          </div>

          <h1 className="mt-5 text-[clamp(4rem,13vw,10.5rem)] font-black leading-[0.78] tracking-[-0.075em] text-rocket-ink">
            <span className="block" data-hero="3">
              Data<span className="text-rocket-purple">.</span>
            </span>
            <span className="block" data-hero="4">
              Story<span className="text-rocket-purple">.</span>
            </span>
            <span className="block" data-hero="5">
              Impact<span className="text-rocket-purple">.</span>
            </span>
          </h1>

          <div
            data-hero="6"
            className="mt-7 max-w-xl space-y-4 text-base font-medium leading-7 text-rocket-muted sm:text-lg"
          >
            <p>
              We unite Pitch Decks, Machine Learning, Web &amp; Excel Dashboards, Data Analysis,
              Brand Consulting, Motion Graphic Animation, Infographics, and custom Web Development
              under one sharp creative and analytical frame.
            </p>
            <p className="font-bold text-rocket-ink">
              The Rocket Design builds the signal, the narrative, and the digital product behind
              every high-stakes move.
            </p>
          </div>

          <div data-hero="7" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#services" className="button-primary">
              Explore 7 Packages
              <ArrowRight size={17} />
            </a>
            <a href="#estimator" className="button-secondary">
              Build Custom Scope
              <Sparkles size={16} className="text-rocket-purple" />
            </a>
            <a href="#work" className="button-secondary">
              View Work
              <ChevronRight size={17} />
            </a>
          </div>

          {/* Quick telemetry pills */}
          <div
            data-hero="7"
            className="mt-8 flex flex-wrap items-center gap-2.5 text-xs font-bold text-rocket-muted"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 text-rocket-ink backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-rocket-lime" />7 Core Service Packages
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 text-rocket-ink backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-rocket-purple" />
              Data · AI · Brand · Motion · Web
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 text-rocket-ink backdrop-blur">
              Interactive Scope Blueprint
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapabilitiesTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className="overflow-hidden border-t border-black/10 bg-rocket-ink py-4 text-white"
      aria-label="Service capabilities ticker"
    >
      <div className="marquee-track items-center gap-6 px-4">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-6">
            <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.22em] text-white/85">
              {label}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rocket-lime" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

const footerNavigation = {
  Explore: [
    { label: "Service Packages", href: "#services" },
    { label: "Selected Work", href: "#work" },
    { label: "Scope Builder", href: "#estimator" },
    { label: "Studio System", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" }
  ],
  Connect: [
    { label: "hello@therocketdesign.com", href: "mailto:hello@therocketdesign.com" },
    { label: "Start a Project Brief", href: "#contact" },
    { label: "Response SLA: < 24 Hours", href: "#contact" }
  ]
} as const;

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0d0d] text-white">
      <div className="section-shell grid gap-10 py-14 sm:grid-cols-[1.2fr_auto_auto_auto] sm:gap-14">
        <div>
          <Image
            src="/assets/logo.png"
            width={100}
            height={108}
            alt="The Rocket Design"
            className="h-10 w-auto brightness-0 invert opacity-70"
          />
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/40">
            Data, Story, Impact. A multidisciplinary agency uniting Data &amp; ML, Pitch Decks,
            Dashboards, Brand Consulting, Motion Graphic Animation, Infographics, and custom Web
            Development.
          </p>
        </div>

        <div>
          <div className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white/40">
            Packages
          </div>
          <ul className="space-y-2.5">
            {SERVICE_PACKAGES.map((pkg) => (
              <li key={pkg.id}>
                <a
                  href={`#${pkg.id}`}
                  className="text-sm text-white/45 transition hover:text-rocket-lime"
                >
                  {pkg.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {Object.entries(footerNavigation).map(([heading, links]) => (
          <div key={heading}>
            <div className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white/40">
              {heading}
            </div>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/45 transition hover:text-white/80"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/5 bg-[#080808] py-4">
        <div className="section-shell flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/25">© 2026 The Rocket Design. All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs text-white/25">
            <a
              href="mailto:hello@therocketdesign.com"
              className="transition hover:text-white/50"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:hello@therocketdesign.com"
              className="transition hover:text-white/50"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Header />
      <Hero />
      <CapabilitiesTicker />
      <RocketWorkspace />
      <Footer />
    </main>
  );
}
