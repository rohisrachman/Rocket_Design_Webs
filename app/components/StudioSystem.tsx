"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { STUDIO_METRICS, SYSTEM_LAYERS } from "../data/siteData";
import { MetricCounter } from "./MetricCounter";

const layerIcons = {
  signal: Cpu,
  narrative: Layers,
  visual: Sparkles,
  product: Compass
} as const;

export function StudioSystem() {
  const [activeLayerId, setActiveLayerId] = useState(SYSTEM_LAYERS[0].id);
  const reduceMotion = useReducedMotion();

  const activeLayer =
    SYSTEM_LAYERS.find((layer) => layer.id === activeLayerId) ?? SYSTEM_LAYERS[0];

  return (
    <section id="about" className="relative overflow-hidden border-t border-black/10 py-24">
      <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full border border-black/10" />

      <div className="section-shell relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* Left — Interactive Geometric Studio System Console (replaces personal photo) */}
        <div
          data-animate
          className="relative overflow-hidden rounded-[28px] border border-black/10 bg-rocket-ink p-6 text-white shadow-soft sm:p-8"
        >
          {/* Decorative geometric grid + orbital ring */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "32px 32px"
            }}
          />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-rocket-lime/25" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-rocket-purple/40" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-rocket-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-rocket-lime" />
                The Rocket Frame Architecture
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/40">
                4-Layer Engine
              </span>
            </div>

            {/* Interactive Layer Tabs */}
            <div
              className="mt-6 grid grid-cols-2 gap-2"
              role="tablist"
              aria-label="Studio architecture layers"
            >
              {SYSTEM_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayer.id;
                const Icon = layerIcons[layer.id as keyof typeof layerIcons] ?? Layers;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition ${
                      isSelected
                        ? "border-rocket-lime bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-rocket-lime text-rocket-ink"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-rocket-lime">
                        {layer.code.split(" // ")[0]}
                      </div>
                      <div className="truncate text-xs font-black">{layer.title}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Telemetry Detail */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-rocket-lime">
                      {activeLayer.code}
                    </span>
                    <span className="text-xs font-black text-white/70">
                      Signal {activeLayer.signalScore}%
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-2xl font-black tracking-[-0.03em]">
                    {activeLayer.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-white/60">{activeLayer.subtitle}</p>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    {activeLayer.description}
                  </p>

                  {/* Signal Strength Bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rocket-purple to-rocket-lime transition-all duration-300"
                      style={{ width: `${activeLayer.signalScore}%` }}
                    />
                  </div>

                  {/* Layer Metrics */}
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {activeLayer.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-black/30 p-3"
                      >
                        <div className="text-sm font-black text-rocket-lime">{m.value}</div>
                        <div className="mt-0.5 text-[10px] font-semibold text-white/50">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Packages Covered */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-4">
                    {activeLayer.packagesCovered.map((pkgName) => (
                      <span
                        key={pkgName}
                        className="rounded-full bg-rocket-purple/35 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white"
                      >
                        {pkgName}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-white/45">
              <span>THE ROCKET DESIGN · MULTI-DISCIPLINARY STUDIO</span>
              <a
                href="#estimator"
                className="inline-flex items-center gap-1 font-extrabold text-rocket-lime transition hover:underline"
              >
                Build Stack <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Right — Editorial Philosophy & Animated Studio Metrics */}
        <div>
          <div data-animate className="eyebrow">
            05 Philosophy &amp; System
          </div>
          <h2
            data-animate
            data-delay="1"
            className="text-balance mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl"
          >
            Data without story is just noise. Design without signal is decoration.
          </h2>
          <div
            data-animate
            data-delay="2"
            className="mt-7 space-y-5 text-base leading-8 text-rocket-muted"
          >
            <p>
              Most projects fail in the handoff between analysts, designers, and engineers.
              The Rocket Design unites all seven disciplines under one cohesive visual and
              analytical frame—so your Machine Learning models, Web &amp; Excel Dashboards,
              Pitch Decks, Brand Consulting collateral, Motion Graphic Animation, Infographics,
              and Web Development speak the exact same language.
            </p>
            <p>
              We start with the decision your audience must make, then work backward into the
              tightest architecture, cleanest visuals, and fastest production path.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 border-y border-black/10 sm:grid-cols-4">
            {STUDIO_METRICS.map((metric, i) => (
              <div
                key={`${metric.value}${metric.suffix}`}
                data-animate
                data-delay={String(i + 1)}
                className="border-b border-r border-black/10 p-5 last:border-r-0 odd:pl-0 sm:border-b-0 sm:px-5 sm:first:pl-0"
              >
                <div className="text-4xl font-black tracking-[-0.05em] text-rocket-purple">
                  <MetricCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-2 text-xs leading-5 text-rocket-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
