"use client";

import { useEffect } from "react";
import type { ConversionCategory } from "@/data/types";
import { trackViewContent } from "@/lib/meta-pixel";

export function ViewContentTracker({
  contentName,
  category,
}: {
  contentName: string;
  category: ConversionCategory;
}) {
  useEffect(() => {
    trackViewContent(contentName, category);
  }, [contentName, category]);

  return null;
}
