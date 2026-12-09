import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import {
  NATURAL_LIGHT_LESSONS,
  NATURAL_LIGHT_EXERCISE,
} from "@/data/lighting/natural-artificial";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Natural Lighting Mastery — ShutterWise AI",
  description:
    "Master Golden Hour, Blue Hour, harsh Midday sunlight control, Overcast sky diffusion, and Indoor Window lighting with a comparison exercise.",
};

export default function NaturalLightingPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 2"
        title="Natural Lighting Mastery"
        description="Work harmoniously with changing solar angles, sky clouds, twilight ambient tones, and indirect window light without needing studio flashes."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="Natural Lighting"
          itemId="lighting:natural-light"
        />

        {/* Natural Environments Cards */}
        <section aria-labelledby="natural-env-heading" className="space-y-8">
          <h2 id="natural-env-heading" className="text-2xl font-bold text-white">
            Five Core Natural Light Conditions
          </h2>

          <div className="space-y-8">
            {NATURAL_LIGHT_LESSONS.map((lesson) => (
              <article
                key={lesson.id}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-neutral-800 bg-[#161619] p-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <SafePhotographyImage
                    src={lesson.imageSrc}
                    alt={lesson.imageAlt}
                    caption={lesson.imageCaption}
                    aspectRatio="3/2"
                    fit="cover"
                  />
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{lesson.title}</h3>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono text-amber-300">
                      {lesson.approxKelvinRange}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
                    <strong className="text-sky-300">Color &amp; Contrast Behavior: </strong>
                    {lesson.colorAndContrastBehavior}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                        Key Characteristics
                      </h4>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
                        {lesson.characteristics.map((c, idx) => (
                          <li key={idx}>• {c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Applications &amp; Control
                      </h4>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
                        {lesson.applications.map((a, idx) => (
                          <li key={idx}>• {a}</li>
                        ))}
                      </ul>
                      <div className="border-t border-neutral-800 pt-2 text-[11px] text-neutral-400 space-y-1">
                        {lesson.controlTechniques.map((t, idx) => (
                          <p key={idx}>
                            <strong className="text-neutral-200">Tip:</strong> {t}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Practical Natural Light Comparison Exercise */}
        <section
          aria-labelledby="natural-exercise-heading"
          className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-[#161619] to-[#121215] p-6 sm:p-8 space-y-6"
        >
          <div>
            <span className="rounded-full border border-sky-500/35 bg-sky-500/15 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300">
              Practical Field Comparison
            </span>
            <h2 id="natural-exercise-heading" className="mt-3 text-2xl font-bold text-white">
              {NATURAL_LIGHT_EXERCISE.title}
            </h2>
            <p className="mt-2 text-sm text-neutral-300">{NATURAL_LIGHT_EXERCISE.objective}</p>
          </div>

          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {NATURAL_LIGHT_EXERCISE.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-[#121215] p-4 text-xs leading-relaxed text-neutral-200 sm:text-sm"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 font-mono text-xs font-bold text-sky-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {NATURAL_LIGHT_EXERCISE.comparisonCards.map((card) => (
              <div key={card.label} className="space-y-2 rounded-2xl border border-neutral-800 bg-[#141417] p-3">
                <SafePhotographyImage
                  src={card.src}
                  alt={card.alt}
                  aspectRatio="3/2"
                  fit="cover"
                />
                <div className="px-1 pb-1">
                  <span className="text-xs font-bold text-amber-400">{card.label}</span>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-300">{card.takeaway}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <LightingAiMentorCard
          topicTitle="Natural Lighting"
          prompts={[
            "How can I use window light effectively?",
            "How do I shoot clean Blue Hour cityscapes without blowing out streetlamps?",
            "What is the best technique for flattering portraits under harsh midday sun?",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/fundamentals"
          prevLabel="Lighting Fundamentals"
          nextHref="/learn/lighting/artificial-light"
          nextLabel="Artificial Lighting & Gear"
        />
      </div>
    </div>
  );
}
