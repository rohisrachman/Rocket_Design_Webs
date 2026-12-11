"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const navItems = [
  { label: "Packages", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Scope Builder", href: "#estimator" },
  { label: "System", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-rocket-bg/90 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="The Rocket Design home">
          <Image src="/assets/logo.png" width={124} height={134} alt="" className="h-12 w-auto" priority />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-rocket-muted transition hover:text-rocket-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#estimator"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-4 text-xs font-extrabold uppercase tracking-[0.12em] text-rocket-ink transition hover:border-rocket-purple/30 hover:bg-white"
          >
            Scope Builder
            <ArrowUpRight size={14} />
          </a>
          <a href="#contact" className="button-primary !h-11 !px-5">
            Let&apos;s Talk
            <Mail size={15} />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/60 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Scroll progress rail */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-rocket-purple via-[#8e42f5] to-rocket-lime transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            role="region"
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-black/10 bg-rocket-bg lg:hidden"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          >
            <div className="flex flex-col gap-1.5 px-5 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-3 text-sm font-bold text-rocket-ink hover:bg-black/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="button-primary mt-2"
              >
                Start a Project
                <Mail size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
