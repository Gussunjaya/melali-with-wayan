import { AlertCircle, Info } from "lucide-react";
import type { CapacityAdvice } from "@/lib/fleet-capacity";

export function CapacityAdvisory({ advice }: { advice: CapacityAdvice | null }) {
  if (!advice) return null;

  const isCaution = advice.level === "caution";

  return (
    <div
      role="status"
      data-capacity-advisory={advice.level}
      className={`rounded-2xl border p-4 ${
        isCaution
          ? "border-senja/40 bg-senja/8 text-ink"
          : "border-segara/30 bg-segara/8 text-ink"
      }`}
    >
      <div className="flex items-start gap-3">
        {isCaution ? (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-senja" />
        ) : (
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-segara" />
        )}
        <div className="space-y-1">
          <p className="text-sm font-semibold text-ink">{advice.title}</p>
          <p className="text-sm leading-relaxed text-ink-muted">
            {advice.message}
          </p>
        </div>
      </div>
    </div>
  );
}
