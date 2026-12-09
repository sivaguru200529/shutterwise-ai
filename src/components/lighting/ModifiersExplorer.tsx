"use client";

import { useState } from "react";
import type { LightModifierComparison } from "@/types/lighting";

export function ModifiersExplorer({
  modifiers,
}: {
  modifiers: readonly LightModifierComparison[];
}) {
  const [selectedId, setSelectedId] = useState<LightModifierComparison["id"]>("softbox");
  const active = modifiers.find((m) => m.id === selectedId) ?? modifiers[0];

  return (
    <div className="space-y-6">
      {/* Modifier Selector Buttons */}
      <div
        role="tablist"
        aria-label="Light modifier comparison selector"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
      >
        {modifiers.map((mod) => {
          const isSelected = mod.id === active.id;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(mod.id)}
              className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all ${
                isSelected
                  ? "border-amber-500 bg-amber-500 text-neutral-950 shadow-sm"
                  : "border-neutral-800 bg-[#161619] text-neutral-200 hover:border-neutral-600"
              }`}
            >
              {mod.name}
            </button>
          );
        })}
      </div>

      {/* Selected Modifier Interactive Panel */}
      <div
        role="tabpanel"
        aria-label={active.name}
        className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-4">
          <div>
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono text-sky-300">
              {active.directionalityControl} · ~{active.beamSpreadDeg}° Typical Beam Spread
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold text-white">{active.name}</h2>
            <p className="mt-1 text-sm font-medium text-amber-400">{active.mainPurpose}</p>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#121215] px-4 py-3 text-center min-w-[140px]">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              Conceptual Softness
            </span>
            <span className="mt-1 block text-xl font-black font-mono text-amber-400">
              {active.softnessRating}/100
            </span>
          </div>
        </div>

        {/* Visual Gauges */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">Typical Shadow Softness Potential</span>
              <span className="text-emerald-300">{active.softnessRating}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${active.softnessRating}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">Beam Spill Angle Spread</span>
              <span className="text-sky-300">{active.beamSpreadDeg}° of 145°</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-800">
              <div
                className="h-full rounded-full bg-sky-400 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((active.beamSpreadDeg / 145) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-neutral-800 bg-[#121215] p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              How It Alters Light Physics
            </h3>
            <p className="text-sm leading-relaxed text-neutral-300">{active.howItChangesLight}</p>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#121215] p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Recommended Usage &amp; Placement
            </h3>
            <p className="text-sm leading-relaxed text-neutral-300">{active.recommendedUsage}</p>
          </div>
        </div>

        {/* Example Scenarios */}
        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
            Field Photography Scenarios
          </h3>
          <div className="flex flex-wrap gap-2">
            {active.exampleScenarios.map((scenario) => (
              <span
                key={scenario}
                className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-200"
              >
                {scenario}
              </span>
            ))}
          </div>
        </div>

        {/* Non-universal Size & Distance Caveat */}
        <div
          role="note"
          className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
        >
          <strong className="uppercase tracking-wider text-amber-300">
            Important Size, Distance &amp; Source Law:{" "}
          </strong>
          {active.relativeSizeAndPositionCaveat}
        </div>
      </div>

      {/* Quick Side-by-Side Comparison Matrix */}
      <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 overflow-x-auto">
        <h3 className="mb-4 text-base font-bold text-white">Quick Modifier Reference Table</h3>
        <table className="w-full min-w-[600px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-neutral-800 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              <th className="py-3 pr-4">Modifier</th>
              <th className="py-3 px-4">Main Purpose</th>
              <th className="py-3 px-4">Control</th>
              <th className="py-3 pl-4">Beam Spread</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/70">
            {modifiers.map((m) => (
              <tr key={m.id} className="hover:bg-neutral-900/50">
                <td className="py-3 pr-4 font-semibold text-white">
                  <button
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className="underline decoration-neutral-700 underline-offset-4 hover:text-amber-400"
                  >
                    {m.name}
                  </button>
                </td>
                <td className="py-3 px-4 text-neutral-300">{m.mainPurpose}</td>
                <td className="py-3 px-4 font-mono text-sky-300">{m.directionalityControl}</td>
                <td className="py-3 pl-4 font-mono text-neutral-400">~{m.beamSpreadDeg}°</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
