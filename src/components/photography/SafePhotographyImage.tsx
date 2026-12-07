"use client";

import { useState } from "react";
import Image from "next/image";
import type { CompositionOverlayType } from "@/types/photography";

interface SafePhotographyImageProps {
  src: string;
  alt: string;
  caption?: string;
  attribution?: string;
  aspectRatio?: "3/2" | "4/3" | "16/9";
  fit?: "cover" | "contain";
  overlayGuide?: CompositionOverlayType;
  overlayExplanation?: string;
  priority?: boolean;
  sizes?: string;
  fallbackSrc?: string;
}

const DEFAULT_FALLBACK_SRC = "/images/photography/Aperture shutter (1)-47.jpg";

export function SafePhotographyImage({
  src,
  alt,
  caption,
  attribution,
  aspectRatio = "3/2",
  fit = "cover",
  overlayGuide = "none",
  overlayExplanation,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px",
  fallbackSrc = DEFAULT_FALLBACK_SRC,
}: SafePhotographyImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [showOverlay, setShowOverlay] = useState(overlayGuide !== "none");

  const aspectClass =
    aspectRatio === "16/9"
      ? "aspect-video"
      : aspectRatio === "4/3"
        ? "aspect-[4/3]"
        : "aspect-[3/2]";

  const fitClass = fit === "contain" ? "object-contain p-1" : "object-cover";

  return (
    <figure className="flex flex-col rounded-2xl border border-neutral-800 bg-[#141417] overflow-hidden shadow-md">
      <div className={`relative w-full ${aspectClass} bg-[#0c0c0e] overflow-hidden`}>
        <Image
          src={imgSrc}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={fitClass}
          onError={() => {
            if (imgSrc !== fallbackSrc) {
              setImgSrc(fallbackSrc);
            }
          }}
        />

        {/* Optional Interactive Composition Grid Guides */}
        {overlayGuide !== "none" && showOverlay && (
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {overlayGuide === "rule-of-thirds" && (
              <div className="h-full w-full grid grid-cols-3 grid-rows-3">
                <div className="border-r border-b border-amber-400/60" />
                <div className="border-r border-b border-amber-400/60" />
                <div className="border-b border-amber-400/60" />
                <div className="border-r border-b border-amber-400/60" />
                <div className="border-r border-b border-amber-400/60" />
                <div className="border-b border-amber-400/60" />
                <div className="border-r border-amber-400/60" />
                <div className="border-r border-amber-400/60" />
                <div />
              </div>
            )}

            {overlayGuide === "golden-ratio" && (
              <div className="h-full w-full grid grid-cols-[38.2%_23.6%_38.2%] grid-rows-[38.2%_23.6%_38.2%]">
                <div className="border-r border-b border-amber-400/65" />
                <div className="border-r border-b border-amber-400/65" />
                <div className="border-b border-amber-400/65" />
                <div className="border-r border-b border-amber-400/65" />
                <div className="border-r border-b border-amber-400/65 bg-amber-400/10" />
                <div className="border-b border-amber-400/65" />
                <div className="border-r border-amber-400/65" />
                <div className="border-r border-amber-400/65" />
                <div />
              </div>
            )}

            {overlayGuide === "symmetry" && (
              <div className="relative h-full w-full">
                <div className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-sky-400/75" />
                <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-sky-400/45 border-dashed" />
              </div>
            )}

            {overlayGuide === "leading-lines" && (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                <line x1="0" y1="100" x2="50" y2="45" stroke="rgba(251,191,36,0.75)" strokeWidth="0.6" strokeDasharray="2 1.5" />
                <line x1="100" y1="100" x2="50" y2="45" stroke="rgba(251,191,36,0.75)" strokeWidth="0.6" strokeDasharray="2 1.5" />
                <circle cx="50" cy="45" r="2.2" fill="rgba(251,191,36,0.9)" />
              </svg>
            )}
          </div>
        )}

        {/* Overlay Toggle Pill */}
        {overlayGuide !== "none" && (
          <button
            type="button"
            onClick={() => setShowOverlay((prev) => !prev)}
            className="absolute top-3 right-3 z-10 rounded-lg border border-neutral-700/80 bg-[#0d0d10]/85 px-2.5 py-1 text-[11px] font-mono text-amber-300 backdrop-blur hover:border-amber-500/60 transition-colors"
            aria-pressed={showOverlay}
          >
            {showOverlay ? "Hide Grid Guide" : "Show Grid Guide"}
          </button>
        )}
      </div>

      {(caption || attribution || overlayExplanation) && (
        <figcaption className="border-t border-neutral-800/80 bg-[#111114] px-4 py-3 text-xs leading-relaxed text-neutral-300 space-y-1.5">
          {overlayGuide !== "none" && showOverlay && overlayExplanation && (
            <p className="text-[11px] font-mono text-amber-300/90">
              Overlay Guide: {overlayExplanation}
            </p>
          )}
          {caption && <p>{caption}</p>}
          {attribution && (
            <p className="text-[10px] font-mono text-neutral-500">
              Asset Attribution: {attribution}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
