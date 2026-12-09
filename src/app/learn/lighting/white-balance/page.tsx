import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { KelvinSimulator } from "@/components/lighting/KelvinSimulator";
import { WHITE_BALANCE_MODES } from "@/data/lighting/portrait-genres-flash-wb";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Color Temperature & White Balance — ShutterWise AI",
  description:
    "Explore the Kelvin temperature scale interactively across candlelight, tungsten, daylight, cloudy, shade, fluorescent, Auto WB, and Custom White Balance.",
};

export default function WhiteBalancePage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 8"
        title="Color Temperature & White Balance"
        description="Understand why orange tungsten bulbs and blue shade happen on camera sensors—and how matching (or intentionally keeping) White Balance alters emotion."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="White Balance & Kelvin"
          itemId="lighting:white-balance"
        />

        {/* Interactive Kelvin Range Control */}
        <KelvinSimulator />

        {/* WB Presets Reference */}
        <section aria-labelledby="wb-presets-heading" className="space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
              Camera White Balance Presets
            </span>
            <h2 id="wb-presets-heading" className="mt-1 text-2xl font-bold text-white">
              How Each White Balance Setting Compensates
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Remember the opposite rule: setting a HIGH camera Kelvin (Cloudy/Shade) adds WARM amber to counter chilly skies; setting a LOW Kelvin (Tungsten) adds COOL blue to calm orange bulbs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHITE_BALANCE_MODES.map((wb) => (
              <article
                key={wb.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{wb.modeName}</h3>
                    <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-mono text-amber-300">
                      {wb.approxCalibrationKelvin}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-neutral-300">
                    <strong className="text-sky-300">Intended light: </strong>
                    {wb.intendedLightSource}
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    <strong className="text-emerald-300">Neutral result: </strong>
                    {wb.visualEffectIfNeutral}
                  </p>
                </div>

                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs leading-relaxed text-rose-200">
                  <strong>Wrong-scene effect: </strong>
                  {wb.effectIfUsedOnWrongScene}
                </div>
              </article>
            ))}
          </div>
        </section>

        <LightingAiMentorCard
          topicTitle="Color Temperature & White Balance"
          prompts={[
            "Why should I shoot RAW if I shoot indoors under tricky mixed fluorescent and window lighting?",
            "How does Daylight White Balance help keep Golden Hour sunsets warm instead of turning neutral gray?",
            "Explain how a gray card works for setting Custom White Balance cleanly.",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/genres"
          prevLabel="Lighting Across 8 Genres"
          nextHref="/learn/lighting/flash"
          nextLabel="Flash Photography Fundamentals"
        />
      </div>
    </div>
  );
}
