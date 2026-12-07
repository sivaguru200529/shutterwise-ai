"use client";

import { useState } from "react";
import type { CameraSettings, ExposureExplanation } from "@/types/calculator";
import type { PhotographyAssetMap } from "@/data/photography/visual-assets";
import {
  APERTURE_OPTIONS,
  ISO_OPTIONS,
  SHUTTER_SPEED_OPTIONS,
  findClosestApertureOption,
  findClosestIsoOption,
  findClosestShutterOption,
} from "@/lib/calculator";
import { InfoTooltip } from "@/components/ui/InfoTooltip";
import { PhotographyLearningImage } from "@/components/photography/PhotographyLearningImage";

interface CameraDialControlsProps {
  settings: CameraSettings;
  explanation: ExposureExplanation;
  assets: PhotographyAssetMap;
  onChange: (next: CameraSettings) => void;
}

type ApertureVisualTab = "scale" | "iris" | "dof";
type ShutterVisualTab = "freeze" | "blur";
type IsoVisualTab = "action" | "landscape";

export function CameraDialControls({
  settings,
  explanation,
  assets,
  onChange,
}: CameraDialControlsProps) {
  const [apertureTab, setApertureTab] = useState<ApertureVisualTab>("scale");
  const [shutterTab, setShutterTab] = useState<ShutterVisualTab>("freeze");
  const [isoTab, setIsoTab] = useState<IsoVisualTab>("action");

  const currentApertureOpt = findClosestApertureOption(settings.aperture);
  const currentShutterOpt = findClosestShutterOption(settings.shutterSpeedSec);
  const currentIsoOpt = findClosestIsoOption(settings.iso);

  const apertureIndex = Math.max(
    0,
    APERTURE_OPTIONS.findIndex((o) => o.value === currentApertureOpt.value)
  );
  const shutterIndex = Math.max(
    0,
    SHUTTER_SPEED_OPTIONS.findIndex((o) => o.value === currentShutterOpt.value)
  );
  const isoIndex = Math.max(
    0,
    ISO_OPTIONS.findIndex((o) => o.value === currentIsoOpt.value)
  );

  const stepShutter = (delta: number) => {
    const nextIdx = Math.min(SHUTTER_SPEED_OPTIONS.length - 1, Math.max(0, shutterIndex + delta));
    onChange({ ...settings, shutterSpeedSec: SHUTTER_SPEED_OPTIONS[nextIdx].value });
  };

  const activeApertureAsset =
    apertureTab === "scale"
      ? assets["aperture-fstop-opening-scale"]
      : apertureTab === "iris"
        ? assets["aperture-iris-mechanism"]
        : assets["aperture-depth-of-field-comparison"];

  const activeShutterAsset =
    shutterTab === "freeze"
      ? assets["shutter-motion-freeze-example"]
      : assets["shutter-motion-blur-example"];

  return (
    <section aria-labelledby="controls-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-neutral-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
            Section 2 • Manual Exposure Triangle
          </span>
          <h2 id="controls-heading" className="mt-1 text-2xl font-bold tracking-tight text-neutral-100">
            Camera Settings Controls
          </h2>
          <p className="mt-1 text-xs text-neutral-400">
            Adjust ISO, Aperture, and Shutter Speed below to observe immediate light, optical depth, and noise trade-offs.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Real-Time Deterministic Math
        </span>
      </div>

      {/* A. ISO CONTROL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 shadow-md">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono font-bold text-emerald-400">
                  ISO
                </span>
                <h3 className="text-lg font-bold text-neutral-100">
                  ISO Sensitivity Control
                </h3>
                <InfoTooltip
                  label="What is ISO?"
                  content="ISO scales electronic gain applied to the image sensor readout. Raising ISO by one full step (e.g. 200 to 400) doubles effective exposure brightness (+1 stop) but amplifies electronic background noise."
                />
              </div>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-mono font-bold text-emerald-300">
                {currentIsoOpt.label} (+{currentIsoOpt.stopsAboveBase} {currentIsoOpt.stopsAboveBase === 1 ? "stop" : "stops"} vs 100)
              </span>
            </div>

            {/* Interactive ISO Selector: Dropdown + Slider + Quick Presets */}
            <div className="mt-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="flex-1">
                  <label htmlFor="iso-select" className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                    Select ISO sensitivity (ISO 100 – ISO 6400)
                  </label>
                  <select
                    id="iso-select"
                    value={isoIndex}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        iso: ISO_OPTIONS[Number(e.target.value)].value,
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm font-mono text-neutral-100 focus:border-emerald-500 focus:outline-none"
                  >
                    {ISO_OPTIONS.map((opt, idx) => (
                      <option key={opt.value} value={idx}>
                        {opt.label} (+{opt.stopsAboveBase} {opt.stopsAboveBase === 1 ? "stop" : "stops"} vs ISO 100 • {opt.noiseLevel} noise)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <label htmlFor="iso-range">Slide full-stop ISO values</label>
                <span>Clean Base ↔ High-Gain Low Light</span>
              </div>
              <input
                id="iso-range"
                type="range"
                min={0}
                max={ISO_OPTIONS.length - 1}
                step={1}
                value={isoIndex}
                onChange={(e) =>
                  onChange({
                    ...settings,
                    iso: ISO_OPTIONS[Number(e.target.value)].value,
                  })
                }
                aria-label="ISO sensitivity slider"
                aria-valuetext={currentIsoOpt.label}
                className="w-full h-2 cursor-pointer accent-emerald-400 bg-neutral-800 rounded-lg"
              />

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" role="group" aria-label="ISO presets">
                {ISO_OPTIONS.map((opt) => {
                  const active = opt.value === currentIsoOpt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChange({ ...settings, iso: opt.value })}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-mono font-semibold transition-all ${
                        active
                          ? "border-emerald-500 bg-emerald-500 text-neutral-950 shadow-sm"
                          : "border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      {opt.value}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ISO Educational Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                Sensor Sensitivity
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.iso.sensitivityDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 block mb-1">
                Brightness Impact
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.iso.brightnessDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block mb-1">
                Image Noise ({currentIsoOpt.noiseLevel})
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.iso.noiseDetail}</p>
            </div>
          </div>
        </div>

        {/* ISO Visual Comparison Column */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Visual Comparison
            </span>
            <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setIsoTab("action")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  isoTab === "action"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Action ISO
              </button>
              <button
                type="button"
                onClick={() => setIsoTab("landscape")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  isoTab === "landscape"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Landscape ISO
              </button>
            </div>
          </div>

          <PhotographyLearningImage
            asset={
              isoTab === "action"
                ? assets["iso-field-tradeoff-action"]
                : assets["iso-field-tradeoff-landscape"]
            }
            compact
          />
        </div>
      </div>

      {/* B. APERTURE CONTROL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 shadow-md">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs font-mono font-bold text-amber-400">
                  f/N
                </span>
                <h3 className="text-lg font-bold text-neutral-100">
                  Aperture Control
                </h3>
                <InfoTooltip
                  label="How f-numbers work"
                  content="The f-number is a fraction (focal length divided by entrance pupil diameter). Smaller f-numbers like f/1.4 create huge openings that flood the sensor with light and blur backgrounds. Larger f-numbers like f/16 squeeze the opening small."
                />
              </div>
              <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-mono font-bold text-amber-300">
                {currentApertureOpt.label} ({currentApertureOpt.openingSize})
              </span>
            </div>

            {/* Aperture Dropdown + Slider + Preset Buttons + Opening Indicator */}
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="aperture-select" className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                  Select aperture f-stop (f/1.4 – f/22)
                </label>
                <select
                  id="aperture-select"
                  value={apertureIndex}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      aperture: APERTURE_OPTIONS[Number(e.target.value)].value,
                    })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm font-mono text-neutral-100 focus:border-amber-500 focus:outline-none"
                >
                  {APERTURE_OPTIONS.map((opt, idx) => (
                    <option key={opt.value} value={idx}>
                      {opt.label} — {opt.openingSize}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <label htmlFor="aperture-range">Slide full-stop apertures</label>
                <span>Wide / Shallow DoF ↔ Narrow / Deep DoF</span>
              </div>

              <input
                id="aperture-range"
                type="range"
                min={0}
                max={APERTURE_OPTIONS.length - 1}
                step={1}
                value={apertureIndex}
                onChange={(e) =>
                  onChange({
                    ...settings,
                    aperture: APERTURE_OPTIONS[Number(e.target.value)].value,
                  })
                }
                aria-label="Aperture f-stop slider"
                aria-valuetext={`${currentApertureOpt.label}, ${currentApertureOpt.openingSize}`}
                className="w-full h-2 cursor-pointer accent-amber-400 bg-neutral-800 rounded-lg"
              />

              <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5" role="group" aria-label="Aperture presets">
                {APERTURE_OPTIONS.map((opt) => {
                  const active = opt.value === currentApertureOpt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChange({ ...settings, aperture: opt.value })}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-1.5 py-2 text-xs font-mono font-semibold transition-all ${
                        active
                          ? "border-amber-500 bg-amber-500 text-neutral-950 shadow-sm"
                          : "border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Relative Pupil Diameter Visual Indicator */}
              <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/50 px-3.5 py-2.5 flex items-center gap-3">
                <span className="text-[11px] font-mono text-neutral-400 whitespace-nowrap">
                  Relative Opening Size:
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-neutral-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-200"
                    style={{ width: `${currentApertureOpt.relativeDiameterPct}%` }}
                  />
                </div>
                <span className="text-xs font-mono font-semibold text-amber-300 w-10 text-right">
                  {currentApertureOpt.relativeDiameterPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Core Inverse Rule Banner */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-neutral-200 leading-relaxed">
            <span className="font-mono font-semibold text-amber-400 uppercase text-[10px] tracking-wider block mb-1">
              Core Optical Rule (Inverse F-Number Relationship)
            </span>
            Smaller f-number = larger aperture opening = more light &amp; shallower depth of field.
            Larger f-number = smaller aperture opening = less light &amp; greater depth of field.
          </div>

          {/* Aperture Explanations */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block mb-1">
                Brightness Effect
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.aperture.brightnessDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                Depth of Field
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.aperture.depthOfFieldDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 block mb-1">
                Background Blur
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.aperture.backgroundBlurDetail}</p>
            </div>
          </div>
        </div>

        {/* Aperture Illustration Column */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Supplied Illustration
            </span>
            <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setApertureTab("scale")}
                className={`rounded-md px-2 py-1 transition-colors ${
                  apertureTab === "scale"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                f-Stop Scale
              </button>
              <button
                type="button"
                onClick={() => setApertureTab("iris")}
                className={`rounded-md px-2 py-1 transition-colors ${
                  apertureTab === "iris"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Lens Iris
              </button>
              <button
                type="button"
                onClick={() => setApertureTab("dof")}
                className={`rounded-md px-2 py-1 transition-colors ${
                  apertureTab === "dof"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                DoF Effect
              </button>
            </div>
          </div>

          <PhotographyLearningImage asset={activeApertureAsset} compact />
        </div>
      </div>

      {/* C. SHUTTER SPEED CONTROL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 shadow-md">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-xs font-mono font-bold text-sky-400">
                  1/t
                </span>
                <h3 className="text-lg font-bold text-neutral-100">
                  Shutter Speed Control
                </h3>
                <InfoTooltip
                  label="How shutter speed works"
                  content="Shutter speed dictates how long light touches the digital sensor. Faster speeds (e.g. 1/2000s) block light quickly and freeze action; slower speeds (e.g. 1/4s or 4 seconds) gather abundant light while blurring moving subjects."
                />
              </div>
              <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sm font-mono font-bold text-sky-300">
                {currentShutterOpt.label}
              </span>
            </div>

            {/* Interactive Shutter Dropdown + Step Buttons + Range Slider */}
            <div className="mt-4 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="shutter-select" className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                    Select shutter duration (19 standard stops: 1/8000s to 30 seconds)
                  </label>
                  <select
                    id="shutter-select"
                    value={shutterIndex}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        shutterSpeedSec: SHUTTER_SPEED_OPTIONS[Number(e.target.value)].value,
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm font-mono text-neutral-100 focus:border-sky-500 focus:outline-none"
                  >
                    {SHUTTER_SPEED_OPTIONS.map((opt, idx) => (
                      <option key={opt.label} value={idx}>
                        {opt.label} — {opt.category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => stepShutter(-1)}
                    disabled={shutterIndex <= 0}
                    className="min-h-[44px] rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-mono text-neutral-200 hover:border-sky-500/50 hover:text-sky-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    title="Faster shutter speed (-1 stop light)"
                  >
                    ← Faster
                  </button>
                  <button
                    type="button"
                    onClick={() => stepShutter(1)}
                    disabled={shutterIndex >= SHUTTER_SPEED_OPTIONS.length - 1}
                    className="min-h-[44px] rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-mono text-neutral-200 hover:border-sky-500/50 hover:text-sky-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    title="Slower shutter speed (+1 stop light)"
                  >
                    Slower →
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>1/8000s (Freeze Motion)</span>
                  <span>{currentShutterOpt.durationDisplay}</span>
                  <span>30s (Long Exposure)</span>
                </div>
                <input
                  id="shutter-range"
                  type="range"
                  min={0}
                  max={SHUTTER_SPEED_OPTIONS.length - 1}
                  step={1}
                  value={shutterIndex}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      shutterSpeedSec: SHUTTER_SPEED_OPTIONS[Number(e.target.value)].value,
                    })
                  }
                  aria-label="Shutter speed slider"
                  aria-valuetext={`${currentShutterOpt.label}, ${currentShutterOpt.durationDisplay}`}
                  className="w-full h-2 cursor-pointer accent-sky-400 bg-neutral-800 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Shutter Speed Educational Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                Exposure Duration
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.shutterSpeed.durationDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 block mb-1">
                Brightness Effect
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.shutterSpeed.brightnessDetail}</p>
            </div>
            <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/60 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block mb-1">
                Freeze vs. Motion Blur
              </span>
              <p className="text-neutral-200 leading-relaxed">{explanation.shutterSpeed.motionDetail}</p>
            </div>
          </div>
        </div>

        {/* Shutter Visual Examples */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Motion Behavior Visual
            </span>
            <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setShutterTab("freeze")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  shutterTab === "freeze"
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Motion Freeze
              </button>
              <button
                type="button"
                onClick={() => setShutterTab("blur")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  shutterTab === "blur"
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Slow Shutter Blur
              </button>
            </div>
          </div>

          <PhotographyLearningImage asset={activeShutterAsset} compact />
        </div>
      </div>
    </section>
  );
}
