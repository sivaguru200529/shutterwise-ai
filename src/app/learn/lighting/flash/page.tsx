import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  FLASH_CONCEPT_LESSONS,
  FLASH_PRACTICAL_EXAMPLES,
} from "@/data/lighting/portrait-genres-flash-wb";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Flash Photography Fundamentals — ShutterWise AI",
  description:
    "Beginner guide covering TTL vs Manual flash, Flash Exposure Compensation, Bounce vs Direct flash, Flash Sync Speed, High-Speed Sync, and Slow Sync dual-exposure control.",
};

export default function FlashPhotographyPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 9"
        title="Flash Photography Fundamentals"
        description="Learn why flash exposures follow a two-part equation: shutter speed governs continuous ambient room light while aperture, ISO, power, and distance govern the instantaneous flash burst."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="Flash Photography"
          itemId="lighting:flash"
        />

        {/* Dual Exposure Rule Banner */}
        <section
          aria-labelledby="dual-exposure-law-heading"
          className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 via-[#161619] to-[#121215] p-6 sm:p-8 space-y-4"
        >
          <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-violet-300">
            The Foundational Strobe Principle
          </span>
          <h2 id="dual-exposure-law-heading" className="text-2xl font-bold text-white">
            Two Simultaneous Exposures Inside One Single Shutter Click
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-1.5">
              <h3 className="text-sm font-bold text-amber-300">Flash Exposure Controls</h3>
              <p className="text-xs leading-relaxed text-neutral-300">
                Governed primarily by <strong>Aperture + ISO + Flash Power + Strobe Distance</strong>. Changing Shutter Speed inside normal Flash Sync bounds (`e.g. 1/30s vs 1/200s`) keeps the instantaneous flash burst nearly unchanged!
              </p>
            </div>
            <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-1.5">
              <h3 className="text-sm font-bold text-sky-300">Ambient Background Exposure Controls</h3>
              <p className="text-xs leading-relaxed text-neutral-300">
                Governed by <strong>Shutter Speed + Aperture + ISO</strong>. Dragging shutter slower illuminates moody twilight city lights cleanly while keeping foreground subjects sharp on the split-second flash pulse!
              </p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">
            Hardware compatibility reminder: maximum Flash Sync Speed (`1/160s`–`1/250s` typical focal-plane vs faster leaf shutters), TTL protocols, and High-Speed Sync (HSS) vary significantly across camera brands and flash triggers—do not assume all camera bodies share identical sync limits or wireless protocols.
          </p>
        </section>

        {/* Core Flash Concepts Grid */}
        <section aria-labelledby="flash-concepts-heading" className="space-y-5">
          <h2 id="flash-concepts-heading" className="text-2xl font-bold text-white">
            Six Core Flash Systems &amp; Techniques
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FLASH_CONCEPT_LESSONS.map((concept) => (
              <article
                key={concept.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                    {concept.badge}
                  </span>
                  <h3 className="text-lg font-bold text-white">{concept.title}</h3>
                  <p className="text-xs leading-relaxed text-neutral-200 sm:text-sm">
                    {concept.explanation}
                  </p>
                  <p className="rounded-xl border border-neutral-800 bg-[#121215] p-3 text-xs leading-relaxed text-neutral-300">
                    <strong className="text-sky-300">How it works in practice: </strong>
                    {concept.howItWorks}
                  </p>
                </div>

                <div className="space-y-2 border-t border-neutral-800 pt-3 text-xs">
                  <p className="text-emerald-300">
                    <strong>Best for:</strong> {concept.practicalUseCases.join(" · ")}
                  </p>
                  <p className="text-neutral-400">
                    <strong className="text-neutral-300">Gear caveat:</strong>{" "}
                    {concept.hardwareAndCompatibilityNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4 Practical Flash Field Examples */}
        <section aria-labelledby="flash-examples-heading" className="space-y-5">
          <h2 id="flash-examples-heading" className="text-2xl font-bold text-white">
            Practical Real-World Flash Recipes
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FLASH_PRACTICAL_EXAMPLES.map((ex) => (
              <div
                key={ex.title}
                className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-3"
              >
                <h3 className="text-base font-bold text-white">{ex.title}</h3>
                <p className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 font-mono text-xs text-amber-200">
                  {ex.settings}
                </p>
                <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
                  {ex.whyItWorks}
                </p>
              </div>
            ))}
          </div>
        </section>

        <LightingAiMentorCard
          topicTitle="Flash Photography"
          prompts={[
            "How does bouncing flash off an indoor white ceiling compare to firing bare flash straight ahead?",
            "Why does exceeding Flash Sync Speed create a black stripe on my photo, and when do I need HSS?",
            "Explain how to balance Blue Hour twilight background brightness with crisp foreground flash portraits.",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/white-balance"
          prevLabel="Color Temperature & White Balance"
          nextHref="/learn/lighting/challenges"
          nextLabel="8 Practical Lighting Challenges"
        />
      </div>
    </div>
  );
}
