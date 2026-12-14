"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { faqs } from "@/data/faqs";
import type { FaqCategory } from "@/data/types";

const CATEGORIES: readonly FaqCategory[] = [
  "Booking & Payment",
  "Tours & Custom Trips",
  "Airport Transfer & Car",
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="border-t border-border bg-paper-deep/45 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
        <div className="space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Frequently asked questions
          </h2>
          <p className="text-base text-ink-muted">
            Clear answers about WhatsApp quotes, flexible payment, airport flight
            delays, and traveling with Wayan.
          </p>
        </div>

        <div className="space-y-8">
          {CATEGORIES.map((category) => {
            const items = faqs.filter((f) => f.category === category);
            return (
              <div key={category} className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-segara">
                  {category}
                </h3>

                <div className="space-y-2.5">
                  {items.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <Card key={item.id} className="overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${item.id}-panel`}
                          onClick={() =>
                            setOpenId(isOpen ? null : item.id)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink hover:bg-paper-deep/40 cursor-pointer min-h-[54px]"
                        >
                          <span className="text-sm sm:text-base">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-segara" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              id={`${item.id}-panel`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-border/70 px-5 py-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                                {item.answer}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </Card>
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
