"use client";

interface ExploreAnalysisButtonProps {
  disabled: boolean;
  isLoading: boolean;
  wasCancelled: boolean;
  onAnalyse: () => void;
}

export function ExploreAnalysisButton({
  disabled,
  isLoading,
  wasCancelled,
  onAnalyse,
}: ExploreAnalysisButtonProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-5">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-white sm:text-base">
          Ready for six-part photography exploration?
        </h3>
        <p className="text-xs leading-relaxed text-neutral-400">
          {wasCancelled
            ? "Previous analysis was cancelled before completing. Click below whenever you want to send one consolidated exploration request."
            : "Covers Exposure & Light, Camera Science, Composition, Lighting, Colour & Tone, and Photography Concepts in one request."}
        </p>
      </div>

      <button
        type="button"
        disabled={disabled || isLoading}
        onClick={onAnalyse}
        aria-busy={isLoading}
        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161619] disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-400 cursor-pointer"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
          />
        </svg>
        <span>{isLoading ? "Analysing Photograph..." : "Analyse Photograph"}</span>
      </button>
    </div>
  );
}
