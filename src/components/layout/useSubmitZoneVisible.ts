"use client";

import { useEffect, useState } from "react";

export function useSubmitZoneVisible(): boolean {
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.05 }
    );

    const observeAll = () => {
      const nodes = document.querySelectorAll("[data-submit-zone]");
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
