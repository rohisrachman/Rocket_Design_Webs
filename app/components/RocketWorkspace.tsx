"use client";

import { useCallback, useState } from "react";
import { Clock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { SERVICE_PACKAGES } from "../data/siteData";
import { PackagesExplorer } from "./PackagesExplorer";
import { WorkShowcase } from "./WorkShowcase";
import { ScopeEstimator } from "./ScopeEstimator";
import { StudioSystem } from "./StudioSystem";
import { InteractiveProcess } from "./InteractiveProcess";
import { FaqSection } from "./FaqSection";
import { ContactForm } from "./ContactForm";

export function RocketWorkspace() {
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([
    "dashboard-data-management"
  ]);
  const [selectedSubIds, setSelectedSubIds] = useState<string[]>(["web-dashboard"]);

  const [prefill, setPrefill] = useState<{
    service?: string;
    subPackage?: string;
    message?: string;
    key: number;
  }>({ key: 0 });

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTogglePackage = useCallback((pkgId: string) => {
    setSelectedPackageIds((prev) => {
      if (prev.includes(pkgId)) {
        const pkg = SERVICE_PACKAGES.find((p) => p.id === pkgId);
        if (pkg) {
          const subIdsToRemove = new Set(pkg.subPackages.map((s) => s.id));
          setSelectedSubIds((subs) => subs.filter((id) => !subIdsToRemove.has(id)));
        }
        return prev.filter((id) => id !== pkgId);
      }
      return [...prev, pkgId];
    });
  }, []);

  const handleToggleSub = useCallback((pkgId: string, subId: string) => {
    setSelectedSubIds((prev) => {
      const next = prev.includes(subId)
        ? prev.filter((id) => id !== subId)
        : [...prev, subId];
      return next;
    });
    setSelectedPackageIds((prev) => (prev.includes(pkgId) ? prev : [...prev, pkgId]));
  }, []);

  const handleToggleScopeFromExplorer = useCallback((pkgId: string, subId?: string) => {
    setSelectedPackageIds((prev) => {
      if (prev.includes(pkgId)) {
        return prev.filter((id) => id !== pkgId);
      }
      return [...prev, pkgId];
    });
    if (subId) {
      setSelectedSubIds((prev) => (prev.includes(subId) ? prev : [...prev, subId]));
    }
  }, []);

  const handleResetScope = useCallback(() => {
    setSelectedPackageIds([]);
    setSelectedSubIds([]);
  }, []);

  const handleRequestPackage = useCallback((pkgTitle: string, subTitle?: string) => {
    const message = subTitle
      ? `Hi Rocket team, we are interested in your ${pkgTitle} package — specifically the ${subTitle} track. Here is a quick summary of our goals and timeline:`
      : `Hi Rocket team, we are interested in your ${pkgTitle} package. Here is a quick summary of our goals and timeline:`;
    setPrefill((prev) => ({
      service: pkgTitle,
      subPackage: subTitle,
      message,
      key: prev.key + 1
    }));
    scrollToContact();
  }, []);

  const handleBuildSimilar = useCallback((packageTitle: string, referenceTitle: string) => {
    setPrefill((prev) => ({
      service: packageTitle,
      message: `Hi Rocket team, we saw your "${referenceTitle}" case study under ${packageTitle} and would like to build something similar for our team:`,
      key: prev.key + 1
    }));
    scrollToContact();
  }, []);

  const handleSendBlueprint = useCallback(
    ({ primaryService, briefSummary }: { primaryService: string; briefSummary: string }) => {
      setPrefill((prev) => ({
        service: primaryService,
        message: briefSummary,
        key: prev.key + 1
      }));
      scrollToContact();
    },
    []
  );

  const serviceTitles = SERVICE_PACKAGES.map((pkg) => pkg.title);

  return (
    <>
      <PackagesExplorer
        selectedScopeIds={selectedPackageIds}
        onToggleScope={handleToggleScopeFromExplorer}
        onRequestPackage={handleRequestPackage}
      />

      <WorkShowcase onBuildSimilar={handleBuildSimilar} />

      <ScopeEstimator
        selectedPackageIds={selectedPackageIds}
        selectedSubIds={selectedSubIds}
        onTogglePackage={handleTogglePackage}
        onToggleSub={handleToggleSub}
        onReset={handleResetScope}
        onSendToBrief={handleSendBlueprint}
      />

      <StudioSystem />

      <InteractiveProcess />

      <FaqSection />

      {/* Contact Section */}
      <section id="contact" className="bg-rocket-ink py-24 text-white">
        <div className="section-shell grid gap-16 lg:grid-cols-[0.95fr_1.15fr] lg:items-start">
          {/* Left — Tagline & Studio Guarantees */}
          <div className="lg:pt-2">
            <div className="inline-flex rounded-full border border-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-rocket-lime">
              Ready when you are
            </div>
            <h2 className="text-balance mt-6 text-5xl font-black leading-[0.98] tracking-[-0.05em] sm:text-6xl">
              Let&apos;s turn your brief into a rocket.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-white/60">
              Tell us what you are building—from Pitch Decks, Machine Learning, and Web or Excel
              Dashboards to Brand Consulting, Motion Graphic Animation, Infographics, and custom
              Web Development.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-rocket-lime">
                  <Clock size={14} /> Fast Turnaround
                </div>
                <p className="mt-1.5 text-xs leading-6 text-white/55">
                  Initial scope response &amp; milestone proposal within 24 hours.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-rocket-lime">
                  <ShieldCheck size={14} /> Confidential &amp; Owned
                </div>
                <p className="mt-1.5 text-xs leading-6 text-white/55">
                  NDA-ready workflows with 100% source file &amp; code ownership.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50">
              <a
                href="mailto:hello@therocketdesign.com"
                className="inline-flex items-center gap-3 font-semibold text-white/75 transition hover:text-rocket-lime"
              >
                <Mail size={15} className="shrink-0 text-rocket-lime" />
                hello@therocketdesign.com
              </a>
              <div className="inline-flex items-center gap-3 text-xs text-white/40">
                <Sparkles size={14} className="shrink-0 text-rocket-purple" />
                Tip: Use the Scope Builder above to bundle multiple packages automatically.
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <ContactForm
            services={serviceTitles}
            prefillService={prefill.service}
            prefillSubPackage={prefill.subPackage}
            prefillMessage={prefill.message}
            prefillKey={prefill.key}
          />
        </div>
      </section>
    </>
  );
}
