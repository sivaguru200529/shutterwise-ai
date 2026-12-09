import type { ConfidenceLevel, ExploreObservation } from "@/types/explore";

const CONFIDENCE_STYLES: Record<
  ConfidenceLevel,
  { badge: string; label: string }
> = {
  high: {
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    label: "Confidence: High",
  },
  moderate: {
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    label: "Confidence: Moderate",
  },
  low: {
    badge: "border-neutral-700 bg-neutral-900 text-neutral-300",
    label: "Confidence: Low",
  },
};

export function ExploreObservationCard({
  observation,
}: {
  observation: ExploreObservation;
}) {
  const confidenceStyle =
    CONFIDENCE_STYLES[observation.confidence] ?? CONFIDENCE_STYLES.low;
  const isDirectCue = observation.kind === "visual_observation";

  return (
    <article className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${
            isDirectCue
              ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
              : "border-purple-500/30 bg-purple-500/10 text-purple-300"
          }`}
        >
          {isDirectCue ? "Direct Observation" : "Photographic Interpretation"}
        </span>

        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${confidenceStyle.badge}`}
        >
          {confidenceStyle.label}
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
          What is visible
        </p>
        <p className="text-xs leading-relaxed text-neutral-100 sm:text-[13px]">
          {observation.visibleObservation || "No specific visual cue reported."}
        </p>
      </div>

      <div className="rounded-lg border border-neutral-800/80 bg-[#17171b] px-3.5 py-2.5 space-y-1">
        <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400/90">
          What it may mean
        </p>
        <p className="text-xs leading-relaxed text-neutral-300">
          {observation.interpretation || "Interpretation unavailable for this cue."}
        </p>
      </div>
    </article>
  );
}
