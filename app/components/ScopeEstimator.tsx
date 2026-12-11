"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Layers, RotateCcw, Sparkles, Users, Zap } from "lucide-react";
import { SERVICE_PACKAGES } from "../data/siteData";

type PaceOption = "Standard" | "Fast-Track";
type DepthOption = "Focused Sprint" | "Full System" | "Ongoing Partner";

type ScopeEstimatorProps = {
  selectedPackageIds: string[];
  selectedSubIds: string[];
  onTogglePackage: (pkgId: string) => void;
  onToggleSub: (pkgId: string, subId: string) => void;
  onReset: () => void;
  onSendToBrief: (payload: {
    primaryService: string;
    briefSummary: string;
  }) => void;
};

export function ScopeEstimator({
  selectedPackageIds,
  selectedSubIds,
  onTogglePackage,
  onToggleSub,
  onReset,
  onSendToBrief
}: ScopeEstimatorProps) {
  const [pace, setPace] = useState<PaceOption>("Standard");
  const [depth, setDepth] = useState<DepthOption>("Full System");

  const summary = useMemo(() => {
    const selectedPackages = SERVICE_PACKAGES.filter((pkg) =>
      selectedPackageIds.includes(pkg.id)
    );

    const selectedSubNames = selectedPackages.flatMap((pkg) =>
      pkg.subPackages
        .filter((sub) => selectedSubIds.includes(sub.id))
        .map((sub) => `${pkg.title}: ${sub.name}`)
    );

    const baseMinWeeks = selectedPackages.reduce((acc, p) => acc + p.timelineWeeks[0], 0);
    const baseMaxWeeks = selectedPackages.reduce((acc, p) => acc + p.timelineWeeks[1], 0);

    // Parallel team execution compresses multi-package timelines realistically
    const parallelFactor = selectedPackages.length > 1 ? 0.72 : 1;
    const depthFactor =
      depth === "Focused Sprint" ? 0.8 : depth === "Ongoing Partner" ? 1.35 : 1;
    const paceFactor = pace === "Fast-Track" ? 0.75 : 1;

    const minWeeks =
      selectedPackages.length === 0
        ? 0
        : Math.max(1, Math.round(baseMinWeeks * parallelFactor * depthFactor * paceFactor));
    const maxWeeks =
      selectedPackages.length === 0
        ? 0
        : Math.max(
            minWeeks + 1,
            Math.round(baseMaxWeeks * parallelFactor * depthFactor * paceFactor)
          );

    const roles = Array.from(new Set(selectedPackages.flatMap((p) => p.roles)));
    const deliverableCount = selectedPackages.reduce(
      (acc, p) => acc + p.deliverables.length,
      0
    );
    const rawComplexity = selectedPackages.reduce((acc, p) => acc + p.complexityScore, 0);
    const complexityPct = Math.min(100, Math.round((rawComplexity / 14) * 100));

    return {
      selectedPackages,
      selectedSubNames,
      minWeeks,
      maxWeeks,
      roles,
      deliverableCount,
      complexityPct
    };
  }, [selectedPackageIds, selectedSubIds, pace, depth]);

  const handleTransfer = () => {
    if (summary.selectedPackages.length === 0) return;
    const primaryService = summary.selectedPackages[0].title;
    const packageLines = summary.selectedPackages.map((pkg) => {
      const pickedSubs = pkg.subPackages
        .filter((sub) => selectedSubIds.includes(sub.id))
        .map((sub) => sub.name);
      return pickedSubs.length > 0
        ? `- ${pkg.title} (${pickedSubs.join(", ")})`
        : `- ${pkg.title}`;
    });

    const briefSummary = [
      "Project Scope Blueprint:",
      ...packageLines,
      `Engagement Depth: ${depth}`,
      `Delivery Pace: ${pace}`,
      `Estimated Timeline: ${summary.minWeeks}–${summary.maxWeeks} weeks`,
      "",
      "Additional project context & goals:"
    ].join("\n");

    onSendToBrief({ primaryService, briefSummary });
  };

  return (
    <section
      id="estimator"
      className="technical-panel relative overflow-hidden border-t border-black/10 py-24"
    >
      <div className="pointer-events-none absolute -left-36 top-16 h-[26rem] w-[26rem] rounded-full border border-black/10" />

      <div className="section-shell relative z-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-animate>
          <div>
            <div className="eyebrow">04 Scope Builder</div>
            <h2 className="text-balance mt-5 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              Configure your exact package stack before we talk.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-rocket-muted">
            Select one or multiple packages—and pick specific tracks like Web Dashboard,
            Dashboard Excel, Compro, or Wedding Web—to generate an instant sprint blueprint and
            pre-fill your brief.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.85fr] lg:items-start">
          {/* Left — Package & Sub-Package Configurator */}
          <div className="space-y-4">
            <div className="rounded-[24px] border border-black/10 bg-white/80 p-6 shadow-[0_12px_40px_rgba(18,18,18,0.06)] backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-rocket-purple">
                  Step 01 · Choose Packages &amp; Sub-Packages
                </div>
                {selectedPackageIds.length > 0 && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rocket-muted transition hover:text-rocket-ink"
                  >
                    <RotateCcw size={13} />
                    Clear all
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-3">
                {SERVICE_PACKAGES.map((pkg) => {
                  const isChecked = selectedPackageIds.includes(pkg.id);
                  return (
                    <div
                      key={pkg.id}
                      className={`rounded-2xl border p-4 transition ${
                        isChecked
                          ? "border-rocket-purple bg-white shadow-tight"
                          : "border-black/10 bg-rocket-bg/60 hover:border-black/20 hover:bg-white/90"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onTogglePackage(pkg.id)}
                          className="flex flex-1 items-center gap-3 text-left"
                          aria-pressed={isChecked}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                              isChecked
                                ? "border-rocket-purple bg-rocket-purple text-white"
                                : "border-black/20 bg-white text-transparent"
                            }`}
                          >
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-black/30">
                                {pkg.number}
                              </span>
                              <span className="text-base font-black tracking-[-0.02em] text-rocket-ink">
                                {pkg.title}
                              </span>
                            </div>
                            <div className="text-xs text-rocket-muted">{pkg.tagline}</div>
                          </div>
                        </button>
                        <span className="rounded-full bg-rocket-bg px-3 py-1 text-[11px] font-bold text-rocket-muted">
                          {pkg.timelineWeeks[0]}–{pkg.timelineWeeks[1]}w
                        </span>
                      </div>

                      {/* Granular Sub-Package Pills */}
                      <div className="mt-3 flex flex-wrap gap-2 pl-9">
                        {pkg.subPackages.map((sub) => {
                          const subActive = selectedSubIds.includes(sub.id);
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => onToggleSub(pkg.id, sub.id)}
                              aria-pressed={subActive}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                                subActive
                                  ? "bg-rocket-lime text-rocket-ink shadow-sm"
                                  : "border border-black/10 bg-white text-rocket-muted hover:border-rocket-purple/30 hover:text-rocket-ink"
                              }`}
                            >
                              {subActive && <Check size={12} strokeWidth={3} />}
                              {sub.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Depth & Pace */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-black/10 bg-white/80 p-5 backdrop-blur">
                <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-rocket-purple">
                  Step 02 · Engagement Depth
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {(["Focused Sprint", "Full System", "Ongoing Partner"] as DepthOption[]).map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDepth(option)}
                        aria-pressed={depth === option}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-extrabold transition ${
                          depth === option
                            ? "border-rocket-ink bg-rocket-ink text-white"
                            : "border-black/10 bg-rocket-bg/70 text-rocket-ink hover:border-rocket-purple/30"
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          className={`text-[10px] uppercase tracking-wider ${
                            depth === option ? "text-rocket-lime" : "text-rocket-muted"
                          }`}
                        >
                          {option === "Focused Sprint"
                            ? "Single Output"
                            : option === "Full System"
                              ? "Recommended"
                              : "Monthly Squad"}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-[24px] border border-black/10 bg-white/80 p-5 backdrop-blur">
                <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-rocket-purple">
                  Step 03 · Delivery Pace
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {(["Standard", "Fast-Track"] as PaceOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setPace(option)}
                      aria-pressed={pace === option}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-xs font-extrabold transition ${
                        pace === option
                          ? "border-rocket-purple bg-rocket-purple text-white"
                          : "border-black/10 bg-rocket-bg/70 text-rocket-ink hover:border-rocket-purple/30"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Zap size={14} />
                        {option}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-wider ${
                          pace === option ? "text-rocket-lime" : "text-rocket-muted"
                        }`}
                      >
                        {option === "Standard" ? "Balanced" : "-25% Time"}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-6 text-rocket-muted">
                  Multi-package builds run in parallel tracks so design, data, and engineering
                  ship faster together.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Live Dark Rocket Blueprint Summary */}
          <aside className="sticky top-24 rounded-[28px] border border-black/10 bg-rocket-ink p-6 text-white shadow-soft sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-rocket-lime">
                <Sparkles size={12} /> Live Scope Blueprint
              </span>
              <span className="text-xs font-bold text-white/45">
                {summary.selectedPackages.length} / 7 selected
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-b border-white/10 pb-6">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/45">
                  Est. Timeline
                </div>
                <div className="mt-1.5 text-2xl font-black tracking-[-0.04em] text-rocket-lime">
                  {summary.selectedPackages.length > 0
                    ? `${summary.minWeeks}–${summary.maxWeeks} Wks`
                    : "Select Pkg"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/45">
                  Core Outputs
                </div>
                <div className="mt-1.5 text-2xl font-black tracking-[-0.04em] text-white">
                  {summary.deliverableCount}+
                </div>
              </div>
            </div>

            {/* Complexity Signal Meter */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.16em]">
                <span className="text-white/55">System Complexity Signal</span>
                <span className="text-rocket-lime">{summary.complexityPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rocket-purple via-[#9e5bff] to-rocket-lime transition-all duration-300"
                  style={{ width: `${Math.max(summary.complexityPct, 6)}%` }}
                />
              </div>
            </div>

            {/* Selected Stack List */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/50">
                <Layers size={13} className="text-rocket-lime" />
                Selected Packages
              </div>
              {summary.selectedPackages.length === 0 ? (
                <p className="mt-3 rounded-2xl border border-dashed border-white/15 p-4 text-xs leading-6 text-white/45">
                  Pick at least one package on the left to build your custom scope blueprint.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {summary.selectedPackages.map((pkg) => {
                    const subs = pkg.subPackages.filter((s) =>
                      selectedSubIds.includes(s.id)
                    );
                    return (
                      <li
                        key={pkg.id}
                        className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between font-extrabold text-white">
                          <span>{pkg.title}</span>
                          <span className="text-[10px] text-rocket-lime">{pkg.category}</span>
                        </div>
                        {subs.length > 0 && (
                          <div className="mt-1 text-[11px] text-white/55">
                            Tracks: {subs.map((s) => s.name).join(" · ")}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Squad Roles */}
            {summary.roles.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/50">
                  <Users size={13} className="text-rocket-lime" />
                  Recommended Squad ({summary.roles.length})
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {summary.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-white/80"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={summary.selectedPackages.length === 0}
              onClick={handleTransfer}
              className={`mt-8 w-full justify-center ${
                summary.selectedPackages.length === 0
                  ? "inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-full bg-white/15 px-6 text-sm font-bold text-white/40"
                  : "dark-button"
              }`}
            >
              Send Blueprint to Contact Brief
              <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
