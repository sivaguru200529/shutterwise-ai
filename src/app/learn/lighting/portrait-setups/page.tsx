import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { LightingDiagramSvg } from "@/components/lighting/LightingDiagramSvg";
import {
  PORTRAIT_BEGINNER_STEPS,
  PORTRAIT_ONE_LIGHT_SETUPS,
  PORTRAIT_MULTI_LIGHT_ROLES,
} from "@/data/lighting/portrait-genres-flash-wb";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Portrait Lighting Setups — ShutterWise AI",
  description:
    "Step-by-step beginner guide covering One-Light patterns (Rembrandt, Loop, Butterfly, Split, Side) and Multi-Light setups (Key, Fill, Back, Hair, Background).",
};

export default function PortraitSetupsPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 6"
        title="Portrait Lighting Setups & Placement"
        description="Build confident portrait lighting one fixture at a time—from iconic single-key Rembrandt and Butterfly patterns up to balanced multi-light three-point studio control."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="Portrait Lighting Setups"
          itemId="lighting:portrait-setups"
        />

        {/* Beginner Step-by-Step Guide */}
        <section
          aria-labelledby="portrait-steps-heading"
          className="rounded-2xl border border-amber-500/30 bg-[#161619] p-6 sm:p-8 space-y-5"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Start Here · Sequential Workflow
            </span>
            <h2 id="portrait-steps-heading" className="mt-1 text-2xl font-bold text-white">
              Beginner 5-Step Portrait Setup Sequence
            </h2>
          </div>

          <ol className="space-y-3">
            {PORTRAIT_BEGINNER_STEPS.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-[#121215] p-4 text-sm leading-relaxed text-neutral-200"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 font-mono text-xs font-bold text-amber-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* One-Light Setups */}
        <section aria-labelledby="one-light-heading" className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
              Part A · Single Key Mastery
            </span>
            <h2 id="one-light-heading" className="mt-1 text-2xl font-bold text-white">
              Five Essential One-Light Portrait Setups
            </h2>
          </div>

          <div className="space-y-8">
            {PORTRAIT_ONE_LIGHT_SETUPS.map((setup) => (
              <article
                key={setup.id}
                className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-4">
                  <h3 className="text-xl font-bold text-white">{setup.title}</h3>
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono text-sky-300">
                    {setup.diagram.elevationLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <LightingDiagramSvg
                    lightAngleDeg={setup.diagram.lightAngleDeg}
                    quality={setup.diagram.softness === "hard" ? "hard" : "soft"}
                    distance="near"
                    colorTemperature="warm"
                    intensity={80}
                    showReflector={setup.diagram.showReflector}
                    reflectorAngleDeg={setup.diagram.reflectorAngleDeg}
                    elevationNote={setup.diagram.elevationLabel}
                    title={`${setup.title} overhead lighting placement diagram`}
                  />

                  {setup.imageSrc && (
                    <SafePhotographyImage
                      src={setup.imageSrc}
                      alt={setup.imageAlt ?? setup.title}
                      caption={setup.expectedVisualResult}
                      aspectRatio="3/2"
                      fit="cover"
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs leading-relaxed">
                  <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2 text-neutral-300">
                    <p>
                      <strong className="text-amber-300">Light Placement: </strong>
                      {setup.lightPlacement}
                    </p>
                    <p>
                      <strong className="text-sky-300">Camera &amp; Subject: </strong>
                      {setup.cameraAndSubjectPlacement}
                    </p>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2 text-neutral-300">
                    <p>
                      <strong className="text-emerald-300">Recommended Use: </strong>
                      {setup.recommendedUseCase}
                    </p>
                    <p className="text-rose-200">
                      <strong className="text-rose-400">Watch out: </strong>
                      {setup.commonMistakes.join(" ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Multi-Light Roles */}
        <section aria-labelledby="multi-light-heading" className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              Part B · Three-Point &amp; Extended Studio Lighting
            </span>
            <h2 id="multi-light-heading" className="mt-1 text-2xl font-bold text-white">
              Multi-Light Setup Architecture (Key, Fill, Back, Hair &amp; Background)
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Dial each light individually starting from Key Light—never guess ratios with all lamps running at once.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTRAIT_MULTI_LIGHT_ROLES.map((role) => (
              <article
                key={role.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-5 space-y-4"
              >
                <div className="space-y-3">
                  <LightingDiagramSvg
                    lightAngleDeg={role.diagram.lightAngleDeg}
                    quality="soft"
                    distance="medium"
                    colorTemperature="neutral"
                    intensity={75}
                    showReflector={role.diagram.showReflector}
                    reflectorAngleDeg={role.diagram.reflectorAngleDeg}
                    secondaryRimAngleDeg={role.diagram.secondaryRimAngleDeg}
                    elevationNote={role.diagram.elevationLabel}
                    title={`${role.title} overhead schematic`}
                  />
                  <h3 className="text-lg font-bold text-white">{role.title}</h3>
                  <p className="text-xs leading-relaxed text-neutral-300">
                    <strong className="text-amber-300">Placement: </strong>
                    {role.lightPlacement}
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-300">
                    <strong className="text-sky-300">Expected Effect: </strong>
                    {role.expectedVisualResult}
                  </p>
                </div>

                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-rose-200">
                  <strong>Common mistake: </strong>
                  {role.commonMistakes[0]}
                </div>
              </article>
            ))}
          </div>
        </section>

        <LightingAiMentorCard
          topicTitle="Portrait Lighting Setups"
          prompts={[
            "How can I improve the lighting in my portrait?",
            "Explain Rembrandt lighting.",
            "How do I achieve dark background separation using only a single speedlight in a bedroom?",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/simulator"
          prevLabel="Interactive 2D Simulator"
          nextHref="/learn/lighting/genres"
          nextLabel="Lighting Across 8 Genres"
        />
      </div>
    </div>
  );
}
