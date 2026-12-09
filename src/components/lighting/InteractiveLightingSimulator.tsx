"use client";

import { useState } from "react";
import Link from "next/link";
import type {
  LightingSimulatorState,
  SimulatorColorTemp,
  SimulatorDirection,
  SimulatorDistance,
  SimulatorQuality,
} from "@/types/lighting";
import {
  DEFAULT_SIMULATOR_STATE,
  SIMULATOR_CONCEPTUAL_DISCLAIMER,
  analyzeLightingSetup,
  getDirectionDegrees,
} from "@/data/lighting/simulator-engine";
import { LightingDiagramSvg } from "@/components/lighting/LightingDiagramSvg";

const DIRECTIONS: { id: SimulatorDirection; label: string }[] = [
  { id: "front", label: "Front (0°)" },
  { id: "left", label: "45° Left" },
  { id: "side", label: "90° Side" },
  { id: "right", label: "45° Right" },
  { id: "back", label: "Backlight (180°)" },
  { id: "top", label: "Overhead Top" },
];

const DISTANCES: { id: SimulatorDistance; label: string }[] = [
  { id: "near", label: "Near (Close)" },
  { id: "medium", label: "Medium" },
  { id: "far", label: "Far" },
];

const QUALITIES: { id: SimulatorQuality; label: string }[] = [
  { id: "soft", label: "Soft Diffused" },
  { id: "hard", label: "Hard Point" },
];

const COLOR_TEMPS: { id: SimulatorColorTemp; label: string; dotClass: string }[] = [
  { id: "warm", label: "Warm (~3,200K)", dotClass: "bg-amber-400" },
  { id: "neutral", label: "Neutral (~5,500K)", dotClass: "bg-slate-100" },
  { id: "cool", label: "Cool (~7,500K)", dotClass: "bg-sky-400" },
];

const SIMULATOR_PRESETS: { name: string; state: LightingSimulatorState }[] = [
  {
    name: "Soft Side Window",
    state: {
      direction: "left",
      distance: "near",
      quality: "soft",
      intensity: 80,
      colorTemperature: "neutral",
      reflectorEnabled: true,
    },
  },
  {
    name: "Golden Sunset Rim + Fill",
    state: {
      direction: "back",
      distance: "far",
      quality: "hard",
      intensity: 85,
      colorTemperature: "warm",
      reflectorEnabled: true,
    },
  },
  {
    name: "Dramatic Low-Key Split",
    state: {
      direction: "side",
      distance: "near",
      quality: "hard",
      intensity: 90,
      colorTemperature: "neutral",
      reflectorEnabled: false,
    },
  },
  {
    name: "Harsh Noon Top Challenge",
    state: {
      direction: "top",
      distance: "far",
      quality: "hard",
      intensity: 95,
      colorTemperature: "neutral",
      reflectorEnabled: false,
    },
  },
];

export function InteractiveLightingSimulator() {
  const [state, setState] = useState<LightingSimulatorState>(DEFAULT_SIMULATOR_STATE);
  const analysis = analyzeLightingSetup(state);
  const angleDeg = getDirectionDegrees(state.direction);

  // Compute CSS radial gradient offsets on conceptual subject sphere preview
  const horizPct =
    state.direction === "front"
      ? 50
      : state.direction === "left"
        ? 25
        : state.direction === "right"
          ? 75
          : state.direction === "side"
            ? 90
            : state.direction === "top"
              ? 50
              : 50;
  const vertPct =
    state.direction === "top" ? 12 : state.direction === "back" ? 18 : 44;

  const brightnessRatio = analysis.effectiveSubjectBrightnessPct / 100;
  const litRgb =
    state.colorTemperature === "warm"
      ? "251, 191, 36"
      : state.colorTemperature === "cool"
        ? "147, 197, 253"
        : "248, 250, 252";

  const shadowAlpha = Math.max(0.18, 0.94 - analysis.fillLiftPct / 105);
  const blurStopPct = state.quality === "soft" && state.distance !== "far" ? 72 : 34;

  const sphereGradient =
    state.direction === "back"
      ? `radial-gradient(circle at 50% 50%, rgba(20,20,25,${0.95 - (analysis.fillLiftPct / 180)}) 58%, rgba(${litRgb}, ${0.55 * brightnessRatio}) 92%, rgba(${litRgb}, ${0.85 * brightnessRatio}) 100%)`
      : `radial-gradient(circle at ${horizPct}% ${vertPct}%, rgba(${litRgb}, ${0.95 * brightnessRatio}) 5%, rgba(${litRgb}, ${0.55 * brightnessRatio}) ${Math.round(blurStopPct * 0.55)}%, rgba(20, 20, 25, ${shadowAlpha}) ${blurStopPct}%, rgba(10, 10, 13, 0.96) 100%)`;

  const askAiPrompt = encodeURIComponent(
    `I simulated a ${state.quality} ${state.colorTemperature} light at ${state.direction} angle and ${state.distance} distance with reflector ${state.reflectorEnabled ? "enabled" : "disabled"}. How do these optical settings behave in a real camera shoot?`
  );

  return (
    <div className="space-y-8">
      {/* Conceptual Disclaimer Banner */}
      <div
        role="note"
        className="rounded-2xl border border-sky-500/30 bg-sky-500/10 px-5 py-3.5 text-xs leading-relaxed text-sky-100"
      >
        {SIMULATOR_CONCEPTUAL_DISCLAIMER}
      </div>

      {/* Quick Scenario Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-800 bg-[#161619] p-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mr-1">
            Quick Setups:
          </span>
          {SIMULATOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => setState(preset.state)}
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setState(DEFAULT_SIMULATOR_STATE)}
          className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
        >
          Reset Default
        </button>
      </div>

      {/* Main Split Workspace: Visual Diagram + Sphere Modeling Preview (Left/Top) + Interactive Controls (Right) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Visual Diagrams & Readouts */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">Live 2D Overhead Studio Plan</h2>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono font-semibold text-amber-300">
                {analysis.contrastLevel}
              </span>
            </div>

            <LightingDiagramSvg
              lightAngleDeg={angleDeg}
              quality={state.quality}
              distance={state.distance}
              colorTemperature={state.colorTemperature}
              intensity={state.intensity}
              directionMode={state.direction}
              showReflector={state.reflectorEnabled}
              title="Interactive conceptual 2D studio light setup schematic"
            />

            {/* Subject Shading & Catchlight Conceptual Sphere */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-center rounded-xl border border-neutral-800 bg-[#111114] p-4">
              <div className="sm:col-span-4 flex flex-col items-center justify-center">
                <div
                  aria-label="Conceptual subject shadow and highlight gradient sphere"
                  className="relative h-28 w-28 rounded-full border border-neutral-700 shadow-inner transition-all duration-300"
                  style={{ background: sphereGradient }}
                />
                <span className="mt-2 text-[10px] font-mono text-neutral-400">
                  Shadow &amp; Specular Model Preview
                </span>
              </div>

              <div className="sm:col-span-8 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl border border-neutral-800 bg-[#161619] p-3">
                    <span className="block text-[10px] font-mono uppercase text-neutral-500">
                      Subject Key Power
                    </span>
                    <span className="mt-0.5 block text-lg font-black font-mono text-amber-400">
                      {analysis.effectiveSubjectBrightnessPct}%
                    </span>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-[#161619] p-3">
                    <span className="block text-[10px] font-mono uppercase text-neutral-500">
                      Shadow Side Lift
                    </span>
                    <span className="mt-0.5 block text-lg font-black font-mono text-emerald-400">
                      {analysis.fillLiftPct}%
                    </span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-neutral-300">
                  <strong className="text-white">Color Temperature: </strong>
                  {analysis.kelvinApproxLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Dynamic Explanations */}
          <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Optical &amp; Shadow Analysis</h3>
            <p className="text-xs font-mono text-amber-300">{analysis.lightingSummary}</p>

            <div className="space-y-3 text-xs leading-relaxed text-neutral-300 sm:text-sm">
              <p>
                <strong className="text-white">Shadows &amp; Contrast: </strong>
                {analysis.shadowBehavior}
              </p>
              <p>
                <strong className="text-sky-300">Apparent Light-Size Physics: </strong>
                {analysis.apparentSizeNote}
              </p>
              <p>
                <strong className="text-emerald-300">Distance Falloff: </strong>
                {analysis.falloffSpeed}
              </p>
            </div>

            <div className="border-t border-neutral-800 pt-4 space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                Recommended Genres / Uses
              </span>
              <ul className="space-y-1 text-xs text-neutral-300">
                {analysis.recommendedUseCases.map((u, idx) => (
                  <li key={idx}>• {u}</li>
                ))}
              </ul>
              <div className="mt-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-100">
                <strong className="text-amber-300">Field Tip: </strong>
                {analysis.watchOutTip}
              </div>
            </div>
          </div>
        </div>

        {/* Control Deck */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-6">
            <h2 className="text-lg font-bold text-white border-b border-neutral-800 pb-3">
              Simulator Light Controls
            </h2>

            {/* 1. Light Direction */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                1. Light Direction
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {DIRECTIONS.map((dir) => (
                  <button
                    key={dir.id}
                    type="button"
                    aria-pressed={state.direction === dir.id}
                    onClick={() => setState((prev) => ({ ...prev, direction: dir.id }))}
                    className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      state.direction === dir.id
                        ? "border-amber-500 bg-amber-500 text-neutral-950"
                        : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    {dir.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 2. Light Distance */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                2. Light Distance (Falloff &amp; Apparent Size)
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {DISTANCES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={state.distance === d.id}
                    onClick={() => setState((prev) => ({ ...prev, distance: d.id }))}
                    className={`min-h-[40px] rounded-xl border px-2 py-2 text-xs font-semibold transition-all ${
                      state.distance === d.id
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 3. Light Quality */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                3. Light Quality (Emitter Size)
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {QUALITIES.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    aria-pressed={state.quality === q.id}
                    onClick={() => setState((prev) => ({ ...prev, quality: q.id }))}
                    className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      state.quality === q.id
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                        : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 4. Light Intensity Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <label htmlFor="sim-intensity" className="uppercase tracking-wider text-neutral-300">
                  4. Light Intensity Output
                </label>
                <span className="font-bold text-amber-400">{state.intensity}%</span>
              </div>
              <input
                id="sim-intensity"
                type="range"
                min={10}
                max={100}
                step={5}
                value={state.intensity}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, intensity: Number(e.target.value) }))
                }
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* 5. Color Temperature */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                5. Color Temperature
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {COLOR_TEMPS.map((ct) => (
                  <button
                    key={ct.id}
                    type="button"
                    aria-pressed={state.colorTemperature === ct.id}
                    onClick={() =>
                      setState((prev) => ({ ...prev, colorTemperature: ct.id }))
                    }
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-all ${
                      state.colorTemperature === ct.id
                        ? "border-amber-400 bg-neutral-800 text-white"
                        : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${ct.dotClass}`} />
                    <span>{ct.label.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 6. Reflector Fill Toggle */}
            <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-[#121215] p-4">
              <div>
                <span className="block text-xs font-bold text-white">6. Opposite Bounce Reflector</span>
                <span className="text-[11px] text-neutral-400">
                  Lifts deep shadow cheek naturally by 1–2 stops
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.reflectorEnabled}
                onClick={() =>
                  setState((prev) => ({ ...prev, reflectorEnabled: !prev.reflectorEnabled }))
                }
                className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  state.reflectorEnabled
                    ? "border-emerald-400 bg-emerald-500 text-neutral-950"
                    : "border-neutral-700 bg-neutral-800 text-neutral-300"
                }`}
              >
                {state.reflectorEnabled ? "Enabled" : "Disabled"}
              </button>
            </div>

            <Link
              href={`/chat?prompt=${askAiPrompt}`}
              className="flex w-full min-h-[44px] items-center justify-center rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-neutral-950 transition-colors hover:bg-amber-400"
            >
              Ask AI Mentor About This Setup →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
