"use client";

import { useEffect, useState } from "react";

const OBSTRUCTION_SELECTOR =
  "[data-submit-zone], [data-hero-wa], [data-page-hero], [data-tour-dossier], footer";

export function useSubmitZoneVisible(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const intersecting = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        }
        setVisible(intersecting.size > 0);
      },
      { threshold: 0.08 }
    );

    const observeAll = () => {
      const nodes = document.querySelectorAll(OBSTRUCTION_SELECTOR);
      nodes.forEach((node) => observer.observe(node));
    };

    observeAll();

    const mutation = new MutationObserver(() => {
      observer.disconnect();
      intersecting.clear();
      observeAll();
    });

    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutation.disconnect();
      observer.disconnect();
    };
  }, []);

  return visible;
}
