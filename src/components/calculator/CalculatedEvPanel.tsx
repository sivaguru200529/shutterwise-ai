"use client";

import Link from "next/link";
import type {
  CameraSettings,
  ExposureDifferenceResult,
  ExposureExplanation,
  ReciprocalEquivalent,
} from "@/types/calculator";
import {
  findClosestApertureOption,
  findClosestIsoOption,
  findClosestShutterOption,
  formatSignedStops,
} from "@/lib/calculator";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

interface CalculatedEvPanelProps {
  settings: CameraSettings;
  ev100: number;
  isoAdjustedEv: number;
  comparison: ExposureDifferenceResult | null;
  explanation: ExposureExplanation;
  reciprocals: ReciprocalEquivalent[];
  onApplyReciprocal: (aperture: number, shutterSpeedSec: number) => void;
}

export function CalculatedEvPanel({
  settings,
  ev100,
  isoAdjustedEv,
  comparison,
  explanation,
  reciprocals,
  onApplyReciprocal,
}: CalculatedEvPanelProps) {
  const apertureOpt = findClosestApertureOption(settings.aperture);
  const shutterOpt = findClosestShutterOption(settings.shutterSpeedSec);
  const isoOpt = findClosestIsoOption(settings.iso);

  const formattedEv100 = ev100.toFixed(1);
  const formattedIsoEv = isoAdjustedEv.toFixed(1);

  const aiPrompt = encodeURIComponent(
    `Explain the practical trade-offs of shooting at ${apertureOpt.label}, ${shutterOpt.label}, and ${isoOpt.label} (EV100 = ${formattedEv100}, ISO-adjusted EV = ${formattedIsoEv}).`
  );

  return (
    <section
      aria-labelledby="ev-results-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-xl space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-neutral-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
            Section 3 • Real-Time Exposure Mathematics
          </span>
          <h2 id="ev-results-heading" className="mt-1 text-2xl font-bold tracking-tight text-neutral-100">
            Calculated EV Results
          </h2>
        </div>

        {/* Current Camera Settings Badge */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/90 px-3.5 py-2 text-xs font-mono">
          <span className="text-neutral-400">Current:</span>
          <span className="text-amber-400 font-bold">{apertureOpt.label}</span>
          <span className="text-neutral-600">•</span>
          <span className="text-sky-400 font-bold">{shutterOpt.label}</span>
          <span className="text-neutral-600">•</span>
          <span className="text-emerald-400 font-bold">{isoOpt.label}</span>
        </div>
      </div>

      {/* Primary Metrics Grid: EV100 vs ISO-Adjusted EV vs Stop Difference */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: EV100 */}
        <div className="rounded-2xl border border-amber-500/25 bg-[#121215] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                Mechanical EV₁₀₀
              </span>
              <InfoTooltip
                label="What is EV100?"
                content="EV100 measures light transmitted strictly by aperture (N) and shutter duration (t) assuming ISO 100: EV100 = log2(N^2 / t). Notice changing ISO does NOT change EV100."
              />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-neutral-100">
                {formattedEv100}
              </span>
              <span className="text-xs font-mono text-neutral-400">EV₁₀₀</span>
            </div>
            <code className="mt-2 inline-block rounded bg-neutral-900 px-2 py-0.5 text-[11px] font-mono text-amber-300/90 border border-neutral-800">
              log₂(N² / t)
            </code>
          </div>
          <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
            {explanation.evSummary.ev100Meaning}
          </p>
        </div>

        {/* Card 2: ISO-Adjusted EV */}
        <div className="rounded-2xl border border-emerald-500/25 bg-[#121215] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                ISO-Adjusted EV
              </span>
              <InfoTooltip
                label="What is ISO-adjusted EV?"
                content="Subtracts the ISO gain offset log2(ISO/100) from EV100 to indicate the ambient scene luminance level these settings fit. Note: a lower scene EV corresponds to darker ambient light (brighter camera gain/exposure settings), whereas positive +stops in the comparison panel always mean brighter resulting image exposure."
              />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-emerald-300">
                {formattedIsoEv}
              </span>
              <span className="text-xs font-mono text-neutral-400">Scene EV</span>
            </div>
            <code className="mt-2 inline-block rounded bg-neutral-900 px-2 py-0.5 text-[11px] font-mono text-emerald-300/90 border border-neutral-800">
              EV₁₀₀ - log₂(ISO / 100)
            </code>
          </div>
          <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
            {explanation.evSummary.isoAdjustedMeaning}
          </p>
        </div>

        {/* Card 3: Stop Difference vs Reference */}
        <div className="rounded-2xl border border-sky-500/25 bg-[#121215] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
                Stop Difference vs. Reference
              </span>
              <InfoTooltip
                label="How exposure stop difference works"
                content="Compares current Aperture, Shutter Speed, and ISO against your saved reference setting. +1 stop doubles total exposure brightness; -1 stop halves it."
              />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              {comparison ? (
                <>
                  <span
                    className={`text-4xl font-extrabold font-mono ${
                      comparison.direction === "equivalent"
                        ? "text-emerald-400"
                        : comparison.direction === "brighter"
                          ? "text-amber-300"
                          : "text-sky-300"
                    }`}
                  >
                    {formatSignedStops(comparison.totalStops)}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">stops</span>
                </>
              ) : (
                <span className="text-xl font-bold font-mono text-neutral-400">
                  No Reference
                </span>
              )}
            </div>
            <code className="mt-2 inline-block rounded bg-neutral-900 px-2 py-0.5 text-[11px] font-mono text-sky-300/90 border border-neutral-800">
              {comparison
                ? comparison.direction === "equivalent"
                  ? "Equivalent Exposure"
                  : comparison.direction === "brighter"
                    ? "Brighter vs. Reference"
                    : "Darker vs. Reference"
                : "Save a Reference Below"}
            </code>
          </div>
          <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
            {comparison
              ? comparison.summaryText
              : "Click 'Save Current as Reference' in Section 4 to track exposure stop shifts."}
          </p>
        </div>
      </div>

      {/* Scene Luminance Match + Equivalent Reciprocals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scene Match */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block mb-1.5 font-semibold">
              Matched Scene Luminance ({explanation.evSummary.sceneMatch.evRangeLabel})
            </span>
            <h3 className="text-base font-bold text-neutral-100">
              {explanation.evSummary.sceneMatch.scene}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-300">
              {explanation.evSummary.sceneMatch.advice}
            </p>
          </div>

          <div className="mt-5 border-t border-neutral-800 pt-4">
            <Link
              href={`/chat?prompt=${aiPrompt}`}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 text-xs font-semibold text-amber-400 hover:bg-amber-500/20 transition-colors"
            >
              <span>Ask AI Mentor to Explain These Settings</span>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Reciprocal Equivalents Table */}
        <div className="lg:col-span-7 rounded-xl border border-neutral-800 bg-neutral-900/40 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
              Equivalent Reciprocal Settings (at {isoOpt.label})
            </span>
            <span className="text-[11px] font-mono text-neutral-500">
              Same EV₁₀₀ ({formattedEv100}) • Trade Depth of Field ↔ Motion
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {reciprocals.map((item) => {
              const isCurrent =
                Math.abs(item.aperture - apertureOpt.value) < 0.05;
              const closestShutter = findClosestShutterOption(item.shutterSpeedSec);
              return (
                <div
                  key={item.apertureLabel}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-800/90 bg-[#121215] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-amber-400 w-12">
                      {item.apertureLabel}
                    </span>
                    <span className="text-neutral-300">{item.useCaseLabel}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono font-semibold text-sky-400">
                      {item.shutterLabel}
                    </span>
                    {item.isWithinStandardRange ? (
                      <button
                        type="button"
                        disabled={isCurrent}
                        onClick={() =>
                          onApplyReciprocal(item.aperture, closestShutter.value)
                        }
                        className="rounded-lg border border-neutral-700 bg-neutral-800/80 px-2.5 py-1 text-[11px] font-mono text-neutral-200 hover:border-amber-500/50 hover:text-amber-300 disabled:opacity-40 disabled:cursor-default transition-colors"
                      >
                        {isCurrent ? "Active" : "Apply"}
                      </button>
                    ) : (
                      <span className="rounded-lg border border-neutral-800 bg-neutral-900 px-2 py-1 text-[10px] font-mono text-neutral-500">
                        Out of 1/8000s–30s range
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
