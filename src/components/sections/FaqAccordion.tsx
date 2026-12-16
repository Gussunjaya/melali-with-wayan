"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/faqs";
import type { FaqCategory } from "@/data/types";

const CATEGORIES: readonly FaqCategory[] = [
  "Booking & Payment",
  "Tours & Custom Trips",
  "Airport Transfer & Car",
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      className="border-t border-border bg-paper-deep/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-12">
        <div className="space-y-2.5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Frequently asked questions
          </h2>
          <p className="text-base text-ink-muted">
            Clear answers about WhatsApp quotes, flexible payment, airport flight
            delays, and traveling with Wayan.
          </p>
        </div>

        <div className="space-y-10">
          {CATEGORIES.map((category) => {
            const items = faqs.filter((f) => f.category === category);
            return (
              <div key={category} className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-forest">
                  {category}
                </h3>

                <div className="divide-y divide-border border-y border-border bg-surface rounded-md overflow-hidden">
                  {items.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${item.id}-panel`}
                          onClick={() =>
                            setOpenId(isOpen ? null : item.id)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-charcoal hover:bg-linen/45 cursor-pointer min-h-[56px] transition-colors"
                        >
                          <span className="text-sm sm:text-base">
                            {item.question}
                          </span>
                          <Plus
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                              isOpen ? "rotate-45 text-forest" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <m.div
                              id={`${item.id}-panel`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: prefersReduced ? 0.1 : 0.24,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-border/60 bg-ivory/60 px-5 py-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                                {item.answer}
                              </div>
                            </m.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
