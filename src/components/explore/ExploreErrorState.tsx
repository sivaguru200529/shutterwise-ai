"use client";

import type { ExploreUiError } from "@/lib/explore-client";

interface ExploreErrorStateProps {
  error: ExploreUiError;
  onRetry: () => void;
}

export function ExploreErrorState({ error, onRetry }: ExploreErrorStateProps) {
  return (
    <section
      role="alert"
      aria-live="assertive"
      className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-rose-500/40 bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-rose-200">
              {error.statusCode ? `HTTP ${error.statusCode}` : error.kind}
            </span>
            <h3 className="text-sm font-bold text-rose-100 sm:text-base">
              {error.title}
            </h3>
          </div>

          <p className="text-xs leading-relaxed text-rose-100/90 sm:text-sm">
            {error.message}
          </p>

          <p className="text-[11px] text-rose-200/75">
            Your uploaded photograph, camera EXIF tags, histogram, and local exposure telemetry remain preserved below—you do not need to re-upload.
          </p>
        </div>

        {error.retryable && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
              />
            </svg>
            <span>Try Analysis Again</span>
          </button>
        )}
      </div>
    </section>
  );
}
