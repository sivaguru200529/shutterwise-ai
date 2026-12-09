import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import {
  LIGHT_PROPERTIES,
  HARD_VS_SOFT_SUMMARY,
  LIGHT_DIRECTIONS,
} from "@/data/lighting/fundamentals";
import { DirectionsExplorer } from "@/components/lighting/DirectionsExplorer";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Lighting Fundamentals & Directions — ShutterWise AI",
  description:
    "Master the 6 properties of photographic light, hard vs soft relative light-source size law, and interactive setup diagrams across 10 light directions.",
};

export default function LightingFundamentalsPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 1"
        title="Lighting Fundamentals & Direction"
        description="Learn the core physical laws governing brightness, contrast falloff, apparent light size, and how moving a single light transforms three-dimensional subject shapes."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="Fundamentals & Directions"
          itemId="lighting:fundamentals"
        />

        {/* A. Six Properties of Light */}
        <section aria-labelledby="properties-heading" className="space-y-5">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
              Part A · Core Optics
            </span>
            <h2 id="properties-heading" className="mt-1 text-2xl font-bold text-white">
              The 6 Core Properties of Photographic Light
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {LIGHT_PROPERTIES.map((prop) => (
              <div
                key={prop.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-white">{prop.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {prop.simpleExplanation}
                  </p>
                  <p className="mt-3 rounded-xl border border-neutral-800 bg-[#121215] p-3.5 text-xs leading-relaxed text-neutral-300">
                    <strong className="text-sky-300">Why it matters: </strong>
                    {prop.whyItMatters}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-400">
                    <strong className="text-neutral-200">Practical example: </strong>
                    {prop.practicalExample}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 border-t border-neutral-800 pt-4 text-xs">
                  <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 px-3 py-2 text-rose-200">
                    <strong>Common mistake: </strong>
                    {prop.commonMistake}
                  </div>
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-emerald-200">
                    <strong>How to improve: </strong>
                    {prop.howToImprove}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* B. Hard Light vs Soft Light */}
        <section aria-labelledby="hard-soft-heading" className="space-y-6">
          <div className="rounded-2xl border border-amber-500/30 bg-[#161619] p-6 sm:p-8 space-y-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
              Part B · Quality &amp; Penumbra Physics
            </span>
            <h2 id="hard-soft-heading" className="text-2xl font-bold text-white">
              Hard Light vs. Soft Light
            </h2>
            <p className="text-sm font-semibold text-amber-300">{HARD_VS_SOFT_SUMMARY.ruleTitle}</p>
            <p className="text-sm leading-relaxed text-neutral-300">
              {HARD_VS_SOFT_SUMMARY.explanation}
            </p>
            <p className="rounded-xl border border-sky-500/25 bg-sky-500/10 p-4 text-xs leading-relaxed text-sky-100">
              <strong>Distance &amp; Diffuser Effect: </strong>
              {HARD_VS_SOFT_SUMMARY.distanceLaw}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <span className="inline-flex rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[11px] font-mono font-bold text-rose-300">
                Hard Light · Sharp Defined Shadows
              </span>
              <SafePhotographyImage
                src={HARD_VS_SOFT_SUMMARY.hardImage.src}
                alt={HARD_VS_SOFT_SUMMARY.hardImage.alt}
                caption={HARD_VS_SOFT_SUMMARY.hardImage.caption}
                aspectRatio="3/2"
                fit="cover"
              />
            </div>

            <div className="space-y-2">
              <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-bold text-emerald-300">
                Soft Light · Gradual Wrapping Shadows
              </span>
              <SafePhotographyImage
                src={HARD_VS_SOFT_SUMMARY.softImage.src}
                alt={HARD_VS_SOFT_SUMMARY.softImage.alt}
                caption={HARD_VS_SOFT_SUMMARY.softImage.caption}
                aspectRatio="3/2"
                fit="cover"
              />
            </div>
          </div>
        </section>

        {/* C. Interactive 10 Light Directions Explorer */}
        <section aria-labelledby="directions-heading" className="space-y-5">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">
              Part C · 10 Directional Light Patterns
            </span>
            <h2 id="directions-heading" className="mt-1 text-2xl font-bold text-white">
              How Light Direction Reshapes Faces &amp; Textures
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Select any of the ten directions below to examine its overhead camera-subject-light diagram, photo reference, and exact shooting notes.
            </p>
          </div>

          <DirectionsExplorer directions={LIGHT_DIRECTIONS} />
        </section>

        <LightingAiMentorCard
          topicTitle="Light Quality & Directions"
          prompts={[
            "Explain Rembrandt lighting.",
            "How do I avoid harsh shadows?",
            "Why does moving a softbox closer make the light softer?",
          ]}
        />

        <LightingBottomNav
          nextHref="/learn/lighting/natural-light"
          nextLabel="Natural Lighting Mastery"
        />
      </div>
    </div>
  );
}
