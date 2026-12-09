"use client";

import { useState } from "react";
import type { LightDirectionLesson, LightingDirectionId } from "@/types/lighting";
import { LightingDiagramSvg } from "@/components/lighting/LightingDiagramSvg";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";

export function DirectionsExplorer({
  directions,
}: {
  directions: readonly LightDirectionLesson[];
}) {
  const [selectedId, setSelectedId] = useState<LightingDirectionId>("rembrandt");
  const active = directions.find((d) => d.id === selectedId) ?? directions[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Ten lighting directions selector"
        className="flex flex-wrap gap-2"
      >
        {directions.map((dir) => {
          const isSelected = dir.id === active.id;
          return (
            <button
              key={dir.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(dir.id)}
              className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                isSelected
                  ? "border-amber-500 bg-amber-500 text-neutral-950"
                  : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600 hover:text-white"
              }`}
            >
              {dir.title}
            </button>
          );
        })}
      </div>

      {/* Interactive Stage: Diagram + Real Photo + Structured Breakdown */}
      <div
        role="tabpanel"
        aria-label={active.title}
        className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-4">
          <div>
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-mono text-sky-300">
              {active.angleSummary}
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white">{active.title}</h3>
          </div>
          <span className="text-xs font-mono text-neutral-400">
            Diagram Elevation: {active.diagram.elevationLabel}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-neutral-200">{active.definition}</p>

        {/* Visual Pair: Overhead SVG Lighting Setup Diagram + Real Photographic Example */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-amber-400">
              Overhead Subject, Camera &amp; Light Setup Diagram
            </span>
            <LightingDiagramSvg
              lightAngleDeg={active.diagram.lightAngleDeg}
              quality={active.diagram.softness === "hard" ? "hard" : "soft"}
              distance="medium"
              colorTemperature="warm"
              intensity={80}
              directionMode={active.id === "top" ? "top" : undefined}
              showReflector={active.diagram.showReflector}
              reflectorAngleDeg={active.diagram.reflectorAngleDeg}
              secondaryRimAngleDeg={active.diagram.secondaryRimAngleDeg}
              elevationNote={active.diagram.elevationLabel}
              title={`${active.title} studio lighting position diagram`}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-sky-400">
              Visual Photographic Example
            </span>
            <SafePhotographyImage
              key={active.imageSrc}
              src={active.imageSrc}
              alt={active.imageAlt}
              caption={active.imageCaption}
              aspectRatio="3/2"
              fit="cover"
            />
          </div>
        </div>

        {/* Characteristics, Genre Fit, Instructions & Mistakes */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Visual Characteristics
            </h4>
            <p className="text-xs text-neutral-400">
              <strong>Direction:</strong> {active.lightingDirection}
            </p>
            <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
              {active.visualCharacteristics.map((c, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-1.5">
              {active.suitableGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-md border border-neutral-700 bg-neutral-900 px-2 py-0.5 text-[10px] font-mono text-neutral-300"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Practical Shooting Instructions
              </h4>
              <ol className="space-y-1.5 text-xs leading-relaxed text-neutral-200 list-decimal pl-4">
                {active.shootingInstructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400">
                Common Mistakes to Avoid
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
                {active.commonMistakes.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
