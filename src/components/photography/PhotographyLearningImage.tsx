"use client";

import { useState } from "react";
import Image from "next/image";
import type { ResolvedVisualAsset } from "@/data/photography/visual-assets";

interface PhotographyLearningImageProps {
  asset: ResolvedVisualAsset;
  badge?: string;
  compact?: boolean;
  priority?: boolean;
}

const categoryAccentMap: Record<ResolvedVisualAsset["category"], string> = {
  aperture: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  shutter: "border-sky-500/30 bg-sky-500/10 text-sky-400",
  iso: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  exposure: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  lighting: "border-violet-500/30 bg-violet-500/10 text-violet-300",
};

const categoryLabelMap: Record<ResolvedVisualAsset["category"], string> = {
  aperture: "Aperture Optics",
  shutter: "Shutter Speed",
  iso: "ISO Sensitivity",
  exposure: "Exposure Stops",
  lighting: "Lighting",
};

/**
 * Reusable visual learning media component presenting extracted photography teaching materials
 * with title, optical explanation, accessible Next.js <Image> rendering (preserving native aspect ratio),
 * descriptive caption, and graceful conditional fallback when optional assets are not yet present.
 */
export function PhotographyLearningImage({
  asset,
  badge,
  compact = false,
  priority = false,
}: PhotographyLearningImageProps) {
  const [failedLoad, setFailedLoad] = useState(false);

  const canRenderImage = asset.available && asset.resolvedSrc !== null && !failedLoad;
  const pillLabel = badge ?? categoryLabelMap[asset.category];
  const pillClasses = categoryAccentMap[asset.category];

  return (
    <figure className="flex flex-col rounded-2xl border border-neutral-800 bg-[#141417] overflow-hidden shadow-sm">
      {/* Header Metadata */}
      <div className={compact ? "px-4 pt-3.5 pb-2.5" : "px-5 pt-4 pb-3"}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider ${pillClasses}`}
          >
            {pillLabel}
          </span>
          {asset.sourceKind === "mapped-slide" && canRenderImage && (
            <span className="rounded-md border border-neutral-800 bg-neutral-900/90 px-2 py-0.5 text-[10px] font-mono text-neutral-400">
              Deck Slide Visual
            </span>
          )}
        </div>

        <h4 className={compact ? "text-sm font-semibold text-neutral-100" : "text-base font-bold text-neutral-100"}>
          {asset.title}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
          {asset.explanation}
        </p>
      </div>

      {/* Media Frame (aspect-preserving, zero stretching) */}
      <div className="px-4 sm:px-5">
        {canRenderImage && asset.resolvedSrc ? (
          <div className="relative w-full aspect-[4/3] rounded-xl border border-neutral-800/90 bg-[#0c0c0e] overflow-hidden">
            <Image
              src={asset.resolvedSrc}
              alt={asset.altText}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
              priority={priority}
              className="object-contain p-1.5"
              onError={() => setFailedLoad(true)}
            />
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-700/80 bg-[#0d0d10] px-5 py-8 text-center"
            role="note"
            aria-label={`Conditional visual asset slot for ${asset.canonicalFilename}`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 mb-3">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
              Visual Asset Slot Ready
            </span>
            <p className="mt-1.5 max-w-sm text-xs text-neutral-400 leading-relaxed">
              {asset.pendingNote}
            </p>
            <code className="mt-2.5 rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-[10px] font-mono text-neutral-300">
              public/images/photography/{asset.canonicalFilename}
            </code>
          </div>
        )}
      </div>

      {/* Caption */}
      <figcaption className="px-5 py-3 text-[11px] leading-relaxed text-neutral-400 border-t border-neutral-800/60 mt-3 bg-[#111114]">
        <span className="font-mono uppercase text-[10px] text-neutral-500 mr-1.5">Figure:</span>
        {asset.caption}
      </figcaption>
    </figure>
  );
}
