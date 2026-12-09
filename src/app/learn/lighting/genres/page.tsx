import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { GENRE_LIGHTING_GUIDES } from "@/data/lighting/portrait-genres-flash-wb";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Lighting Across 8 Photography Genres — ShutterWise AI",
  description:
    "Lighting direction, timing, challenges, and field exercises across Portrait, Landscape, Street, Wildlife, Macro, Architecture, Sports, and Food Photography.",
};

export default function LightingGenresPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 7"
        title="Lighting Strategy by Photography Genre"
        description="Light shapes every photography genre differently. Connect Phase 5 camera skills directly with genre-specific timing, direction, and challenge solutions."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <LightingBreadcrumbBar
          currentTitle="Lighting by Genre"
          itemId="lighting:genres"
        />

        <div className="space-y-8">
          {GENRE_LIGHTING_GUIDES.map((guide) => (
            <article
              key={guide.genreSlug}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-neutral-800 bg-[#161619] p-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <SafePhotographyImage
                  src={guide.sampleImageSrc}
                  alt={guide.sampleImageAlt}
                  aspectRatio="3/2"
                  fit="cover"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={guide.phase5Href}
                    className="inline-flex items-center rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition-colors"
                  >
                    Open Phase 5 Genre Lesson →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{guide.genreTitle}</h2>
                  <p className="mt-1 text-xs font-medium text-sky-300">
                    Preferred Direction: {guide.preferredDirection}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {guide.recommendedConditions.map((cond) => (
                    <span
                      key={cond}
                      className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-[11px] text-neutral-200"
                    >
                      {cond}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs leading-relaxed">
                  <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3.5 space-y-1.5">
                    <h3 className="font-bold uppercase tracking-wider text-rose-400">
                      Common Challenges
                    </h3>
                    <ul className="space-y-1 text-neutral-300">
                      {guide.commonLightingChallenges.map((c, idx) => (
                        <li key={idx}>• {c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-1.5">
                    <h3 className="font-bold uppercase tracking-wider text-emerald-400">
                      Solutions &amp; Field Fixes
                    </h3>
                    <ul className="space-y-1 text-neutral-200">
                      {guide.techniquesToOvercome.map((t, idx) => (
                        <li key={idx}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
                  <strong className="uppercase tracking-wider text-amber-300">
                    Lighting Practice Exercise:{" "}
                  </strong>
                  {guide.practicalExercise}
                </div>
              </div>
            </article>
          ))}
        </div>

        <LightingAiMentorCard
          topicTitle="Genre Lighting Strategy"
          prompts={[
            "Which lighting setup should I use for food photography?",
            "How do I avoid flickering green lights when shooting indoor sports with fast shutter speeds?",
            "Why does Blue Hour transform exterior architectural photography?",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/portrait-setups"
          prevLabel="Portrait Lighting Setups"
          nextHref="/learn/lighting/white-balance"
          nextLabel="Color Temperature & White Balance"
        />
      </div>
    </div>
  );
}
