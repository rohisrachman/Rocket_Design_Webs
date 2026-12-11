"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../data/siteData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="relative overflow-hidden border-t border-black/10 py-24">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div data-animate className="lg:sticky lg:top-28">
          <div className="eyebrow">07 Questions</div>
          <h2 className="text-balance mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
            Clear answers on packages, bundling &amp; delivery.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-rocket-muted">
            Everything you need to know about combining Data, Machine Learning, Brand
            Consulting, Motion Graphic Animation, and Web Development in one workflow.
          </p>
          <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-black/10 bg-white/75 px-4 py-3 text-xs font-bold text-rocket-ink backdrop-blur">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rocket-purple/10 text-rocket-purple">
              <HelpCircle size={16} />
            </span>
            <span>Need a custom NDA or RFP proposal? Drop a note below.</span>
          </div>
        </div>

        <div className="space-y-3" data-animate data-delay="1">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? "border-rocket-purple/30 bg-white shadow-tight"
                    : "border-black/10 bg-white/70 hover:border-black/20 hover:bg-white/90"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-rocket-purple">
                      {item.category}
                    </span>
                    <div className="mt-1 text-base font-black tracking-[-0.02em] text-rocket-ink sm:text-lg">
                      {item.question}
                    </div>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                      isOpen
                        ? "rotate-180 border-rocket-purple bg-rocket-purple text-white"
                        : "border-black/10 bg-rocket-bg text-rocket-ink"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-black/10 px-5 pb-6 pt-4 text-sm leading-7 text-rocket-muted sm:px-6">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
