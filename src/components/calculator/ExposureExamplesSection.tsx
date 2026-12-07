"use client";

import type { PhotographyAssetMap } from "@/data/photography/visual-assets";
import { PhotographyLearningImage } from "@/components/photography/PhotographyLearningImage";

interface ExposureExamplesSectionProps {
  assets: PhotographyAssetMap;
}

const exposureExamples = [
  {
    id: "underexposed",
    badge: "-2 EV to -1 EV • Too Dark",
    badgeClass: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    title: "1. Underexposed Photograph",
    meaning:
      "Too few photons reached the sensor (or ISO gain was too low for the scene). Dark tones crush into featureless shadows and details disappear in muddy darkness.",
    corrections: [
      "Widen Aperture: lower f-number (e.g. f/8 → f/4 gains +2 stops).",
      "Slow Shutter Speed: double duration (e.g. 1/250s → 1/60s gains +2 stops, watch shake).",
      "Increase ISO: raise sensitivity (e.g. ISO 100 → ISO 400 gains +2 stops) when tripod isn't available.",
    ],
  },
  {
    id: "correct",
    badge: "0 EV • Balanced Exposure",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    title: "2. Correctly Exposed Photograph",
    meaning:
      "Sensor signal sits cleanly inside the histogram without losing shadow texture or clipping highlights into pure white, preserving accurate contrast and color gradients.",
    corrections: [
      "Lock exposure equilibrium using reciprocal swaps to refine aesthetics.",
      "Trade aperture for background bokeh without shifting overall brightness.",
      "Use subtle +/- EV compensation only for snowy bright scenes or dark moody backdrops.",
    ],
  },
  {
    id: "overexposed",
    badge: "+1 EV to +2 EV • Too Bright",
    badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    title: "3. Overexposed Photograph",
    meaning:
      "Excess light saturated sensor pixels past maximum capacity, causing clouds, skin highlights, and skies to clip permanently into pure blank white that editing cannot restore.",
    corrections: [
      "Decrease ISO toward Base ISO 100 first to maximize dynamic range.",
      "Speed Up Shutter: shorten duration (e.g. 1/250s → 1/1000s cuts -2 stops).",
      "Narrow Aperture: raise f-number (e.g. f/2.8 → f/5.6 cuts -2 stops).",
    ],
  },
] as const;

export function ExposureExamplesSection({ assets }: ExposureExamplesSectionProps) {
  return (
    <section
      aria-labelledby="exposure-examples-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-xl space-y-6"
    >
      <div className="border-b border-neutral-800 pb-4">
        <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
          Section 5 • Practical Exposure Examples
        </span>
        <h2 id="exposure-examples-heading" className="mt-1 text-2xl font-bold tracking-tight text-neutral-100">
          Underexposure / Correct Exposure / Overexposure
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Compare how underexposing, balancing, and overexposing affect tonal detail—and learn which Exposure Triangle dials fix each mistake.
        </p>
      </div>

      {/* Three Educational Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {exposureExamples.map((example) => (
          <article
            key={example.id}
            className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#121215] p-5 space-y-4"
          >
            <div>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold ${example.badgeClass}`}
              >
                {example.badge}
              </span>
              <h3 className="mt-3 text-lg font-bold text-neutral-100">
                {example.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                {example.meaning}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-800/90 bg-neutral-900/50 p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2 font-semibold">
                How to Correct / Adjust:
              </span>
              <ul className="space-y-1.5 text-xs text-neutral-300 list-disc list-inside">
                {example.corrections.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Visual Exposure Brightness Comparison + Light Volume Slide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <PhotographyLearningImage
          asset={assets["exposure-brightness-comparison"]}
          badge="Brightness Comparison"
        />
        <PhotographyLearningImage
          asset={assets["aperture-light-volume-comparison"]}
          badge="Aperture Light Control"
        />
      </div>

      {/* Simulation Caveat */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-3 text-xs text-neutral-400 leading-relaxed">
        <strong className="text-neutral-200 font-mono uppercase text-[11px] mr-1.5">
          Educational Notice:
        </strong>
        These examples demonstrate tonal concepts simplified for beginner learning and do not claim to simulate the exact dynamic range, metering curve, or sensor physics of a physical camera body.
      </div>
    </section>
  );
}
