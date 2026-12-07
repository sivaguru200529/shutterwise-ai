"use client";

import { useState, useMemo } from "react";
import type { CameraSettings } from "@/types/calculator";
import type { PhotographyAssetMap } from "@/data/photography/visual-assets";
import {
  DEFAULT_CALCULATOR_SETTINGS,
  calculateEV100,
  calculateExposureDifference,
  calculateISOAdjustedEV,
  getExposureExplanation,
  getReciprocalEquivalents,
} from "@/lib/calculator";
import { CameraDialControls } from "./CameraDialControls";
import { CalculatedEvPanel } from "./CalculatedEvPanel";
import { ExposureComparisonSection } from "./ExposureComparisonSection";
import { ExposureExamplesSection } from "./ExposureExamplesSection";
import { LearnVisuallySection } from "./LearnVisuallySection";

interface ExposureCalculatorWorkbenchProps {
  assets: PhotographyAssetMap;
}

const quickStarterPresets: Array<{
  label: string;
  settings: CameraSettings;
  tag: string;
}> = [
  {
    label: "Golden Hour Portrait",
    tag: "f/2.8 • 1/500s • ISO 100",
    settings: { aperture: 2.8, shutterSpeedSec: 1 / 500, iso: 100 },
  },
  {
    label: "Sunny 16 Baseline",
    tag: "f/16 • 1/125s • ISO 100",
    settings: { aperture: 16, shutterSpeedSec: 1 / 125, iso: 100 },
  },
  {
    label: "Dim Indoor Handheld",
    tag: "f/2 • 1/125s • ISO 1600",
    settings: { aperture: 2, shutterSpeedSec: 1 / 125, iso: 1600 },
  },
  {
    label: "Night City Tripod",
    tag: "f/8 • 15s • ISO 100",
    settings: { aperture: 8, shutterSpeedSec: 15, iso: 100 },
  },
];

export function ExposureCalculatorWorkbench({ assets }: ExposureCalculatorWorkbenchProps) {
  const [settings, setSettings] = useState<CameraSettings>(DEFAULT_CALCULATOR_SETTINGS);
  const [referenceSettings, setReferenceSettings] = useState<CameraSettings | null>(
    DEFAULT_CALCULATOR_SETTINGS
  );

  const computed = useMemo(() => {
    const ev100 = calculateEV100(settings.aperture, settings.shutterSpeedSec);
    const isoAdjustedEv = calculateISOAdjustedEV(ev100, settings.iso);
    const comparison = calculateExposureDifference(referenceSettings, settings);
    const explanation = getExposureExplanation(settings, comparison);
    const reciprocals = getReciprocalEquivalents(settings);

    return {
      ev100,
      isoAdjustedEv,
      comparison,
      explanation,
      reciprocals,
    };
  }, [settings, referenceSettings]);

  const handleSaveReference = () => {
    setReferenceSettings({ ...settings });
  };

  const handleRestoreReference = () => {
    if (referenceSettings) {
      setSettings({ ...referenceSettings });
    }
  };

  const handleClearReference = () => {
    setReferenceSettings(null);
  };

  const handleResetDefaults = () => {
    setSettings({ ...DEFAULT_CALCULATOR_SETTINGS });
    setReferenceSettings({ ...DEFAULT_CALCULATOR_SETTINGS });
  };

  const handleApplyReciprocal = (aperture: number, shutterSpeedSec: number) => {
    setSettings((prev) => ({
      ...prev,
      aperture,
      shutterSpeedSec,
    }));
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Section 1: Exposure Calculator Overview & Preset Starter Scenarios */}
      <section
        aria-labelledby="calculator-overview-heading"
        className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 shadow-md space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
              Section 1 • Interactive Exposure Calculator
            </span>
            <h2 id="calculator-overview-heading" className="mt-1 text-xl font-bold text-neutral-100">
              Explore Optical Exposure With Deterministic Math
            </h2>
            <p className="mt-1 text-xs text-neutral-400 max-w-2xl">
              Load a starting scenario or dial ISO, aperture, and shutter speed directly. All EV₁₀₀, ISO-adjusted EV, and stop differences compute locally in TypeScript without AI guesswork.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="min-h-[40px] self-start lg:self-auto rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-mono text-neutral-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
          >
            Reset Calculator
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {quickStarterPresets.map((preset) => {
            const isActive =
              settings.aperture === preset.settings.aperture &&
              Math.abs(settings.shutterSpeedSec - preset.settings.shutterSpeedSec) < 1e-6 &&
              settings.iso === preset.settings.iso;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSettings({ ...preset.settings })}
                className={`min-h-[56px] text-left rounded-xl border px-3.5 py-2.5 transition-all ${
                  isActive
                    ? "border-amber-500/60 bg-amber-500/10 text-amber-200"
                    : "border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <span className="block text-xs font-semibold text-neutral-100">{preset.label}</span>
                <span className="block text-[11px] font-mono text-neutral-400 mt-0.5">{preset.tag}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Camera Settings Controls */}
      <CameraDialControls
        settings={settings}
        explanation={computed.explanation}
        assets={assets}
        onChange={setSettings}
      />

      {/* Section 3: Calculated EV Results */}
      <CalculatedEvPanel
        settings={settings}
        ev100={computed.ev100}
        isoAdjustedEv={computed.isoAdjustedEv}
        comparison={computed.comparison}
        explanation={computed.explanation}
        reciprocals={computed.reciprocals}
        onApplyReciprocal={handleApplyReciprocal}
      />

      {/* Section 4: Exposure Comparison */}
      <ExposureComparisonSection
        currentSettings={settings}
        referenceSettings={referenceSettings}
        comparison={computed.comparison}
        onSaveReference={handleSaveReference}
        onRestoreReference={handleRestoreReference}
        onClearReference={handleClearReference}
        onResetDefaults={handleResetDefaults}
      />

      {/* Section 5: Underexposure / Correct Exposure / Overexposure */}
      <ExposureExamplesSection assets={assets} />

      {/* Section 6: Learn Visually */}
      <LearnVisuallySection assets={assets} />
    </div>
  );
}
