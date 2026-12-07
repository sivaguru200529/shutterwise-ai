"use client";

import type { CameraSettings, ExposureDifferenceResult } from "@/types/calculator";
import {
  calculateEV100,
  calculateISOAdjustedEV,
  findClosestApertureOption,
  findClosestIsoOption,
  findClosestShutterOption,
  formatSignedStops,
} from "@/lib/calculator";

interface ExposureComparisonSectionProps {
  currentSettings: CameraSettings;
  referenceSettings: CameraSettings | null;
  comparison: ExposureDifferenceResult | null;
  onSaveReference: () => void;
  onRestoreReference: () => void;
  onClearReference: () => void;
  onResetDefaults: () => void;
}

export function ExposureComparisonSection({
  currentSettings,
  referenceSettings,
  comparison,
  onSaveReference,
  onRestoreReference,
  onClearReference,
  onResetDefaults,
}: ExposureComparisonSectionProps) {
  const curAperture = findClosestApertureOption(currentSettings.aperture);
  const curShutter = findClosestShutterOption(currentSettings.shutterSpeedSec);
  const curIso = findClosestIsoOption(currentSettings.iso);
  const curEv100 = calculateEV100(currentSettings.aperture, currentSettings.shutterSpeedSec);
  const curIsoEv = calculateISOAdjustedEV(curEv100, currentSettings.iso);

  const refAperture = referenceSettings ? findClosestApertureOption(referenceSettings.aperture) : null;
  const refShutter = referenceSettings ? findClosestShutterOption(referenceSettings.shutterSpeedSec) : null;
  const refIso = referenceSettings ? findClosestIsoOption(referenceSettings.iso) : null;
  const refEv100 = referenceSettings
    ? calculateEV100(referenceSettings.aperture, referenceSettings.shutterSpeedSec)
    : null;
  const refIsoEv =
    referenceSettings && refEv100 !== null
      ? calculateISOAdjustedEV(refEv100, referenceSettings.iso)
      : null;

  const isIdentical =
    referenceSettings !== null &&
    referenceSettings.aperture === currentSettings.aperture &&
    referenceSettings.shutterSpeedSec === currentSettings.shutterSpeedSec &&
    referenceSettings.iso === currentSettings.iso;

  return (
    <section
      aria-labelledby="comparison-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-xl space-y-6"
    >
      {/* Header + Action Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
            Section 4 • Baseline A / B Experimentation
          </span>
          <h2 id="comparison-heading" className="mt-1 text-2xl font-bold tracking-tight text-neutral-100">
            Exposure Comparison
          </h2>
          <p className="mt-1 text-xs text-neutral-400">
            Save a reference baseline, tweak ISO, aperture, or shutter speed above, and observe exact brightness shifts in stops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSaveReference}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 active:scale-95 transition-all shadow-sm"
          >
            Save Current as Reference
          </button>
          <button
            type="button"
            onClick={onRestoreReference}
            disabled={!referenceSettings || isIdentical}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-neutral-700 bg-neutral-800/80 px-3.5 py-2 text-xs font-medium text-neutral-200 hover:border-sky-500/50 hover:text-sky-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Restore Reference
          </button>
          {referenceSettings && (
            <button
              type="button"
              onClick={onClearReference}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-400 hover:border-rose-500/40 hover:text-rose-300 transition-colors"
            >
              Clear Reference
            </button>
          )}
          <button
            type="button"
            onClick={onResetDefaults}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors"
          >
            Reset All
          </button>
        </div>
      </div>

      {/* Reference vs Current Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Reference Card */}
        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-5">
          <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
              Reference Settings (Baseline #1)
            </span>
            <span className="rounded-full bg-neutral-800 px-2.5 py-0.5 text-[10px] font-mono text-neutral-400">
              {referenceSettings ? "Saved" : "Empty"}
            </span>
          </div>

          {referenceSettings && refAperture && refShutter && refIso && refEv100 !== null && refIsoEv !== null ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center font-mono">
                <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                  <span className="block text-[10px] text-neutral-500 uppercase">Aperture</span>
                  <span className="text-sm font-bold text-amber-400 mt-0.5 block">{refAperture.label}</span>
                </div>
                <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                  <span className="block text-[10px] text-neutral-500 uppercase">Shutter</span>
                  <span className="text-sm font-bold text-sky-400 mt-0.5 block">{refShutter.label}</span>
                </div>
                <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                  <span className="block text-[10px] text-neutral-500 uppercase">ISO</span>
                  <span className="text-sm font-bold text-emerald-400 mt-0.5 block">{refIso.value}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pt-1">
                <span>EV₁₀₀: <strong className="text-neutral-200">{refEv100.toFixed(1)}</strong></span>
                <span>ISO-Adjusted EV: <strong className="text-neutral-200">{refIsoEv.toFixed(1)}</strong></span>
              </div>
            </div>
          ) : (
            <div className="py-6 text-center text-xs text-neutral-400">
              No reference settings currently saved. Click <strong className="text-amber-400">Save Current as Reference</strong> to lock in a comparison baseline.
            </div>
          )}
        </div>

        {/* Current Card */}
        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-5">
          <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
              Current Settings (Target #2)
            </span>
            <span className="rounded-full bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 text-[10px] font-mono text-amber-400">
              Live
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase">Aperture</span>
                <span className="text-sm font-bold text-amber-400 mt-0.5 block">{curAperture.label}</span>
              </div>
              <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase">Shutter</span>
                <span className="text-sm font-bold text-sky-400 mt-0.5 block">{curShutter.label}</span>
              </div>
              <div className="rounded-lg bg-neutral-900/80 p-2.5 border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase">ISO</span>
                <span className="text-sm font-bold text-emerald-400 mt-0.5 block">{curIso.value}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pt-1">
              <span>EV₁₀₀: <strong className="text-neutral-200">{curEv100.toFixed(1)}</strong></span>
              <span>ISO-Adjusted EV: <strong className="text-neutral-200">{curIsoEv.toFixed(1)}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Difference Breakdown & Attribution */}
      {comparison && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block">
                Calculated Exposure Delta
              </span>
              <p className="text-base font-bold text-neutral-100 mt-0.5">
                {comparison.summaryText}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-[#121215] px-3 py-1.5 text-xs font-mono">
              <span className="text-neutral-400">Net Light Factor:</span>
              <span className="font-bold text-amber-300">
                {comparison.brightnessMultiplier.toFixed(2)}×
              </span>
            </div>
          </div>

          {/* Per-Factor Contributions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="rounded-lg border border-neutral-800 bg-[#121215] px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-neutral-400">Aperture Delta:</span>
              <span className="font-bold text-amber-400">
                {formatSignedStops(comparison.apertureStops)} stops
              </span>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121215] px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-neutral-400">Shutter Delta:</span>
              <span className="font-bold text-sky-400">
                {formatSignedStops(comparison.shutterStops)} stops
              </span>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121215] px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-neutral-400">ISO Delta:</span>
              <span className="font-bold text-emerald-400">
                {formatSignedStops(comparison.isoStops)} stops
              </span>
            </div>
          </div>

          {/* Explanation of What Caused Changes */}
          <ul className="space-y-1 text-xs text-neutral-300 list-disc list-inside">
            {comparison.contributingFactors.map((factor, idx) => (
              <li key={idx}>{factor}</li>
            ))}
          </ul>

          {/* Mathematical Disclaimer */}
          <div className="rounded-lg border border-neutral-800/90 bg-[#121215] px-3.5 py-2.5 text-[11px] text-neutral-400 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span>{comparison.disclaimer}</span>
            <code className="font-mono text-neutral-500 text-[10px] shrink-0">
              ΔEV = log₂((t₂/t₁) × (N₁/N₂)² × (ISO₂/ISO₁))
            </code>
          </div>
        </div>
      )}
    </section>
  );
}
