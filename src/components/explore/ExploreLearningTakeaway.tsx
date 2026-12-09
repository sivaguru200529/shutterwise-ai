interface ExploreLearningTakeawayProps {
  learningTakeaway: string;
  uncertainties: string[];
}

export function ExploreLearningTakeaway({
  learningTakeaway,
  uncertainties,
}: ExploreLearningTakeawayProps) {
  const safeUncertainties = Array.isArray(uncertainties)
    ? uncertainties.filter((item) => typeof item === "string" && item.trim().length > 0)
    : [];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Educational Takeaway */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-2">
        <div className="flex items-center gap-2 text-amber-300">
          <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
            />
          </svg>
          <h5 className="text-xs font-mono font-bold uppercase tracking-wider">
            Learning Takeaway
          </h5>
        </div>

        <p className="text-xs leading-relaxed text-neutral-100 sm:text-[13px]">
          {learningTakeaway || "Observe how light, framing, and tonal contrast work together cleanly in this scene."}
        </p>
      </div>

      {/* Uncertainties & Honesty */}
      <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2">
        <div className="flex items-center gap-2 text-neutral-300">
          <svg className="h-4 w-4 shrink-0 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
            />
          </svg>
          <h5 className="text-xs font-mono font-bold uppercase tracking-wider">
            What cannot be determined
          </h5>
        </div>

        {safeUncertainties.length > 0 ? (
          <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-400 list-disc pl-4">
            {safeUncertainties.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-xs leading-relaxed text-neutral-400">
            Exact physical camera internals, RAW capture headroom, and off-camera scene choices cannot be verified from a compressed JPEG copy alone.
          </p>
        )}
      </div>
    </div>
  );
}
