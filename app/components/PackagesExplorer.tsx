"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Clock,
  Code2,
  FileBarChart2,
  FileSpreadsheet,
  Film,
  Layers,
  Palette,
  Plus,
  Sparkles
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  SERVICE_PACKAGES,
  type PackageCategory,
  type ServicePackage
} from "../data/siteData";
import { PackageVisualPreview } from "./PackageVisualPreview";

const packageIcons: Record<string, LucideIcon> = {
  "pitch-deck": FileBarChart2,
  "machine-learning": Bot,
  "dashboard-data-management": BarChart3,
  "brand-consulting": Palette,
  "web-development": Code2,
  "motion-graphic-animation": Film,
  "infographic-report": FileSpreadsheet
};

const CATEGORIES: ("All" | PackageCategory)[] = [
  "All",
  "Data & AI",
  "Brand & Visual",
  "Digital Product"
];

type PackagesExplorerProps = {
  selectedScopeIds: string[];
  onToggleScope: (pkgId: string, subId?: string) => void;
  onRequestPackage: (pkgTitle: string, subTitle?: string) => void;
};

export function PackagesExplorer({
  selectedScopeIds,
  onToggleScope,
  onRequestPackage
}: PackagesExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | PackageCategory>("All");
  const [activePackageId, setActivePackageId] = useState<string>(SERVICE_PACKAGES[2].id);
  const [activeSubIndex, setActiveSubIndex] = useState<number>(0);
  const reduceMotion = useReducedMotion();

  const filteredPackages =
    activeCategory === "All"
      ? SERVICE_PACKAGES
      : SERVICE_PACKAGES.filter((pkg) => pkg.category === activeCategory);

  const activePackage: ServicePackage =
    SERVICE_PACKAGES.find((pkg) => pkg.id === activePackageId) ?? SERVICE_PACKAGES[0];

  const activeSub = activePackage.subPackages[activeSubIndex] ?? activePackage.subPackages[0];
  const isInScope = selectedScopeIds.includes(activePackage.id);

  const handleSelectPackage = (pkg: ServicePackage) => {
    setActivePackageId(pkg.id);
    setActiveSubIndex(0);
  };

  return (
    <section
      id="services"
      className="technical-panel relative overflow-hidden border-t border-black/10 py-24"
    >
      <div className="pointer-events-none absolute -right-28 top-8 h-96 w-96 rounded-full border border-black/10" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full border border-black/10" />

      <div className="section-shell relative z-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end" data-animate>
          <div>
            <div className="eyebrow">02 Service Packages</div>
            <h2 className="text-balance mt-5 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              Seven specialized packages engineered to move decisions.
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="text-sm leading-7 text-rocket-muted">
              From executive pitch narratives and predictive ML models to automated dashboards,
              brand collateral, motion reels, and custom web builds—inspect any package below to
              explore sub-packages and deliverables.
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter service packages by discipline"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count =
                  category === "All"
                    ? SERVICE_PACKAGES.length
                    : SERVICE_PACKAGES.filter((p) => p.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategory(category);
                      const nextList =
                        category === "All"
                          ? SERVICE_PACKAGES
                          : SERVICE_PACKAGES.filter((p) => p.category === category);
                      if (!nextList.some((p) => p.id === activePackageId) && nextList[0]) {
                        setActivePackageId(nextList[0].id);
                        setActiveSubIndex(0);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] transition ${
                      isSelected
                        ? "bg-rocket-ink text-white shadow-tight"
                        : "border border-black/10 bg-white/70 text-rocket-muted hover:border-rocket-purple/30 hover:text-rocket-ink"
                    }`}
                  >
                    {category}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isSelected
                          ? "bg-rocket-lime text-rocket-ink"
                          : "bg-black/5 text-rocket-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive 7-Package Grid */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPackages.map((pkg, index) => {
            const Icon = packageIcons[pkg.id] ?? Layers;
            const isSelected = pkg.id === activePackage.id;
            const inBuilder = selectedScopeIds.includes(pkg.id);

            return (
              <article
                key={pkg.id}
                id={pkg.id}
                onClick={() => handleSelectPackage(pkg)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectPackage(pkg);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-5 transition duration-200 focus:outline-none focus:ring-4 focus:ring-rocket-purple/20 ${
                  isSelected
                    ? "border-rocket-purple bg-white shadow-tight ring-2 ring-rocket-purple/15"
                    : "border-black/10 bg-white/75 shadow-[0_12px_40px_rgba(18,18,18,0.06)] backdrop-blur hover:-translate-y-1 hover:border-rocket-purple/30 hover:bg-white hover:shadow-tight"
                }`}
                data-animate
                data-delay={String(Math.min(index + 1, 8))}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        isSelected
                          ? "bg-rocket-purple text-white"
                          : "bg-rocket-purple/10 text-rocket-purple group-hover:bg-rocket-purple group-hover:text-white"
                      }`}
                    >
                      <Icon size={21} />
                    </div>
                    <div className="flex items-center gap-2">
                      {inBuilder && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rocket-lime px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-rocket-ink">
                          <Check size={11} /> In Scope
                        </span>
                      )}
                      <span className="text-xs font-black text-black/25">{pkg.number}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="badge-purple !px-2.5 !py-0.5 !text-[10px]">{pkg.category}</span>
                    {pkg.featuredBadge && (
                      <span className="badge-lime !px-2.5 !py-0.5 !text-[10px]">
                        {pkg.featuredBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-black tracking-[-0.02em] text-rocket-ink">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-rocket-muted">{pkg.tagline}</p>
                </div>

                {/* Sub-package pills */}
                <div className="mt-5 border-t border-black/10 pt-4">
                  <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-rocket-muted">
                    Includes / Tracks
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.subPackages.map((sub) => (
                      <span
                        key={sub.id}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                          isSelected
                            ? "bg-rocket-ink text-white"
                            : "bg-rocket-bg text-rocket-ink/80 group-hover:bg-rocket-purple/10 group-hover:text-rocket-purple"
                        }`}
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}

          {/* 8th Card Slot on 4-col grid when viewing All: Custom Bundle CTA Card */}
          {activeCategory === "All" && (
            <div
              className="flex flex-col justify-between rounded-2xl border border-black/10 bg-rocket-ink p-5 text-white shadow-tight"
              data-animate
              data-delay="8"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rocket-lime text-rocket-ink">
                    <Sparkles size={21} />
                  </div>
                  <span className="text-xs font-black text-white/25">08</span>
                </div>
                <span className="mt-5 inline-flex rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-rocket-lime">
                  Custom Bundle
                </span>
                <h3 className="mt-3 text-lg font-black tracking-[-0.02em]">
                  Need a Multi-Package System?
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Combine Pitch Deck + Motion Graphic + Web Development or full Data &amp; ML
                  suites in our interactive Scope Builder.
                </p>
              </div>
              <a href="#estimator" className="dark-button mt-6 w-full justify-center">
                Open Scope Builder
                <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>

        {/* Interactive Package Detail Spotlight Panel */}
        <div className="mt-8 rounded-[28px] border border-black/10 bg-white/90 p-6 shadow-soft backdrop-blur sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePackage.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:items-start"
            >
              {/* Left Column: Live Visual Mockup + Stack + Roles */}
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">
                    Package {activePackage.number} Spotlight
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-rocket-bg px-3 py-1 text-xs font-bold text-rocket-ink">
                    <Clock size={13} className="text-rocket-purple" />
                    {activePackage.timelineWeeks[0]}–{activePackage.timelineWeeks[1]} Weeks
                  </span>
                </div>

                <PackageVisualPreview kind={activePackage.previewKind} />

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-black/10 bg-rocket-bg/70 p-4">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-rocket-muted">
                      Tools &amp; Stack
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activePackage.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-bold text-rocket-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-rocket-bg/70 p-4">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-rocket-muted">
                      Assigned Squad
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activePackage.roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full bg-rocket-purple/10 px-2.5 py-1 text-[11px] font-bold text-rocket-purple"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Sub-package Interactive Switcher + Deliverables + CTAs */}
              <div>
                <h3 className="text-3xl font-black tracking-[-0.04em] text-rocket-ink sm:text-4xl">
                  {activePackage.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-rocket-muted">
                  {activePackage.summary}
                </p>

                {/* Sub-package Tabs */}
                <div className="mt-6">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-rocket-muted">
                    Select Sub-Package / Track ({activePackage.subPackages.length})
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activePackage.subPackages.map((sub, idx) => {
                      const active = idx === activeSubIndex;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setActiveSubIndex(idx)}
                          className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                            active
                              ? "bg-rocket-purple text-white shadow-tight"
                              : "border border-black/10 bg-rocket-bg text-rocket-ink hover:border-rocket-purple/30"
                          }`}
                        >
                          {sub.name}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Sub-package Details Card */}
                  {activeSub && (
                    <div className="mt-4 rounded-2xl border border-rocket-purple/20 bg-rocket-bg/70 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-base font-black tracking-[-0.02em] text-rocket-ink">
                          {activeSub.name}
                        </div>
                        <span className="badge-lime">{activeSub.timeline}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-rocket-muted">
                        {activeSub.summary}
                      </p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                        {activeSub.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 text-xs font-bold text-rocket-ink"
                          >
                            <Check size={14} className="mt-0.5 shrink-0 text-rocket-purple" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Core Package Deliverables */}
                <div className="mt-6">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-rocket-muted">
                    Core Package Deliverables
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activePackage.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-semibold text-rocket-ink"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rocket-lime text-rocket-ink">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onRequestPackage(activePackage.title, activeSub?.name)}
                    className="button-primary"
                  >
                    Request {activeSub ? activeSub.name : activePackage.title}
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleScope(activePackage.id, activeSub?.id)}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-bold transition ${
                      isInScope
                        ? "border-rocket-ink bg-rocket-lime text-rocket-ink"
                        : "border-black/10 bg-white text-rocket-ink hover:border-rocket-purple/30"
                    }`}
                  >
                    {isInScope ? (
                      <>
                        <Check size={16} /> Added to Scope Builder
                      </>
                    ) : (
                      <>
                        <Plus size={16} /> Add to Scope Builder
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
