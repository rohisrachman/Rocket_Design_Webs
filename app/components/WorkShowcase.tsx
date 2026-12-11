"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, X } from "lucide-react";
import {
  CASE_STUDIES,
  type CaseStudy,
  type PackageCategory
} from "../data/siteData";
import { PackageVisualPreview } from "./PackageVisualPreview";

const WORK_FILTERS: ("All" | PackageCategory)[] = [
  "All",
  "Data & AI",
  "Brand & Visual",
  "Digital Product"
];

type WorkShowcaseProps = {
  onBuildSimilar: (packageTitle: string, referenceTitle: string) => void;
};

export function WorkShowcase({ onBuildSimilar }: WorkShowcaseProps) {
  const [filter, setFilter] = useState<"All" | PackageCategory>("All");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const reduceMotion = useReducedMotion();

  const items =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCase]);

  return (
    <section id="work" className="relative overflow-hidden border-t border-black/10 py-24">
      <div className="pointer-events-none absolute -right-36 top-20 h-[30rem] w-[30rem] rounded-full border border-black/10" />

      <div className="section-shell relative z-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end" data-animate>
          <div>
            <div className="eyebrow">03 Selected Work</div>
            <h2 className="text-balance mt-5 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              Proof across decks, models, dashboards, brand &amp; web.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies">
            {WORK_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] transition ${
                    active
                      ? "bg-rocket-purple text-white shadow-tight"
                      : "border border-black/10 bg-white/70 text-rocket-muted hover:border-rocket-purple/30 hover:text-rocket-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((study, index) => (
            <article
              key={study.id}
              className="group flex flex-col justify-between rounded-[24px] border border-black/10 bg-white/75 p-5 shadow-[0_12px_40px_rgba(18,18,18,0.06)] backdrop-blur transition hover:-translate-y-1 hover:border-rocket-purple/30 hover:bg-white hover:shadow-tight"
              data-animate
              data-delay={String(Math.min(index + 1, 6))}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-rocket-muted">
                    {study.code}
                  </span>
                  <span className="badge-purple !px-2.5 !py-0.5 !text-[10px]">
                    {study.packageTitle}
                  </span>
                </div>

                <PackageVisualPreview kind={study.previewKind} compact />

                <div className="mt-5 flex items-baseline justify-between gap-3 border-b border-black/10 pb-4">
                  <div>
                    <div className="text-3xl font-black tracking-[-0.05em] text-rocket-purple">
                      {study.outcomeMetric}
                    </div>
                    <div className="text-xs font-semibold text-rocket-muted">
                      {study.outcomeLabel}
                    </div>
                  </div>
                  <span className="rounded-full bg-rocket-bg px-3 py-1 text-[11px] font-bold text-rocket-ink">
                    {study.timeline}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-black leading-snug tracking-[-0.03em] text-rocket-ink">
                  {study.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-rocket-muted">{study.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                <span className="truncate text-[11px] font-extrabold uppercase tracking-[0.12em] text-rocket-muted">
                  {study.subTag}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCase(study)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-rocket-bg px-3.5 py-2 text-xs font-extrabold text-rocket-ink transition group-hover:border-rocket-purple group-hover:bg-rocket-purple group-hover:text-white"
                >
                  Inspect Case
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-black/10 bg-rocket-bg p-6 shadow-soft sm:p-8"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="eyebrow">{selectedCase.code}</span>
                    <span className="badge-lime">{selectedCase.packageTitle}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rocket-muted">
                      <Clock size={13} /> {selectedCase.timeline}
                    </span>
                  </div>
                  <h3
                    id="case-modal-title"
                    className="mt-4 text-2xl font-black tracking-[-0.04em] text-rocket-ink sm:text-3xl"
                  >
                    {selectedCase.title}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.16em] text-rocket-muted">
                    {selectedCase.clientType} · {selectedCase.subTag}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-rocket-ink transition hover:bg-rocket-ink hover:text-white"
                  aria-label="Close case study details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6">
                <PackageVisualPreview kind={selectedCase.previewKind} />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/10 bg-white/80 p-5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-rocket-purple">
                    The Challenge
                  </div>
                  <p className="mt-2 text-sm leading-7 text-rocket-muted">
                    {selectedCase.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/80 p-5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-rocket-purple">
                    The Rocket Approach
                  </div>
                  <p className="mt-2 text-sm leading-7 text-rocket-muted">
                    {selectedCase.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-5 rounded-2xl bg-rocket-ink p-5 text-white sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-rocket-lime">
                    Measured Impact
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="text-3xl font-black tracking-[-0.04em]">
                      {selectedCase.outcomeMetric}
                    </span>
                    <span className="text-sm text-white/65">{selectedCase.outcomeLabel}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onBuildSimilar(selectedCase.packageTitle, selectedCase.title);
                    setSelectedCase(null);
                  }}
                  className="dark-button shrink-0"
                >
                  Build Something Similar
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="mt-5">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-rocket-muted">
                  Shipped Deliverables
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedCase.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-rocket-ink"
                    >
                      <Check size={13} className="text-rocket-purple" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
