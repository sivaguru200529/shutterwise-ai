import type { ExploreConceptItem } from "@/types/explore";

export function ExploreConceptCard({ concept }: { concept: ExploreConceptItem }) {
  return (
    <article className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
          Learn this concept
        </span>
      </div>

      <h5 className="text-sm font-bold text-white">
        {concept.name || "Photography Concept"}
      </h5>

      <div className="space-y-2.5 text-xs leading-relaxed text-neutral-300">
        <div>
          <span className="font-semibold text-neutral-100">Concept meaning: </span>
          <span>{concept.meaning || "Definition not provided."}</span>
        </div>

        <div>
          <span className="font-semibold text-neutral-100">In your photograph: </span>
          <span>{concept.appearanceInPhoto || "Observed across visible image planes."}</span>
        </div>

        <div className="rounded-lg border border-neutral-800 bg-[#16161a] px-3 py-2">
          <span className="font-semibold text-amber-300">Why it matters: </span>
          <span className="text-neutral-300">
            {concept.whyItMatters || "Helps connect visual results with photographic decisions."}
          </span>
        </div>
      </div>
    </article>
  );
}
