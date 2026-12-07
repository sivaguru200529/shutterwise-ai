"use client";

import { useState } from "react";
import type { PhotographyAssetMap, VisualAssetCategory } from "@/data/photography/visual-assets";
import { PHOTOGRAPHY_VISUAL_ASSETS } from "@/data/photography/visual-assets";
import { PhotographyLearningImage } from "@/components/photography/PhotographyLearningImage";

interface LearnVisuallySectionProps {
  assets: PhotographyAssetMap;
}

type GalleryFilter = "all" | "aperture" | "shutter" | "exposure" | "iso";

const filterTabs: Array<{ id: GalleryFilter; label: string }> = [
  { id: "all", label: "All Visuals" },
  { id: "aperture", label: "Aperture & DoF" },
  { id: "shutter", label: "Shutter Speed" },
  { id: "exposure", label: "Exposure Stops" },
  { id: "iso", label: "ISO Field Trade-Offs" },
];

export function LearnVisuallySection({ assets }: LearnVisuallySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>("all");

  // Render strictly available Phase 4 presentation assets so no empty placeholder sections appear
  const availablePhase4Assets = PHOTOGRAPHY_VISUAL_ASSETS
    .filter((def) => def.phaseScope === "phase-4")
    .map((def) => assets[def.id])
    .filter((asset): asset is NonNullable<typeof asset> => Boolean(asset && asset.available));

  const visibleAssets = availablePhase4Assets.filter((asset) => {
    if (filter === "all") {
      return true;
    }
    return asset.category === (filter as VisualAssetCategory);
  });

  return (
    <section
      aria-labelledby="learn-visually-heading"
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-neutral-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
            Section 6 • Illustrated Reference Deck
          </span>
          <h2 id="learn-visually-heading" className="mt-1 text-2xl font-bold tracking-tight text-neutral-100">
            Learn Visually
          </h2>
          <p className="mt-1 text-xs text-neutral-400 max-w-2xl">
            Curated photography presentation visuals demonstrating f-stop openings, depth of field separation, motion freeze versus blur, exposure stops, and real-world ISO trade-offs ({availablePhase4Assets.length} active slides).
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Visual learning categories">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-mono whitespace-nowrap transition-colors ${
                  active
                    ? "border-amber-500 bg-amber-500 text-neutral-950 font-semibold"
                    : "border-neutral-800 bg-neutral-900/80 text-neutral-300 hover:border-neutral-700 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleAssets.map((asset) => (
          <PhotographyLearningImage key={asset.id} asset={asset} />
        ))}
      </div>
    </section>
  );
}
