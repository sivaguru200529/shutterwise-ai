"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { processPhotographLocally } from "@/lib/image-preprocess";
import { revokeObjectUrlSafely } from "@/lib/image-validation";
import {
  EXPLORE_CATEGORY_LIST,
  INITIAL_EXPLORE_WORKSPACE_STATE,
  canTriggerExploreAnalysis,
  exploreWorkspaceReducer,
  runExplicitPhotoExploration,
} from "@/lib/explore-state";
import type { ExploreCategoryKey } from "@/types/explore";
import { PhotoUploadZone } from "@/components/explore/PhotoUploadZone";
import { HistogramViewer } from "@/components/explore/HistogramViewer";
import { ExifInfoPanel } from "@/components/explore/ExifInfoPanel";
import { ExposureMeasurementsPanel } from "@/components/explore/ExposureMeasurementsPanel";
import { ExplorePrivacyDisclosure } from "@/components/explore/ExplorePrivacyDisclosure";
import { ExploreAnalysisButton } from "@/components/explore/ExploreAnalysisButton";
import { ExploreLoadingState } from "@/components/explore/ExploreLoadingState";
import { ExploreErrorState } from "@/components/explore/ExploreErrorState";
import { ExploreCategoryNavigation } from "@/components/explore/ExploreCategoryNavigation";
import { ExploreCategoryContent } from "@/components/explore/ExploreCategoryContent";

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function LocalPhotoExplorer() {
  const [state, dispatch] = useReducer(
    exploreWorkspaceReducer,
    INITIAL_EXPLORE_WORKSPACE_STATE
  );

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const isMountedRef = useRef(true);
  const nextRequestIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Ensure unmount cleans up any pending network request cleanly
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, []);

  // Release temporary object URL whenever active photograph changes or unmounts
  useEffect(() => {
    const activeUrl = state.session?.previewObjectUrl;
    return () => {
      if (activeUrl) {
        revokeObjectUrlSafely(activeUrl);
      }
    };
  }, [state.session?.previewObjectUrl]);

  const handleFileSelected = async (file: File) => {
    if (stateRef.current.localProcessing) {
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    dispatch({ type: "START_LOCAL_PROCESSING" });

    try {
      const nextSession = await processPhotographLocally(file);
      if (!isMountedRef.current) {
        revokeObjectUrlSafely(nextSession.previewObjectUrl);
        return;
      }
      dispatch({ type: "SET_LOCAL_SESSION", session: nextSession });
    } catch (err) {
      if (!isMountedRef.current) return;
      const msg =
        err instanceof Error
          ? err.message
          : "Could not inspect the selected image locally. Please try another JPEG, PNG, or WebP photograph.";
      dispatch({ type: "SET_LOCAL_ERROR", message: msg });
    }
  };

  const handleReset = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    dispatch({ type: "RESET_ALL" });
  };

  const handleDisclosureVisible = useCallback(() => {
    dispatch({ type: "MARK_PRIVACY_DISCLOSURE_SEEN" });
  }, []);

  const handleAnalysePhotograph = async () => {
    if (abortControllerRef.current) {
      return;
    }
    if (!canTriggerExploreAnalysis(stateRef.current)) {
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      await runExplicitPhotoExploration({
        getState: () => stateRef.current,
        dispatch: (action) => {
          if (isMountedRef.current) {
            dispatch(action);
          }
        },
        nextRequestId: () => {
          nextRequestIdRef.current += 1;
          return nextRequestIdRef.current;
        },
        signal: controller.signal,
      });
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const handleCancelAnalysis = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  const handleSelectCategory = (category: ExploreCategoryKey) => {
    dispatch({ type: "SELECT_CATEGORY", category });
  };

  if (!state.session) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <PhotoUploadZone
          onFileSelected={handleFileSelected}
          isProcessing={state.localProcessing}
          errorMessage={state.localError}
        />

        <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 text-xs leading-relaxed text-neutral-400 space-y-1.5">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
            How Explore This Photograph Works
          </h3>
          <p>
            1. Drop or select a photograph to inspect sanitized camera EXIF tags, RGB &amp; luminance histograms, and brightness distribution locally in your browser.
          </p>
          <p>
            2. Review the privacy disclosure and optionally click <strong className="text-neutral-200">Analyse Photograph</strong> when you want one educational breakdown across six photography perspectives without quality ratings or judgment.
          </p>
        </div>
      </div>
    );
  }

  const { session, aiStatus, aiResult, aiError, activeCategory } = state;
  const activeCategoryData = aiResult
    ? aiResult.categories[activeCategory] ??
      aiResult.categories[EXPLORE_CATEGORY_LIST[0].key]
    : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Top Photograph Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-[#161619] px-5 py-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-300">
              Processed Locally
            </span>
            {aiResult && (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-amber-300">
                AI Insights Ready (Cached)
              </span>
            )}
            <span className="text-xs font-mono text-neutral-400">
              {session.mimeType} · {formatFileSize(session.fileSizeBytes)} ·{" "}
              {session.metrics.originalWidth} × {session.metrics.originalHeight} px
            </span>
          </div>
          <h2 className="truncate text-base font-bold text-white sm:text-lg">
            {session.fileName}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!aiResult && (
            <a
              href="#explore-ai-section"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-amber-500/50 hover:text-amber-300"
            >
              Jump to AI Analysis ↓
            </a>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            Remove &amp; Upload Another Photograph
          </button>
        </div>
      </div>

      {state.localError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 sm:text-sm"
        >
          {state.localError}
        </div>
      )}

      {/* Local Photograph Workspace (Preview, EXIF, Histogram, Exposure Metrics) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <figure className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#141417]">
            <div className="flex items-center justify-center bg-[#0b0b0e] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={session.previewObjectUrl}
                alt={`Uploaded photograph preview: ${session.fileName}`}
                className="max-h-[440px] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
            <figcaption className="border-t border-neutral-800 px-4 py-2.5 text-xs font-mono text-neutral-400 flex items-center justify-between gap-2">
              <span>
                Original dimensions: {session.metrics.originalWidth} ×{" "}
                {session.metrics.originalHeight} px
              </span>
              <span className="text-amber-400">{session.metrics.aspectRatioLabel}</span>
            </figcaption>
          </figure>

          <ExifInfoPanel exif={session.exif} />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <HistogramViewer histogram={session.metrics.histogram} />
          <ExposureMeasurementsPanel
            metrics={session.metrics}
            optimizedAiImage={session.optimizedAiImage}
            hasAiAnalysis={Boolean(aiResult)}
          />
        </div>
      </div>

      {/* Section C & D: Privacy Disclosure, Explicit Analysis Trigger, and Six-Category Exploration */}
      <section
        id="explore-ai-section"
        aria-labelledby="explore-ai-workbench-heading"
        className="space-y-5 border-t border-neutral-800/80 pt-8"
      >
        <div className="space-y-1">
          <h2
            id="explore-ai-workbench-heading"
            className="text-lg font-black tracking-tight text-white sm:text-xl"
          >
            Guided Photography Exploration
          </h2>
          <p className="text-xs leading-relaxed text-neutral-400 sm:text-sm">
            Explore how exposure, camera optics, framing, light, colour, and photographic concepts work together in this image—strictly for learning, without ratings or criticism.
          </p>
        </div>

        {!aiResult && (
          <div className="space-y-4">
            <ExplorePrivacyDisclosure
              optimizedWidth={session.optimizedAiImage.width}
              optimizedHeight={session.optimizedAiImage.height}
              optimizedByteSize={session.optimizedAiImage.byteSize}
              onDisclosureVisible={handleDisclosureVisible}
            />

            {aiStatus === "loading" && (
              <ExploreLoadingState onCancel={handleCancelAnalysis} />
            )}

            {aiStatus === "error" && aiError && (
              <ExploreErrorState
                error={aiError}
                onRetry={handleAnalysePhotograph}
              />
            )}

            {(aiStatus === "idle" || aiStatus === "cancelled") && (
              <ExploreAnalysisButton
                disabled={!state.privacyDisclosureSeen}
                isLoading={false}
                wasCancelled={aiStatus === "cancelled"}
                onAnalyse={handleAnalysePhotograph}
              />
            )}
          </div>
        )}

        {aiResult && activeCategoryData && (
          <div className="space-y-5">
            <ExploreCategoryNavigation
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
            />

            <ExploreCategoryContent
              categoryKey={activeCategory}
              analysis={activeCategoryData}
              exif={session.exif}
              modelName={aiResult.model}
              privacyDisclosure={aiResult.privacyDisclosure}
            />
          </div>
        )}
      </section>
    </div>
  );
}
