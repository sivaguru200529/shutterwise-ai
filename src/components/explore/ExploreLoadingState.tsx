"use client";

import { useEffect, useState } from "react";
import { EXPLORE_LOADING_MESSAGES } from "@/lib/explore-state";

interface ExploreLoadingStateProps {
  onCancel: () => void;
}

export function ExploreLoadingState({ onCancel }: ExploreLoadingStateProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % EXPLORE_LOADING_MESSAGES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Analysing photograph"
      className="rounded-2xl border border-amber-500/30 bg-[#161619] p-6 space-y-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-400">
            <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-white">
                Exploring your photograph
              </h3>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono text-amber-300">
                1 consolidated request
              </span>
            </div>
            <p className="text-xs text-neutral-300 sm:text-sm">
              {EXPLORE_LOADING_MESSAGES[stepIndex]}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span>Cancel</span>
        </button>
      </div>

      {/* Subtle calm progress track */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-amber-500/80" />
      </div>

      <p className="text-[11px] text-neutral-500">
        Your category guides will stay cached in memory once loaded so switching between all six topics requires zero additional requests.
      </p>
    </section>
  );
}
