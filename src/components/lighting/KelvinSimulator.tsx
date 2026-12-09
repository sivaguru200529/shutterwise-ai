"use client";

import { useState } from "react";
import {
  KELVIN_PRESETS,
  evaluateKelvinColorTemperature,
} from "@/data/lighting/portrait-genres-flash-wb";

export function KelvinSimulator() {
  const [kelvin, setKelvin] = useState(5500);
  const evaluation = evaluateKelvinColorTemperature(kelvin);

  // Percentage cursor across 1,800K..9,000K spectrum bar
  const cursorPct = Math.round(((evaluation.kelvin - 1800) / (9000 - 1800)) * 100);

  return (
    <section
      aria-labelledby="kelvin-simulator-heading"
      className="rounded-2xl border border-amber-500/30 bg-[#161619] p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-4">
        <div>
          <span className="rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-[11px] font-mono font-bold text-amber-300">
            Interactive Kelvin Scale Explorer
          </span>
          <h2 id="kelvin-simulator-heading" className="mt-2.5 text-2xl font-bold text-white">
            Warm-to-Cool Color Temperature Lab
          </h2>
          <p className="mt-1 text-xs text-neutral-400">
            Approximate educational Kelvin values illustrating how incident light hue and White Balance interact.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-[#111114] px-5 py-3 text-center">
          <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
            Approx. Incident Kelvin
          </span>
          <span className="block text-2xl font-black font-mono text-amber-400">
            ~{evaluation.kelvin.toLocaleString()}K
          </span>
        </div>
      </div>

      {/* Approximate Spectrum Slider + Color Gradient Bar */}
      <div className="space-y-3">
        <div
          className="relative h-5 w-full rounded-full border border-neutral-700 overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #ff7b1c 0%, #ffb74d 24%, #ffffff 52%, #cfe4ff 76%, #74a9ff 100%)",
          }}
        >
          <div
            className="absolute top-0 bottom-0 w-1.5 -translate-x-1/2 bg-neutral-950 ring-2 ring-white transition-all"
            style={{ left: `${cursorPct}%` }}
            aria-hidden="true"
          />
        </div>

        <label htmlFor="kelvin-range" className="sr-only">
          Adjust approximate Kelvin color temperature between 1800K and 9000K
        </label>
        <input
          id="kelvin-range"
          type="range"
          min={1800}
          max={9000}
          step={100}
          value={kelvin}
          onChange={(e) => setKelvin(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />

        <div className="flex flex-wrap gap-2">
          {KELVIN_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setKelvin(preset.approxKelvin)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                Math.abs(kelvin - preset.approxKelvin) <= 250
                  ? "border-amber-500 bg-amber-500 text-neutral-950 font-semibold"
                  : "border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-neutral-500"
              }`}
            >
              {preset.label} (~{preset.approxKelvin.toLocaleString()}K)
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Color Swatch Preview */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#121215] p-5 space-y-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Incident Ambient Cast Preview
            </span>
            <h3 className="mt-1 text-base font-bold text-white">{evaluation.lightCategory}</h3>
          </div>

          <div
            className="flex h-28 w-full items-center justify-center rounded-xl border border-neutral-700/70 shadow-inner transition-colors duration-300"
            style={{ backgroundColor: evaluation.sourceLightHex }}
          >
            <span className="rounded-lg bg-black/75 px-3 py-1 font-mono text-xs font-bold text-white">
              ~{evaluation.kelvin}K Source Glow
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-400">
            Rendered on a neutral neutral-daylight (`5,500K`) camera frame.
          </p>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#121215] p-5 space-y-4">
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
              Expected Camera &amp; White Balance Result
            </h3>
            <p className="text-sm leading-relaxed text-neutral-200">
              {evaluation.daylightWbCastNote}
            </p>
            <p className="rounded-xl border border-neutral-800 bg-[#161619] p-4 text-xs leading-relaxed text-neutral-300">
              {evaluation.wbMatchingExplanation}
            </p>
          </div>
          <p className="text-[11px] font-mono text-neutral-500">
            Note: Exact bulb spectral tint varies by manufacturer (CRI/tint green-magenta shift), atmospheric smog, and altitude.
          </p>
        </div>
      </div>
    </section>
  );
}
