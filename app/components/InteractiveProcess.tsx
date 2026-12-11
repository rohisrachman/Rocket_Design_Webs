"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Flag, Timer } from "lucide-react";
import { PROCESS_PHASES } from "../data/siteData";

export function InteractiveProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activePhase = PROCESS_PHASES[activeIndex] ?? PROCESS_PHASES[0];

  return (
    <section
      id="process"
      className="technical-panel relative overflow-hidden border-t border-black/10 py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-8 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-black/10" />

      <div className="section-shell relative z-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-animate>
          <div>
            <div className="eyebrow">06 How We Work</div>
            <h2 className="text-balance mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              From raw brief to shipped impact.
            </h2>
          </div>
          <p className="max-w-xs text-sm font-semibold leading-7 text-rocket-muted">
            Four interactive stages. Clear checkpoints. Click any stage to inspect outputs and
            cadence.
          </p>
        </div>

        {/* 4-column interactive process bar */}
        <div className="mt-12 grid overflow-hidden rounded-[24px] border border-black/10 bg-white/60 backdrop-blur md:grid-cols-4">
          {PROCESS_PHASES.map((phase, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={phase.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isSelected}
                data-animate
                data-delay={String(index + 1)}
                className={`relative border-b border-black/10 p-6 text-left transition last:border-b-0 focus:outline-none focus:ring-4 focus:ring-inset focus:ring-rocket-purple/20 md:border-b-0 md:border-r md:last:border-r-0 ${
                  isSelected
                    ? "bg-rocket-ink text-white"
                    : "hover:bg-white/90 text-rocket-ink"
                }`}
              >
                <div
                  className={`text-xs font-black uppercase tracking-[0.22em] ${
                    isSelected ? "text-rocket-lime" : "text-rocket-purple"
                  }`}
                >
                  {phase.number}
                </div>
                <h3 className="mt-7 text-xl font-black tracking-[-0.03em]">{phase.title}</h3>
                <p
                  className={`mt-3 text-sm leading-7 ${
                    isSelected ? "text-white/65" : "text-rocket-muted"
                  }`}
                >
                  {phase.shortText}
                </p>
                <div
                  className={`mt-5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                    isSelected
                      ? "bg-white/10 text-rocket-lime"
                      : "bg-rocket-bg text-rocket-muted"
                  }`}
                >
                  <Timer size={11} />
                  {phase.cadence}
                </div>

                {index < PROCESS_PHASES.length - 1 && (
                  <div
                    className={`absolute right-5 top-6 hidden h-8 w-8 items-center justify-center rounded-full md:flex ${
                      isSelected
                        ? "bg-rocket-lime text-rocket-ink"
                        : "bg-rocket-lime/85 text-rocket-ink"
                    }`}
                  >
                    <ArrowRight size={16} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Strip */}
        <div className="mt-4 rounded-[24px] border border-black/10 bg-white/85 p-6 shadow-tight backdrop-blur sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.number}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="badge-purple">
                    Stage {activePhase.number} · {activePhase.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rocket-lime/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-rocket-ink">
                    <Flag size={12} /> {activePhase.checkpoint}
                  </span>
                </div>
                <p className="mt-4 text-base leading-8 text-rocket-muted">
                  {activePhase.detail}
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-rocket-bg/80 p-5">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-rocket-purple">
                  Key Stage Deliverables
                </div>
                <ul className="mt-3 space-y-2.5">
                  {activePhase.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-center gap-2.5 text-sm font-bold text-rocket-ink"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rocket-lime text-rocket-ink">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
