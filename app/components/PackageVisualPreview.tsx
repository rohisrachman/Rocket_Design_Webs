"use client";

import type { ServicePackage } from "../data/siteData";

type PackageVisualPreviewProps = {
  kind: ServicePackage["previewKind"];
  compact?: boolean;
};

export function PackageVisualPreview({ kind, compact = false }: PackageVisualPreviewProps) {
  const heightClass = compact ? "h-44" : "h-56 sm:h-64";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-black/10 bg-[#121212] p-4 text-white ${heightClass}`}
      aria-hidden="true"
    >
      {/* Subtle grid overlay inside preview */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />

      {kind === "pitch-deck" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>SLIDE 04 / 18</span>
            <span className="rounded-full bg-rocket-lime/20 px-2 py-0.5 text-rocket-lime">SERIES A STORY</span>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="h-1.5 w-12 rounded-full bg-rocket-lime" />
              <div className="mt-2.5 text-lg font-black leading-tight tracking-[-0.04em]">
                3.4x ARR<span className="text-rocket-lime">.</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-white/15" />
                <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="flex h-24 items-end gap-1.5 rounded-xl border border-white/10 bg-white/5 p-2.5">
              {[32, 48, 60, 78, 96].map((h, i) => (
                <div
                  key={h}
                  className={`flex-1 rounded-t-md ${i === 4 ? "bg-rocket-lime" : i >= 2 ? "bg-rocket-purple" : "bg-white/20"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={`h-1 rounded-full ${dot === 1 ? "w-6 bg-rocket-lime" : "w-2 bg-white/20"}`}
              />
            ))}
          </div>
        </div>
      )}

      {kind === "machine-learning" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>MODEL // XGB-V4</span>
            <span className="rounded-full bg-rocket-purple/40 px-2 py-0.5 text-white">AUC 0.94</span>
          </div>
          <svg viewBox="0 0 300 110" className="h-24 w-full">
            <line x1="16" y1="96" x2="284" y2="96" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="16" y1="14" x2="16" y2="96" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="16" y1="96" x2="284" y2="14" stroke="rgba(255,255,255,0.16)" strokeDasharray="4 4" />
            <path
              d="M16 96 C40 36 86 22 152 18 C210 15 248 14 284 14"
              fill="none"
              stroke="#BFE31D"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M16 96 C62 62 120 42 186 32 C230 25 258 20 284 18"
              fill="none"
              stroke="#6B1FC8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="96" cy="24" r="5" fill="#121212" stroke="#BFE31D" strokeWidth="3" />
            <circle cx="176" cy="34" r="4.5" fill="#121212" stroke="#6B1FC8" strokeWidth="3" />
          </svg>
          <div className="grid grid-cols-3 gap-2 text-[10px] font-bold">
            <div className="rounded-lg bg-white/5 px-2 py-1 text-rocket-lime">F1 0.91</div>
            <div className="rounded-lg bg-white/5 px-2 py-1 text-white/80">DRIFT 0.4%</div>
            <div className="rounded-lg bg-white/5 px-2 py-1 text-white/80">LIVE API</div>
          </div>
        </div>
      )}

      {kind === "dashboard-data" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>KPI COMMAND</span>
            <div className="flex gap-1">
              <span className="rounded bg-rocket-purple px-1.5 py-0.5 text-[9px] text-white">WEB</span>
              <span className="rounded bg-rocket-lime px-1.5 py-0.5 text-[9px] text-rocket-ink">XLSX</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] text-white">SQL</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "REV", val: "+28%", accent: "text-rocket-lime" },
              { label: "ROWS", val: "1.4M", accent: "text-white" },
              { label: "SYNC", val: "AUTO", accent: "text-rocket-lime" }
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/5 p-2">
                <div className="text-[9px] font-bold text-white/45">{item.label}</div>
                <div className={`mt-0.5 text-sm font-black ${item.accent}`}>{item.val}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-16 rounded-full bg-rocket-purple" />
                <span className="h-1.5 flex-1 rounded-full bg-white/10" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-24 rounded-full bg-rocket-lime" />
                <span className="h-1.5 flex-1 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="h-10 w-10 rounded-full bg-[conic-gradient(#BFE31D_0_62%,#6B1FC8_62%_100%)] p-2">
              <div className="h-full w-full rounded-full bg-[#121212]" />
            </div>
          </div>
        </div>
      )}

      {kind === "brand-consulting" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>BRAND SYSTEM</span>
            <span className="text-rocket-lime">BANNER · FLYER · COMPRO</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="flex flex-col justify-between rounded-xl bg-rocket-purple p-2.5">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-white/70">Compro</div>
              <div className="mt-4 text-xl font-black leading-none tracking-[-0.05em]">Aa</div>
              <div className="mt-2 h-1 w-8 rounded-full bg-rocket-lime" />
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-[#f3f1ec] p-2.5 text-rocket-ink">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-rocket-muted">Flyer</div>
              <div className="my-2 space-y-1">
                <div className="h-2 w-full rounded bg-rocket-ink" />
                <div className="h-1.5 w-3/4 rounded bg-black/20" />
              </div>
              <div className="h-3 w-12 rounded-full bg-[#ff4057]" />
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-2.5">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-rocket-lime">Banner</div>
              <div className="my-2 h-8 rounded-lg bg-gradient-to-r from-rocket-purple to-rocket-lime/80" />
              <div className="h-1 w-10 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-white/45">
            <span>CMYK PRINT READY</span>
            <span>RGB DIGITAL KIT</span>
          </div>
        </div>
      )}

      {kind === "web-development" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff4057]" />
              <span className="h-2 w-2 rounded-full bg-rocket-lime" />
              <span className="h-2 w-2 rounded-full bg-rocket-purple" />
            </div>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/60">
              COMPANY · PORTOFOLIO · WEDDING
            </span>
          </div>
          <div className="grid grid-cols-[1.35fr_0.65fr] gap-2.5">
            <div className="rounded-xl border border-white/10 bg-[#f3f1ec] p-3 text-rocket-ink">
              <div className="h-1.5 w-10 rounded-full bg-rocket-purple" />
              <div className="mt-2 text-sm font-black leading-tight tracking-[-0.03em]">
                Fast Custom<br />Web Builds<span className="text-rocket-purple">.</span>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <span className="h-3 w-10 rounded-full bg-rocket-purple" />
                <span className="h-3 w-8 rounded-full border border-black/15 bg-white" />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-2.5">
              <div className="text-[9px] font-bold text-rocket-lime">MOBILE</div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/25" />
                <div className="h-5 w-full rounded bg-rocket-purple/60" />
                <div className="h-2 w-2/3 rounded bg-rocket-lime/80" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-white/50">
            <span>NEXT.JS + TAILWIND</span>
            <span className="text-rocket-lime">99 LIGHTHOUSE</span>
          </div>
        </div>
      )}

      {kind === "motion-graphic" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>TIMELINE // 60 FPS</span>
            <span className="rounded-full bg-[#ff4057] px-2 py-0.5 text-white">00:45</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative flex h-20 w-full items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <div className="h-12 w-12 rounded-full border-2 border-rocket-lime/70" />
              <div className="absolute h-8 w-8 rotate-45 rounded-lg bg-rocket-purple/90 shadow-lg" />
              <div className="absolute ml-14 h-3 w-12 rounded-full bg-rocket-lime" />
              <div className="absolute -ml-14 h-2 w-10 rounded-full bg-[#ff4057]" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="relative h-2 w-full rounded-full bg-white/10">
              <div className="h-2 w-3/5 rounded-full bg-rocket-purple" />
              <span className="absolute left-[60%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-rocket-lime" />
            </div>
            <div className="flex justify-between text-[9px] font-bold text-white/40">
              <span>00:00</span>
              <span>KEYFRAME 02</span>
              <span>00:45</span>
            </div>
          </div>
        </div>
      )}

      {kind === "infographic-report" && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            <span>ANNUAL REPORT // SPREAD</span>
            <span className="text-rocket-lime">44 PAGES</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#f3f1ec] p-2.5 text-rocket-ink">
              <div className="text-[9px] font-extrabold uppercase text-rocket-purple">EXEC SUMMARY</div>
              <div className="mt-1.5 text-base font-black leading-none tracking-[-0.04em]">82%</div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-black/15" />
                <div className="h-1.5 w-4/5 rounded bg-black/10" />
                <div className="h-1.5 w-3/5 rounded bg-black/10" />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-2.5">
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 15 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 w-2 rounded-full ${
                      idx < 6 ? "bg-rocket-lime" : idx < 11 ? "bg-rocket-purple" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between text-[9px] font-bold text-white/60">
                <span>INFOGRAPHIC</span>
                <span className="text-rocket-lime">PDF + PRINT</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-white/45">
            <span>VECTOR CHARTS</span>
            <span>INTERACTIVE TOC</span>
          </div>
        </div>
      )}
    </div>
  );
}
