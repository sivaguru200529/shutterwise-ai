"use client";

import { useMemo, useState } from "react";
import type { HistogramData } from "@/types/explore";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

type HistogramMode = "luminance" | "rgb" | "red" | "green" | "blue";

const SVG_W = 512;
const SVG_H = 170;

function buildHistogramPolygonPath(bins: number[], maxCount: number): string {
  const safeMax = Math.max(1, maxCount);
  const stepX = SVG_W / 255;
  const pts: string[] = [`0,${SVG_H}`];

  for (let i = 0; i < 256; i++) {
    const val = bins[i] ?? 0;
    const x = (i * stepX).toFixed(2);
    const ratio = Math.min(1, val / safeMax);
    const y = (SVG_H - ratio * (SVG_H - 12)).toFixed(2);
    pts.push(`${x},${y}`);
  }

  pts.push(`${SVG_W},${SVG_H}`);
  return pts.join(" ");
}

export function HistogramViewer({ histogram }: { histogram: HistogramData }) {
  const [mode, setMode] = useState<HistogramMode>("luminance");

  const modeTabs: { id: HistogramMode; label: string }[] = [
    { id: "luminance", label: "Luminance" },
    { id: "rgb", label: "RGB Overlay" },
    { id: "red", label: "Red" },
    { id: "green", label: "Green" },
    { id: "blue", label: "Blue" },
  ];

  const { lumaPath, redPath, greenPath, bluePath } = useMemo(
    () => ({
      lumaPath: buildHistogramPolygonPath(
        histogram.luminance,
        histogram.maxLuminanceCount
      ),
      redPath: buildHistogramPolygonPath(
        histogram.red,
        histogram.maxChannelCount
      ),
      greenPath: buildHistogramPolygonPath(
        histogram.green,
        histogram.maxChannelCount
      ),
      bluePath: buildHistogramPolygonPath(
        histogram.blue,
        histogram.maxChannelCount
      ),
    }),
    [histogram]
  );

  return (
    <section
      aria-labelledby="histogram-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h3 id="histogram-heading" className="text-base font-bold text-white">
            Decoded Pixel Histogram
          </h3>
          <InfoTooltip
            label="What this histogram displays"
            content="Maps 256 brightness levels (0 pure black on left to 255 pure white on right) from decoded sRGB browser pixels across opaque regions."
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Histogram channels">
          {modeTabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-mono transition-colors ${
                  active
                    ? "border-amber-500 bg-amber-500 text-neutral-950 font-bold"
                    : "border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-neutral-500"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Graph Container */}
      <div className="rounded-xl border border-neutral-800 bg-[#0c0c0f] p-3">
        {histogram.analyzedOpaquePixels === 0 ? (
          <div className="flex h-40 items-center justify-center text-xs text-neutral-400">
            No opaque pixels detected in this image to plot a tonal histogram.
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="h-44 w-full select-none"
            role="img"
            aria-label={`${mode} pixel intensity histogram from 0 to 255`}
          >
            {/* Subtle vertical zone dividers at Shadows (64), Midtones (128), Highlights (192) */}
            <line x1={SVG_W * 0.25} y1="0" x2={SVG_W * 0.25} y2={SVG_H} stroke="#27272a" strokeDasharray="3 3" />
            <line x1={SVG_W * 0.5} y1="0" x2={SVG_W * 0.5} y2={SVG_H} stroke="#27272a" strokeDasharray="3 3" />
            <line x1={SVG_W * 0.75} y1="0" x2={SVG_W * 0.75} y2={SVG_H} stroke="#27272a" strokeDasharray="3 3" />

            {mode === "luminance" && (
              <polygon
                points={lumaPath}
                fill="rgba(245, 158, 11, 0.42)"
                stroke="#f59e0b"
                strokeWidth="1.2"
              />
            )}

            {(mode === "rgb" || mode === "red") && (
              <polygon
                points={redPath}
                fill="rgba(239, 68, 68, 0.34)"
                stroke="#f87171"
                strokeWidth="1.1"
              />
            )}

            {(mode === "rgb" || mode === "green") && (
              <polygon
                points={greenPath}
                fill="rgba(34, 197, 94, 0.34)"
                stroke="#4ade80"
                strokeWidth="1.1"
              />
            )}

            {(mode === "rgb" || mode === "blue") && (
              <polygon
                points={bluePath}
                fill="rgba(59, 130, 246, 0.34)"
                stroke="#60a5fa"
                strokeWidth="1.1"
              />
            )}
          </svg>
        )}

        <div className="mt-2 flex justify-between text-[10px] font-mono text-neutral-500">
          <span>0 · Blacks / Shadows</span>
          <span>128 · Midtones</span>
          <span>Highlights / Whites · 255</span>
        </div>
      </div>

      <p className="text-[11px] text-neutral-400">
        Sampled {histogram.analyzedOpaquePixels.toLocaleString()} opaque decoded sRGB pixels cleanly in browser RAM.
      </p>
    </section>
  );
}
